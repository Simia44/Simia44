//#region HTML Elements
const correctBtn = document.querySelectorAll(".correct-btn");
const questionsContainer = document.querySelector(".questions-container");
const resultsContainer = document.querySelector(".results-container");
const titleContainer = document.querySelector(".title-container");
const resultsDisplay = document.querySelectorAll(".results");
const showNextQuestionBtn = document.querySelectorAll(".show-next-question-btn")
const correct = document.getElementById("correct");
const incorrect = document.getElementById("incorrect");
const questionCounter = document.getElementById("question-counter");


const questionOneContainer = document.querySelector(".question-one-container");
const correctResultDisplayOne = document.getElementById("correct-result-display-one");
const incorrectResultDisplayOne = document.getElementById("incorrect-result-display-one");
const showQuestionTwoBtn = document.getElementById("show-question-two-btn")

const questionTwoContainer = document.querySelector(".question-two-container");
const correctResultDisplayTwo = document.getElementById("correct-result-display-two");
const incorrectResultDisplayTwo = document.getElementById("incorrect-result-display-two");
const showQuestionThreeBtn = document.getElementById("show-question-three-btn");

const questionThreeContainer = document.querySelector(".question-three-container");
const correctResultDisplayThree = document.getElementById("correct-result-display-three");
const incorrectResultDisplayThree = document.getElementById("incorrect-result-display-three");
const showQuestionFourBtn = document.getElementById("show-question-four-btn");

const questionFourContainer = document.querySelector(".question-four-container");
const correctResultDisplayFour = document.getElementById("correct-result-display-four");
const incorrectResultDisplayFour = document.getElementById("incorrect-result-display-four");
const showQuestionFiveBtn = document.getElementById("show-question-five-btn");

const questionFiveContainer = document.querySelector(".question-five-container");
const correctResultDisplayFive = document.getElementById("correct-result-display-five");
const incorrectResultDisplayFive = document.getElementById("incorrect-result-display-five");
const showQuestionSixBtn = document.getElementById("show-question-six-btn");

const questionSixContainer = document.querySelector(".question-six-container");
const correctResultDisplaySix = document.getElementById("correct-result-display-six");
const incorrectResultDisplaySix = document.getElementById("incorrect-result-display-six");
const showQuestionSevenBtn = document.getElementById("show-question-seven-btn");

const questionSevenContainer = document.querySelector(".question-seven-container");
const correctResultDisplaySeven = document.getElementById("correct-result-display-seven");
const incorrectResultDisplaySeven = document.getElementById("incorrect-result-display-seven");
const showQuestionEightBtn = document.getElementById("show-question-eight-btn");

const questionEightContainer = document.querySelector(".question-eight-container");
const correctResultDisplayEight = document.getElementById("correct-result-display-eight");
const incorrectResultDisplayEight = document.getElementById("incorrect-result-display-eight");
const showQuestionNineBtn = document.getElementById("show-question-nine-btn");

const questionNineContainer = document.querySelector(".question-nine-container");
const correctResultDisplayNine = document.getElementById("correct-result-display-nine");
const incorrectResultDisplayNine = document.getElementById("incorrect-result-display-nine");
const showQuestionTenBtn = document.getElementById("show-question-ten-btn");

const questionTenContainer = document.querySelector(".question-ten-container");
const correctResultDisplayTen = document.getElementById("correct-result-display-ten");
const incorrectResultDisplayTen = document.getElementById("incorrect-result-display-ten");
const showQuestionElevenBtn = document.getElementById("show-question-eleven-btn");

const questionElevenContainer = document.querySelector(".question-eleven-container");
const correctResultDisplayEleven = document.getElementById("correct-result-display-eleven");
const incorrectResultDisplayEleven = document.getElementById("incorrect-result-display-eleven");
const showQuestionTwelveBtn = document.getElementById("show-question-twelve-btn");

const questionTwelveContainer = document.querySelector(".question-twelve-container");
const correctResultDisplayTwelve = document.getElementById("correct-result-display-twelve");
const incorrectResultDisplayTwelve = document.getElementById("incorrect-result-display-twelve");
const showQuestionThirteenBtn = document.getElementById("show-question-thirteen-btn");

