/* Vérifie puis lance les programmes TypeScript des jeux. Reçoit, en JSON, [[texte, entrée, options], …]. Rend, en JSON,
   { ligne, erreur, aussi } quand le compilateur refuse (aussi : les autres lignes refusées), sinon { sortie, arret } : arret est ce
   qui l'a fait tomber, « sans fin », ou rien.
   Plusieurs fichiers se séparent par « // --- jeu.ts --- », comme dans les leçons ; le dernier est lancé.
   options : celles de tsconfig.json, par-dessus « strict ». Egal<A, B> est toujours là : « const juste: Egal<typeof x, string> = true; »
   ne passe que si le type deviné pour x est exactement string. Le compilateur est le paquet npm « typescript », version 5 ou 6 : la 7
   n'est plus écrite en JavaScript. Sans lui, le code de sortie est 3. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), util = require("util"), { execSync } = require("child_process");

const ts = [process.env.TYPESCRIPT, "typescript", () => path.join(execSync("npm root -g", { encoding: "utf8" }).trim(), "typescript")].reduce((vu, ou) => {
  try { const t = vu || (ou && require(typeof ou === "function" ? ou() : ou)); return t && t.createProgram ? t : null; } catch (x) { return null; }
}, null);
if (!ts) process.exit(3);

/* Les bibliothèques ne sont lues qu'une fois. Celle du navigateur est lourde : seulement pour qui s'en sert. */
const LIB = path.dirname(ts.getDefaultLibFilePath({})), LUES = new Map(), ES = ts.ScriptTarget.ES2022;
const lire = f => { if (!LUES.has(f)) LUES.set(f, ts.createSourceFile(f, fs.readFileSync(path.join(LIB, path.basename(f)), "utf8"), ES)); return LUES.get(f); };
const NAVIGATEUR = /\b(document|window|fetch|Response|FormData|AbortController|DOMException|(HTML|Mouse|Keyboard)\w+|Event)\b/;
const TOUJOURS = {
  "/egal.d.ts": "type Egal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;",
  "/console.d.ts": "declare var console: { log(...x: unknown[]): void; error(...x: unknown[]): void };\ndeclare function setTimeout(f: () => void, ms?: number): number;"
};
for (const f in TOUJOURS) LUES.set(f, ts.createSourceFile(f, TOUJOURS[f], ES));

function decouper(texte) {                                         // [nom, contenu, ligne de départ]
  const lignes = texte.split("\n"), fichiers = [];
  lignes.forEach((l, i) => { const m = l.match(/^\s*\/\/ --- (\S+\.tsx?) ---/); if (m || !i) fichiers.push([m ? m[1] : "programme.ts", [], i]); fichiers[fichiers.length - 1][1].push(l); });
  return fichiers.filter(f => f[1].some(l => l.trim())).map(([nom, l, i]) => ["/" + nom, l.join("\n"), i]);
}
function verifier(fichiers, options) {
  const dom = fichiers.some(f => NAVIGATEUR.test(f[1])), textes = new Map(fichiers), racines = [...textes.keys(), "/egal.d.ts", ...(dom ? [] : ["/console.d.ts"])];
  const lu = ts.convertCompilerOptionsFromJson(Object.assign({ strict: true, target: "es2022", module: "esnext", moduleResolution: "bundler", moduleDetection: "force", lib: dom ? ["es2022", "dom", "dom.iterable"] : ["es2022"], types: [], noEmit: true, skipLibCheck: true }, options), "/");
  const hote = {
    getSourceFile: (f, version) => textes.has(f) ? ts.createSourceFile(f, textes.get(f), version, true) : lire(f), getDefaultLibFileName: () => "lib.d.ts", getDefaultLibLocation: () => "/lib", writeFile() { }, getCurrentDirectory: () => "/", getCanonicalFileName: f => f,
    useCaseSensitiveFileNames: () => true, getNewLine: () => "\n", fileExists: f => textes.has(f) || f.startsWith("/lib/") && fs.existsSync(path.join(LIB, path.basename(f))), readFile: f => textes.get(f)
  };
  const erreurs = ts.getPreEmitDiagnostics(ts.createProgram(racines, lu.options, hote)).filter(d => d.category === ts.DiagnosticCategory.Error);
  const situees = erreurs.map(d => { const f = d.file && fichiers.find(x => x[0] === d.file.fileName); return [f ? f[2] + d.file.getLineAndCharacterOfPosition(d.start).line + 1 : 0, ts.flattenDiagnosticMessageText(d.messageText, " ")]; });
  situees.sort((a, b) => a[0] - b[0]);
  return situees.length ? { ligne: situees[0][0], erreur: situees[0][1], aussi: [...new Set(situees.map(x => x[0]))].slice(1) } : null;
}
async function lancer(fichiers) {
  const dit = [], attentes = [], modules = {}, fini = { arret: "" };
  const parler = (...x) => { dit.push(x.map(v => typeof v === "string" ? v : util.inspect(v)).join(" ")); if (dit.length > 2000) throw new Error("sans fin"); };
  let heure = 0;
  const monde = vm.createContext({
    console: { log: parler, error: parler }, clearTimeout: n => { delete attentes[n - 1]; }, setTimeout: (f, ms = 0) => attentes.push([heure + ms, f])
  });
  const js = nom => ts.transpileModule(fichiers.find(f => f[0] === nom)[1], { compilerOptions: { target: ES, module: ts.ModuleKind.CommonJS, experimentalDecorators: true } }).outputText;
  const charger = nom => {
    const n = ["", ".ts", "/index.ts"].map(x => nom + x).find(x => fichiers.some(f => f[0] === x));
    if (!n) throw new Error("Cannot find module '" + nom + "'");
    if (!modules[n]) jouer(n, modules[n] = { exports: {} }, "function");
    return modules[n].exports;
  };
  const jouer = (nom, m, sorte) => {                               // l'appel aussi est dans la machine : c'est là qu'une boucle sans fin s'arrête
    Object.assign(monde, { __m: m, __r: f => charger(path.posix.join(path.posix.dirname(nom), f)) });
    return vm.runInContext("(" + sorte + " (module, exports, require) {" + js(nom) + "\n})(__m, __m.exports, __r)", monde, { timeout: 1000 });
  };
  const tomber = x => { fini.arret = fini.arret || (/Script execution timed out|^sans fin$/.test(x && x.message) ? "sans fin" : x && x.name ? x.name + ": " + x.message : String(x)); };
  process.removeAllListeners("unhandledRejection"); process.on("unhandledRejection", tomber);
  try {
    jouer(fichiers[fichiers.length - 1][0], { exports: {} }, "async function").catch(tomber);
    for (let i = 0; i < 400; i++) {                                // les promesses d'abord, puis les minuteries dans l'ordre, sans attendre vraiment
      await new Promise(r => setImmediate(r));
      const k = attentes.reduce((min, a, j) => a && (min < 0 || a[0] < attentes[min][0]) ? j : min, -1);
      if (k < 0) break;
      const [quand, f] = attentes[k]; delete attentes[k]; heure = quand; f();
    }
  } catch (x) { tomber(x); }
  return { sortie: dit.join("\n"), arret: fini.arret };
}

(async () => {
  const rendus = [];
  for (const [texte, , options] of JSON.parse(fs.readFileSync(0, "utf8"))) {
    const fichiers = decouper(texte);
    rendus.push(verifier(fichiers, options || {}) || await lancer(fichiers));
  }
  process.stdout.write(JSON.stringify(rendus));
})();
