#!/usr/bin/env node
/* Le cours NoSQL : les bases de la page (mongo.js, redis.js, nosql.js) et les vraies.
   Usage : node _verify_nosql.js [NN…]           ce que montrent les leçons est ce que la page répond, dans les deux largeurs ; dans chaque atelier, le départ perd, chaque faute prévue perd,
                                                 la solution gagne, sans conseil. Puis le même travail dans Chrome, avec l'ouvrier que la personne utilise. SANS_PAGE=1 : sans Chrome
           node _verify_nosql.js --vrai [NN…]    les exemples et les solutions, rejoués par le vrai MongoDB, le vrai Redis et les vrais pilotes de Node, puis des centaines d'ordres (_outils/nosql/essais-*.txt)
           node _verify_nosql.js --java          la leçon 20, dans un vrai Spring
   Les vraies bases : voir _outils/nosql/banc.js. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), { pathToFileURL } = require("url"), Espace = require("./_outils/nosql/espace.js"), O = Espace(), args = process.argv.slice(2), choisis = args.filter(a => /^\d+$/.test(a)), COURS = path.join(__dirname, "cours-nosql");
const clair = s => s.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&"), ko = [], comptes = { exemples: 0, ateliers: 0, fautes: 0, joues: 0 }, LARGEURS = [78, 40];
/* Les exemples et les ateliers de chaque leçon : { nom, exemples: [{ F, x, montre }], ateliers: [{ id, F, S, x, buts, faux }] }. */
const LECONS = fs.readdirSync(COURS).filter(f => /^lecon\d+\.html$/.test(f) && (!choisis.length || choisis.includes(f.slice(5, 7)))).sort().map(f => {
  const w = vm.createContext({}), scripts = [...fs.readFileSync(path.join(COURS, f), "utf8").matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]); scripts.forEach(s => vm.runInContext(s, w)); const regle = t => JSON.parse(clair(t)).nosql;
  const exemples = [w.DAY.theory, w.DAY.final.intro, w.DAY.final.solution].flatMap(t => t.split('<div class="exemple"').slice(1)).filter(t => /^[^>]*"nosql"/.test(t)).map(t => ({ F: Object.fromEntries([...t.matchAll(/<pre class="pseudo" data-f="([^"]+)"[^>]*>([\s\S]*?)<\/pre>/g)].map(m => [m[1], clair(m[2])])), x: regle(t.match(/data-regle='([^']*)'/)[1]), montre: [...t.matchAll(/<pre class="at-terminal[^"]*">([\s\S]*?)<\/pre>/g)].map(m => clair(m[1])), panne: /data-panne/.test(t) }));
  return { nom: f.slice(5, 7), theorie: clair(w.DAY.theory), ecriture: scripts.find(s => /^\s*var ECRITURE/.test(s)), exemples, ateliers: w.ECRITURE.items.map((y, i) => ({ y, i })).filter(({ y }) => y.atelier && y.atelier.nosql).map(({ y, i }) => ({ id: y.id, i, a: y.atelier, vrai: y.vrai, F: y.atelier.depart, S: { ...y.atelier.depart, ...y.solution } })) };
});
const regles = x => ({ ...x, donnees: undefined, autre: undefined }), texte = L => L.map(l => (l.genre === "attention" ? "⚠ " : "") + l.texte + "\n" + (l.aide ? l.aide + "\n" : "")).join(""), verdict = r => r.boucle ? "sans fin" : r.points.map(p => p[1] ? "✓" : "✗").join("");
const jouer = (F, x, buts, largeurs) => { const [donnees, autre] = Espace.donnees(x); return O.faire({ F, x: regles(x), donnees, autre, buts: (buts || []).map(([d, g]) => [d, String(g)]), largeurs }); };
async function page() {
  for (const L of LECONS) {
    for (const [i, e] of L.exemples.entries()) {
      const ici = "leçon " + L.nom + ", exemple " + (i + 1); comptes.exemples++; if (!e.montre.length) continue; const r = await jouer(e.F, e.x, null, LARGEURS), un = r.lignes.filter(l => l.genre === "invite").length === 1, vus = r.rendus.map(R => texte(R.filter(l => !un || l.genre !== "invite")));
      if (r.lignes.some(l => l.genre === "erreur") !== e.panne) ko.push(ici + (e.panne ? " : la panne annoncée n'arrive pas" : " : une panne que la leçon n'annonce pas")); vus.forEach((v, k) => { const m = e.montre[Math.min(k, e.montre.length - 1)]; if (m !== v) ko.push(ici + " : la leçon montre « " + m.slice(0, 160).replace(/\s+/g, " ") + " », la page répond « " + v.slice(0, 160).replace(/\s+/g, " ") + " »"); }); e.sortie = r.lignes.map(l => l.texte).join("\n");
    }
    for (const t of L.ateliers) {
      const { a, S } = t; comptes.ateliers++; t.essais = []; const essayer = async (nom, F, gagne) => { const r = await jouer(F, a.nosql, a.buts), v = verdict(r); t.essais.push({ nom, F, v, sortie: r.lignes.map(l => l.texte).join("\n") }); if (/^✓+$/.test(v) !== gagne) ko.push(t.id + " : " + nom + (gagne ? " perd : " + r.points.filter(p => !p[1]).map(p => p[0]).join(" ; ") : " gagne")); return r; };
      await essayer("le départ", t.F, false); const r = await essayer("la solution", S, true); r.lignes.filter(l => l.genre === "attention" || l.genre === "erreur" && !a.nosql.erreur).forEach(l => ko.push(t.id + " : la solution fait dire « " + l.texte + " »"));
      for (const [f, de, vers] of a.faux) { comptes.fautes++; if ((S[f] || "").split(de).length !== 2) { ko.push(t.id + " : où placer « " + de + " » ?"); continue; } await essayer("la faute « " + de.slice(0, 50) + " » → « " + vers.slice(0, 50) + " »", { ...S, [f]: S[f].replace(de, () => vers) }, false); }
    }
  }
  if (!LECONS.length) ko.push("aucune leçon"); console.log("La page : " + comptes.exemples + " exemples, " + comptes.ateliers + " ateliers, " + comptes.fautes + " fautes prévues"); const [n, mal] = require("./_outils/nosql/hasard.js")(3000); mal.slice(0, 5).forEach(m => ko.push("avec un index, la réponse change : " + m)); console.log("Au hasard : " + n + " recherches, avec et sans index"); if (process.env.SANS_PAGE) return;
  const { demander, evenements, fermer } = await require("./_chrome.js").piloter(), { targetId } = await demander("Target.createTarget", { url: "about:blank" }), { sessionId } = await demander("Target.attachToTarget", { targetId, flatten: true });
  const dire = async expression => { const r = await demander("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }, sessionId); if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text).slice(0, 600)); return r.result.value; };
  await demander("Page.enable", {}, sessionId);
  for (const L of LECONS) if (L.exemples.length || L.ateliers.length) {                                      // chaque leçon, ouverte comme par un double-clic
    const chargee = new Promise(ok => evenements.set(sessionId, n => { if (n === "Page.loadEventFired") ok(); })); await demander("Page.navigate", { url: pathToFileURL(path.join(COURS, "lecon" + L.nom + ".html")).href }, sessionId); await chargee;
    const essais = [...L.exemples.filter(e => e.montre.length).map((e, i) => ({ nom: "leçon " + L.nom + ", exemple " + (i + 1), F: e.F, x: e.x, sortie: e.sortie, v: "" })), ...L.ateliers.flatMap(t => t.essais.map(e => ({ ...e, nom: t.id + ", " + e.nom, x: t.a.nosql, i: t.i })))];
    const vus = await dire("(async () => { const R = []; for (const { F, x, i } of " + JSON.stringify(essais.map(({ F, x, i }) => ({ F, x, i }))) + ") { const a = i === undefined ? { nosql: x, buts: [] } : ECRITURE.items[i].atelier, r = await NoSql.essayer(F, a); R.push([r.points.map(p => p[1] ? '✓' : '✗').join(''), (r.lignes || []).map(l => l.texte).join('\\n')]); } return R; })()");
    essais.forEach((e, i) => { comptes.joues++; if (vus[i][0] !== e.v) ko.push(e.nom + " : dans Chrome, le verdict est " + vus[i][0] + " au lieu de " + e.v); else if (vus[i][1] !== e.sortie) ko.push(e.nom + " : dans Chrome, la réponse est différente"); });
  }
  await fermer(); console.log("Dans Chrome : " + comptes.joues + " exemples et essais, mêmes réponses et mêmes verdicts");
}
if (require.main === module) (async () => {
  if (args.includes("--vrai")) await require("./_outils/nosql/banc.js").vrai(LECONS, ko); else if (args.includes("--java")) await require("./_outils/nosql/banc.js").java(LECONS, ko); else await page();
  ko.slice(0, 80).forEach(k => console.log("   - " + k)); if (ko.length > 80) console.log("   … et " + (ko.length - 80) + " de plus"); if (!ko.length) console.log("✅ " + (args.includes("--vrai") ? "Les bases de la page répondent comme les vraies." : args.includes("--java") ? "Le vrai Spring répond comme la page." : "Ce que montrent les leçons est ce que la page répond.")); process.exit(ko.length ? 1 : 0);
})().catch(e => { ko.slice(0, 40).forEach(k => console.log("   - " + k)); console.error("✗ " + (e.stack || e)); process.exit(1); });