const questionThirteenContainer = document.querySelector(".question-thirteen-container");
const correctResultDisplayThirteen = document.getElementById("correct-result-display-thirteen");
const incorrectResultDisplayThirteen = document.getElementById("incorrect-result-display-thirteen");
const showQuestionFourteenBtn = document.getElementById("show-question-fourteen-btn");

const questionFourteenContainer = document.querySelector(".question-fourteen-container");
const correctResultDisplayFourteen = document.getElementById("correct-result-display-fourteen");
const incorrectResultDisplayFourteen = document.getElementById("incorrect-result-display-fourteen");
const showQuestionFifteenBtn = document.getElementById("show-question-fifteen-btn");

const questionFifteenContainer = document.querySelector(".question-fifteen-container");
const correctResultDisplayFifteen = document.getElementById("correct-result-display-fifteen");
const incorrectResultDisplayFifteen = document.getElementById("incorrect-result-display-fifteen");
const showEndScreenBtn = document.getElementById("show-end-screen-btn");

const endScreenContainer = document.querySelector(".end-screen-container");
const scoreDisplay = document.getElementById("score-display");
//#endregion

//#region Run Content
run();

function run() {
  hideContent();

  let score = 0;
  correctBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
      score++
      console.log(score) 
      });
    });
  
  showEndScreenBtn.addEventListener("click", () => {
  showEndScreen(score);
  });
}


function hideContent() {
  questionsContainer.style.visibility = "hidden";
  resultsContainer.style.visibility = "hidden";
  questionCounter.style.visibility = "hidden";
  endScreenContainer.style.visibility = "hidden";
}
//#endregion


//#region Question One Content
function displayQuestionOne() {
  titleContainer.style.visibility = "hidden";
  questionOneContainer.style.visibility = "visible";
  questionCounter.style.visibility = "visible"
  questionCounter.textContent = `Question 1`
}

function questionOneCorrect() {
  questionOneContainer.style.visibility = "hidden";
  correct.style.visibility = "visible";
  correctResultDisplayOne.style.visibility = "visible";
  showQuestionTwoBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
  
}

function questionOneIncorrect() {
  questionOneContainer.style.visibility = "hidden";
  incorrect.style.visibility = "visible";
  incorrectResultDisplayOne.style.visibility = "visible";
  showQuestionTwoBtn.style.visibility = "visible"
  questionCounter.style.visibility = "hidden";

}
//#endregion

//#region Question Two Content
function showQuestionTwo() {
  resultsDisplay.forEach((e) => {
    e.style.visibility = "hidden";
  })
  showNextQuestionBtn.forEach((e) => {
    e.style.visibility = "hidden";
  })
  
  correct.style.visibility = "hidden";
  incorrect.style.visibility = "hidden";

  questionTwoContainer.style.visibility = "visible";
  questionCounter.style.visibility = "visible";
  questionCounter.textContent = `Question 2`;
}

function questionTwoCorrect() {
  questionTwoContainer.style.visibility = "hidden";
  correct.style.visibility = "visible"
  correctResultDisplayTwo.style.visibility = "visible";
  showQuestionThreeBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}


function questionTwoIncorrect() {
  questionTwoContainer.style.visibility = "hidden";
  incorrect.style.visibility = "visible";
  incorrectResultDisplayTwo.style.visibility = "visible";
  showQuestionThreeBtn.style.visibility = "visible"
  questionCounter.style.visibility = "hidden";
}
//#endregion

//#region Question Three Content
function showQuestionThree() {
  resultsDisplay.forEach((e) => {
    e.style.visibility = "hidden";
  })
  showNextQuestionBtn.forEach((e) => {
    e.style.visibility = "hidden";
  })

  correct.style.visibility = "hidden";
  incorrect.style.visibility = "hidden";

  questionThreeContainer.style.visibility = "visible";
  questionCounter.style.visibility = "visible";
  questionCounter.textContent = `Question 3`;
}

function questionThreeCorrect() {
  questionThreeContainer.style.visibility = "hidden";
  correct.style.visibility = "visible";
  correctResultDisplayThree.style.visibility = "visible";
  showQuestionFourBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}


