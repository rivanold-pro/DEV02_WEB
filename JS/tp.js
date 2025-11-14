const form = document.getElementById("form-ajout-livre");
form.addEventListener("submit", function(event)
{
    event.preventDefault();
    const titre = document.getElementById('titre').value;
const auteur = document.getElementById('auteur').value;
const annee = document.getElementById('annee').value;
// Afficher dans la console pour vérification
console.log(`Nouveau Livre: ${titre} par ${auteur}, ${annee}`);
}
);