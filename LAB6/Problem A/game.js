// variables for the game
let started = false;
let wins = 0;
let losses = 0;
let draws = 0;
let results = [];

// start game: check name, show welcome and start time
function startGame() {
    let name = document.getElementById("playerName").value;

    if (name == "") {
        alert("Please enter your name.");
        return;
    }

    document.getElementById("welcome").innerHTML = "Welcome, " + name + "!";
    document.getElementById("startTime").innerHTML = "Game started: " + new Date();
    started = true;
}

// computer picks randomly from the array
function getComputerChoice() {
    let choices = ["rock", "paper", "scissors"];
    let index = Math.floor(Math.random() * 3);
    return choices[index];
}

// play one round
function playRound(playerChoice) {
    if (started == false) {
        alert("Click Start Game first.");
        return;
    }

    let computerChoice = getComputerChoice();
    let result;

    // decide winner
    if (playerChoice == computerChoice) {
        result = "Draw";
    } else if (playerChoice == "rock" && computerChoice == "scissors") {
        result = "Win";
    } else if (playerChoice == "scissors" && computerChoice == "paper") {
        result = "Win";
    } else if (playerChoice == "paper" && computerChoice == "rock") {
        result = "Win";
    } else {
        result = "Lose";
    }

    // change the images
    document.getElementById("playerImg").src = playerChoice + ".png";
    document.getElementById("computerImg").src = computerChoice + ".png";

    // show result with colour, update score
    let resultText = document.getElementById("result");
    resultText.innerHTML = "You " + result + "! (" + playerChoice + " vs " + computerChoice + ")";

    if (result == "Win") {
        resultText.style.color = "green";
        wins++;
    } else if (result == "Lose") {
        resultText.style.color = "red";
        losses++;
    } else {
        resultText.style.color = "grey";
        draws++;
    }

    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    // save result and add a row to the history table
    results.push(result);
    document.getElementById("history").innerHTML +=
        "<tr><td>" + results.length + "</td><td>" + playerChoice + "</td><td>" +
        computerChoice + "</td><td>" + result + "</td></tr>";
}

// summary: count wins with a for loop
function showSummary() {
    if (results.length == 0) {
        alert("No rounds played yet.");
        return;
    }

    let winCount = 0;
    for (let i = 0; i < results.length; i++) {
        if (results[i] == "Win") {
            winCount++;
        }
    }

    let percent = Math.round(winCount / results.length * 100);
    document.getElementById("summary").innerHTML =
        "You played " + results.length + " rounds and won " + percent + "%";
}

// reset everything
function resetGame() {
    wins = 0;
    losses = 0;
    draws = 0;
    results = [];

    document.getElementById("wins").innerHTML = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML = 0;
    document.getElementById("result").innerHTML = "";
    document.getElementById("summary").innerHTML = "";

    // put back only the header row
    document.getElementById("history").innerHTML =
        "<tr><th>Round</th><th>You</th><th>Computer</th><th>Result</th></tr>";
}