function questionThreeIncorrect() {
  questionThreeContainer.style.visibility = "hidden";
  incorrect.style.visibility = "visible";
  incorrectResultDisplayThree.style.visibility = "visible";
  showQuestionFourBtn.style.visibility = "visible"
  questionCounter.style.visibility = "hidden";
}
//#endregion

//#region Question Four Content
function showQuestionFour() {
  resultsDisplay.forEach((e) => {
    e.style.visibility = "hidden";
  })
  showNextQuestionBtn.forEach((e) => {
    e.style.visibility = "hidden";
  })

  correct.style.visibility = "hidden";
  incorrect.style.visibility = "hidden";

  questionFourContainer.style.visibility = "visible";
  questionCounter.style.visibility = "visible";
  questionCounter.textContent = `Question 4`;
}

function questionFourCorrect() {
  questionFourContainer.style.visibility = "hidden";
  correct.style.visibility = "visible";
  correctResultDisplayFour.style.visibility = "visible";
  showQuestionFiveBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}


function questionFourIncorrect() {
  questionFourContainer.style.visibility = "hidden";
  incorrect.style.visibility = "visible";
  incorrectResultDisplayFour.style.visibility = "visible";
  showQuestionFiveBtn.style.visibility = "visible"
  questionCounter.style.visibility = "hidden";
}
//#endregion

//#region Question Five Content
function showQuestionFive() {
  resultsDisplay.forEach((e) => {
    e.style.visibility = "hidden";
  })
  showNextQuestionBtn.forEach((e) => {
    e.style.visibility = "hidden";
  })

  correct.style.visibility = "hidden";
  incorrect.style.visibility = "hidden";

  questionFiveContainer.style.visibility = "visible";
  questionCounter.style.visibility = "visible";
  questionCounter.textContent = `Question 5`;
}

function questionFiveCorrect() {
  questionFiveContainer.style.visibility = "hidden";
  correct.style.visibility = "visible";
  correctResultDisplayFive.style.visibility = "visible";
  showQuestionSixBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}


function questionFiveIncorrect() {
  questionFiveContainer.style.visibility = "hidden";
  incorrect.style.visibility = "visible";
  incorrectResultDisplayFive.style.visibility = "visible";
  showQuestionSixBtn.style.visibility = "visible"
  questionCounter.style.visibility = "hidden";
}
//#endregion

//#region Question Six Content
function showQuestionSix() {
  resultsDisplay.forEach((e) => {
    e.style.visibility = "hidden";
  })
  showNextQuestionBtn.forEach((e) => {
    e.style.visibility = "hidden";
  })

  correct.style.visibility = "hidden";
  incorrect.style.visibility = "hidden";

  questionSixContainer.style.visibility = "visible";
  questionCounter.style.visibility = "visible";
  questionCounter.textContent = `Question 6`;
}

function questionSixCorrect() {
  questionSixContainer.style.visibility = "hidden";
  correct.style.visibility = "visible";
  correctResultDisplaySix.style.visibility = "visible";
  showQuestionSevenBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}


function questionSixIncorrect() {
  questionSixContainer.style.visibility = "hidden";
  incorrect.style.visibility = "visible";
  incorrectResultDisplaySix.style.visibility = "visible";
  showQuestionSevenBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}
//#endregion

//#region Question Seven Content
function showQuestionSeven() {
  resultsDisplay.forEach((e) => {
    e.style.visibility = "hidden";
  })
  showNextQuestionBtn.forEach((e) => {
    e.style.visibility = "hidden";
  })

  correct.style.visibility = "hidden";
  incorrect.style.visibility = "hidden";

  questionSevenContainer.style.visibility = "visible";
  questionCounter.style.visibility = "visible";
  questionCounter.textContent = `Question 7`;
}

function questionSevenCorrect() {
  questionSevenContainer.style.visibility = "hidden";
  correct.style.visibility = "visible";
  correctResultDisplaySeven.style.visibility = "visible";
  showQuestionEightBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}


function questionSevenIncorrect() {
  questionSevenContainer.style.visibility = "hidden";
  incorrect.style.visibility = "visible";
  incorrectResultDisplaySeven.style.visibility = "visible";
  showQuestionEightBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}
