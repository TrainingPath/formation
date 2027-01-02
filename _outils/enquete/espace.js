/* L'ouvrier de enquete.js, dans Node : le même code, mot pour mot, que celui qui tourne dans la page. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), R = path.join(__dirname, "../.."), COURS = path.join(R, "cours-enquete");
module.exports = () => { const c = vm.createContext({ console, Intl, TextEncoder, TextDecoder, atob, btoa }); vm.runInContext(require(path.join(R, "enquete.js")).source(require(path.join(R, "terminal.js")).source, require(path.join(R, "enquete-outils.js")), require(path.join(COURS, "poudrin.js")), require(path.join(COURS, "parapluie.js"))), c); return vm.runInContext("OUTIL", c); };
module.exports.COURS = COURS;
/* Ce qu'une page de leçon contient : DAY et ECRITURE. */
module.exports.lireLecon = f => { const w = vm.createContext({}); for (const m of fs.readFileSync(f, "utf8").matchAll(/<script>([\s\S]*?)<\/script>/g)) vm.runInContext(m[1], w); return w; };
