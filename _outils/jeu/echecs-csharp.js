// Provisoire : on casse une chose à la fois dans une copie du dépôt, et l'on attend le bon message.
const fs = require("fs"), path = require("path"), os = require("os"), { spawnSync } = require("child_process");
const COURS = "cours-projet-csharp", R = path.join(__dirname, "../.."), C = path.join(os.tmpdir(), "echecs-cs"), EL = n => COURS + "/jeu" + n + ".js", BANC = "_outils/jeu/BancWeb.cs";
for (const d of ["_outils", COURS]) fs.cpSync(path.join(R, d), path.join(C, d), { recursive: true });
for (const f of fs.readdirSync(R)) if (/\.(js|css|md|html)$/.test(f)) fs.copyFileSync(path.join(R, f), path.join(C, f));
let bons = 0, mauvais = 0;
function casser(nom, fichier, de, vers, episode, attendu, env = {}) {
  const p = path.join(C, fichier), avant = fs.readFileSync(p, "utf8");
  if (!avant.includes(de)) { console.log("✗ motif absent : " + nom); mauvais++; return; }
  fs.writeFileSync(p, avant.replace(de, () => vers));
  const r = spawnSync("node", ["_verify_jeu.js", EL(episode)], { cwd: C, encoding: "utf8", env: Object.assign({}, process.env, env) }), dit = r.stdout + r.stderr, l = dit.split("\n").find(x => x.includes(attendu));
  fs.writeFileSync(p, avant); r.status !== 0 && l ? bons++ : mauvais++;
  console.log((r.status !== 0 && l ? "✓ " : "✗ ") + nom + "\n      → " + (l || dit.slice(-500)).trim().slice(0, 300));
}
if (process.env.SQLSERVER_MDP) casser("SQL Server n'accepte pas le mot de passe", EL("12"), "tx", "tx", "12", "Login failed for user 'sa'", { SQLSERVER_MDP: "Mauvais-mot-2027" });
casser("ThrowsAsync accepte n'importe quelle exception", BANC, "catch (Exception e) when (e.GetType() == typeof(T)) { return (T)e; } catch (Exception e) { Rater", "catch (Exception e) when (e.GetType() == typeof(T)) { return (T)e; } catch (Exception e) { return null; Rater", "17", "marche aussi");
casser("le jeton perd le nom", BANC, '["unique_name"] = nom, ', "", "11", "n'a pas l'effet annoncé");
casser("la répétition se joue dans la vraie base", EL("18"), '{ t: "\"Server=localhost;Database=MaisonTest\"", oui: true }', '{ t: "\"Server=localhost;Database=Maison \"", oui: true }', "18", "n'a pas l'effet annoncé");
casser("Identity n'est plus là", BANC, '("IdentityUser|IdentityRole|UserManager|RoleManager|PasswordHasher"', '("Personne"', "09", "n'a pas l'effet annoncé");
casser("on ne publie plus dans le bon dossier", EL("20"), 'reponses: ["dotnet publish -c Release -o ./publish"', 'reponses: ["dotnet publish -c Release -o ./publie"', "20", "n'a pas l'effet annoncé");
casser("une faute dans le mot-clé du fil", EL("20"), '{ t: "http://0.0.0.0:8080", oui: true }', '{ t: "http://127.0.0.1:8080", oui: true }', "20", "n'a pas l'effet annoncé");
console.log(bons + " vus en échec, " + mauvais + " à revoir");