//#endregion

//#region Question Eight Content
function showQuestionEight() {
  resultsDisplay.forEach((e) => {
    e.style.visibility = "hidden";
  })
  showNextQuestionBtn.forEach((e) => {
    e.style.visibility = "hidden";
  })

  correct.style.visibility = "hidden";
  incorrect.style.visibility = "hidden";

  questionEightContainer.style.visibility = "visible";
  questionCounter.style.visibility = "visible";
  questionCounter.textContent = `Question 8`;
}

function questionEightCorrect() {
  questionEightContainer.style.visibility = "hidden";
  correct.style.visibility = "visible";
  correctResultDisplayEight.style.visibility = "visible";
  showQuestionNineBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}


function questionEightIncorrect() {
  questionEightContainer.style.visibility = "hidden";
  incorrect.style.visibility = "visible";
  incorrectResultDisplayEight.style.visibility = "visible";
  showQuestionNineBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}
//#endregion

//#region Question Nine Content
function showQuestionNine() {
  resultsDisplay.forEach((e) => {
    e.style.visibility = "hidden";
  })
  showNextQuestionBtn.forEach((e) => {
    e.style.visibility = "hidden";
  })

  correct.style.visibility = "hidden";
  incorrect.style.visibility = "hidden";

  questionNineContainer.style.visibility = "visible";
  questionCounter.style.visibility = "visible";
  questionCounter.textContent = `Question 9`;
}

function questionNineCorrect() {
  questionNineContainer.style.visibility = "hidden";
  correct.style.visibility = "visible";
  correctResultDisplayNine.style.visibility = "visible";
  showQuestionTenBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}


function questionNineIncorrect() {
  questionNineContainer.style.visibility = "hidden";
  incorrect.style.visibility = "visible";
  incorrectResultDisplayNine.style.visibility = "visible";
  showQuestionTenBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}
//#endregion

//#region Question Ten Content
function showQuestionTen() {
  resultsDisplay.forEach((e) => {
    e.style.visibility = "hidden";
  })
  showNextQuestionBtn.forEach((e) => {
    e.style.visibility = "hidden";
  })

  correct.style.visibility = "hidden";
  incorrect.style.visibility = "hidden";

  questionTenContainer.style.visibility = "visible";
  questionCounter.style.visibility = "visible";
  questionCounter.textContent = `Question 10`;
}

function questionTenCorrect() {
  questionTenContainer.style.visibility = "hidden";
  correct.style.visibility = "visible";
  correctResultDisplayTen.style.visibility = "visible";
  showQuestionElevenBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}


function questionTenIncorrect() {
  questionTenContainer.style.visibility = "hidden";
  incorrect.style.visibility = "visible";
  incorrectResultDisplayTen.style.visibility = "visible";
  showQuestionElevenBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}
//#endregion

//#region Question Eleven Content
function showQuestionEleven() {
  resultsDisplay.forEach((e) => {
    e.style.visibility = "hidden";
  })
  showNextQuestionBtn.forEach((e) => {
    e.style.visibility = "hidden";
  })

  correct.style.visibility = "hidden";
  incorrect.style.visibility = "hidden";

  questionElevenContainer.style.visibility = "visible";
  questionCounter.style.visibility = "visible";
  questionCounter.textContent = `Question 11`;
}

function questionElevenCorrect() {
  questionElevenContainer.style.visibility = "hidden";
  correct.style.visibility = "visible";
  correctResultDisplayEleven.style.visibility = "visible";
  showQuestionTwelveBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}


function questionElevenIncorrect() {
  questionElevenContainer.style.visibility = "hidden";
  incorrect.style.visibility = "visible";
  incorrectResultDisplayEleven.style.visibility = "visible";
  showQuestionTwelveBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}
//#endregion

//#region Question Twelve Content
function showQuestionTwelve() {
  resultsDisplay.forEach((e) => {
    e.style.visibility = "hidden";
  })
  showNextQuestionBtn.forEach((e) => {
    e.style.visibility = "hidden";
  })

  correct.style.visibility = "hidden";
  incorrect.style.visibility = "hidden";

  questionTwelveContainer.style.visibility = "visible";
  questionCounter.style.visibility = "visible";
  questionCounter.textContent = `Question 12`;
}

