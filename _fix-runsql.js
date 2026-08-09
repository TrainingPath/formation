#!/usr/bin/env node
/*
 * _fix-runsql.js — correctif ponctuel, à lancer UNE fois puis à supprimer.
 *
 * Bug corrigé : dans runSql(), le code de l'élève était exécuté deux fois —
 *   try { db.run(code); } ...        <- 1re exécution
 *   var res = db.exec(code);         <- 2e exécution (db.exec applique ET renvoie)
 *
 * Conséquences observées : UPDATE appliqué deux fois (cours-sql/lecon14 renvoie
 * 1/2 pour une bonne réponse), et fausse erreur rouge « table already exists » /
 * « UNIQUE constraint failed » sur les exercices dont le code crée ou insère.
 * La CI ne le voyait pas : _verify.js repart d'une base fraîche et n'exécute la
 * solution qu'une seule fois. Le défaut n'existait que dans le navigateur.
 *
 * Le script est idempotent : relancé, il ne trouve plus rien à corriger.
 *
 *   node _fix-runsql.js            (corrige)
 *   node _fix-runsql.js --dry-run  (liste sans écrire)
 */
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const DRY = process.argv.includes("--dry-run");

const START = '        var studentErr = null;\n';
const END = "        if (x.sqlnote)";

const NEW =
  '        // UNE SEULE exécution : db.exec() applique déjà toutes les instructions ET renvoie les résultats.\n' +
  '        // (Enchaîner db.run(code) puis db.exec(code) rejouait le code une 2e fois : erreur « already exists »\n' +
  '        //  sur les CREATE, « UNIQUE constraint failed » sur les INSERT, et effet doublé sur les UPDATE.)\n' +
  '        var studentErr = null, res = null;\n' +
  '        try { res = db.exec(code); } catch (e) { studentErr = String(e.message || e); }\n' +
  '        out.className = "runout show"; out.innerHTML = ""; out.appendChild(el("div", "ro-head", "Résultat de ta requête"));\n' +
  '        if (studentErr) { var pe = el("pre", "err"); pe.textContent = studentErr; out.appendChild(pe); }\n' +
  '        else if (res && res.length) { out.appendChild(renderSqlTable(res[res.length - 1])); }\n' +
  '        else { var pn = el("pre"); pn.textContent = "(requête exécutée — aucune ligne renvoyée)"; out.appendChild(pn); }\n';

const cibles = fs.readdirSync(ROOT)
  .filter(n => n.startsWith("cours-"))
  .map(n => path.join(ROOT, n, "exo-ecriture.js"))
  .filter(f => fs.existsSync(f));

let corriges = 0, dejaBons = 0, inattendus = [];

for (const f of cibles) {
  const s = fs.readFileSync(f, "utf8");
  if (!s.includes("try { db.run(code); }")) { dejaBons++; continue; }
  const i = s.indexOf(START);
  const j = s.indexOf(END, i);
  if (i < 0 || j < 0) { inattendus.push(path.relative(ROOT, f)); continue; }
  if (!DRY) fs.writeFileSync(f, s.slice(0, i) + NEW + s.slice(j), "utf8");
  corriges++;
}

console.log("=== _fix-runsql.js ===");
console.log("Fichiers exo-ecriture.js trouvés : " + cibles.length);
console.log((DRY ? "À corriger" : "Corrigés") + " : " + corriges);
console.log("Déjà corrects : " + dejaBons);
if (inattendus.length) {
  console.log("⚠️  Structure inattendue, laissés intacts (" + inattendus.length + ") :");
  for (const f of inattendus) console.log("   - " + f);
}
console.log("");
console.log("Ensuite : node _verify_all.js  puis  node _coherence.js");
console.log("Une fois vérifié, ce script n'a plus d'utilité — tu peux le supprimer.");
process.exit(inattendus.length ? 1 : 0);
