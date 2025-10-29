let humanScore = 0;
let computerScore = 0;

// Buttons with eventListeners
const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const secissorsBtn = document.getElementById("scissors");
const result = document.getElementById("result");
const human = document.getElementById("humanScore");
const computer = document.getElementById("computerScore");

rockBtn.addEventListener("click", playRound);
paperBtn.addEventListener("click", playRound);
secissorsBtn.addEventListener("click", playRound);

// When clicked
//This function will randomly choose rock, paper or scissors
function getComputerChoice() {
  let randNum = Math.random(); //randNum will be between 0 and 1 so we can devide 1 to three ranges and assign each range to a value
  if (randNum < 0.33) {
    return "rock";
  } else if (randNum > 0.66) {
    return "paper";
  } else {
    return "scissors";
  }
}
computer.textContent = "Computer: " + computerScore;
human.textContent = "You: " + humanScore;

// This function will compare the player's and the computer choices and announce the winner in each round
function playRound(e) {
  let humanChoice = e.target.textContent.toLowerCase();
  let computerChoice = getComputerChoice();
  if (humanChoice == "rock" && computerChoice == "paper") {
    result.textContent = "You lose! Paper beats Rock";
    computerScore++;
  } else if (humanChoice == "rock" && computerChoice == "scissors") {
    result.textContent = "You Win! Rock beats Scissors";
    humanScore++;
  } else if (humanChoice == "paper" && computerChoice == "rock") {
    result.textContent = "You Win! Paper beats Rock";
    humanScore++;
  } else if (humanChoice == "paper" && computerChoice == "scissors") {
    result.textContent = "You lose! Scissors beats Paper";
    computerScore++;
  } else if (humanChoice == "scissors" && computerChoice == "rock") {
    result.textContent = "You lose! Rock beats Scissors";
    computerScore++;
  } else if (humanChoice == "scissors" && computerChoice == "paper") {
    result.textContent = "You Win! Scissors beats paper";
    humanScore++;
  } else {
    result.textContent = "It's a tie!";
  }
  result.style.background = "rgba(244, 129, 13, 1)";
  result.style.color = "rgba(255, 255, 255, 1)";

  computer.textContent = "Computer: " + computerScore;
  human.textContent = "You: " + humanScore;

  //Display human and computer choices
  const showHuman = document.getElementById("yourChoice");
  const showComputer = document.getElementById("computerChoice");

  showComputer.textContent = "Computer choose: " + computerChoice.toUpperCase();
  showHuman.textContent = "You choose: " + humanChoice.toUpperCase();

  if (humanScore == 5 || computerScore == 5) {
    if (humanScore == 5) {
      result.textContent = `Yayy, You win!`;
      result.style.background = "rgba(0, 255, 85, 1)";
      result.style.color = "rgba(19, 123, 54, 1)";
    } else {
      result.textContent = `Ohhh, You lost!`;
      result.style.background = "rgba(238, 130, 98, 0.88)";
      result.style.color = "rgba(175, 56, 19, 1)";
    }
    computerScore = 0;
    humanScore = 0;
  }
}
