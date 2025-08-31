const questions = [
  {
    question: "What is the virtual DOM in React?",
    options: [
      "A copy of the real DOM that is stored in the browser",
      "A lightweight representation of the real DOM",
      "A database structure used for storing components",
      "A new type of HTML"
    ],
    answer: 1
  },

  {
    question:
      " Which hook is used to perform side effects in a functional component?",
    options: ["useState", "useEffect", "useContext", "useReducer"],
    answer: 1
  },

  {
    question:
      "What is the correct syntax for importing a React component?",
    options: [
      "import Component from './Component';",
      "require('./Component');",
      "include './Component';",
      "export Component './Component';"
    ],
    answer: 0
  },

  {
    question:
      "What is the purpose of the key prop in React?",
    options: [
      "To pass data to child components",
      "To uniquely identify elements in a list",
      "To set the state of a component",
      "To bind an event to a component"
    ],
    answer: 1
  },

  {
    question: " Which of the following is true about React components?",
    options: [
      "They can only be class-based",
      'They cannot accept props',
      "They can be functional or class-based",
      "They must always be stateful"
    ],
    answer: 2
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