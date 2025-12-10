const quizData = [
    {  question: "What does DOM stand for?",
       options: ["Document Object Model", "Data Object Management", "Digital Ordinance Model", "Desktop Oriented Mode"],
       answer: 0  }, 
    { question: "What is the correct syntax to refer to an external script called 'script.js'?",
      options: ["<script href='script.js'>", "<script name='script.js'>", "<script src='script.js'>", "<script file='script.js'>"],
      answer: 2 }, 
    { question: "Which of the following is NOT a JavaScript data type?",
      options: ["String", "Boolean", "Float", "Character"],
        answer: 3 },
    { question: "How do you create a function in JavaScript?",
      options: ["function myFunction()", "def myFunction()", "create myFunction()", "function:myFunction()"],
        answer: 0 }
]
console.log(quizData);

let currentQuestionIndex = 0;
let score = 0;
const questionElement = document.getElementById('question');
const optionsContainer = document.getElementById('options');
const nextButton = document.getElementById('next-btn');
const startOverButton = document.getElementById('restart-btn');
const currentQuestion = quizData[currentQuestionIndex];
questionElement.textContent = currentQuestion.question;

function loadQuestion() {                       
    const currentQuestion = quizData[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;
    optionsContainer.innerHTML = '';
    currentQuestion.options.forEach((option, index) => {
        const optionButton = document.createElement('button');
        optionButton.textContent = option;
        optionButton.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionButton);
    });
} 

currentQuestion.options.forEach((option, index) => {
    const optionButton = document.createElement('button');
    optionButton.textContent = option;
    optionButton.addEventListener('click', () => selectOption(index));
    optionsContainer.appendChild(optionButton);
});

function selectOption(selectedIndex) {
    const currentQuestion = quizData[currentQuestionIndex];
    if (selectedIndex === currentQuestion.answer) {
        score++;
        optionsContainer.children[selectedIndex].style.backgroundColor = 'green';
    } else {
        optionsContainer.children[selectedIndex].style.backgroundColor = 'red';
    }        
}

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
        const startOverButton = document.createElement('button');
        startOverButton.textContent = 'Start Over';
        startOverButton.id = 'restart-btn';
        document.body.appendChild(startOverButton);
    }
});

  showResults = () => {
    questionElement.textContent = `Quiz Over! Your score: ${score}/${quizData.length}`;
    optionsContainer.innerHTML = '';
    nextButton.style.display = 'none';
}

startOverButton.addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.style.display = 'block';
    loadQuestion();
});

