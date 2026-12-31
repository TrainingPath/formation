/* L'ouvrier : javac et TeaVM y travaillent à l'écart de la page. fabriquer.sh colle ce fichier derrière le chargeur de TeaVM (qui rend « TeaVM.load »).
   Il reçoit { n, quoi: "init", … } une fois, puis { n, quoi: "faire", fichiers, principale, entree }. */
let javac, lignes, D = [];
const dire = (n, m) => postMessage({ n, ...m });
async function faire(m) {
  D = []; javac.clearSourceFiles(); javac.clearInputClassFiles && javac.clearInputClassFiles(); javac.clearOutputFiles && javac.clearOutputFiles();
  for (const [f, t] of Object.entries(m.fichiers)) javac.addSourceFile(f, t);
  const r = { compile: javac.compile() && !D.some(d => d.grave), messages: D, sortie: "", erreur: "" }; if (!r.compile || !m.principale) return r;
  if (!javac.generateWebAssembly({ outputName: "app", mainClass: m.principale, optimizationLevel: "SIMPLE" })) return { ...r, compile: false };
  const octets = new TextEncoder().encode(m.entree || ""); let lu = 0, fini = false;
  const p = await TeaVM.load(javac.getWebAssemblyOutputFile("app.wasm"), { stackDeobfuscator: { enabled: true, infoLocation: "embedded", path: lignes },
    installImports(o) { const c = o.teavmConsole = o.teavmConsole || {}; c.putcharStdout = x => { r.sortie += String.fromCharCode(x & 65535); if (r.sortie.length > 200000) throw new Error("trop de texte"); }; c.putcharStderr = x => { r.erreur += String.fromCharCode(x & 65535); }; c.readStdin = () => lu < octets.length ? octets[lu++] : -1; } });
  dire(m.n, { lance: true });                                                                              // à partir d'ici, la page compte le temps : une boucle sans fin se coupe
  try { p.exports.main([], () => { fini = true; }); for (let t = Date.now(); !fini && Date.now() - t < 20000;) await new Promise(ok => setTimeout(ok, 2)); } catch (e) {
    r.jete = String(e && e.message || e);                                                                  // un null déréférencé, une case hors du tableau, une pile trop haute : WebAssembly s'arrête, sans exception Java
    try { const f = DEPILER([...String(e.stack).matchAll(/wasm-function\[\d+\]:0x([0-9a-f]+)/g)].map(m => parseInt(m[1], 16))).find(f => /^[\w$]+\.java$/.test(f.file || "") && !/^(java|org\.teavm)\./.test(f.className) && f.className !== "Depart__"); if (f) r.ou = { fichier: f.file, ligne: f.line, methode: f.className + "." + f.method }; } catch (x) { /* sans ligne, le message suffit */ }
  }
  return r;
}
onmessage = async ({ data: m }) => {
  try {
    if (m.quoi === "init") {
      javac = (await TeaVM.load(m.javac, {})).exports.createCompiler(); javac.setSdk(m.api); javac.setTeaVMClasslib(m.biblio); lignes = m.lignes;
      javac.onDiagnostic(d => D.push({ fichier: d.fileName, ligne: d.lineNumber, dit: String(d.message), grave: d.severity === "error" })); return dire(m.n, { pret: true });
    }
    dire(m.n, { fini: await faire(m) });
  } catch (e) { dire(m.n, { panne: String(e && e.message || e) }); }
};
