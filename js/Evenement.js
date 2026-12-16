class Evenement {
  constructor(titre, jour, heureDebut, duree) {
    this.titre = titre;
    this.jour = jour;
    this.heureDebut = heureDebut;
    this.duree = duree;
  }

  heureFin() {
    const [h, m] = this.heureDebut.split(":").map(Number);
    const total = h * 60 + m + this.duree;
    const heures = String(Math.floor(total / 60) % 24).padStart(2, "0");
    const minutes = String(total % 60).padStart(2, "0");
    return heures + ":" + minutes;
  }

  carte() {
    return `
      <li class="carte" data-jour="${this.jour}">
        <p>${this.jour}</p>
        <h3>${this.titre}</h3>
        <p>${this.heureDebut} → ${this.heureFin()}</p>
      </li>`;
  }
}