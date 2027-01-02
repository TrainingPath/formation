/* ===== Un petit MongoDB, dans la page =====
   Il répond comme mongosh et MongoDB 9 : mêmes documents, même présentation, mêmes messages d'erreur, sans réseau. mingo.js lit les
   filtres et les agrégations ; le reste est ici : ranger, vérifier, indexer, planifier, afficher. Les données sont toutes petites.
   À chaque vérification, _outils/nosql/banc.js joue les mêmes ordres sur un vrai MongoDB, et compare.

     const S = MONGO(MINGO()).Serveur({ maintenant: () => Date.now() }), C = S.coquille("carnet");
     C.jouer('db.notes.insertOne({ _id: 1 })')  →  [{ ordre, sortie, valeur }], ou { ordre, erreur } s'il refuse.

   Sommaire : 1. les types — 2. afficher — 3. les refus — 4. comparer, copier — 5. chercher — 6. choisir les champs — 7. modifier
              — 8. le tapis roulant — 9. les règles de validation — 10. les index et le plan — 11. les collections — 12. les transactions
              — 13. la coquille mongosh — 14. le pilote, pour une application */
var MONGO = function (mingo) {
  "use strict";

  /* ---------- 1. les types que JavaScript n'a pas ---------- */
  let compteur = 0, horloge = () => Date.now();
  const hexa = (n, l) => n.toString(16).padStart(l, "0");
  function ObjectId(h) {
    if (!(this instanceof ObjectId)) return new ObjectId(h);
    if (h === undefined) h = hexa(Math.floor(horloge() / 1000), 8) + "7a3f0c5e91" + hexa(++compteur, 6); else if (h instanceof ObjectId) h = String(h);
    if (typeof h !== "string" || !/^[0-9a-f]{24}$/i.test(h)) throw Object.assign(new Error("input must be a 24 character hex string, 12 byte Uint8Array, or an integer"), { name: "BSONError" });
    Object.defineProperty(this, "h", { value: h.toLowerCase() });
  }
  Object.assign(ObjectId.prototype, { toString() { return this.h; }, toHexString() { return this.h; }, toJSON() { return this.h; }, equals(o) { return !!o && String(o) === this.h; }, getTimestamp() { return new Date(parseInt(this.h.slice(0, 8), 16) * 1000); } });
  ObjectId.isValid = h => h instanceof ObjectId || /^[0-9a-f]{24}$/i.test(String(h));
  const nombreBson = (nom, forme) => { const F = function (v) { if (!(this instanceof F)) return new F(v); const t = String(v); if (!forme.test(t)) throw Object.assign(new Error(t + " is not a valid " + nom + " string"), { name: "BSONError" }); Object.defineProperty(this, "v", { value: t }); }; Object.defineProperty(F, "name", { value: nom === "Long" ? "long" : "decimal" }); Object.assign(F.prototype, { toString() { return this.v; }, toNumber() { return +this.v; }, valueOf() { return +this.v; }, nomBson: nom }); return F; };
  const Long = nombreBson("Long", /^-?\d+$/), Decimal128 = nombreBson("Decimal128", /^-?\d+(\.\d+)?$/);
  const estObjet = v => !!v && typeof v === "object" && (Object.getPrototypeOf(v) === Object.prototype || Object.getPrototypeOf(v) === null);
  const entier = v => Number.isInteger(v) && Math.abs(v) <= 2147483647 && !Object.is(v, -0);
  const type = v => v === undefined ? "missing" : v === null ? "null" : typeof v === "string" ? "string" : typeof v === "boolean" ? "bool" : typeof v === "number" ? (entier(v) ? "int" : "double") : typeof v === "function" ? "javascript" : Array.isArray(v) ? "array" : v instanceof Date ? "date" : v instanceof ObjectId ? "objectId" : v instanceof Long ? "long" : v instanceof Decimal128 ? "decimal" : v instanceof RegExp ? "regex" : "object";

  /* ---------- 2. afficher, avec les règles de mise en page de Node, que mongosh suit ---------- */
  const NOM = /^[a-zA-Z_][a-zA-Z_0-9]*$/, SPECIAUX = { "\n": "\\n", "\t": "\\t", "\r": "\\r", "\b": "\\b", "\f": "\\f", "\v": "\\v", "\\": "\\\\" };
  const guillemets = s => { const q = !s.includes("'") ? "'" : !s.includes('"') ? '"' : !s.includes("`") && !s.includes("${") ? "`" : "'"; return q + s.replace(/[\x00-\x1f\\\x7f]/g, c => SPECIAUX[c] || "\\x" + hexa(c.charCodeAt(0), 2).toUpperCase()).replace(q === "'" ? /'/g : /(?!)/g, "\\'") + q; };
  function inspecter(valeur, { largeur = 80, profond = 6, serre = 3 } = {}) {
    const x = { marge: 0, niveau: 0 };
    const tenir = (L, debut) => { let t = L.length + debut; return t + L.length <= largeur && L.every(s => (t += s.length) <= largeur); };
    function ranger(L, v) {                                                                                   // plus de six éléments : en colonnes, comme un tableau
      let total = 0, max = 0; const l = L.map(s => { total += s.length + 2; max = Math.max(max, s.length); return s.length; }), un = max + 2;
      if (!(un * 3 + x.marge < largeur && (total / un > 5 || max <= 6))) return L;
      const biais = Math.max(un - 3 - Math.sqrt(un - total / L.length), 1), col = Math.min(Math.round(Math.sqrt(2.5 * biais * L.length) / biais), Math.floor((largeur - x.marge) / un), serre * 4, 15); if (col <= 1) return L;
      const larges = Array.from({ length: col }, (_, i) => { let m = 0; for (let j = i; j < L.length; j += col) m = Math.max(m, l[j]); return m + 2; }), droite = v.every(y => typeof y === "number"), R = [];
      for (let i = 0; i < L.length; i += col) { const fin = Math.min(i + col, L.length); let s = "", j = i; for (; j < fin - 1; j++) s += droite ? (L[j] + ", ").padStart(larges[j - i]) : (L[j] + ", ").padEnd(larges[j - i]); R.push(s + (droite ? L[j].padStart(larges[j - i] - 2) : L[j])); }
      return R;
    }
    function dire(v, niveau) {
      if (typeof v === "string") return v.length > 16 && v.length > largeur - x.marge - 4 && /\n./.test(v) ? v.split(/(?<=\n)/).map(guillemets).join(" +\n" + " ".repeat(x.marge + 2)) : guillemets(v);
      if (v === null || typeof v !== "object" && typeof v !== "function") return Object.is(v, -0) ? "-0" : typeof v === "bigint" ? v + "n" : String(v);
      if (typeof v === "function") return "[Function" + (v.name ? ": " + v.name : " (anonymous)") + "]";
      if (v instanceof Date) return isNaN(v) ? "Invalid Date" : "ISODate('" + v.toISOString() + "')"; if (v instanceof ObjectId) return "ObjectId('" + v.h + "')"; if (v.nomBson) return v.nomBson + "('" + v.v + "')";
      if (v instanceof RegExp) return String(v); if (v instanceof Error) return v.stack && !v.code ? "[" + v.name + ": " + v.message + "]" : v.name + ": " + v.message;
      const liste = Array.isArray(v), cles = Object.keys(v), nom = liste || estObjet(v) ? "" : (v.constructor && v.constructor.name || "Object") + " "; if (niveau > profond) return "[" + (liste ? "Array" : (nom || "Object ").trim()) + "]"; if (!cles.length) return nom + (liste ? "[]" : "{}");
      x.niveau = niveau; let L = cles.map(c => { x.marge += 2; const s = dire(v[c], niveau + 1); x.marge -= 2; return liste ? s : (NOM.test(c) ? c : guillemets(c)) + ": " + s; });
      const [o, f] = liste ? ["[", "]"] : ["{", "}"], n = L.length; if (serre && liste && n > 6) L = ranger(L, v);
      if (serre && x.niveau - niveau < serre && n === L.length && tenir(L, L.length + x.marge + nom.length + 11)) { const j = L.join(", "); if (!j.includes("\n")) return nom + o + " " + j + " " + f; }
      const m = "\n" + " ".repeat(x.marge); return nom + o + m + "  " + L.join("," + m + "  ") + m + f;
    }
    return dire(valeur, 0);
  }

  /* ---------- 3. les refus ---------- */
  class Refus extends Error { constructor(nom, message, plus) { super(message); this.name = nom; Object.assign(this, plus); } }
  const CODES = { 2: "BadValue", 9: "FailedToParse", 14: "TypeMismatch", 26: "NamespaceNotFound", 27: "IndexNotFound", 48: "NamespaceExists", 67: "CannotCreateIndex", 72: "InvalidOptions", 85: "IndexOptionsConflict", 11: "UserNotFound", 31: "RoleNotFound", 112: "WriteConflict", 291: "NoQueryExecutionPlans", 11000: "DuplicateKey", 121: "DocumentValidationFailure" };
  const refuser = (code, message, plus) => { throw new Refus("MongoServerError", message, { code, codeName: CODES[code] || "Location" + code, ...plus }); };           // une commande refusée : le nom du code se lit entre crochets
  const ecrit = (code, message, plus) => { throw new Refus("MongoServerError", message, { code, ...plus }); };                                                       // une écriture refusée : sans lui
  const client = message => { throw new Refus("MongoInvalidArgumentError", message); };                                                                              // le pilote refuse avant d'envoyer
  const manque = (n, ou) => { throw new Refus("MongoshInvalidInputError", "[COMMON-10001] Missing required argument at position " + n + " (" + ou + ")"); };
  const uuid = (debut, n) => Object.assign(Object.create({ nomBson: "UUID" }), { v: debut + hexa(n, 12) });
  const court = v => v && v.nomBson === "UUID" ? 'UUID("' + v.v + '")' : typeof v === "string" ? '"' + v + '"' : v instanceof ObjectId ? "ObjectId('" + v + "')" : v instanceof Date ? "new Date(" + +v + ")" : Array.isArray(v) ? "[ " + v.map(court).join(", ") + " ]" : estObjet(v) ? "{ " + Object.entries(v).map(([c, w]) => c + ": " + court(w)).join(", ") + " }" : String(v), serree = v => court(v).replace(/^\{ | \}$/g, m => m.trim());

  /* ---------- 4. comparer, copier, suivre un chemin ---------- */
  const copier = v => v === undefined ? null : Array.isArray(v) ? v.map(copier) : v instanceof Date ? new Date(+v) : estObjet(v) ? Object.fromEntries(Object.entries(v).map(([c, w]) => [c, copier(w)])) : v;
  const RANG = { missing: 1, null: 1, int: 2, double: 2, long: 2, decimal: 2, string: 3, object: 4, array: 5, objectId: 7, bool: 8, date: 9, regex: 11 };
  function comparer(a, b) {
    const s = RANG[type(a)] - RANG[type(b)]; if (s) return s; const t = type(a); if (RANG[t] === 1) return 0; if (RANG[t] === 2 || t === "date" || t === "bool") return +a - +b; if (t === "string" || t === "objectId" || t === "regex") { a = String(a); b = String(b); return a < b ? -1 : a > b ? 1 : 0; }
    const L = Object.entries(a), M = Object.entries(b); for (let i = 0; i < Math.min(L.length, M.length); i++) { const r = comparer(L[i][1], M[i][1]) || (t === "object" ? comparer(L[i][0], M[i][0]) : 0); if (r) return r; } return L.length - M.length;
  }
  const pareil = (a, b) => type(a) === type(b) || RANG[type(a)] === 2 && RANG[type(b)] === 2 ? comparer(a, b) === 0 : false;
  /* Toutes les valeurs au bout d'un chemin : un tableau en route en donne plusieurs. */
  function bouts(d, chemin) { let L = [d]; for (const c of chemin.split(".")) L = L.flatMap(v => Array.isArray(v) ? (/^\d+$/.test(c) && c in v ? [v[c]] : []).concat(v.filter(estObjet).map(w => w[c])) : estObjet(v) ? [v[c]] : [undefined]); return L; }

  /* ---------- 5. chercher ---------- */
  const SUR_CHAMP = new Set("$eq $gt $gte $in $lt $lte $ne $nin $not $exists $type $mod $regex $options $all $elemMatch $size $bitsAllClear $bitsAllSet $bitsAnyClear $bitsAnySet $geoWithin $geoIntersects $near $nearSphere $maxDistance $minDistance".split(" ")), EN_HAUT = new Set("$and $or $nor $expr $jsonSchema $text $where $comment".split(" "));
  function verifier(f) {
    for (const [c, v] of Object.entries(f)) {
      if (c[0] === "$") {
        if (!EN_HAUT.has(c)) refuser(2, "unknown top level operator: " + c + ". If you have a field name that starts with a '$' symbol, consider using $getField or $setField.");
        if (/^\$(and|or|nor)$/.test(c)) { if (!Array.isArray(v)) refuser(2, c + " argument must be an array"); if (!v.length) refuser(2, "$and/$or/$nor must be a nonempty array"); v.forEach(verifier); }
      } else if (estObjet(v) && Object.keys(v)[0] && Object.keys(v)[0][0] === "$") for (const [o, w] of Object.entries(v)) {
        if (!SUR_CHAMP.has(o)) refuser(2, "unknown operator: " + o); if (/^\$n?in$/.test(o) && !Array.isArray(w)) refuser(2, o + " needs an array"); if (o === "$all" && !Array.isArray(w)) refuser(2, "$all needs an array");
        if (o === "$elemMatch") { if (!estObjet(w)) refuser(2, "$elemMatch needs an Object"); if (!Object.keys(w).some(k => SUR_CHAMP.has(k))) verifier(w); } if (o === "$not" && !(w instanceof RegExp) && !estObjet(w)) refuser(2, "$not needs a regex or a document");
        if (o === "$size" && !Number.isInteger(w)) refuser(9, "Failed to parse $size. Expected a number in: $size: " + court(w));
      }
    }
  }
  /* La Terre, ronde : mètres entre deux points, et « dedans ». MongoDB prend un rayon de 6 378 100 mètres. */
  const bornesDe = v => estObjet(v) && Object.keys(v).some(o => o[0] === "$");
  const TERRE = 6378100, rad = d => d * Math.PI / 180, point = v => Array.isArray(v) ? v : v && v.coordinates;
  const metres = (a, b) => 2 * TERRE * Math.asin(Math.sqrt(Math.sin(rad(b[1] - a[1]) / 2) ** 2 + Math.cos(rad(a[1])) * Math.cos(rad(b[1])) * Math.sin(rad(b[0] - a[0]) / 2) ** 2));
  const dedans = (p, tour) => { let d = false; for (let i = 0, j = tour.length - 1; i < tour.length; j = i++) { const [xi, yi] = tour[i], [xj, yj] = tour[j]; if (yi > p[1] !== yj > p[1] && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi) d = !d; } return d; };
  const lieu = (o, w) => { if (w.$centerSphere) { const [c, r] = w.$centerSphere; return p => metres(c, p) <= r * TERRE; } if (w.$box) { const [a, b] = w.$box; return p => p[0] >= a[0] && p[0] <= b[0] && p[1] >= a[1] && p[1] <= b[1]; } const g = w.$geometry; if (!g || g.type !== "Polygon") refuser(2, "unknown geo specifier: " + court(w)); if (String(g.coordinates[0][0]) !== String(g.coordinates[0].slice(-1)[0])) refuser(2, "Loop is not closed: " + court(g.coordinates[0])); return p => dedans(p, g.coordinates[0]); };
  const racine = m => m.normalize("NFC").toLowerCase().replace(/(?:s|x)$/, ""), mots = t => t.split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(racine);
  const ranger = c => c && new Intl.Collator(c.locale, { sensitivity: { 1: "base", 2: "accent" }[c.strength] || "variant", numeric: !!c.numericOrdering, caseFirst: c.caseFirst || "false" });
  /* Une condition sur un champ. V : ce qu'on trouve au bout du chemin. Un tableau convient si l'un de ses éléments convient. C : l'ordre des lettres demandé par collation. */
  function tient(V, o, w, C, tout) {
    const L = V.concat(V.filter(Array.isArray).flat()), eq = (a, b) => b === null ? a === null || a === undefined : a !== undefined && (C && typeof a === "string" && typeof b === "string" ? C.compare(a, b) === 0 : pareil(a, b)), motif = (r, x) => typeof x === "string" && (r.lastIndex = 0, r.test(x)), cote = f => L.some(x => x !== undefined && RANG[type(x)] === RANG[type(w)] && (w === null ? f(0) : f(C && typeof x === "string" ? C.compare(x, w) : comparer(x, w))));
    switch (o) {
      case "$eq": return w instanceof RegExp ? L.some(x => motif(w, x) || pareil(x, w)) : L.some(x => eq(x, w)); case "$ne": return !tient(V, "$eq", w, C); case "$gt": return cote(r => r > 0); case "$gte": return cote(r => r >= 0); case "$lt": return cote(r => r < 0); case "$lte": return cote(r => r <= 0);
      case "$in": return w.some(x => tient(V, "$eq", x, C)); case "$nin": return !tient(V, "$in", w, C); case "$exists": return V.some(x => x !== undefined) === !!w; case "$size": return V.some(x => Array.isArray(x) && x.length === w); case "$mod": return L.some(x => RANG[type(x)] === 2 && Math.trunc(+x) % w[0] === w[1]);
      case "$type": return [].concat(w).some(t => L.some(x => x !== undefined && bson(x, { 1: "double", 2: "string", 3: "object", 4: "array", 7: "objectId", 8: "bool", 9: "date", 10: "null", 16: "int", 18: "long", 19: "decimal" }[t] || t))); case "$regex": { const r = w instanceof RegExp ? new RegExp(w.source, tout.$options ?? w.flags) : new RegExp(w, tout.$options || ""); return L.some(x => motif(r, x)); } case "$options": case "$maxDistance": case "$minDistance": return true;
      case "$not": return !(w instanceof RegExp ? tient(V, "$eq", w, C) : Object.entries(w).every(([k, x]) => tient(V, k, x, C, w))); case "$all": return w.length > 0 && w.every(x => estObjet(x) && x.$elemMatch ? tient(V, "$elemMatch", x.$elemMatch, C) : tient(V, "$eq", x, C));
      case "$elemMatch": { const ops = Object.keys(w).some(k => SUR_CHAMP.has(k)), q = !ops && question(w, { C }); return V.some(x => Array.isArray(x) && x.some(y => ops ? Object.entries(w).every(([k, z]) => tient([y], k, z, C, w)) : (estObjet(y) || Array.isArray(y)) && q(y))); }
      default: refuser(2, "unknown operator: " + o);
    }
  }
  /* Un filtre devient une question posée à chaque document. La carte et le texte se règlent à part : f.pres, f.texte. */
  function question(filtre, o = {}) {
    verifier(filtre); const C = o.C || ranger(o.mingo && o.mingo.collation), P = []; let pres = null, texte = null;
    for (const [c, v] of Object.entries(filtre)) {
      if (c === "$text") { texte = v; continue; } if (c === "$comment") continue; if (/^\$(and|or|nor)$/.test(c)) { const Q = v.map(f => question(f, { ...o, C })); Q.forEach(q => { pres = pres || q.pres; texte = texte || q.texte; }); P.push(c === "$and" ? d => Q.every(q => q(d)) : c === "$or" ? d => Q.some(q => q(d)) : d => !Q.some(q => q(d))); continue; }
      if (c === "$expr") { P.push(d => { const r = evaluer({ v }, d, o).v; return !(r === false || r === null || r === undefined || r === 0); }); continue; } if (c === "$jsonSchema") { P.push(d => !fautes(d, v).length); continue; } if (c === "$where") { P.push(d => !!v.call(d)); continue; }
      const g = estObjet(v) && Object.keys(v).find(k => /^\$(geoWithin|geoIntersects|near|nearSphere)$/.test(k)); if (g && /near/.test(g)) { const w = v[g], centre = w.$geometry ? w.$geometry.coordinates : w; pres = { champ: c, centre, max: w.$maxDistance ?? v.$maxDistance ?? Infinity, min: w.$minDistance ?? v.$minDistance ?? 0 }; continue; }
      if (g) { const oui = lieu(g, v[g]); P.push(d => { const p = point(bouts(d, c)[0]); return !!p && oui(p); }); continue; }
      const ops = bornesDe(v) ? Object.entries(v) : [["$eq", v]]; P.push(d => { const V = bouts(d, c); return ops.every(([k, w]) => tient(V, k, w, C, v)); });
    }
    return Object.assign(d => P.every(p => p(d)), { pres, texte });
  }

  /* ---------- 6. choisir les champs ---------- */
  const calcule = v => !(v === 1 || v === true || v === 0 || v === false || typeof v === "number");
  function projection(p, etape = "find") {
    const E = Object.entries(p).filter(([, v]) => !(estObjet(v) && (v.$meta || "$slice" in v))), autres = E.filter(([c, v]) => c !== "_id" && !calcule(v)), garde = autres.length ? !!autres[0][1] : E.some(([c, v]) => c !== "_id" && calcule(v) || c === "_id" && !!v);
    autres.forEach(([c, v]) => { if (!!v !== garde) refuser(garde ? 31254 : 31253, (etape === "find" ? "" : "Invalid $project :: caused by :: ") + "Cannot do " + (garde ? "exclusion" : "inclusion") + " on field " + c + " in " + (garde ? "inclusion" : "exclusion") + " projection"); });
    const arbre = {}; Object.entries(p).forEach(([c, v]) => { if (calcule(v) && !(estObjet(v) && (v.$elemMatch || "$slice" in v))) return; let a = arbre; const m = c.split("."); m.slice(0, -1).forEach(k => { a = a[k] = estObjet(a[k]) ? a[k] : {}; }); a[m[m.length - 1]] = estObjet(v) ? v : !!v; });
    const couper = (L, s) => !Array.isArray(L) ? L : Array.isArray(s) ? L.slice(s[0], (s[0] < 0 ? L.length + s[0] : s[0]) + s[1] || undefined) : s < 0 ? L.slice(s) : L.slice(0, s);
    const tailler = (v, a, haut) => {
      if (Array.isArray(v)) return v.filter(w => !garde || estObjet(w) || Array.isArray(w)).map(w => estObjet(w) || Array.isArray(w) ? tailler(w, a) : w); if (!estObjet(v)) return v;
      const r = {}; for (const [c, w] of Object.entries(v)) { const k = haut && c === "_id" && !(c in a) ? true : a[c]; if (k === undefined) { if (!garde) r[c] = w; } else if (k === true) r[c] = w; else if (k === false) continue; else if (k.$slice !== undefined) r[c] = couper(w, k.$slice); else if (k.$elemMatch) { const q = question(k.$elemMatch), t = Array.isArray(w) && w.find(y => q(y)); if (t !== undefined && t !== false) r[c] = [t]; } else if (estObjet(w) || Array.isArray(w)) r[c] = tailler(w, k); else if (!garde) r[c] = w; } return r;
    };
    const calculs = Object.entries(p).filter(([, v]) => calcule(v) && !(estObjet(v) && (v.$meta || v.$elemMatch || "$slice" in v))), metas = Object.entries(p).filter(([, v]) => estObjet(v) && v.$meta);
    return (d, o) => { const r = tailler(d, arbre, true); if (calculs.length) { const v = evaluer(Object.fromEntries(calculs.map(([, e], i) => ["c" + i, e])), d, o); calculs.forEach(([c], i) => { if (("c" + i) in v) poser(r, c, v["c" + i]); }); } metas.forEach(([c]) => { r[c] = o.score.get(d); }); return r; };
  }
  const poser = (d, c, v) => { const m = c.split("."), f = m.pop(); for (const k of m) d = d[k] = estObjet(d[k]) || Array.isArray(d[k]) ? d[k] : {}; d[f] = v; };
  const evaluer = (e, d, o) => new mingo.Aggregator([{ $replaceWith: plier(e) }], o && o.mingo).run([d])[0];
  /* { $size: [x] } s'écrit aussi { $size: x }. */
  const UNE = new Set("$abs $ceil $floor $size $toString $toInt $toDouble $toDate $toLower $toUpper $type $isArray $first $last $not $year $month $dayOfMonth $hour $minute $second $isoDayOfWeek $dayOfWeek $dayOfYear $isoWeek $sqrt $strLenCP $objectToArray $arrayToObject $reverseArray".split(" "));
  const plier = e => Array.isArray(e) ? e.map(plier) : !estObjet(e) || "$literal" in e ? e : Object.fromEntries(Object.entries(e).map(([c, v]) => [c, UNE.has(c) && Array.isArray(v) && v.length === 1 ? plier(v[0]) : plier(v)]).map(([c, v]) => /^\$(round|trunc)$/.test(c) ? ["$function", { lang: "js", body: c === "$round" ? arrondir : tronquer, args: Array.isArray(v) ? v : [v] }] : [c, v]));
  /* 2,5 devient 2 et 3,5 devient 4 : à égalité, MongoDB choisit le nombre pair. */
  const chiffre = (x, nom) => { if (x === null || x === undefined) return false; if (RANG[type(x)] !== 2) refuser(51081, nom + " only supports numeric types, not " + type(x)); return true; }, tronquer = (x, n = 0) => chiffre(x, "$trunc") ? Math.trunc(+(+x + "e" + n)) / 10 ** n : null;
  const arrondir = (x, n = 0) => { if (!chiffre(x, "$round")) return null; if (n < 0) { const p = 10 ** -n; return arrondir(x / p) * p; } const a = Math.abs(x), t = a.toFixed(Math.min(100, n + 60)), f = t.indexOf(".") + 1 + n, pair = /^50*$/.test(t.slice(f)), bas = +t.slice(0, n ? f : f - 1); return Math.sign(x) * (pair && +t[f - (n ? 1 : 2)] % 2 === 0 ? bas : +a.toFixed(n)); };

  /* ---------- 7. modifier ---------- */
  const OPERATEURS = "$addToSet $bit $currentDate $inc $max $min $mul $pop $pull $pullAll $push $rename $set $setOnInsert $unset".split(" "), tri = L => L.sort((a, b) => /^\d+$/.test(a) && /^\d+$/.test(b) ? a - b : a < b ? -1 : a > b ? 1 : 0);
  function preparer(m, quoi = "Update") {
    if (Array.isArray(m)) return; if (!estObjet(m) || !Object.keys(m).length || !Object.keys(m).every(c => c[0] === "$")) client("Update document requires atomic operators");
    const vus = []; for (const [o, champs] of Object.entries(m)) {
      if (!OPERATEURS.includes(o)) ecrit(9, "Unknown modifier: " + o + ". Expected a valid update modifier or pipeline-style update specified as an array"); if (!estObjet(champs)) ecrit(9, "Modifiers operate on fields but we found type " + type(champs) + " instead. For example: {$mod: {<field>: ...}} not {" + o + ": " + court(champs) + "}");
      for (const [c, v] of Object.entries(champs)) { const p = vus.find(y => y === c || y.startsWith(c + ".") || c.startsWith(y + ".")); if (p) ecrit(40, "Updating the path '" + c + "' would create a conflict at '" + (p.length < c.length ? p : c) + "'"); vus.push(c); if (/^\$(inc|mul)$/.test(o) && RANG[type(v)] !== 2) ecrit(14, "Cannot " + (o === "$inc" ? "increment" : "multiply") + " with non-numeric argument: {" + c + ": " + court(v) + "}"); }
    }
  }
  /* « $ » désigne l'élément que le filtre a trouvé, « $[] » tous, « $[r] » ceux que arrayFilters décrit. */
  function chemins(d, c, filtre, filtres) {
    let L = [[d, []]]; const m = c.split(".");
    m.forEach((k, i) => { L = L.flatMap(([v, p]) => {
      if (k === "$") { const debut = m.slice(0, i).join("."), Q = Object.entries(filtre).filter(([f]) => f === debut || f.startsWith(debut + ".")), n = Array.isArray(v) ? v.findIndex(e => Q.length && Q.every(([f, w]) => f === debut ? estObjet(w) && w.$elemMatch ? question(w.$elemMatch)(e) : question({ v: w })({ v: e }) : question({ [f.slice(debut.length + 1)]: w })(estObjet(e) ? e : {}))) : -1; if (n < 0) ecrit(2, "Plan executor error during update :: caused by :: The positional operator did not find the match needed from the query."); return [[v[n], [...p, n]]]; }
      const g = k.match(/^\$\[(\w*)\]$/); if (g) { if (!Array.isArray(v)) ecrit(2, "Plan executor error during update :: caused by :: " + (v === undefined ? "The path '" + m.slice(0, i).join(".") + "' must exist in the document in order to apply array updates." : "Cannot apply array updates to non-array element " + m[i - 1] + ": " + court(v))); const F = g[1] && (filtres || []).find(f => Object.keys(f).some(y => y.split(".")[0] === g[1])); if (g[1] && !F) ecrit(2, "No array filter found for identifier '" + g[1] + "' in path '" + c + "'"); return v.map((e, n) => [e, [...p, n]]).filter(([e]) => !F || question(F)({ [g[1]]: e })); }
      return [[v === undefined || v === null || typeof v !== "object" ? undefined : v[k], [...p, k]]]; }); });
    return L.map(([, p]) => p.join("."));
  }
  function changer(avant, m, { filtre = {}, filtres, neuf = false, mingo: o } = {}) {
    const d = copier(avant), id = d._id; let r = d; const non = t => ecrit(2, "Plan executor error during update :: caused by :: " + t);
    if (Array.isArray(m)) r = agreger([d], m, { mingo: o }, null)[0];
    else {
      const simple = {}; for (const [op, champs] of Object.entries(m)) { if (op === "$setOnInsert" && !neuf) continue; const s = simple[op === "$setOnInsert" ? "$set" : op] = simple[op === "$setOnInsert" ? "$set" : op] || {}; for (const [c, v] of Object.entries(champs)) for (const p of /\$/.test(c) ? chemins(d, c, filtre, filtres) : [c]) s[p] = v; }
      for (const [op, champs] of Object.entries(simple)) for (const c of Object.keys(champs)) {
        if (c === "_id" && op !== "$setOnInsert" && !neuf && !(op === "$set" && pareil(champs[c], id))) non("Performing an update on the path '_id' would modify the immutable field '_id'"); const L = c.split("."); let v = d; for (const [i, k] of L.slice(0, -1).entries()) { v = v[k]; if (v === undefined) break; if (v === null || typeof v !== "object" || v instanceof Date) non("Cannot create field '" + L[i + 1] + "' in element {" + k + ": " + court(v) + "}"); } const la = bouts(d, c)[0];
        if (/^\$(inc|mul)$/.test(op) && la !== undefined && RANG[type(la)] !== 2) non("Cannot apply " + op + " to a value of non-numeric type. {_id: " + court(id) + "} has the field '" + L[L.length - 1] + "' of non-numeric type " + type(la));
        if (/^\$(push|addToSet|pushAll)$/.test(op) && la !== undefined && !Array.isArray(la)) non(op === "$push" ? "The field '" + c + "' must be an array but is of type " + type(la) + " in document {_id: " + court(id) + "}" : "Cannot apply $addToSet to non-array field. Field named '" + c + "' has non-array type " + type(la));
        if (/^\$(pull|pullAll)$/.test(op) && la !== undefined && !Array.isArray(la)) non("Cannot apply " + op + " to a non-array value"); if (op === "$pop" && la !== undefined && !Array.isArray(la)) non("Path '" + c + "' contains an element of non-array type '" + type(la) + "'");
        if (op === "$currentDate") { poser(d, c, new Date(horloge())); delete champs[c]; }
      }
      for (const [op, champs] of Object.entries(simple)) { if (!Object.keys(champs).length) continue; mingo.update(d, { [op]: Object.fromEntries(tri(Object.keys(champs)).map(c => [c, copier(champs[c])])) }, [], {}, { queryOptions: o }); }
      const anciens = Object.keys(avant), venus = tri(Object.keys(d).filter(c => !anciens.includes(c))); if (venus.length > 1) venus.forEach(c => { const v = d[c]; delete d[c]; d[c] = v; });          // les champs nouveaux se rangent par ordre alphabétique
    }
    if (!neuf && !pareil(r._id, avant._id)) non("Performing an update on the path '_id' would modify the immutable field '_id'"); return r;
  }

  /* ---------- 8. le tapis roulant ---------- */
  const ETAPES = new Set("$addFields $bucket $bucketAuto $count $densify $documents $facet $fill $geoNear $graphLookup $group $limit $lookup $match $merge $out $project $redact $replaceRoot $replaceWith $sample $set $setWindowFields $skip $sort $sortByCount $unionWith $unset $unwind".split(" "));
  const CUMULS = new Set("$accumulator $addToSet $avg $bottom $bottomN $count $first $firstN $last $lastN $max $maxN $median $mergeObjects $min $minN $percentile $push $stdDevPop $stdDevSamp $sum $top $topN".split(" "));
  const EXPRESSIONS = new Set("$abs $accumulator $acos $acosh $add $addToSet $allElementsTrue $and $anyElementTrue $arrayElemAt $arrayToObject $asin $atan $atan2 $avg $bitAnd $bitNot $bitOr $bitXor $bsonSize $ceil $cmp $concat $concatArrays $cond $convert $cos $dateAdd $dateDiff $dateFromParts $dateFromString $dateSubtract $dateToParts $dateToString $dateTrunc $dayOfMonth $dayOfWeek $dayOfYear $degreesToRadians $divide $eq $exp $filter $first $firstN $floor $getField $gt $gte $hour $ifNull $in $indexOfArray $indexOfBytes $indexOfCP $isArray $isNumber $isoDayOfWeek $isoWeek $isoWeekYear $last $lastN $let $literal $ln $log $log10 $lt $lte $ltrim $map $max $maxN $median $mergeObjects $meta $millisecond $min $minN $minute $mod $month $multiply $ne $not $objectToArray $or $percentile $pow $radiansToDegrees $rand $range $reduce $regexFind $regexFindAll $regexMatch $replaceAll $replaceOne $reverseArray $round $rtrim $second $setDifference $setEquals $setField $setIntersection $setIsSubset $setUnion $sin $size $slice $sortArray $split $sqrt $stdDevPop $stdDevSamp $strLenBytes $strLenCP $strcasecmp $substr $substrBytes $substrCP $subtract $sum $switch $tan $toBool $toDate $toDecimal $toDouble $toInt $toLong $toLower $toObjectId $toString $toUpper $trim $trunc $tsIncrement $tsSecond $type $unsetField $week $year $zip".split(" "));
  const inconnue = (e, dit) => { if (Array.isArray(e)) return e.forEach(x => inconnue(x, dit)); if (!estObjet(e)) return; for (const [c, v] of Object.entries(e)) { if (c === "$literal") return; if (c[0] === "$" && !EXPRESSIONS.has(c)) dit(c); inconnue(v, dit); } };
  function controler(P) {
    if (!Array.isArray(P)) refuser(14, "'pipeline' option must be specified as an array");
    P.forEach((e, n) => {
      const cles = estObjet(e) ? Object.keys(e) : []; if (!estObjet(e)) refuser(14, "Each element of the 'pipeline' array must be an object"); if (cles.length !== 1) refuser(40323, "A pipeline stage specification object must contain exactly one field."); const [s] = cles, v = e[s];
      if (!ETAPES.has(s)) refuser(40324, "Unrecognized pipeline stage name: '" + s + "'");
      if (s === "$match") { if (!estObjet(v)) refuser(15959, "the match filter must be an expression in an object"); verifier(v); }
      if (s === "$group") { if (!estObjet(v)) refuser(15947, "a group's fields must be specified in an object"); if (!("_id" in v)) refuser(15955, "a group specification must include an _id"); inconnue(v._id, x => refuser(168, "Unrecognized expression '" + x + "'")); for (const [c, w] of Object.entries(v)) { if (c === "_id") continue; if (!estObjet(w) || Object.keys(w).length < 1) refuser(40234, "The field '" + c + "' must be an accumulator object"); const [a] = Object.keys(w); if (Object.keys(w).length > 1) refuser(40238, "The field '" + c + "' must specify one accumulator"); if (!CUMULS.has(a)) refuser(15952, "unknown group operator '" + a + "'"); inconnue(w[a], x => refuser(168, "Unrecognized expression '" + x + "'")); } }
      if (s === "$project") { if (!estObjet(v)) refuser(15969, "$project specification must be an object"); if (!Object.keys(v).length) refuser(51272, "Invalid $project :: caused by :: projection specification must have at least one field"); inconnue(v, x => refuser(31325, "Invalid $project :: caused by :: Unknown expression " + x)); projection(v, "$project"); }
      if (s === "$set" || s === "$addFields") { if (!estObjet(v)) refuser(40272, s + " specification stage must be an object, got " + type(v)); inconnue(v, x => refuser(168, "Invalid " + s + " :: caused by :: Unrecognized expression '" + x + "'")); }
      if (s === "$unwind") { const c = estObjet(v) ? v.path : v; if (typeof c !== "string") refuser(28812, "expected either a string or an object as specification for $unwind stage, got " + type(v)); if (c[0] !== "$") refuser(28818, "path option to $unwind stage should be prefixed with a '$': " + c); }
      if (s === "$limit" && !(v > 0)) refuser(15958, "the limit must be positive"); if (s === "$sort") { if (!estObjet(v)) refuser(15973, "the $sort key specification must be an object"); if (!Object.keys(v).length) refuser(15976, "$sort stage must have at least one sort key"); for (const w of Object.values(v)) if (!estObjet(w) && w !== 1 && w !== -1) refuser(15975, "$sort key ordering must be 1 (for ascending) or -1 (for descending)"); }
      if (s === "$count" && (typeof v !== "string" || !v)) refuser(40156, "the count field must be a non-empty string"); if (s === "$lookup" && !v.pipeline && !(v.localField && v.foreignField)) refuser(9, "$lookup requires either 'pipeline' or both 'localField' and 'foreignField' to be specified"); if (s === "$lookup" && !v.as) refuser(9, "must specify 'as' field for a $lookup"); if (s === "$lookup" && v.pipeline) controler(v.pipeline);
      if (s === "$geoNear" && n) refuser(40602, "$geoNear is only valid as the first stage in a pipeline"); if (/^\$(out|merge)$/.test(s) && n < P.length - 1) refuser(40601, s + " can only be the final stage in the pipeline"); if (s === "$facet") Object.values(v).forEach(controler);
    });
  }
  /* Ce que mingo reproche, dans les mots de MongoDB. */
  const REPROCHES = [[/divide.*zero|zero.*divide|divisor/i, () => [2, "can't $divide by zero"]], [/\$add\b/, d => [14, "$add only supports numeric or date types, not " + (d || "string")]], [/\$concat\b/, d => [16702, "$concat only supports strings, not " + (d || "int")]], [/\$size/, d => [17124, "The argument to $size must be an array, but was of type: " + (d || "missing")]], [/\$multiply\b/, d => [14, "$multiply only supports numeric types, not " + (d || "string")]], [/\$subtract\b/, d => [14, "can't $subtract " + (d || "string") + " from int"]]];
  /* o : { mingo, score, base, ns } ; base sait lire les autres collections, pour $lookup. */
  function agreger(docs, P, o = {}, base) {
    const M = { ...o.mingo, jsonSchemaValidator: s => d => !fautes(d, s).length, collectionResolver: n => base ? base.lire(n) : [] }, tous = (e, L) => new mingo.Aggregator([e], M).run(L);
    for (const e of P) {
      const [s] = Object.keys(e), etape = { [s]: s === "$match" || s === "$lookup" || s === "$facet" ? e[s] : plier(e[s]) }, v = etape[s];
      try {
        if (s === "$match") { const q = question(v, { mingo: M }); docs = docs.filter(d => q(d)); }
        else if (s === "$project") { const f = projection(v, "$project"); docs = docs.map(d => f(d, { mingo: M, score: o.score })); }
        else if (s === "$unset") { const f = projection(Object.fromEntries([].concat(v).map(c => [c, 0]))); docs = docs.map(d => f(d, {})); }
        else if (s === "$facet") docs = [Object.fromEntries(Object.entries(v).map(([c, Q]) => [c, agreger(docs, Q, o, base)]))];
        else if (s === "$bucketAuto") {                                                                      // comme le serveur : des tas de même taille, jamais deux tas pour la même valeur
          const D = docs.map(d => [evaluer({ v: v.groupBy }, d, { mingo: M }).v, d]).sort((a, b) => comparer(a[0], b[0])), pas = Math.max(1, Math.round(D.length / v.buckets)), T = []; let i = 0;
          for (let n = 1; i < D.length && n <= v.buckets; n++) { const de = i; i = n === v.buckets ? D.length : Math.min(D.length, i + pas); while (i < D.length && pareil(D[i][0], D[i - 1][0])) i++; T.push({ de, a: i, min: D[de][0], max: i < D.length ? D[i][0] : D[i - 1][0] }); }
          docs = T.map((t, n) => { const [g] = tous({ $group: { _id: null, ...(v.output || { count: { $sum: 1 } }) } }, D.slice(t.de, t.a).map(x => x[1])); return { ...g, _id: { min: t.min, max: t.max } }; });
        }
        else if (s === "$bucket") { const B = v.boundaries, D = docs.map(d => { const x = evaluer({ v: v.groupBy }, d, { mingo: M }).v, i = B.findIndex((b, k) => k < B.length - 1 && RANG[type(x)] === RANG[type(b)] && comparer(x, b) >= 0 && comparer(x, B[k + 1]) < 0); if (i < 0 && !("default" in v)) refuser(40066, "$switch could not find a matching branch for an input, and no default was specified."); return { ...d, _seau: i < 0 ? v.default : B[i] }; }); docs = tous({ $group: { _id: "$_seau", ...(v.output || { count: { $sum: 1 } }) } }, D).sort((a, b) => comparer(a._id, b._id)); }
        else if (s === "$count") docs = docs.length ? [{ [v]: docs.length }] : [];
        else if (s === "$sort") docs = trier(docs, v, o);
        else if (s === "$unionWith") { const w = typeof v === "string" ? { coll: v } : v; docs = docs.concat(agreger(base.lire(w.coll), w.pipeline || [], o, base)); }
        else if (s === "$lookup") {
          const autres = base ? base.lire(v.from) : [];
          docs = docs.map(d => { let L = autres; if (v.localField) { const ici = bouts(d, v.localField).flatMap(x => Array.isArray(x) ? x : [x]).map(x => x === undefined ? null : x), Q = question({ [v.foreignField]: { $in: ici.length ? ici : [null] } }); L = L.filter(e => Q(e)); } if (v.pipeline) { const V = v.let ? evaluer(v.let, d, { mingo: M }) : {}; L = agreger(L, v.pipeline, { ...o, mingo: { ...o.mingo, variables: { ...(o.mingo && o.mingo.variables), ...V } } }, base); } const r = { ...d }; poser(r, v.as, L.map(copier)); return r; });
        } else docs = tous(etape, docs);
      } catch (e) {
        if (e instanceof Refus) throw e; const r = REPROCHES.find(([m]) => m.test(e.message)), mauvais = o.ns && r && reproche(docs, v, r[0]); if (r) { const [code, dit] = r[1](mauvais); refuser(code, "Executor error during aggregate command on namespace: " + o.ns + " :: caused by :: " + dit); }
        refuser(2, "Executor error during aggregate command on namespace: " + (o.ns || "?") + " :: caused by :: " + e.message);
      }
    }
    return docs;
  }
  /* Le type de la valeur qui a fait échouer un calcul : on repasse sur ses morceaux. */
  function reproche(docs, e, m) {
    let vu = null; const nom = (String(m).match(/\$(\w+)/) || [])[0]; if (!nom) return null; const voir = (x, d) => { if (vu || !x || typeof x !== "object") return; for (const [c, w] of Object.entries(x)) { if (c === nom) { for (const y of [].concat(w)) { let r; try { r = evaluer({ v: y }, d).v; } catch (z) { continue; } const t = type(r), bon = nom === "$size" ? t === "array" : nom === "$concat" ? /string|null|missing/.test(t) : /int|double|long|decimal|date|null|missing/.test(t); if (!bon) { vu = t; return; } } } voir(w, d); } };
    for (const d of docs.slice(0, 200)) voir(e, d); return vu;
  }
  function trier(docs, t, o = {}) {
    const T = Object.entries(t), C = ranger(o.mingo && o.mingo.collation);
    const cle = (d, c, s) => { const L = bouts(d, c).flatMap(x => Array.isArray(x) ? x.length ? x : [undefined] : [x]); return L.length ? L.reduce((a, b) => s * comparer(b, a) < 0 ? b : a) : null; };                  // d'un tableau, le plus petit en montant, le plus grand en descendant
    return docs.map((d, i) => [d, i, T.map(([c, s]) => estObjet(s) ? -o.score.get(d) : cle(d, c, s))]).sort((a, b) => { for (let i = 0; i < T.length; i++) { const [x, y] = [a[2][i], b[2][i]], r = C && typeof x === "string" && typeof y === "string" ? C.compare(x, y) : comparer(x, y); if (r) return estObjet(T[i][1]) ? r : r * T[i][1]; } return a[1] - b[1]; }).map(x => x[0]);
  }

  /* ---------- 9. les règles de validation : ce qui ne va pas dans un document, comme $jsonSchema le raconte ---------- */
  const bson = (v, t) => [].concat(t).some(x => x === type(v) || x === "number" && RANG[type(v)] === 2 || x === "object" && type(v) === "object" || x === "boolean" && typeof v === "boolean" || x === "integer" && entier(v));
  function fautes(v, s) {
    const R = [], non = (operatorName, specifiedAs, plus) => R.push({ operatorName, ...(specifiedAs ? { specifiedAs } : {}), ...plus }), t = s.bsonType || s.type, k = s.bsonType ? "bsonType" : "type";
    if (t && !bson(v, t)) { non(k, { [k]: t }, { reason: "type did not match", consideredValue: v, consideredType: type(v) }); return R; }
    if (s.enum && !s.enum.some(e => pareil(e, v))) non("enum", { enum: s.enum }, { reason: "value was not found in enum", consideredValue: v });
    if (RANG[type(v)] === 2) { if (s.minimum !== undefined && +v < s.minimum) non("minimum", { minimum: s.minimum }, { reason: "comparison failed", consideredValue: v }); if (s.maximum !== undefined && +v > s.maximum) non("maximum", { maximum: s.maximum }, { reason: "comparison failed", consideredValue: v }); }
    if (typeof v === "string") { const n = [...v].length; if (s.minLength !== undefined && n < s.minLength) non("minLength", { minLength: s.minLength }, { reason: "specified string length was not satisfied", consideredValue: v }); if (s.maxLength !== undefined && n > s.maxLength) non("maxLength", { maxLength: s.maxLength }, { reason: "specified string length was not satisfied", consideredValue: v }); if (s.pattern && !new RegExp(s.pattern).test(v)) non("pattern", { pattern: s.pattern }, { reason: "regular expression did not match", consideredValue: v }); }
    if (Array.isArray(v)) { if (s.minItems !== undefined && v.length < s.minItems) non("minItems", { minItems: s.minItems }, { reason: "array did not match specified length", consideredValue: v }); if (s.maxItems !== undefined && v.length > s.maxItems) non("maxItems", { maxItems: s.maxItems }, { reason: "array did not match specified length", consideredValue: v }); if (s.uniqueItems && v.some((x, i) => v.findIndex(y => pareil(x, y)) !== i)) non("uniqueItems", { uniqueItems: true }, { reason: "found a duplicate item", consideredValue: v, duplicatedValue: v.find((x, i) => v.findIndex(y => pareil(x, y)) !== i) }); if (s.items) { const i = v.findIndex(x => fautes(x, s.items).length); if (i >= 0) non("items", null, { reason: "At least one item did not match the sub-schema", itemIndex: i, details: fautes(v[i], s.items) }); } }
    if (estObjet(v)) {
      const P = Object.entries(s.properties || {}).filter(([c]) => c in v).map(([c, x]) => [c, x, fautes(v[c], x)]).filter(([, , f]) => f.length); if (P.length) non("properties", null, { propertiesNotSatisfied: P.map(([propertyName, x, details]) => ({ propertyName, ...(x.title ? { title: x.title } : {}), ...(x.description ? { description: x.description } : {}), details })) });
      if (s.additionalProperties === false) { const T = Object.keys(v).filter(c => !(c in (s.properties || {}))); if (T.length) non("additionalProperties", { additionalProperties: false }, { additionalProperties: T }); }
      const m = (s.required || []).filter(c => !(c in v)); if (m.length) non("required", { required: s.required }, { missingProperties: m });
    }
    return R;
  }
  const NEGATION = { $gte: "comparison failed", $gt: "comparison failed", $lte: "comparison failed", $lt: "comparison failed", $eq: "comparison failed", $in: "no matching value found in array", $type: "type did not match" };
  function invalide(d, regle) {                                                                              // null si tout va bien
    if (!regle || question(regle)(d)) return null; if (regle.$jsonSchema) return { operatorName: "$jsonSchema", schemaRulesNotSatisfied: fautes(d, regle.$jsonSchema) };
    const E = Object.entries(regle).flatMap(([c, v]) => estObjet(v) && Object.keys(v)[0][0] === "$" ? Object.entries(v).map(([o, w]) => [c, o, w]) : [[c, "$eq", v]]).filter(([c, o, w]) => !question({ [c]: { [o]: w } })(d)), un = ([c, o, w]) => { const v = bouts(d, c)[0]; return { operatorName: o, specifiedAs: { [c]: { [o]: w } }, ...(v === undefined ? { reason: "field was missing" } : { reason: NEGATION[o] || "comparison failed", consideredValue: v }) }; };
    return Object.keys(regle).length + E.length > 2 ? { operatorName: "$and", clausesNotSatisfied: E.map((e, index) => ({ index, details: un(e) })) } : un(E[0]);
  }

  /* ---------- 10. les index et le plan ---------- */
  const nomIndex = cle => Object.entries(cle).map(([c, s]) => c + "_" + s).join("_"), ordinaire = i => !i.texte && !Object.values(i.key).some(v => typeof v === "string");
  /* Les clés d'un document dans un index : un tableau en donne une par élément. */
  const cles = (d, i) => Object.keys(i.key).map(c => { const L = bouts(d, c).flatMap(v => Array.isArray(v) ? v.length ? v : [undefined] : [v]); return L.length ? L : [undefined]; }).reduce((A, L) => A.flatMap(a => L.map(v => [...a, v === undefined ? null : v])), [[]]);
  const bornes = v => {                                                                                      // ce qu'une condition demande à un index : des morceaux, chacun « de … à … »
    if (v instanceof RegExp) { const m = v.source.match(/^\^([\p{L}\p{N} '-]+)/u); return m && !v.flags ? [{ de: m[1], a: m[1].slice(0, -1) + String.fromCharCode(m[1].charCodeAt(m[1].length - 1) + 1), sansFin: true, filtre: true }, { de: v, a: v }] : null; }
    if (!estObjet(v) || !Object.keys(v).some(o => o[0] === "$")) return [{ de: v, a: v }]; let de, a, sansDebut = false, sansFin = false, points = null;
    for (const [o, w] of Object.entries(v)) { if (o === "$eq") return [{ de: w, a: w }]; else if (o === "$in") points = w.map(x => ({ de: x, a: x })); else if (o === "$gt" || o === "$gte") { de = w; sansDebut = o === "$gt"; } else if (o === "$lt" || o === "$lte") { a = w; sansFin = o === "$lt"; } else if (o === "$regex") return bornes(w instanceof RegExp ? w : new RegExp(w, v.$options)); }
    return points ? points.sort((x, y) => comparer(x.de, y.de)) : de === undefined && a === undefined ? null : [{ de, a, sansDebut, sansFin }];
  };
  const dans = (v, B) => B.some(b => (b.de === undefined || RANG[type(v)] === RANG[type(b.de)] && comparer(v, b.de) >= (b.sansDebut ? 1e-9 : 0)) && (b.a === undefined || RANG[type(v)] === RANG[type(b.a)] && comparer(v, b.a) <= (b.sansFin ? -1e-9 : 0)));
  const ecrireBorne = v => v instanceof RegExp ? String(v) : type(v) === "date" ? "new Date(" + +v + ")" : court(v), bout = { int: ["-inf", "inf"], double: ["-inf", "inf"], string: ['""', "{}"], date: ["new Date(-9223372036854775808)", "new Date(9223372036854775807)"], bool: ["false", "true"] };
  const ecrireBornes = (B, sens) => !B ? [sens < 0 ? "[MaxKey, MinKey]" : "[MinKey, MaxKey]"] : B.map(b => { const t = type(b.de ?? b.a), g = b.de === undefined ? [t === "string" ? "[" : "[", bout[t][0]] : [b.sansDebut ? "(" : "[", ecrireBorne(b.de)], d = b.a === undefined ? [bout[t][1], t === "string" ? ")" : "]"] : [ecrireBorne(b.a), b.sansFin ? ")" : "]"]; return sens < 0 ? (d[1] === ")" ? "(" : "[") + d[0] + ", " + g[1] + (g[0] === "(" ? ")" : "]") : g.join("") + ", " + d.join(""); });
  /* Choisir un index : d'abord les champs fixés, puis le tri, puis un intervalle. À égalité, le plus court. */
  function planifier(c, filtre, tri, force) {
    const cond = {}; const lire = f => Object.entries(f).forEach(([k, v]) => k === "$and" ? v.forEach(lire) : k[0] !== "$" && (cond[k] = v)); lire(filtre); let mieux = null; const T = Object.entries(tri || {});
    for (const i of c.index) {
      if (!ordinaire(i) || force && i !== force || i.partialFilterExpression && !Object.entries(i.partialFilterExpression).every(([k, v]) => k in cond && pareil(cond[k], v))) continue; const K = Object.entries(i.key), B = K.map(([k]) => k in cond ? bornes(cond[k]) : null); let n = 0; while (n < K.length && B[n] && B[n].every(b => b.de !== undefined && !b.sansFin && pareil(b.de, b.a))) n++;
      const fixes = new Set(K.slice(0, n).filter((_, j) => B[j].length === 1).map(([k]) => k)), T2 = T.filter(([k]) => !fixes.has(k)), suite = K.filter(([k]) => !fixes.has(k)), dit = s => T2.length > 0 && T2.length <= suite.length && T2.every(([k, d], j) => suite[j][0] === k && suite[j][1] === d * s), range = T.length > 0 && !(T2.length && !dit(1) && !dit(-1)), sens = T2.length && dit(-1) ? -1 : 1;
      if (!B[0]) { if (!(range && T.length) && !force) continue; B.fill(null); } const utile = B.filter((b, j) => b && B.slice(0, j).every(Boolean)).length, note = n * 100 + (range ? 50 : 0) + (B[n] ? 20 : 0) + utile - K.length / 10; if (!mieux || note > mieux.note) mieux = { i, B, note, range, sens };
    }
    return mieux;
  }
  /* Le serveur avance clé par clé. Hors des bornes, il saute au prochain endroit utile, et ce saut a coûté une clé. rend(clé) : faux pour s'arrêter. */
  function longer(E, B, sens, rend) {
    const I = B.map((b, j) => !b ? [null] : sens[j] > 0 ? b : [...b].reverse()), n = B.length, ici = I.map(() => 0), fixe = b => b.de !== undefined && b.a !== undefined && !b.sansFin && pareil(b.de, b.a);
    const ou = (v, b, d) => { if (!b) return 0; const r = RANG[type(v)], x = b.de === undefined ? r < RANG[type(b.a)] : r < RANG[type(b.de)] || r === RANG[type(b.de)] && comparer(v, b.de) < (b.sansDebut ? 1e-9 : 0), y = b.a === undefined ? r > RANG[type(b.de)] : r > RANG[type(b.a)] || r === RANG[type(b.a)] && comparer(v, b.a) > (b.sansFin ? -1e-9 : 0); return x ? -d : y ? d : 0; };
    const debut = (v, b, d) => !!b && (d > 0 ? b.de !== undefined && pareil(v, b.de) : b.a !== undefined && pareil(v, b.a)), bout = (v, b, d) => !!b && (d > 0 ? b.a !== undefined && !b.sansFin && pareil(v, b.a) : b.de !== undefined && !b.sansDebut && pareil(v, b.de));
    let j = 0; while (j < n && B[j] && B[j].length === 1 && fixe(B[j][0])) j++; let vues = 0;
    if (j >= n || (!B[j] || B[j].length === 1) && B.slice(j + 1).every(b => !b)) { for (const e of E) if (e.k.every((v, i) => !ou(v, I[i][0], sens[i]))) { vues++; if (!rend(e)) break; } return vues; }
    const aller = (p, L, k) => { while (p < E.length && !(E[p].k.slice(0, L).some((v, i) => !pareil(v, k[i])) || (() => { for (let i = L; i < n; i++) { const b = I[i][ici[i]]; if (ou(E[p].k[i], b, sens[i]) < 0) return false; if (!debut(E[p].k[i], b, sens[i])) return true; } return true; })())) p++; return p; };
    let p = aller(0, 0, []), vu = null; suite: while (p < E.length) {
      const k = E[p].k; vues++; const neuf = vu ? k.findIndex((v, i) => !pareil(v, vu[i])) : -1; if (neuf >= 0) for (let i = neuf + 1; i < n; i++) ici[i] = 0; vu = k; let f = k.findIndex((v, i) => ou(v, I[i][ici[i]], sens[i]));
      if (f >= 0 && ou(k[f], I[f][ici[f]], sens[f]) < 0) { p = aller(p, f, k); continue; }
      while (f >= 0 && f < n) {
        const q = I[f].findIndex(b => ou(k[f], b, sens[f]) <= 0);
        if (q < 0) { if (!k.slice(0, f).some((v, i) => ici[i] < I[i].length - 1 || !bout(v, I[i][ici[i]], sens[i]))) return vues; const L = f; for (let i = f; i < n; i++) ici[i] = 0; const de = p; while (p < E.length && E[p].k.slice(0, L).every((v, i) => pareil(v, E[de].k[i]))) p++; continue suite; }
        ici[f] = q; if (ou(k[f], I[f][q], sens[f]) < 0) { for (let i = f + 1; i < n; i++) ici[i] = 0; p = aller(p, f, k); continue suite; } f++;
      }
      if (!rend(E[p])) return vues; p++;
    }
    return vues;
  }
  function parcourir(c, filtre, tri, { force, projection: P, mingo: o, max } = {}) {
    const q = question(filtre, { mingo: o }), lettres = o && o.collation, id = !lettres && Object.keys(filtre).length === 1 && "_id" in filtre && !bornesDe(filtre._id) ? filtre._id : undefined, multi = i => { const r = {}; Object.keys(i.key).forEach(k => { r[k] = c.docs.some(d => bouts(d, k).some(Array.isArray)) ? [k] : []; }); return r; };
    if (id !== undefined && !force) { const L = c.docs.filter(d => pareil(d._id, id)); return { docs: L, cles: L.length, lus: L.length, plan: { isCached: false, stage: "EXPRESS_IXSCAN", keyPattern: { _id: 1 }, indexName: "_id_" } }; }
    const p = lettres ? null : planifier(c, filtre, tri, force); let docs, plan, nCles = 0, lus = 0, trie = !tri || !Object.keys(tri).length;
    let rendues = 0; const arret = max && trie ? max : Infinity;
    if (!p) { docs = c.docs.filter(d => q(d)); lus = docs.length >= arret ? c.docs.indexOf(docs[arret - 1]) + 1 : c.docs.length; plan = { stage: "COLLSCAN", ...(Object.keys(filtre).length ? { filter: normal(filtre) } : {}), nss: c.ns, direction: "forward" }; }
    else {
      const K = Object.keys(p.i.key), sens = Object.values(p.i.key), garde = p.i.partialFilterExpression ? question(p.i.partialFilterExpression) : () => true, E = c.docs.flatMap((d, n) => garde(d) ? cles(d, p.i).map(k => ({ d, n, k })) : []).sort((a, b) => { for (let j = 0; j < K.length; j++) { const r = comparer(a.k[j], b.k[j]) * sens[j]; if (r) return r * p.sens; } return (a.n - b.n) * p.sens; });
      trie = trie || p.range; const limite = max && trie ? max : Infinity, vus = new Set(), M = multi(p.i), couvre = P && P._id === 0 && !Object.values(M).some(m => m.length) && Object.entries(P).every(([k, v]) => k === "_id" || v && K.includes(k)) && Object.keys(filtre).every(k => K.includes(k)), jouer = fin => { docs = []; vus.clear(); lus = rendues = 0; return longer(E, p.B, sens.map(x => x * p.sens), e => { rendues++; if (vus.has(e.n)) return true; vus.add(e.n); lus++; if (q(e.d)) docs.push(e.d); return docs.length < fin; }); };
      nCles = jouer(limite); if (limite < Infinity) { const [x, y] = [lus, rendues]; jouer(Infinity); lus = x; rendues = y; } if (couvre) lus = 0;
      const reste = Object.fromEntries(Object.entries(filtre).filter(([k, v]) => { const j = K.indexOf(k); return j < 0 || !p.B[j] || p.B[j].some(b => b.filtre); })), ix = { stage: "IXSCAN", nss: c.ns, keyPattern: p.i.key, indexName: p.i.name, isMultiKey: Object.values(M).some(m => m.length), multiKeyPaths: M, isUnique: !!p.i.unique, isSparse: !!p.i.sparse, isPartial: !!p.i.partialFilterExpression, indexVersion: 2, direction: p.sens < 0 ? "backward" : "forward", indexBounds: Object.fromEntries(K.map((k, j) => [k, ecrireBornes(p.B[j], sens[j] * p.sens)])) };
      plan = couvre ? { stage: "PROJECTION_COVERED", transformBy: P, inputStage: ix } : { stage: "FETCH", ...(Object.keys(reste).length ? { filter: normal(reste) } : {}), nss: c.ns, inputStage: ix };
    }
    if (!trie) {
      const tas = x => ({ stage: "SORT", sortPattern: tri, memLimit: 104857600, type: "simple", inputStage: x }), cle = p && plan.stage === "FETCH" && !plan.filter && Object.keys(tri).every(k => k in p.i.key) && !plan.inputStage.isMultiKey;
      if (cle) { const { inputStage, ...x } = plan; plan = { ...x, inputStage: tas(inputStage) }; if (max) lus = Math.min(max, docs.length); } else plan = tas(plan);
    }
    return { docs, plan: { isCached: false, ...plan }, cles: nCles, lus, trie, rendues, arrive: Math.min(docs.length, max && trie ? max : Infinity) };
  }
  const normal = f => { const L = Object.entries(f).flatMap(([c, v]) => c === "$and" ? v.map(normal) : c[0] === "$" ? [{ [c]: Array.isArray(v) ? v.map(normal) : v }] : bornesDe(v) ? Object.entries(v).map(([o, w]) => ({ [c]: { [o]: w } })) : v instanceof RegExp ? [{ [c]: { $regex: v.source } }] : [{ [c]: { $eq: v } }]); return L.length === 1 ? L[0] : L.length ? { $and: L } : {}; };

  /* ---------- 11. les collections ---------- */
  const aDeja = (c, d, sauf) => { for (const i of c.index) { if (!i.unique && i.name !== "_id_") continue; for (const k of cles(d, i)) { if (i.partialFilterExpression && !question(i.partialFilterExpression)(d)) continue; const autre = c.docs.find(e => e !== sauf && (!i.partialFilterExpression || question(i.partialFilterExpression)(e)) && cles(e, i).some(m => m.every((v, j) => pareil(v, k[j])))); if (autre) return "E11000 duplicate key error collection: " + c.ns + " index: " + i.name + " dup key: { " + Object.keys(i.key).map((f, j) => f + ": " + court(k[j])).join(", ") + " }"; } } return null; };
  const carte = (c, d) => { for (const i of c.index) for (const [k, v] of Object.entries(i.key)) if (v === "2dsphere") { const g = bouts(d, k)[0], p = point(g); if (g === undefined || g === null) continue; const dit = !p || !p.every(Number.isFinite) ? "Point must only contain numeric elements" : Math.abs(p[0]) > 180 || Math.abs(p[1]) > 90 ? "Longitude/latitude is out of bounds, lng: " + p[0] + " lat: " + p[1] : null; if (dit) ecrit(16755, "Could not extract geo keys at path '" + k + "' for document with _id " + court(d._id) + ": " + dit, { errInfo: { failingPath: k, underlyingCode: 2, underlyingReason: dit, failingElement: g } }); } };
  const regler = (c, d, avant) => { const o = c.options; if (!o.validator || o.validationLevel === "off" || o.validationAction === "warn" || avant && o.validationLevel === "moderate" && invalide(avant, o.validator)) return; const f = invalide(d, o.validator); if (f) ecrit(121, (avant ? "Plan executor error during update :: caused by :: " : "") + "Document failed validation", { errInfo: { failingDocumentId: d._id, details: f } }); };
  function ajouter(c, doc) { if (c.vue) refuser(166, "Namespace " + c.ns + " is a view, not a collection"); let d = copier(doc); if (d._id === undefined || !("_id" in d)) d = { _id: new ObjectId(), ...d }; else if (Object.keys(d)[0] !== "_id") { const { _id, ...reste } = d; d = { _id, ...reste }; } if (Array.isArray(d._id)) ecrit(2, "The '_id' value cannot be of type array"); if (d._id instanceof RegExp) ecrit(2, "The '_id' value cannot be of type regex"); const x = aDeja(c, d); regler(c, d); if (x) ecrit(11000, x); carte(c, d); c.docs.push(d); return d._id; }
  function modifier(c, filtre, m, { tous = false, upsert = false, filtres, remplacer = false, trier: t, mingo: o } = {}) {
    let L = parcourir(c, filtre, t).docs; if (t) L = trier(L, t); if (!tous) L = L.slice(0, 1); let n = 0; const faits = [];
    for (const avant of L) { const d = remplacer ? { _id: avant._id, ...copier(m) } : changer(avant, m, { filtre, filtres, mingo: o }); if (remplacer && !pareil(d._id, avant._id)) ecrit(66, "Plan executor error during update :: caused by :: After applying the update, the (immutable) field '_id' was found to have been altered to _id: " + court(d._id)); if (pareil(d, avant)) { faits.push([avant, avant]); continue; } regler(c, d, avant); const x = aDeja(c, d, avant); if (x) ecrit(11000, "Plan executor error during update :: caused by :: " + x); carte(c, d); if (c.garde) c.garde(avant); c.docs[c.docs.indexOf(avant)] = d; faits.push([avant, d]); n++; }
    if (L.length || !upsert) return { matchedCount: L.length, modifiedCount: n, upsertedId: null, faits };
    const base = {}; const fixe = f => Object.entries(f).forEach(([k, v]) => { if (k === "$and") v.forEach(fixe); else if (k[0] !== "$" && !(v instanceof RegExp)) { if (!bornesDe(v)) poser(base, k, copier(v)); else if ("$eq" in v) poser(base, k, copier(v.$eq)); } }); fixe(filtre);
    const d = remplacer ? { ...("_id" in base ? { _id: base._id } : {}), ...copier(m) } : changer(base, m, { filtre, filtres, neuf: true, mingo: o }), id = ajouter(c, d); return { matchedCount: 0, modifiedCount: 0, upsertedId: id, faits: [[null, c.docs[c.docs.length - 1]]] };
  }
  function supprimer(c, filtre, tous, t) { let L = parcourir(c, filtre, t).docs; if (t) L = trier(L, t); if (!tous) L = L.slice(0, 1); L.forEach(d => { if (c.garde) c.garde(d); c.docs.splice(c.docs.indexOf(d), 1); }); return L; }
  function indexer(c, cle, options = {}) {
    const nom = options.name || nomIndex(cle), texte = Object.values(cle).includes("text"), neuf = { v: 2, key: texte ? { _fts: "text", _ftsx: 1 } : { ...cle }, name: nom, ...(options.unique ? { unique: true } : {}), ...(options.sparse ? { sparse: true } : {}), ...(options.expireAfterSeconds !== undefined ? { expireAfterSeconds: options.expireAfterSeconds } : {}), ...(options.partialFilterExpression ? { partialFilterExpression: options.partialFilterExpression } : {}) };
    for (const v of Object.values(cle)) if (typeof v === "string" && !/^(2dsphere|text|hashed|2d)$/.test(v)) refuser(67, "Error in specification { name: " + court(nom) + ", key: " + court(cle) + " } :: caused by :: Unknown index plugin '" + v + "'"); else if (typeof v === "number" && !v) refuser(67, "Values in v:2 index key pattern cannot be 0.");
    if (options.expireAfterSeconds !== undefined && Object.keys(cle).length > 1) refuser(67, "TTL indexes are single-field indexes, compound indexes do not support TTL. Index spec: " + court({ expireAfterSeconds: options.expireAfterSeconds, name: nom, key: cle }));
    if (texte) Object.assign(neuf, { weights: Object.fromEntries(Object.keys(cle).map(k => [k, 1])), default_language: options.default_language || "english", language_override: "language", textIndexVersion: 3 }); if (Object.values(cle).includes("2dsphere")) neuf["2dsphereIndexVersion"] = 4;
    const la = c.index.find(i => JSON.stringify(i.key) === JSON.stringify(neuf.key)), dit = i => "{ v: 2, " + (i.unique ? "unique: true, " : "") + "key: " + court(i.key) + ", name: " + court(i.name) + (i.expireAfterSeconds !== undefined ? ", expireAfterSeconds: " + i.expireAfterSeconds : "") + " }"; if (la) { if (la.name === nom && !!la.unique === !!neuf.unique && la.expireAfterSeconds === neuf.expireAfterSeconds) return nom; refuser(85, "An equivalent index already exists with " + (la.name === nom ? "the same name but different options" : "a different name and options") + ". Requested index: " + dit(neuf) + ", existing index: " + dit(la)); }
    const essai = { ...c, index: [neuf], docs: [] }, [k1] = Object.keys(cle); for (const d of trier(c.docs, { [k1]: 1 })) { const x = neuf.unique && aDeja(essai, d); if (x) refuser(11000, "Index build failed: 67683b00-b379-48fa-8530-50410669fda4: Collection " + c.ns + " ( 08abdcd6-c638-4441-a7a1-588c8119e3ad ) :: caused by :: " + x); carte({ ...c, index: [neuf] }, d); essai.docs.push(d); }
    c.index.push(neuf); return nom;
  }
  const VIDES = new Set("à au aux avec ce ces dans de des du elle en et eux il je la le les leur lui ma mais me même mes moi mon ne nos notre nous on ou par pas pour qu que qui sa se ses son sont sur ta te tes toi ton tu un une vos votre vous c d j l m n s t y été est ai as a ont the of and to in is".split(" "));
  const cotes = (c, texte) => { const i = c.index.find(x => x.weights); if (!i) refuser(27, "text index required for $text query"); const cherche = texte.$search, phrases = [...cherche.matchAll(/"([^"]+)"/g)].map(m => m[1].toLowerCase()), non = [...cherche.matchAll(/(?:^|\s)-([\p{L}\p{N}]+)/gu)].map(m => racine(m[1])), M = mots(cherche.replace(/(?:^|\s)-[\p{L}\p{N}]+/gu, " ")).filter(m => !VIDES.has(m)), N = new Map();
    for (const d of c.docs) { let s = 0; const T = Object.keys(i.weights).flatMap(k => bouts(d, k)).flatMap(v => [].concat(v)).filter(v => typeof v === "string"); T.forEach(t => { const L = t.split(/[^\p{L}\p{N}]+/u).filter(x => x && !VIDES.has(x.toLowerCase())).map(racine); new Set(M).forEach(m => { const n = L.filter(x => x === m).length; let f = 0; for (let k = 0; k < n; k++) f += 1 / 2 ** k; if (n) s += f * (.5 * n / L.length + .5); }); }); const tout = T.join("\n").toLowerCase(); if (s && phrases.every(p => tout.includes(p)) && !non.some(x => mots(tout).includes(x))) N.set(d, s); } return N; };

  /* Un serveur : ses bases, ses comptes, son horloge. */
  function Serveur({ maintenant, repliques = 1 } = {}) {
    if (maintenant) horloge = maintenant; compteur = 0; const bases = new Map(), gens = [], S = { bases, gens, journal: [], repliques };
    const base = n => { if (!bases.has(n)) bases.set(n, new Map()); return bases.get(n); }, neuve = (b, n) => ({ ns: b + "." + n, nom: n, docs: [], index: [{ v: 2, key: { _id: 1 }, name: "_id_" }], options: {}, vue: null });
    /* La collection b.n, vue depuis une session s'il y en a une ; elle naît à la première écriture. */
    const coll = (b, n, creer, session) => { purger(b); const B = session && session.enCours ? session.copie(b) : base(b); if (!B.has(n)) { const c = neuve(b, n); if (creer) B.set(n, c); return c; } return B.get(n); };
    /* Un index expireAfterSeconds efface ce qui est trop vieux. */
    const purger = b => base(b).forEach(c => c.index.forEach(i => { if (i.expireAfterSeconds === undefined) return; const [k] = Object.keys(i.key); c.docs = c.docs.filter(d => { const v = bouts(d, k)[0]; return !(v instanceof Date) || horloge() - v <= i.expireAfterSeconds * 1000; }); }));
    const lire = (b, session) => n => { const c = coll(b, n, false, session); return c.vue ? agreger(lire(b, session)(c.vue.sur), c.vue.etapes, {}, { lire: lire(b, session) }) : c.docs; };
    function trouver(b, n, f, o = {}) {                                                                      // find, avec tout ce qui suit
      const c = coll(b, n, false, o.session), M = o.collation ? { collation: o.collation } : undefined, q = question(f, { mingo: M }), vue = c.vue ? { ...c, docs: lire(b, o.session)(n), index: [] } : c; let r, score = null; if (q.texte) { score = cotes(c, q.texte); r = { docs: [...score.keys()].filter(d => q(d)), plan: { stage: "TEXT_MATCH" }, lus: score.size, cles: score.size }; }
      else if (q.pres) { const i = c.index.find(x => x.key[q.pres.champ] === "2dsphere" || x.key[q.pres.champ] === "2d"); if (!i) refuser(291, "error enumerating plans for query: ns=" + c.ns + "Tree: GEONEAR  field=" + q.pres.champ + " maxdist=" + (q.pres.max === Infinity ? "1.79769e+308" : q.pres.max) + " isNearSphere=0\nSort: {}\nProj: {}\n planner returned error :: caused by :: unable to find index for $geoNear query"); const L = vue.docs.map(d => [d, point(bouts(d, q.pres.champ)[0])]).filter(([d, p]) => p && q(d)).map(([d, p]) => [d, metres(q.pres.centre, p)]).filter(([, m]) => m <= q.pres.max && m >= q.pres.min).sort((x, y) => x[1] - y[1]); r = { docs: L.map(x => x[0]), plan: { stage: "GEO_NEAR_2DSPHERE" }, lus: vue.docs.length, cles: vue.docs.length }; }
      else { let force; if (o.hint) { force = o.hint.$natural ? undefined : c.index.find(i => i.name === o.hint || estObjet(o.hint) && JSON.stringify(i.key) === JSON.stringify(o.hint)); if (!force && !o.hint.$natural) refuser(2, "error enumerating plans for query: ns=" + c.ns + "Tree: $and\nSort: {}\nProj: {}\n planner returned error :: caused by :: hint provided does not correspond to an existing index"); } r = parcourir(vue, f, o.sort, { force, projection: o.projection, mingo: M, max: o.limit ? Math.abs(o.limit) + (o.skip || 0) : 0 }); }
      let L = r.docs; if (o.sort && Object.keys(o.sort).length && !(r.trie && r.plan.stage !== "SORT" && r.plan.stage !== "COLLSCAN" && !M)) L = trier(L, o.sort, { mingo: M, score }); if (o.skip) L = L.slice(o.skip); if (o.limit) L = L.slice(0, Math.abs(o.limit)); const p = o.projection && Object.keys(o.projection).length ? projection(o.projection) : copier; S.journal.push({ ns: c.ns, quoi: "find", filtre: f, rendus: r.docs.length }); return { ...r, trouves: r.docs.length, docs: L.map(d => p(d, { score, mingo: M })), rendus: L.length, liste: L };
    }
    function passer(b, n, P, o = {}) {                                                                       // aggregate
      if (estObjet(P)) P = [P]; controler(P); const c = coll(b, n, false, o.session), M = { ...(o.collation ? { collation: o.collation } : {}), ...(o.let ? { variables: o.let } : {}) }; let docs, reste = P, score = null; const [un] = P, B = { lire: lire(b, o.session) }; const f = un && un.$match;
      if (un && un.$geoNear) { const g = un.$geoNear, i = c.index.find(x => Object.values(x.key).includes("2dsphere") && (!g.key || g.key in x.key)); if (!i) refuser(27, "$geoNear requires a 2d or 2dsphere index, but none were found"); const k = g.key || Object.keys(i.key).find(x => i.key[x] === "2dsphere"), q = question(g.query || {}); docs = B.lire(n).filter(d => q(d)).map(d => [d, point(bouts(d, k)[0])]).filter(x => x[1]).map(([d, p]) => [d, metres(point(g.near), p)]).filter(([, m]) => m <= (g.maxDistance ?? Infinity) && m >= (g.minDistance ?? 0)).sort((x, y) => x[1] - y[1]).map(([d, m]) => { const r = copier(d); poser(r, g.distanceField, m * (g.distanceMultiplier ?? 1)); return r; }); reste = P.slice(1); }
      else if (f && !c.vue) { const q = question(f); if (q.texte) { const t = trouver(b, n, f, o); score = cotes(c, q.texte); docs = t.liste; } else docs = parcourir(c, f, null).docs; reste = P.slice(1); } else docs = B.lire(n);
      const fin = P[P.length - 1] || {}, ecrire = fin.$out || fin.$merge; if (ecrire) reste = reste.slice(0, -1); S.journal.push({ ns: c.ns, quoi: "find", filtre: f || {}, rendus: docs.length }); docs = agreger(docs.map(copier), reste, { mingo: M, ns: c.ns, score }, B);
      if (!ecrire) return docs; const w = typeof ecrire === "string" ? { into: ecrire } : fin.$out ? { into: ecrire.coll, db: ecrire.db } : ecrire, vers = typeof w.into === "string" ? w.into : w.into.coll, d = coll(w.db || b, vers, true, o.session);
      if (fin.$out) { d.docs = []; docs.forEach(x => ajouter(d, x)); } else { const sur = [].concat(w.on || "_id"); docs.forEach(x => { const f = Object.fromEntries(sur.map(k => [k, bouts(x, k)[0]])), la = d.docs.find(y => sur.every(k => pareil(bouts(y, k)[0], f[k]))); if (!la) { if ((w.whenNotMatched || "insert") === "insert") ajouter(d, x); else if (w.whenNotMatched === "fail") refuser(13113, "$merge could not find a matching document in the target collection for at least one document in the source collection"); } else if ((w.whenMatched || "merge") === "merge") d.docs[d.docs.indexOf(la)] = { ...la, ...x, _id: la._id }; else if (w.whenMatched === "replace") d.docs[d.docs.indexOf(la)] = { ...x, _id: la._id }; else if (w.whenMatched === "fail") refuser(11000, "PlanExecutor error during aggregation :: caused by :: $merge failed"); }); }
      return null;
    }

    /* ---------- 12. les transactions : une copie à soi, rendue d'un bloc ---------- */
    class Session {
      constructor() { this.enCours = false; this.etat = "aucune"; }
      copie(b) { if (!this.vues.has(b)) this.vues.set(b, new Map()); const V = this.vues.get(b), B = base(b); B.forEach((c, n) => { if (V.has(n)) return; const moi = { ...c, docs: [...c.docs], index: c.index, depart: [...c.docs], options: c.options }; moi.garde = d => { if (moi.depart.includes(d) && !c.docs.includes(d)) { this.enCours = false; this.etat = "annulée"; refuser(112, "Caused by :: Write conflict during plan execution and yielding is disabled. :: Please retry your operation or multi-document transaction.", { errorLabels: ["TransientTransactionError"] }); } }; V.set(n, moi); }); return V; }
      startTransaction() { if (this.enCours) throw new Refus("MongoTransactionError", "Transaction already in progress"); if (S.repliques < 1) refuser(20, "Transaction numbers are only allowed on a replica set member or mongos"); this.enCours = true; this.etat = "en cours"; this.vues = new Map(); bases.forEach((_, b) => this.copie(b)); }
      commitTransaction() { if (!this.enCours) { if (this.etat === "faite") return; if (this.etat === "annulée") throw new Refus("MongoTransactionError", "Cannot call commitTransaction after calling abortTransaction"); throw new Refus("MongoTransactionError", "No transaction started"); }
        this.enCours = false; this.etat = "faite"; this.vues.forEach((V, b) => V.forEach((m, n) => { const c = coll(b, n, m.docs.length > 0), partis = (m.depart || []).filter(d => !m.docs.includes(d)), venus = m.docs.filter(d => !(m.depart || []).includes(d)); partis.forEach(d => { const e = venus.find(x => pareil(x._id, d._id)), i = c.docs.indexOf(d); if (i < 0) return; if (e) { c.docs[i] = e; venus.splice(venus.indexOf(e), 1); } else c.docs.splice(i, 1); }); venus.forEach(d => c.docs.push(d)); })); }
      abortTransaction() { if (!this.enCours) { if (this.etat === "annulée") { this.etat = "aucune"; return; } throw new Refus("MongoTransactionError", this.etat === "faite" ? "Cannot call abortTransaction after calling commitTransaction" : "No transaction started"); } this.enCours = false; this.etat = "annulée"; }
      endSession() { this.enCours = false; }
    }
    const noter = (quoi, c, filtre, rendus) => S.journal.push({ ns: c.ns, quoi, filtre, rendus });
    Object.assign(S, { base, coll, lire, trouver, passer, Session, indexer, ajouter: (c, d) => { noter("insert", c, null, 1); return ajouter(c, d); }, modifier: (c, f, m, o) => { const r = modifier(c, f, m, o); noter("update", c, f, r.matchedCount + (r.upsertedId === null ? 0 : 1)); return r; }, supprimer: (c, f, tous, t) => { const L = supprimer(c, f, tous, t); noter("delete", c, f, L.length); return L; } });

    /* ---------- 13. la coquille mongosh ---------- */
    S.coquille = (depart = "test") => coquille(S, depart); return S;
  }

  class BulkWriteResult { constructor(o) { Object.assign(this, { insertedCount: 0, matchedCount: 0, modifiedCount: 0, deletedCount: 0, upsertedCount: 0, upsertedIds: {}, insertedIds: {} }, o); } }
  class WriteError { constructor(err) { this.err = err; } }
  /* Plusieurs écritures d'affilée : « ordered » s'arrête à la première erreur. */
  function serie(faire, L, ordered = true) { const r = new BulkWriteResult(), E = []; for (const [index, op] of L.entries()) try { faire(op, index, r); } catch (e) { if (!(e instanceof Refus) || !e.code) throw e; E.push(new WriteError({ index, code: e.code, errmsg: e.message, errInfo: e.errInfo, op })); if (ordered) break; } if (E.length) throw new Refus("MongoBulkWriteError", E[0].err.errmsg, { code: E[0].err.code, result: r, writeErrors: E }); return r; }

  function coquille(S, depart) {
    let ici = depart, sorties = null, suite = null; const G = {}, dire = (...a) => { sorties.push(l => a.map(v => typeof v === "string" ? v : inspecter(v, { largeur: l })).join(" ")); };
    const exiger = (n, L, ou) => { for (let i = 0; i < n; i++) if (L[i] === undefined) manque(i, ou); }, filtre = f => { if (f === undefined || f === null) return {}; if (f instanceof ObjectId) return { _id: f }; if (!estObjet(f)) client("Query filter must be a plain object or ObjectId"); return f; };
    const SENS = { asc: 1, ascending: 1, desc: -1, descending: -1, "1": 1, "-1": -1 }, sens = t => { if (t === undefined) return undefined; const T = typeof t === "string" ? { [t]: 1 } : Array.isArray(t) ? Object.fromEntries(t.map(x => [].concat(x, 1).slice(0, 2))) : t; return Object.fromEntries(Object.entries(T).map(([c, v]) => { if (estObjet(v)) return [c, v]; const s = SENS[String(v).toLowerCase()]; if (!s) client("Invalid sort direction: " + (typeof v === "object" ? JSON.stringify(v) : v)); return [c, s]; })); };
    const profond = v => { Object.defineProperty(v, "_profond", { value: true }); return v; };
    /* Le plan, tel qu'explain le raconte : le tri connaît la limite ; sinon LIMIT et SKIP s'ajoutent par-dessus. */
    const expliquer = (b, n, f, o, mode) => {
      const r = S.trouver(b, n, f, o), oui = mode && mode !== "queryPlanner", nus = ({ isCached, ...x }) => x, max = o.limit ? o.limit + (o.skip || 0) : Infinity, haut = Math.min(r.trouves, max); let tri = false;
      const borner = p => { if (!p) return p; if (p.stage !== "SORT") return p.inputStage ? { ...p, inputStage: borner(p.inputStage) } : p; tri = true; const { type, inputStage, ...x } = p; return { ...x, ...(max < Infinity ? { limitAmount: max } : {}), type, inputStage }; };
      const compter = (p, dessus) => { const { inputStage, nss, ...x } = p, trie = dessus || p.stage === "SORT", k = p.stage === "IXSCAN" ? r.rendues : p.stage === "LIMIT" || p.stage === "SKIP" ? r.rendus : p.stage === "SORT" ? haut : trie ? r.trouves : tri ? haut : r.arrive; return { ...x, nReturned: k, ...(p.stage === "COLLSCAN" || p.stage === "FETCH" ? { docsExamined: r.lus } : p.stage === "IXSCAN" ? { keysExamined: r.cles } : {}), ...(inputStage ? { inputStage: compter(inputStage, trie) } : {}) }; };
      let plan = borner(r.plan); if (o.skip) plan = { isCached: false, stage: "SKIP", skipAmount: o.skip, inputStage: nus(plan) }; if (o.limit && !tri && plan.stage !== "EXPRESS_IXSCAN") plan = { isCached: false, stage: "LIMIT", limitAmount: o.limit, inputStage: nus(plan) };
      return profond({ explainVersion: "1", queryPlanner: { namespace: b + "." + n, parsedQuery: normal(f), winningPlan: plan, rejectedPlans: [] }, ...(oui ? { executionStats: { executionSuccess: true, nReturned: r.rendus, executionTimeMillis: 0, totalKeysExamined: r.cles, totalDocsExamined: r.lus, executionStages: compter(plan) } } : {}), command: { find: n, filter: f, $db: b }, ok: 1 }); };

    class Curseur {
      constructor(lire, o) { Object.defineProperties(this, { lire: { value: lire }, o: { value: o || {} }, i: { value: 0, writable: true }, L: { value: null, writable: true }, f: { value: null, writable: true } }); }
      get tout() { if (!this.L) { this.L = this.lire(this.o); if (this.f) this.L = this.L.map(this.f); } return this.L; }
      sort(t) { this.o.sort = sens(t); return this; } limit(n) { if (!Number.isInteger(n)) client('Operation "limit" requires an integer'); this.o.limit = n; return this; } skip(n) { if (!Number.isInteger(n)) client('Operation "skip" requires an integer'); this.o.skip = n; return this; }
      projection(p) { this.o.projection = p; return this; } project(p) { return this.projection(p); } collation(c) { this.o.collation = c; return this; } hint(h) { this.o.hint = h; return this; } pretty() { return this; } batchSize() { return this; } comment() { return this; } maxTimeMS() { return this; } readPref() { return this; } readConcern() { return this; } allowDiskUse() { return this; }
      toArray() { const L = this.tout.slice(this.i); this.i = this.tout.length; return L; } forEach(f) { for (const d of this.toArray()) if (f(d) === false) break; } map(f) { const avant = this.f; this.f = avant ? d => f(avant(d)) : f; return this; } next() { return this.i < this.tout.length ? this.tout[this.i++] : null; } tryNext() { return this.next(); } hasNext() { return this.i < this.tout.length; }
      count() { const { limit, skip, ...o } = this.o; return new Curseur(this.lire, o).tout.length; } size() { return this.tout.length; } itcount() { return this.toArray().length; } close() { } explain(m) { return this.o.expliquer(m, this.o); } [Symbol.iterator]() { return this.toArray()[Symbol.iterator](); }
    }
    Object.defineProperty(Curseur.prototype, "suite", { value(l) { const L = this.tout.slice(this.i, this.i + 20); this.i += L.length; suite = this; return !L.length ? null : inspecter(L, { largeur: l }) + (this.i < this.tout.length ? '\nType "it" for more' : ""); } });

    const compte = r => ({ acknowledged: true, insertedId: r.upsertedId, matchedCount: r.matchedCount, modifiedCount: r.modifiedCount, upsertedCount: r.upsertedId === null ? 0 : 1 });
    class Collection {
      constructor(b, n, s) { Object.defineProperties(this, { b: { value: b }, n: { value: n }, s: { value: s } }); }
      get c() { return S.coll(this.b, this.n, true, this.s); } get v() { return S.coll(this.b, this.n, false, this.s); }
      insertOne(d, o) { exiger(1, [d], "Collection.insertOne"); if (Array.isArray(d)) d = { ...d }; return { acknowledged: true, insertedId: S.ajouter(this.c, d) }; }
      insertMany(L, o = {}) { exiger(1, [L], "Collection.insertMany"); if (!Array.isArray(L)) client('Argument "docs" must be an array of documents'); if (!L.length) client("Invalid BulkOperation, Batch cannot be empty"); const c = this.c, r = serie((d, i, r) => { r.insertedIds[i] = S.ajouter(c, d); r.insertedCount++; }, L, o.ordered !== false); return { acknowledged: true, insertedIds: r.insertedIds }; }
      find(f, p, o = {}) { f = filtre(f); const { b, n, s } = this; return new Curseur(q => S.trouver(b, n, f, { ...q, session: s }).docs, { projection: p, ...o, sort: sens(o.sort), expliquer: (m, q) => expliquer(b, n, f, q, m) }); }
      findOne(f, p, o = {}) { return S.trouver(this.b, this.n, filtre(f), { ...o, projection: p || o.projection, sort: sens(o.sort), limit: 1, session: this.s }).docs[0] ?? null; }
      countDocuments(f) { return S.trouver(this.b, this.n, filtre(f), { session: this.s }).docs.length; } estimatedDocumentCount() { return this.v.docs.length; } count(f) { return this.countDocuments(f); }
      distinct(c, f) { exiger(1, [c], "Collection.distinct"); const R = []; S.trouver(this.b, this.n, filtre(f), { session: this.s }).liste.forEach(d => bouts(d, c).forEach(v => [].concat(v).forEach(x => { if (x !== undefined && !R.some(y => pareil(x, y))) R.push(copier(x)); }))); return R.sort(comparer); }
      mettre(tous, f, m, o = {}, ou) { exiger(1, [f], ou); preparer(m); return compte(S.modifier(this.c, filtre(f), m, { tous, upsert: o.upsert, filtres: o.arrayFilters, trier: sens(o.sort) })); }
      updateOne(f, m, o) { return this.mettre(false, f, m, o, "Collection.updateOne"); } updateMany(f, m, o) { return this.mettre(true, f, m, o, "Collection.updateMany"); }
      replaceOne(f, d, o = {}) { exiger(2, [f, d], "Collection.replaceOne"); if (Object.keys(d).some(k => k[0] === "$")) client("Replacement document must not contain atomic operators"); return compte(S.modifier(this.c, filtre(f), d, { remplacer: true, upsert: o.upsert })); }
      deleteOne(f) { exiger(1, [f], "Collection.deleteOne"); return { acknowledged: true, deletedCount: S.supprimer(this.v, filtre(f), false).length }; } deleteMany(f) { exiger(1, [f], "Collection.deleteMany"); return { acknowledged: true, deletedCount: S.supprimer(this.v, filtre(f), true).length }; }
      rendre(paire, o) { const apres = o.returnDocument === "after" || o.returnNewDocument || o.returnOriginal === false, d = paire && paire[apres ? 1 : 0]; return d ? (o.projection ? projection(o.projection)(d, {}) : copier(d)) : null; }
      findOneAndUpdate(f, m, o = {}) { exiger(1, [f], "Collection.findOneAndUpdate"); preparer(m); return this.rendre(S.modifier(this.c, filtre(f), m, { upsert: o.upsert, filtres: o.arrayFilters, trier: sens(o.sort) }).faits[0], o); }
      findOneAndReplace(f, d, o = {}) { return this.rendre(S.modifier(this.c, filtre(f), d, { remplacer: true, upsert: o.upsert, trier: sens(o.sort) }).faits[0], o); }
      findOneAndDelete(f, o = {}) { const [d] = S.supprimer(this.v, filtre(f), false, sens(o.sort)); return d ? this.rendre([d, d], o) : null; }
      aggregate(...P) { const o = estObjet(P[P.length - 1]) && P.length > 1 && !Object.keys(P[P.length - 1]).some(k => k[0] === "$") ? P.pop() : {}, L = Array.isArray(P[0]) ? P[0] : P, { b, n, s } = this; controler(L); const lire = q => S.passer(b, n, L, { ...o, ...q, session: s }) || [], c = new Curseur(lire, { expliquer: m => { const f = L[0] && L[0].$match || {}, r = expliquer(b, n, f, {}, m); return r; } }); if (/^\$(out|merge)$/.test(Object.keys(L[L.length - 1] || {})[0])) c.tout; return c; }
      createIndex(k, o) { exiger(1, [k], "Collection.createIndex"); return S.indexer(this.c, typeof k === "string" ? { [k]: 1 } : k, o); } createIndexes(L, o) { return L.map(k => S.indexer(this.c, k, o)); } getIndexes() { return this.v.index.map(copier); } getIndexKeys() { return this.v.index.map(i => i.key); }
      dropIndex(i) { const c = this.v, n = c.index.length, nom = estObjet(i) ? nomIndex(i) : i; if (nom === "_id_") refuser(72, "cannot drop _id index"); c.index = c.index.filter(x => x.name !== nom); return { nIndexesWas: n, ok: 1 }; } dropIndexes(i) { if (i) return this.dropIndex(i); const c = this.v, n = c.index.length; c.index = c.index.slice(0, 1); return { nIndexesWas: n, msg: "non-_id indexes dropped for collection", ok: 1 }; }
      drop() { S.base(this.b).delete(this.n); return true; } renameCollection(n) { const B = S.base(this.b), c = B.get(this.n); if (!c) refuser(26, "Source collection " + this.b + "." + this.n + " does not exist"); B.delete(this.n); B.set(n, Object.assign(c, { nom: n, ns: this.b + "." + n })); return { ok: 1 }; }
      explain(m) { const { b, n } = this; return { find: (f, p, o) => { const c = this.find(f, p, o), e = {}; ["sort", "limit", "skip", "projection", "hint"].forEach(k => { e[k] = v => { c[k](v); return e; }; }); Object.defineProperty(e, "_fin", { value: () => c.explain(m) }); e.finish = () => c.explain(m); return e; }, aggregate: L => expliquer(b, n, L[0] && L[0].$match || {}, {}, m) }; }
      bulkWrite(L, o = {}) { const c = this.c, r = serie((op, i, r) => { const [k] = Object.keys(op), a = op[k]; if (k === "insertOne") { r.insertedIds[i] = S.ajouter(c, a.document); r.insertedCount++; } else if (/^(updateOne|updateMany|replaceOne)$/.test(k)) { if (k !== "replaceOne") preparer(a.update); const u = S.modifier(c, a.filter, a.update || a.replacement, { tous: k === "updateMany", remplacer: k === "replaceOne", upsert: a.upsert, filtres: a.arrayFilters }); r.matchedCount += u.matchedCount; r.modifiedCount += u.modifiedCount; if (u.upsertedId !== null) { r.upsertedCount++; r.upsertedIds[i] = u.upsertedId; } } else if (/^delete(One|Many)$/.test(k)) r.deletedCount += S.supprimer(c, a.filter, k === "deleteMany").length; else client("bulkWrite only supports insertOne, updateOne, updateMany, deleteOne, deleteMany"); }, L, o.ordered !== false);
        return { acknowledged: true, insertedCount: r.insertedCount, insertedIds: r.insertedIds, matchedCount: r.matchedCount, modifiedCount: r.modifiedCount, deletedCount: r.deletedCount, upsertedCount: r.upsertedCount, upsertedIds: r.upsertedIds }; }
      stats() { const c = this.v; return { ns: c.ns, count: c.docs.length, nindexes: c.index.length, ok: 1 }; } getName() { return this.n; } getFullName() { return this.b + "." + this.n; } isCapped() { return false; } validate() { return { ns: this.v.ns, valid: true, nrecords: this.v.docs.length, ok: 1 }; }
    }
    const accrocher = (o, plus) => new Proxy(o, { get: (t, k) => typeof k === "symbol" || k in t || k === "then" || k === "toJSON" || k === "constructor" ? (typeof t[k] === "function" && k !== "constructor" ? t[k].bind(t) : t[k]) : plus(k) });
    const collection = (b, n, s) => accrocher(new Collection(b, n, s), k => collection(b, n + "." + k, s));
    const role = r => { const x = typeof r === "string" ? { role: r, db: ici } : r; if (!/^(read|readWrite|dbAdmin|dbOwner|userAdmin|root|backup|restore|clusterAdmin|clusterMonitor|(read|readWrite|dbAdmin|userAdmin)AnyDatabase)$/.test(x.role)) refuser(31, "Could not find role: " + x.role + "@" + x.db); return { role: x.role, db: x.db }; };
    class Database {
      constructor(b, s) { Object.defineProperties(this, { b: { value: b }, s: { value: s } }); }
      getName() { return this.b; } getCollection(n) { return collection(this.b, n, this.s); } getSiblingDB(n) { return base(n, this.s); } getMongo() { return { startSession: () => session(), getDB: n => base(n), getDBNames: () => [...S.bases.keys()].sort(), setReadPref() { } }; } version() { return "9.0.9"; }
      getCollectionNames() { return [...S.base(this.b).keys()].sort(); } getCollectionInfos(f = {}) { return profond([...S.base(this.b).values()].filter(c => !f.name || c.nom === f.name).map(c => ({ name: c.nom, type: c.vue ? "view" : "collection", options: c.options, info: { readOnly: !!c.vue, ...(c.vue ? {} : { uuid: uuid("08abdcd6-c638-4441-a7a1-", [...S.base(this.b).keys()].indexOf(c.nom) + 1) }) }, ...(c.vue ? {} : { idIndex: { v: 2, key: { _id: 1 }, name: "_id_" } }) }))); }
      createCollection(n, o = {}) { exiger(1, [n], "Database.createCollection"); const B = S.base(this.b); if (B.has(n)) { if (JSON.stringify(B.get(n).options) === JSON.stringify(o)) return { ok: 1 }; refuser(48, "namespace '" + this.b + "." + n + "' already exists, but with different options: " + court({ uuid: uuid("08abdcd6-c638-4441-a7a1-", [...B.keys()].indexOf(n) + 1), ...B.get(n).options }) + ", requested: " + (Object.keys(o).length ? court(o) : "{}")); } if (o.validator) verifier(o.validator); S.coll(this.b, n, true).options = copier(o); return { ok: 1 }; }
      createView(n, sur, etapes) { controler(etapes); const B = S.base(this.b); if (B.has(n)) refuser(48, "namespace '" + this.b + "." + n + "' already exists"); S.coll(this.b, n, true).vue = { sur, etapes }; return { ok: 1 }; }
      dropDatabase() { S.bases.delete(this.b); return { ok: 1, dropped: this.b }; } hello() { return { setName: "haies", isWritablePrimary: true, ok: 1 }; } stats() { return { db: this.b, collections: S.base(this.b).size, ok: 1 }; } adminCommand(c) { return this.runCommand(c); }
      runCommand(c) { if (typeof c === "string") c = { [c]: 1 }; const [k] = Object.keys(c); if (k === "ping") return { ok: 1 }; if (k === "collMod") { const o = S.coll(this.b, c.collMod, false); if (!S.base(this.b).has(c.collMod)) refuser(26, "ns does not exist"); ["validator", "validationLevel", "validationAction"].forEach(x => { if (c[x] !== undefined) o.options[x] = copier(c[x]); }); return { ok: 1 }; } if (k === "hello") return this.hello(); refuser(59, "no such command: '" + k + "'"); }
      createUser(u) { exiger(1, [u], "Database.createUser"); if (S.gens.some(x => x.user === u.user && x.db === this.b)) refuser(51003, 'User "' + u.user + "@" + this.b + '" already exists'); if (!u.roles) client("Missing required property: \"roles\""); S.gens.push({ user: u.user, db: this.b, roles: u.roles.map(role), pwd: u.pwd }); return { ok: 1 }; }
      qui(n) { const u = S.gens.find(x => x.user === n && x.db === this.b); if (!u) refuser(11, "User '" + n + "@" + this.b + "' not found"); return u; } montrer(u) { return { _id: u.db + "." + u.user, userId: uuid("5b1e4f20-9d3a-4c8e-a1f2-", S.gens.indexOf(u) + 1), user: u.user, db: u.db, roles: copier(u.roles), mechanisms: ["SCRAM-SHA-1", "SCRAM-SHA-256"] }; }
      getUser(n) { const u = S.gens.find(x => x.user === n && x.db === this.b); return u ? this.montrer(u) : null; } getUsers() { return { users: S.gens.filter(x => x.db === this.b).map(u => this.montrer(u)), ok: 1 }; } dropUser(n) { S.gens.splice(S.gens.indexOf(this.qui(n)), 1); return { ok: 1 }; }
      grantRolesToUser(n, L) { const u = this.qui(n); L.map(role).forEach(r => { if (!u.roles.some(x => pareil(x, r))) u.roles.push(r); }); return { ok: 1 }; } revokeRolesFromUser(n, L) { const u = this.qui(n); u.roles = u.roles.filter(x => !L.map(role).some(r => pareil(x, r))); return { ok: 1 }; } changeUserPassword(n, p) { this.qui(n).pwd = p; return { ok: 1 }; } auth() { return { ok: 1 }; }
    }
    const base = (n, s) => accrocher(new Database(n, s), k => collection(n, k, s));
    const session = () => { const s = new S.Session(); s.getDatabase = n => base(n, s); s.withTransaction = f => { for (let k = 0; ; k++) { s.startTransaction(); try { const r = f(s); if (s.enCours) s.commitTransaction(); return r; } catch (e) { if (s.enCours) s.abortTransaction(); if (e.code !== 112 || k > 4) throw e; } } }; return s; };

    /* Couper un texte en ordres, comme le ferait mongosh : à la fin d'une ligne quand tout est refermé, ou à un point-virgule. */
    function decouper(t) {
      const L = [], P = []; let debut = 0, i = 0, l = 1, ligne = 1, dernier = "";
      const finir = f => { const o = t.slice(debut, f).trim(); if (o) L.push({ texte: o, ligne }); debut = f; dernier = ""; };
      while (i < t.length) {
        const c = t[i], d = t[i + 1];
        if (c === "/" && d === "/") { const f = t.indexOf("\n", i); if (!t.slice(debut, i).trim()) debut = f < 0 ? t.length : f; i = f < 0 ? t.length : f; continue; }
        if (c === "/" && d === "*") { const f = t.indexOf("*/", i + 2), fin = f < 0 ? t.length : f + 2; l += t.slice(i, fin).split("\n").length - 1; if (!t.slice(debut, i).trim()) debut = fin; i = fin; continue; }
        if (c === '"' || c === "'" || c === "`") { if (!t.slice(debut, i).trim()) ligne = l; let j = i + 1; while (j < t.length && t[j] !== c) { if (t[j] === "\\") j++; if (t[j] === "\n") { if (c !== "`") break; l++; } j++; } if (c !== "`" && t[j] !== c) return { ordres: L, casse: { ligne: l, dit: "Il manque un guillemet " + c + " à la ligne " + l + "." } }; i = j + 1; dernier = c; continue; }
        if (c === "/" && /^$|[=(,:[!&|?{};+\-*%~^<>]|\breturn$/.test(dernier)) { let j = i + 1, dans = false; while (j < t.length && (t[j] !== "/" || dans) && t[j] !== "\n") { if (t[j] === "\\") j++; else if (t[j] === "[") dans = true; else if (t[j] === "]") dans = false; j++; } i = j + 1; dernier = "/"; continue; }
        if ("([{".includes(c)) { if (!t.slice(debut, i).trim()) ligne = l; P.push([c, l]); }
        if (")]}".includes(c)) { const o = P.pop(); if (!o || o[0] + c !== "()" && o[0] + c !== "[]" && o[0] + c !== "{}") return { ordres: L, casse: { ligne: l, dit: o ? "À la ligne " + l + ", « " + c + " » ferme alors que « " + o[0] + " », ouvert ligne " + o[1] + ", attend encore le sien." : "À la ligne " + l + ", « " + c + " » ferme quelque chose qui n'est pas ouvert." } }; }
        if (c === "\n") { l++; const reste = t.slice(i).match(/^(?:\s|\/\/[^\n]*|\/\*[\s\S]*?\*\/)*/)[0], n = t[i + reste.length]; if (!P.length && t.slice(debut, i).trim() && !/[=(,:[!&|?{+\-*%~^<>.]$/.test(dernier) && !/^(\.(?!\d)|[?:,=*%&|^<>+]|\?\.)/.test(t.slice(i + reste.length)) && !(n === undefined) && !(dernier === "}" && /^(else|catch|finally|while)\b/.test(t.slice(i + reste.length))) && !/\b(else|do)$/.test(t.slice(debut, i).trim())) finir(i); i++; continue; }
        if (c === ";" && !P.length) { finir(i); debut = i + 1; i++; continue; }
        if (!/\s/.test(c)) { if (!t.slice(debut, i).trim()) ligne = l; dernier = /\w/.test(c) && /\w/.test(t[i - 1] || "") ? dernier + c : c; } i++;
      }
      if (P.length) { const [o, ou] = P[P.length - 1]; return { ordres: L, casse: { ligne: ou, texte: t.slice(debut).trim(), dit: "« " + o + " », ouvert à la ligne " + ou + ", n'est jamais refermé : il manque « " + { "(": ")", "[": "]", "{": "}" }[o] + " »." } }; } finir(t.length); return { ordres: L };
    }
    /* Les mots de mongosh, dans l'espace où les ordres s'exécutent. */
    Object.assign(G, { ObjectId, Long, Decimal128, NumberLong: Long, NumberDecimal: Decimal128, NumberInt: n => Math.trunc(+n), ISODate: s => { if (s === undefined) return new Date(horloge()); const d = new Date(/^\d{4}-\d\d-\d\d$/.test(s) ? s + "T00:00:00Z" : /\d\d:\d\d(:\d\d(\.\d+)?)?$/.test(s) && !/[+-]\d\d:?\d\d$/.test(s) ? s + "Z" : s); if (isNaN(d)) throw new Error(JSON.stringify(s) + " is not a valid ISODate"); return d; },
      print: dire, console: { log: dire, info: dire, warn: dire, error: dire }, printjson: v => { sorties.push(l => inspecter(v, { largeur: l, serre: 0 })); }, sleep: () => { }, rs: { status: () => ({ set: "haies", members: Array.from({ length: S.repliques }, (_, i) => ({ _id: i, name: "carnet" + (i + 1) + ":27017", health: 1, stateStr: i ? "SECONDARY" : "PRIMARY" })), ok: 1 }), conf: () => ({ _id: "haies", members: Array.from({ length: S.repliques }, (_, i) => ({ _id: i, host: "carnet" + (i + 1) + ":27017" })) }) } });
    const C = { espace: G, ici: () => ici, serveur: S, decouper, base: () => base(ici) }; Object.defineProperty(G, "db", { configurable: true, enumerable: true, get: () => base(ici), set: v => { ici = v.getName(); } });
    /* Rend visible la valeur d'un ordre : un curseur montre ses vingt premiers documents. */
    const montrer = v => { if (v === undefined) return null; const chez = v instanceof Database ? v.b : v instanceof Collection ? v.b + "." + v.n : null; if (chez !== null) return () => chez; if (v && v._fin) v = v._fin(); if (v instanceof Curseur) { v.i = 0; const L = v.tout; return l => { v.i = 0; return v.suite(l); }; } return l => typeof v === "string" ? v : inspecter(v, { largeur: l, profond: v && v._profond ? 99 : 6 }); };
    /* Un ordre à la fois. evaluer(code) l'exécute dans l'espace commun, et rend sa valeur. */
    C.jouer = (texte, evaluer, conseil) => {
      const { ordres, casse } = decouper(texte), R = [];
      for (const o of ordres) {
        const r = { ordre: o.texte, ligne: o.ligne, invite: ici, dit: [], valeur: undefined }; sorties = []; R.push(r); let m; const noms = new Set(S.base(ici).keys());
        try {
          if (m = o.texte.match(/^use\s+([\w-]+)$/)) { ici = m[1]; r.dit.push(() => "switched to db " + ici); }
          else if (m = o.texte.match(/^show\s+(\w+)$/)) r.dit.push(...montrerListe(m[1]));
          else if (o.texte === "it") { const s = suite; r.dit.push(l => s && s.suite(l) || "no cursor"); r.dit[0](80); if (s) { const i = s.i; r.dit[0] = l => { s.i = Math.max(0, i - (s.i === i ? 20 : 0)); return ""; }; const L = s.tout.slice(Math.max(0, i - 20 < 0 ? 0 : Math.floor((i - 1) / 20) * 20), i); r.dit[0] = l => L.length && !s.fini ? inspecter(L, { largeur: l }) + (i < s.tout.length ? '\nType "it" for more' : "") : "no cursor"; if (i >= s.tout.length) suite = null; } }
          else {
            const nu = o.texte.replace(/^(?:const|let)(?=[\s{[])/, "var").replace(/^class\s+(\w+)/, "var $1 = class $1"), v = evaluer(/^\{/.test(nu) && !/;/.test(nu) ? "(" + nu + ")" : nu); r.valeur = v instanceof Curseur ? v.tout : v instanceof Database || v instanceof Collection ? undefined : v && v._fin ? v._fin() : v; r.dit.push(...sorties); const f = nu.match(/^(?:async\s+)?function\s+(\w+)/), d = /^(var|class|let|const)\b/.test(nu) ? null : f ? () => "[Function: " + f[1] + "]" : montrer(v); if (d) { d(80); r.dit.push(d); }
          }
        } catch (e) { r.dit.push(...sorties.filter(s => !r.dit.includes(s))); r.erreur = e; r.titre = nommer(e); }
        r.sortie = (l = 80) => r.dit.map(f => f(l)).filter(s => s !== null && s !== "").join("\n"); sorties = null; if (conseil) r.avis = conseil(r, noms); if (r.erreur && /SyntaxError/.test(r.erreur.name)) break;
      }
      if (casse) R.push({ ordre: casse.texte || "", ligne: casse.ligne, invite: ici, sortie: () => "", erreur: Object.assign(new Error(casse.dit), { name: "SyntaxError" }), titre: () => "SyntaxError", casse: casse.dit }); return R;
    };
    const montrerListe = q => { if (/^(collections|tables)$/.test(q)) { const L = [...S.base(ici).values()].sort((a, b) => a.nom < b.nom ? -1 : 1), l = Math.max(0, ...L.map(c => c.nom.length)); return [() => L.map(c => c.vue ? c.nom.padEnd(l) + "  [view]" : c.nom).concat(L.some(c => c.vue) ? "system.views" : []).join("\n")]; } if (/^(dbs|databases)$/.test(q)) { const L = ["admin", ...[...S.bases].filter(([, B]) => B.size).map(([n]) => n), "config", "local"].sort(), l = Math.max(...L.map(n => n.length)); return [() => L.map(n => n.padEnd(l) + "  40.00 KiB").join("\n")]; } if (q === "users") return [l => inspecter(S.gens.filter(u => u.db === ici).map(u => ({ _id: u.db + "." + u.user, user: u.user, db: u.db, roles: u.roles })), { largeur: l })]; throw new Refus("MongoshInvalidInputError", "[COMMON-10001] '" + q + "' is not a valid argument for \"show\"."); };
    /* Une erreur, comme mongosh l'écrit : son nom, le nom de son code, son message, puis ce que le serveur ajoute. */
    const nommer = e => l => (e.name || "Error") + (e.codeName ? "[" + e.codeName + "]" : "") + ": " + e.message + (e.errInfo ? "\nAdditional information: " + inspecter(e.errInfo, { largeur: l, profond: 99 }) : "") + (e.result ? "\nResult: " + inspecter(e.result, { largeur: l, profond: 99 }) : "") + (e.writeErrors ? "\nWrite Errors: " + inspecter(e.writeErrors, { largeur: l, profond: 99 }) : "");
    C.charger = D => { for (const [n, L] of Object.entries(D)) { S.coll(ici, n, true).docs.push(...L.map(copier)); } };
    return C;
  }

  return { Serveur, ObjectId, Long, Decimal128, Refus, inspecter, copier, bouts, estObjet };
};
if (typeof module === "object" && module.exports) module.exports = MONGO;
