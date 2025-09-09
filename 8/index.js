const questions = [
    {
        question: 'Which is the largest river?',
        answers: [
            { text: 'Amazon', correct: true },
            { text: 'Indus', correct: false },
            { text: 'Nile', correct: false },
            { text: 'Red Sea', correct: false },
        ]
    },
    {
        question: 'Which is the largest animal?',
        answers: [
            { text: 'Blue Whale', correct: true },
            { text: 'Shark', correct: false },
            { text: 'Elephant', correct: false },
            { text: 'Megalodon', correct: false },
        ]
    },
    {
        question: 'Which is the largest continent?',
        answers: [
            { text: 'Asia', correct: true },
            { text: 'Europe', correct: false },
            { text: 'America', correct: false },
            { text: 'Antarctica', correct: false },
        ]
    },
    {
        question: 'Which country has the largest population?',
        answers: [
            { text: 'China', correct: true },
            { text: 'India', correct: false },
            { text: 'Russia', correct: false },
            { text: 'America', correct: false },
        ]
    }
];

const questionElement = document.getElementById('question');
const answerButtons = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    if (questions.length === 0) {
        questionElement.innerHTML = 'No questions available!';
        nextButton.style.display = 'none';
        return;
    }
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = 'Next';
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + '. ' + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerHTML = answer.text;
        button.classList.add('btn');
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
    });
}

function resetState() {
    nextButton.style.display = 'none';
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === 'true';
    if (isCorrect) {
        selectedBtn.classList.add('correct');
        score++;
    } else {
        selectedBtn.classList.add('incorrect');
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === 'true') {
            button.classList.add('correct');
        }
        button.disabled = true;
    });
    nextButton.style.display = 'block';
}

function showScore() {
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = 'Play Again';
    nextButton.style.display = 'block';
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener('click', () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();
