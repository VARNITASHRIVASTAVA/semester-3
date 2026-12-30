
const questions = [

    {
        question: "Which language is used to create the structure of a webpage?",

        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "Python"
        ],

        answer: "HTML"
    },


    {
        question: "Which language is mainly used for styling webpages?",

        options: [
            "HTML",
            "CSS",
            "Java",
            "C++"
        ],

        answer: "CSS"
    },


    {
        question: "Which language is used to add interactivity to webpages?",

        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],

        answer: "JavaScript"
    },


    {
        question: "Which HTML tag is used to create a hyperlink?",

        options: [
            "p",
            "a",
            "img",
            "h"
        ],

        answer: "<a>"
    },


    {
        question: "Which symbol is used for an ID selector in CSS?",

        options: [
            ".",
            "#",
            "*",
            "@"
        ],

        answer: "#"
    }

];
let currentQuestion = 0;

let userAnswers = [];

let timeLeft = 30;

let timer;
function startQuiz() {


    let name =
        document.getElementById("username").value;


    let rollNumber =
        document.getElementById("roll").value;


    let studentClass =
        document.getElementById("class").value;
 if (name === "") {

        alert("Please enter your name.");

        document.getElementById("username");

        return;
    }
    if (roll === "") {

        alert("Please enter your roll number.");

        document.getElementById("roll");

        return;
    }

    if (studentClass === "") {

        alert("Please enter your class.");

        document.getElementById("class");

        return;
    }
    document.getElementById("startScreen")
        .classList.add("hidden");

    document.getElementById("quizScreen")
        .classList.remove("hidden");

    loadQuestion();
 startTimer();

}
function loadQuestion() {


    let q = questions[currentQuestion];


    document.getElementById("questionNumber").innerText =

        "Question " +

        (currentQuestion + 1) +

        " of " +

        questions.length;



    document.getElementById("question").innerText =
        q.question;



    let letters = ["A", "B", "C", "D"];


    let optionsHTML = "";



    q.options.forEach(function(option, index) {


        let selectedClass = "";



        if (userAnswers[currentQuestion] === option) {

            selectedClass = "selected";

        }



        optionsHTML += `

            <div
                class="option ${selectedClass}"
                onclick="selectOption(${index})"
            >

                <span class="option-letter">

                    ${letters[index]}

                </span>


                <span>

                    ${option}

                </span>

            </div>

        `;

    });



    document.getElementById("options").innerHTML =
        optionsHTML;

    if (currentQuestion === 0) {

        document.getElementById("previousBtn")
            .style.visibility = "hidden";

    }

    else {

        document.getElementById("previousBtn")
            .style.visibility = "visible";

    }
    if (currentQuestion === questions.length - 1) {

        document.getElementById("nextBtn").innerText =
            "Submit";

    }

    else {

        document.getElementById("nextBtn").innerText =
            "Next";

    }

}
function selectOption(index) {


    userAnswers[currentQuestion] =
        questions[currentQuestion].options[index];


    loadQuestion();

}
function nextQuestion() {


    if (userAnswers[currentQuestion] === undefined) {

        alert("Please select an option.");

        return;

    }



    if (currentQuestion === questions.length - 1) {

        finishQuiz();

        return;

    }



    currentQuestion++;


    loadQuestion();

}
function previousQuestion() {


    if (currentQuestion > 0) {

        currentQuestion--;

        loadQuestion();

    }

}
function startTimer() {


    timer = setInterval(function() {


        timeLeft--;


        document.getElementById("timer").innerText =
            "Time: " + timeLeft;



        if (timeLeft <= 0) {


            clearInterval(timer);


            alert("Time is over!");


            finishQuiz();

        }


    }, 1000);

}
function finishQuiz() {


    clearInterval(timer);


    let score = 0;
    for (let i = 0; i < questions.length; i++) {


        if (userAnswers[i] === questions[i].answer) {

            score++;

        }

    }
    let name =
        document.getElementById("username").value;


    let rollNumber =
        document.getElementById("rollNumber").value;


    let studentClass =
        document.getElementById("studentClass").value;
 document.getElementById("quizScreen")
        .classList.add("hidden");
document.getElementById("result")
        .classList.remove("hidden");
    document.getElementById("resultName").innerText =
        name;


    document.getElementById("resultRoll").innerText =
        rollNumber;


    document.getElementById("resultClass").innerText =
        studentClass;

    document.getElementById("score").innerText =

        score +

        " / " +

        questions.length;

    if (score === 5) {

        document.getElementById("resultMessage").innerText =
            "Excellent! You got all questions correct.";

    }

    else if (score >= 3) {

        document.getElementById("resultMessage").innerText =
            "Good job! Keep practicing.";

    }

    else {

        document.getElementById("resultMessage").innerText =
            "Keep practicing and try again.";

    }

}
function restartQuiz() {


    currentQuestion = 0;


    userAnswers = [];


    timeLeft = 30;



    document.getElementById("timer").innerText =
        "Time: 30";



    document.getElementById("result")
        .classList.add("hidden");



    document.getElementById("startScreen")
        .classList.remove("hidden");


    document.getElementById("username").value = "";

    document.getElementById("rollNumber").value = "";

    document.getElementById("studentClass").value = "";

}

document.addEventListener("keydown", function(event) {


    let quizScreen =
        document.getElementById("quizScreen");

    if (quizScreen.classList.contains("hidden")) {

        return;

    }
    let key = event.key.toUpperCase();

    if (key === "A") {

        selectOption(0);

    }

    else if (key === "B") {

        selectOption(1);

    }
    else if (key === "C") {

        selectOption(2);

    }

    else if (key === "D") {

        selectOption(3);

    }

    else if (event.key === "Enter") {

        nextQuestion();

    }

    else if (event.key === "ArrowRight") {

        nextQuestion();

    }
    

    else if (event.key === "ArrowLeft") {

        previousQuestion();

    }

});