function questionTwelveCorrect() {
  questionTwelveContainer.style.visibility = "hidden";
  correct.style.visibility = "visible";
  correctResultDisplayTwelve.style.visibility = "visible";
  showQuestionThirteenBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}


function questionTwelveIncorrect() {
  questionTwelveContainer.style.visibility = "hidden";
  incorrect.style.visibility = "visible";
  incorrectResultDisplayTwelve.style.visibility = "visible";
  showQuestionThirteenBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}
//#endregion

//#region Question Thirteen Content
function showQuestionThirteen() {
  resultsDisplay.forEach((e) => {
    e.style.visibility = "hidden";
  })
  showNextQuestionBtn.forEach((e) => {
    e.style.visibility = "hidden";
  })

  correct.style.visibility = "hidden";
  incorrect.style.visibility = "hidden";

  questionThirteenContainer.style.visibility = "visible";
  questionCounter.style.visibility = "visible";
  questionCounter.textContent = `Question 13`;
}

function questionThirteenCorrect() {
  questionThirteenContainer.style.visibility = "hidden";
  correct.style.visibility = "visible";
  correctResultDisplayThirteen.style.visibility = "visible";
  showQuestionFourteenBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}


function questionThirteenIncorrect() {
  questionThirteenContainer.style.visibility = "hidden";
  incorrect.style.visibility = "visible";
  incorrectResultDisplayThirteen.style.visibility = "visible";
  showQuestionFourteenBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}
//#endregion

//#region Question Fourteen Content
function showQuestionFourteen() {
  resultsDisplay.forEach((e) => {
    e.style.visibility = "hidden";
  })
  showNextQuestionBtn.forEach((e) => {
    e.style.visibility = "hidden";
  })

  correct.style.visibility = "hidden";
  incorrect.style.visibility = "hidden";

  questionFourteenContainer.style.visibility = "visible";
  questionCounter.style.visibility = "visible";
  questionCounter.textContent = `Question 14`;
}

function questionFourteenCorrect() {
  questionFourteenContainer.style.visibility = "hidden";
  correct.style.visibility = "visible";
  correctResultDisplayFourteen.style.visibility = "visible";
  showQuestionFifteenBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}


function questionFourteenIncorrect() {
  questionFourteenContainer.style.visibility = "hidden";
  incorrect.style.visibility = "visible";
  incorrectResultDisplayFourteen.style.visibility = "visible";
  showQuestionFifteenBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}
//#endregion

//#region Question Fifteen Content
function showQuestionFifteen() {
  resultsDisplay.forEach((e) => {
    e.style.visibility = "hidden";
  })
  showNextQuestionBtn.forEach((e) => {
    e.style.visibility = "hidden";
  })

  correct.style.visibility = "hidden";
  incorrect.style.visibility = "hidden";

  questionFifteenContainer.style.visibility = "visible";
  questionCounter.style.visibility = "visible";
  questionCounter.textContent = `Question 15`;
}

function questionFifteenCorrect() {
  questionFifteenContainer.style.visibility = "hidden";
  correct.style.visibility = "visible";
  correctResultDisplayFifteen.style.visibility = "visible";
  showEndScreenBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}


function questionFifteenIncorrect() {
  questionFifteenContainer.style.visibility = "hidden";
  incorrect.style.visibility = "visible";
  incorrectResultDisplayFifteen.style.visibility = "visible";
  showEndScreenBtn.style.visibility = "visible";
  questionCounter.style.visibility = "hidden";
}
//#endregion

//#region End Screen Content
function showEndScreen(score) {
  resultsDisplay.forEach((e) => {
    e.style.visibility = "hidden";
  })
  showNextQuestionBtn.forEach((e) => {
    e.style.visibility = "hidden";
  })

  correct.style.visibility = "hidden";
  incorrect.style.visibility = "hidden";

  endScreenContainer.style.visibility = "visible";
  scoreDisplay.textContent = `Questions Correct: ${score}/15`
}
//#endregion