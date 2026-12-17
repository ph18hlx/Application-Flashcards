import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'
import Deck from '#models/deck'
import Flashcard from '#models/flashcard'

// Données de test pour l'application
export default class extends BaseSeeder {
  async run() {
    // un admin et un utilisateur normal (mot de passe : password123)
    await User.create({
      email: 'admin@flashcards.ch',
      password: 'password123',
      isAdmin: true,
    })

    const user = await User.create({
      email: 'jean@flashcards.ch',
      password: 'password123',
      isAdmin: false,
    })

    // un deck publié avec des cartes
    const capitales = await Deck.create({
      userId: user.id,
      title: 'Capitales européennes',
      description: 'Les capitales des principaux pays européens.',
      isPublished: true,
    })

    await Flashcard.createMany([
      { deckId: capitales.id, question: 'Quelle est la capitale de la Suisse ?', answer: 'Berne' },
      { deckId: capitales.id, question: 'Quelle est la capitale de la France ?', answer: 'Paris' },
      { deckId: capitales.id, question: "Quelle est la capitale de l'Italie ?", answer: 'Rome' },
      { deckId: capitales.id, question: "Quelle est la capitale de l'Espagne ?", answer: 'Madrid' },
      {
        deckId: capitales.id,
        question: 'Quelle est la capitale du Portugal ?',
        answer: 'Lisbonne',
      },
    ])

    // un deck non publié avec des cartes
    const anglais = await Deck.create({
      userId: user.id,
      title: 'Vocabulaire anglais',
      description: 'Quelques mots de vocabulaire anglais de base.',
      isPublished: false,
    })

    await Flashcard.createMany([
      { deckId: anglais.id, question: 'Comment dit-on « chien » en anglais ?', answer: 'Dog' },
      { deckId: anglais.id, question: 'Comment dit-on « maison » en anglais ?', answer: 'House' },
      { deckId: anglais.id, question: 'Comment dit-on « livre » en anglais ?', answer: 'Book' },
    ])

    // un deck vide (ne peut pas être publié)
    await Deck.create({
      userId: user.id,
      title: 'Histoire suisse',
      description: 'Deck encore vide, à compléter avec des cartes.',
      isPublished: false,
    })
  }
}
