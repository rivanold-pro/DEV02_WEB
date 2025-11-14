//stock une reference vers le h1 dans une variable
const monTitre = document.querySelector("h1");
//Mettre à jour le contenu du h1
monTitre.textContent = "Hello world !";
//Ajout d'un chanchement d'image
const monImage = document.querySelector("img");

monImage.addEventListener("click", () => {
  const maSrc = monImage.getAttribute("src");
  if (maSrc === "Image/image1.png") {
    monImage.setAttribute("src", "Image/Image1.png");
  } else {
    monImage.setAttribute("src", "Image/image2.png/");
  }
});
//reference vers le nouveau bouton
let monBouton = document.querySelector("button");
let monTitre = document.querySelector("h1");
//Mesage de bienvenue
function definirNonUtilisateur() {
    const monNon = prompt("Veillez saisir votre nom.");
    localStorage.setItem("nom",nomNon);
    monTitre.texContent = 'mozilla est geniale, ${monNom}';
    if (!localStorage.getItem("nom")) {
  definirNomUtilisateur();
} else {
  const nomEnregistre = localStorage.getItem("nom");
  monTitre.textContent = `Mozilla est génial, ${nomEnregistre}`;
}
    
}
//Gestion d'evenement click
monBouton.addEventListener("click", () => {
  definirNomUtilisateur();
});
//un mon d'utilisateur null
function definirNomUtilisateur() {
  const monNom = prompt("Veuillez saisir votre nom.");
  if (!monNom) {
    definirNomUtilisateur();
  } else {
    localStorage.setItem("nom", monNom);
    monTitre.textContent = `Mozilla est génial, ${monNom}`;
  }
}

