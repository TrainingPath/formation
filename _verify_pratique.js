/* Les exercices des cours Trello et Jira (pratique.js), joués sans écran. Appelé par _verify.js ; rend la liste de ce qui ne va pas.
   Un tableau : le corrigé atteint tous les objectifs, le tableau de départ n'y est pas, et chaque ligne du corrigé compte :
   enlevée, il manque quelque chose. Chaque geste du corrigé existe dans les outils offerts.
   Une règle : le corrigé passe tous les essais ; sans une de ses actions, ou avec un autre déclencheur, il en rate un.
   Une recherche, une requête JQL : le corrigé trouve quelque chose sans tout trouver, et chaque « faux » trouve autre chose. */
"use strict";
const Tableau = require("./tableau.js");
const OUTIL = { etiqueter: "etiquettes", desetiqueter: "etiquettes", assigner: "membres", desassigner: "membres", echeance: "dates", debut: "dates", finir: "dates", point: "checklist", cocher: "checklist", restaurer: "archiver", nouvelleListe: "liste", renommerListe: "liste", placerListe: "liste", archiverListe: "liste" };

module.exports = x => {
  const ko = [], tout = l => l.every(p => p[1]), essai = f => { try { return f(); } catch (e) { return null; } };
  if (x.tableau && x.tableau.essais) {
    const y = x.tableau, r = essai(() => Tableau.regle(x.solution.trim())); if (!r) return ["la règle du corrigé ne se lit pas"];
    if (!y.offre.quand.includes(r.quand[0]) || !r.alors.every(a => y.offre.alors.includes(a[0])) || (r.si && !(y.offre.si || []).includes(r.si.join(" = ")))) ko.push("la règle du corrigé ne se construit pas avec ce qui est offert");
    const vu = Tableau.eprouver(y, [r]); vu.filter(p => !p[1]).forEach(p => ko.push("le corrigé rate « " + p[0] + " »"));
    r.alors.forEach((a, i) => { const moins = Object.assign({}, r, { alors: r.alors.filter((b, j) => j !== i) }); if (tout(Tableau.eprouver(y, moins.alors.length ? [moins] : []))) ko.push("sans « " + a[0] + " », la règle passe quand même"); });
    if (r.si && tout(Tableau.eprouver(y, [Object.assign({}, r, { si: null })]))) ko.push("sans sa condition, la règle passe quand même");
    for (const q of y.offre.quand) if (q !== r.quand[0] && tout(Tableau.eprouver(y, [Object.assign({}, r, { quand: [q, ""] })]))) ko.push("avec le déclencheur « " + q + " », la règle passe quand même");
    return ko;
  }
  if (x.tableau) {
    const y = x.tableau, neuf = () => Tableau.lire(y.depart, y.plus), lignes = x.solution.trim().split("\n"), joue = l => { const t = neuf(); Tableau.jouer(t, l.join("\n")); return Tableau.juger(y.but, t); };
    try { joue(lignes).filter(p => !p[1]).forEach(p => ko.push("le corrigé n'atteint pas « " + p[0] + " »")); } catch (e) { return ["le corrigé s'arrête : " + e.message]; }
    if (tout(Tableau.juger(y.but, neuf()))) ko.push("rien à faire : le tableau de départ a déjà tout");
    lignes.forEach((l, i) => { const sans = essai(() => joue(lignes.filter((z, j) => j !== i))); if (sans && tout(sans)) ko.push("inutile, ou non vérifié : « " + l + " »"); });
    const t = neuf(), outils = (y.outils || "deplacer").split(" ");
    lignes.forEach(l => { const g = Object.keys(Tableau.GESTES).reverse().find(k => Tableau.GESTES[k][0].test(l)); if (g === "presser") return; if (g === "champ" ? !t.champs[l.match(/« (.+?) »/)[1]] : !outils.includes(OUTIL[g] || g) || (/ en haut$/.test(l) && !outils.includes("deplacer"))) ko.push("aucun outil offert pour « " + l + " »"); });
    y.but.forEach(([dit]) => { if (y.but.filter(b => b[0] === dit).length > 1) ko.push("objectif en double, « " + dit + " »"); });
    return ko;
  }
  if (x.recherche) {
    const y = x.recherche, t = Tableau.lire(y.depart, y.plus), nombre = t.listes.reduce((n, l) => n + l.cartes.length, t.archives.length), noms = q => Tableau.chercher(t, q, y.moi).map(c => c.nom).join("|");
    const bon = essai(() => noms(x.solution)); if (!bon) return ["le corrigé ne trouve rien"];
    if (bon.split("|").length === nombre) ko.push("le corrigé trouve tout : autant ne rien chercher");
    (y.faux || []).forEach(f => { if (essai(() => noms(f)) === bon) ko.push("« " + f + " » trouve la même chose que le corrigé"); });
    if ((y.faux || []).length < 2) ko.push("il faut au moins deux recherches fausses à refuser");
    return ko;
  }
  const JQL = require("./jql.js"), r = JQL.comparer(x.solution, x.solution, x.jql);
  if (r.erreur) return ["le corrigé est refusé : " + r.erreur];
  if (!r.tickets.length || r.tickets.length === JQL.tickets(x.jql).length) ko.push("le corrigé trouve " + r.tickets.length + " ticket(s) : rien, ou tout");
  if ((x.jql.faux || []).length < 2) ko.push("il faut au moins deux requêtes fausses à refuser");
  (x.jql.faux || []).forEach(f => { const v = JQL.comparer(f, x.solution, x.jql); if (!v.erreur && tout(v.points)) ko.push("« " + f + " » passe aussi"); });
  return ko;
};
