//#region HTML Elements
const display = document.getElementById("display");
const humanScoreDisplay = document.getElementById("human-score-display");
const scoreSummmaryDisplay = document.getElementById("score-summary-display");
const computerScoreDisplay = document.getElementById("computer-score-display");
const mainContainer = document.querySelectorAll(".main-container");
const usernameContainer = document.querySelectorAll(".username-container");
const username = document.getElementById("username-input");
const playerBtns = document.querySelectorAll(".player-btns")
const newRoundContainer = document.querySelectorAll(".new-round-container");
//#endregion

//#region Run Content
mainContainer.forEach((el) => {
  el.style.visibility = "hidden";
})
newRoundContainer.forEach((el) => {
  el.style.visibility = "hidden";
})



let humanScore = 0;
let computerScore = 0;
let roundNum = 1;

function run() {
  usernameContainer.forEach((el) => {
    el.style.visibility = "hidden";
  });
  mainContainer.forEach((el) => {
    el.style.visibility = "visible";
  });
  display.style.visibility = "visible";

  if (username.value === "") {
    username.value = "User"
  }
  humanScoreDisplay.textContent = `${username.value} Score: 0`
}
//#endregion

//#region Play Round Content
  //#region Play Round
function playRound(humanChoice, computerChoice) {
  
  const options = ["rock", "paper", "scissors", "lizard", "spock"];
  computerChoice = options[Math.floor(Math.random() * 5)];

  if (humanChoice === computerChoice) {
    display.textContent = `Both chose ${humanChoice.toUpperCase()}`
    scoreSummmaryDisplay.textContent = `Draw`;
  }
  //#endregion
  //#region Rock
  else if (humanChoice === "rock" && computerChoice === "scissors") {
    humanScore++;
    display.textContent = `ROCK crushes SCISSORS`;
    scoreSummmaryDisplay.textContent = `${username.value} +1`;
  } 
  
  else if (computerChoice === "rock" && humanChoice === "scissors") {
    computerScore++;
    display.textContent = `SCISSORS gets crushed by ROCK`;
    scoreSummmaryDisplay.textContent = `Computer + 1`
  }

  else if (humanChoice === "rock" && computerChoice === "lizard") {
    humanScore++;
    display.textContent = `ROCK crushes LIZARD`;
    scoreSummmaryDisplay.textContent = `${username.value} +1`;
  } 
  
  else if (computerChoice === "rock" && humanChoice === "lizard") {
    computerScore++;
    display.textContent = `LIZARD gets crushed by ROCK`;
    scoreSummmaryDisplay.textContent = `Computer + 1`
  }
  //#endregion
  //#region Paper
  else if (humanChoice === "paper" && computerChoice === "rock") {
    humanScore++;
    display.textContent = `PAPER covers ROCK`;
    scoreSummmaryDisplay.textContent = `${username.value} +1`;
  } 
  
  else if (computerChoice === "paper" && humanChoice === "rock") {
    computerScore++;
    display.textContent = `ROCK gets covered by SCISSORS`;
    scoreSummmaryDisplay.textContent = `Computer + 1`
  }

  else if (humanChoice === "paper" && computerChoice === "spock") {
    humanScore++;
    display.textContent = `PAPER disproves SPOCK`;
    scoreSummmaryDisplay.textContent = `${username.value} +1`;
  } 
  
  else if (computerChoice === "paper" && humanChoice === "spock") {
    computerScore++;
    display.textContent = `SPOCK gets disproved by PAPER`;
    scoreSummmaryDisplay.textContent = `Computer + 1`
  }
  //#endregion
  //#region Scissors
  else if (humanChoice === "scissors" && computerChoice === "paper") {
    humanScore++;
    display.textContent = `SCISSORS cuts PAPER`;
    scoreSummmaryDisplay.textContent = `${username.value} +1`;
  } 
  
  else if (computerChoice === "scissors" && humanChoice === "paper") {
    computerScore++;
    display.textContent = `PAPER gets cut by SCISSORS`;
    scoreSummmaryDisplay.textContent = `Computer + 1`
  }

  else if (humanChoice === "scissors" && computerChoice === "lizard") {
    humanScore++;
    display.textContent = `SCISSORS decapitates SPOCK`;
    scoreSummmaryDisplay.textContent = `${username.value} +1`;
  } 
  
  else if (computerChoice === "scissors" && humanChoice === "lizard") {
    computerScore++;
    display.textContent = `SPOCK gets decapitated by SCISSORS`;
    scoreSummmaryDisplay.textContent = `Computer + 1`
  }
  //#endregion
  //#region Lizard
  else if (humanChoice === "lizard" && computerChoice === "spock") {
    humanScore++;
    display.textContent = `LIZARD poisons SPOCK`;
    scoreSummmaryDisplay.textContent = `${username.value} +1`;
  } 
  
  else if (computerChoice === "lizard" && humanChoice === "spock") {
    computerScore++;
    display.textContent = `SPOCK gets poisoned by LIZARD`;
    scoreSummmaryDisplay.textContent = `Computer + 1`
  }

  else if (humanChoice === "lizard" && computerChoice === "paper") {
    humanScore++;
    display.textContent = `LIZARD eats PAPER`;
    scoreSummmaryDisplay.textContent = `${username.value} +1`;
  } 
  
  else if (computerChoice === "lizad" && humanChoice === "paper") {
    computerScore++;
    display.textContent = `PAPER gets eaten by LIZARD`;
    scoreSummmaryDisplay.textContent = `Computer + 1`
  }
  //#endregion
  //#region Spock
  else if (humanChoice === "spock" && computerChoice === "scissors") {
    humanScore++;
    display.textContent = `SPOCK smashes SCISSORS`;
    scoreSummmaryDisplay.textContent = `${username.value} +1`;
  } 
  
  else if (computerChoice === "spock" && humanChoice === "scissors") {
    computerScore++;
    display.textContent = `SCISSORS get smashed by SPOCK`;
    scoreSummmaryDisplay.textContent = `Computer + 1`
  }

  else if (humanChoice === "spock" && computerChoice === "rock") {
    humanScore++;
    display.textContent = `SPOCK vaporises ROCK`;
    scoreSummmaryDisplay.textContent = `${username.value} +1`;
  } 
  
  else if (computerChoice === "spock" && humanChoice === "rock") {
    computerScore++;
    display.textContent = `ROCK gets vaporised by SPOCK`;
    scoreSummmaryDisplay.textContent = `Computer + 1`
  }

  //#endregion
  humanScoreDisplay.textContent = `${username.value} Score: ${humanScore}`
  computerScoreDisplay.textContent = `Computer Score: ${computerScore}`
  lookForWinner()
}
//#endregion

