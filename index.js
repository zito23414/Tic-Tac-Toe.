const boxes = document.querySelectorAll(".box");
const reset = document.getElementById("restart");
const rounds = document.getElementById("rounds");
const turn = document.getElementById("turn");
const winnerdom = document.getElementById("winner");
const player1input = document.getElementById("player-1-name");
const player2input = document.getElementById("player-2-name");
const form = document.querySelector(".player-form");
const startContainer = document.querySelector(".start-container");
const gameContainer = document.querySelector(".container");

form.addEventListener("submit", (event) => {
    event.preventDefault();
const player1Name = player1input.value;
const player2Name = player2input.value;

game.setPlayers(player1Name, player2Name);
startContainer.classList.add("hidden");
gameContainer.classList.remove("hidden");
updateTurn(game);
})
let roundsCount = 0;
const game = Game();

function updateTurn(game) {
    const currentPlayer = game.getCurrentPlayer();
const symbol = currentPlayer.symbol;
turn.classList.remove("x", "o");
if (symbol === "x") {
    turn.classList.add("x");
} else {
    turn.classList.add("o");
}
turn.textContent = currentPlayer.name;
};

function updateGameBoard(gameBoard) {
    for (let i = 0; i < gameBoard.length; i++) {

        boxes[i].textContent = gameBoard[i];

        boxes[i].classList.remove("game-x", "game-o");

        if (gameBoard[i] === "x") {
            boxes[i].classList.add("game-x");
        }

        if (gameBoard[i] === "o") {
            boxes[i].classList.add("game-o");
        }
    }
}

function updateWinner(winner) {
    winnerdom.classList.remove("x", "o", "draw");

    if (winner === "draw") {
        winnerdom.textContent = "Draw";
        winnerdom.classList.add("draw");
        return;
    }

    winnerdom.textContent = winner.name;
    winnerdom.classList.add(winner.symbol);
}
reset.addEventListener("click", () => {
    game.resetGame();

    updateGameBoard(game.getBoard());
    updateTurn(game);

    winnerdom.textContent = "";

    roundsCount++;
    rounds.textContent = roundsCount;
});

for(let i = 0; i < boxes.length; i++) {
boxes[i].addEventListener("click", () => {
if (game.isGameOver()) {
  return;
} else {
  game.playRound(i);
}
updateGameBoard(game.getBoard());
updateTurn(game);
if (game.isGameOver()) {
    updateWinner(game.getWinner());
}
})};
function Game() {
let gameOver = false;
const gameBoard = [
  "", "", "",
  "", "", "",
  "", "", ""
];
const winningCombinations = [
  [0, 1, 2], 
  [3, 4, 5],
  [6, 7, 8], 

  [0, 3, 6], 
  [1, 4, 7],
  [2, 5, 8], 

  [0, 4, 8], 
  [2, 4, 6], 
];
 function getBoard() {
        return gameBoard;
    }

 function resetGame() {
    for (let i = 0; i < gameBoard.length; i++) {
        gameBoard[i] = "";
    }

    winner = null;
    gameOver = false;
    currentPlayer = player1;
}
function createPlayer(name, symbol) {
    return {
        name: name,
        symbol: symbol
    };
}
let player1;
let player2;
let currentPlayer;
function setPlayers(name1, name2) {
        player1 = createPlayer(name1, "x");
        player2 = createPlayer(name2, "o");
        currentPlayer = player1;
    }

function checkWinner() {

    return winningCombinations.some(winningCombination => {
       return winningCombination.every(position => {
    return gameBoard[position] === currentPlayer.symbol;
    
        })
    })
}
function checkDraw() {
    return gameBoard.every(cell => {
    return cell != "";
    })
}
function switchTurn() {
    if (currentPlayer === player1) {
      currentPlayer = player2;
    } else {
     return currentPlayer = player1;
    }
    
}
function getCurrentPlayer() {
    return currentPlayer;
}
function placeMark(position) {
    if (position < 0 || position >= gameBoard.length) return false;

    if (gameBoard[position] !== "") return false;

   return gameBoard[position] = currentPlayer.symbol;
}
let winner = null;
function playRound(position) {
    let result = placeMark(position);  
    
    if (!result) return;

   
    if (checkWinner()) {
    gameOver = true;
    winner = currentPlayer;
     return;
}

    if (checkDraw()) { 
        gameOver = true;
        winner = "draw";
        return};
    
    switchTurn();
}
function getWinner() {
    return winner;
}

function isGameOver() {
    return gameOver;
}
return {
    resetGame,
    getBoard,
    playRound,
    getCurrentPlayer,
    getWinner,
    isGameOver,
    setPlayers,
}
};
