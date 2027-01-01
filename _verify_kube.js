#!/usr/bin/env node
/* Le cours Cloud et Kubernetes : le petit cluster de la page (kube-yaml.js, kube-champs.js, kube-cluster.js, kube-ctl.js, kube.js) et un vrai.
   Usage : node _verify_kube.js [NN…]           ce que montrent les leçons est ce que la page répond ; dans chaque atelier, le départ perd, chaque faute prévue perd, la solution gagne,
                                                sans conseil. Puis le même travail dans Chrome, avec l'ouvrier que la personne utilise. SANS_PAGE=1 : sans Chrome
           node _verify_kube.js --vrai [NN…]    les exemples et les solutions, puis _outils/kube/essais/*.sh, tapés dans un vrai Kubernetes à trois machines (kind, avec Docker). KUBE_VRAI : un cluster déjà là.
                                                Sans rien de plus : ce qui tient dans un namespace, plusieurs à la fois. Ce qui touche aux machines ou à tout le cluster se joue seul : --machines, les leçons ;
                                                --essais, les essais ; --pannes, ce qui arrête une machine
           node _verify_kube.js --cloud-init    la leçon 3 : ce que le vrai « cloud-init schema » dit de chaque fichier, les bons et les mauvais
           node _verify_kube.js --ecrire        refait cours-kubernetes/billetterie.js depuis billetterie.mjs */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), { pathToFileURL } = require("url"), Espace = require("./_outils/kube/espace.js"), O = Espace(), Kube = require("./kube.js"), args = process.argv.slice(2), choisis = args.filter(a => /^\d+$/.test(a)), COURS = path.join(__dirname, "cours-kubernetes"), ESSAIS = path.join(__dirname, "_outils/kube/essais");
