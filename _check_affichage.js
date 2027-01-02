#!/usr/bin/env node
/* Ce que l'élève LIT vraiment. Les autres vérificateurs lisent les données ; celui-ci cherche
   ce qui se perd entre le fichier et l'écran.
     A. Syntaxe   — tous les .js, et tous les scripts écrits dans les pages, se lisent.
     B. Balises   — aucun « < » d'un texte affiché n'est pris pour une balise, et chaque balise
                    est refermée : « List<int> » s'affiche « List ». On écrit List&lt;int&gt;.
     C. Antislash — aucun « \ » mangé par JavaScript : "C:\Windows" s'affiche « C:Windows ».
                    On écrit "C:\\Windows".
     D. Accents   — aucun texte français dépouillé de ses accents. Pas de dictionnaire à tenir :
                    le site est le sien. Un mot nu dont la forme accentuée revient cinquante fois
                    plus souvent (« requete » pour « requête ») est suspect ; deux dans un texte
                    qui n'a pas un seul accent, c'est un texte dépouillé.
     E. Gammes    — les exercices tirés des exemples (exercices.js) ont tous une réponse, et une seule.
   Usage : node _check_affichage.js [dossier du site]. Sort en erreur au moindre écart, n'écrit rien. */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(process.argv[2] || __dirname);
const Exercices = fs.existsSync(path.join(ROOT, "exercices.js")) ? require(path.join(ROOT, "exercices.js")) : null;
const problemes = [];
const ko = (cat, ou, quoi) => problemes.push("[" + cat + "] " + ou + " : " + quoi);

