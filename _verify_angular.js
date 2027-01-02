#!/usr/bin/env node
/* Compile avec le vrai compilateur d'Angular, réglages stricts, tout le code Angular des leçons : les exemples que l'on peut
   essayer, ceux qui portent data-compile, et les solutions des ateliers. La page, elle, les exécute sans contrôler les types (_check_navigateur.js s'en assure).
   Un exemple volontairement faux porte data-faux="TS2551" : le compilateur doit alors le refuser, avec ce message-là.
   Usage : node _verify_angular.js [NN…]      ANGULAR=dossier où sont installés @angular/compiler-cli et typescript (sinon, npm les installe à part) */
"use strict";
const fs = require("fs"), os = require("os"), path = require("path"), vm = require("vm"), { execFileSync, spawnSync } = require("child_process");
const VERSIONS = fs.readFileSync(path.join(__dirname, "_outils/angular/fabriquer.sh"), "utf8").match(/^NG=(\S+) RXJS=(\S+)/m), choisis = process.argv.slice(2);
const outils = process.env.ANGULAR || path.join(os.tmpdir(), "angular-" + VERSIONS[1]);
if (!fs.existsSync(path.join(outils, "node_modules/@angular/compiler-cli"))) {
  fs.mkdirSync(outils, { recursive: true });
  execFileSync("npm", ["install", "--prefix", outils, "--no-audit", "--no-fund", "--silent", ...["core", "common", "compiler", "compiler-cli", "platform-browser", "forms", "router", "service-worker"].map(p => "@angular/" + p + "@" + VERSIONS[1]), "rxjs@" + VERSIONS[2], "typescript@~6.0.2", "tslib@^2.3.0", "vitest@5.1.2"], { stdio: "inherit", shell: process.platform === "win32" });
}
const D = fs.mkdtempSync(path.join(outils, "essai-")), clair = s => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&"), cas = new Map();
const poser = (nom, fichiers, faux) => { if (!Object.keys(fichiers).some(f => f.endsWith(".ts"))) return; cas.set(nom, { faux, vus: [] }); for (const [f, t] of Object.entries(fichiers)) { const p = path.join(D, "src", nom, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t); } };
for (const c of fs.readdirSync(__dirname).filter(d => /^cours-/.test(d))) for (const f of fs.readdirSync(path.join(__dirname, c)).filter(f => /^lecon\d+\.html$/.test(f)).sort()) {
  const page = fs.readFileSync(path.join(__dirname, c, f), "utf8"), nn = f.slice(5, 7); if (!page.includes("../atelier.js") || (choisis.length && !choisis.includes(nn))) continue;
  const w = vm.createContext({}); [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach(m => vm.runInContext(m[1], w));
  const lire = html => html.split('<div class="exemple"').slice(1).filter(x => x.includes('class="at-essayer"') || /^[^>]*data-compile/.test(x)).map(x => [Object.fromEntries([...x.matchAll(/<pre class="pseudo" data-f="([^"]+)"[^>]*>([\s\S]*?)<\/pre>/g)].map(m => [m[1], clair(m[2])])), (x.match(/^[^>]*data-faux="([^"]+)"/) || [])[1]]);
  ["theory", ["final", "intro"], ["final", "solution"]].forEach(k => lire(typeof k === "string" ? w.DAY[k] : w.DAY[k[0]][k[1]]).forEach(([e, faux], i) => poser(c.slice(6) + "-l" + nn + "-" + [].concat(k).pop() + (i + 1), e, faux)));
  w.ECRITURE.items.filter(x => x.atelier && !x.atelier.page).forEach((x, i) => poser(c.slice(6) + "-l" + nn + "-atelier" + (i + 1), { ...x.atelier.depart, ...x.solution }));
}
fs.writeFileSync(path.join(D, "tsconfig.json"), JSON.stringify({ compilerOptions: { strict: true, noImplicitOverride: true, noPropertyAccessFromIndexSignature: true, noImplicitReturns: true, noFallthroughCasesInSwitch: true, skipLibCheck: true, isolatedModules: true, experimentalDecorators: true, importHelpers: true, target: "ES2022", module: "preserve", noEmit: true, types: fs.existsSync(path.join(outils, "node_modules/vitest")) ? ["vitest/globals"] : [] },
  angularCompilerOptions: { strictTemplates: true, strictInjectionParameters: true, strictInputAccessModifiers: true }, include: ["src/**/*.ts"] }));
const r = spawnSync(process.execPath, [path.join(outils, "node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js"), "-p", path.join(D, "tsconfig.json")], { encoding: "utf8", cwd: D, maxBuffer: 1e8 }), sortie = (r.stdout + r.stderr).replace(/\x1b\[[0-9;]*m/g, "");
let sans = 0; for (const m of sortie.matchAll(/^src\/([^/]+)\/(\S+?)(?::(\d+):\d+|\((\d+),\d+\)) - (error|warning) (\w+): ([^\n]*)/gm)) { const c = cas.get(m[1]); if (c) c.vus.push({ grave: m[5] === "error", code: m[6], dit: m[2] + ":" + (m[3] || m[4]) + " " + m[6] + " " + m[7] }); else sans++; }
const ko = []; let faux = 0;
for (const [nom, c] of cas) { const E = c.vus.filter(v => v.grave); if (c.faux) { faux++; if (!c.vus.some(v => v.code === c.faux || "TS" + v.code === c.faux || v.code === c.faux.replace(/^NG/, "TS-99"))) ko.push(nom + " : devrait être refusé avec " + c.faux + ", vu " + (c.vus.map(v => v.code).join(", ") || "rien")); } else E.forEach(v => ko.push(nom + " : " + v.dit)); }
if (r.status && !cas.size) ko.push("rien à compiler"); if (sans) ko.push(sans + " message(s) sans leçon"); if (r.status && !/error/.test(sortie)) ko.push("le compilateur s'arrête : " + sortie.slice(0, 800));
if (process.env.TOUT) for (const [nom, c] of cas) c.vus.filter(v => !v.grave).forEach(v => console.log("  (" + nom + " : " + v.dit.slice(0, 200) + ")"));
if (!process.env.GARDE) fs.rmSync(D, { recursive: true, force: true }); else console.log(D);
console.log("Code Angular compilé : " + cas.size + " cas" + (faux ? ", dont " + faux + " à refuser" : "")); ko.slice(0, 40).forEach(k => console.log("   - " + k)); if (!ko.length) console.log("✅ Le compilateur d'Angular " + VERSIONS[1] + " accepte tout ce qu'il doit accepter."); process.exit(ko.length ? 1 : 0);
