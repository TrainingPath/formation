/* Les décors du « Bureau du printemps ». Le vocabulaire commun (place, dragon, passant…) est donné par jeu.js. */
(typeof Jeu === "undefined" ? require("../jeu.js") : Jeu).dessiner(({ rect }) => {
  const fond = rect(0, 0, 640, 170, "#212b25");
  return Object.fromEntries("porte reveil regle arrosoir pots vitre guichets boue bruine catalogue formulaire cartons etages bocal registre dortoir pot7 trou dessins double couloir courant visiteuse nom tubes billets levier caverne boule carton escalier direction lettre capucine etiquette semer journal vote semis feux aube couleurs".split(" ").map(n => ["bureau-" + n, fond]));
});
