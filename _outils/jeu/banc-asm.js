/* Assemble, lie puis lance les programmes en assembleur des jeux, chacun dans un dossier vide : banc-asm.js asm (NASM), att (la syntaxe
   AT&T, par l'outil GNU) ou arm64 (assemblé pour ARM, lancé par qemu). Reçoit, en JSON, [[texte, entrée, options], …]. Rend, en JSON,
   { ligne, erreur, aussi } quand l'assembleur ou le lieur refuse, sinon { sortie, arret } : arret est ce qu'écrirait le terminal
   (« Segmentation fault »…), « sans fin », ou rien. Un code de sortie autre que zéro s'écrit à la ligne, comme le ferait « echo $? » ;
   options : { code: true } l'écrit même s'il vaut zéro. Un « main » se lie avec gcc et la libc, un « _start » avec ld.
   options : { prog: [lignes] }, ce sont des commandes de terminal, jouées à côté d'un prog.asm fait de ces lignes.
   banc-asm.js c-asm reçoit du C et rend l'assembleur que gcc en fait, sans ses lignes de service ; options : { niveau: "-O2" }. */
"use strict";
const fs = require("fs"), path = require("path"), { spawnSync } = require("child_process"), { lancer, servir } = require("./banc-commun.js");

const ICI = process.cwd(), lang = process.argv[2], env = Object.assign({}, process.env, { LC_ALL: "C" });
const [assembleur, options, lieur, lance] = {
  asm: ["nasm", ["-f", "elf64"], "ld", []],
  att: ["as", ["--64"], "ld", []],
  arm64: ["aarch64-linux-gnu-as", [], "aarch64-linux-gnu-ld", ["qemu-aarch64"]],
  "c-asm": ["gcc", ["-S", "-masm=intel", "-fno-asynchronous-unwind-tables", "-fcf-protection=none", "-fno-stack-protector"], "gcc", []]
}[lang];
if ([assembleur, lieur, ...lance].some(outil => spawnSync(outil, ["--version"], { env }).error)) process.exit(3);

const DITS = { SIGSEGV: "Segmentation fault", SIGFPE: "Floating point exception", SIGILL: "Illegal instruction", SIGBUS: "Bus error" };
const conclure = (r, reglages) => ({ sortie: r.sortie + (r.code || r.code === 0 && reglages.code ? (r.sortie && !r.sortie.endsWith("\n") ? "\n" : "") + r.code + "\n" : ""), arret: r.sansFin ? "sans fin" : r.signal ? DITS[r.signal] || r.signal : "" });

async function juger([texte, entree, reglages], i) {
  const dossier = path.join(ICI, String(i)), va = (outil, args, dit = "", delai = 20000) => lancer(outil, args, dossier, dit, delai, env);
  reglages = reglages || {};
  fs.mkdirSync(dossier);
  if (reglages.prog) {
    fs.writeFileSync(path.join(dossier, "prog.asm"), reglages.prog.join("\n") + "\n");
    const r = await va("bash", ["-e", "-c", texte.replace(/ ; echo \$\?/g, " || echo $?")]);                  // -e : la première commande qui échoue arrête tout
    const plainte = r.bruit.split("\n").filter(l => l && !/warning:|NOTE:/.test(l)).join("\n");
    return plainte ? { ligne: 0, erreur: plainte } : conclure(r, reglages);
  }
  if (lang === "c-asm") {
    fs.writeFileSync(path.join(dossier, "f.c"), texte + "\n");
    const r = await va("gcc", [...options, reglages.niveau || "-O0", "f.c", "-o", "-"]);
    if (r.code) return { ligne: +(r.bruit.match(/f\.c:(\d+)/) || [])[1] || 0, erreur: r.bruit.trim() };
    return { sortie: r.sortie.replace(/^\s*\.\w.*\n/gm, x => /^\.L\w+:/.test(x) ? x : "").replace(/^\w+:\n/gm, "").replace(/\t/g, " ").replace(/^ +/gm, "").replace(/(-?\d+)\[(\w+)\]/g, (x, n, r) => "[" + r + (n < 0 ? n : +n ? "+" + n : "") + "]"), arret: "" };
  }
  fs.writeFileSync(path.join(dossier, "programme.s"), texte + "\n");
  const a = await va(assembleur, [...options, "programme.s", "-o", "programme.o"]), dites = [...a.bruit.matchAll(/^programme\.s:(\d+): (?:error|Error): (.*)$/gm)], la = [...new Set(dites.map(d => +d[1]))];
  if (a.code || dites.length) return { ligne: la[0] || 0, erreur: dites.length ? dites[0][2] : a.bruit.trim(), aussi: la.slice(1) };
  const l = /^\s*global main\b/m.test(texte) ? await va("gcc", ["programme.o", "-o", "programme", "-no-pie", "-z", "noexecstack"]) : await va(lieur, ["programme.o", "-o", "programme"]);
  if (l.code || /warning/.test(l.bruit)) return { ligne: 0, erreur: l.bruit.trim().split("\n").pop() };
  const [outil, ...suite] = [...lance, "./programme"];
  return conclure(await va(outil, suite, entree, 800), reglages);
}
servir(juger);
