#!/usr/bin/env node
/* Où en est le chantier des jeux : le socle, les leçons qui ont leur épisode, et celles qui l'attendent.
   Usage : node _outils/jeu/inventaire.js              tout le site
           node _outils/jeu/inventaire.js cours-sql    les leçons de ce cours, une par une */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const RACINE = path.join(__dirname, "../..");
const la = f => fs.existsSync(path.join(RACINE, f)), lire = f => fs.readFileSync(path.join(RACINE, f), "utf8");
const executer = (f, nom) => vm.runInNewContext(lire(f) + "\n;" + nom, {});

const cours = fs.readdirSync(RACINE).filter(d => la(d + "/engine.js")).map(d => {
  const fichiers = fs.readdirSync(path.join(RACINE, d)), numeros = motif => fichiers.filter(f => motif.test(f)).map(f => +f.match(/\d+/)[0]).sort((a, b) => a - b);
  return { d, lecons: numeros(/^(lecon|jour)\d+\.html$/), jeux: numeros(/^jeu\d+\.js$/) };
});
const jeu = (d, n) => executer(d + "/jeu" + String(n).padStart(2, "0") + ".js", "JEU"), total = l => l.reduce((n, c) => n + c.lecons.length, 0);

const demande = process.argv[2] && process.argv[2].replace(/[\\/]+$/, ""), un = cours.find(c => c.d === demande);
if (demande && !un) { console.error("Aucun cours ne s'appelle « " + demande + " »."); process.exit(2); }
if (un) {
  const titres = vm.runInNewContext(lire(un.d + "/index.html").match(/var TITLES = (\[[\s\S]*?\]);/)[1], {});
  un.lecons.forEach((n, i) => console.log((un.jeux.includes(n) ? "🐉 " : "   ") + String(n).padStart(2) + ". " + titres[i] + (un.jeux.includes(n) ? "   → " + jeu(un.d, n).titre : "")));
}
console.log("Socle : " + ["jeu.js", "_verify_jeu.js", "_outils/jeu/HISTOIRE.md"].map(f => f + (la(f) ? " ✓" : " ABSENT")).join(", "));
const commences = cours.filter(c => c.jeux.length), n = commences.reduce((s, c) => s + c.jeux.length, 0);
console.log(n + " épisode(s) pour " + total(cours) + " leçons, dans " + commences.length + " cours sur " + cours.length + ".");
commences.forEach(c => console.log("  " + c.d + " : " + c.jeux.length + " sur " + c.lecons.length + ", « " + jeu(c.d, c.jeux[0]).livre + " », leçon(s) " + c.jeux.join(", ") +
  (c.jeux.length < c.lecons.length ? " ; la première sans jeu est la " + c.lecons.find(k => !c.jeux.includes(k)) : " ; terminé")));
