/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'

const NewAccountController = () => import('#controllers/new_account_controller')
const SessionController = () => import('#controllers/session_controller')

// page d'accueil
router.on('/').render('pages/home').as('home')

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
  })
  .use(middleware.auth())
