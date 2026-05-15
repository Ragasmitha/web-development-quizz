const questions = [
    {
        question: "What does HTML stand for?",
        options: [
          {text: "Hyper Text Markup Language", correct: true},
          {text: "Home Tool Markup Language", correct: false},
          {text: "Hyperlinks and Text Markup Language", correct: false},
          {text: "High Transfer Machine Language", correct: false}
        ]
    },
     {
        question: "Which language is used for styling web pages?",
        options: [
          {text: "Hyper Text Markup Language", correct: false},
          {text: "Cascading Style Sheets", correct: true},
          {text: "JavaScript", correct: false},
          {text: "Python", correct: false}
        ]
    },
     {
        question: "Which of the following is a JavaScript framework/library?",
        options: [
          {text: "Django", correct: false},
          {text: "Flask", correct: false},
          {text: "Laravel", correct: false},
          {text: "React", correct: true}
        ]
    },
     {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: [
          {text: "/* */", correct: false},
          {text: "//", correct: true},
          {text: "**", correct: false},
          {text: "'''", correct: false}
        ]
    },
     {
        question: "Which company developed JavaScript?",
        options: [
          {text: "Microsoft", correct: false},
          {text: "Netscape", correct: true},
          {text: "Google", correct: false},
          {text: "Apple", correct: false}
        ]
    },
     {
        question: "Which method is used to print output in the browser console?",
        options: [
          {text: "console.log()", correct: true},
          {text: "document.write()", correct: false},
          {text: "print()", correct: false},
          {text: "prompt()", correct: false}
        ]
    },
     {
        question: "What does CSS stand for?",
        options: [
          {text: "Cascading Style Sheets", correct: true},
          {text: "Computer Style Sheets", correct: false},
          {text: "Colorful Style Sheets", correct: false},
          {text: "Creative Style Sheets", correct: false}
        ]
    },
     {
        question: "Which HTML tag is used to create a hyperlink?",
        options: [
          {text: "href", correct: false},
          {text: "link", correct: false},
          {text: "anchor", correct: true},
          {text: "url", correct: false}
        ]
    },
     {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: [
          {text: "int", correct: false},
          {text: "var", correct: true},
          {text: "string", correct: false},
          {text: "define", correct: false}
        ]
    },
     {
        question: "Which property is used in CSS to change the text color?",
        options: [
          {text: "text-decoration", correct: false},
          {text: "font-style", correct: false},
          {text: "color", correct: true},
          {text: "background-color", correct: false}
        ]
    }
];

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("answer-options");
const nextButton = document.getElementById("next-btn");
const startScreen = document.getElementById("start-screen");
const startBtn = document.getElementById("start-btn");
const quiz = document.querySelector(".quiz");
const progress = document.getElementById("progress");

let currentQuestionNum = 0;
let score = 0;

function start(){
    currentQuestionNum = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    load();
}

function load() {
    reset();
    let currentQuestion = questions[currentQuestionNum];
    let questionNo = currentQuestionNum + 1;
    progress.innerHTML = `Question ${questionNo} / ${questions.length}`;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;
    
    currentQuestion.options.forEach(option => {
        const button=document.createElement("button");
        button.innerHTML = option.text;
        button.classList.add("option");
        optionsElement.appendChild(button);
        if(option.correct){
            button.dataset.correct=option.correct;
        }
        button.addEventListener("click", selectOption);
    });
}

function reset(){
    nextButton.style.display = "none";
    while(optionsElement.firstChild){
        optionsElement.removeChild(optionsElement.firstChild);
    }
}

function selectOption(e){
    const selectedBtn=e.target;
    const isCorrect=selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(optionsElement.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display="block";
}

function result(){
    reset();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handle(){
    currentQuestionNum++;
    if(currentQuestionNum < questions.length){
        load();
    }else{
        result();
    }
}

nextButton.addEventListener("click", () => {
    if(currentQuestionNum < questions.length){
        handle();
    }
    else{
        start();
    }
});

startBtn.addEventListener("click", () => {
    startScreen.classList.add("hide");
    quiz.classList.remove("hide");
    start();
});