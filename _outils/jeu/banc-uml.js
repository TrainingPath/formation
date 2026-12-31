/* Donne au vrai PlantUML les plans que la page vient de lire, et dit ce qu'il y comprend autrement (BancUml.java). Les machines à états, elles, sont rejouées par sismic,
   une bibliothèque Python qui n'est faite que pour cela (banc-etats.py) : mêmes évènements, même état, mêmes actions, dans le même ordre.
   Entrée : [[où, { texte, file }], …] en JSON. Sortie : les écarts, en JSON. Code 3 : pas de PlantUML, ou pas de sismic ici. */
"use strict";
const { spawnSync } = require("child_process"), fs = require("fs"), path = require("path"), Uml = require("../../uml.js");
const JAR = process.env.PLANTUML || "";
if (!fs.existsSync(JAR) || spawnSync("python3", ["-c", "import sismic"]).status !== 0) process.exit(3);

const plans = JSON.parse(fs.readFileSync(0, "utf8")), lance = (c, a, input) => { const r = spawnSync(c, a, { input, encoding: "utf8", maxBuffer: 1 << 28 }); if (r.status !== 0) throw new Error(c + " : " + r.stderr); return r.stdout; };
const ras = s => String(s || "").replace(/\{.*?\}|[«»<>\s"]/g, "").toLowerCase(), deux = (a, b) => [a, b].sort().join(" = ");

/* Ce que dit PlantUML, et ce qu'on y a lu : les mêmes phrases, pour comparer. */
function sien(lignes, genre) {
  const l = lignes.map(x => x.split("\t")), etats = genre === "StateDiagram", liens = l.filter(x => x[0] === "lien").map(([, a, ma, da, trait, b, mb, db, dit]) => ({ a: [a, ma, da], b: [b, mb, db], trait, dit })), points = {};
  liens.forEach(x => ["a", "b"].forEach(c => { if (/^apoint\d+$/.test(x[c][0])) (points[x[c][0]] = points[x[c][0]] || []).push([x, x[c === "a" ? "b" : "a"]]); }));
  const phrase = (a, b, trait, dit) => trait + " " + deux(a.map(ras).join(","), b.map(ras).join(",")) + " : " + ras(dit), sortie = [];
  for (const x of liens) if (![x.a[0], x.b[0]].some(n => n in points)) sortie.push(etats ? [x.a[0], x.b[0]].map(n => ras(n.replace(/^\*(start|end)(\*.*)?$/, "[*]").replace(/^\*historical\*(.*)$/, "$1[h]").replace(/^\*deephistory\*(.*)$/, "$1[h*]"))).join(" → ") + " : " + ras(x.dit) : phrase(x.a, x.b, x.trait, x.dit));
  for (const p in points) { const plein = points[p].filter(([x]) => x.trait === "plein"), c = points[p].find(([x]) => x.trait === "points"); sortie.push(phrase(plein[0][1], plein[1][1], "plein", plein.map(([x]) => x.dit).join("")), "porte " + ras(c[1][0]) + " : " + plein.map(([, b]) => ras(b[0])).sort()); }
  l.filter(x => x[0] === "membre").forEach(([, c, vis, quoi, dit]) => sortie.push("membre " + ras(c) + " " + ({ PRI: "-", PUB: "+", PRO: "#", PAC: "~" }[vis.slice(0, 3)] || "") + quoi + ras(dit.replace(/\s*[:=(].*$/s, "")) + (/\(/.test(dit) ? "()" : "")));
  l.filter(x => x[0] === "message").forEach(([, a, b, t, dit]) => sortie.push([ras(a), ras(b), t, ras(dit)].join(" ")));
  return genre === "SequenceDiagram" ? sortie : sortie.sort();
}
function notre(texte, genre) {
  if (genre === "SequenceDiagram") { const tous = c => c.flatMap(n => n.parts ? n.parts.flatMap(p => tous(p.corps)) : /^(appel|file|retour)$/.test(n.t) ? [[ras(n.de), ras(n.a), n.t, ras(n.dit)].join(" ")] : []); return tous(Uml.sequence(texte).corps); }
  if (genre === "StateDiagram") { const { E, T } = Uml.etats(texte), dit = t => ras((t.evt + (t.garde ? "[" + t.garde + "]" : "") + (t.effet ? "/" + t.effet : ""))); return [...Object.values(E).flatMap(e => e.departs.map(d => "[*] → " + ras(d) + " : ")), ...T.map(t => ras(t.de) + " → " + ras(t.vers) + (t.hist ? "[" + t.hist.toLowerCase() + "]" : "") + " : " + dit(t))].sort(); }
  const { elements, liens } = Uml.structure(texte), deco = { compo: "COMPOSITION", agreg: "AGGREGATION" }, mots = l => [l.stereo, l.si && !/¤/.test(texte) && l.ligne.includes("[" + l.si + "]") ? "[" + l.si + "]" : "", l.nom].join(""), phrase = (a, b, trait, dit) => trait + " " + deux(a.map(ras).join(","), b.map(ras).join(",")) + " : " + ras(dit);
  return [...liens.flatMap(l => l.sorte === "porte" ? ["porte " + ras(l.de) + " : " + l.vers.map(ras).sort(), ...(liens.some(x => x.sorte === "relie" && x.bouts.every(b => l.vers.includes(b.id))) ? [] : [phrase(...l.vers.map(v => [v, "", "NONE"]), "plein", "")])]      // sans trait entre les deux, PlantUML en met un ; la page, elle, le réclame
     : l.sorte === "relie" ? [phrase(...l.bouts.map((b, i) => [b.id, b.mult + b.role, deco[b.tout] || (l.va[1 - i] && !l.va[i] ? "ARROW" : "NONE")]), l.pointille ? "points" : "plein", mots(l))]
    : [phrase([l.vers, "", l.sorte === "depend" ? "ARROW" : "EXTENDS"], [l.de, "", "NONE"], l.sorte === "herite" ? "plein" : "points", mots(l))]),
    ...elements.filter(e => /class|interface|object/.test(e.genre)).flatMap(e => e.membres.map(m => "membre " + ras(e.id) + " " + (m.vis || "") + (m.statique ? "static" : m.abstrait ? "abstract" : "") + (m.derive ? "/" : "") + ras(m.nom) + (m.op ? "()" : "")))].sort();
}

const ecarts = [], vus = lance("java", ["-Djava.awt.headless=true", "-cp", JAR, path.join(__dirname, "BancUml.java")], plans.map(([, p]) => p.texte.replace(/^@(start|end)uml.*$/gm, "")).join("\n¶\n")).split(/^# /m).slice(1), machines = [];
plans.forEach(([ou, p], i) => {
  const [genre, ...lignes] = vus[i].trimEnd().split("\n"); if (/Error|rien/.test(genre)) return ecarts.push([ou, "PlantUML refuse ce plan :\n" + p.texte]);
  if (/^(State|Sequence|Class|Description)Diagram$/.test(genre)) { const a = sien(lignes, genre).join("\n"), b = notre(p.texte, genre).join("\n"); if (a !== b) ecarts.push([ou, "PlantUML lit autre chose (" + genre + ").\n" + p.texte + "\n     ici : " + b.replace(/\n/g, " ¶ ") + "\n     lui : " + a.replace(/\n/g, " ¶ ")]); }
  if (genre === "StateDiagram" && p.file[0].arrive !== undefined) machines.push([ou, { ...Uml.etats(p.texte), file: p.file }, Uml.passer(p.texte, p).lignes.map(l => l.slice(1).join(" | "))]);
});
if (machines.length) JSON.parse(lance("python3", ["-I", path.join(__dirname, "banc-etats.py")], JSON.stringify(machines.map(m => m[1])))).forEach((r, i) => { const [ou, , nous] = machines[i]; if (r.join("\n") !== nous.join("\n")) ecarts.push([ou, "sismic ne joue pas pareil.\n     ici : " + nous.join(" ¶ ") + "\n     lui : " + r.join(" ¶ ")]); });
console.log(JSON.stringify(ecarts));
