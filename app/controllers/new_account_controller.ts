import User from '#models/user'
import { signupValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class NewAccountController {
  // afficher la page pour créer un compte
  async create({ view }: HttpContext) {
    return view.render('pages/auth/signup')
  }

  // créer le compte et connecter l'utilisateur
  async store({ request, response, auth, session }: HttpContext) {
    const { email, password } = await request.validateUsing(signupValidator)
    const user = await User.create({ email, password, isAdmin: false })

    await auth.use('web').login(user)

    session.flash('success', 'Votre compte a été créé')
    return response.redirect().toRoute('my-decks')
  }
}
