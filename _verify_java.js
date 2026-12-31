#!/usr/bin/env node
/* Les cours où l'on écrit du Java dans la page (java.js) : tout est refait par le vrai JDK, puis par le Java de la page, dans Chrome, et l'on compare.
   Chaque exemple affiche ce que la leçon montre. Dans chaque atelier, le départ perd, chaque faute prévue perd, la solution gagne. Et les deux Java rendent le même verdict, but par but.
   Usage : node _verify_java.js [NN…]      SANS_PAGE=1 : seulement le vrai JDK */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), { pathToFileURL } = require("url"), vrai = require("./_outils/java/vrai.js")(), J = vrai.Java, choisis = process.argv.slice(2);
const clair = s => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&"), serre = s => s.replace(/\s+/g, " ").trim(), ko = [], comptes = { exemples: 0, ateliers: 0, fautes: 0, programmes: 0 };
const lire = html => html.split('<div class="exemple"').slice(1).filter(x => /^[^>]*"java":true/.test(x)).map(x => ({ fichiers: Object.fromEntries([...x.matchAll(/<pre class="pseudo" data-f="([^"]+)"[^>]*>([\s\S]*?)<\/pre>/g)].map(m => [m[1], clair(m[2])])), montre: [...x.matchAll(/<pre class="at-terminal">([\s\S]*?)<\/pre>(?:<div class="at-console">([\s\S]*?)<\/div>)?/g)].map(m => serre(clair((m[1] + " " + (m[2] || "").replace(/<[^>]+>/g, " ")).replace(/✖/g, "")))) }));
const affiche = (r, F, Java) => serre(!r.compile ? "Le programme ne démarre pas. " + Java.graves(r).slice(0, 2).map(m => Java.dit(m) + " " + Java.aider(m.dit)).join(" ") : r.boucle ? "sans fin" : r.sortie + " " + (r.jete || r.erreur ? Java.chute(r, F).join(" ") : ""));
const verdict = r => r.premier ? "ne compile pas" : r.points.map(p => p[1] ? "✓" : "✗").join("");

(async () => {
  const lecons = [];
  for (const c of fs.readdirSync(__dirname).filter(d => /^cours-/.test(d))) for (const f of fs.readdirSync(path.join(__dirname, c)).filter(f => /^lecon\d+\.html$/.test(f)).sort()) {
    const page = fs.readFileSync(path.join(__dirname, c, f), "utf8"), nn = f.slice(5, 7); if (!page.includes("../java.js") || (choisis.length && !choisis.includes(nn))) continue;
    const w = vm.createContext({}), scripts = [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]); scripts.forEach(s => vm.runInContext(s, w));
    const L = { nom: c.slice(6) + " " + nn, ecriture: scripts.find(s => /^\s*var ECRITURE/.test(s)), exemples: [w.DAY.theory, w.DAY.final.intro, w.DAY.final.solution].flatMap(lire), essais: [] }; lecons.push(L);
    for (const [i, e] of L.exemples.entries()) { const r = await vrai.lancer(e.fichiers, "Main.java" in e.fichiers ? "Main" : ""); e.vrai = affiche(r, e.fichiers, J); comptes.exemples++; if (e.montre.length ? e.montre[0] !== e.vrai : !r.compile) ko.push(L.nom + ", exemple " + (i + 1) + " : la leçon montre « " + (e.montre[0] || "du code juste") + " », le vrai Java « " + e.vrai + " »"); }
    for (const [i, x] of w.ECRITURE.items.entries()) { if (!x.atelier || !x.atelier.java) continue; const a = x.atelier, S = { ...a.depart, ...x.solution }, ici = L.nom + ", atelier " + (i + 1); comptes.ateliers++;
      const essayer = async (nom, F, gagne) => { const r = await vrai.essayer(F, a.buts), v = verdict(r); L.essais.push({ nom: ici + ", " + nom, i, F, v }); if (/^✓+$/.test(v) !== gagne) ko.push(ici + " : " + nom + (gagne ? " perd : " + (r.premier ? J.dit(r.premier) : r.points.filter(p => !p[1]).map(p => p[0]).join(" ; ")) : " gagne")); };
      await essayer("le départ", a.depart, false); await essayer("la solution", S, true);
      for (const [f, de, vers] of a.faux) { comptes.fautes++; if ((S[f] || "").split(de).length !== 2) { ko.push(ici + " : où placer « " + de + " » ?"); continue; } await essayer("la faute « " + de.slice(0, 50) + " » → « " + vers.slice(0, 50) + " »", { ...S, [f]: S[f].replace(de, () => vers) }, false); } }
  }
  vrai.fermer(); if (!lecons.length) ko.push("aucune leçon de Java dans la page");
  console.log("Le vrai JDK : " + comptes.exemples + " exemples, " + comptes.ateliers + " ateliers, " + comptes.fautes + " fautes prévues");

  if (!process.env.SANS_PAGE && lecons.length) {                                                              // le même travail, par le moteur que la personne utilise
    const { demander, evenements, fermer } = await require("./_chrome.js").piloter(), { targetId } = await demander("Target.createTarget", { url: "about:blank" }), { sessionId } = await demander("Target.attachToTarget", { targetId, flatten: true });
    const dire = async expression => { const r = await demander("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }, sessionId); if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text).slice(0, 600)); return r.result.value; };
    await demander("Page.enable", {}, sessionId); const chargee = new Promise(ok => evenements.set(sessionId, n => { if (n === "Page.loadEventFired") ok(); }));
    await demander("Page.navigate", { url: pathToFileURL(path.join(__dirname, "index.html")).href }, sessionId); await chargee;                                     // une page du site, ouverte comme par un double-clic
    await dire("new Promise((ok, non) => { const s = document.createElement('script'); s.src = " + JSON.stringify(pathToFileURL(path.join(__dirname, "java.js")).href) + "; s.onload = () => ok(1); s.onerror = () => non(new Error('java.js ne se charge pas')); document.head.append(s); }).then(() => { window.affiche = " + affiche + "; window.serre = " + serre + "; window.verdict = " + verdict + "; })");
    for (const L of lecons) {
      const vus = await dire("(async () => { " + L.ecriture.replace(/^\s*var ECRITURE/, "const ECRITURE") + "; const R = []; for (const F of " + JSON.stringify(L.exemples.map(e => e.fichiers)) + ") R.push(affiche(await Java.lancer(F, 'Main.java' in F ? 'Main' : ''), F, Java)); for (const [i, F] of " + JSON.stringify(L.essais.map(e => [e.i, e.F])) + ") R.push(verdict(await Java.essayer(F, ECRITURE.items[i].atelier.buts))); return R; })()");
      L.exemples.forEach((e, i) => { comptes.programmes++; if (vus[i] !== e.vrai) ko.push(L.nom + ", exemple " + (i + 1) + " : la page affiche « " + vus[i] + " », le vrai Java « " + e.vrai + " »"); });
      L.essais.forEach((e, i) => { comptes.programmes++; const v = vus[L.exemples.length + i]; if (v !== e.v) ko.push(e.nom + " : la page juge " + v + ", le vrai Java " + e.v); });
    }
    await fermer(); console.log("Le Java de la page : " + comptes.programmes + " programmes et essais, comparés au vrai");
  }
  ko.slice(0, 40).forEach(k => console.log("   - " + k)); if (!ko.length) console.log("✅ Le Java de la page répond comme le vrai."); process.exit(ko.length ? 1 : 0);
})().catch(e => { console.error("✗ " + (e.stack || e)); process.exit(1); });
