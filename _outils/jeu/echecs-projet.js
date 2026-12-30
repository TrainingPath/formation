// Provisoire : on casse une chose à la fois dans une copie du dépôt, et l'on attend le bon message.
const fs = require("fs"), path = require("path"), os = require("os"), { spawnSync } = require("child_process");
const R = path.join(__dirname, "../.."), C = path.join(os.tmpdir(), "echecs-p"), EL = n => "cours-projet-java/jeu" + n + ".js", BANC = "_outils/jeu/BancSpring.java";
for (const d of ["_outils", "cours-projet-java"]) fs.cpSync(path.join(R, d), path.join(C, d), { recursive: true });
for (const f of fs.readdirSync(R)) if (/\.(js|css|md|html)$/.test(f)) fs.copyFileSync(path.join(R, f), path.join(C, f));
let bons = 0, mauvais = 0;
function casser(nom, fichier, de, vers, episode, attendu) {
  const p = path.join(C, fichier), avant = fs.readFileSync(p, "utf8");
  if (!avant.includes(de)) { console.log("✗ motif absent : " + nom); mauvais++; return; }
  fs.writeFileSync(p, avant.replace(de, () => vers));
  const r = spawnSync("node", ["_verify_jeu.js", EL(episode)], { cwd: C, encoding: "utf8" }), dit = r.stdout + r.stderr, l = dit.split("\n").find(x => x.includes(attendu));
  fs.writeFileSync(p, avant); r.status !== 0 && l ? bons++ : mauvais++;
  console.log((r.status !== 0 && l ? "✓ " : "✗ ") + nom + "\n      → " + (l || dit.slice(-500)).trim().slice(0, 260));
}
casser("Flyway ne trouve plus les plans", BANC, '? "db/migration/" + nom : nom', '? nom : nom', "03", "n'a pas l'effet annoncé");
casser("la maison n'a plus la bonne adresse", BANC, "Matcher.quoteReplacement(CAVE + base + OPTIONS)", '"$0"', "02", "n'a pas l'effet annoncé");
casser("les ordres ne se comptent plus", BANC, "public String inspect(String sql) { PARTIS.add(sql); return sql; }", "public String inspect(String sql) { return sql; }", "19", "n'a pas l'effet annoncé");
casser("n'importe quelle commande mvn remplit le bocal", BANC, "mvn() { command mvn -B -q", "mvn() { mkdir -p target; touch target/volontiers-0.0.1.jar; true", "20", "marche aussi");
casser("le badge de Tison suffit", EL("21"), "reponses: [\"@PreAuthorize(\\\"hasRole('ADMINISTRATEUR')\\\")\"]", "reponses: [\"@PreAuthorize(\\\"hasAnyRole('VENDEUR','ADMINISTRATEUR')\\\")\"]", "21", "n'a pas l'effet annoncé");
casser("elles rentrent à la cave", EL("17"), 'reponses: ["assertEquals(\\"Escarpine\\", pied);"]', 'reponses: ["assertEquals(\\"chez nous\\", pied);"]', "17", "n'a pas l'effet annoncé");
casser("un lien de Thymeleaf pris pour un trou", "jeu.js", '(?![\\w"@{])', '(?![\\w"@])', "14", "étape 4");
casser("une adresse prise pour une note", "jeu.js", "|\\w:\\/\\/)|\\/\\/.*|\\/\\*[\\s\\S]*?\\*\\//g;  ", ")|\\/\\/.*|\\/\\*[\\s\\S]*?\\*\\//g;  ", "02", "accepte");
console.log(bons + " vus en échec, " + mauvais + " à revoir");
