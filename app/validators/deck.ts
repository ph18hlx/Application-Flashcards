import vine from '@vinejs/vine'

// Validateur pour créer ou modifier un deck
export const deckValidator = vine.create({
  title: vine.string().trim().minLength(3).maxLength(100),
  description: vine.string().trim().minLength(10).maxLength(500),
})
