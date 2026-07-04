

function getComputerChoice () {
    let number = Math.floor(Math.random() * 3);

    switch (number) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
    }
}

function getHumanChoice () {
    let promptChoice = prompt("Rock, Paper, or Scissors?");
    return promptChoice;
}

function playRound () {
    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice();
    let outcome = "";
    let choice = humanChoice.toLowerCase();

    if (choice == computerChoice) {
        console.log("Tie!");
        outcome = "tie";
    }
    
    else if (choice == "rock" && computerChoice == "paper"){
        outcome = "loss";
        console.log("Computer Wins!");
    } else if (choice == "rock" && computerChoice == "scissors") {
        outcome = "win";
        console.log("You Win!");
    }
    
    else if (choice == "paper" && computerChoice == "rock"){
        outcome = "win";
        console.log("You Win!");
    } else if (choice == "paper" && computerChoice == "scissors") {
        outcome = "loss";
        console.log("Computer Wins!");
    }
    
    else if (choice == "scissors" && computerChoice == "rock"){
        outcome = "loss";
        console.log("Computer Wins!");
    } else if (choice == "scissors" && computerChoice == "paper") {
        outcome = "win";
        console.log("You Win!");
    }

    console.log("Your choice: " + humanChoice);
    console.log("Computer choice: " + computerChoice);
    console.log(outcome);
    return outcome;
}

function playGame () {
    let humanScore = 0;
    let computerScore = 0;

    for (let i = 0; i < 5; i++) {
        let victory = playRound();
        
        if (victory == "win") {
            humanScore += 1;
        } else if (victory == "loss") {
            computerScore += 1;
        }
    }
    console.log("Final Score: " + humanScore + " : " + computerScore);
}