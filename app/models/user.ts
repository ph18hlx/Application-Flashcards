import { UserSchema } from '#database/schema'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import { hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Deck from '#models/deck'

// Un utilisateur de l'application. Un admin (isAdmin = true) peut gérer tous les decks
export default class User extends compose(UserSchema, withAuthFinder(hash)) {
  // un utilisateur possède plusieurs decks
  @hasMany(() => Deck)
  declare decks: HasMany<typeof Deck>
}
