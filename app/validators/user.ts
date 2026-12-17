import vine from '@vinejs/vine'

// règles communes pour l'email et le mot de passe
const email = () => vine.string().email().maxLength(254)
const password = () => vine.string().minLength(8).maxLength(32)

// validateur pour créer un compte
export const signupValidator = vine.create({
  email: email().unique({ table: 'users', column: 'email' }),
  password: password(),
  passwordConfirmation: password().sameAs('password'),
})

// validateur pour se connecter
export const loginValidator = vine.create({
  email: email(),
  password: vine.string(),
})
