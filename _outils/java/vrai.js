/* Le vrai JDK, sous la même forme que Java.lancer, le moteur de la page : { compile, messages, sortie, erreur, boucle }. De quoi comparer les deux.
     const { lancer, essayer, Java, fermer } = require("./_outils/java/vrai.js")();     essayer(fichiers, buts) : les buts d'un exercice, jugés par le vrai */
const { spawn } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path"), vm = require("vm");
const coudre = s => Buffer.from(s, "utf8").toString("base64"), lire = s => Buffer.from(s.replace("?", ""), "base64").toString("utf8");
module.exports = function () {
  const ici = fs.mkdtempSync(path.join(os.tmpdir(), "java-")), P = spawn("java", ["-Dfile.encoding=UTF-8", "-Dstdout.encoding=UTF-8", path.join(__dirname, "..", "jeu", "Banc.java")], { cwd: ici, stdio: ["pipe", "pipe", "inherit"] }), file = []; let reste = "", mort = null;
  const finir = e => { mort = e; file.splice(0).forEach(f => f.non(e)); fs.rmSync(ici, { recursive: true, force: true, maxRetries: 5 }); };
  P.on("error", finir); P.on("exit", c => finir(new Error("Java s'est arrêté (" + c + ")")));
  P.stdout.setEncoding("utf8"); P.stdout.on("data", t => { reste += t; for (let i; (i = reste.indexOf("\n")) >= 0; reste = reste.slice(i + 1)) file.shift().ok(reste.slice(0, i).trim()); });
  const demander = (texte, entree) => new Promise((ok, non) => { if (mort) return non(mort); file.push({ ok, non }); P.stdin.write(coudre(texte) + " " + coudre(entree) + "\n"); });
  async function lancer(F, principale = "", entree = "") {
    const noms = Object.keys(F).map(f => f.replace(/\.java$/, "")), chef = principale || "Rien__", texte = [chef, ...noms.filter(n => n !== chef)].map(n => "\u0001" + n + "\n" + (F[n + ".java"] ?? "class Rien__ { public static void main(String[] a) { } }")).join("");
    const [ligne, faute, sortie, arret] = (await demander(texte, entree)).split(" ");
    if (ligne !== "0") return { compile: false, sortie: "", erreur: "", messages: lire(faute).split("\u0001").map(m => { const [fichier, l, dit] = m.split("\u0002"); return { fichier, ligne: +l, dit, grave: true }; }) };
    const fin = lire(arret); return { compile: true, messages: [], sortie: lire(sortie).replace(/\r/g, ""), erreur: fin === "sans fin" ? "" : fin, ...(fin === "sans fin" ? { boucle: true } : {}) };
  }
  const Java = vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "..", "java.js"), "utf8") + ";Java", { document: { currentScript: { src: "" } }, console });
  return { lancer, essayer: (F, buts) => Java.essayer(F, buts, lancer), Java, fermer: () => { P.stdin.end(); } };
};
