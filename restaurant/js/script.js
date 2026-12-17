// Menu hamburger
const menuButton = document.getElementById("menuButton");
const menu = document.getElementById("menu");

menuButton.addEventListener("click", function () {
    menu.classList.toggle("open");
});

// Fermer le menu après le clic sur un lien
const links = menu.querySelectorAll("a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        menu.classList.remove("open");
    });
});

// Définir la date minimale de réservation
const dateInput = document.getElementById("date");

const today = new Date();
const todayString =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

dateInput.min = todayString;

// Validation du formulaire
const form = document.getElementById("reservationForm");
const resultat = document.getElementById("resultat");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const date = dateInput.value;
    const personnes = document.getElementById("personnes").value;

    if (nom === "" || date === "" || personnes === "") {
        resultat.textContent = "Veuillez remplir tous les champs.";
        return;
    }

    if (date < todayString) {
        resultat.textContent = "Veuillez choisir une date valide.";
        return;
    }

    if (personnes < 1 || personnes > 20) {
        resultat.textContent = "Le nombre de personnes doit être entre 1 et 20.";
        return;
    }

    resultat.textContent =
        "Merci " + nom + " ! Votre demande de réservation est validée (démo).";

    form.reset();
    dateInput.min = todayString;
});
