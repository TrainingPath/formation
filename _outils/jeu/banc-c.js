/* Compile puis lance les programmes C des jeux, chacun dans un dossier vide. Reçoit, en JSON, [[texte, entrée, options], …]. Rend, en JSON,
   { ligne, erreur, aussi } quand gcc refuse (aussi : les autres lignes refusées), sinon { sortie, arret } : arret est ce qui l'a fait
   tomber, « sans fin », ou rien. options : { averti: true }, un avertissement compte alors comme un refus.
   Chaque programme est surveillé : une case de trop, une mémoire rendue deux fois ou jamais rendue, et il s'arrête en le disant.
   Plusieurs fichiers se séparent par une ligne « // --- tarif.h --- » ; tous les .c sont compilés, ou seulement ceux que nomme une ligne
   « gcc main.c tarif.c -o app ». Un programme sans « #include » reçoit ceux de tous les jours. */
"use strict";
const fs = require("fs"), os = require("os"), path = require("path"), { spawn, spawnSync } = require("child_process");

const ICI = process.cwd(), SURVEILLE = ["-g", "-fsanitize=address,undefined", "-fno-sanitize-recover=all"];
const COMMANDES = { c: ["gcc", "-std=c17", "-Wall", "-Wextra", ...SURVEILLE] };
const OUTILS = ["stdio", "stdlib", "string", "math", "stdbool", "ctype"].flatMap(h => ["-include", h + ".h"]);
const [gcc, ...reglages] = COMMANDES[process.argv[2]], env = Object.assign({}, process.env, { LC_ALL: "C", ASAN_OPTIONS: "color=never", UBSAN_OPTIONS: "color=never" });

/* Ce qu'un programme affiche avant de tomber doit se voir : sa sortie n'attend donc pas dans un tampon. */
fs.writeFileSync("depart.c", "#include <stdio.h>\n__attribute__((constructor)) static void depart(void) { setvbuf(stdout, NULL, _IONBF, 0); }\n");
const la = spawnSync("gcc", ["-c", "depart.c", "-o", "depart.o"], { env });
if (la.error) process.exit(3);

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
  texte.split("\n").forEach((l, i) => { const m = l.match(/^\s*\/\/ --- (\S+) ---\s*$/); if (m || !i) fichiers.push([m ? m[1] : "programme.c", [], i]); fichiers[fichiers.length - 1][1].push(l); });
  return fichiers.filter(f => f[1].some(l => l.trim() && !/^\s*\/\/ --- /.test(l)));
}
async function juger([texte, entree, options], i) {
  const dossier = path.join(ICI, String(i)), ordre = texte.match(/^gcc .*$/m), fichiers = decouper(texte.replace(/^gcc .*$/m, ""));
  fs.mkdirSync(dossier);
  for (const [nom, lignes] of fichiers) fs.writeFileSync(path.join(dossier, nom), lignes.join("\n") + "\n");
  const c = await lancer(gcc, [...reglages, ...(texte.includes("#include") ? [] : OUTILS), ...(ordre ? ordre[0].match(/\S+\.[ch]\b/g) || [] : fichiers.map(f => f[0]).filter(n => /\.c(pp)?$/.test(n))), path.join(ICI, "depart.o"), "-o", "programme", "-lm"], dossier, "", 60000);
  const dites = [...c.bruit.matchAll(/^([^\s:]+):(\d+):\d+: (fatal error|error|warning): (.*)$/gm)].filter(m => m[3] !== "warning" || (options || {}).averti).map(([, nom, l, , quoi]) => { const f = fichiers.find(x => x[0] === nom); return [f ? f[2] + +l : 0, quoi]; });
  if (dites.length || c.code) return { ligne: dites.length ? dites[0][0] : 0, erreur: dites.length ? dites[0][1] : c.bruit.trim().split("\n").slice(-2)[0], aussi: [...new Set(dites.map(d => d[0]))].filter(l => l !== (dites[0] || [])[0]) };
  const r = await lancer("./programme", [], dossier, entree, 4000), mal = r.bruit.match(/ERROR: \w+Sanitizer: (?:attempting )?(detected memory leaks|[\w-]+)|runtime error: (.*)/);
  return { sortie: r.sortie, arret: r.sansFin ? "sans fin" : mal ? mal[1] || mal[2] : r.signal || "" };
}

(async () => {
  const travaux = JSON.parse(fs.readFileSync(0, "utf8")), rendus = [];
  let k = 0;
  const ouvrier = async () => { while (k < travaux.length) { const i = k++; rendus[i] = await juger(travaux[i], i); } };
  await Promise.all(Array.from({ length: os.cpus().length + 1 }, ouvrier));
  process.stdout.write(JSON.stringify(rendus));
})();
