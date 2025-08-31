const questions = [
  {
    question: "What is full meaning of CSS?",
    options: [
      "Cascaded style sheets",
      "Classing style shit",
      "Cascading style shit",
      "Cascading style sheets"
    ],
    answer: 3
  },

  {
    question:
      "Which of the following is a correct syntax in CSS?",
    options: [
     "body = {color: red}",
     "body: color = red;",
     "body {color: red;}",
     "body -> color: red"],
    answer: 1
  },

  {
    question:
      "CSS is used to __________.",
    options: [
      "Add logic to web pages",
      "Style the HTML content",
      " Connect databases",
      "Create animations only"
    ],
    answer: 1
  },

  {
    question:
      "Which is NOT a type of CSS?",
    options: [
      "Internal",
      "Inline",
      "Middleline",
      "External"
    ],
    answer: 2
  },

  {
    question: "External CSS files use which file extension?",
    options: [
      ".html",
      '.js',
      ".css",
      ".id"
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