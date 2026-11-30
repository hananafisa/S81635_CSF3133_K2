// Store the game information
let gameStarted = false;
let roundNumber = 0;
let wins = 0;
let losses = 0;
let draws = 0;
let results = [];

// Start the game after checking the player's name
function startGame() {
    let name = document.getElementById("playerName").value;

    if (name.trim() === "") {
        alert("Please enter your name.");
        return;
    }

    gameStarted = true;
    document.getElementById("welcome").innerHTML = "Welcome, " + name + "!";
    document.getElementById("startTime").innerHTML = "Game started on: " + new Date();
}

// Get one random choice for the computer
function getComputerChoice() {
    let choices = ["rock", "paper", "scissors"];
    let randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

// Play one round
function playRound(playerChoice) {
    if (gameStarted === false) {
        alert("Click Start Game first.");
        return;
    }

    let computerChoice = getComputerChoice();
    let roundResult;

    // Decide who wins
    if (playerChoice === computerChoice) {
        roundResult = "Draw";
        draws++;
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        roundResult = "Win";
        wins++;
    } else {
        roundResult = "Lose";
        losses++;
    }

    // Change the two images
    document.getElementById("playerImg").src = playerChoice + ".png";
    document.getElementById("computerImg").src = computerChoice + ".png";

    // Display the result and change its colour
    let resultText = document.getElementById("result");
    resultText.innerHTML = "You chose " + playerChoice +
        ". Computer chose " + computerChoice + ". You " + roundResult + "!";

    if (roundResult === "Win") {
        resultText.style.color = "green";
    } else if (roundResult === "Lose") {
        resultText.style.color = "red";
    } else {
        resultText.style.color = "grey";
    }

    // Update the scores
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    // Save the result and add one row to the history table
    results.push(roundResult);
    roundNumber++;

    document.getElementById("history").innerHTML +=
        "<tr><td>" + roundNumber + "</td><td>" + playerChoice +
        "</td><td>" + computerChoice + "</td><td>" + roundResult + "</td></tr>";
}

// Count the wins and calculate the win percentage
function showSummary() {
    let totalWins = 0;

    for (let i = 0; i < results.length; i++) {
        if (results[i] === "Win") {
            totalWins++;
        }
    }

    let totalRounds = results.length;
    let percentage = 0;

    if (totalRounds > 0) {
        percentage = Math.round((totalWins / totalRounds) * 100);
    }

    document.getElementById("summary").innerHTML =
        "You played " + totalRounds + " rounds and won " + percentage + "%.";
}

// Reset the game information
function resetGame() {
    gameStarted = false;
    roundNumber = 0;
    wins = 0;
    losses = 0;
    draws = 0;
    results = [];

    document.getElementById("wins").innerHTML = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML = 0;
    document.getElementById("result").innerHTML = "";
    document.getElementById("summary").innerHTML = "";
    document.getElementById("welcome").innerHTML = "";
    document.getElementById("startTime").innerHTML = "";

    // Keep only the table heading row
    document.getElementById("history").innerHTML =
        "<tr><th>Round</th><th>You</th><th>Computer</th><th>Result</th></tr>";

    document.getElementById("playerImg").src = "rock.png";
    document.getElementById("computerImg").src = "rock.png";
}
