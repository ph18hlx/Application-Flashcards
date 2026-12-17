import { DeckSchema } from '#database/schema'
import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import User from '#models/user'
import Flashcard from '#models/flashcard'

// Un deck (paquet) regroupe des flashcards sur un même thème
export default class Deck extends DeckSchema {
  // le deck appartient à un utilisateur
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  // le deck contient plusieurs flashcards
  @hasMany(() => Flashcard)
  declare flashcards: HasMany<typeof Flashcard>
}
