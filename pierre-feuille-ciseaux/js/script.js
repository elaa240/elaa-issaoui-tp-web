let playerScore = 0;
let computerScore = 0;
let round = 0;

const choices = ["pierre", "feuille", "ciseaux"];

// Références des éléments HTML
const playerScoreElement = document.getElementById("playerScore");
const computerScoreElement = document.getElementById("computerScore");
const playerChoiceElement = document.getElementById("playerChoice");
const computerChoiceElement = document.getElementById("computerChoice");
const resultMessage = document.getElementById("resultMessage");
const historyList = document.getElementById("historyList");

// Jouer une manche
function playGame(playerChoice) {

    // Choix aléatoire de l'ordinateur
    const randomIndex = Math.floor(Math.random() * 3);
    const computerChoice = choices[randomIndex];

    round++;

    // Afficher les choix
    playerChoiceElement.textContent = "Votre choix : " + playerChoice;
    computerChoiceElement.textContent =
        "Choix ordinateur : " + computerChoice;

    let result;

    // Vérifier le résultat
    if (playerChoice === computerChoice) {

        result = "Égalité !";

    } else if (
        (playerChoice === "pierre" && computerChoice === "ciseaux") ||
        (playerChoice === "feuille" && computerChoice === "pierre") ||
        (playerChoice === "ciseaux" && computerChoice === "feuille")
    ) {

        result = "Vous avez gagné !";
        playerScore++;

    } else {

        result = "Vous avez perdu !";
        computerScore++;
    }

    // Afficher le résultat
    resultMessage.textContent = result;

    // Mettre à jour les scores
    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;

    // Ajouter à l'historique
    addHistory(playerChoice, computerChoice, result);
}

// Ajouter une manche à l'historique
function addHistory(player, computer, result) {

    if (round === 1) {
        historyList.innerHTML = "";
    }

    const li = document.createElement("li");

    li.textContent =
        "Manche " + round + " : " +
        player + " contre " + computer +
        " - " + result;

    historyList.appendChild(li);
}

// Événements des boutons
const choiceButtons = document.querySelectorAll(".choice");

choiceButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const playerChoice = button.dataset.choice;

        playGame(playerChoice);
    });
});

// Réinitialiser le jeu
const resetButton = document.getElementById("resetButton");

resetButton.addEventListener("click", function () {

    playerScore = 0;
    computerScore = 0;
    round = 0;

    playerScoreElement.textContent = "0";
    computerScoreElement.textContent = "0";

    playerChoiceElement.textContent = "Votre choix : ?";
    computerChoiceElement.textContent = "Choix ordinateur : ?";

    resultMessage.textContent = "Bonne chance !";

    historyList.innerHTML = "<li>Aucune manche jouée.</li>";
});
