#!/usr/bin/env node
/* Un jeu ne doit ni accepter le faux, ni refuser le juste. Pour chaque cours-xxx/jeuNN.js, et pour l'exemple
   de _regles-ajout.md, ce fichier rejoue hors du navigateur les juges de jeu.js, ceux-là mêmes de la page.
     A. Forme   — les champs de chaque sorte d'étape, 3 à 5 étapes, 3 indices différents, des textes courts.
     B. Juges   — la réponse de référence passe ; le vide et chaque réponse fausse prévue sont refusés,
                  avec un message qui dit quoi corriger.
     C. Preuves — chaque requête tourne dans SQLite, chaque programme montré ou demandé passe par _verify.js.
     D. Secret  — la réponse n'est écrite ni dans le récit, ni dans la consigne, ni dans un indice, ni dans le carnet.
   Usage : node _verify_jeu.js [cours-xxx/jeuNN.js…]      N'écrit rien dans le dépôt. */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { spawnSync } = require("child_process");
const Jeu = require("./jeu.js");
const { texte } = require("./exercices.js");

const lire = f => fs.readFileSync(path.join(__dirname, f), "utf8");
const problemes = [], compte = { episodes: 0, etapes: 0, justes: 0, fausses: 0, requetes: 0, programmes: 0, ignores: 0 };
let ou;
const ko = quoi => problemes.push(ou + " : " + quoi);

