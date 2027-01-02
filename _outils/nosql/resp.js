/* Parler à un vrai Redis sans bibliothèque : son protocole tient en trente lignes. Les réponses sont celles de redis.js : Statut, Erreur, nombre, texte, null, liste. */
"use strict";
const net = require("net");
module.exports = (R, port = 6379) => new Promise((ok, non) => {
  const s = net.connect(port, "127.0.0.1"), file = [], c = { recus: [] }; let b = Buffer.alloc(0);
  const lire = i => { const f = b.indexOf("\r\n", i); if (f < 0) return null; const t = String.fromCharCode(b[i]), l = b.toString("utf8", i + 1, f), n = f + 2;
    if (t === "+") return [new R.Statut(l), n]; if (t === "-") return [new R.Erreur(l), n]; if (t === ":") return [Number(l), n]; if (t === "$") { if (l === "-1") return [null, n]; return b.length < n + +l + 2 ? null : [b.toString("utf8", n, n + +l), n + +l + 2]; }
    if (l === "-1") return [null, n]; const L = []; let p = n; for (let k = 0; k < +l; k++) { const r = lire(p); if (!r) return null; L.push(r[0]); p = r[1]; } return [L, p]; };
  s.on("data", d => { b = Buffer.concat([b, d]); for (let r; b.length && (r = lire(0));) { b = b.subarray(r[1]); if (Array.isArray(r[0]) && /^p?message$/.test(r[0][0])) c.recus.push(r[0]); else { const a = file[0]; a.R.push(r[0]); if (a.R.length === a.n) { file.shift(); a.f(a.n === 1 ? a.R[0] : a.R); } } } });
  c.envoyer = (mots, n = 1) => new Promise(f => { file.push({ f, n, R: [] });                       // n : SUBSCRIBE a b répond deux fois
    s.write("*" + mots.length + "\r\n" + mots.map(m => "$" + Buffer.byteLength(m) + "\r\n" + m + "\r\n").join("")); }); c.fermer = () => s.end();
  s.on("connect", () => ok(c)); s.on("error", non);
});
