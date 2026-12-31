/* Joue les commandes de terminal des jeux, chacune dans un dossier vide et une maison vide, avec le vrai bash et le vrai Git. Reçoit, en JSON,
   [[texte, entrée, options], …]. Rend, en JSON, { sortie, arret } : arret est la plainte de la commande qui a tout arrêté, « sans fin », ou rien.
   La première commande qui échoue arrête tout. La date et l'auteur sont fixés : les commits portent donc toujours les mêmes numéros.
   options : { tout: true } mêle à la sortie ce que les commandes disent sur l'autre canal (« Switched to branch… ») ; { seul: true } attend que les autres programmes aient fini
   (le cache de Docker : deux constructions qui commencent ensemble, par les mêmes lignes, se le font manquer).
   Pour préparer un dépôt sans le montrer, preuve.dans dispose de trois mots : « carnet » (un dépôt neuf, signé Rature),
   « page dragon.txt "ailes : 2" "queue : 1" » (écrit un fichier, une ligne par texte) et « photo "message" » (tout ajouter, puis commit).
   « dotnet ef » est le vrai outil de migrations ; « dotnet new », le vrai aussi, sans chercher de paquets sur Internet.
   « python manage.py runserver » et « php artisan serve » ouvrent pour de vrai, sur un port libre, écrivent le titre de la page d'accueil, et referment.
   « composer create-project laravel/laravel x » copie un vrai projet Laravel, déjà téléchargé ; « composer install » est le vrai, et va chercher ses paquets sur Internet ; composer ne sait rien faire d'autre ici.
   « php artisan test --coverage » attend son tour : Laravel pose sa mesure dans le dossier vendor, que tous les projets d'essai se partagent.
   Un atelier : « # compose.yaml », « # Dockerfile », « # src/App.java »… ouvrent un fichier, et « # terminal » donne les commandes. Le vrai Docker, le vrai Maven et le vrai act (qui joue sur cette
   machine les workflows de GitHub Actions) y ont trois minutes ; à la fin, les conteneurs s'en vont. */
"use strict";
const fs = require("fs"), os = require("os"), path = require("path"), { spawnSync } = require("child_process"), { lancer, servir } = require("./banc-commun.js");

const ICI = process.cwd(), DATE = "2026-03-02T09:00:00+01:00";
if (spawnSync("git", ["--version"]).error || spawnSync("bash", ["--version"]).error) process.exit(3);
const OUVRIR = `import re, socket, subprocess, sys, time, urllib.error, urllib.request
s = socket.socket(); s.bind(("127.0.0.1", 0)); port = str(s.getsockname()[1]); s.close()
serveur = subprocess.Popen([sys.executable, "manage.py", "runserver", "--noreload", "127.0.0.1:" + port] if len(sys.argv) == 1 else ["php", "artisan", "serve", *[a for a in sys.argv[1:] if not re.fullmatch("--port=[0-9]+", a)], "--port=" + port], stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, text=True)
page, sans = "", urllib.request.build_opener(urllib.request.ProxyHandler({}))
while serveur.poll() is None and not page:
    time.sleep(.05)
    try: page = sans.open("http://127.0.0.1:" + port + "/", timeout=3).read().decode()
    except urllib.error.HTTPError as e: page = "<title>" + str(e.code) + "</title>"
    except OSError: pass
serveur.terminate()
if not page: sys.exit(serveur.stderr.read().strip().split("\\n")[-1])
print(" ".join(re.search("<title>(.*?)</title>", page, re.S)[1].split()))
`;
const MOTS = `python() { if [ "$1 $2" = "manage.py runserver" ] && [ -f manage.py ]; then python3 -c '${OUVRIR}'; else python3 "$@"; fi; }
php() { if [ "$1 $2" = "artisan serve" ] && [ -f artisan ]; then shift 2; python3 -c '${OUVRIR}' --host=127.0.0.1 "$@"; elif [[ " $* " = *" --coverage "* ]]; then flock '${path.join(os.tmpdir(), "formation-couverture")}' php -d xdebug.mode=off "$@"; else command php -d xdebug.mode=off "$@"; fi; }
composer() { if [ "$1 $2" = "create-project laravel/laravel" ] && [ $# = 3 ]; then command php -d xdebug.mode=off '${path.join(__dirname, "banc-laravel.php")}' '${process.env.LARAVEL}' "$3"; elif [ "$1" = install ]; then command composer "$@"; else echo "Command \"$1\" is not defined." >&2; return 1; fi; }
dotnet() { if [ "$1" = ef ]; then shift; command dotnet "\${BANC_WEB[@]}" ef "$@"; elif [ "$1" = new ]; then command dotnet "$@" --no-restore; else command dotnet "$@"; fi; }
carnet() { git config --global user.name "Rature"; git config --global user.email "rature@moulin.example"; git init -q; }
page() { local f="$1"; shift; mkdir -p "$(dirname "$f")"; printf '%s\\n' "$@" > "$f"; }
photo() { git add -A; git commit -qm "$1"; }
` + (process.env.BANC_WEB ? "BANC_WEB=(" + JSON.parse(process.env.BANC_WEB).slice(0, -1).map(x => "'" + x + "'").join(" ") + ")\n" : "");

