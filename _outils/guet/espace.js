/* L'ouvrier de guet.js, dans Node : le même code, mot pour mot, que celui qui tourne dans la page, et le même Python (« npm install pyodide@0.26.4 », ou PYODIDE=le dossier où il est).
   O("cours-python-securite/beffroi") : le monde inventé d'un cours. */
"use strict";
const path = require("path"), fs = require("fs"), vm = require("vm"), R = path.join(__dirname, "../..");
module.exports = (monde = "cours-python-securite/beffroi") => {
  process.env.TZ = "UTC";                                                          // dans la page, l'ouvrier fait pareil
  const D = process.env.PYODIDE || path.dirname(require.resolve("pyodide/pyodide.js")), G = globalThis; G.PYODIDE = () => require(path.join(D, "pyodide.js")).loadPyodide({ indexURL: D + "/" });
  return vm.runInThisContext("(() => { " + require(path.join(R, "guet.js")).source(require(path.join(R, "terminal.js")).source, require(path.join(R, "enquete-outils.js")), require(path.join(R, monde + ".js")), require(path.join(R, "python.js")).DIRE) + " return OUTIL; })()");
};
/* Les cours qui s'en servent, et leur monde. */
module.exports.cours = () => fs.readdirSync(R).filter(d => /^cours-/.test(d) && fs.existsSync(path.join(R, d, "lecon01.html"))).map(d => [d, (fs.readFileSync(path.join(R, d, "lecon01.html"), "utf8").match(/guet\.js" data-monde="([^"]+)"/) || [])[1]]).filter(c => c[1]);
module.exports.lireLecon = require("../enquete/espace.js").lireLecon;
