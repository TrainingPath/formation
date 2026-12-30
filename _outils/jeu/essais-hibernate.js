/* Réglage de BancSpring.java : joue les programmes d'essais-hibernate.md, séparés par « === », et montre ce que répond le vrai Spring. */
const { spawnSync } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path");
process.argv.splice(2, 9, "aucun"); const verif = fs.readFileSync(path.join(__dirname, "../../_verify_jeu.js"), "utf8"), bloc = verif.slice(verif.indexOf("let briques;"), verif.indexOf("const BANCS = {"));
const briques = new Function("fs", "path", "os", "spawnSync", "process", bloc + "; return spring();")(fs, path, os, spawnSync, process), B = path.join(__dirname, "BancSpring.java");
const l = fs.readFileSync(path.join(__dirname, "essais-hibernate.md"), "utf8").replace(/\n$/, "").split(/^===\n/m), clair = t => Buffer.from((t || "").replace(/\?/g, ""), "base64").toString();
const t0 = Date.now(), r = spawnSync("java", [B, briques, B], { cwd: fs.mkdtempSync(path.join(os.tmpdir(), "essai-")), input: l.map(t => Buffer.from(t.replace(/\n$/, "")).toString("base64") + " ").join("\n"), encoding: "utf8", maxBuffer: 1 << 28 });
console.log(briques, fs.readdirSync(briques).map(f => f + " " + fs.readFileSync(path.join(briques, f), "utf8").split(":").length).join(", "));
if (r.status !== 0) console.log("ARRÊT", r.status, r.error, r.stderr.slice(-3000));
r.stdout.trim().split("\n").forEach((x, i) => { const [n, e, s, a] = x.split(" "); console.log("--- " + l[i].split("\n")[0] + "\n" + (+n ? "✗ ligne " + n + " : " + clair(e) : clair(s) + (clair(a) ? "⚠ " + clair(a) : ""))); });
console.log("temps", Date.now() - t0);
