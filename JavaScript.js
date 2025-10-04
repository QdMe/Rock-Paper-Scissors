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
    let userInput = prompt("Enter your choice (Rock - Paper - Scissors").toLowerCase();
    return userInput;
}
console.log(getHumanChoice())