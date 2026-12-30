// Provisoire : on casse une chose à la fois dans une copie du dépôt, et l'on attend le bon message.
const fs = require("fs"), path = require("path"), os = require("os"), { spawnSync } = require("child_process");
const COURS = "cours-projet-php-pro", R = path.join(__dirname, "../.."), C = path.join(os.tmpdir(), "echecs-p"), EL = n => COURS + "/jeu" + n + ".js";
for (const d of ["_outils", COURS]) fs.cpSync(path.join(R, d), path.join(C, d), { recursive: true });
for (const f of fs.readdirSync(R)) if (/\.(js|css|md|html)$/.test(f)) fs.copyFileSync(path.join(R, f), path.join(C, f));
let bons = 0, mauvais = 0;
function casser(nom, fichier, de, vers, episode, attendu = "n'a pas l'effet annoncé") {
  const p = path.join(C, fichier), avant = fs.readFileSync(p, "utf8");
  if (!avant.includes(de)) { console.log("✗ motif absent : " + nom); mauvais++; return; }
  fs.writeFileSync(p, avant.replace(de, () => vers));
  const r = spawnSync("node", ["_verify_jeu.js", EL(episode)], { cwd: C, encoding: "utf8" }), dit = r.stdout + r.stderr, l = dit.split("\n").find(x => x.includes(attendu));
  fs.writeFileSync(p, avant); r.status !== 0 && l ? bons++ : mauvais++;
  console.log((r.status !== 0 && l ? "✓ " : "✗ ") + nom + "\n      → " + (l || dit.slice(-500)).trim().slice(0, 420));
}
casser("un plan que l'on peut gribouiller", EL("02"), 'reponses: ["ro"]', 'reponses: ["z"]', "02");
casser("un mauvais nom pour MySQL : c'est donc bien lui qui répond", "_outils/jeu/banc-laravel.php", "DB_USERNAME=root", "DB_USERNAME=personne", "11");
casser("goûter sur SQLite", EL("07"), 'reponses: ["DB_CONNECTION: mysql"]', 'reponses: ["DB_CONNECTION: \\"sqlite\\""]', "07");
casser("le goûteur dans la boîte", EL("17"), 'reponses: ["--no-dev"]', 'reponses: ["--no-progress"]', "17");
casser("on ne change jamais de nom", EL("17"), 'reponses: ["root www-data"]', 'reponses: ["root root"]', "17", "jeu17.js, étape 3");
casser("copier sans donner", EL("17"), 'reponses: ["COPY --from=build --chown=www-data:www-data /app .",', 'reponses: ["COPY --from=build --chown=root:root /app .",', "17");
casser("la question d'Artisan, sans personne pour répondre", EL("19"), 'reponses: ["docker compose exec -T app php artisan migrate --force"]', 'reponses: ["docker compose exec -T app php artisan migrate --no-ansi"]', "19");
casser("une assiette vide", EL("03"), '{ t: "composer install --no-interaction --prefer-dist", oui: true }', '{ t: "composer install --dry-run", oui: true }', "03");
console.log(bons + " vus en échec, " + mauvais + " à revoir");
