/* Compile puis lance les programmes C (banc-c.js c) ou C++ (banc-c.js cpp) des jeux, chacun dans un dossier vide. Reçoit, en JSON, [[texte, entrée, options], …]. Rend, en JSON,
   { ligne, erreur, aussi } quand gcc refuse (aussi : les autres lignes refusées), sinon { sortie, arret } : arret est ce qui l'a fait
   tomber (en C++, l'exception que personne n'attrape et son message), « sans fin », ou rien. options : { averti: true }, un avertissement compte alors comme un refus.
   Chaque programme est surveillé : une case de trop, une mémoire rendue deux fois ou jamais rendue, et il s'arrête en le disant.
   Plusieurs fichiers se séparent par une ligne « // --- tarif.h --- » ; tous les .c sont compilés, ou seulement ceux que nomme une ligne
   « gcc main.c tarif.c -o app ». Un programme sans « #include » reçoit ceux de tous les jours. */
"use strict";
const fs = require("fs"), os = require("os"), path = require("path"), { spawn, spawnSync } = require("child_process");

const ICI = process.cwd(), lang = process.argv[2];
const SEVERE = ["-Wall", "-Wextra", "-fsanitize=address,undefined", "-fno-sanitize-recover=all"];
const [gcc, reglages, bibliotheques] = {
  c: ["gcc", ["-std=c17", ...SEVERE], "stdio.h stdlib.h string.h math.h stdbool.h ctype.h"],
  cpp: ["g++", ["-std=c++17", "-D_GLIBCXX_ASSERTIONS", ...SEVERE], "iostream iomanip string vector map set memory algorithm numeric functional stdexcept fstream sstream type_traits cstring cstdio cstdlib"]
}[lang], env = Object.assign({}, process.env, { LC_ALL: "C", ASAN_OPTIONS: "color=never", UBSAN_OPTIONS: "color=never" });

/* Ce qu'un programme affiche avant de tomber doit se voir : sa sortie n'attend donc pas dans un tampon. */
fs.writeFileSync("depart.c", "#include <stdio.h>\n__attribute__((constructor)) static void depart(void) { setvbuf(stdout, NULL, _IONBF, 0); }\n");
if (spawnSync("gcc", ["-c", "depart.c", "-o", "depart.o"], { env }).error || spawnSync(gcc, ["--version"], { env }).error) process.exit(3);
/* Les bibliothèques de tous les jours, traduites une fois pour toutes. */
fs.writeFileSync("outils.h", bibliotheques.split(" ").map(b => "#include <" + b + ">\n").join(""));
spawnSync(gcc, [...reglages, "-x", lang === "c" ? "c-header" : "c++-header", "outils.h", "-o", "outils.h.gch"], { env });

const lancer = (commande, args, cwd, entree, delai) => new Promise(fin => {
  const p = spawn(commande, args, { cwd, env, stdio: "pipe" }), dit = ["", ""];
  let sansFin = false;
  const tuer = () => { sansFin = true; p.kill("SIGKILL"); }, garde = setTimeout(tuer, delai);
  [p.stdout, p.stderr].forEach((f, i) => { f.setEncoding("utf8"); f.on("data", x => { dit[i] += x; if (dit[i].length > 200000) tuer(); }); });
  p.stdin.on("error", () => { }); p.stdin.end(entree || "");
  p.on("close", (code, signal) => { clearTimeout(garde); fin({ code, signal, sortie: dit[0], bruit: dit[1], sansFin }); });
});
function decouper(texte) {                                         // [nom, contenu, ligne de départ]
  const fichiers = [];
  texte.split("\n").forEach((l, i) => { const m = l.match(/^\s*\/\/ --- (\S+) ---\s*$/); if (m || !i) fichiers.push([m ? m[1] : "programme." + lang, [], i]); fichiers[fichiers.length - 1][1].push(l); });
  return fichiers.filter(f => f[1].some(l => l.trim() && !/^\s*\/\/ --- /.test(l)));
}
async function juger([texte, entree, options], i) {
  const dossier = path.join(ICI, String(i)), ordre = texte.match(/^g(?:cc|\+\+) .*$/m), fichiers = decouper(texte.replace(/^g(?:cc|\+\+) .*$/m, ""));
  fs.mkdirSync(dossier);
  for (const [nom, lignes] of fichiers) fs.writeFileSync(path.join(dossier, nom), lignes.join("\n") + "\n");
  const c = await lancer(gcc, [...reglages, ...(texte.includes("#include") ? [] : ["-include", path.join(ICI, "outils.h")]), ...(ordre ? ordre[0].match(/\S+\.(?:cpp|[ch])\b/g) || [] : fichiers.map(f => f[0]).filter(n => /\.c(pp)?$/.test(n))), path.join(ICI, "depart.o"), "-o", "programme", "-lm"], dossier, "", 60000);
  const dites = [...c.bruit.matchAll(/^([^\s:]+):(\d+):\d+: (fatal error|error|warning): (.*)$/gm)].filter(m => m[3] !== "warning" || (options || {}).averti).map(([, nom, l, , quoi]) => { const f = fichiers.find(x => x[0] === nom); return [f ? f[2] + +l : 0, quoi]; });
  const la = [...new Set(dites.map(d => d[0]).filter(Boolean))];                       // zéro : la remarque vise une bibliothèque
  if (dites.length || c.code) return { ligne: la[0] || 0, erreur: dites.length ? dites[0][1] : c.bruit.trim().split("\n").slice(-2)[0], aussi: la.slice(1) };
  const r = await lancer("./programme", [], dossier, entree, 4000), mal = r.bruit.match(/ERROR: \w+Sanitizer: (?:attempting )?(detected memory leaks|[\w-]+)|runtime error: (.*)|instance of '(.*'(?:\s+what\(\): .*)?)|(Assertion .* failed)/);
  return { sortie: r.sortie, arret: r.sansFin ? "sans fin" : mal ? mal[1] || mal[2] || mal[3] || mal[4] : r.signal || "" };
}

(async () => {
  const travaux = JSON.parse(fs.readFileSync(0, "utf8")), rendus = [];
  let k = 0;
  const ouvrier = async () => { while (k < travaux.length) { const i = k++; rendus[i] = await juger(travaux[i], i); } };
  await Promise.all(Array.from({ length: os.cpus().length + 1 }, ouvrier));
  process.stdout.write(JSON.stringify(rendus));
})();
