// Provisoire : on casse une chose à la fois dans une copie du dépôt, et l'on attend le bon message.
const fs = require("fs"), path = require("path"), os = require("os"), { spawnSync } = require("child_process");
const R = path.join(__dirname, "../.."), C = path.join(os.tmpdir(), "echecs"), EL = n => "cours-spring/jeu" + n + ".js", BANC = "_outils/jeu/BancSpring.java";
fs.mkdirSync(path.join(C, "cours-spring"), { recursive: true }); fs.cpSync(path.join(R, "_outils"), path.join(C, "_outils"), { recursive: true }); fs.cpSync(path.join(R, "cours-spring"), path.join(C, "cours-spring"), { recursive: true });
for (const f of fs.readdirSync(R)) if (/\.(js|css|md|html)$/.test(f)) fs.copyFileSync(path.join(R, f), path.join(C, f));
let bons = 0, mauvais = 0;
function casser(nom, fichier, de, vers, episode, attendu) {
  const p = path.join(C, fichier), avant = fs.readFileSync(p, "utf8");
  if (!avant.includes(de)) { console.log("✗ motif absent : " + nom); mauvais++; return; }
  fs.writeFileSync(p, avant.replace(de, () => vers));
  const r = spawnSync("node", ["_verify_jeu.js", EL(episode)], { cwd: C, encoding: "utf8" }), dit = r.stdout + r.stderr, l = dit.split("\n").find(x => x.includes(attendu));
  fs.writeFileSync(p, avant); r.status !== 0 && l ? bons++ : mauvais++;
  console.log((r.status !== 0 && l ? "✓ " : "✗ ") + nom + "\n      → " + (l || dit.slice(-500)).trim().slice(0, 220));
}
casser("le code de la réponse n'est plus lu", BANC, "(r.statusCode() + \" \" + corps).strip()", "(\"200 \" + corps).strip()", "05", "n'a pas l'effet annoncé");
casser("la ligne de commande n'arrive plus", BANC, "lancer.invoke(null, (Object) args)", "lancer.invoke(null, (Object) new String[0])", "14", "n'a pas l'effet annoncé");
casser("la variable d'environnement n'arrive plus", BANC, "b.environment().putAll(env);", "", "14", "n'a pas l'effet annoncé");
casser("la solution laisse entrer tout le monde", EL("16"), 'reponses: [".requestMatchers(\\"/direction/**\\").hasRole(\\"DIRECTION\\")"]', 'reponses: [".requestMatchers(\\"/direction/**\\").permitAll( )"]', "16", "n'a pas l'effet annoncé");
casser("une mauvaise réponse marche aussi", EL("19"), '{ t: "@Transaction",', '{ t: "@Transactional(readOnly = false)",', "19", "marche aussi");
casser("la ligne corrigée est encore fautive", EL("10"), 'corrige: "long countByAnneeLessThan(int annee);"', 'corrige: "long countByAnneesLessThan(int a);"', "10", "une fois corrigée");
casser("la page montrée n'est pas la vraie", EL("18"), 'sortie: "<p>À <span>semer</span>', 'sortie: "<p>À <span>semé</span>', "18", "n'a pas l'effet annoncé");
casser("un test rouge annoncé vert", EL("15"), '{ t: "vert", non: "Vert, ce serait si l\'exception avait bien été levée." },\n        { t: "rouge", oui: true },', '{ t: "vert", oui: true },\n        { t: "rouge", non: "Non." },', "15", "");
console.log(bons + " vus en échec, " + mauvais + " à revoir");
