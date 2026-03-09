// Array holding all the questions, options, and the correct answer index
const quizQuestions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Preprocessor",
            "Hyper Text Markup Language",
            "Hyper Text Multiple Language",
            "Hyper Tool Multi Language"
        ],
        answer: 1 // "Hyper Text Markup Language"
    },
    {
        question: "Which language runs in a web browser?",
        options: [
            "Java",
            "C",
            "Python",
            "JavaScript"
        ],
        answer: 3
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Central Style Sheets",
            "Cascading Style Sheets",
            "Cascading Simple Sheets",
            "Cars SUVs Sailboats"
        ],
        answer: 1
    },
    {
        question: "Which of the following creates a correctly sized header?",
        options: [
            "<h6>",
            "<head>",
            "<h1>",
            "<header>"
        ],
        answer: 2
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        options: [
            "<style>",
            "<css>",
            "<script>",
            "None of the above"
        ],
        answer: 0
    }
];

// DOM Elements
const startPage = document.getElementById("start-page");
const quizPage = document.getElementById("quiz-page");
const resultPage = document.getElementById("result-page");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const currentQuestionNum = document.getElementById("current-question-num");
const totalQuestionsNum = document.getElementById("total-questions-num");
const timeLeftDisplay = document.getElementById("time-left");

const totalScoreDisplay = document.getElementById("total-score");
const correctAnswersDisplay = document.getElementById("correct-answers");
const wrongAnswersDisplay = document.getElementById("wrong-answers");

// State Variables
let currentQuestionIndex = 0;
let score = 0;
let correctCount = 0;
let wrongCount = 0;
let timeRemaining = 10;
let timerInterval;

// Initialize App
function initApp() {
    totalQuestionsNum.textContent = quizQuestions.length;
}

// Event Listeners
startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", handleNextQuestion);
restartBtn.addEventListener("click", restartQuiz);

// Functions

// 1. Start the quiz
function startQuiz() {
    startPage.classList.remove("active");
    quizPage.classList.add("active");
    currentQuestionIndex = 0;
    score = 0;
    correctCount = 0;
    wrongCount = 0;
    loadQuestion();
}

// 2. Load the current question
function loadQuestion() {
    // Reset timer
    clearInterval(timerInterval);
    timeRemaining = 10;
    timeLeftDisplay.textContent = timeRemaining;
    
    // Hide next button initially
    nextBtn.classList.add("hidden");

    // Display current question details
    const currentQuestion = quizQuestions[currentQuestionIndex];
    currentQuestionNum.textContent = currentQuestionIndex + 1;
    questionText.textContent = currentQuestion.question;

    // Clear previous options
    optionsContainer.innerHTML = "";

    // Generate new options
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("option-btn", "enabled");
        
        // When an option is clicked, call selectAnswer
        button.addEventListener("click", () => selectAnswer(index, button));
        
        optionsContainer.appendChild(button);
    });

    // Start the timer
    startTimer();
}

// 3. Handle Timer
function startTimer() {
    timerInterval = setInterval(() => {
        timeRemaining--;
        timeLeftDisplay.textContent = timeRemaining;

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            handleTimeOut();
        }
    }, 1000);
}

// 4. Handle Option Selection
function selectAnswer(selectedIndex, selectedButton) {
    clearInterval(timerInterval); // Stop timer when answer is selected
    
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const correctIndex = currentQuestion.answer;
    const allOptions = optionsContainer.querySelectorAll(".option-btn");

    // Disable all buttons to prevent multiple clicks
    allOptions.forEach(btn => {
        btn.classList.remove("enabled");
        btn.disabled = true;
    });

    // Determine if selected answer is correct
    if (selectedIndex === correctIndex) {
        selectedButton.classList.add("correct");
        score += 10; // Increase score by 10 points
        correctCount++;
    } else {
        selectedButton.classList.add("wrong");
        wrongCount++;
        // Highlight correct answer
        allOptions[correctIndex].classList.add("correct");
    }

    // Show the Next button
    nextBtn.classList.remove("hidden");
}

// 5. Handle Time Out (if user doesn't answer in time)
function handleTimeOut() {
    wrongCount++; // Count as wrong
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const correctIndex = currentQuestion.answer;
    const allOptions = optionsContainer.querySelectorAll(".option-btn");

    // Disable all options and highlight the correct one
    allOptions.forEach((btn, index) => {
        btn.classList.remove("enabled");
        btn.disabled = true;
        if (index === correctIndex) {
            btn.classList.add("correct");
        }
    });

    // Show next button
    nextBtn.classList.remove("hidden");
}

// 6. Navigate to Next Question
function handleNextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// 7. Show Final Results
function showResults() {
    quizPage.classList.remove("active");
    resultPage.classList.add("active");

    totalScoreDisplay.textContent = score;
    correctAnswersDisplay.textContent = correctCount;
    wrongAnswersDisplay.textContent = wrongCount;
}

// 8. Restart the quiz
function restartQuiz() {
    resultPage.classList.remove("active");
    startPage.classList.add("active"); // Go back to start page
}

// Run initial setup
initApp();
