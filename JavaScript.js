let humanScore = 0;
let computerScore = 0;

//This function will randomly choose rock, paper or scissors 
function getComputerChoice() {
    let randNum = Math.random(); //randNum will be between 0 and 1 so we can devide 1 to three ranges and assign each range to a value
    if (randNum < 0.33) {
        return "Rock";
    } else if (randNum > 0.66) {
        return "Paper"
    } else {
        return "Scissors"
    }
}
// This function will caputure the player's choice using the bulit prompt function
function getHumanChoice() {
    //promt the user to input rock, paper or scissors
    //return that input
    let userInput = prompt("Enter your choice (Rock - Paper - Scissors)");
    return userInput;
}

// This function will compare the player's and the computer choices and announce the winner in each round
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
// This function will be the main function that will start the game
// It will allow the player to play 5 rounds before printing the scores and the overall winner
function playGame() {
    for (let i = 0; i < 5; i++) {
        const humanChoice = getHumanChoice().toLowerCase();
        const computerChoice = getComputerChoice().toLowerCase();
        playRound(humanChoice, computerChoice); // Calls the playRound func and passes it the choices 
    }
    console.log(`Your score: ${humanScore}`)
    console.log(`Computer's score: ${computerScore}`)
    getWinner()
}
// This function is responsible for annoncing the overall winner and it's called at the end of the playGame function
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
//This is where it all begins
playGame();