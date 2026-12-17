/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'

const NewAccountController = () => import('#controllers/new_account_controller')
const SessionController = () => import('#controllers/session_controller')
const DecksController = () => import('#controllers/decks_controller')
const FlashcardsController = () => import('#controllers/flashcards_controller')

// la page d'accueil redirige vers mes decks (ou vers la connexion si on n'est pas connecté)
router.on('/').redirectToPath('/my-decks').as('home')

// routes accessibles seulement si on n'est PAS connecté
router
  .group(() => {
    router.get('/signup', [NewAccountController, 'create']).as('signup')
    router.post('/signup', [NewAccountController, 'store']).as('signup.store')

    router.get('/login', [SessionController, 'create']).as('login')
    router.post('/login', [SessionController, 'store']).as('login.store')
  })
  .use(middleware.guest())

// routes accessibles seulement si on est connecté
router
  .group(() => {
    router.post('/logout', [SessionController, 'destroy']).as('logout')

    // decks
    router.get('/decks', [DecksController, 'index']).as('decks')
    router.get('/my-decks', [DecksController, 'myDecks']).as('my-decks')
    router.get('/deck/add', [DecksController, 'create']).as('add-deck')
    router.post('/decks', [DecksController, 'store']).as('store-deck')
    router.get('/decks/:id', [DecksController, 'show']).as('deck-details')
    router.get('/decks/:id/edit', [DecksController, 'edit']).as('edit-deck')
    router.post('/decks/:id/update', [DecksController, 'update']).as('update-deck')
    router.post('/decks/:id/delete', [DecksController, 'destroy']).as('delete-deck')
    router.post('/decks/:id/publish', [DecksController, 'publish']).as('publish-deck')
    router.get('/decks/:id/play', [DecksController, 'play']).as('play-deck')

    // flashcards
    router.get('/decks/:id/flashcard/add', [FlashcardsController, 'create']).as('add-flashcard')
    router.post('/decks/:id/flashcards', [FlashcardsController, 'store']).as('store-flashcard')
    router.get('/flashcards/:id', [FlashcardsController, 'show']).as('flashcard-details')
    router.get('/flashcards/:id/edit', [FlashcardsController, 'edit']).as('edit-flashcard')
    router.post('/flashcards/:id/update', [FlashcardsController, 'update']).as('update-flashcard')
    router.post('/flashcards/:id/delete', [FlashcardsController, 'destroy']).as('delete-flashcard')
  })
  .use(middleware.auth())
