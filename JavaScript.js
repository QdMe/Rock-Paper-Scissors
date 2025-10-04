let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let randNum = Math.random();
    if (randNum < 0.33) {
        return "Rock";
    } else if (randNum > 0.66) {
        return "Paper"
    } else {
        return "Scissors"
    }
}

function getHumanChoice() {
    //promt the user to input rock, paper or scissors
    //return that input
    let userInput = prompt("Enter your choice (Rock - Paper - Scissors");
    return userInput;
}

function playRound(humanChoice, computerChoice) {

    if (humanChoice == "rock" && computerChoice == "paper") {
        console.log("You lose! Paper beats Rock");
        computerScore++;
    } else if (humanChoice == "rock" && computerChoice == "scissors") {
        console.log("You Win! Rock beats Scissors");
        humanScore++;
    } else if (humanChoice == "paper" && computerChoice == "rock") {
        console.log("You Win! Paper beats Rock");
        humanScore++;
    } else if (humanChoice == "paper" && computerChoice == "scissors") {
        console.log("You lose! Scissors beats Paper");
        computerScore++;
    } else if (humanChoice == "scissors" && computerChoice == "rock") {
        console.log("You lose! Rock beats Scissors");
        computerScore++;
    } else if (humanChoice == "scissors" && computerChoice == "paper") {
        console.log("You Win! scissors beats paper");
        humanScore++;
    }
    else {
        console.log("It's a tie!");
    }
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        const humanChoice = getHumanChoice().toLowerCase();
        const computerChoice = getComputerChoice().toLowerCase();
        playRound(humanChoice, computerChoice);
    }
    console.log(`Your score: ${humanScore}`)
    console.log(`Computer's score: ${computerScore}`)
    getWinner()
}

function getWinner() {
    console.log("The winner is: ")
    if (humanScore > computerScore) {
        console.log("You")
    } else if (humanScore < computerScore) {
        console.log("The Computer")
    } else {
        console.log("It's a tie")
    }
}

playGame();