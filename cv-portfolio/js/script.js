// Récupérer l'année actuelle
const date = new Date();
const annee = date.getFullYear();

// Afficher l'année dans le pied de page
document.getElementById("annee").innerHTML = annee;
