// Provisoire : on casse une chose à la fois dans une copie du dépôt, et l'on attend le bon message.
const fs = require("fs"), path = require("path"), os = require("os"), { spawnSync } = require("child_process");
const COURS = "cours-projet-java-pro", R = path.join(__dirname, "../.."), C = path.join(os.tmpdir(), "echecs-p"), EL = n => COURS + "/jeu" + n + ".js", SPRING = "_outils/jeu/BancSpring.java", BASH = "_outils/jeu/banc-bash.js";
for (const d of ["_outils", COURS]) fs.cpSync(path.join(R, d), path.join(C, d), { recursive: true });
for (const f of fs.readdirSync(R)) if (/\.(js|css|md|html)$/.test(f)) fs.copyFileSync(path.join(R, f), path.join(C, f));
let bons = 0, mauvais = 0;
function casser(nom, fichier, de, vers, episode, attendu) {
  const p = path.join(C, fichier), avant = fs.readFileSync(p, "utf8");
  if (!avant.includes(de)) { console.log("✗ motif absent : " + nom); mauvais++; return; }
  fs.writeFileSync(p, avant.replace(de, () => vers));
  const r = spawnSync("node", ["_verify_jeu.js", EL(episode)], { cwd: C, encoding: "utf8" }), dit = r.stdout + r.stderr, l = dit.split("\n").find(x => x.includes(attendu));
  fs.writeFileSync(p, avant); r.status !== 0 && l ? bons++ : mauvais++;
  console.log((r.status !== 0 && l ? "✓ " : "✗ ") + nom + "\n      → " + (l || dit.slice(-500)).trim().slice(0, 300));
}
casser("l'atelier n'ouvre plus ses fichiers", BASH, "|Dockerfile))(?: -->)?$/", "|Dockerfile2))(?: -->)?$/", "17", "n'a pas l'effet annoncé");
casser("le banc oublie d'attendre la base", EL("02"), '{ t: "service_healthy", oui: true }', '{ t: "service_healthy", non: "Non." }, { t: "service_healthy ", oui: true }', "02", "marche aussi");
casser("l'emballage n'attend plus la sécurité", EL("18"), 'reponses: ["needs: [tests, qualite, securite]"', 'reponses: ["needs: [tests, qualite]"', "18", "n'a pas l'effet annoncé");
casser("un vendeur promeut un vendeur", EL("16"), "@RestController public class Gestion { @PreAuthorize(\\\"hasRole('ADMIN')\\\") @PostMapping", "@RestController public class Gestion { @PreAuthorize(\\\"hasRole('VENDEUR')\\\") @PostMapping", "16", "Status expected:<403> but was:<200>");
casser("un test qui ne peut pas commencer n'est pas rouge", EL("16"), "// pom : web, security, test, security-test\", \"// SecuriteConfig.java\", \"@Configuration @EnableMethodSecurity public class SecuriteConfig {", "// pom : web, security, test, security-test\", \"// SecuriteConfig.java\", \"@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean Long perdu(java.util.concurrent.Future<String> rien) { return 1L; }", "16", "Failed to load ApplicationContext");
casser("la sauvegarde reste chiffrée", EL("20"), '{ t: "gpg --decrypt registres.sql.gpg | mysql relais", oui: true }', '{ t: "cat registres.sql.gpg | mysql relais", oui: true }', "20", "n'a pas l'effet annoncé");
casser("en YAML, l'espace ne compte plus", "jeu.js", '.replace(/:(?= |⏎|$)/g, "∷")', '.replace(/:/g, "∷")', "18", "accepte sans l'espace qui suit");
casser("dans un Dockerfile, des apostrophes passent pour des guillemets", "jeu.js", 'dockerfile: s => droit(s)', 'dockerfile: s => droit(s).replace(/\'/g, \'"\')', "17", "accepte avec des apostrophes");
console.log(bons + " vus en échec, " + mauvais + " à revoir");
