// mode de jeu d'un deck : les cartes sont envoyées par la vue dans data-cards
const allCards = JSON.parse(document.getElementById('game').dataset.cards)

let cards = []
let index = 0
let rightAnswers = 0
let wrongAnswers = 0
let showAnswer = false

// mélanger les cartes dans un ordre aléatoire
function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5)
}

// recommencer le jeu depuis le début
function startGame() {
  cards = shuffle(allCards)
  index = 0
  rightAnswers = 0
  wrongAnswers = 0
  document.getElementById('play-zone').hidden = false
  document.getElementById('result').hidden = true
  showCard()
}

// afficher la carte actuelle côté question
function showCard() {
  showAnswer = false
  document.getElementById('card-side').textContent = 'Question'
  document.getElementById('card-text').textContent = cards[index].question
  document.getElementById('card').classList.remove('play-card--answer')

  const remaining = cards.length - index
  document.getElementById('progress-text').textContent =
    `Carte ${index + 1} sur ${cards.length} (${remaining} restante(s))`
  document.getElementById('progress-bar').style.width = `${(index / cards.length) * 100}%`
}

// retourner la carte
function flipCard() {
  showAnswer = !showAnswer
  const card = cards[index]
  document.getElementById('card-side').textContent = showAnswer ? 'Réponse' : 'Question'
  document.getElementById('card-text').textContent = showAnswer ? card.answer : card.question
  document.getElementById('card').classList.toggle('play-card--answer', showAnswer)
}

// passer à la carte suivante ou afficher le résultat
function nextCard(isRight) {
  if (isRight) {
    rightAnswers++
  } else {
    wrongAnswers++
  }

  index++

  if (index < cards.length) {
    showCard()
  } else {
    showResult()
  }
}

// afficher le résultat à la fin du deck
function showResult() {
  document.getElementById('play-zone').hidden = true
  document.getElementById('result').hidden = false
  document.getElementById('result-score').textContent = rightAnswers
  document.getElementById('result-total').textContent = cards.length
  document.getElementById('result-right').textContent = rightAnswers
  document.getElementById('result-wrong').textContent = wrongAnswers
}

document.getElementById('card').addEventListener('click', flipCard)
document.getElementById('btn-right').addEventListener('click', () => nextCard(true))
document.getElementById('btn-wrong').addEventListener('click', () => nextCard(false))
document.getElementById('btn-shuffle').addEventListener('click', startGame)
document.getElementById('btn-replay').addEventListener('click', startGame)

// touche Espace pour retourner la carte
document.addEventListener('keydown', (event) => {
  if (event.code === 'Space' && !document.getElementById('play-zone').hidden) {
    event.preventDefault()
    flipCard()
  }
})

startGame()
