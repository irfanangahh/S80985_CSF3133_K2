// Questions array: question, options and the correct answer (index starts at 0)
var questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyper Transfer Mark Language"],
    answer: 0
  },
  {
    question: "Which tag is used for the biggest heading?",
    options: ["<head>", "<h6>", "<h1>", "<heading>"],
    answer: 2
  },
  {
    question: "Which language is used to style a web page?",
    options: ["HTML", "CSS", "Java", "SQL"],
    answer: 1
  },
  {
    question: "Which CSS property changes the text colour?",
    options: ["font-color", "text-style", "color", "background"],
    answer: 2
  },
  {
    question: "Which symbol is used for an id selector in CSS?",
    options: [".", "#", "*", "&"],
    answer: 1
  },
  {
    question: "Which JavaScript keyword creates a variable that can change?",
    options: ["let", "const", "static", "final"],
    answer: 0
  },
  {
    question: "Which method finds an element by its id?",
    options: ["getElementByClass", "querySelectorAll", "getElementById", "findId"],
    answer: 2
  },
  {
    question: "Which tag is used to link a JavaScript file?",
    options: ["<link>", "<script>", "<style>", "<js>"],
    answer: 1
  }
];

// Variables
var currentQuestion = 0;
var score = 0;
var timeLeft = 15;
var timer;
var answered = false;

// Get the elements from the page
var questionNumber = document.getElementById("questionNumber");
var timerText = document.getElementById("timer");
var questionText = document.getElementById("questionText");
var optionsBox = document.getElementById("options");
var feedback = document.getElementById("feedback");
var scoreText = document.getElementById("score");
var actionBtn = document.getElementById("actionBtn");
var restartBtn = document.getElementById("restartBtn");
var quizBox = document.getElementById("quizBox");

// shuffleQuestions(): put the questions in a random order
function shuffleQuestions() {
  for (var i = questions.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = questions[i];
    questions[i] = questions[j];
    questions[j] = temp;
  }
}

// startTimer(): count down 15 seconds for each question
function startTimer() {
  timeLeft = 15;
  timerText.textContent = "Time: " + timeLeft;
  clearInterval(timer);

  timer = setInterval(function () {
    timeLeft--;
    timerText.textContent = "Time: " + timeLeft;

    // time is up, so the answer counts as wrong
    if (timeLeft === 0) {
      clearInterval(timer);
      timeUp();
    }
  }, 1000);
}

// displayQuestion(): show the current question and the options
function displayQuestion() {
  var q = questions[currentQuestion];
  answered = false;

  questionNumber.textContent = "Question " + (currentQuestion + 1) + " of " + questions.length;
  questionText.textContent = q.question;
  feedback.textContent = "";
  feedback.className = "";
  actionBtn.textContent = "Submit Answer";

  // make the options with radio buttons
  optionsBox.innerHTML = "";
  for (var i = 0; i < q.options.length; i++) {
    var label = document.createElement("label");
    label.className = "option";
    label.id = "option" + i;
    label.innerHTML = "<input type='radio' name='choice' value='" + i + "'> ";
    label.appendChild(document.createTextNode(q.options[i]));
    optionsBox.appendChild(label);
  }

  startTimer();
}

// checkAnswer(): check the chosen answer and update the score
function checkAnswer() {
  var chosen = document.querySelector("input[name='choice']:checked");

  // the user must choose one option first
  if (chosen === null) {
    alert("Please choose an answer.");
    return;
  }

  clearInterval(timer);
  answered = true;

  var picked = Number(chosen.value);
  var correct = questions[currentQuestion].answer;

  if (picked === correct) {
    score++;
    feedback.textContent = "Correct!";
    feedback.className = "good";
    document.getElementById("option" + picked).classList.add("correct");
  } else {
    feedback.textContent = "Incorrect. The correct answer is: " + questions[currentQuestion].options[correct];
    feedback.className = "bad";
    document.getElementById("option" + picked).classList.add("wrong");
    document.getElementById("option" + correct).classList.add("correct");
  }

  scoreText.textContent = "Score: " + score;
  lockOptions();
  changeButtonText();
}

// timeUp(): called when the timer reaches 0
function timeUp() {
  var correct = questions[currentQuestion].answer;
  answered = true;

  feedback.textContent = "Time is up! The correct answer is: " + questions[currentQuestion].options[correct];
  feedback.className = "bad";
  document.getElementById("option" + correct).classList.add("correct");

  lockOptions();
  changeButtonText();
}

// Stop the user from changing the answer
function lockOptions() {
  var radios = document.querySelectorAll("input[name='choice']");
  for (var i = 0; i < radios.length; i++) {
    radios[i].disabled = true;
  }
}

// The button says Finish Quiz on the last question
function changeButtonText() {
  if (currentQuestion === questions.length - 1) {
    actionBtn.textContent = "Finish Quiz";
  } else {
    actionBtn.textContent = "Next Question";
  }
}

// nextQuestion(): go to the next question, or end the quiz
function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    displayQuestion();
  } else {
    endQuiz();
  }
}

// Show the final score in the footer
function endQuiz() {
  quizBox.style.display = "none";
  feedback.textContent = "Quiz finished!";
  feedback.className = "";
  scoreText.textContent = "Your final score: " + score + " / " + questions.length;
  restartBtn.style.display = "inline-block";
}

// startQuiz(): shuffle, show the first question and start the timer
function startQuiz() {
  currentQuestion = 0;
  score = 0;
  scoreText.textContent = "Score: 0";
  restartBtn.style.display = "none";
  quizBox.style.display = "block";

  shuffleQuestions();
  displayQuestion();
}

// One button: submit the answer first, then go to the next question
actionBtn.addEventListener("click", function () {
  if (answered === false) {
    checkAnswer();
  } else {
    nextQuestion();
  }
});

// Play Again button
restartBtn.addEventListener("click", startQuiz);

// Start when the page loads
startQuiz();