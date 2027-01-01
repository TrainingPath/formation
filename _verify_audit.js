#!/usr/bin/env node
/* Le cours « Hacking éthique » : le petit monde de la page (audit.js, audit-node.js, audit-rapport.js, sur terminal.js) et le vrai.
   Usage : node _verify_audit.js [NN…]           ce que montrent les leçons est ce que la page répond ; dans chaque atelier, le départ perd, chaque faute prévue perd, la solution gagne.
                                                 Puis le même travail dans Chrome, avec l'ouvrier que la personne utilise. SANS_PAGE=1 : sans Chrome
           node _verify_audit.js --vrai [NN…]    les exemples et les solutions, tapés dans un vrai Bash, devant un vrai Node avec le vrai Express ; et les buts de chaque atelier, posés à ce vrai site.
                                                 Il faut Node 24, curl, et « npm install express@5 undici » dans _outils/audit (ou MODULES=…/node_modules)
           node _verify_audit.js --ecrire        refait cours-hacking/bagavelle.js, depuis cours-hacking/bagavelle/ et les solutions des leçons */
"use strict";
const fs = require("fs"), path = require("path"), { pathToFileURL } = require("url"), A = require("./_outils/audit/espace.js"), args = process.argv.slice(2), choisis = args.filter(a => /^\d+$/.test(a)), COURS = path.join(__dirname, "cours-hacking");
if (args.includes("--ecrire")) { fs.writeFileSync(A.FICHIER, A.texte()); console.log("cours-hacking/bagavelle.js refait"); process.exit(0); }
const clair = s => s.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&"), ko = [], comptes = { exemples: 0, ateliers: 0, fautes: 0, joues: 0 }, V = A.versions();
/* Le SQLite de sql.js, le même que celui de la page, sans aller le chercher sur Internet. */
let sql = null; const SQL = () => sql || (sql = require(process.env.SQLJS || "sql.js")());
const placer = (x, nn) => x.fiche ? { ...x, montrer: x.montrer && String(x.montrer) } : { ...x, base: x.base || A.base(x.lecon ?? +nn, V), comptes: A.COMPTES };
/* Les exemples et les ateliers de chaque leçon : { nom, exemples: [{ F, x, montre, panne }], ateliers: [{ id, F, S, a, x }] }. */
const LECONS = fs.readdirSync(COURS).filter(f => /^lecon\d+\.html$/.test(f) && (!choisis.length || choisis.includes(f.slice(5, 7)))).sort().map(f => {
  const w = A.lireLecon(path.join(COURS, f)), nom = f.slice(5, 7);
  const exemples = [w.DAY.theory, w.DAY.final.intro, w.DAY.final.solution].flatMap(t => t.split('<div class="exemple"').slice(1)).filter(t => /^[^>]*"audit"/.test(t)).map(t => { const regle = JSON.parse(clair(t.match(/data-regle='([^']*)'/)[1])).audit; return { F: Object.fromEntries([...t.matchAll(/<pre class="pseudo" data-f="([^"]+)"([^>]*)>([\s\S]*?)<\/pre>/g)].map(m => [m[1], clair((m[2].match(/data-tout="([^"]*)"/) || [0, m[3]])[1]) + "\n"])), x: placer(regle, nom), regle, montre: [...t.matchAll(/<pre class="at-terminal[^"]*">([\s\S]*?)<\/pre>/g)].map(m => clair(m[1])), panne: /data-panne/.test(t) }; });
  return { nom, exemples, ateliers: w.ECRITURE.items.map((y, i) => ({ y, i })).filter(({ y }) => y.atelier && y.atelier.audit).map(({ y, i }) => ({ id: y.id, i, a: y.atelier, x: placer(y.atelier.audit, nom), F: y.atelier.depart, S: { ...y.atelier.depart, ...y.solution } })) };
});
const texte = L => L.map(l => (l.genre === "attention" ? "⚠ " : "") + l.texte + "\n" + (l.aide ? l.aide + "\n" : "")).join(""), verdict = r => r.boucle ? "sans fin" : r.points.map(p => p[1] ? "✓" : "✗").join(""), enTexte = B => B.map(([d, b]) => [d, String(b)]);
/* Chaque atelier, joué avec le départ, chaque faute prévue, et la solution. */
const essaisDe = t => [["le départ", t.F, false], ["la solution", t.S, true], ...t.a.faux.map(([f, de, vers]) => { if ((t.S[f] || "").split(de).length !== 2) ko.push(t.id + " : où placer « " + de + " » ?"); return ["la faute « " + de.slice(0, 50) + " » → « " + vers.slice(0, 50) + " »", { ...t.S, [f]: (t.S[f] || "").replace(de, () => vers) }, false]; })];
async function page() {
  const O = A({ sql: SQL }); if (fs.readFileSync(A.FICHIER, "utf8") !== A.texte()) ko.push("cours-hacking/bagavelle.js ne dit plus la même chose que le site et les leçons : node _verify_audit.js --ecrire");
  for (const L of LECONS) {
    for (const [i, e] of L.exemples.entries()) { const ici = "leçon " + L.nom + ", exemple " + (i + 1); comptes.exemples++; if (!e.montre.length) continue; const r = await O.faire({ F: e.F, x: e.x }), v = texte(r.lignes); if (r.lignes.some(l => l.genre === "erreur") !== e.panne) ko.push(ici + (e.panne ? " : la panne annoncée n'arrive pas" : " : une panne que la leçon n'annonce pas : " + r.lignes.filter(l => l.genre === "erreur").map(l => l.texte)[0])); if (e.montre[0] !== v) { const P = e.montre[0].split("\n"), B = v.split("\n"), k = P.findIndex((l, j) => l !== B[j]); ko.push(ici + " : la leçon montre « " + P[k] + " », la page répond « " + B[k] + " »"); } e.sortie = r.lignes.map(l => l.texte).join("\n"); }
    for (const t of L.ateliers) { comptes.ateliers++; t.essais = []; for (const [nom, F, gagne] of essaisDe(t)) { if (/^la faute/.test(nom)) comptes.fautes++; const r = await O.faire({ F, x: t.x, buts: enTexte(t.a.buts) }), v = verdict(r); t.essais.push({ nom, F, v, sortie: r.lignes.map(l => l.texte).join("\n") }); if (/^✓+$/.test(v) !== gagne) ko.push(t.id + " : " + nom + (gagne ? " perd : " + r.points.filter(p => !p[1]).map(p => p[0]).join(" ; ") : " gagne")); if (gagne) r.lignes.filter(l => l.genre === "erreur" && !t.a.audit.erreur).forEach(l => ko.push(t.id + " : la solution fait dire « " + l.texte + " »")); } }
  }
  if (!LECONS.length) ko.push("aucune leçon"); console.log("La page : " + comptes.exemples + " exemples, " + comptes.ateliers + " ateliers, " + comptes.fautes + " fautes prévues"); if (process.env.SANS_PAGE) return;
  const { demander, evenements, fermer } = await require("./_chrome.js").piloter(), { targetId } = await demander("Target.createTarget", { url: "about:blank" }), { sessionId } = await demander("Target.attachToTarget", { targetId, flatten: true });
  const dire = async expression => { const r = await demander("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }, sessionId); if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text).slice(0, 600)); return r.result.value; };
  await demander("Page.enable", {}, sessionId);
  for (const L of LECONS) if (L.exemples.length || L.ateliers.length) {                                      // chaque leçon, ouverte comme par un double-clic
    const chargee = new Promise(ok => evenements.set(sessionId, n => { if (n === "Page.loadEventFired") ok(); })); await demander("Page.navigate", { url: pathToFileURL(path.join(COURS, "lecon" + L.nom + ".html")).href }, sessionId); await chargee;
    const essais = [...L.exemples.filter(e => e.montre.length).map((e, i) => ({ nom: "leçon " + L.nom + ", exemple " + (i + 1), F: e.F, x: e.regle, sortie: e.sortie, v: "" })), ...L.ateliers.flatMap(t => t.essais.map(e => ({ ...e, nom: t.id + ", " + e.nom, i: t.i })))];
    const vus = await dire("(async () => { const R = []; for (const { F, x, i } of " + JSON.stringify(essais.map(({ F, x, i }) => ({ F, x, i }))) + ") { const a = i === undefined ? { audit: x, buts: [] } : ECRITURE.items[i].atelier, r = await Audit.essayer(F, a); R.push([r.points.map(p => p[1] ? '✓' : '✗').join(''), (r.lignes || []).map(l => l.texte).join('\\n')]); } return R; })()");
    essais.forEach((e, i) => { comptes.joues++; if (vus[i][0] !== e.v) ko.push(e.nom + " : dans Chrome, le verdict est " + vus[i][0] + " au lieu de " + e.v); else if (vus[i][1] !== e.sortie) ko.push(e.nom + " : dans Chrome, la réponse est différente"); });
  }
  await fermer(); console.log("Dans Chrome : " + comptes.joues + " exemples et essais rejoués");
}
async function vrai() {
  const B = require("./_outils/audit/banc.js"), O = A({ sql: SQL }), R = A({ sql: SQL, vrai: B.monde }); let pareilles = 0, commandes = 0, buts = 0;
  const comparer = async (nom, F, x) => { const r = await O.faire({ F, x: { ...x, brut: true } }), m = await B.monter({ F, x }); if (m.panne) ko.push(nom + " : le vrai site ne démarre pas : " + m.journal.slice(0, 300)); else { const V = await B.taper(m, r.brut.map(l => l.texte)); for (const [k, l] of r.brut.entries()) { const plat = t => /^ls\b/.test(l.texte) ? t.split(/\s+/).join("\n") : t, a = plat(B.normal(l.sortie, m.D)), b = plat(B.normal(V[k].sortie, m.D)); commandes++; if (a === b && l.code === V[k].code) pareilles++; else { const P = a.split("\n"), C = b.split("\n"), j = P.findIndex((t, n) => t !== C[n]); ko.push(nom + ", « " + l.texte.split("\n")[0] + " » : la page dit [" + l.code + "] « " + (j < 0 ? "" : P[j]) + " », le vrai [" + V[k].code + "] « " + (C[j < 0 ? P.length : j] || "") + " »"); } } } await B.demonter(m); };
  for (const L of LECONS) {
    for (const [i, e] of L.exemples.entries()) if (e.montre.length && !e.x.fiche && e.F.terminal) await comparer("leçon " + L.nom + ", exemple " + (i + 1), e.F, e.x);
    for (const t of L.ateliers) { if (t.x.fiche) continue; if (t.S.terminal) await comparer(t.id + ", la solution", t.S, t.x);
      for (const [nom, F, gagne] of essaisDe(t)) { const ici = await O.faire({ F, x: t.x, buts: enTexte(t.a.buts) }), garde = t.a.buts.map((b, i) => i).filter(i => gagne || !(ici.points[i] || [])[1]), r = await R.faire({ F, x: t.x, buts: enTexte(garde.map(i => t.a.buts[i])) }); await B.fermer(); garde.forEach((i, k) => { buts++; const a = !!(ici.points[i] || [])[1], b = !!(r.points[k] || [])[1]; if (a !== b) ko.push(t.id + ", " + nom + " : « " + t.a.buts[i][0] + " » est " + (a ? "atteint" : "manqué") + " dans la page, et " + (b ? "atteint" : "manqué") + " sur le vrai site" + ((r.points[k] || [])[2] ? " (" + r.points[k][2] + ")" : "")); }); } }
  }
  console.log("Le vrai site : " + commandes + " commandes, dont " + pareilles + " réponses pareilles ; " + buts + " buts posés au vrai serveur");
}
(async () => { await (args.includes("--vrai") ? vrai() : page()); ko.forEach(k => console.log("   - " + k)); console.log(ko.length ? "❌ " + ko.length + " problème(s)" : "✅ Le cours d'audit répond juste"); process.exit(ko.length ? 1 : 0); })().catch(e => { console.error(e); process.exit(1); });
