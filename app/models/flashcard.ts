import { FlashcardSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Deck from '#models/deck'

// Une flashcard : une question d'un côté, la réponse de l'autre
export default class Flashcard extends FlashcardSchema {
  // la flashcard appartient à un deck
  @belongsTo(() => Deck)
  declare deck: BelongsTo<typeof Deck>
}
