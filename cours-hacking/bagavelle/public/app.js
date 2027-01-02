/* Sur l'accueil : combien de casiers sont libres, tout de suite ? */
const ici = document.querySelector("#libres");
if (ici) {
  fetch("/api/gares")
    .then(reponse => reponse.json())
    .then(gares => { ici.textContent = gares.reduce((somme, gare) => somme + gare.libres, 0) + " casiers libres en ce moment."; });
}
// la photo de la valise : PUT /photos/<nom>
