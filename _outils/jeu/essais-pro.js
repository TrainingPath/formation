/* essais.js <fichier.md> : joue des programmes séparés par « === » avec le banc de .NET du dépôt, et montre ce qu'ils répondent. */
const { spawnSync } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path"), R = require("path").join(__dirname, "../../");
const verif = fs.readFileSync(R + "_verify_jeu.js", "utf8"), bloc = verif.slice(verif.indexOf("let web;"), verif.indexOf("let briques;")), OUTILS = path.join(R, "_outils/jeu");
const web = new Function("fs", "path", "os", "spawnSync", "process", "require", "OUTILS", "__dirname", bloc + "; return bancWeb();")(fs, path, os, spawnSync, process, m => require(m.startsWith("./") ? R + m : m), OUTILS, R);
const l = fs.readFileSync(process.argv[2], "utf8").replace(/\n$/, "").split(/^===\n/m), t0 = Date.now();
const r = spawnSync(web[0], web[1], { cwd: fs.mkdtempSync(path.join(os.tmpdir(), "essai-")), input: JSON.stringify(l.map(t => [t.slice(t.indexOf("\n") + 1).replace(/\n$/, ""), "", null])), encoding: "utf8", maxBuffer: 1 << 28 });
if (r.status !== 0) console.log("ARRÊT", r.status, r.error, r.stderr.slice(-3000)); else JSON.parse(r.stdout).forEach((x, i) => console.log("--- " + l[i].split("\n")[0] + "\n" + x.sortie + (x.arret ? "⚠ " + x.arret.slice(0, 700) + "\n" : "") + (x.rouge ? "rouge car " + x.rouge.slice(0, 400) + "\n" : "")));
console.log("temps", Date.now() - t0);