const clair = s => s.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&"), ko = [], comptes = { exemples: 0, ports: 0, ateliers: 0, fautes: 0, joues: 0 };
const ENTEXTE = "/* billetterie.mjs, en texte, pour que la page la fasse tourner sans la télécharger. Refait par : node _verify_kube.js --ecrire */\nvar BILLETTERIE = " + JSON.stringify(Espace.APPLICATION) + ";\n", FICHIER = path.join(COURS, "billetterie.js");
/* Les exemples et les ateliers de chaque leçon : { nom, exemples: [{ F, x, montre }], ateliers: [{ id, F, S, a, buts, faux }] }. */
const LECONS = fs.readdirSync(COURS).filter(f => /^lecon\d+\.html$/.test(f) && (!choisis.length || choisis.includes(f.slice(5, 7)))).sort().map(f => {
  const w = vm.createContext({}), scripts = [...fs.readFileSync(path.join(COURS, f), "utf8").matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]); scripts.forEach(s => vm.runInContext(s, w));
  const exemples = [w.DAY.theory, w.DAY.final.intro, w.DAY.final.solution].flatMap(t => t.split('<div class="exemple"').slice(1)).filter(t => /^[^>]*"kube"/.test(t)).map(t => ({ F: Object.fromEntries([...t.matchAll(/<pre class="pseudo" data-f="([^"]+)"([^>]*)>([\s\S]*?)<\/pre>/g)].map(m => [m[1], clair((m[2].match(/data-tout="([^"]*)"/) || [0, m[3]])[1])])), x: JSON.parse(clair(t.match(/data-regle='([^']*)'/)[1])).kube, montre: [...t.matchAll(/<pre class="at-terminal[^"]*">([\s\S]*?)<\/pre>/g)].map(m => clair(m[1])), ports: t.match(/<figure class="kb-port">[\s\S]*?<\/figure>/g) || [], panne: /data-panne/.test(t) }));
  return { nom: f.slice(5, 7), theorie: clair(w.DAY.theory), exemples, ateliers: w.ECRITURE.items.map((y, i) => ({ y, i })).filter(({ y }) => y.atelier && y.atelier.kube).map(({ y, i }) => ({ id: y.id, i, a: y.atelier, vrai: y.vrai, F: y.atelier.depart, S: { ...y.atelier.depart, ...y.solution } })) };
});
const texte = L => L.map(l => (l.genre === "attention" ? "⚠ " : "") + l.texte + "\n" + (l.aide ? l.aide + "\n" : "")).join(""), verdict = r => r.boucle ? "sans fin" : r.points.map(p => p[1] ? "✓" : "✗").join("");
async function page() {
  if (fs.readFileSync(FICHIER, "utf8") !== ENTEXTE) ko.push("cours-kubernetes/billetterie.js ne dit plus la même chose que billetterie.mjs : node _verify_kube.js --ecrire");
  for (const L of LECONS) {
    for (const [i, e] of L.exemples.entries()) {
      const ici = "leçon " + L.nom + ", exemple " + (i + 1); comptes.exemples++; if (!e.montre.length) continue; const r = await O.faire({ F: e.F, x: e.x }), v = texte(r.lignes);
      if (r.lignes.some(l => l.genre === "erreur") !== e.panne) ko.push(ici + (e.panne ? " : la panne annoncée n'arrive pas" : " : une panne que la leçon n'annonce pas : " + r.lignes.filter(l => l.genre === "erreur").map(l => l.texte)[0])); if (e.montre[0] !== v) { const A = e.montre[0].split("\n"), B = v.split("\n"), k = A.findIndex((l, j) => l !== B[j]); ko.push(ici + " : la leçon montre « " + A[k] + " », la page répond « " + B[k] + " »"); } e.sortie = r.lignes.map(l => l.texte).join("\n");
      for (const f of e.ports) { comptes.ports++; if (Kube.port(r.vue, clair(f.match(/<figcaption>([\s\S]*?)<\/figcaption>/)[1])) !== f) ko.push(ici + " : le port dessiné n'est plus celui de l'exemple"); }
    }
    for (const t of L.ateliers) {
      const { a, S } = t; comptes.ateliers++; t.essais = []; const essayer = async (nom, F, gagne) => { const r = await O.faire({ F, x: a.kube, buts: a.buts }), v = verdict(r); t.essais.push({ nom, F, v, sortie: r.lignes.map(l => l.texte).join("\n") }); if (/^✓+$/.test(v) !== gagne) ko.push(t.id + " : " + nom + (gagne ? " perd : " + r.points.filter(p => !p[1]).map(p => p[0]).join(" ; ") : " gagne")); return r; };
      await essayer("le départ", t.F, false); const r = await essayer("la solution", S, true); r.lignes.filter(l => l.genre === "attention" || l.genre === "erreur" && !a.kube.erreur).forEach(l => ko.push(t.id + " : la solution fait dire « " + l.texte + " »"));
      for (const [f, de, vers] of a.faux) { comptes.fautes++; if ((S[f] || "").split(de).length !== 2) { ko.push(t.id + " : où placer « " + de + " » ?"); continue; } await essayer("la faute « " + de.slice(0, 50) + " » → « " + vers.slice(0, 50) + " »", { ...S, [f]: S[f].replace(de, () => vers) }, false); }
    }
  }
  if (!LECONS.length) ko.push("aucune leçon"); console.log("La page : " + comptes.exemples + " exemples, " + comptes.ports + " ports dessinés, " + comptes.ateliers + " ateliers, " + comptes.fautes + " fautes prévues"); if (process.env.SANS_PAGE) return;
  const { demander, evenements, fermer } = await require("./_chrome.js").piloter(), { targetId } = await demander("Target.createTarget", { url: "about:blank" }), { sessionId } = await demander("Target.attachToTarget", { targetId, flatten: true });
  const dire = async expression => { const r = await demander("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }, sessionId); if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text).slice(0, 600)); return r.result.value; };
  await demander("Page.enable", {}, sessionId);
  for (const L of LECONS) if (L.exemples.length || L.ateliers.length) {                                      // chaque leçon, ouverte comme par un double-clic
    const chargee = new Promise(ok => evenements.set(sessionId, n => { if (n === "Page.loadEventFired") ok(); })); await demander("Page.navigate", { url: pathToFileURL(path.join(COURS, "lecon" + L.nom + ".html")).href }, sessionId); await chargee;
    const essais = [...L.exemples.filter(e => e.montre.length).map((e, i) => ({ nom: "leçon " + L.nom + ", exemple " + (i + 1), F: e.F, x: e.x, sortie: e.sortie, v: "" })), ...L.ateliers.flatMap(t => t.essais.map(e => ({ ...e, nom: t.id + ", " + e.nom, i: t.i })))];
    const vus = await dire("(async () => { const R = []; for (const { F, x, i } of " + JSON.stringify(essais.map(({ F, x, i }) => ({ F, x, i }))) + ") { const a = i === undefined ? { kube: x, buts: [] } : ECRITURE.items[i].atelier, r = await Kube.essayer(F, a); R.push([r.points.map(p => p[1] ? '✓' : '✗').join(''), (r.lignes || []).map(l => l.texte).join('\\n')]); } return R; })()");
    essais.forEach((e, i) => { comptes.joues++; if (vus[i][0] !== e.v) ko.push(e.nom + " : dans Chrome, le verdict est " + vus[i][0] + " au lieu de " + e.v); else if (vus[i][1] !== e.sortie) ko.push(e.nom + " : dans Chrome, la réponse est différente"); });
  }
  await fermer(); console.log("Dans Chrome : " + comptes.joues + " exemples et essais rejoués");
}
/* Ce qui touche aux machines, ou à tout le cluster, se joue seul. */
const SEUL = /\b(drain|cordon|uncordon|taint|docker)\b|\bnodes?\b|\bnamespaces?\b|\bns\b|kubectl[^|\n]*\s-A\b|--all-namespaces|\s-n\s|clusterrole|ClusterRole|kube-system|kind: Namespace|namespace:/;
async function vrai() {
  const B = require("./_outils/kube/banc.js"), CAS = [], cas = async (nom, F, x, avant) => { const { terminal = "", ...reste } = F, zz = /\bzz\b/.test(terminal + JSON.stringify(reste)), pour = t => zz ? t.replace(/\bzz\b/g, "default") : t, r = await O.faire({ F: { terminal: pour(terminal), ...Object.fromEntries(Object.entries(reste).map(([f, t]) => [f, pour(t)])) }, x: { ...x, brut: true, sansConseil: true } }); CAS.push({ nom, hasard: x.hasard, F: { ...x.caches, ...reste }, avant: (x.avant || "").split("\n").filter(Boolean), L: r.brut.map(l => ({ ...l, commande: zz ? l.commande.replace(/\bdefault\b/g, "zz") : l.commande })), seul: !zz && SEUL.test(terminal + "\n" + Object.values({ ...x.caches, ...reste }).join("\n") + "\n" + (x.avant || "")) }); };
  for (const L of LECONS) { for (const [i, e] of L.exemples.entries()) if (e.montre.length && !e.x.fiche && !e.x.machine && !e.x.charge) await cas("leçon " + L.nom + ", exemple " + (i + 1), e.F, e.x); for (const t of L.ateliers) if (!t.a.kube.fiche && !t.a.kube.machine && !t.a.kube.charge) await cas(t.id + ", la solution", t.S, t.a.kube); }
  const filtre = process.env.ESSAIS && new RegExp(process.env.ESSAIS); if (!choisis.length) for (const f of fs.readdirSync(ESSAIS).filter(f => /\.sh$/.test(f)).sort()) { const { texte: t, F } = B.lireEssai(fs.readFileSync(path.join(ESSAIS, f), "utf8")); await cas("essai " + f.slice(0, -3), { ...F, terminal: t }, {}); }
  const part = ["machines", "essais", "pannes"].find(p => args.includes("--" + p)) || "", moi = CAS.filter(c => (!c.seul ? "" : /^\s*docker (stop|start|pause|unpause)/m.test(c.L.map(l => l.commande).join("\n")) ? "pannes" : /^essai /.test(c.nom) ? "essais" : "machines") === part && (!filtre || filtre.test(c.nom))); await B.ouvrir(); const r = await B.comparer(moi, { dire: t => { console.log("   - " + t); ko.push(t.split("\n")[0]); } }); console.log("Le vrai Kubernetes : " + r.essais + " essais, " + r.commandes + " commandes, dont " + r.bons + " réponses pareilles");
}
async function cloudInit() {
  const D = fs.mkdtempSync(path.join(require("os").tmpdir(), "machine-")); let n = 0;
  for (const L of LECONS) for (const [nom, x, ...T] of [...L.exemples.map((e, i) => ["leçon " + L.nom + ", exemple " + (i + 1), e.x, e.F]), ...L.ateliers.map(t => [t.id, t.a.kube, t.F, t.S, ...t.a.faux.map(([f, de, vers]) => ({ ...t.S, [f]: t.S[f].replace(de, () => vers) }))])]) if (x.machine) for (const F of T) {
    fs.writeFileSync(path.join(D, x.machine), F[x.machine]); const r = require("child_process").spawnSync("cloud-init", ["schema", "-c", x.machine], { cwd: D, encoding: "utf8" }), dit = (r.stdout + r.stderr).replace(/^\d{4}-.*\[WARNING\].*\n?/gm, "").trim(), ici = (await O.faire({ F, x })).lignes[1].texte.trim(); n++; if (dit !== ici) ko.push(nom + " : cloud-init dit « " + dit + " », la page « " + ici + " »");
  }
  fs.rmSync(D, { recursive: true }); if (!n) ko.push("aucun fichier de machine"); console.log("cloud-init : " + n + " fichiers relus");
}
if (require.main === module) (async () => {
  if (args.includes("--ecrire")) { fs.writeFileSync(FICHIER, ENTEXTE); console.log("cours-kubernetes/billetterie.js est refait."); return; } if (args.includes("--cloud-init")) await cloudInit(); else if (args.includes("--vrai")) await vrai(); else await page();
  ko.slice(0, 80).forEach(k => console.log("   - " + k)); if (ko.length > 80) console.log("   … et " + (ko.length - 80) + " de plus"); if (!ko.length) console.log("✅ " + (args.includes("--vrai") || args.includes("--cloud-init") ? "Le cluster de la page répond comme un vrai." : "Ce que montrent les leçons est ce que la page répond.")); process.exit(ko.length ? 1 : 0);
})().catch(e => { ko.slice(0, 40).forEach(k => console.log("   - " + k)); console.error("✗ " + (e.stack || e)); process.exit(1); });
