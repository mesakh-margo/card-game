const drawCard = document.getElementById("draw-cards")
const newDeck = document.getElementById("new-deck")
const container = document.querySelector('.container')
const savedGameState = localStorage.getItem('gameState')

// localStorage.clear()
let gameState = {
    deckId: '',
    remaining: 0,
    result: 'Get a New Deck to start',
    computer: {
        card: 'images/empty.png',
        value: '',
        score: 0
    },
    player: {
        card: 'images/empty.png',
        value: '',
        score: 0
    }
}

function renderGameState() {
    container.innerHTML = `
        <h2 class="remaining">Remaining cards: ${gameState.remaining}</h2>
        <h1>${gameState.result}</h1>
        <h2>Computer: ${gameState.computer.score}</h2>
        <div class="cards">
            <div class="card"><img src="${gameState.computer.card}"></div>
            <div class="card"><img src="${gameState.player.card}"></div>
        </div>
        <h2>Me: ${gameState.player.score}</h2>
    `
}

if (savedGameState) {
    gameState = JSON.parse(savedGameState)
}
renderGameState()

function handleNewDeck() {
    fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
        .then(res => res.json())
        .then(data => {
            console.log(data)
            gameState.deckId = data.deck_id
            gameState.remaining = data.remaining
            gameState.computer.score = 0
            gameState.player.score = 0
            gameState.result = getResult()
            localStorage.setItem('gameState', JSON.stringify(gameState))
            drawCard.disabled = false
            renderGameState()
        })
}
newDeck.addEventListener("click", handleNewDeck)

function handleDrawCard() {
    fetch(`https://apis.scrimba.com/deckofcards/api/deck/${gameState.deckId}/draw/?count=2`)
        .then(res => res.json())
        .then(data => {
            console.log(gameState.remaining)
            gameState.remaining = data.remaining
            gameState.computer.card = data.cards[0].image
            gameState.computer.value = data.cards[0].value
            gameState.player.card = data.cards[1].image
            gameState.player.value = data.cards[1].value
            gameState.result = getResult()

            localStorage.setItem('gameState', JSON.stringify(gameState))
            renderGameState()
            drawCard.disabled = data.remaining ? false : true
        })
    }
drawCard.addEventListener("click", handleDrawCard)

function getResult() {
    const cardValue = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "JACK", "QUEEN", "KING", "ACE"]

    if (gameState.remaining === 52) {
        return 'Press Draw to start'
    }
    if (!gameState.remaining) {
        return gameState.computer.score === gameState.player.score
            ? 'Tie' : gameState.computer.score > gameState.player.score ? 'You Lose' : 'You Win'
    }
    
    if (cardValue.indexOf(gameState.computer.value) > cardValue.indexOf(gameState.player.value)) {
        gameState.computer.score += 1
        return `Computer Win`
    } else if (cardValue.indexOf(gameState.computer.value) < cardValue.indexOf(gameState.player.value)) {
        gameState.player.score += 1
        return `You Win`
    } else {
        return `Tie!`
    }
}
