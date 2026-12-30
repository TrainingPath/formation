/* Joue les commandes de terminal des jeux, chacune dans un dossier vide et une maison vide, avec le vrai bash et le vrai Git. Reçoit, en JSON,
   [[texte, entrée, options], …]. Rend, en JSON, { sortie, arret } : arret est la plainte de la commande qui a tout arrêté, « sans fin », ou rien.
   La première commande qui échoue arrête tout. La date et l'auteur sont fixés : les commits portent donc toujours les mêmes numéros.
   options : { tout: true } mêle à la sortie ce que les commandes disent sur l'autre canal (« Switched to branch… »).
   Pour préparer un dépôt sans le montrer, preuve.dans dispose de trois mots : « carnet » (un dépôt neuf, signé Rature),
   « page dragon.txt "ailes : 2" "queue : 1" » (écrit un fichier, une ligne par texte) et « photo "message" » (tout ajouter, puis commit). */
"use strict";
const fs = require("fs"), path = require("path"), { spawnSync } = require("child_process"), { lancer, servir } = require("./banc-commun.js");

const ICI = process.cwd(), DATE = "2026-03-02T09:00:00+01:00";
if (spawnSync("git", ["--version"]).error || spawnSync("bash", ["--version"]).error) process.exit(3);
const MOTS = `carnet() { git config --global user.name "Rature"; git config --global user.email "rature@moulin.example"; git init -q; }
page() { local f="$1"; shift; mkdir -p "$(dirname "$f")"; printf '%s\\n' "$@" > "$f"; }
photo() { git add -A; git commit -qm "$1"; }
`;

async function juger([texte, entree, options], i) {
  const dossier = path.join(ICI, String(i)), maison = path.join(dossier, "maison"), ici = path.join(dossier, "ici");
  fs.mkdirSync(maison, { recursive: true }); fs.mkdirSync(ici);
  fs.writeFileSync(path.join(maison, ".gitconfig"), "[init]\n\tdefaultBranch = master\n[advice]\n\tstatusHints = false\n\tdetachedHead = false\n[core]\n\tquotePath = false\n");
  const env = { PATH: process.env.PATH, HOME: maison, LC_ALL: "C.UTF-8", TZ: "Europe/Brussels", GIT_AUTHOR_DATE: DATE, GIT_COMMITTER_DATE: DATE, GIT_CONFIG_NOSYSTEM: "1", GIT_DEFAULT_HASH: "sha1", GIT_EDITOR: "true", GIT_PAGER: "cat", GIT_TERMINAL_PROMPT: "0" };
  const r = await lancer("bash", ["-e", "-c", MOTS + ((options || {}).tout ? "exec 2>&1\n" : "") + texte], ici, entree, 5000, env);
  return { sortie: r.sortie.replace(/\t/g, "        "), arret: r.sansFin ? "sans fin" : r.code ? r.bruit.trim() || "code " + r.code : "" };
}
servir(juger);
