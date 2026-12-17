import type { HttpContext } from '@adonisjs/core/http'
import Deck from '#models/deck'
import type User from '#models/user'
import { deckValidator } from '#validators/deck'

// vérifie si l'utilisateur est le propriétaire du deck ou un admin
function canManage(user: User, deck: Deck) {
  return user.isAdmin || deck.userId === user.id
}

export default class DecksController {
  // afficher tous les decks publiés (pour jouer)
  async index({ view }: HttpContext) {
    const decks = await Deck.query()
      .where('isPublished', true)
      .preload('user')
      .withCount('flashcards')
      .orderBy('title')

    return view.render('pages/decks/index', { decks })
  }

  // afficher les decks de l'utilisateur (l'admin voit tous les decks)
  async myDecks({ view, auth }: HttpContext) {
    const user = auth.user!
    const query = Deck.query().preload('user').withCount('flashcards').orderBy('title')

    if (!user.isAdmin) {
      query.where('userId', user.id)
    }

    const decks = await query
    return view.render('pages/decks/my_decks', { decks })
  }

  // afficher le formulaire pour ajouter un deck
  async create({ view }: HttpContext) {
    return view.render('pages/decks/add')
  }

  // ajouter un deck dans la db
  async store({ request, response, session, auth }: HttpContext) {
    const data = await request.validateUsing(deckValidator)

    const deck = await Deck.create({
      title: data.title,
      description: data.description,
      userId: auth.user!.id,
      isPublished: false,
    })

    session.flash('success', 'Le deck a été créé')
    return response.redirect().toRoute('deck-details', { id: deck.id })
  }

  // afficher un deck avec la liste de ses flashcards
  async show({ params, view, auth, response, session }: HttpContext) {
    const deck = await Deck.findOrFail(params.id)

    if (!canManage(auth.user!, deck)) {
      session.flash('error', "Vous n'avez pas accès à ce deck")
      return response.redirect().toRoute('my-decks')
    }

    await deck.load('flashcards')
    await deck.load('user')

    return view.render('pages/decks/show', { deck })
  }

  // afficher le formulaire pour modifier un deck
  async edit({ params, view, auth, response, session }: HttpContext) {
    const deck = await Deck.findOrFail(params.id)

    if (!canManage(auth.user!, deck)) {
      session.flash('error', "Vous n'avez pas le droit de modifier ce deck")
      return response.redirect().toRoute('my-decks')
    }

    return view.render('pages/decks/edit', { deck })
  }

  // modifier un deck dans la db
  async update({ params, request, response, auth, session }: HttpContext) {
    const deck = await Deck.findOrFail(params.id)

    if (!canManage(auth.user!, deck)) {
      session.flash('error', "Vous n'avez pas le droit de modifier ce deck")
      return response.redirect().toRoute('my-decks')
    }

    const data = await request.validateUsing(deckValidator)
    deck.title = data.title
    deck.description = data.description
    await deck.save()

    session.flash('success', 'Le deck a été modifié')
    return response.redirect().toRoute('deck-details', { id: deck.id })
  }

  // supprimer un deck (ses flashcards sont supprimées aussi)
  async destroy({ params, response, auth, session }: HttpContext) {
    const deck = await Deck.findOrFail(params.id)

    if (!canManage(auth.user!, deck)) {
      session.flash('error', "Vous n'avez pas le droit de supprimer ce deck")
      return response.redirect().toRoute('my-decks')
    }

    await deck.delete()

    session.flash('success', 'Le deck a été supprimé')
    return response.redirect().toRoute('my-decks')
  }

  // publier un deck
  async publish({ params, response, auth, session }: HttpContext) {
    const deck = await Deck.findOrFail(params.id)

    if (!canManage(auth.user!, deck)) {
      session.flash('error', "Vous n'avez pas le droit de publier ce deck")
      return response.redirect().toRoute('my-decks')
    }

    // un deck ne peut pas être publié sans cartes
    await deck.load('flashcards')
    if (deck.flashcards.length === 0) {
      session.flash('error', 'Un deck ne peut pas être publié sans cartes')
      return response.redirect().back()
    }

    deck.isPublished = true
    await deck.save()

    session.flash('success', 'Le deck a été publié')
    return response.redirect().back()
  }

  // jouer un deck
  async play({ params, view, auth, response, session }: HttpContext) {
    const deck = await Deck.findOrFail(params.id)

    // on peut jouer un deck publié, ou son propre deck
    if (!deck.isPublished && !canManage(auth.user!, deck)) {
      session.flash('error', "Ce deck n'est pas publié")
      return response.redirect().toRoute('decks')
    }

    await deck.load('flashcards')

    if (deck.flashcards.length === 0) {
      session.flash('error', "Ce deck n'a pas encore de cartes")
      return response.redirect().back()
    }

    // on envoie seulement les questions et les réponses à la vue
    const cards = deck.flashcards.map((card) => {
      return { question: card.question, answer: card.answer }
    })

    return view.render('pages/decks/play', { deck, cards })
  }
}
