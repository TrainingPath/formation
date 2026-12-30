/* Réglage de banc-bash.js : joue les ateliers d'essais-atelier.md, séparés par « === », et montre ce que répondent les vrais outils. */
const { spawnSync } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path");
const l = fs.readFileSync(path.join(__dirname, "essais-atelier.md"), "utf8").replace(/\n$/, "").split(/\n===\n/), t0 = Date.now();
const r = spawnSync("node", [path.join(__dirname, "banc-bash.js")], { cwd: fs.mkdtempSync(path.join(os.tmpdir(), "atelier-")), input: JSON.stringify(l.map(t => [t.slice(t.indexOf("\n") + 1), "", null])), encoding: "utf8", maxBuffer: 1 << 28 });
if (r.status !== 0) console.log("ARRÊT", r.status, r.error, r.stderr.slice(-3000)); else JSON.parse(r.stdout).forEach((x, i) => console.log("--- " + l[i].split("\n")[0] + "\n" + x.sortie + (x.arret ? "⚠ " + x.arret.slice(-1500) : "")));
console.log("temps", Date.now() - t0);
