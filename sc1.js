const btnPierre = document.querySelector("#btn-pierre");
const btnPapier = document.querySelector("#btn-papier");
const btnCiseaux = document.querySelector("#btn-ciseaux");

const texteOrdi = document.querySelector("#choix-ordi");
const texteVerdict = document.querySelector("#verdict");

function choixOrdinateur() {
  const options = ["pierre", "papier", "ciseaux"];
  const indexHasard = Math.floor(Math.random() * 3);
  return options[indexHasard];
}

function jouer(choixJoueur) {
  const choixOrdi = choixOrdinateur();

  texteOrdi.textContent = "L'ordinateur a choisi : " + choixOrdi;

  if (choixJoueur === choixOrdi) {
    texteVerdict.textContent = "Égalité !";
  } else if (
    (choixJoueur === "pierre" && choixOrdi === "ciseaux") ||
    (choixJoueur === "papier" && choixOrdi === "pierre") ||
    (choixJoueur === "ciseaux" && choixOrdi === "papier")
  ) {
    texteVerdict.textContent = "Bravo, vous avez gagné !";
  } else {
    texteVerdict.textContent = "Perdu, l'ordinateur gagne !";
  }
}

btnPierre.addEventListener("click", () => jouer("pierre"));
btnPapier.addEventListener("click", () => jouer("papier"));
btnCiseaux.addEventListener("click", () => jouer("ciseaux"));
let scoreJoueur = 0;
let scoreOrdi = 0;
const texteScore = document.createElement("p");
texteScore.textContent = "Toi : 0 | Ordinateur : 0";
texteVerdict.after(texteScore);

function afficherScore() {
  texteScore.textContent = "Toi : " + scoreJoueur + " | Ordinateur : " + scoreOrdi;
}

function compter() {
  if (texteVerdict.textContent.startsWith("Bravo")) scoreJoueur++;
  if (texteVerdict.textContent.startsWith("Perdu")) scoreOrdi++;
  afficherScore();
}

btnPierre.addEventListener("click", compter);
btnPapier.addEventListener("click", compter);
btnCiseaux.addEventListener("click", compter);

document.querySelector("#btn-rejouer").addEventListener("click", () => {
  scoreJoueur = 0;
  scoreOrdi = 0;
  texteOrdi.textContent = "";
  texteVerdict.textContent = "";
  afficherScore();
});