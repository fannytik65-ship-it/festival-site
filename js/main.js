function afficher(liste) {
  document.querySelector("#programme").innerHTML = liste.map((ev) => ev.carte()).join("");
  document.querySelector("#compteur").textContent = liste.length + " événements";
}

function activer(bouton) {
  document.querySelectorAll(".filtres button").forEach((b) => {
    b.classList.remove("actif");
    b.setAttribute("aria-pressed", "false");
  });
  bouton.classList.add("actif");
  bouton.setAttribute("aria-pressed", "true");
}

function mettreAJour() {
  const jour = document.querySelector(".filtres .actif").dataset.jour;
  const mot = document.querySelector("#recherche").value.toLowerCase();

  afficher(programme.filter((ev) =>
    (jour === "tout" || ev.jour === jour) && ev.titre.toLowerCase().includes(mot)
  ));
}

mettreAJour();

document.querySelectorAll(".filtres button").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    activer(bouton);
    mettreAJour();
  });
});

document.querySelector("#recherche").addEventListener("input", mettreAJour);

document.querySelector("#tri").addEventListener("change", () => {
  const tri = document.querySelector("#tri").value;
  if (tri === "nom") {
    programme.sort((a, b) => a.titre.localeCompare(b.titre));
  } else if (tri === "duree") {
    programme.sort((a, b) => a.duree - b.duree);
  }
  mettreAJour();
});