/* Des recherches au hasard, dans la même collection avec et sans index : la réponse doit être la même. Rend [nombre de recherches, [celles qui diffèrent]]. */
"use strict";
const M = require("../../mongo.js")(require("../../mingo.js")());
module.exports = (combien, graine = 7) => {
  let g = graine; const hasard = n => { g = (g + 0x6D2B79F5) | 0; let t = Math.imul(g ^ (g >>> 15), 1 | g); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return Math.floor(((t ^ (t >>> 14)) >>> 0) / 4294967296 * n); }, un = L => L[hasard(L.length)], jour = (m, j) => new Date(Date.UTC(2026, m, j));
  const CHAMPS = ["a", "b", "c", "t", "n"], docs = Array.from({ length: 60 }, (_, i) => ({ _id: i, a: hasard(5), b: un(["x", "y", "z", "Été"]), c: jour(hasard(6), 1 + hasard(5)), t: Array.from({ length: hasard(4) }, () => un(["p", "q", "r"])), ...(hasard(5) ? { n: hasard(9) - 4 } : {}) }));
  const condition = { a: () => un([hasard(5), { $in: [hasard(5), hasard(5), hasard(5)] }, { $gte: hasard(5) }, { $gt: hasard(5), $lt: hasard(6) }, { $lte: hasard(5) }, { $ne: hasard(5) }]), b: () => un(["x", { $in: ["z", "x"] }, { $gte: "y" }, /^y/, /^É/]), c: () => un([jour(hasard(6), 1), { $gte: jour(hasard(6), 1) }, { $gte: jour(1, 1), $lt: jour(4, 3) }]), t: () => un(["p", { $in: ["q", "r"] }, { $all: ["p", "q"] }, { $size: 2 }]), n: () => un([hasard(9) - 4, { $gte: 0 }, { $exists: true }, { $exists: false }, null, { $in: [1, 2, null] }]) };
  const mal = []; let n = 0;
  while (n < combien) {
    const db = M.Serveur({}).coquille("essai").base(), avec = db.getCollection("avec"), sans = db.getCollection("sans"); avec.insertMany(docs); sans.insertMany(docs);
    for (let i = 1 + hasard(2); i; i--) try { avec.createIndex(Object.fromEntries(Array.from({ length: 1 + hasard(3) }, () => [un(CHAMPS), un([1, -1])]))); } catch { /* le même index, une seconde fois */ }
    for (let i = 0; i < 5; i++, n++) {
      const f = {}; for (let j = hasard(4); j; j--) { const c = un(CHAMPS); f[c] = condition[c](); } const tri = hasard(2) ? { [un(["a", "b", "c", "n"])]: un([1, -1]), _id: 1 } : null, limite = tri && hasard(3) === 0 ? 1 + hasard(6) : 0;
      const [x, y] = [avec, sans].map(k => { let c = k.find(f); if (tri) c = c.sort(tri); if (limite) c = c.limit(limite); const L = c.toArray().map(d => d._id); return (tri ? L : L.sort((p, q) => p - q)).join(); }); if (x !== y) mal.push(JSON.stringify([f, tri, limite, avec.getIndexes().map(k => k.key)]) + " : " + x + " au lieu de " + y);
    }
  }
  return [n, mal];
};
