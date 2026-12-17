import vine, { SimpleMessagesProvider } from '@vinejs/vine'

// Messages de validation en français
vine.messagesProvider = new SimpleMessagesProvider(
  {
    'required': 'Le champ {{ field }} est obligatoire',
    'string': 'Le champ {{ field }} doit être un texte',
    'minLength': 'Le champ {{ field }} doit contenir au moins {{ min }} caractères',
    'maxLength': 'Le champ {{ field }} ne doit pas dépasser {{ max }} caractères',
    'email': "L'adresse email n'est pas valide",
    'sameAs': 'Les deux mots de passe ne sont pas identiques',
    'database.unique': 'Cette valeur est déjà utilisée',
    'email.database.unique': 'Cette adresse email est déjà utilisée',
  },
  {
    // Noms des champs affichés dans les messages
    title: 'titre',
    description: 'description',
    question: 'question',
    answer: 'réponse',
    email: 'email',
    password: 'mot de passe',
    passwordConfirmation: 'confirmation du mot de passe',
  }
)