/* ---------- A. forme : [champs requis, champs permis] ---------- */
const EPISODE = ["livre titre decor debut but etapes fin acquis suite", "avant base"];
const ETAPE = "type recit demande indices reussite";
const SORTES = {
  requete: ["solution attendu faux", "tables nomme"],
  ecrire: ["reponses faux", "comme montre preuve"],
  toucher: ["choix", "code titre colonnes compare preuve"],
  ordonner: ["morceaux", "code intrus preuve"]
};
const MOTS = { debut: 60, recit: 40, demande: 25, reussite: 35, trouve: 20, fin: 55, suite: 50 };     // un jeu ne se gagne pas en lisant
const longueur = html => (texte(html).match(/[\p{L}\d'’]+/gu) || []).length;

function champs(objet, requis, permis) {
  requis.split(" ").filter(c => objet[c] === undefined).forEach(c => ko("il manque « " + c + " »"));
  Object.keys(objet).filter(c => !(requis + " " + permis).split(" ").includes(c)).forEach(c => ko("champ inconnu, « " + c + " »"));
  for (const c in MOTS) if (objet[c] && longueur(objet[c]) > MOTS[c]) ko("« " + c + " » a " + longueur(objet[c]) + " mots, " + MOTS[c] + " au plus");
}

/* ---------- B. juges ---------- */
const RIEN = "une réponse vide";                                    // la page la refuse avant le juge, avec son propre message
function accepter(e, reponse, quoi) {
  const [ok, message] = Jeu.juger(e, reponse);
  compte.justes++;
  if (!ok) ko("refuse " + quoi + " (« " + message + " »)");
}
function refuser(e, reponse, quoi, attendu) {
  const [ok, message] = Jeu.juger(e, reponse);
  compte.fausses++;
  if (ok) ko("accepte " + quoi);
  else if (quoi !== RIEN && (!message || /^Ce n'est pas encore ça/.test(message) || (attendu && message !== attendu))) ko("refuse " + quoi + " sans dire quoi corriger");
}

const JUGES = {
  requete(e, base) {
    if (!e.faux.length) ko("aucune réponse fausse prévue");
    const [juste, ...fausses] = sqlite(base, [e.solution, ...e.faux]);
    accepter(e, juste, "sa solution");
    refuser(e, {}, "un ordre qui n'affiche rien");
    fausses.forEach((r, i) => refuser(e, r, "« " + e.faux[i] + " »"));
  },
  ecrire(e) {
    if (!e.faux.length) ko("aucune réponse fausse prévue");
    e.reponses.forEach(r => accepter(e, r, "« " + r + " »"));
    refuser(e, "", RIEN);
    e.faux.forEach(f => refuser(e, f.t, "« " + f.t + " »", f.non));
  },
  toucher(e) {
    const textes = e.choix.map(c => String(c.t));
    if (e.choix.filter(c => c.oui).length !== 1) ko("il faut un seul choix juste (oui: true)");
    if (new Set(textes).size !== textes.length) ko("deux choix identiques");
    if (!e.code && !e.colonnes && textes.some(t => /<(?!\/?(strong|em|code)>)/.test(t))) ko("dans un choix, « < » s'écrit « &lt; »");
    e.choix.forEach((c, i) => c.oui ? accepter(e, i, "son choix juste") : refuser(e, i, "« " + c.t + " »"));
  },
  ordonner(e) {
    const m = e.morceaux.map(x => x.trim()), intrus = e.intrus || [];
    if (new Set(m).size < 3) ko("il faut au moins trois morceaux différents");
    if (intrus.some(x => m.includes(x.t))) ko("un intrus est aussi un vrai morceau");
    accepter(e, m, "le bon ordre");
    refuser(e, [], RIEN);
    refuser(e, m.slice().reverse(), "l'ordre inverse");
    refuser(e, m.slice(0, -1), "une réponse incomplète");
    intrus.forEach(x => refuser(e, m.slice(0, -1).concat(x.t), "l'intrus « " + x.t + " »", x.non));
  }
};

/* ---------- C. preuves ---------- */
const SQLITE = `
import json, sqlite3, sys
base, ordres = json.load(sys.stdin)
def jouer(ordre):
    con = sqlite3.connect(":memory:")
    try:
        con.executescript(base)
        cur = con.execute(ordre)
        lignes = cur.fetchall()
        return {"colonnes": [c[0] for c in cur.description], "lignes": lignes} if lignes else {}
    except sqlite3.Error as e:
        return {"erreur": str(e)}
print(json.dumps([jouer(o) for o in ordres]))`;
function sqlite(base, ordres) {
  const r = spawnSync("python3", ["-c", SQLITE], { input: JSON.stringify([base || "", ordres]), encoding: "utf8", env: Object.assign({}, process.env, { PYTHONIOENCODING: "utf8" }) });
  if (r.status !== 0) throw new Error("python3, qui joue le SQL, s'arrête : " + (r.error || r.stderr));
  compte.requetes += ordres.length;
  return JSON.parse(r.stdout);
}

/* Le programme d'une étape : celui qu'elle montre, ou celui où la réponse prend la place de « @ ». */
function programmes(e) {
  const p = e.preuve, lignes = e.montre || e.morceaux || (e.choix && e.choix.map(c => c.t));
  if (!p) { if (e.code || e.montre || e.comme === "code" || e.comme === "sortie") ko("du code que rien ne prouve : il manque « preuve »"); return []; }
  const attendu = p.sortie === undefined ? (e.reponses || [])[0] : p.sortie;
  return (p.dans ? e.reponses.map(r => p.dans.map(l => l.replace("@", () => r))) : [lignes]).map(l => ({
    lang: p.lang, solution: l.join("\n"), faute: p.refuse ? e.choix.findIndex(c => c.oui) + 1 : 0,
    atoi: { expected: p.refuse ? "(ne se lance pas)" : attendu }, tests: [{ code: "assert __output__.rstrip() == " + JSON.stringify(attendu) }]      // les tests : pour Python
  }));
}
function lancer(liste) {                                           // [[étape, programme]], tous dans une même page jetable
  const dossier = fs.mkdtempSync(path.join(os.tmpdir(), "jeu-")), page = path.join(dossier, "preuves.html");
  fs.writeFileSync(page, "<script>var ECRITURE = " + JSON.stringify({ items: liste.map(([, p], i) => Object.assign({ id: i }, p)) }).replace(/</g, "\\u003c") + ";</script>");
  const env = Object.assign({}, process.env, { JAVA_TOOL_OPTIONS: (process.env.JAVA_TOOL_OPTIONS || "") + " -Dstdout.encoding=UTF-8" });     // les accents, quel que soit le poste
  const r = spawnSync("node", [path.join(__dirname, "_verify.js"), page], { encoding: "utf8", maxBuffer: 1 << 26, env });
  fs.rmSync(dossier, { recursive: true, force: true });
  const dits = (r.stdout + r.stderr).split(page + " ").slice(1);
  liste.forEach(([nom, { faute, lang }], i) => {
    const dit = dits[i] || "rien", erreur = dit.match(/:(\d+):.*error/);
    ou = nom; compte.programmes++;
    if (/END_VERIFY no-(?!tests|atoi)/.test(dit)) { compte.programmes--; compte.ignores++; }              // l'outil manque sur ce poste ; sur GitHub, _verify.js échoue
    else if (faute ? !erreur || +erreur[1] !== faute : !/END_VERIFY pass:/.test(dit)) ko("programme " + lang + (faute ? " : la faute devait être à la ligne " + faute : "") + " → " + dit.trim().slice(0, 500));
  });
}

/* ---------- D. secret ---------- */
const serre = s => texte(s).replace(/\s+/g, " ");
function secret(e, carnet) {
  if (e.type === "toucher") return;                                // la réponse y est à l'écran, parmi les autres
  for (const r of e.reponses || [Jeu.solution(e)]) {
    const motif = new RegExp("(?<![\\p{L}\\d])" + serre(r).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\p{L}\\d])", e.code || e.comme === "code" ? "u" : "iu");
    const fuite = [e.recit, e.demande, ...e.indices, ...carnet].find(t => motif.test(serre(t)));
    if (fuite) ko("la réponse est déjà écrite : « " + serre(fuite) + " »");
  }
}

/* ---------- chaque épisode ---------- */
const titres = new Map(), preuves = [];
function episode(nom, source) {
  ou = nom;
  let jeu;
  try { jeu = vm.runInNewContext(source + "\n;JEU", {}); } catch (e) { return ko(e.message); }
  compte.episodes++;
  champs(jeu, ...EPISODE);
  if (!Jeu.DECORS[jeu.decor]) ko("décor inconnu, « " + jeu.decor + " »");
  if (titres.has(jeu.titre)) ko("porte le même titre que " + titres.get(jeu.titre));
  titres.set(jeu.titre, nom);
  const N = jeu.etapes.length, carnet = [];
  if (N < 3 || N > 5) ko(N + " étape(s) : il en faut de 3 à 5");
  jeu.etapes.forEach((e, i) => {
    ou = nom + ", étape " + (i + 1);
    compte.etapes++;
    const avant = problemes.length;
    if (!SORTES[e.type]) return ko("sorte d'étape inconnue, « " + e.type + " »");
    champs(e, ETAPE + (i < N - 1 ? " trouve " : " ") + SORTES[e.type][0], SORTES[e.type][1]);
    if (problemes.length > avant) return;
    if (e.indices.length !== 3 || new Set(e.indices.map(serre)).size !== 3 || !e.indices.every(x => serre(x).trim())) ko("il faut 3 indices, tous différents");
    if (i === N - 1 && !/requete|ecrire/.test(e.type)) ko("la dernière étape demande d'écrire le geste de la leçon : requete ou ecrire");
    JUGES[e.type](e, jeu.base);
    secret(e, carnet);
    carnet.push(e.trouve || "");
    preuves.push(...programmes(e).map(p => [ou, p]));
  });
  return jeu;
}

const demandes = process.argv.slice(2).map(f => f.replace(/\\/g, "/"));
const fichiers = demandes.length ? demandes : fs.readdirSync(__dirname).filter(d => /^cours-/.test(d)).flatMap(d => fs.readdirSync(path.join(__dirname, d)).filter(f => /^jeu.*\.js$/.test(f)).map(f => d + "/" + f));
for (const f of fichiers) {
  const [, cours, n] = f.match(/^(cours-[\w-]+)\/jeu0*(\d+)\.js$/) || [], nn = String(n).padStart(2, "0"), jeu = episode(f, lire(f));
  ou = f;
  if (!n || !f.endsWith("/jeu" + nn + ".js")) ko("ce nom n'est pas celui d'un jeu : jeu01.js, jeu02.js…");
  else if (!["lecon", "jour"].some(l => fs.existsSync(path.join(__dirname, cours, l + nn + ".html")))) ko("aucune leçon ne porte le numéro " + n);
  if (n > 1 && jeu && !jeu.avant) ko("il manque « avant » : qui commence ici doit pouvoir suivre l'histoire");
  if (jeu && jeu.base && !lire(cours + "/exo-ecriture.js").includes('"' + Jeu.SQLJS + '"')) ko("jeu.js et exo-ecriture.js ne chargent pas le SQL à la même adresse");
}
if (!demandes.length) {
  const exemple = lire("_regles-ajout.md").match(/```js\r?\n(var JEU = [\s\S]*?)\r?\n```/);
  if (exemple) episode("l'exemple de _regles-ajout.md", exemple[1]);
  else problemes.push("_regles-ajout.md : l'exemple de jeu a disparu");
}
if (preuves.length) lancer(preuves);

console.log("Épisodes : " + compte.episodes + " | étapes : " + compte.etapes);
console.log("Réponses justes acceptées : " + compte.justes + " | réponses fausses refusées : " + compte.fausses);
console.log("Requêtes jouées : " + compte.requetes + " | programmes compilés ou lancés : " + compte.programmes + (compte.ignores ? " | ignorés, outil absent : " + compte.ignores : ""));
if (problemes.length) { console.log("❌ " + problemes.length + " problème(s) :"); problemes.forEach(p => console.log("   - " + p)); }
else console.log("✅ Chaque jeu se gagne, refuse le faux, et tout son code est prouvé.");
process.exit(problemes.length ? 1 : 0);
