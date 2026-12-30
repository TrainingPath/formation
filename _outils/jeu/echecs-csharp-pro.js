// Provisoire : on casse une chose à la fois dans une copie du dépôt, et l'on attend le bon message.
const fs = require("fs"), path = require("path"), os = require("os"), { spawnSync } = require("child_process");
const COURS = "cours-projet-csharp-pro", R = path.join(__dirname, "../.."), C = path.join(os.tmpdir(), "echecs-p"), EL = n => COURS + "/jeu" + n + ".js", NET = "_outils/jeu/BancWeb.cs";
for (const d of ["_outils", COURS]) fs.cpSync(path.join(R, d), path.join(C, d), { recursive: true });
for (const f of fs.readdirSync(R)) if (/\.(js|css|md|html)$/.test(f)) fs.copyFileSync(path.join(R, f), path.join(C, f));
let bons = 0, mauvais = 0;
function casser(nom, fichier, de, vers, episode, attendu) {
  const p = path.join(C, fichier), avant = fs.readFileSync(p, "utf8");
  if (!avant.includes(de)) { console.log("✗ motif absent : " + nom); mauvais++; return; }
  fs.writeFileSync(p, avant.replace(de, () => vers));
  const r = spawnSync("node", ["_verify_jeu.js", EL(episode)], { cwd: C, encoding: "utf8" }), dit = r.stdout + r.stderr, l = dit.split("\n").find(x => x.includes(attendu));
  fs.writeFileSync(p, avant); r.status !== 0 && l ? bons++ : mauvais++;
  console.log((r.status !== 0 && l ? "✓ " : "✗ ") + nom + "\n      → " + (l || dit.slice(-500)).trim().slice(0, 420));
}
casser("un mauvais nom pour MySQL : c'est donc bien lui qui répond", NET, "User=root;Password=", "User=personne;Password=", "11", "n'a pas l'effet annoncé");
casser("un verrou partagé au lieu du bon", EL("11"), 'reponses: ["FOR UPDATE", "for update"]', 'reponses: ["FOR SHARE"]', "11", "n'a pas l'effet annoncé");
casser("la caisse trop légère", EL("17"), '{ t: "aspnet", oui: true }', '{ t: "aspnet", non: "Non." }, { t: "runtime-deps", oui: true }', "17", "n'a pas l'effet annoncé");
casser("la porte du voisin s'ouvre", EL("10"), 'var loc = await _db.Locations.FirstOrDefaultAsync(l => l.Id == id && l.ClientId == uid); return loc is null', 'var loc = await _db.Locations.FirstOrDefaultAsync(l => l.Id == id); return loc is null', "10", "n'a pas l'effet annoncé");
casser("on redémarre sur la vieille image", EL("19"), 'reponses: ["docker compose pull && docker compose up -d", "docker compose pull && docker compose up --detach"]', 'reponses: ["docker compose up -d --quiet-pull"]', "19", "n'a pas l'effet annoncé");
casser("essayer avant d'avoir construit", EL("03"), 'morceaux: ["dotnet restore", "dotnet build --no-restore -c Release", "dotnet test --no-build -c Release"]', 'morceaux: ["dotnet restore", "dotnet test --no-build -c Release", "dotnet build --no-restore -c Release"]', "03", "n'a pas l'effet annoncé");
casser("une rubrique que GitHub ne connaît pas", EL("07"), 'reponses: ["services:"]', 'reponses: ["voisins:"]', "07", "n'a pas l'effet annoncé");
casser("un essai qui exige, là où l'on attend celui qui n'exige rien", EL("12"), '{ t: "svc.PrixLocation(bise, 10);", oui: true }', '{ t: "svc.PrixLocation(bise, 10);", non: "Non." }, { t: "svc.PrixLocation(bise, 10).Should().BeGreaterThan(6m);", oui: true }', "12", "n'a pas l'effet annoncé");
casser("deux fuites au lieu d'une", EL("14"), 'reponses: ["1"]', 'reponses: ["2"]', "14", "jeu14.js, étape 3");
console.log(bons + " vus en échec, " + mauvais + " à revoir");
