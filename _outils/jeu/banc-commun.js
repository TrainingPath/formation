/* Ce que partagent les bancs qui lancent un vrai programme (banc-c.js, banc-asm.js) : le lancer en le surveillant,
   et rendre dans l'ordre, sur la sortie, ce que chaque programme reçu en JSON a donné. */
"use strict";
const fs = require("fs"), os = require("os"), { spawn } = require("child_process");

const lancer = (commande, args, cwd, entree, delai, env) => new Promise(fin => {
  const p = spawn(commande, args, { cwd, env, stdio: "pipe" }), dit = ["", ""];
  let sansFin = false;
  const tuer = () => { sansFin = true; p.kill("SIGKILL"); }, garde = setTimeout(tuer, delai);
  [p.stdout, p.stderr].forEach((f, i) => { f.setEncoding("utf8"); f.on("data", x => { dit[i] += x; if (dit[i].length > 200000) tuer(); }); });
  p.stdin.on("error", () => { }); p.stdin.end(entree || "");
  p.on("close", (code, signal) => { clearTimeout(garde); fin({ code, signal, sortie: dit[0], bruit: dit[1], sansFin }); });
});
async function servir(juger) {
  const travaux = JSON.parse(fs.readFileSync(0, "utf8")), rendus = [];
  let k = 0;
  const seuls = travaux.map((t, i) => i).filter(i => (travaux[i][2] || {}).seul), ouvrier = async () => { while (k < travaux.length) { const i = k++; if (!seuls.includes(i)) rendus[i] = await juger(travaux[i], i); } };
  await Promise.all(Array.from({ length: os.cpus().length + 1 }, ouvrier));
  for (const i of seuls) rendus[i] = await juger(travaux[i], i);                // options : { seul: true }, quand les voisins fausseraient la mesure
  process.stdout.write(JSON.stringify(rendus));
}
module.exports = { lancer, servir };
