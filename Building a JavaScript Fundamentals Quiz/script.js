const quizData = [
  {
    question: "What does DOM stand for?",
    options: [
      "Document Object Model",
      "Data Object Management",
      "Digital Ordinance Model",
      "Desktop Oriented Mode",
    ],
    answer: 0,
  },
  {
    question:
      "What is the correct syntax to refer to an external script called 'script.js'?",
    options: [
      "<script href='script.js'>",
      "<script name='script.js'>",
      "<script src='script.js'>",
      "<script file='script.js'>",
    ],
    answer: 2,
  },
  {
    question: "Which of the following is NOT a JavaScript data type?",
    options: ["String", "Boolean", "Float", "Character"],
    answer: 3,
  },
  {
    question: "How do you create a function in JavaScript?",
    options: [
      "function myFunction()",
      "def myFunction()",
      "create myFunction()",
      "function:myFunction()",
    ],
    answer: 0,
  },
];
console.log(quizData);

let currentQuestionIndex = 0;
let score = 0;
const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const nextButton = document.getElementById("next-btn");
const startOverButton = document.getElementById("restart-btn");
const currentQuestion = quizData[currentQuestionIndex];
questionElement.textContent = currentQuestion.question;

// Load the first question
function loadQuestion() {
  const currentQuestion = quizData[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;
  optionsContainer.innerHTML = "";
  nextButton.disabled = true;
  // Create option buttons
  currentQuestion.options.forEach((option, index) => {
    const optionButton = document.createElement("button");
    optionButton.textContent = option;
    optionButton.addEventListener("click", () => selectOption(index));
    optionsContainer.appendChild(optionButton);
    function changeSize() {
      optionButton.style.fontSize = "15px";
    }
    changeSize();
  });
}

currentQuestion.options.forEach((option, index) => {
  const optionButton = document.createElement("button");
  optionButton.textContent = option;
  optionButton.addEventListener("click", () => selectOption(index));
  optionsContainer.appendChild(optionButton);
  function changeSize() {
    optionButton.style.fontSize = "15px";
  }
  changeSize();
  nextButton.disabled = true;
});

// Handle option selection
function selectOption(selectedIndex) {
  const currentQuestion = quizData[currentQuestionIndex];
  if (selectedIndex === currentQuestion.answer) {
    score++;
    optionsContainer.children[selectedIndex].style.backgroundColor = "green";
  } else {
    optionsContainer.children[selectedIndex].style.backgroundColor = "red";
    optionsContainer.children[currentQuestion.answer].style.backgroundColor =
      "green";
  }
  nextButton.disabled = false;
  // Disable all option buttons after selection
  Array.from(optionsContainer.children).forEach((btn) => {
    btn.disabled = true;
  });
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < quizData.length) {
    loadQuestion();
  } else {
    showResults();
    const startOverButton = document.createElement("button");
    startOverButton.textContent = "Restart Quiz";
    startOverButton.id = "restart-btn";
    optionsContainer.appendChild(startOverButton);
    // Handle restart quiz
    startOverButton.addEventListener("click", () => {
      currentQuestionIndex = 0;
      score = 0;
      nextButton.style.display = "block";
      loadQuestion();
      // Remove the start over button after restarting
      if (optionsContainer.contains(startOverButton)) {
        optionsContainer.removeChild(startOverButton);
      }
    });
  }
});
// Show final results
showResults = () => {
  questionElement.textContent = `Quiz Over! Your score: ${score}/${quizData.length}`;
  optionsContainer.innerHTML = "";
  nextButton.style.display = "none";
};
