// Provisoire : on casse une chose à la fois dans une copie du dépôt, et l'on attend le bon message.
const fs = require("fs"), path = require("path"), os = require("os"), { spawnSync } = require("child_process");
const R = path.join(__dirname, "../.."), C = path.join(os.tmpdir(), "echecs-h"), EL = n => "cours-hibernate/jeu" + n + ".js", BANC = "_outils/jeu/BancSpring.java";
for (const d of ["_outils", "cours-hibernate"]) fs.cpSync(path.join(R, d), path.join(C, d), { recursive: true });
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
casser("les fichiers partagés n'arrivent plus", "_verify_jeu.js", "jeu.projet ? { ...p,", "false ? { ...p,", "05", "n'a pas l'effet annoncé");
casser("l'étape ne garde plus son fichier à elle", "_verify_jeu.js", "garde = !siens.includes(l)", "garde = true", "04", "n'a pas l'effet annoncé");
casser("le banc ne compte plus les ordres", BANC, "public String inspect(String sql) { PARTIS.add(sql); return sql; }", "public String inspect(String sql) { return sql; }", "18", "n'a pas l'effet annoncé");
casser("la table n'est plus remplie", BANC, '"; USE " + base + ";" + registre)', '"; USE " + base + ";")', "03", "n'a pas l'effet annoncé");
casser("un voyage de trop", EL("08"), 'reponses: ["em.getReference(Occupant.class, 10L)", "em.getReference(Occupant.class, 10)"]', 'reponses: ["em.find(Occupant.class, 10)"]', "08", "n'a pas l'effet annoncé");
casser("la mauvaise séance", EL("21"), 'reponses: ["plume.persist(o);"]', 'reponses: ["plume.contains(o);"]', "21", "n'a pas l'effet annoncé");
casser("une mauvaise réponse marche aussi", EL("12"), '{ t: "o.getApparitions();",', '{ t: "o.getApparitions().isEmpty();",', "12", "marche aussi");
casser("la ligne corrigée est encore fautive", EL("04"), 'corrige: "@Column(name = \\"prenom\\")"', 'corrige: "@Column(name = \\"prenon\\")"', "04", "une fois corrigée");
console.log(bons + " vus en échec, " + mauvais + " à revoir");
