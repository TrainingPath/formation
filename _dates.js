#!/usr/bin/env node
/* Les finitions de chaque page, juste avant l'envoi : la ligne commune (thème, barre du haut,
   parcours), la date de dernière modification, et catalogue.js, la liste des cours.
   Usage : node _dates.js      juste avant « git add » : les pages modifiées depuis le dernier envoi
                               prennent la date du jour, les autres gardent la leur.
   publier.bat et _commiter.cmd le lancent tout seuls ; _coherence.js signale une page oubliée. */
"use strict";
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const git = (...args) => execFileSync("git", args, { cwd: __dirname, encoding: "utf8", maxBuffer: 1 << 30 });
const jour = ms => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Brussels" }).format(ms);   // 2026-12-26
const MARQUE = /<p class="maj".*?<\/p>(\r?\n)?/;
const COMMUN = /<link rel="stylesheet" href="[./]*commun\.css"><script src="[./]*commun\.js"><\/script>(\r?\n)?/;

/* Ce qui est posé par ce script ne compte pas comme une modification de la page. */
const nue = html => html.replace(MARQUE, "").replace(COMMUN, "");

function marque(iso) {
  const texte = new Date(iso).toLocaleDateString("fr", { dateStyle: "long", timeZone: "UTC" }).replace(/^1 /, "1er ");
  return '<p class="maj" style="margin:16px;text-align:center;color:var(--muted);font-size:.85rem">' +
    'Dernière modification de la page : <time datetime="' + iso + '">' + texte + "</time></p>";
}

/* Quelques pages gardent leur contenu dans un fichier à part : il compte aussi. */
const sources = page => [page, page.replace(/fil-rouge\.html$/, "fil-rouge-data.js")
  .replace(/^test-(\w+)\.html$/, "test-niveau-$1.js").replace(/^vocabulaire-(\w+)\.html$/, "vocab-data-$1.js")];

/* Les fichiers changés depuis le dernier envoi, sans compter la date elle-même. */
function changes() {
  const noms = new Set(git("ls-files", "--others", "--exclude-standard").split("\n"));
  const diff = git("diff", "HEAD", "-U0", "--no-color", "--no-ext-diff", "--no-renames", "--", "*.html", "*.js");
  for (const fichier of diff.split(/^diff --git a\//m).slice(1)) {
    const lignes = fichier.slice(fichier.indexOf("\n@@")).split("\n");
    const cote = signe => lignes.filter(l => l[0] === signe).map(l => l.slice(1)).join("\n").replace(MARQUE, "").replace(COMMUN, "");
    if (cote("-") !== cote("+")) noms.add(fichier.slice(0, fichier.indexOf(" b/")));
  }
  return noms;
}

/* La date du dernier envoi de chaque fichier, pour les pages qui n'en portent pas encore. */
function envois() {
  const dates = new Map();
  for (const envoi of git("log", "--format=%x00%at", "--name-only").split("\0").slice(1)) {
    const [secondes, ...noms] = envoi.trim().split(/\n+/);
    for (const nom of noms) if (!dates.has(nom)) dates.set(nom, jour(secondes * 1000));
  }
  return dates;
}

/* La liste des cours, lue dans leurs moteurs : { dossier: [icône, nom, préfixe des scores, nombre de leçons, leçons qui ont un jeu] }. */
function catalogue() {
  const cours = fs.readdirSync(__dirname).filter(d => fs.existsSync(path.join(__dirname, d, "engine.js"))).map(d => {
    const lire = f => fs.readFileSync(path.join(__dirname, d, f), "utf8");
    const moteur = lire("engine.js"), texte = s => s.replace(/\\'/g, "'").replace(/&amp;/g, "&");
    const [, nom] = moteur.match(/class="kicker">(.*?)\s*[—·]\s*\d+ (?:jours|leçons)</), [, prefixe] = moteur.match(/var key = "(.*?)"/), [, icone] = lire("index.html").match(/<h1>(\S+)/);
    const fichiers = fs.readdirSync(path.join(__dirname, d)), jeux = fichiers.filter(f => /^jeu\d+\.js$/.test(f)).map(f => +f.match(/\d+/)[0]);
    return JSON.stringify(d) + ": " + JSON.stringify([icone, texte(nom), prefixe, fichiers.filter(f => /^(lecon|jour)\d+\.html$/.test(f)).length].concat(jeux.length ? [jeux] : []));
  });
  return "/* Écrit par _dates.js : ne pas modifier à la main. */\nvar CATALOGUE = {\n" + cours.join(",\n") + "\n};\n";
}

/* Ce qui est à écrire : { fichier: contenu fini }. */
function aDater() {
  const modifies = changes(), pages = {}, liste = path.join(__dirname, "catalogue.js");
  if (!fs.existsSync(liste) || fs.readFileSync(liste, "utf8").replace(/\r/g, "") !== catalogue()) pages["catalogue.js"] = catalogue();
  let dates;
  for (const page of git("ls-files", "--cached", "--others", "--exclude-standard", "--", "*.html").trim().split("\n")) {
    if (!fs.existsSync(path.join(__dirname, page))) continue;      // supprimée, pas encore envoyée
    const html = fs.readFileSync(path.join(__dirname, page), "utf8");
    let iso = (html.match(/<p class="maj".*?datetime="([\d-]+)"/) || [])[1];
    if (sources(page).some(s => modifies.has(s))) iso = jour(Date.now());
    else if (!iso) {
      dates = dates || envois();
      iso = sources(page).map(s => dates.get(s) || "").sort().pop();
    }
    const nu = nue(html), tete = nu.indexOf("</head>"), fin = nu.lastIndexOf("</body>");
    const retour = i => nu.slice(0, i).match(/(\r?\n)?$/)[0];         // balise seule sur sa ligne, ou collée au reste
    const racine = "../".repeat(page.split("/").length - 1);
    const finie = nu.slice(0, tete) + '<link rel="stylesheet" href="' + racine + 'commun.css"><script src="' + racine + 'commun.js"></script>' + retour(tete) +
      nu.slice(tete, fin) + marque(iso) + retour(fin) + nu.slice(fin);
    if (finie !== html) pages[page] = finie;
  }
  return pages;
}

module.exports = aDater;
if (require.main === module) {
  const pages = aDater();
  for (const page in pages) fs.writeFileSync(path.join(__dirname, page), pages[page]);
  console.log("Finitions : " + Object.keys(pages).length + " fichier(s) mis à jour.");
}
