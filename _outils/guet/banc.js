/* guet.js répond-il comme un vrai Linux ? Les mêmes fichiers, posés sur un vrai disque avec leurs dates et leurs droits ; les mêmes commandes, dans un vrai Bash, avec le vrai python3, à la date de l'histoire.
   Il faut un Ubuntu 24.04 (Python 3.12), avec faketime et openssl, et être root : les serveurs inventés (serveurs.py) y écoutent pour de vrai sur les ports 80, 443 et 1025 (sur GitHub : un conteneur). */
"use strict";
const { spawn } = require("child_process"), fs = require("fs"), path = require("path"), os = require("os"), E = require("../enquete/banc.js"), { QUI } = E, PY = process.env.PYTHON || "/usr/bin/python3.12";
function monter(O, F, x) {
  const H = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "guet-"))), R = path.join(H, "guet"); fs.mkdirSync(R); fs.mkdirSync(path.join(H, "bin")); fs.symlinkSync(PY, path.join(H, "bin/python3"));
  for (const [c, f] of Object.entries(O.fichiersDe(F, x))) { const p = path.join(R, c), le = Date.parse((f.le || O.monde.pose).replace(" ", "T") + "Z") / 1000; fs.mkdirSync(path.dirname(p), { recursive: true }); if (f.vers) { fs.symlinkSync(f.vers, p); continue; } fs.writeFileSync(p, f.b ? Buffer.from(f.b, "base64") : f.t); fs.chmodSync(p, parseInt(f.mode || "644", 8)); fs.utimesSync(p, le, le); }
  const ne = Date.parse(O.monde.pose.replace(" ", "T") + "Z") / 1000; (function finir(d) { if (QUI.uid) fs.lchownSync(d, QUI.uid, QUI.gid); if (fs.lstatSync(d).isDirectory()) { fs.readdirSync(d).forEach(n => finir(path.join(d, n))); fs.utimesSync(d, ne, ne); } })(H); return { H, R };
}
/* Les serveurs inventés du cours, pour de vrai : rend de quoi les arrêter. */
exports.serveurs = async O => {
  const D = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "serveurs-"))), p = spawn(PY, [path.join(__dirname, "serveurs.py"), D], { stdio: ["pipe", "pipe", "inherit"] }), hosts = fs.readFileSync("/etc/hosts", "utf8"); fs.chmodSync(D, 0o755); p.stdin.end(JSON.stringify(O.monde.serveurs)); await new Promise((ok, non) => { p.stdout.once("data", ok); p.once("exit", () => non(new Error("les serveurs d'essai ne démarrent pas"))); });
  fs.writeFileSync("/etc/hosts", hosts + fs.readFileSync(path.join(D, "hosts"), "utf8")); fs.chmodSync(path.join(D, "racine.pem"), 0o644); exports.env.SSL_CERT_FILE = path.join(D, "racine.pem"); exports.ici = R => fs.writeFileSync(path.join(D, "ici"), R);
  return () => { fs.writeFileSync("/etc/hosts", hosts); p.kill("SIGKILL"); fs.rmSync(D, { recursive: true, force: true }); };
};
exports.ici = () => {};
const HORLOGE = globalThis.HORLOGE_VRAIE || Date.now.bind(Date);
exports.taper = (O, F, x, ordres) => { const quand = x.maintenant || O.monde.maintenant(x.lecon); return E.taper(O, F, x, ordres, { monte: (...a) => { const M = monter(...a); exports.ici(M.R); process.env.GUET_BIN = path.join(M.H, "bin"); exports.env.PATH = process.env.GUET_BIN + ":/usr/local/bin:/usr/bin:/bin"; return M; }, lancer: ["faketime", "-f", "@" + quand, "bash"], env: exports.env }).then(V => V.map(r => ({ ...r, sortie: r.sortie.replace(new RegExp(new Date(HORLOGE()).toISOString().slice(0, 10) + " \\d\\d:\\d\\d:\\d\\d", "g"), quand).replace(/^MORT$/gm, "vivant") }))); };      // un fichier créé à l'instant a la date du vrai jour, et le signe de vie de la leçon 27 y paraît vieux de plusieurs semaines
exports.env = { PYTHONUNBUFFERED: "1", PYTHONDONTWRITEBYTECODE: "1", NO_FAKE_STAT: "1" };
/* Ce qui change d'une machine à l'autre sans rien vouloir dire : la version, une durée, la seconde où l'on est, les lignes de la bibliothèque de Python, ce qui se passe sous ses prises réseau, la taille d'un dossier. */
exports.normal = (t, ordre) => E.normal(t.replace(/^ *File "\/usr\/lib\/python3\.12\/(?:socket|ssl)\.py".*\n(?: {4,}.*\n)*/gm, "").replace(/(File "\/usr\/lib\/python3\.12\/[^"]+", line )\d+/g, "$1…").replace(/07:10:\d\d/g, "07:10:…").replace(/Python 3\.12\.\d+/g, "Python 3.12").replace(/\b(Ran \d+ tests? in )[\d.]+s/g, "$1…s").replace(/_ssl\.c:\d+/g, "_ssl.c:…").replace(/\/tmp\/[\w./-]+/g, "/tmp/…").replace(/\/home\/toi\/bin\/python3/g, "/usr/bin/python3"), ordre);
