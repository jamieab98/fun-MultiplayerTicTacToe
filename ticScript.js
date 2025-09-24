const testButton = document.getElementById("testButton");
const playerTurnBox = document.getElementById("playerTracker");
const box1 = document.getElementById("box1");
const box2 = document.getElementById("box2");
const box3 = document.getElementById("box3");
const box4 = document.getElementById("box4");
const box5 = document.getElementById("box5");
const box6 = document.getElementById("box6");
const box7 = document.getElementById("box7");
const box8 = document.getElementById("box8");
const box9 = document.getElementById("box9");
let pos1 = "a";
let pos2 = "b";
let pos3 = "c";
let pos4 = "d";
let pos5 = "e";
let pos6 = "f";
let pos7 = "g";
let pos8 = "h";
let pos9 = "i";
let gameStatus = "active";
let playerAScore = 0;
let playerBScore = 0;
const playerAScoreBox = document.getElementById("playerAWins");
const playerBScoreBox = document.getElementById("playerBWins");
playerAScoreBox.textContent = playerAScore;
playerBScoreBox.textContent = playerBScore;
const resetScoreButton = document.getElementById("scoreReset");
const tttGrid = document.getElementById("tttGrid");
const testBox = document.getElementById("testBox");
const gameMessages = document.getElementById("gameMessages");
let turn = "Player A";
let symbol = "X";
const turnError = "You cannot go where somebody else has already gone";
const clearGridButton = document.getElementById("clearGrid");
const gameOverBox = document.getElementById("gameOver");

function changeTurn() {
    if (turn == "Player A") {
        turn = "Player B";
        symbol = "O";
    }
    else {
        turn = "Player A";
        symbol = "X";
    }
    playerTurnBox.textContent = `${turn}, it is now your turn`;
}

function clearBoard() {
    turn = "Player A";
    playerTurnBox.textContent = "Player A, it is your turn";
    gameMessages.textContent = "";
    symbol = "X";
    box1.textContent = "";
    box2.textContent = "";
    box3.textContent = "";
    box4.textContent = "";
    box5.textContent = "";
    box6.textContent = "";
    box7.textContent = "";
    box8.textContent = "";
    box9.textContent = "";
    pos1 = "a";
    pos2 = "b";
    pos3 = "c";
    pos4 = "d";
    pos5 = "e";
    pos6 = "f";
    pos7 = "g";
    pos8 = "h";
    pos9 = "i";
    gameStatus = "active";
    gameOverBox.textContent = "";
}

function clearError() {
    gameMessages.textContent = "";
}

function checkGameOver() {
    if (pos1 == pos2 && pos1 == pos3 ||
        pos4 == pos5 && pos4 == pos6 ||
        pos7 == pos8 && pos7 == pos9 ||
        pos1 == pos5 && pos1 == pos9 ||
        pos3 == pos5 && pos3 == pos7 ||
        pos1 == pos4 && pos1 == pos7 ||
        pos2 == pos5 && pos2 == pos8 ||
        pos3 == pos6 && pos3 == pos9){
        gameOverBox.textContent = `Game Over! ${turn} wins!!`;
        gameStatus = "finished";
        if (turn == "Player A") {
            playerAScore += 1;
            playerAScoreBox.textContent = playerAScore;
        }
        else {
            playerBScore += 1;
            playerBScoreBox.textContent = playerBScore;
        }
    }
    else if ((pos1 == "X" || pos1 == "O") && 
        (pos2 == "X" || pos2 == "O") && 
        (pos3 == "X" || pos3 == "O") && 
        (pos4 == "X" || pos4 == "O") && 
        (pos5 == "X" || pos5 == "O") && 
        (pos6 == "X" || pos6 == "O") && 
        (pos7 == "X" || pos7 == "O") && 
        (pos8 == "X" || pos8 == "O") && 
        (pos9 == "X" || pos9 == "O")){
            gameOverBox.textContent = `Game Over! It is a draw...`
            gameStatus = "draw";
    }
    else {
        changeTurn();
    }
}

box1.addEventListener("click", () => {
    if (box1.textContent.trim() == "" && gameStatus == "active") {
        box1.textContent = symbol;
        pos1 = symbol;
        clearError();
        checkGameOver();
    }
    else if (gameStatus == "finished" || gameStatus == "draw") { 
    }
    else {
        gameMessages.textContent = turnError
    }
})
box2.addEventListener("click", () => {
    if (box2.textContent.trim() == "" && gameStatus == "active") {
        box2.textContent = symbol;
        pos2 = symbol;
        clearError();
        checkGameOver();
    }
    else if (gameStatus == "finished" || gameStatus == "draw") {
    }
    else {
        gameMessages.textContent = turnError
    }
})
box3.addEventListener("click", () => {
    if (box3.textContent.trim() == "" && gameStatus == "active") {
        box3.textContent = symbol;
        pos3 = symbol;
        clearError();
        checkGameOver();
    }
    else if (gameStatus == "finished" || gameStatus == "draw") {   
    }
    else {
        gameMessages.textContent = turnError
    }
})
box4.addEventListener("click", () => {
    if (box4.textContent.trim() == "" && gameStatus == "active") {
        box4.textContent = symbol;
        pos4 = symbol;
        clearError();
        checkGameOver();
    }
    else if (gameStatus == "finished" || gameStatus == "draw") {   
    }
    else {
        gameMessages.textContent = turnError
    }
})
box5.addEventListener("click", () => {
    if (box5.textContent.trim() == "" && gameStatus == "active") {
        box5.textContent = symbol;
        pos5 = symbol;
        clearError();
        checkGameOver();
    }
    else if (gameStatus == "finished" || gameStatus == "draw") {   
    }
    else {
        gameMessages.textContent = turnError
    }
})
box6.addEventListener("click", () => {
    if (box6.textContent.trim() == "" && gameStatus == "active") {
        box6.textContent = symbol;
        pos6 = symbol;
        clearError();
        checkGameOver();
    }
    else if (gameStatus == "finished" || gameStatus == "draw") {   
    }
    else {
        gameMessages.textContent = turnError
    }
})
box7.addEventListener("click", () => {
    if (box7.textContent.trim() == "" && gameStatus == "active") {
        box7.textContent = symbol;
        pos7 = symbol;
        clearError();
        checkGameOver();
    }
    else if (gameStatus == "finished" || gameStatus == "draw") {   
    }
    else {
        gameMessages.textContent = turnError
    }
})
box8.addEventListener("click", () => {
    if (box8.textContent.trim() == "" && gameStatus == "active") {
        box8.textContent = symbol;
        pos8 = symbol;
        clearError();
        checkGameOver();
    }
    else if (gameStatus == "finished" || gameStatus == "draw") {   
    }
    else {
        gameMessages.textContent = turnError
    }
})
box9.addEventListener("click", () => {
    if (box9.textContent.trim() == "" && gameStatus == "active") {
        box9.textContent = symbol;
        pos9 = symbol;
        clearError();
        checkGameOver();
    }
    else if (gameStatus == "finished" || gameStatus == "draw") {   
    }
    else {
        gameMessages.textContent = turnError
    }
})
clearGridButton.addEventListener("click", clearBoard)
resetScoreButton.addEventListener("click", () => {
    playerAScore = 0;
    playerAScoreBox.textContent = playerAScore;
    playerBScore = 0;
    playerBScoreBox.textContent = playerBScore;
})