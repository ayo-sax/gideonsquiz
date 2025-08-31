const questions = [
  {
    question: " Which method is used to find the length of a string in JavaScript?",
    options: [
      "size()",
      "count()",
      "length",
      "getLength()"
    ],
    answer: 2
  },

  {
    question:
      " What is the result of the following code? console.log(2 * 5);",
    options: ["10", "NaN", "25", "undefined"],
    answer: 0
  },

  {
    question:
      " Which of the following is NOT a looping structure in JavaScript?",
    options: [
      "for",
      "while",
      "do...while",
      "foreachloop"
    ],
    answer: 3
  },

  {
    question:
      "What is the purpose of the isNaN() function in JavaScript?",
    options: [
      "To check if a value is a number",
      "To check if a value is not a number ",
      "To convert a value to a number",
      "To round a number"
    ],
    answer: 1
  },

  {
    question: "Which of the following is a way to define a function in JavaScript?",
    options: [
      "def myFunction()",
      'function myFunction()',
      "create myFunction()",
      "method myFunction()"
    ],
    answer: 1
  }
];

let currentQuestionIndex = 0;
let score = 0;
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("nextButton");
const scoreElement = document.getElementById("result");


function loadQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.innerText = currentQuestion.question;
  optionsElement.innerHTML = "";
    
  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.innerText = option;
    button.classList.add("option");
    button.addEventListener("click", () => selectAnswer(index));
    optionsElement.appendChild(button);
  });

  nextButton.style.display = "none";
}

function selectAnswer(selectedIndex) {
  const currentQuestion = questions[currentQuestionIndex];
  const options = document.querySelectorAll(".option");
  if (selectedIndex === currentQuestion.answer) {
    options[selectedIndex].classList.add("correct");
    score++;
  } else {
    options[selectedIndex].classList.add("wrong");
    options[currentQuestion.answer].classList.add("correct");
  }
  disableOptions();
}

function disableOptions() {
  const options = document.querySelectorAll(".option");
  options.forEach((option) => (option.disabled = true));
  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz").classList.add("result");
  scoreElement.classList.remove("result");
  scoreElement.innerHTML =  `
    <h2>Result</h2>
    <p id="score">Your score: ${score}</p>
    <button onclick="quizReload()">Restart Quiz</button>
  `;
}

function quizReload () {
  currentQuestionIndex = 0;
  score = 0;
  scoreElement.classList.add("result");
  document.getElementById("quiz").classList.remove("result");
  loadQuestion();
}

loadQuestion();