/* Champs posés dans la page avec innerHTML. Les autres (corrigés, commandes…) sont du texte brut. */
const AFFICHES = {
  DAY: "title subtitle theory intro q opts exp solution",
  ECRITURE: "title statement hints checklist note sqlnote intro check",
  ENTRAINEMENT: "titre enonce principe remarque texte reflexion indices checklist pourquoi note",
  FIL: "app titre etat objectif hints note",
  ATELIER: "titre soustitre nom txt fr qui q opts exp consigne intro",
  JEU: "livre titre avant debut but recit demande tables indices reussite trouve non fin acquis suite",
};
for (const k in AFFICHES) AFFICHES[k] = new Set(AFFICHES[k].split(" "));
const DONNEES = /\b(DAY|ECRITURE|ENTRAINEMENT|FIL|ATELIER|JEU) = [{[]/;

/* ---------- B. balises ---------- */
const EN_LIGNE = "a abbr b br code del em i ins kbd mark s small span strong sub sup u";
const BLOCS = "blockquote dd div dl dt figcaption figure h3 h4 hr li ol p pre section table tbody td tfoot th thead tr ul";
const DANS_PRE = new Set(EN_LIGNE.split(" "));
const PARTOUT = new Set((EN_LIGNE + " " + BLOCS).split(" "));
const ATTRIBUTS = /^(\s+[a-zA-Z-]+(=("[^"]*"|'[^']*'))?)*\s*\/?$/;
function balisePerdue(texte) {
  texte = texte.replace(/<button type="button" class="at-essayer">([^<]*)<\/button>/g, "$1");          // « ▶ Essayer cet exemple », d'atelier.js
  texte = texte.replace(/<svg [^<>]*role="img" aria-label="[^"]+"[^<>]*>[\s\S]*?<\/svg>/g, "");                       // un dessin, à condition qu'il dise ce qu'il montre
  const ouvertes = [];
  for (const [tout, ferme, nom, reste] of texte.matchAll(/<(\/?)([a-zA-Z][\w:.-]*)([^<>]*)>|<[a-zA-Z\/!?]/g)) {
    const permises = ouvertes.includes("pre") && nom !== "pre" ? DANS_PRE : PARTOUT;
    if (!permises.has(nom) || !ATTRIBUTS.test(reste)) return "« " + tout + " » est pris pour une balise";
    if (nom === "br" || nom === "hr") continue;
    if (!ferme) ouvertes.push(nom);
    else if (ouvertes.pop() !== nom) return "« " + tout + " » ne referme pas la bonne balise";
  }
  return ouvertes.length ? "« <" + ouvertes.pop() + "> » n'est jamais refermée" : null;
}

/* ---------- C. antislash : dans une chaîne, un « \ » qui n'ouvre aucun échappement connu ---------- */
const CHAINE = /"(?:[^"\\\n]|\\[\s\S])*"|'(?:[^'\\\n]|\\[\s\S])*'|`(?:[^`\\]|\\[\s\S])*`/g;
const ECHAPPEMENT = /\\(?:u(?:\{|[0-9a-fA-F]{4})|x[0-9a-fA-F]{2}|[nrtbfv0'"`\\\/$\n\r])|\\/g;
function antislashPerdu(code) {
  for (const [c] of code.matchAll(CHAINE)) for (const e of c.matchAll(ECHAPPEMENT))
    if (e[0] === "\\") return "« " + c.slice(Math.max(0, e.index - 20), e.index + 20).replace(/\s+/g, " ") + " »";
  return null;
}

/* ---------- E. gammes : trois tirages par leçon, toujours les mêmes d'une fois à l'autre ---------- */
let graine = 1;
const alea = () => (graine = graine * 16807 % 2147483647) / 2147483647;
function gammesFausses(jour) {
  for (let i = 0; i < 3; i++) {
    const { relier, completer, ordre, memoire } = Exercices.gammes(jour, alea), uniques = l => new Set(l).size === l.length;
    if (relier.length < 3 || !uniques(relier.map(p => p.g)) || !uniques(relier.map(p => p.d))) return "à relier : moins de trois paires, ou deux pareilles";
    for (const t of completer) if (t.avant + t.bon + t.apres !== t.paire.g || !t.choix.includes(t.bon) || t.choix.length !== 4 || !uniques(t.choix)) return "à compléter : « " + t.paire.g + " »";
    for (const o of ordre) if (o.morceaux.length < 3 || o.melange.join() === o.morceaux.join() || o.melange.slice().sort().join() !== o.morceaux.slice().sort().join()) return "à reconstruire : « " + o.morceaux.join(" ") + " »";
    for (const p of memoire) if (Exercices.compare(p.g, p.g) !== 2 || !p.d) return "de mémoire : « " + p.g + " »";
  }
  return null;
}

/* ---------- D. accents ---------- */
const MOT = /(?<![\p{L}\p{N}_.\/$'"`’:@#<-])\p{L}{3,}(?![\p{L}\p{N}_\/("'`:=>]|\.\p{L}|-\p{L})/gu;
const MOTS_OUTILS = /(?<!\p{L})(?:le|la|les|des|une|est|dans|avec|pour|que|qui|du|au|pas|sur|et)(?!\p{L})/gu;
const nu = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe");
const prose = [];                               // { ou, mots, francaisSansAccent }
const nues = new Map(), accentuees = new Map(); // forme sans accent -> nombre d'emplois
function lireProse(ou, texte) {
  const t = texte.replace(/<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>|<[^>]+>|`[^`]*`/g, " ");
  const mots = (t.match(MOT) || []).filter(m => m.slice(1) === m.slice(1).toLowerCase()).map(m => m.toLowerCase());
  for (const m of mots) { const k = nu(m), table = k === m ? nues : accentuees; table.set(k, (table.get(k) || 0) + 1); }
  prose.push({ ou, mots, francaisSansAccent: !/[éèêëàâçîïôûùœ]/i.test(t) && (t.match(MOTS_OUTILS) || []).length > 1 });
}

/* ---------- lecture du site ---------- */
let pages = 0, scripts = 0, textes = 0;
function visiter(ou, racine, champ, valeur) {
  if (typeof valeur === "string") {
    if (champ === "ph" && /<\/?[a-z][^<>]*>|&(?:[a-z]+|#\d+);/i.test(valeur)) ko("BALISE", ou, "l'aide écrite dans une case est du texte brut : « " + valeur + " »");
    if (!AFFICHES[racine].has(champ)) return;
    textes++;
    const perdue = balisePerdue(valeur);
    if (perdue) ko("BALISE", ou, perdue);
    lireProse(ou, valeur);
  } else if (valeur && typeof valeur === "object") {
    for (const k in valeur) if (k !== "preuve") visiter(ou + "." + k, racine, Array.isArray(valeur) ? champ : k, valeur[k]);
  }
}
for (const dossier of ["", ...fs.readdirSync(ROOT).filter(d => fs.existsSync(path.join(ROOT, d, "index.html")))]) {
  for (const f of fs.readdirSync(path.join(ROOT, dossier))) {
    if (!/\.(html|js)$/.test(f)) continue;
    const nom = path.join(dossier, f), source = fs.readFileSync(path.join(ROOT, nom), "utf8");
    pages++;
    const codes = f.endsWith(".js") ? [source.replace(/^#!.*/, "")]
      : [...source.matchAll(/<script\b(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
    const page = vm.createContext({});
    page.window = page;
    for (const code of codes) {
      scripts++;
      let script;
      try { script = new vm.Script(code); } catch (e) { ko("SYNTAXE", nom, e.message); continue; }
      if (!dossier || !DONNEES.test(code)) continue;
      try { script.runInContext(page); } catch (e) { /* le moteur attend un navigateur : les données, elles, sont posées */ }
      const perdu = antislashPerdu(code);
      if (perdu) ko("ANTISLASH", nom, perdu);
    }
    const fausse = Exercices && page.DAY && page.DAY.theory && gammesFausses(page.DAY);
    if (fausse) ko("GAMMES", nom, fausse);
    for (const racine in AFFICHES) if (page[racine]) visiter(nom + " " + racine, racine, null, page[racine]);
  }
}
const suspect = m => (accentuees.get(m) || 0) >= 50 * (nues.get(m) || 0);
for (const { ou, mots, francaisSansAccent } of prose) {
  if (!francaisSansAccent) continue;
  const trouves = new Set(mots.filter(m => nues.has(m) && suspect(m)));
  if (trouves.size > 1) ko("ACCENTS", ou, [...trouves].join(", "));
}

console.log("Fichiers : " + pages + " | scripts : " + scripts + " | textes affichés : " + textes);
if (!problemes.length) { console.log("✅ Rien ne se perd entre les fichiers et l'écran."); process.exit(0); }
console.log("❌ " + problemes.length + " écart(s), les 60 premiers :");
problemes.slice(0, 60).forEach(p => console.log("   - " + p));
process.exit(1);
