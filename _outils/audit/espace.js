/* L'ouvrier de audit.js, dans Node : le même code, mot pour mot, que celui qui tourne dans la page. Et le site de Bagavelle, leçon par leçon. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), R = path.join(__dirname, "../.."), COURS = path.join(R, "cours-hacking"), SITE = path.join(COURS, "bagavelle");
module.exports = ({ sql, vrai } = {}) => {
  const ctx = vm.createContext({ console, Intl, TextEncoder, TextDecoder, URL, URLSearchParams, setTimeout, SQLJS: sql, VRAI: vrai }); vm.runInContext(require(path.join(R, "audit.js")).source(require(path.join(R, "terminal.js")).source, require(path.join(R, "audit-node.js")), require(path.join(R, "audit-rapport.js"))), ctx);
  return vm.runInContext("OUTIL", ctx);
};
/* Les comptes d'essai : adresse, mot de passe, et le secret du téléphone pour qui en a un. */
const COMPTES = module.exports.COMPTES = { alba: ["alba@essai.example", "valise-bleue-41"], bruno: ["bruno@essai.example", "trois-sacs-a-dos"], ines: ["ines@essai.example", "casier-du-fond-7", "JBSWY3DPEHPK3PXP"] };
/* Ce qu'une page de leçon contient : DAY et ECRITURE. */
const lireLecon = module.exports.lireLecon = f => { const w = vm.createContext({}); for (const m of fs.readFileSync(f, "utf8").matchAll(/<script>([\s\S]*?)<\/script>/g)) vm.runInContext(m[1], w); return w; };
/* Chaque fichier du site, et ses versions : [0, tel qu'on l'a reçu], puis [n, tel que la leçon n l'a réparé]. */
const versions = module.exports.versions = () => {
  const F = {}, poser = (f, n, t) => { (F[f] = F[f] || []).push([n, t]); }; for (const f of fs.readdirSync(SITE, { recursive: true }).sort()) if (fs.statSync(path.join(SITE, f)).isFile()) poser(f.split(path.sep).join("/"), 0, fs.readFileSync(path.join(SITE, f), "utf8").replace(/\r\n/g, "\n"));
  for (const l of fs.readdirSync(COURS).filter(f => /^lecon\d+\.html$/.test(f)).sort()) for (const y of lireLecon(path.join(COURS, l)).ECRITURE.items) if (y.atelier && y.atelier.audit && !y.atelier.audit.fiche && y.atelier.audit.garder !== false) for (const [f, t] of Object.entries(y.solution)) if (f !== "terminal" && !/^audit\/essais/.test(f)) poser(f, +l.slice(5, 7), t);
  return F;
};
/* Le site, tel qu'il est au début de la leçon n. */
module.exports.base = (n, F = versions()) => Object.fromEntries(Object.entries(F).map(([f, V]) => [f, V.filter(([k]) => k < n || !k).pop()]).filter(([, v]) => v).map(([f, v]) => [f, v[1]]));
/* cours-hacking/bagavelle.js, le même site en texte, pour que la page le fasse tourner sans le télécharger. */
module.exports.FICHIER = path.join(COURS, "bagavelle.js");
module.exports.texte = () => "/* Le site d'essai de Bagavelle, fichier par fichier, et ce que chaque leçon y a réparé. Refait par : node _verify_audit.js --ecrire */\nvar BAGAVELLE = {\n  lecon: () => (window.DAY || {}).num || 0,\n  comptes: " + JSON.stringify(COMPTES) + ",\n  fichiers: {\n" + Object.entries(versions()).map(([f, V]) => "    " + JSON.stringify(f) + ": [\n" + V.map(([n, t]) => "      [" + n + ", " + JSON.stringify(t).replace(/<\/(script)/gi, "<\\/$1") + "]").join(",\n") + "\n    ]").join(",\n") + "\n  }\n};\n";
