const questions = [
  {
    question: "What is the main purpose of GitHub?",
    options: [
      " Hosting websites",
      "Collaborating on code and version control",
      "Managing databases",
      "Designing user interfaces"
    ],
    answer: 1
  },

  {
    question:
      "Which command is used to initialize a new Git repository?",
    options: ["git start", "git init", "git new", "git create"],
    answer: 1
  },

  {
    question:
      "What does git push do?",
    options: [
      " Downloads changes from a remote repository",
      "Creates a new branch",
      "Uploads committed changes to a remote repository",
      "Deletes a repository"
    ],
    answer: 2
  },

  {
    question:
      " Which file is used to ignore certain files or directories in a Git repository?",
    options: [
      ".gitconfig",
      ".gittrack",
      ".gitignore",
      ".gitfiles"
    ],
    answer: 2
  },

  {
    question: "What is the purpose of git pull?",
    options: [
      "To fetch and merge changes from a remote repository ",
      'To upload changes to a remote repository',
      "To delete a branch",
      "To initialize a repository"
    ],
    answer: 0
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