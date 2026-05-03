
let quiz = [
    {
        questions: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlinks and Text Mark Language", "None"],
        answer: "Hyper Text Markup Language"
    },
    {
        questions: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "let", "const", "All of these"],
        answer: "All of these"
    },
    {
        questions: "Which of these is NOT a JavaScript data type?",
        options: ["String", "Boolean", "Float", "Undefined"],
        answer: "Float"
    },
    {
        questions: "Which CSS property is used to change text color?",
        options: ["font-color", "text-color", "color", "background-color"],
        answer: "color"
    },
    {
        questions: "What will 2 + '2' return in JavaScript?",
        options: ["4", "22", "Error", "NaN"],
        answer: "22"
    },
    {
        questions: "Which symbol is used for comments in JavaScript?",
        options: ["//", "/* */", "#", "Both // and /* */"],
        answer: "Both // and /* */"
    },
    {
        questions: "Which company developed JavaScript?",
        options: ["Google", "Microsoft", "Netscape", "Apple"],
        answer: "Netscape"
    },
    {
        questions: "What will console.log(typeof null) return?",
        options: ["null", "object", "undefined", "error"],
        answer: "object"
    },
    {
        questions: "If you write '5' + 5 in JavaScript, what will be the result?",
        options: ["10", "55", "Error", "NaN"],
        answer: "55"
    },
    {
        questions: "What is a 'bug' in programming?",
        options: ["An insect", "An error in code", "A feature", "A virus"],
        answer: "An error in code"
    }
];
let currentQuestionIndex = 0;

let demo = document.getElementById("demo");
let question = document.getElementById("question");
let options = document.querySelectorAll(".option");
let nextBtn = document.getElementById("next");
let resultCard = document.getElementById("resultCard");
let welcome = document.getElementById("welcome");
let progressLine = document.getElementById("progressLine");
let progressText = document.getElementById("progressText");
let restartBtn = document.getElementById("restartBtn")

demo.onclick = function () {
    welcome.style.display = "none";
    demo.style.display = "none";
    question.style.display = "block";
    question.innerText = "🚀🧠 Let’s Start the Quiz! 🎯🔥";

    setTimeout(() => {
        showQuestion();
        options.forEach(btn => {
            btn.style.display = "block";
        });

        nextBtn.style.display = "block";
    }, 1000);
};


function showQuestion() {
    let currentQuestion = quiz[currentQuestionIndex];
    question.innerText = currentQuestion.questions;
    let percent = ((currentQuestionIndex + 1) / quiz.length) * 100;
    progressLine.style.width = percent + "%";
    progressText.innerText = `Question ${currentQuestionIndex + 1} / ${quiz.length}`;
    progressText.style.marginBottom = "90px";

    for (let i = 0; i < options.length; i++) {
        options[i].innerText = currentQuestion.options[i];

        options[i].style.color = "";
        options[i].style.backgroundColor = "";
        options[i].disabled = false;
        options[i].style.display = "block";
    }
}
nextBtn.onclick = function () {
    currentQuestionIndex++;
    if (currentQuestionIndex < quiz.length) {
        showQuestion();
    } else {
        question.style.display = "none";

        resultCard.style.display = "block";

        resultCard.innerHTML = `
        <h1>🎉Quiz Finished🎉</h1>
        <p>Total Questions: ${quiz.length}</p>
        <p>Score: ${score}</p>
        <p> Correct: ${correct}</p>
        <p> Wrong: ${wrong}</p> 
    `;

        options.forEach(btn => {
            btn.style.display = "none";
        });

        nextBtn.style.display = "none";
        restartBtn.style.display = "block";
    }
}


let score = 0;
let correct = 0;
let wrong = 0;
options.forEach(btn => {
    btn.onclick = function () {
        checkAnswer(btn.innerText);


        options.forEach(b => b.disabled = true);
    };
});

function checkAnswer(selectedOption) {
    let correctAnswer = quiz[currentQuestionIndex].answer;

    options.forEach(btn => {
        if (btn.innerText === correctAnswer) {
            btn.style.backgroundColor = "green";
            btn.style.color = "white";
        } else if (btn.innerText === selectedOption) {
            btn.style.backgroundColor = "red";
            btn.style.color = "white";
        }
    });

    if (selectedOption === correctAnswer) {
        score++;
        correct++;
    } else {
        wrong++;
    }
}
restartBtn.onclick = function () {
    currentQuestionIndex = 0;
    score = 0;
    correct = 0;
    wrong = 0;

    resultCard.style.display = "none";
    question.style.display = "block";

    options.forEach(btn => {
        btn.style.display = "block";
        btn.disabled = false;
        btn.style.backgroundColor = "";
        btn.style.color = "";
    });

    nextBtn.style.display = "block";
    restartBtn.style.display = "none";

    showQuestion();
};