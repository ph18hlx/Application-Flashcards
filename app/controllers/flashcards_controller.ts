import type { HttpContext } from '@adonisjs/core/http'
import Deck from '#models/deck'
import Flashcard from '#models/flashcard'
import type User from '#models/user'
import { flashcardValidator } from '#validators/flashcard'

// vérifie si l'utilisateur est le propriétaire du deck ou un admin
function canManage(user: User, deck: Deck) {
  return user.isAdmin || deck.userId === user.id
}

export default class FlashcardsController {
  // afficher le formulaire pour ajouter une flashcard dans un deck
  async create({ params, view, auth, response, session }: HttpContext) {
    const deck = await Deck.findOrFail(params.id)

    if (!canManage(auth.user!, deck)) {
      session.flash('error', "Vous n'avez pas le droit de modifier ce deck")
      return response.redirect().toRoute('my-decks')
    }

    return view.render('pages/flashcards/add', { deck })
  }

  // ajouter une flashcard dans la db
  async store({ params, request, response, auth, session }: HttpContext) {
    const deck = await Deck.findOrFail(params.id)

    if (!canManage(auth.user!, deck)) {
      session.flash('error', "Vous n'avez pas le droit de modifier ce deck")
      return response.redirect().toRoute('my-decks')
    }

    const data = await request.validateUsing(flashcardValidator)

    await Flashcard.create({
      deckId: deck.id,
      question: data.question,
      answer: data.answer,
    })

    session.flash('success', 'La flashcard a été ajoutée')
    return response.redirect().toRoute('deck-details', { id: deck.id })
  }

  // afficher une flashcard
  async show({ params, view, auth, response, session }: HttpContext) {
    const flashcard = await Flashcard.findOrFail(params.id)
    await flashcard.load('deck')

    if (!canManage(auth.user!, flashcard.deck)) {
      session.flash('error', "Vous n'avez pas accès à cette flashcard")
      return response.redirect().toRoute('my-decks')
    }

    return view.render('pages/flashcards/show', { flashcard })
  }

  // afficher le formulaire pour modifier une flashcard
  async edit({ params, view, auth, response, session }: HttpContext) {
    const flashcard = await Flashcard.findOrFail(params.id)
    await flashcard.load('deck')

    if (!canManage(auth.user!, flashcard.deck)) {
      session.flash('error', "Vous n'avez pas le droit de modifier cette flashcard")
      return response.redirect().toRoute('my-decks')
    }

    return view.render('pages/flashcards/edit', { flashcard })
  }

  // modifier une flashcard dans la db
  async update({ params, request, response, auth, session }: HttpContext) {
    const flashcard = await Flashcard.findOrFail(params.id)
    await flashcard.load('deck')

    if (!canManage(auth.user!, flashcard.deck)) {
      session.flash('error', "Vous n'avez pas le droit de modifier cette flashcard")
      return response.redirect().toRoute('my-decks')
    }

    const data = await request.validateUsing(flashcardValidator)
    flashcard.question = data.question
    flashcard.answer = data.answer
    await flashcard.save()

    session.flash('success', 'La flashcard a été modifiée')
    return response.redirect().toRoute('deck-details', { id: flashcard.deckId })
  }

  // supprimer une flashcard
  async destroy({ params, response, auth, session }: HttpContext) {
    const flashcard = await Flashcard.findOrFail(params.id)
    await flashcard.load('deck')
    const deck = flashcard.deck

    if (!canManage(auth.user!, deck)) {
      session.flash('error', "Vous n'avez pas le droit de supprimer cette flashcard")
      return response.redirect().toRoute('my-decks')
    }

    await flashcard.delete()

    // si le deck n'a plus de cartes, il ne peut plus être publié
    await deck.load('flashcards')
    if (deck.flashcards.length === 0 && deck.isPublished) {
      deck.isPublished = false
      await deck.save()
    }

    session.flash('success', 'La flashcard a été supprimée')
    return response.redirect().toRoute('deck-details', { id: deck.id })
  }
}