//#region Look For Winner
function lookForWinner() {
  if (humanScore === 5) {
    display.style.padding = "2em";
    display.textContent = `${username.value} wins round ${roundNum}!`;
    scoreSummmaryDisplay.textContent = ``;
    playerBtns.forEach((el) => {
      el.style.visibility = "hidden";
    });
    newRoundContainer.forEach((el) => {
      el.style.visibility = "visible"
    });
  } else if (computerScore === 5) {
    display.style.padding = "2em";
    display.textContent = `Computer wins round ${roundNum}!`
    scoreSummmaryDisplay.textContent = ``;
    playerBtns.forEach((el) => {
      el.style.visibility = "hidden";
    });
    newRoundContainer.forEach((el) => {
      el.style.visibility = "visible"
    });
  }
}
//#endregion

//#region New Round
function newRound() {
  roundNum++;
  humanScore = 0;
  computerScore = 0;
  display.style.padding = "1em";
  display.textContent = `Round ${roundNum}`
  humanScoreDisplay.textContent = `${username.value} Score: `
  computerScoreDisplay.textContent = `Computer Score: `
  newRoundContainer.forEach((el) => {
    el.style.visibility = "hidden";
  });
  playerBtns.forEach((el) => {
    el.style.visibility = "visible";
  })
}
//#endregion