const FICHIER = /^(?:#|\/\/|<!--) ((?:[\w.-]+\/)*(?:[\w-]*\.[\w.-]+|Dockerfile))(?: -->)?$/;
function atelier(texte, ici) {
  const lignes = texte.split("\n"), fin = lignes.indexOf("# terminal");
  if (fin < 0) return null;
  let f;
  lignes.slice(0, fin).forEach(l => { const m = l.match(FICHIER); if (m) { f = path.join(ici, m[1]); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, ""); } else fs.appendFileSync(f || path.join(ici, "sans-nom"), l + "\n"); });
  return lignes.slice(fin + 1).join("\n");
}

/* Un atelier joué seul ({ seul: true }) range ce qu'il a laissé chez Docker : conteneurs, volumes, réseaux, images. Le suivant retrouve la place comme elle était. */
const RANGER = [["ps -aq", "rm -f"], ["volume ls -q", "volume rm -f"], ["network ls -q", "network rm"], ["images --format {{.Repository}}:{{.Tag}}", "rmi -f"]], docker = ordre => (spawnSync("docker", ordre.split(" "), { encoding: "utf8" }).stdout || "").split("\n").filter(x => x && !x.includes("<none>"));

async function juger([texte, entree, options], i) {
  const dossier = path.join(ICI, String(i)), maison = path.join(dossier, "maison"), ici = path.join(dossier, "ici");
  fs.mkdirSync(maison, { recursive: true }); fs.mkdirSync(ici);
  if (fs.existsSync(path.join(os.homedir(), ".my.cnf"))) fs.copyFileSync(path.join(os.homedir(), ".my.cnf"), path.join(maison, ".my.cnf"));      // de quoi parler au MySQL de la machine
  fs.writeFileSync(path.join(maison, ".gitconfig"), "[init]\n\tdefaultBranch = master\n[advice]\n\tstatusHints = false\n\tdetachedHead = false\n[core]\n\tquotePath = false\n");
  const env = { PATH: process.env.PATH, HOME: maison, LC_ALL: "C.UTF-8", TZ: "Europe/Brussels", GIT_AUTHOR_DATE: DATE, GIT_COMMITTER_DATE: DATE, GIT_CONFIG_NOSYSTEM: "1", GIT_DEFAULT_HASH: "sha1", GIT_EDITOR: "true", GIT_PAGER: "cat", GIT_TERMINAL_PROMPT: "0", DOTNET_CLI_TELEMETRY_OPTOUT: "1", DOTNET_NOLOGO: "1" }, commandes = atelier(texte, ici);
  if (commandes !== null) {
    fs.mkdirSync(path.join(maison, ".config/act"), { recursive: true }); fs.writeFileSync(path.join(maison, ".config/act/actrc"), "-P ubuntu-latest=-self-hosted\n");
    Object.assign(env, { COMPOSE_PROJECT_NAME: "jeu" + process.pid + "-" + i, JAVA_HOME: process.env.JAVA_HOME || "", MAVEN_ARGS: "-B -Dmaven.repo.local=" + path.join(os.tmpdir(), "formation-maven") });
  }
  const avant = commandes !== null && (options || {}).seul ? RANGER.map(([voir]) => docker(voir)) : null;
  const r = await lancer("bash", ["-e", "-c", MOTS + ((options || {}).tout ? "exec 2>&1\n" : "") + (commandes === null ? texte : commandes)], ici, entree, commandes === null ? 20000 : 170000, env);
  if (commandes !== null && fs.existsSync(path.join(ici, "compose.yaml"))) await lancer("docker", ["compose", "down", "--volumes", "--timeout", "1"], ici, "", 60000, env);
  if (avant) RANGER.forEach(([voir, oter], k) => { const restes = docker(voir).filter(x => !avant[k].includes(x)); if (restes.length) docker(oter + " " + restes.join(" ")); });
  return { sortie: r.sortie.replace(/\t/g, "        "), arret: r.sansFin ? "sans fin" : r.code ? r.bruit.trim() || "code " + r.code : "" };
}
servir(juger);
