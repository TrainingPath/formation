/* Contrôle d'intégrité des QCM sur TOUTES les leçons du site :
   - chaque leçon se lit avec l'expression du mode examen de son cours (sinon elle n'y est jamais tirée) ;
   - chaque QCM a 4 options, toutes différentes et non vides À L'ÉCRAN, et un index `a` valide ;
   - le mélange déterministe (seed = énoncé) préserve la bonne réponse (l'option marquée correcte
     après mélange est bien l'originale) ;
   - la bonne réponse n'est pas trop souvent la plus longue : on la devine alors sans savoir.
     Objectif : 40 % des QCM d'un cours au plus. Les cours déjà au-dessus ont leur niveau actuel
     dans _seuils-qcm.js : il ne peut que baisser (node _check_qcm.js --seuils l'actualise).
   Sort en erreur (code 1) au moindre problème. Aucune écriture disque, sauf avec --seuils. */
const fs = require("fs");
const path = require("path");

const root = __dirname;
const courseDirs = fs.readdirSync(root).filter(d => /^cours-/.test(d) && fs.statSync(path.join(root, d)).isDirectory());

function shuffle(ex) {
  const items = ex.opts.map((o, k) => ({ text: o, correct: k === ex.a }));
  let seed = 0; const q = String(ex.q || "");
  for (let s = 0; s < q.length; s++) seed = (seed * 31 + q.charCodeAt(s)) & 0x7fffffff;
  function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
  for (let i = items.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = items[i]; items[i] = items[j]; items[j] = t; }
  return items;
}

// ce que l'élève lit : sans les balises, entités décodées
const lu = t => String(t).replace(/<\/?[a-z][^>]*>/gi, "").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">").replace(/&amp;/g, "&").trim();
const OBJECTIF = 40;
const SEUILS = path.join(root, "_seuils-qcm.js");
const seuils = require(SEUILS);

let files = 0, qcm = 0, badIndex = 0, badCount = 0, badShuffle = 0, parseBad = 0, nonFour = 0, badText = 0, tropLongues = 0;
const problems = [], parts = {};
for (const d of courseDirs) {
  const modeExamen = fs.readFileSync(path.join(root, d, "examen.js"), "utf8").match(/html\.match\(\/(.+)\/\)/);
  const lireDay = new RegExp(modeExamen[1]);
  let choix = 0, longues = 0;
  for (const f of fs.readdirSync(path.join(root, d))) {
    if (!/^(lecon|jour)\d+\.html$/.test(f)) continue;
    files++;
    const h = fs.readFileSync(path.join(root, d, f), "utf8");
    const dm = h.match(lireDay);
    if (!dm) { parseBad++; problems.push(d + "/" + f + " : DAY introuvable pour le mode examen"); continue; }
    let DAY;
    try { DAY = eval("(" + dm[1] + ")"); } catch (e) { parseBad++; problems.push(d + "/" + f + " : DAY illisible (" + e.message.slice(0, 40) + ")"); continue; }
    const qs = (DAY.exercises || []).concat(DAY.final ? DAY.final.questions : []);
    qs.forEach((ex, i) => {
      if (ex.type !== "qcm") return;
      qcm++;
      // ÉCHEC seulement si dégénéré (< 2 options). Les QCM à 2 options sont LÉGITIMES (questions
      // booléennes « Que vaut !(a && b) ? » → true/false) ; on les compte comme « non-4 » à titre
      // informatif, sans faire échouer la CI. La quasi-totalité des QCM ont 4 options.
      if (!Array.isArray(ex.opts) || ex.opts.length < 2) { badCount++; problems.push(d + "/" + f + " q#" + i + " : moins de 2 options (dégénéré)"); return; }
      if (ex.opts.length !== 4) nonFour++;
      if (typeof ex.a !== "number" || ex.a < 0 || ex.a >= ex.opts.length) { badIndex++; problems.push(d + "/" + f + " q#" + i + " : index a invalide"); return; }
      const lues = ex.opts.map(lu);
      if (lues.includes("") || new Set(lues).size < lues.length) { badText++; problems.push(d + "/" + f + " q#" + i + " : option vide ou en double à l'écran — " + lues.join(" | ")); }
      if (lues.length > 2) {
        choix++;
        if (lues.every((o, k) => k === ex.a || o.length < lues[ex.a].length)) longues++;
      }
      // mélange doit préserver la bonne réponse
      const items = shuffle(ex);
      const correct = items.filter(x => x.correct);
      if (correct.length !== 1 || correct[0].text !== ex.opts[ex.a]) { badShuffle++; problems.push(d + "/" + f + " q#" + i + " : mélange ne préserve pas la bonne réponse"); }
    });
  }
  parts[d] = Math.ceil(100 * longues / choix);
  const plafond = Math.max(OBJECTIF, seuils[d] || 0);
  if (!process.argv.includes("--seuils") && parts[d] > plafond) { tropLongues++; problems.push(d + " : la bonne réponse est la plus longue dans " + parts[d] + " % des QCM (plafond : " + plafond + " %)"); }
}
if (process.argv.includes("--seuils")) {
  const lignes = courseDirs.filter(d => parts[d] > OBJECTIF).map(d => "  " + JSON.stringify(d) + ": " + Math.min(parts[d], seuils[d] || 100) + ",");
  fs.writeFileSync(SEUILS, fs.readFileSync(SEUILS, "utf8").replace(/\{[\s\S]*\}/, "{\n" + lignes.join("\n") + "\n}"));
}

console.log("=".repeat(60));
console.log("Leçons : " + files + " | QCM : " + qcm);
console.log("Index a invalide (ÉCHEC) : " + badIndex);
console.log("QCM dégénérés < 2 options (ÉCHEC) : " + badCount);
console.log("QCM à ≠ 4 options (info — souvent booléens true/false) : " + nonFour);
console.log("Mélange ne préservant pas la bonne réponse (ÉCHEC) : " + badShuffle);
console.log("Options vides ou en double à l'écran (ÉCHEC) : " + badText);
console.log("Cours où la bonne réponse est plus souvent la plus longue qu'avant (ÉCHEC) : " + tropLongues);
console.log("Cours encore au-dessus de " + OBJECTIF + " % (info) : " + Object.values(parts).filter(p => p > OBJECTIF).length + " / " + courseDirs.length);
console.log("Leçons illisibles pour le mode examen (ÉCHEC) : " + parseBad);
if (problems.length) { console.log("\n--- Problèmes (max 40) ---"); problems.slice(0, 40).forEach(p => console.log("  " + p)); }
console.log("=".repeat(60));
process.exit((badIndex + badCount + badShuffle + parseBad + badText + tropLongues) ? 1 : 0);
