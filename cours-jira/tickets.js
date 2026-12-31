/* Le projet inventé du cours Jira : l'application de la Ludothèque, clé LUD. Nous sommes le mercredi 10 mars 2027, à 10 h, et l'on est Zoé.
   PROJET = [le projet, le même avec des données mélangées] : une recherche juste l'est sur les deux, une recherche qui recopie des numéros ne l'est que sur le premier.
   Une ligne, un ticket : numéro | type | parent | résumé | état | priorité | assigné à | rapporteur | étiquettes | composant | version | sprints | points | créé | résolu | échéance | dernière modification */
var PROJET = (function () {
  "use strict";
  const LIGNES = `
1 | Epic | | Catalogue en ligne | En cours | High | Inès | Inès | | Catalogue | | | | 20/01 | | | 01/02
2 | Epic | | Louer un jeu | En cours | Highest | Inès | Inès | | Location | | | | 20/01 | | | 01/02
3 | Epic | | Compte client | En cours | Medium | Inès | Inès | | Compte | | | | 20/01 | | | 02/02
4 | Epic | | Payer en ligne | À faire | High | | Inès | | Paiement | | | | 20/01 | | | 26/02
5 | Story | 1 | Afficher la liste des jeux | Terminé | High | Tom | Inès | | Catalogue | 1.0 | Sprint 1 | 3 | 25/01 | 08/02 | |
6 | Story | 1 | Chercher un jeu par son nom | Terminé | High | Zoé | Inès | | Catalogue | 1.0 | Sprint 1 | 5 | 25/01 | 12/02 | |
7 | Story | 1 | Filtrer par nombre de joueurs | Terminé | Medium | Zoé | Inès | | Catalogue | 1.0 | Sprint 2 | 3 | 26/01 | 22/02 | |
8 | Story | 2 | Réserver un jeu pour une date | Terminé | Highest | Tom | Inès | | Location | 1.0 | Sprint 1, Sprint 2 | 8 | 26/01 | 25/02 | |
9 | Story | 2 | Voir mes locations en cours | En cours | High | Tom | Inès | | Location | 1.1 | Sprint 3 | 5 | 10/02 | | | 08/03
10 | Story | 2 | Prolonger une location | En revue | Medium | Zoé | Inès | | Location | 1.1 | Sprint 3 | 3 | 12/02 | | | 09/03
11 | Story | 2 | Rappeler la date de retour par e-mail | À faire | Medium | | Inès | e-mail | Location | 1.1 | Sprint 3 | 5 | 15/02 | | | 01/03
12 | Story | 3 | Créer un compte | Terminé | Highest | Zoé | Inès | | Compte | 1.0 | Sprint 1 | 5 | 26/01 | 10/02 | |
13 | Story | 3 | Modifier mon adresse | À faire | Low | | Inès | | Compte | 1.2 | Sprint 4 | 2 | 20/02 | | | 20/02
14 | Story | 3 | Retrouver un mot de passe perdu | En cours | High | Zoé | Inès | e-mail, sécurité | Compte | 1.1 | Sprint 2, Sprint 3 | 5 | 01/02 | | | 05/03
15 | Story | 3 | Supprimer mon compte | À faire | Medium | | Malik | rgpd | Compte | | | 3 | 05/03 | | | 05/03
16 | Bug | 1 | Les accents disparaissent dans la recherche | En cours | High | Tom | Malik | | Catalogue | 1.1 | Sprint 3 | | 02/03 | | 09/03 | 08/03
17 | Bug | 2 | Deux clients louent le même exemplaire | À faire | Highest | | Malik | données | Location | 1.1 | Sprint 3 | | 08/03 | | 12/03 | 09/03
18 | Bug | 1 | La page d'accueil met huit secondes à s'afficher | En revue | High | Malik | Zoé | performance | Catalogue | 1.1 | Sprint 3 | | 22/02 | | 05/03 | 07/03
19 | Bug | 3 | Faute dans l'e-mail de bienvenue | Terminé | Low | Malik | Tom | e-mail | Compte | 1.1 | Sprint 3 | | 01/03 | 03/03 | |
20 | Bug | 4 | Le total oublie la caution | À faire | High | Zoé | Malik | | Paiement | 1.1 | | | 09/03 | | 15/03 | 09/03
21 | Tâche | | Installer la base de données | Terminé | High | Tom | Tom | | | 1.0 | Sprint 1 | 2 | 25/01 | 02/02 | 05/02 |
22 | Tâche | | Sauvegarder la base chaque nuit | À faire | High | Tom | Tom | sécurité | | 1.1 | Sprint 3 | 2 | 16/02 | | 11/03 | 01/03
23 | Tâche | | Écrire les conditions générales | En cours | Medium | Inès | Inès | rgpd | | 1.1 | Sprint 3 | 3 | 18/02 | | 20/03 | 04/03
24 | Tâche | 4 | Choisir un prestataire de paiement | Terminé | High | Inès | Inès | | Paiement | 1.1 | Sprint 2 | 3 | 03/02 | 26/02 | 28/02 |
25 | Story | 4 | Payer par carte | À faire | Highest | | Inès | | Paiement | 1.2 | Sprint 4 | 8 | 03/02 | | | 27/02
26 | Story | 1 | Donner son avis sur un jeu | À faire | Low | | Zoé | | Catalogue | | | 5 | 28/02 | | | 28/02
27 | Story | 1 | Voir les jeux qui ressemblent | À faire | Lowest | | Zoé | | Catalogue | | | 8 | 28/02 | | | 28/02
28 | Sous-tâche | 9 | Dessiner la page | Terminé | Medium | Zoé | Tom | | | | Sprint 3 | | 02/03 | 04/03 | |
29 | Sous-tâche | 9 | Lire les locations dans la base | En cours | Medium | Tom | Tom | | | | Sprint 3 | | 02/03 | | | 08/03
30 | Sous-tâche | 9 | Tester avec mille locations | À faire | Medium | Malik | Tom | | | | Sprint 3 | | 02/03 | | | 02/03
31 | Bug | 2 | Impossible de louer deux jeux à la fois | Terminé | High | Zoé | Malik | | Location | 1.0 | Sprint 2 | | 17/02 | 27/02 | |
32 | Tâche | | Former les vendeurs | À faire | Medium | Inès | Inès | | | 1.1 | | | 04/03 | | 26/03 | 04/03
33 | Story | 2 | Imprimer un bon de retour | Terminé | Low | | Tom | | Location | | | 3 | 10/02 | 20/02 | |
34 | Bug | 1 | Le site est illisible sur téléphone | À faire | High | | Malik | | Catalogue | 1.1 | | | 10/03 | | | 10/03
35 | Tâche | | Nettoyer les données de test | À faire | Lowest | Malik | Malik | données | | | | | 06/02 | | | 06/02
36 | Story | 3 | Se connecter sans mot de passe | À faire | Low | | Zoé | sécurité | Compte | 1.2 | | 5 | 09/03 | | | 09/03`;
  const DESCRIPTIONS = {
    6: "Taper quelques lettres, et voir les jeux dont le nom les contient.", 8: "Choisir une date, et bloquer un exemplaire pour ce jour-là.", 9: "Voir les jeux que j'ai chez moi, et leur date de retour.", 10: "Repousser le retour d'une semaine, une seule fois.", 11: "Un message la veille du retour, avec le nom du jeu.",
    14: "Recevoir un lien, valable une heure, pour choisir un nouveau mot de passe.", 16: "Chercher « Époque » ne trouve rien. Chercher « poque » le trouve.", 17: "Deux réservations au même instant, un seul exemplaire en rayon : les deux passent.", 18: "Mesuré sur un ordinateur ordinaire, un samedi après-midi.", 20: "Une location à 8 euros avec 20 euros de caution affiche un total de 8 euros.",
    22: "Copier la base à trois heures du matin, et garder sept copies.", 25: "Payer la location et la caution, sans que nous gardions le numéro de la carte.", 34: "Le menu recouvre la liste des jeux sur un petit écran."
  };
  const COMMENTAIRES = { 16: ["Ça revient avec les noms qui commencent par une majuscule accentuée."], 17: ["On a eu le cas samedi : deux familles au comptoir, un seul jeu.", "Il faut verrouiller la ligne pendant la réservation."], 18: ["Mieux : trois secondes. Les images restent trop lourdes."], 25: ["Le contrat avec le prestataire est signé."], 31: ["Je rouvre : ça marche avec deux jeux, pas avec trois."] };
  const LIENS = [[24, "blocks", 25], [10, "blocks", 11], [34, "relates to", 18], [17, "blocks", 22]], OBSERVE = { 9: ["Inès"], 16: ["Malik", "Zoé"], 17: ["Malik", "Inès", "Zoé"], 20: ["Malik"], 25: ["Inès"] };
  /* Ce qui sort de l'ordinaire. Le reste de l'histoire (À faire, En cours, En revue, Terminé) se déduit des dates. */
  const HISTOIRE = {
    16: [["02/03 15", "etat", "À faire", "En cours", "Tom"], ["05/03 11", "etat", "En cours", "En revue", "Tom"], ["08/03 9", "etat", "En revue", "En cours", "Malik"]],
    18: [["24/02 9", "etat", "À faire", "En cours", "Malik"], ["01/03 10", "etat", "En cours", "En revue", "Malik"], ["03/03 9", "etat", "En revue", "En cours", "Zoé"], ["07/03 15", "etat", "En cours", "En revue", "Malik"]],
    31: [["17/02 14", "etat", "À faire", "En cours", "Zoé"], ["19/02 10", "etat", "En cours", "En revue", "Zoé"], ["22/02 9", "etat", "En revue", "Terminé", "Malik"], ["24/02 9", "etat", "Terminé", "En cours", "Malik"], ["26/02 16", "etat", "En cours", "En revue", "Zoé"], ["27/02 11", "etat", "En revue", "Terminé", "Malik"]],
    33: [["20/02 9", "etat", "À faire", "Terminé", "Inès"]],
    9: [["22/02 9", "assigne", "Zoé", "Tom", "Inès"], ["08/03 10", "etat", "À faire", "En cours", "Tom"]], 17: [["09/03 9", "priorite", "High", "Highest", "Inès"]], 20: [["09/03 14", "priorite", "Medium", "High", "Inès"], ["09/03 15", "assigne", "Tom", "Zoé", "Inès"]], 25: [["27/02 9", "priorite", "High", "Highest", "Inès"]]
  };
  const date = s => { if (!s) return null; const [j, h] = s.split(" "), [d, m] = j.split("/"); return Date.UTC(2027, m - 1, +d, h ? +h : 0); }, liste = s => s ? s.split(", ") : [], H = 36e5;
  const tickets = LIGNES.trim().split("\n").map(l => {
    const [n, type, parent, resume, etat, priorite, assigne, rapporteur, etiquettes, composants, version, sprints, points, cree, resolu, echeance, change] = l.split("|").map(s => s.trim()), fait = etat === "Terminé";
    const t = { cle: "LUD-" + n, type, parent: parent && "LUD-" + parent, resume, etat, priorite, assigne, rapporteur, etiquettes: liste(etiquettes), composants: liste(composants), version, sprints: liste(sprints), points: points ? +points : null, cree: date(cree) + 8.5 * H, resolu: resolu ? date(resolu) + 11 * H : null, echeance: date(echeance), resolution: fait ? (n === "33" ? "Annulé" : "Terminé") : "", description: DESCRIPTIONS[n] || "", commentaires: COMMENTAIRES[n] || [], liens: LIENS.flatMap(([a, k, b]) => a === +n ? [[k, "LUD-" + b]] : b === +n ? [[k === "blocks" ? "is blocked by" : k, "LUD-" + a]] : []), observe: OBSERVE[n] || [] };
    const vers = (d, de, a, par) => ({ date: d, champ: "etat", de, a, par }), fin = t.resolu || (change && date(change) + 9 * H), qui = assigne || rapporteur;
    t.histoire = (HISTOIRE[n] || []).map(([d, champ, de, a, par]) => ({ date: date(d), champ, de, a, par }));
    if (!t.histoire.some(e => e.champ === "etat") && etat !== "À faire") t.histoire.push(...(fait ? [vers(fin - 50 * H, "À faire", "En cours", qui), vers(fin - 20 * H, "En cours", "En revue", qui), vers(fin, "En revue", "Terminé", type === "Tâche" ? qui : "Malik")] : etat === "En revue" ? [vers(fin - 45 * H, "À faire", "En cours", qui), vers(fin, "En cours", "En revue", qui)] : [vers(fin, "À faire", "En cours", qui)]).filter(e => e.date > t.cree));
    if (t.histoire.length && !HISTOIRE[n]) { const e = t.histoire.filter(x => x.champ === "etat"); if (e.length) e[0].de = "À faire"; }
    t.histoire.sort((a, b) => a.date - b.date); t.change = Math.max(t.cree, fin || 0, ...t.histoire.map(e => e.date)); return t;
  });
  const autour = { equipe: ["Inès", "Malik", "Tom", "Zoé"], groupes: { "développeurs": ["Tom", "Zoé"], testeurs: ["Malik"] }, sprints: [["Sprint 1", "fermé"], ["Sprint 2", "fermé"], ["Sprint 3", "ouvert"], ["Sprint 4", "futur"]], versions: [["1.0", true], ["1.1", false], ["1.2", false]] };
  const melange = tickets.map((t, i) => {
    const de = (k, n) => tickets[(i * k + n) % tickets.length], a = de(5, 2), b = de(7, 4), c = de(11, 1), d = de(13, 6), e = de(17, 3), h = (x, champ) => x.histoire.filter(y => y.champ === champ);
    return Object.assign({}, t, { assigne: a.assigne, version: a.version, priorite: b.priorite, rapporteur: b.rapporteur, echeance: b.echeance, etiquettes: c.etiquettes, sprints: c.sprints, composants: d.composants, points: d.points, etat: d.etat, resolution: d.resolution, resolu: d.resolu, cree: d.cree, change: d.change, resume: e.resume, description: e.description, commentaires: e.commentaires, observe: a.observe, histoire: [...h(d, "etat"), ...h(a, "assigne"), ...h(b, "priorite")].sort((x, y) => x.date - y.date) });
  });
  return [Object.assign({ tickets }, autour), Object.assign({ tickets: melange }, autour)];
})();
if (typeof module !== "undefined") module.exports = PROJET;
