#!/usr/bin/env node
/* Les cours où l'on écrit ses outils en Python, et où la page les lance (guet.js : le terminal de terminal.js, et le vrai Python de Pyodide).
   Usage : node _verify_guet.js [cours-…] [NN…]           ce que montrent les leçons est ce que la page répond ; dans chaque atelier, le départ perd, chaque faute prévue perd, la solution gagne
           node _verify_guet.js --chrome [cours-…] [NN…]  les mêmes exemples, départs et solutions dans Chrome, puis la solution tapée dans la page et vérifiée avec son bouton
           node _verify_guet.js --vrai [cours-…] [NN…]    les mêmes encore, dans un vrai Bash, avec le vrai python3, puis les commandes de _outils/guet/essais.txt. Il faut un Ubuntu 24.04, être root, et avoir faketime et openssl : les serveurs inventés écoutent pour de vrai
   Il faut le Python de la page : npm install pyodide@0.26.4, ou PYODIDE=son dossier. */
"use strict";
const fs = require("fs"), path = require("path"), { pathToFileURL } = require("url"), A = require("./_outils/guet/espace.js"), B = require("./_outils/guet/banc.js"), args = process.argv.slice(2), choisis = args.filter(a => /^\d+$/.test(a)), voulus = args.filter(a => /^cours-/.test(a));
const clair = s => s.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&"), ko = [], comptes = { exemples: 0, ateliers: 0, fautes: 0, joues: 0, presses: 0 };
const regle = (x, nn) => ({ lecon: +nn, ...x, ...(x.montrer ? { montrer: String(x.montrer) } : {}) }), MOTEUR = "https://cdn.jsdelivr.net/pyodide/";
/* Les leçons de chaque cours : { cours, monde, nom, exemples: [{ F, x, montre, panne }], ateliers: [{ id, i, a, F, S, x }] }. */
const LECONS = A.cours().filter(([c]) => !voulus.length || voulus.includes(c)).flatMap(([cours, monde]) => fs.readdirSync(path.join(__dirname, cours)).filter(f => /^lecon\d+\.html$/.test(f) && (!choisis.length || choisis.includes(f.slice(5, 7)))).sort().map(f => {
  const w = A.lireLecon(path.join(__dirname, cours, f)), nom = f.slice(5, 7);
  const exemples = [w.DAY.theory, w.DAY.final.intro, w.DAY.final.solution].flatMap(t => t.split('<div class="exemple"').slice(1)).filter(t => /^[^>]*"guet"/.test(t)).map(t => ({ F: Object.fromEntries([...t.matchAll(/<pre class="pseudo" data-f="([^"]+)"[^>]*>([\s\S]*?)<\/pre>/g)].map(m => [m[1], clair(m[2]) + "\n"])), x: regle(JSON.parse(clair(t.match(/data-regle='([^']*)'/)[1])).guet, nom), montre: [...t.matchAll(/<pre class="at-terminal[^"]*">([\s\S]*?)<\/pre>/g)].map(m => clair(m[1])), panne: /data-panne="1"/.test(t) }));
  return { cours, monde, nom, exemples, ateliers: w.ECRITURE.items.map((y, i) => ({ y, i })).filter(({ y }) => y.atelier && y.atelier.guet).map(({ y, i }) => ({ id: y.id, i, a: y.atelier, x: regle(y.atelier.guet, nom), F: y.atelier.depart, S: { ...y.atelier.depart, ...y.solution } })) };
}));
const texte = L => L.map(l => (l.genre === "attention" ? "⚠ " : "") + l.texte + "\n" + (l.aide ? l.aide + "\n" : "")).join(""), verdict = r => r.boucle ? "sans fin" : r.points.map(p => p[1] ? "✓" : "✗").join(""), enTexte = L => L.map(([d, b]) => [d, String(b)]), ici = (L, quoi) => L.cours + ", leçon " + L.nom + ", " + quoi;
const fautesDe = t => t.a.faux.map(([f, de, vers]) => { if ((t.S[f] || "").split(de).length !== 2) ko.push(t.id + " : où placer « " + de + " » ?"); return ["la faute « " + de.slice(0, 50) + " » → « " + vers.slice(0, 50) + " »", { ...t.S, [f]: (t.S[f] || "").replace(de, () => vers) }]; });
const MONDES = {}, machine = L => MONDES[L.monde] || (MONDES[L.monde] = A(L.monde));
async function page() {
  for (const L of LECONS) {
    const O = machine(L);
    for (const [i, e] of L.exemples.entries()) { comptes.exemples++; if (!e.montre.length) continue; const r = await O.faire({ F: e.F, x: e.x }), v = texte(r.lignes); if (r.lignes.some(l => l.genre === "erreur") !== e.panne) ko.push(ici(L, "exemple " + (i + 1)) + (e.panne ? " : la panne annoncée n'arrive pas" : " : une panne que la leçon ne montre pas")); if (B.normal(v, "") !== B.normal(e.montre.join("\n") + "\n", "")) ko.push(ici(L, "exemple " + (i + 1)) + " : la leçon montre autre chose que la page\n        la leçon : " + JSON.stringify(e.montre.join("\n")).slice(0, 300) + "\n        la page  : " + JSON.stringify(v).slice(0, 300)); }
    for (const t of L.ateliers) { comptes.ateliers++; for (const [nom, F, gagne] of [["le départ", t.F, false], ["la solution", t.S, true], ...fautesDe(t).map(f => [...f, false])]) { if (/^la faute/.test(nom)) comptes.fautes++; const r = await O.faire({ F, x: t.x, buts: enTexte(t.a.buts) }), v = verdict(r); if (/^✓+$/.test(v) !== gagne) ko.push(t.id + " : " + nom + (gagne ? " perd : " : " gagne : ") + v + " " + r.points.filter(p => !p[1]).map(p => p[0]).join(" ; ").slice(0, 300)); if (gagne && !t.x.erreur && r.lignes.some(l => l.genre === "erreur")) ko.push(t.id + " : la solution affiche une erreur : " + r.lignes.find(l => l.genre === "erreur").texte.slice(0, 200)); } }
  }
  if (!LECONS.length) ko.push("aucune leçon"); console.log("La page : " + comptes.exemples + " exemples, " + comptes.ateliers + " ateliers, " + comptes.fautes + " fautes prévues");
}
/* Dans la page : taper la solution dans les onglets, puis presser le vrai bouton. */
const presser = async () => {
  const dodo = () => new Promise(ok => setTimeout(ok, 20)), R = []; for (let n = 0; n < 1000 && !(window.Parcours && Parcours.pret); n++) await dodo(); if (!window.Parcours) return ["la leçon ne s'ouvre pas"]; const i = Parcours.etapes.findIndex(x => x.id === "pratique");
  for (const [k, x] of ECRITURE.items.entries()) {
    Parcours.aller(i, k); const s = document.querySelector(".ecran.ici"); if (/\bundefined\b|\[object |\bNaN\b/.test(s.innerText)) R.push("il s'affiche « " + s.innerText.match(/.{0,40}(\bundefined\b|\[object |\bNaN\b)/)[0] + " »"); if (!x.atelier) continue; const bouton = t => [...s.querySelectorAll("button")].find(b => b.textContent.includes(t));
    for (const [f, t] of Object.entries(x.solution)) { const o = [...s.querySelectorAll("button, [role=tab]")].find(b => b.textContent.trim().startsWith(f === "terminal" ? "Ton terminal" : f)); if (o) o.click(); const c = s.querySelector("textarea.at-code"); c.value = t; c.dispatchEvent(new Event("input", { bubbles: true })); }
    bouton("▶ Lancer et vérifier").click(); for (let n = 0; n < 6000 && !s.querySelector(".verdict .total"); n++) await dodo(); if (!s.querySelector(".verdict .total.ok")) R.push("la solution tapée, puis « Lancer et vérifier », ne gagne pas : " + ((s.querySelector(".verdict") || s).textContent || "rien"));
  } return R;
};
async function chrome() {
  const { demander, evenements, fermer } = await require("./_chrome.js").piloter(), { targetId } = await demander("Target.createTarget", { url: "about:blank" }), { sessionId } = await demander("Target.attachToTarget", { targetId, flatten: true });
  const dire = async expression => { const r = await demander("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }, sessionId); if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text).slice(0, 600)); return r.result.value; };
  await demander("Page.enable", {}, sessionId); await demander("Network.enable", {}, sessionId); const ailleurs = new Set();
  for (const L of LECONS) {                                      // chaque leçon, ouverte comme par un double-clic
    const chargee = new Promise(ok => evenements.set(sessionId, (n, p) => { if (n === "Page.loadEventFired") ok(); if (n === "Network.requestWillBeSent" && /^https?:/.test(p.request.url) && !p.request.url.startsWith(MOTEUR)) ailleurs.add(p.request.url.slice(0, 120)); })); await demander("Page.navigate", { url: pathToFileURL(path.join(__dirname, L.cours, "lecon" + L.nom + ".html")).href }, sessionId); await chargee;
    const essais = [...L.exemples.filter(e => e.montre.length).map((e, i) => ({ nom: ici(L, "exemple " + (i + 1)), F: e.F, x: e.x, attendu: e.montre.join("\n") + "\n", v: "" })), ...L.ateliers.flatMap(t => [{ nom: t.id + ", le départ", F: t.F, i: t.i, v: null }, { nom: t.id + ", la solution", F: t.S, i: t.i, v: "✓".repeat(t.a.buts.length) }])];
    const vus = await dire("(async () => { const R = []; for (const { F, x, i } of " + JSON.stringify(essais.map(({ F, x, i }) => ({ F, x, i }))) + ") { const a = i === undefined ? { guet: x, buts: [] } : ECRITURE.items[i].atelier, r = await Guet.essayer(F, a); R.push([r.boucle ? 'sans fin' : r.points.map(p => p[1] ? '✓' : '✗').join(''), (r.lignes || []).map(l => (l.genre === 'attention' ? '⚠ ' : '') + l.texte + '\\n' + (l.aide ? l.aide + '\\n' : '')).join('')]); } return R; })()");
    essais.forEach((e, i) => { comptes.joues++; const [v, s] = vus[i]; if (e.v === null ? /^✓+$|^$|fin/.test(v) : v !== e.v) ko.push(e.nom + " : dans Chrome, le verdict est « " + v + " » " + s.slice(0, 200)); else if (e.attendu && B.normal(s, "") !== B.normal(e.attendu, "")) ko.push(e.nom + " : dans Chrome, la réponse est différente : " + JSON.stringify(s).slice(0, 300)); });
    (await dire("(" + presser + ")()")).forEach(t => ko.push(ici(L, "dans la page : ") + t.slice(0, 260))); comptes.presses += L.ateliers.length;
  }
  await fermer(); if (ailleurs.size) ko.push("la page appelle ailleurs : " + [...ailleurs].join(", ")); console.log("Dans Chrome : " + comptes.joues + " exemples, départs et solutions, puis " + comptes.presses + " solutions tapées dans la page, et vérifiées avec son bouton");
}
async function vrai() {
  let commandes = 0, refus = 0; const comparer = async (L, nom, F, x) => { const O = machine(L), r = await O.faire({ F, x: { ...x, brut: true } }), V = await B.taper(O, F, x, r.brut.map(l => (/KeyboardInterrupt/.test(l.sortie) ? "timeout --preserve-status -s INT 3 " : "") + l.texte)); for (const [k, l] of r.brut.entries()) { commandes++; const a = B.normal(l.sortie, l.texte), b = B.normal(V[k].sortie, l.texte); if (a === b && l.code === V[k].code) continue; if (/^🔧/m.test(a)) { refus++; continue; } const P = a.split("\n"), Q = b.split("\n"), j = Math.max(0, P.findIndex((y, i) => y !== Q[i])); ko.push(nom + " : $ " + l.texte.slice(0, 120) + "\n        la page : " + JSON.stringify(P[j] ?? "").slice(0, 200) + " [" + l.code + "]\n        le vrai : " + JSON.stringify(Q[j] ?? "").slice(0, 200) + " [" + V[k].code + "]"); } };
  for (const monde of new Set(LECONS.map(L => L.monde))) {
    const ceux = LECONS.filter(L => L.monde === monde), arreter = await B.serveurs(machine(ceux[0]));
    try { for (const L of ceux) { for (const [i, e] of L.exemples.entries()) if (e.F.terminal) await comparer(L, ici(L, "exemple " + (i + 1)), e.F, e.x); for (const t of L.ateliers) if (t.S.terminal) { await comparer(L, t.id + ", le départ", t.F, t.x); await comparer(L, t.id + ", la solution", t.S, t.x); } }
      if (!choisis.length && ceux[0].cours === "cours-python-securite") for (const b of fs.readFileSync(path.join(__dirname, "_outils/guet/essais.txt"), "utf8").split(/^== /m).slice(1)) { const [titre, ...T] = b.split("\n"); await comparer(ceux[0], "essais, " + titre, { terminal: T.join("\n") }, { lecon: 9 }); } } finally { arreter(); }
  }
  console.log("Le vrai Python : " + commandes + " commandes comparées, dont " + refus + " que la page dit ne pas connaître");
}
(async () => { await (args.includes("--vrai") ? vrai() : args.includes("--chrome") ? chrome() : page()); ko.forEach(k => console.log("   - " + k)); console.log(ko.length ? "❌ " + ko.length + " problème(s)" : "✅ Le guet répond juste"); process.exit(ko.length ? 1 : 0); })().catch(e => { console.error(e); process.exit(1); });
