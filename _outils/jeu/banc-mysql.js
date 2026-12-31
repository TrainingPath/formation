/* Rejoue sur un vrai MySQL les ordres que mysql.js vient de jouer dans la page, et dit ce qui diffère.
   Entrée : [[où, { base, ordre, ensuite, voir }], …] en JSON. Sortie : les écarts, en JSON. Code 3 : pas de MySQL ici.
   Chaque ordre a sa base neuve, que l'on efface après. L'ordre des lignes ne compte que si la requête le demande. */
"use strict";
const { spawn, spawnSync } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path"), MySQL = require("../../mysql.js");
const OPTIONS = ["--default-character-set=utf8mb4"], NOM = "valbraise";
if (spawnSync("mysql", [...OPTIONS, "-e", "SELECT 1"]).status !== 0) process.exit(3);

const clair = s => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#(\d+);/g, (x, n) => String.fromCharCode(n)).replace(/&amp;/g, "&");
const MARQUE = "\nDELIMITER ;\nSELECT 'suite' AS `§`;\n";
/* Ce que dit le vrai client, en XML : les résultats de chaque partie, et son premier refus. */
function vrai({ base, ordre, ensuite, voir }, k) {
  const db = "banc_" + process.pid + "_" + k, fichier = path.join(os.tmpdir(), db), sortie = fs.openSync(fichier, "a+"), parties = [ordre, ...(ensuite || []), ...(voir ? [voir] : [])];
  const finir = t => { const l = MySQL.decouper(t); return l[l.length - 1].trim() ? t + "\n" + l.fin : t; };                 // le point-virgule oublié : la page s'en passe, le client l'attend
  let texte = [base, ...parties.map(finir)].join(MARQUE), noms = [...texte.matchAll(/\bcreate\s+(?:database|schema)\s+(?:if\s+not\s+exists\s+)?`?(\w+)/gi)].map(m => m[1]);
  noms.forEach((n, i) => { texte = texte.replace(RegExp("\\b" + n + "\\b", "g"), db + "_" + i); });       // une base créée par le jeu ne doit gêner personne
  const p = spawn("mysql", [...OPTIONS, "-X", "-n", "-vv", "--force"], { stdio: ["pipe", sortie, sortie] });
  p.stdin.on("error", () => { });
  p.stdin.end("CREATE DATABASE " + db + "; USE " + db + "; SET timestamp = UNIX_TIMESTAMP('2027-01-15 09:00:00');\n" + texte + MARQUE + [db, ...noms.map((n, i) => db + "_" + i)].map(n => "DROP DATABASE IF EXISTS " + n + ";").join("\n"));
  return new Promise(ok => p.on("close", () => {
    fs.closeSync(sortie); let s = fs.readFileSync(fichier, "utf8"); fs.unlinkSync(fichier); noms.forEach((n, i) => { s = s.split(db + "_" + i).join(n); }); s = s.split(db).join(NOM).replace(/^-{14}\n[\s\S]*?\n-{14}\n/gm, "◆\n");     // le client répète chaque ordre entre deux lignes de tirets
    ok(s.split(/<resultset statement="[^"]*"\s+xmlns:xsi="[^"]*">\s*<row>\s*<field name="§">suite<\/field>\s*<\/row>\s*<\/resultset>/).slice(1, -1).map(bout => {
      const erreur = bout.match(/^ERROR \d+ \(\w+\)(?: at line \d+)?: (?:.*(?:\n(?!ERROR|<|mysql:|◆).+)*)/m), avant = erreur ? bout.slice(0, erreur.index) : bout;
      const dits = [...avant.replace(/(rows? in set|Empty set).*\s*\nQuery OK.*/g, "").matchAll(/^Query OK, .*(?:\n(?:Rows matched|Records): .*)?/gm)].map(m => ({ message: m[0] }));
      return { erreur: erreur ? erreur[0].replace(/ at line \d+: /, ": ").trimEnd() : "", resultats: [...avant.matchAll(/<resultset statement="[^"]*"\s+xmlns:xsi="[^"]*">([\s\S]*?)<\/resultset>/g)].map(m => {
        const l = [...m[1].matchAll(/<row>([\s\S]*?)<\/row>/g)].map(r => [...r[1].matchAll(/<field name="([^"]*)"(?: xsi:nil="true" \/>|>([\s\S]*?)<\/field>)/g)].map(f => [clair(f[1]), f[2] === undefined ? null : clair(f[2])]));
        return { colonnes: l.length ? l[0].map(f => f[0]) : [], lignes: l.map(x => x.map(f => f[1])) };
      }).concat(dits) };
    }));
  }));
}
function ici({ base = "", ordre, ensuite, voir }) { const b = new MySQL.Base({ nom: NOM }); b.jouer(base); return [ordre, ...(ensuite || []), ...(voir ? [voir] : [])].map(t => b.jouer(t)); }
/* « SHOW DATABASES » montre aussi les bases des autres : on ne garde que celles du jeu. */
const dire = (r, siennes) => JSON.stringify([r.erreur || "", r.erreur ? [] : r.resultats.filter(x => x.message && x.message !== "Database changed").map(x => x.message.replace(/, \d+ warnings?|  Warnings: \d+/g, "")), ...r.resultats.filter(x => x.lignes).map(x => { const l = x.colonnes[0] === "Database" && siennes ? x.lignes.filter(y => siennes.includes(y[0])) : x.lignes; return [l.length ? x.colonnes : [], l.map(y => JSON.stringify(y)).sort()]; })]);

(async () => {
  const jobs = JSON.parse(fs.readFileSync(0, "utf8")).map((j, k) => [...j, k]), ecarts = [];
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let j; j = jobs.shift();) {
      const [ou, job, k] = j, A = ici(job), B = await vrai(job, k), bases = A.flatMap(r => r.resultats).filter(x => x.colonnes && x.colonnes[0] === "Database").flatMap(x => x.lignes.map(l => l[0]));
      if (A[0].erreur) { A.length = 1; B.length = 1; }              // l'ordre est refusé : la suite ne se joue pas
      if (A[0].erreur && !A[0].erreur.startsWith("ERROR")) continue;       // « ce petit MySQL ne connaît pas… » : il l'a dit, il n'invente rien
      const i = A.findIndex((r, n) => !B[n] || dire(r) !== dire(B[n], bases)); if (i >= 0) ecarts.push([ou, job.ordre + "\n     ici : " + dire(A[i]) + "\n     le vrai : " + (B[i] ? dire(B[i], bases) : "rien")]);
    }
  }));
  process.stdout.write(JSON.stringify(ecarts));
})();
