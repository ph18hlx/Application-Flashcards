import vine from '@vinejs/vine'

// Validateur pour créer ou modifier une flashcard
export const flashcardValidator = vine.create({
  question: vine.string().trim().minLength(5).maxLength(255),
  answer: vine.string().trim().minLength(1).maxLength(500),
})
