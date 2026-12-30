/* ===== Un petit MySQL, dans la page =====
   Il lit le SQL de MySQL 8 et répond comme lui : mêmes lignes, mêmes décimales, mêmes messages d'erreur, sans réseau.
   Il ne connaît que ce que les leçons enseignent ; le reste, il dit qu'il ne le connaît pas. Les données sont toutes petites :
   il relit tout à chaque fois, sans index ni ruse. À chaque vérification, _outils/jeu/banc-mysql.js joue les mêmes ordres
   sur un vrai serveur, et compare.

     const b = new MySQL.Base({ nom: "valbraise", maintenant: "2027-01-15 09:00:00" });
     b.jouer("SELECT 1 + 1 AS deux;")  →  { resultats: [{ colonnes: ["deux"], lignes: [["2"]] }] }, et « erreur » s'il refuse.

   Sommaire : 1. les refus — 2. les nombres et les textes — 3. lire un ordre — 4. les fonctions — 5. interroger
              — 6. les tables — 7. écrire dans les tables — 8. procédures, déclencheurs, transactions — 9. le client */
(function (ici, faire) { const M = Object.assign(faire({}), { faire }); if (typeof module === "object" && module.exports) module.exports = M; else ici.MySQL = M; })(this, function (autre) {
  "use strict";

  /* ---------- 1. les refus ---------- */
  class Refus extends Error { }
  const PHRASES = {
    1007: ["HY000", "Can't create database '%s'; database exists"], 1008: ["HY000", "Can't drop database '%s'; database doesn't exist"], 1046: ["3D000", "No database selected"],
    1048: ["23000", "Column '%s' cannot be null"], 1049: ["42000", "Unknown database '%s'"], 1050: ["42S01", "Table '%s' already exists"], 1051: ["42S02", "Unknown table '%s'"],
    1052: ["23000", "Column '%s' in %s is ambiguous"], 1054: ["42S22", "Unknown column '%s' in '%s'"],
    1055: ["42000", "Expression #%s of %s is not in GROUP BY clause and contains nonaggregated column '%s' which is not functionally dependent on columns in GROUP BY clause; this is incompatible with sql_mode=only_full_group_by"],
    1060: ["42S21", "Duplicate column name '%s'"], 1062: ["23000", "Duplicate entry '%s' for key '%s'"], 1064: ["42000", "You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near '%s' at line %s"],
    1066: ["42000", "Not unique table/alias: '%s'"], 1068: ["42000", "Multiple primary key defined"], 1072: ["42000", "Key column '%s' doesn't exist in table"], 1075: ["42000", "Incorrect table definition; there can be only one auto column and it must be defined as a key"],
    1067: ["42000", "Invalid default value for '%s'"], 1090: ["42000", "You can't delete all columns with ALTER TABLE; use DROP TABLE instead"], 1091: ["42000", "Can't DROP '%s'; check that column/key exists"], 1093: ["HY000", "You can't specify target table '%s' for update in FROM clause"],
    1109: ["42S02", "Unknown table '%s' in %s"], 1111: ["HY000", "Invalid use of group function"], 1136: ["21S01", "Column count doesn't match value count at row %s"],
    1140: ["42000", "In aggregated query without GROUP BY, expression #%s of %s contains nonaggregated column '%s'; this is incompatible with sql_mode=only_full_group_by"],
    1146: ["42S02", "Table '%s' doesn't exist"], 1172: ["42000", "Result consisted of more than one row"], 1222: ["21000", "The used SELECT statements have a different number of columns"],
    1235: ["42000", "This version of MySQL doesn't yet support '%s'"], 1241: ["21000", "Operand should contain %s column(s)"], 1242: ["21000", "Subquery returns more than 1 row"], 1248: ["42000", "Every derived table must have its own alias"],
    1264: ["22003", "Out of range value for column '%s' at row %s"], 1265: ["01000", "Data truncated for column '%s' at row %s"], 1292: ["22007", "Incorrect %s value: '%s' for column '%s' at row %s"], 1304: ["42000", "%s %s already exists"], 1305: ["42000", "%s %s does not exist"],
    1318: ["42000", "Incorrect number of arguments for %s %s; expected %s, got %s"], 1327: ["42000", "Undeclared variable: %s"], 1331: ["42000", "Duplicate variable: %s"], 1359: ["HY000", "Trigger already exists"], 1360: ["HY000", "Trigger does not exist"],
    1362: ["HY000", "Updating of %s row is not allowed in %strigger"], 1363: ["HY000", "There is no %s row in on %s trigger"], 1364: ["HY000", "Field '%s' doesn't have a default value"], 1366: ["HY000", "Incorrect %s value: '%s' for column '%s' at row %s"],
    1406: ["22001", "Data too long for column '%s' at row %s"], 1414: ["42000", "OUT or INOUT argument %s for routine %s is not a variable or NEW pseudo-variable in BEFORE trigger"], 1442: ["HY000", "Can't update table '%s' in stored function/trigger because it is already used by statement which invoked this stored function/trigger."],
    1451: ["23000", "Cannot delete or update a parent row: a foreign key constraint fails (%s)"], 1452: ["23000", "Cannot add or update a child row: a foreign key constraint fails (%s)"], 1582: ["42000", "Incorrect parameter count in the call to native function '%s'"],
    1630: ["42000", "FUNCTION %s.%s does not exist. Check the 'Function Name Parsing and Resolution' section in the Reference Manual"], 1644: ["45000", "%s"], 1701: ["42000", "Cannot truncate a table referenced in a foreign key constraint (%s)"],
    1061: ["42000", "Duplicate key name '%s'"], 1822: ["HY000", "Failed to add the foreign key constraint. Missing index for constraint '%s' in the referenced table '%s'"], 1824: ["HY000", "Failed to open the referenced table '%s'"], 1828: ["HY000", "Cannot drop column '%s': needed in a foreign key constraint '%s'"], 1829: ["HY000", "Cannot drop column '%s': needed in a foreign key constraint '%s' of table '%s'"],
    3730: ["HY000", "Cannot drop table '%s' referenced by a foreign key constraint '%s' on table '%s'."], 3636: ["HY000", "Recursive query aborted after %s iterations. Try increasing @@cte_max_recursion_depth to a larger value."], 3780: ["HY000", "Referencing column '%s' and referenced column '%s' in foreign key constraint '%s' are incompatible."],
    3813: ["HY000", "Column check constraint '%s' references other column."], 3819: ["HY000", "Check constraint '%s' is violated."], 3820: ["42000", "Check constraint '%s' refers to non-existing column '%s'."], 3822: ["HY000", "Duplicate check constraint name '%s'."], 3959: ["HY000", "Check constraint '%s' uses column '%s', hence column cannot be dropped or renamed."],
    1553: ["HY000", "Cannot drop index '%s': needed in a foreign key constraint"], 1471: ["HY000", "The target table %s of the %s is not insertable-into"], 3593: ["HY000", "You cannot use the window function '%s' in this context.'"], 3940: ["HY000", "Constraint '%s' does not exist."]
  };
  const refus = (code, ...a) => { if (autre.refus) autre.refus(code, a); const x = new Refus("ERROR " + (code > 9999 ? 1292 : code) + " (" + PHRASES[code][0] + "): " + PHRASES[code][1].replace(/%s/g, () => a.shift())); x.code = code; throw x; };
  const octets = (s, n) => { let t = ""; for (const c of s) { if ((n -= new TextEncoder().encode(c).length) < 0) break; t += c; } return t; };      // MySQL coupe sa citation à 80 octets
  const inconnu = quoi => { throw new Refus("Ce petit " + (autre.nom || "MySQL") + " ne connaît pas " + quoi + "."); };

  /* ---------- 2. les nombres et les textes ---------- */
  class Dec {                                                      // un nombre exact : v sans sa virgule, s chiffres après elle
    constructor(v, s = 0) { this.v = BigInt(v); this.s = s; }
    a(s) {                                                         // avec s chiffres après la virgule, arrondi
      if (s >= this.s) return new Dec(this.v * 10n ** BigInt(s - this.s), s);
      const d = 10n ** BigInt(this.s - s), v = this.v < 0n ? -this.v : this.v, q = (v + d / 2n) / d;
      return new Dec(this.v < 0n ? -q : q, s);
    }
    toString() { const t = String(this.v < 0n ? -this.v : this.v).padStart(this.s + 1, "0"); return (this.v < 0n ? "-" : "") + (this.s ? t.slice(0, -this.s) + "." + t.slice(-this.s) : t); }
    toJSON() { return String(this); }
    valueOf() { return Number(String(this)); }
  }
  const exact = t => { const m = String(t).match(/^\s*([-+]?)(\d*)\.?(\d*)\s*$/); return m && (m[2] || m[3]) ? new Dec(m[1].replace("+", "") + m[2] + m[3], m[3].length) : null; };
  const un = new Dec(1), zero = new Dec(0), bool = b => b === null ? null : b ? un : zero;
  let strict = false;                                              // en écrivant, « abc » n'est pas un nombre ; en lisant, il vaut zéro
  const nombre = v => { if (v instanceof Dec || typeof v === "number") return v; const m = String(v).match(/^\s*[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?/i); if (strict && (!m || String(v).slice(m[0].length).trim())) refus(12920, "DOUBLE", v); return m ? +m[0] : 0; };
  const vrai = v => v !== null && +nombre(v) !== 0;
  const texte = v => v === null ? null : String(v), bas = s => s.toLowerCase();
  const quotient = (a, b, s) => b.v === 0n ? null : new Dec(a.v * 10n ** BigInt(s + 1 + b.s) / (b.v * 10n ** BigInt(a.s)), s + 1).a(s);
  function calcul(o, a, b) {
    if (a === null || b === null) return null;
    a = nombre(a); b = nombre(b);
    if (!(a instanceof Dec && b instanceof Dec)) {
      a = +a; b = +b;
      return o === "+" ? a + b : o === "-" ? a - b : o === "*" ? a * b : b === 0 ? null : o === "/" ? a / b : o === "%" ? a % b : new Dec(Math.trunc(a / b));
    }
    const s = Math.max(a.s, b.s), x = a.a(s).v, y = b.a(s).v;
    return o === "+" ? new Dec(x + y, s) : o === "-" ? new Dec(x - y, s) : o === "*" ? new Dec(a.v * b.v, a.s + b.s) : y === 0n ? null : o === "/" ? quotient(a, b, a.s + 4) : o === "%" ? new Dec(x % y, s) : new Dec(x / y);
  }
  const ALPHABET = autre.alphabet || new Intl.Collator("en", { sensitivity: "base" });        // utf8mb4_0900_ai_ci : ni majuscules, ni accents
  const plat = autre.plat || (s => s.normalize("NFD").replace(/\p{M}+/gu, "").toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae"));
  function comparer(a, b) {
    if (a === null || b === null) return null;
    if (typeof a === "string" && typeof b === "string") return ALPHABET.compare(a, b);
    const c = calcul("-", a, b); return c instanceof Dec ? (c.v < 0n ? -1 : c.v > 0n ? 1 : 0) : c;
  }
  const cle = v => v === null ? "∅" : typeof v === "string" ? "t" + plat(v) : "n" + +v;
  const cles = l => l.map(cle).join("\u0001");
  const uniques = (l, f) => { const vus = new Set(); return l.filter(x => { const k = f(x); return !vus.has(k) && vus.add(k); }); };
  const porter = (v, s) => v instanceof Dec && s > v.s ? v.a(s) : v;                          // 0 devient 0.00 à côté d'un prix
  const large = l => l.includes(undefined) ? undefined : Math.max(-1, ...l);                  // undefined : pas un nombre exact ; -1 : NULL

  /* Une date est un texte : « 2027-01-15 », ou « 2027-01-15 09:00:00 ». */
  const lireDate = v => {
    const m = String(v).match(/^\s*(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?/); if (!m) return null;
    const t = Date.UTC(m[1], m[2] - 1, m[3], m[4] || 0, m[5] || 0, m[6] || 0), d = new Date(t);
    return d.getUTCMonth() === m[2] - 1 && d.getUTCDate() === +m[3] ? { t, d, heure: m[4] !== undefined } : null;
  };
  const ecrireDate = (t, heure) => new Date(t).toISOString().slice(0, heure ? 19 : 10).replace("T", " ");
  const JOURS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], MOIS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const DUREES = { SECOND: 1e3, MINUTE: 6e4, HOUR: 36e5, DAY: 864e5, WEEK: 6048e5 };
  function decaler(v, n, unite, sens) {
    const x = lireDate(v); if (!x || n === null) return null;
    n = sens * Number(nombre(n)); const m = { MONTH: 1, QUARTER: 3, YEAR: 12 }[unite];
    if (!m) return ecrireDate(x.t + n * DUREES[unite], x.heure || /SECOND|MINUTE|HOUR/.test(unite));
    const d = x.d, jour = d.getUTCDate(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + n * m);
    d.setUTCDate(Math.min(jour, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate()));
    return ecrireDate(+d, x.heure);
  }

  /* ---------- 3. lire un ordre ---------- */
  const JETON = /(\s+|--(?=\s|$)[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/)|('(?:[^'\\]|\\[\s\S]|'')*'|"(?:[^"\\]|\\[\s\S]|"")*")|`((?:[^`]|``)+)`|((?:\d+\.?\d*(?:e[-+]?\d+)?|\.\d+)(?![\p{L}_$\d]))|(@@?[\w$.]+)|([\p{L}\d_$]+)|(<=>|<>|!=|<=|>=|:=|&&|\|\||[^\s])/uy;
  const RESERVES = autre.reserves || new Set("ADD ALL ALTER AND AS ASC BEFORE BETWEEN BY CALL CASCADE CASE CHANGE CHAR CHECK COLUMN CONDITION CONSTRAINT CONTINUE CREATE CROSS CURRENT_DATE CURRENT_TIMESTAMP CURRENT_USER CURSOR DATABASE DATABASES DECIMAL DECLARE DEFAULT DELETE DENSE_RANK DESC DESCRIBE DETERMINISTIC DISTINCT DIV DOUBLE DROP EACH ELSE ELSEIF EMPTY EXCEPT EXISTS EXIT EXPLAIN FALSE FETCH FLOAT FOR FOREIGN FROM FULLTEXT FUNCTION GRANT GROUP GROUPS HAVING IF IGNORE IN INDEX INNER INOUT INSERT INT INTEGER INTERSECT INTERVAL INTO IS ITERATE JOIN KEY KEYS LAG LAST_VALUE LEAD LEAVE LEFT LIKE LIMIT LINES LOAD LOCK LOOP MATCH MOD NATURAL NOT NTILE NULL OF ON OPTION OR ORDER OUT OUTER OVER PARTITION PRIMARY PROCEDURE RANGE RANK READ RECURSIVE REFERENCES REGEXP RENAME REPEAT REPLACE RESTRICT RETURN REVOKE RIGHT RLIKE ROW ROWS ROW_NUMBER SELECT SEPARATOR SET SHOW SIGNAL SMALLINT SYSTEM TABLE THEN TINYINT TO TRIGGER TRUE UNION UNIQUE UNLOCK UNSIGNED UPDATE USAGE USE USING VALUES VARCHAR WHEN WHERE WHILE WINDOW WITH WRITE XOR".split(" "));
  const FENETRES = new Set("ROW_NUMBER RANK DENSE_RANK NTILE LAG LEAD FIRST_VALUE LAST_VALUE".split(" ")), AGREGATS = autre.agregats || new Set("COUNT SUM AVG MIN MAX GROUP_CONCAT".split(" "));
  const APPELS = new Set(("IF LEFT RIGHT REPLACE REPEAT MOD CHAR DATABASE INSERT VALUES " + [...FENETRES].join(" ")).split(" "));      // réservés, mais ce sont aussi des fonctions
  const COLLEES = new Set("CAST COUNT CURDATE CURTIME DATE_ADD DATE_SUB EXTRACT GROUP_CONCAT MAX MID MIN NOW POSITION SUBSTR SUBSTRING SUM SYSDATE TRIM".split(" "));   // pas d'espace avant la parenthèse
  const GRAMMAIRE = new Set("COUNT SUM AVG MIN MAX GROUP_CONCAT IF LEFT RIGHT COALESCE MOD REPLACE SUBSTRING SUBSTR MID DATE_ADD DATE_SUB ADDDATE SUBDATE NOW CURDATE YEAR MONTH DAY HOUR MINUTE SECOND QUARTER DATE TRUNCATE REPEAT FORMAT CHAR ROW_NUMBER RANK DENSE_RANK NTILE LAG LEAD FIRST_VALUE LAST_VALUE".split(" "));      // des mots de la grammaire, pas des fonctions comme les autres
  const UNITES = ["SECOND", "MINUTE", "HOUR", "DAY", "WEEK", "MONTH", "QUARTER", "YEAR"];
  const denouer = t => t.slice(1, -1).replace(t[0] === "'" ? /''|\\([\s\S])/g : /""|\\([\s\S])/g, (x, c) => c === undefined ? x[0] : c === "%" || c === "_" ? x : { n: "\n", t: "\t", r: "\r", 0: "\0" }[c] || c);
  const op = (o, a, b) => ({ t: "op", o, a, b }), lit = v => ({ t: "lit", v });

  class Lecteur {
    constructor(texte) { this.texte = texte; this.J = []; this.i = 0; this.jetons(texte); }
    jetons(texte) {
      JETON.lastIndex = 0;
      for (let m, colle = true; m = JETON.exec(texte);) {
        if (m[1] !== undefined) { colle = false; continue; }
        const k = m[2] !== undefined ? "txt" : m[3] !== undefined ? "nom" : m[4] !== undefined ? "num" : m[5] !== undefined ? "var" : m[6] !== undefined ? "mot" : "op";
        const v = k === "txt" ? denouer(m[2]) : k === "nom" ? m[3].replace(/``/g, "`") : m[0];
        this.J.push({ k, v, u: k === "mot" || k === "op" ? v.toUpperCase() : null, d: m.index, f: JETON.lastIndex, colle }); colle = true;
      }
      this.J.push({ k: "fin", v: "", u: null, d: texte.length, f: texte.length });
    }
    get j() { return this.J[this.i]; }
    faute(j = this.j) { const d = this.J[0].d; refus(1064, octets(this.texte.slice(j.d), 80), this.texte.slice(d, j.d).split("\n").length); }
    est(...m) { return m.includes(this.j.u); }
    prend(...m) { return this.est(...m) ? this.J[this.i++].u : ""; }
    suite(...m) { if (!m.every((x, k) => (this.J[this.i + k] || {}).u === x)) return false; this.i += m.length; return true; }
    veut(...m) { for (const x of m) if (!this.prend(x)) this.faute(); return true; }
    nom() { const j = this.j; if (j.k !== "nom" && (j.k !== "mot" || RESERVES.has(j.u))) this.faute(); this.i++; return j.v; }
    liste(f) { const l = [f()]; while (this.prend(",")) l.push(f()); return l; }
    entre(f) { this.veut("("); const r = f(); this.veut(")"); return r; }
    noms() { return this.entre(() => this.liste(() => this.nom())); }
    entier() { const j = this.j; if (j.k !== "num" || !/^\d+$/.test(j.v)) this.faute(); this.i++; return +j.v; }
    chaine() { const j = this.j; if (j.k !== "txt") this.faute(); this.i++; return j.v; }

    /* Les expressions, de ce qui lie le moins à ce qui lie le plus. */
    expr() { let a = this.xor(); while (this.prend("OR", "||")) a = op("OR", a, this.xor()); return a; }
    xor() { let a = this.et(); while (this.prend("XOR")) a = op("XOR", a, this.et()); return a; }
    et() { let a = this.non(); while (this.prend("AND", "&&")) a = op("AND", a, this.non()); return a; }
    non() { return this.prend("NOT") ? { t: "non", a: this.non() } : this.compare(); }
    compare() {
      for (let a = this.somme(); ;) {
        const o = this.prend("=", "<=>", "<", ">", "<=", ">=", "<>", "!=");
        if (o) { const q = this.prend("ANY", "SOME", "ALL"); a = q ? { t: "tous", o, a, q: this.entre(() => this.requete()), tous: q === "ALL" } : op(o === "!=" ? "<>" : o, a, this.somme()); continue; }
        if (this.prend("IS")) { const non = !!this.prend("NOT"); a = { t: "est", a, non, quoi: this.prend("NULL", "TRUE", "FALSE") || this.faute() }; continue; }
        const d = this.i, non = !!this.prend("NOT");
        if (this.prend("LIKE")) a = { t: "like", a, b: this.somme(), ech: this.prend("ESCAPE") ? this.chaine() : "\\", non };
        else if (this.prend("REGEXP", "RLIKE")) a = { t: "motif", a, b: this.somme(), non };
        else if (this.prend("BETWEEN")) { const b = this.somme(); this.veut("AND"); a = { t: "entre", a, b, c: this.somme(), non }; }
        else if (this.prend("IN")) a = this.entre(() => this.est("SELECT", "WITH") ? { t: "dans", a, q: this.requete(), non } : { t: "dans", a, l: this.liste(() => this.expr()), non });
        else { this.i = d; return a; }
      }
    }
    somme() { let a = this.produit(), o; while (o = this.prend("+", "-")) a = this.est("INTERVAL") ? { t: "fn", n: o === "+" ? "DATE_ADD" : "DATE_SUB", args: [a, this.intervalle()] } : op(o, a, this.produit()); return a; }
    produit() { let a = this.unaire(), o; while (o = this.prend("*", "/", "%", "DIV", "MOD")) a = op(o === "MOD" ? "%" : o, a, this.unaire()); return a; }
    unaire() {
      if (this.prend("-")) { const a = this.unaire(); return a.t === "lit" && a.v instanceof Dec ? lit(new Dec(-a.v.v, a.v.s)) : op("-", lit(zero), a); }
      if (this.prend("+")) return this.unaire();
      return this.prend("!") ? { t: "non", a: this.unaire() } : this.primaire();
    }
    intervalle() { this.veut("INTERVAL"); const n = this.expr(); return { t: "duree", n, unite: this.prend(...UNITES) || this.faute() }; }
    primaire() {
      const j = this.j, apres = this.J[this.i + 1] || {};
      if (j.k === "num") { this.i++; return lit(/e/i.test(j.v) ? +j.v : exact(j.v)); }
      if (j.k === "txt") { this.i++; return lit(j.v); }
      if (j.k === "var") { this.i++; return this.prend(":=") ? { t: "pose", n: bas(j.v), e: this.expr() } : { t: "var", n: bas(j.v) }; }
      if (this.prend("(")) {
        if (this.est("SELECT", "WITH")) { const q = this.requete(); this.veut(")"); return { t: "sous", q }; }
        const l = this.liste(() => this.expr()); this.veut(")"); return l.length > 1 ? { t: "rang", l } : l[0];
      }
      if (this.prend("NULL")) return lit(null);
      if (this.prend("TRUE")) return lit(un);
      if (this.prend("FALSE")) return lit(zero);
      if (this.prend("DEFAULT")) return { t: "defaut" };
      if (this.prend("CASE")) {
        const sur = this.est("WHEN") ? null : this.expr(), cas = []; while (this.prend("WHEN")) { const si = this.expr(); this.veut("THEN"); cas.push([si, this.expr()]); }
        if (!cas.length) this.faute(); const sinon = this.prend("ELSE") ? this.expr() : lit(null); this.veut("END"); return { t: "cas", sur, cas, sinon };
      }
      if (this.prend("EXISTS")) return { t: "existe", q: this.entre(() => this.requete()) };
      if (this.est("CURRENT_DATE", "CURRENT_TIMESTAMP")) { const n = this.prend("CURRENT_DATE", "CURRENT_TIMESTAMP"); if (this.prend("(")) this.veut(")"); return { t: "fn", n: n === "CURRENT_DATE" ? "CURDATE" : "NOW", args: [] }; }
      if (this.est("DATE", "TIMESTAMP") && apres.k === "txt") { this.i++; return lit(this.chaine()); }
      if (j.k === "mot" && apres.u === "(" && (!RESERVES.has(j.u) || APPELS.has(j.u))) return this.fonction();
      const n = this.nom(); if (!this.prend(".")) return { t: "col", n };
      const m = this.nom(); return this.prend(".") ? { t: "col", q: m, n: this.nom() } : { t: "col", q: n, n: m };
    }
    fonction() {
      const j = this.J[this.i++], n = { SUBSTR: "SUBSTRING", MID: "SUBSTRING", CEILING: "CEIL", POW: "POWER", CHARACTER_LENGTH: "CHAR_LENGTH", UCASE: "UPPER", LCASE: "LOWER", SYSDATE: "NOW", DAYOFMONTH: "DAY", ADDDATE: "DATE_ADD", SUBDATE: "DATE_SUB", SCHEMA: "DATABASE" }[j.u] || j.u, f = { t: "fn", n, args: [], dit: j.v };
      if (COLLEES.has(j.u) && !this.j.colle) { this.i++; if (this.est("*")) this.faute(); f.decolle = true; this.i--; }
      this.veut("(");
      if (n === "CAST") { const a = this.expr(); this.veut("AS"); const type = this.type(true); this.veut(")"); return { t: "cast", a, type }; }
      if (n === "CONVERT") { const a = this.expr(); this.veut(","); const type = this.type(true); this.veut(")"); return { t: "cast", a, type }; }
      if (n === "VALUES") { const c = this.nom(); this.veut(")"); return { t: "valeur", n: c }; }
      if (n === "EXTRACT") { f.n = this.prend(...UNITES) || this.faute(); this.veut("FROM"); f.args = [this.expr()]; this.veut(")"); return f; }
      if (n === "TRIM") { const cote = this.prend("BOTH", "LEADING", "TRAILING"); let a = this.est("FROM") ? lit(" ") : this.expr(); if (this.prend("FROM")) f.args = [this.expr(), a, lit(cote || "BOTH")]; else f.args = [a]; this.veut(")"); return f; }
      if (/^TIMESTAMP(DIFF|ADD)$/.test(n)) { f.args = [lit(this.prend(...UNITES) || this.faute())]; this.veut(","); f.args.push(...this.liste(() => this.expr())); this.veut(")"); return f; }
      if (AGREGATS.has(n) && this.est(")")) this.faute();
      if (this.est("*") && n === "COUNT") { this.i++; f.etoile = true; }
      else if (!this.est(")")) {
        if (AGREGATS.has(n) && this.prend("DISTINCT", "ALL") === "DISTINCT") f.distinct = true;
        f.args = this.liste(() => {
          if (/^DATE_(ADD|SUB)$/.test(j.u) && this.J[this.i - 1].u === "," && !this.est("INTERVAL")) this.faute();
          if (this.est("INTERVAL")) return this.intervalle(); const e = this.expr();
          if (!GRAMMAIRE.has(j.u) && (this.prend("AS") || this.j.k === "txt" || (/mot|nom/.test(this.j.k) && !RESERVES.has(this.j.u)))) { this.i++; f.surnom = true; }      // CONCAT(nom ' ') : MySQL y lit un surnom, et s'étonne plus loin
          return e;
        });
        if (n === "SUBSTRING" && this.prend("FROM")) { f.args.push(this.expr()); if (this.prend("FOR")) f.args.push(this.expr()); }
        if (n === "GROUP_CONCAT") { if (this.suite("ORDER", "BY")) f.ordre = this.ordres(); if (this.prend("SEPARATOR")) f.sep = this.chaine(); }
      }
      this.veut(")"); if (f.surnom) refus(1583, j.v);
      if (this.prend("OVER")) f.over = this.est("(") ? this.entre(() => this.cadre()) : { nom: this.nom() };
      else if (FENETRES.has(n)) this.faute();
      return f;
    }
    cadre() {
      const o = { part: this.suite("PARTITION", "BY") ? this.liste(() => this.expr()) : [], ordre: this.suite("ORDER", "BY") ? this.ordres() : [] }, g = this.prend("ROWS", "RANGE");
      if (g) {
        const borne = () => this.suite("UNBOUNDED", "PRECEDING") ? -Infinity : this.suite("UNBOUNDED", "FOLLOWING") ? Infinity : this.suite("CURRENT", "ROW") ? 0 : (n => this.prend("PRECEDING") ? -n : (this.veut("FOLLOWING"), n))(this.entier());
        if (this.prend("BETWEEN")) { const a = borne(); this.veut("AND"); o.bornes = [g, a, borne()]; } else o.bornes = [g, borne(), 0];
      }
      return o;
    }
    ordres() { return this.liste(() => { const e = this.expr(); return { e, desc: this.prend("ASC", "DESC") === "DESC" }; }); }

    /* Une requête entière : WITH, les SELECT et leurs réunions, l'ordre, la limite. */
    requete() {
      const q = { t: "requete" };
      if (this.prend("WITH")) {
        const rec = !!this.prend("RECURSIVE");
        q.ctes = this.liste(() => { const nom = this.nom(), cols = this.est("(") ? this.noms() : null; this.veut("AS"); return { nom, cols, rec, q: this.entre(() => this.requete()) }; });
      }
      q.corps = this.reunion();
      return this.finir(q);
    }
    finir(q) {
      if (this.suite("ORDER", "BY")) q.ordre = this.ordres();
      if (this.prend("LIMIT")) { const n = () => this.j.k === "num" ? lit(new Dec(this.entier())) : { t: "col", n: this.nom() }; q.limite = n(); if (this.prend(",")) { q.saut = q.limite; q.limite = n(); } else if (this.prend("OFFSET")) q.saut = n(); }
      if (this.prend("INTO")) q.dans = this.cibles();
      return q;
    }
    cibles() { return this.liste(() => this.j.k === "var" ? { t: "var", n: bas(this.J[this.i++].v) } : { t: "col", n: this.nom() }); }
    reunion() {
      const suivre = (terme, ...m) => { let a = terme(), o; while (o = this.prend(...m)) { const tout = this.prend("ALL", "DISTINCT") === "ALL"; a = { t: "ens", o, tout, a, b: terme() }; } return a; };
      return suivre(() => suivre(() => this.terme(), "INTERSECT"), "UNION", "EXCEPT");
    }
    terme() {
      if (this.prend("(")) { const q = this.requete(); this.veut(")"); return q; }
      return this.coeur();
    }
    coeur() {
      if (!this.prend("SELECT")) this.faute();
      const q = { t: "coeur", distinct: this.prend("DISTINCT", "ALL") === "DISTINCT" };
      q.items = this.liste(() => {
        if (this.prend("*")) return { etoile: true };
        const j = this.j; if (/mot|nom/.test(j.k) && (this.J[this.i + 1] || {}).u === "." && (this.J[this.i + 2] || {}).u === "*") { this.i += 3; return { etoile: true, q: j.v }; }
        const e = this.expr(), fin = this.J[this.i - 1].f, brut = this.texte.slice(j.d, fin);
        const alias = this.prend("AS") ? (this.j.k === "txt" ? this.chaine() : this.nom()) : this.j.k === "txt" ? this.chaine() : /mot|nom/.test(this.j.k) && !RESERVES.has(this.j.u) ? this.nom() : null;
        return { e, alias, nom: alias !== null ? alias : e.t === "col" ? e.n : e.t === "lit" && typeof e.v === "string" ? e.v : brut };
      });
      if (this.prend("INTO")) q.dans = this.cibles();
      if (this.prend("FROM")) q.de = this.tables();
      if (this.prend("WHERE")) q.ou = this.expr();
      if (this.suite("GROUP", "BY")) { q.groupe = this.liste(() => { const e = this.expr(); this.prend("ASC", "DESC") && this.faute(this.J[this.i - 1]); return e; }); if (this.suite("WITH", "ROLLUP")) inconnu("WITH ROLLUP"); }
      if (this.prend("HAVING")) q.ayant = this.expr();
      if (this.prend("WINDOW")) { q.fenetres = {}; this.liste(() => { const n = this.nom(); this.veut("AS"); q.fenetres[bas(n)] = this.entre(() => this.cadre()); }); }
      return q;
    }
    tables() { let a = this.jointures(); while (this.prend(",")) a = { t: "join", g: "INNER", a, b: this.jointures() }; return a; }
    jointures() {
      let a = this.table();
      for (; ;) {
        const nat = this.prend("NATURAL"), g = this.prend("INNER", "CROSS", "LEFT", "RIGHT"); if (/LEFT|RIGHT/.test(g)) this.prend("OUTER");
        if (!this.prend("JOIN")) { if (nat || g) this.faute(); return a; }
        const j = { t: "join", g: /LEFT|RIGHT/.test(g) ? g : "INNER", a, b: this.table(), nat: !!nat };
        if (this.prend("ON")) j.on = this.expr(); else if (this.prend("USING")) j.par = this.noms(); else if (/LEFT|RIGHT/.test(g) && !nat) this.faute();
        a = j;
      }
    }
    table() {
      if (this.prend("(")) {
        if (!this.est("SELECT", "WITH", "(")) { const t = this.tables(); this.veut(")"); return t; }
        const q = this.requete(); this.veut(")"); this.prend("AS"); if (!/mot|nom/.test(this.j.k) || RESERVES.has(this.j.u)) refus(1248);
        return { t: "derivee", q, alias: this.nom(), cols: this.est("(") ? this.noms() : null };
      }
      const t = { t: "table", ...this.cible() }; if (this.prend("AS") || (/mot|nom/.test(this.j.k) && !RESERVES.has(this.j.u))) t.alias = this.nom();
      return t;
    }
    cible() { const n = this.nom(); return this.prend(".") ? { db: n, nom: this.nom() } : { nom: n }; }

    /* Les types : d'abord ce qu'ils sont, puis comment DESCRIBE les écrit. */
    type(cast) {
      const j = this.j; if (j.k !== "mot") this.faute(); this.i++;
      let n = { INTEGER: "INT", NUMERIC: "DECIMAL", DEC: "DECIMAL", REAL: "DOUBLE", BOOLEAN: "TINYINT", BOOL: "TINYINT" }[j.u] || j.u; const taille = () => this.est("(") ? this.entre(() => this.liste(() => this.entier())) : [];
      if (cast) {
        if (/^(SIGNED|UNSIGNED)$/.test(n)) { this.prend("INT", "INTEGER"); return { k: "int", nom: "bigint", max: 2 ** 63, cast }; }
        if (!/^(CHAR|DECIMAL|DATE|DATETIME|DOUBLE|FLOAT|TIME|YEAR|JSON|BINARY|NCHAR)$/.test(n)) this.faute(j);
      }
      const ENTIERS = { TINYINT: 7, SMALLINT: 15, MEDIUMINT: 23, INT: 31, BIGINT: 63 };
      if (n in ENTIERS) { const t = taille(), non = !!this.prend("UNSIGNED"); return { k: "int", nom: bas(n) + (n === "TINYINT" && (t[0] === 1 || /^BOOL/.test(j.u)) && !non ? "(1)" : "") + (non ? " unsigned" : ""), min: non ? 0 : -(2 ** ENTIERS[n]), max: 2 ** (ENTIERS[n] + (non ? 1 : 0)) - 1 }; }
      if (n === "DECIMAL") { const [p = 10, s = 0] = taille(); const non = !!this.prend("UNSIGNED"); return { k: "dec", p, s, min: non ? 0 : -Infinity, nom: "decimal(" + p + "," + s + ")" + (non ? " unsigned" : ""), cast }; }
      if (n === "DOUBLE" || n === "FLOAT") { this.prend("PRECISION"); taille(); return { k: "dbl", nom: bas(n) }; }
      if (n === "VARCHAR" || n === "CHAR" || n === "NCHAR") { if (n === "VARCHAR" && !this.est("(")) this.faute(); const [t] = taille(); return { k: "txt", n: t || (cast ? undefined : 1), nom: bas(n) + "(" + (t || 1) + ")", cast }; }
      if (/^(TINY|MEDIUM|LONG)?TEXT$/.test(n)) return { k: "txt", nom: bas(n), n: 65535 };
      if (n === "ENUM") { const vals = this.entre(() => this.liste(() => this.chaine())); return { k: "enum", vals, nom: "enum(" + vals.map(v => "'" + v + "'").join(",") + ")" }; }
      if (/^(DATE|DATETIME|TIMESTAMP)$/.test(n)) { taille(); return { k: n === "DATE" ? "date" : "moment", nom: bas(n), cast }; }
      if (/^(TIME|YEAR|JSON|BINARY|BLOB)$/.test(n)) inconnu("le type " + n);
      this.faute(j);
    }
    /* Une colonne : son type, puis ses règles, dans n'importe quel ordre. */
    colonne() {
      const c = { nom: this.nom(), type: this.type(), nul: true, def: null }, r = [];
      for (; ;) {
        if (this.suite("NOT", "NULL")) c.nul = false; else if (this.prend("NULL")) c.nul = true;
        else if (this.prend("DEFAULT")) c.def = this.est("(") ? this.entre(() => this.expr()) : this.unaire();
        else if (this.suite("ON", "UPDATE")) { this.primaire(); c.maj = true; }
        else if (this.prend("AUTO_INCREMENT")) c.auto = true;
        else if (this.suite("PRIMARY", "KEY")) r.push({ g: "pk", cols: [c.nom] });
        else if (this.prend("UNIQUE")) { this.prend("KEY"); r.push({ g: "uni", cols: [c.nom] }); }
        else if (this.prend("COMMENT")) this.chaine();
        else if (this.prend("REFERENCES")) { this.cible(); if (this.est("(")) this.noms(); while (this.prend("ON")) { this.prend("DELETE", "UPDATE"); this.action(); } }      // écrit sur la colonne, MySQL 8 le lit et l'oublie
        else if (this.est("CONSTRAINT", "CHECK")) r.push({ ...this.regle(), sur: c.nom });
        else return [c, ...r];
      }
    }
    action() { return this.prend("CASCADE", "RESTRICT") || (this.suite("SET", "NULL") ? "SET NULL" : this.suite("NO", "ACTION") ? "NO ACTION" : this.faute()); }
    regle() {
      const nom = this.prend("CONSTRAINT") && !this.est("PRIMARY", "UNIQUE", "FOREIGN", "CHECK") ? this.nom() : null, d = this.i;
      if (this.suite("PRIMARY", "KEY")) return { g: "pk", cols: this.noms() };
      if (this.prend("UNIQUE")) { this.prend("KEY", "INDEX"); return { g: "uni", nom: this.est("(") ? nom : this.nom(), cols: this.noms() }; }
      if (this.suite("FOREIGN", "KEY")) {
        const cols = (this.est("(") || this.nom(), this.noms()); this.veut("REFERENCES"); const ref = this.cible().nom, f = { g: "fk", nom, cols, ref, refs: this.noms() };
        while (this.prend("ON")) { const q = this.prend("DELETE", "UPDATE") || this.faute(); f[q === "DELETE" ? "suppr" : "maj"] = this.action(); } return f;
      }
      if (this.prend("CHECK")) { const e = this.entre(() => this.expr()); this.suite("NOT", "ENFORCED"); this.prend("ENFORCED"); return { g: "check", nom, e }; }
      if (!nom && this.prend("KEY", "INDEX")) return { g: "index", nom: this.est("(") ? null : this.nom(), cols: this.noms() };
      this.i = d; this.faute();
    }
    options(o = {}) { for (; ; this.prend(",")) { const d = this.suite("DEFAULT", "CHARACTER", "SET") || this.suite("DEFAULT", "CHARSET") || this.suite("CHARACTER", "SET") || this.prend("CHARSET") || this.suite("DEFAULT", "COLLATE") || this.prend("COLLATE", "ENGINE", "AUTO_INCREMENT", "COMMENT"); if (!d) return o; this.prend("="); o[d] = this.J[this.i++].v; } }

    /* Un ordre : le premier mot dit lequel. */
    ordre() {
      const j = this.j, si = (...m) => this.suite("IF", ...m);
      if (this.est("SELECT", "WITH", "(")) return this.requete();
      if (this.prend("INSERT", "REPLACE")) {
        const o = { t: "insert", ignore: !!this.prend("IGNORE"), remplace: j.u === "REPLACE" }; this.prend("INTO"); Object.assign(o, this.cible());
        if (this.est("(") && !/^(SELECT|WITH)$/.test(this.J[this.i + 1].u)) { this.i++; o.cols = this.est(")") ? [] : this.liste(() => this.nom()); this.veut(")"); }
        if (this.prend("VALUES", "VALUE")) o.valeurs = this.liste(() => this.entre(() => this.est(")") ? [] : this.liste(() => this.expr())));
        else if (!o.cols && this.prend("SET")) { const l = this.affectations(); o.cols = l.map(x => x.c.n); o.valeurs = [l.map(x => x.e)]; }
        else if (this.est("SELECT", "WITH", "(")) o.q = this.requete(); else this.faute();
        if (o.valeurs && this.prend("AS")) o.alias = this.nom();
        if (this.suite("ON", "DUPLICATE", "KEY", "UPDATE")) o.sinon = this.affectations();
        return o;
      }
      if (this.prend("UPDATE")) { const o = { t: "update", de: this.tables() }; this.veut("SET"); o.pose = this.affectations(); if (this.prend("WHERE")) o.ou = this.expr(); return this.finir(o); }
      if (this.prend("DELETE")) {
        const o = { t: "delete" }; if (!this.est("FROM")) o.cibles = this.liste(() => this.nom()); this.veut("FROM"); o.de = o.cibles ? this.tables() : this.table(); if (this.prend("WHERE")) o.ou = this.expr(); return this.finir(o);
      }
      if (this.prend("TRUNCATE")) { this.prend("TABLE"); return { t: "truncate", ...this.cible() }; }
      if (this.prend("CREATE")) {
        const rempl = this.suite("OR", "REPLACE"); if (this.prend("DEFINER")) inconnu("DEFINER");
        if (this.prend("DATABASE", "SCHEMA")) { const o = { t: "creerBase", si: si("NOT", "EXISTS"), nom: this.nom() }; this.options(); return o; }
        if (this.prend("TABLE")) {
          const o = { t: "creerTable", si: si("NOT", "EXISTS"), ...this.cible(), cols: [], regles: [] };
          if (this.prend("LIKE")) return { ...o, comme: this.cible() };
          if (this.est("(")) this.entre(() => this.liste(() => { if (this.est("CONSTRAINT", "PRIMARY", "UNIQUE", "FOREIGN", "CHECK", "KEY", "INDEX")) o.regles.push(this.regle()); else { const [c, ...r] = this.colonne(); o.cols.push(c); o.regles.push(...r); } }));
          o.options = this.options(); this.prend("AS"); if (this.est("SELECT", "WITH")) o.q = this.requete(); else if (!o.cols.length) this.faute(); return o;
        }
        if (this.prend("VIEW")) { const o = { t: "creerVue", rempl, ...this.cible(), cols: this.est("(") ? this.noms() : null }; this.veut("AS"); o.q = this.requete(); return o; }
        const unique = !!this.prend("UNIQUE"); if (this.prend("INDEX")) { const nom = this.nom(); this.veut("ON"); return { t: "alter", ...this.cible(), quoi: [{ a: "regle", r: { g: unique ? "uni" : "index", nom, cols: this.entre(() => this.liste(() => { const n = this.nom(); if (this.est("(")) this.entre(() => this.entier()); this.prend("ASC", "DESC"); return n; })) } }] }; }
        if (unique) this.faute();
        if (this.prend("PROCEDURE")) {
          const o = { t: "creerProc", si: si("NOT", "EXISTS"), nom: this.cible().nom, params: [] }; this.veut("(");
          if (!this.est(")")) o.params = this.liste(() => { const g = this.prend("IN", "OUT", "INOUT") || "IN"; return { g, nom: this.nom(), type: this.type() }; }); this.veut(")"); this.traits(); o.corps = this.corps(); return o;
        }
        if (this.prend("FUNCTION")) { const o = { t: "creerFonc", nom: this.cible().nom, params: [] }; this.veut("("); if (!this.est(")")) o.params = this.liste(() => ({ g: "IN", nom: this.nom(), type: this.type() })); this.veut(")", "RETURNS"); o.type = this.type(); this.traits(); o.corps = this.corps(); return o; }
        if (this.prend("TRIGGER")) { const o = { t: "creerDecl", si: si("NOT", "EXISTS"), nom: this.nom() }; o.quand = this.prend("BEFORE", "AFTER") || this.faute(); o.quoi = this.prend("INSERT", "UPDATE", "DELETE") || this.faute(); this.veut("ON"); o.table = this.cible().nom; this.veut("FOR", "EACH", "ROW"); o.corps = this.corps(); return o; }
        this.faute();
      }
      if (this.prend("DROP")) {
        const g = this.prend("DATABASE", "SCHEMA", "TABLE", "VIEW", "PROCEDURE", "FUNCTION", "TRIGGER", "INDEX") || this.faute();
        if (g === "INDEX") { const nom = this.nom(); this.veut("ON"); return { t: "alter", ...this.cible(), quoi: [{ a: "sansIndex", nom }] }; }
        const o = { t: "drop", g: g === "SCHEMA" ? "DATABASE" : g, si: si("EXISTS"), noms: this.liste(() => this.cible().nom) }; this.prend("CASCADE", "RESTRICT"); return o;
      }
      if (this.prend("ALTER")) { if (this.est("PROCEDURE", "FUNCTION", "VIEW", "DATABASE")) inconnu("ALTER " + this.j.u); this.veut("TABLE"); return { t: "alter", ...this.cible(), quoi: this.liste(() => this.changement()) }; }
      if (this.prend("USE")) return { t: "use", nom: this.nom() };
      if (this.prend("SHOW")) {
        const plein = !!this.prend("FULL"), g = this.prend("DATABASES", "SCHEMAS", "TABLES", "COLUMNS", "FIELDS", "WARNINGS", "TRIGGERS", "CREATE") || this.faute(); if (g === "TRIGGERS" || g === "CREATE") inconnu("SHOW " + g);
        const o = { t: "show", g, plein }; if (/COLUMNS|FIELDS/.test(g)) { this.prend("FROM", "IN") || this.faute(); Object.assign(o, this.cible()); } if (this.prend("FROM", "IN")) o.db = this.nom(); if (this.prend("LIKE")) o.comme = this.chaine(); return o;
      }
      if (this.prend("DESCRIBE", "DESC", "EXPLAIN")) { if (this.est("SELECT", "WITH", "UPDATE", "DELETE", "INSERT", "ANALYZE", "FORMAT")) inconnu("EXPLAIN"); return { t: "show", g: "COLUMNS", ...this.cible() }; }
      if (this.suite("START", "TRANSACTION") || (this.est("BEGIN") && this.J[this.i + 1].k === "fin" && this.prend("BEGIN"))) return { t: "debut" };
      if (this.prend("COMMIT")) return { t: "commit" };
      if (this.prend("ROLLBACK")) { if (!this.prend("TO")) return { t: "rollback" }; this.prend("SAVEPOINT"); return { t: "rollback", point: this.nom() }; }
      if (this.prend("SAVEPOINT")) return { t: "savepoint", nom: this.nom() };
      if (this.suite("RELEASE", "SAVEPOINT")) return { t: "savepoint", nom: this.nom(), libere: true };
      if (this.prend("CALL")) { const o = { t: "call", nom: this.cible().nom, args: [] }; if (this.prend("(")) { if (!this.est(")")) o.args = this.liste(() => this.expr()); this.veut(")"); } return o; }
      if (this.prend("SET")) return { t: "set", l: this.liste(() => { this.prend("SESSION", "GLOBAL", "LOCAL"); const c = this.j.k === "var" ? { t: "var", n: bas(this.J[this.i++].v) } : this.primaire(); this.prend(":=", "=") || this.faute(); return { c, e: this.est("ON", "OFF") ? lit(this.prend("ON", "OFF") === "ON" ? un : zero) : this.expr() }; }) };
      if (this.prend("SIGNAL")) { this.veut("SQLSTATE"); this.prend("VALUE"); this.chaine(); let e = lit("Unhandled user-defined exception condition"); if (this.prend("SET")) { this.veut("MESSAGE_TEXT", "="); e = this.primaire(); } return { t: "signal", e }; }
      if (!this.dedans) this.faute(this.est("BEGIN") ? this.J[this.i + 1] : this.j);              // BEGIN … END, IF, DECLARE : seulement dans une procédure ou un déclencheur
      if (this.prend("BEGIN")) return this.bloc("END");
      if (this.prend("DECLARE")) { if (this.est("CONTINUE", "EXIT") || this.J[this.i + 1].u === "CURSOR") inconnu("les curseurs ni les gestionnaires d'erreur"); const noms = this.liste(() => this.nom()), type = this.type(); return { t: "declare", noms, type, def: this.prend("DEFAULT") ? this.expr() : lit(null) }; }
      if (this.prend("IF")) {
        const cas = [], un1 = () => { const c = this.expr(); this.veut("THEN"); cas.push([c, this.bloc("ELSEIF", "ELSE", "END")]); }; un1(); while (this.J[this.i - 1].u === "ELSEIF") un1();
        const o = { t: "si", cas }; if (this.J[this.i - 1].u === "ELSE") o.sinon = this.bloc("END"); this.veut("IF"); return o;
      }
      if (this.prend("WHILE")) { const c = this.expr(); this.veut("DO"); const corps = this.bloc("END"); this.veut("WHILE"); return { t: "tantque", c, corps }; }
      if (this.prend("RETURN")) return { t: "retour", e: this.expr() };
      this.faute();
    }
    corps() { this.dedans = true; return this.ordre(); }
    traits() { while (this.prend("DETERMINISTIC", "COMMENT") || this.suite("NOT", "DETERMINISTIC") || this.suite("READS", "SQL", "DATA") || this.suite("MODIFIES", "SQL", "DATA") || this.suite("CONTAINS", "SQL") || this.suite("NO", "SQL")) if (this.J[this.i - 1].u === "COMMENT") this.chaine(); }
    bloc(...fins) { const l = []; while (!this.est(...fins)) { l.push(this.ordre()); this.veut(";"); } this.i++; return { t: "bloc", l }; }
    affectations() { return this.liste(() => { const n = this.nom(), c = this.prend(".") ? { t: "col", q: n, n: this.nom() } : { t: "col", n }; this.veut("="); return { c, e: this.expr() }; }); }
    changement() {
      const place = () => this.prend("FIRST") ? 0 : this.prend("AFTER") ? this.nom() : null;
      if (this.prend("ADD")) {
        if (this.est("CONSTRAINT", "PRIMARY", "UNIQUE", "FOREIGN", "CHECK", "KEY", "INDEX")) return { a: "regle", r: this.regle() };
        this.prend("COLUMN"); const [c, ...regles] = this.colonne(); return { a: "ajoute", c, regles, apres: place() };
      }
      if (this.prend("DROP")) {
        if (this.suite("PRIMARY", "KEY")) return { a: "sansPk" };
        const g = this.suite("FOREIGN", "KEY") ? "fk" : this.prend("INDEX", "KEY") ? "index" : this.prend("CHECK") ? "check" : this.prend("CONSTRAINT") ? "regle" : (this.prend("COLUMN"), "");
        return g === "index" ? { a: "sansIndex", nom: this.nom() } : g ? { a: "sansRegle", g, nom: this.nom() } : { a: "sansCol", nom: this.nom() };
      }
      if (this.prend("MODIFY")) { this.prend("COLUMN"); const [c, ...regles] = this.colonne(); return { a: "change", ancien: c.nom, c, regles, apres: place() }; }
      if (this.prend("CHANGE")) { this.prend("COLUMN"); const ancien = this.nom(), [c, ...regles] = this.colonne(); return { a: "change", ancien, c, regles, apres: place() }; }
      if (this.prend("RENAME")) { if (this.prend("COLUMN")) { const ancien = this.nom(); this.veut("TO"); return { a: "renomme", ancien, nom: this.nom() }; } this.prend("TO", "AS"); return { a: "renommeTable", nom: this.nom() }; }
      if (this.est("ALTER")) { const d = this.i; this.i++; this.prend("COLUMN"); const nom = this.nom(); if (this.suite("SET", "DEFAULT")) return { a: "defaut", nom, e: this.unaire() }; if (this.suite("DROP", "DEFAULT")) return { a: "defaut", nom, e: null }; this.faute(d && this.j); }
      if (this.est("AUTO_INCREMENT", "ENGINE", "DEFAULT", "CHARSET", "COMMENT")) return { a: "options", o: this.options() };
      this.faute();
    }
  }

  /* ---------- 4. les fonctions ---------- */
  const net = f => (b, ...a) => a.includes(null) ? null : f(b, ...a), T = f => net((b, ...a) => f(...a.map(String))), partie = f => net((b, d) => { const x = lireDate(d); return x && new Dec(f(x.d)); });
  const vers = (n, s) => n instanceof Dec ? n.a(Math.max(0, s)) : new Dec(Math.round(n * 10 ** s)) / 10 ** s, ent = v => Number(nombre(v) instanceof Dec ? nombre(v).a(0) : Math.round(nombre(v)));
  const math = f => net((b, x) => f(+nombre(x))), dernier = d => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0));
  const extreme = s => net((b, ...a) => a.reduce((x, y) => comparer(y, x) * s > 0 ? y : x));
  const FORMATS = { Y: d => d.getUTCFullYear(), y: d => String(d.getUTCFullYear()).slice(2), m: d => d.getUTCMonth() + 1, c: d => String(d.getUTCMonth() + 1), d: d => d.getUTCDate(), e: d => String(d.getUTCDate()), H: d => d.getUTCHours(), i: d => d.getUTCMinutes(), s: d => d.getUTCSeconds(), S: d => d.getUTCSeconds(), h: d => d.getUTCHours() % 12 || 12, k: d => String(d.getUTCHours()), M: d => MOIS[d.getUTCMonth()], b: d => MOIS[d.getUTCMonth()].slice(0, 3), W: d => JOURS[d.getUTCDay()], a: d => JOURS[d.getUTCDay()].slice(0, 3), w: d => String(d.getUTCDay()), T: d => d.toISOString().slice(11, 19), p: d => d.getUTCHours() < 12 ? "AM" : "PM" };
  const FN = {                                                     // nom : [combien d'arguments, au moins, au plus, ce qu'elle rend]
    CONCAT: [1, 99, T((...a) => a.join(""))], CONCAT_WS: [2, 99, (b, s, ...a) => s === null ? null : a.filter(x => x !== null).map(String).join(String(s))],
    CHAR_LENGTH: [1, 1, T(s => new Dec([...s].length))], LENGTH: [1, 1, T(s => new Dec(new TextEncoder().encode(s).length))], UPPER: [1, 1, T(s => s.toUpperCase())], LOWER: [1, 1, T(s => s.toLowerCase())],
    LEFT: [2, 2, net((b, s, n) => [...String(s)].slice(0, Math.max(0, ent(n))).join(""))], RIGHT: [2, 2, net((b, s, n) => ent(n) > 0 ? [...String(s)].slice(-ent(n)).join("") : "")],
    SUBSTRING: [2, 3, net((b, s, d, n) => { const c = [...String(s)], i = ent(d); if (!i || -i > c.length) return ""; const k = i > 0 ? i - 1 : c.length + i; return c.slice(k, n === undefined ? undefined : k + Math.max(0, ent(n))).join(""); })],
    TRIM: [1, 3, T((s, c = " ", cote = "BOTH") => { if (!c) return s; if (cote !== "TRAILING") while (s.startsWith(c)) s = s.slice(c.length); if (cote !== "LEADING") while (s.endsWith(c)) s = s.slice(0, -c.length); return s; })], LTRIM: [1, 1, T(s => s.replace(/^ +/, ""))], RTRIM: [1, 1, T(s => s.replace(/ +$/, ""))],
    REPLACE: [3, 3, T((s, a, b) => a ? s.split(a).join(b) : s)], REVERSE: [1, 1, T(s => [...s].reverse().join(""))], REPEAT: [2, 2, net((b, s, n) => String(s).repeat(Math.max(0, ent(n))))], SPACE: [1, 1, net((b, n) => " ".repeat(Math.max(0, ent(n))))],
    LPAD: [3, 3, net((b, s, n, c) => [...String(s)].length >= ent(n) ? [...String(s)].slice(0, ent(n)).join("") : String(s).padStart(ent(n), String(c)))], RPAD: [3, 3, net((b, s, n, c) => [...String(s)].length >= ent(n) ? [...String(s)].slice(0, ent(n)).join("") : String(s).padEnd(ent(n), String(c)))],
    INSTR: [2, 2, T((s, x) => new Dec(plat(s).indexOf(plat(x)) + 1))], LOCATE: [2, 3, T((x, s, d = "1") => new Dec(plat(s).indexOf(plat(x), d - 1) + 1))], FORMAT: [2, 2, net((b, x, n) => String(vers(nombre(x), ent(n))).replace(/\B(?=(\d{3})+(?!\d))(?<!\.\d*)/g, ","))],
    NOW: [0, 1, b => b.maintenant], CURDATE: [0, 0, b => b.maintenant.slice(0, 10)], DATE: [1, 1, net((b, d) => lireDate(d) && ecrireDate(lireDate(d).t))], LAST_DAY: [1, 1, net((b, d) => lireDate(d) && ecrireDate(+dernier(lireDate(d).d)))],
    DATEDIFF: [2, 2, net((b, x, y) => { const [i, j] = [x, y].map(lireDate); return i && j && new Dec(Math.floor(i.t / 864e5) - Math.floor(j.t / 864e5)); })],
    YEAR: [1, 1, partie(d => d.getUTCFullYear())], MONTH: [1, 1, partie(d => d.getUTCMonth() + 1)], DAY: [1, 1, partie(d => d.getUTCDate())], QUARTER: [1, 1, partie(d => Math.floor(d.getUTCMonth() / 3) + 1)], HOUR: [1, 1, partie(d => d.getUTCHours())], MINUTE: [1, 1, partie(d => d.getUTCMinutes())], SECOND: [1, 1, partie(d => d.getUTCSeconds())],
    DAYOFWEEK: [1, 1, partie(d => d.getUTCDay() + 1)], WEEKDAY: [1, 1, partie(d => (d.getUTCDay() + 6) % 7)], DAYNAME: [1, 1, net((b, d) => lireDate(d) && JOURS[lireDate(d).d.getUTCDay()])], MONTHNAME: [1, 1, net((b, d) => lireDate(d) && MOIS[lireDate(d).d.getUTCMonth()])],
    DATE_FORMAT: [2, 2, net((b, d, f) => { const x = lireDate(d); return x && String(f).replace(/%([\s\S])/g, (t, c) => c in FORMATS ? String(FORMATS[c](x.d)).padStart(2, "0").slice(/[cek]/.test(c) ? -String(FORMATS[c](x.d)).length : -99).replace(/^0(?=\d$)/, /[w]/.test(c) ? "" : "0") : c); })],
    TIMESTAMPDIFF: [3, 3, net((b, u, x, y) => { const [i, j] = [x, y].map(lireDate); if (!i || !j) return null; if (DUREES[u]) return new Dec(Math.trunc((j.t - i.t) / DUREES[u])); let m = (j.d.getUTCFullYear() - i.d.getUTCFullYear()) * 12 + j.d.getUTCMonth() - i.d.getUTCMonth(); const r = d => d.getUTCDate() * 864e5 + d.getTime() % 864e5; if (m > 0 && r(j.d) < r(i.d)) m--; if (m < 0 && r(j.d) > r(i.d)) m++; return new Dec(Math.trunc(m / { MONTH: 1, QUARTER: 3, YEAR: 12 }[u])); })],
    ROUND: [1, 2, net((b, x, n = zero) => { x = nombre(x); const s = ent(n); return x instanceof Dec ? s < 0 ? new Dec(x.a(0).v) && new Dec(new Dec(x.v, x.s - s).a(0).v * 10n ** BigInt(-s)) : s >= x.s ? x : x.a(s) : vers(x, s); })],
    CEIL: [1, 1, net((b, x) => (x = nombre(x), x instanceof Dec ? new Dec(Math.ceil(+x)) : Math.ceil(x)))], FLOOR: [1, 1, net((b, x) => (x = nombre(x), x instanceof Dec ? new Dec(Math.floor(+x)) : Math.floor(x)))], TRUNCATE: [2, 2, net((b, x, n) => { x = nombre(x); const s = ent(n); return x instanceof Dec ? s >= x.s ? x : new Dec(x.v / 10n ** BigInt(x.s - s), s) : Math.trunc(x * 10 ** s) / 10 ** s; })],
    ABS: [1, 1, net((b, x) => (x = nombre(x), x instanceof Dec ? new Dec(x.v < 0n ? -x.v : x.v, x.s) : Math.abs(x)))], SIGN: [1, 1, net((b, x) => new Dec(Math.sign(+nombre(x))))], MOD: [2, 2, (b, x, y) => calcul("%", x, y)], POWER: [2, 2, net((b, x, y) => (+nombre(x)) ** +nombre(y))], SQRT: [1, 1, math(x => x < 0 ? null : Math.sqrt(x))],
    GREATEST: [2, 99, extreme(1)], LEAST: [2, 99, extreme(-1)], NULLIF: [2, 2, (b, x, y) => comparer(x, y) === 0 ? null : x], ISNULL: [1, 1, (b, x) => bool(x === null)],
    LAST_INSERT_ID: [0, 0, b => new Dec(b.dernier)], ROW_COUNT: [0, 0, b => new Dec(b.touchees)], VERSION: [0, 0, () => "8.0.46"], DATABASE: [0, 0, b => b.db], USER: [0, 0, () => "root@localhost"]
  };
  /* Le nombre de chiffres après la virgule, connu d'avance : IFNULL(prix, 0) rend 0.00, même sans prix. */
  const ECHELLES = { COUNT: () => 0, CHAR_LENGTH: () => 0, LENGTH: () => 0, DATEDIFF: () => 0, YEAR: () => 0, MONTH: () => 0, DAY: () => 0, CEIL: () => 0, FLOOR: () => 0, LAST_INSERT_ID: () => 0, SUM: s => s[0], MIN: s => s[0], MAX: s => s[0], ABS: s => s[0], NULLIF: s => s[0], LAG: s => s[0], LEAD: s => s[0], FIRST_VALUE: s => s[0], LAST_VALUE: s => s[0], AVG: s => s[0] === undefined ? undefined : s[0] + 4, ROUND: (s, n) => s[0] === undefined ? undefined : n.args[1] && n.args[1].t === "lit" ? Math.min(s[0], +n.args[1].v) : 0, IFNULL: large, COALESCE: large, GREATEST: large, LEAST: large, IF: s => large(s.slice(1)), ROW_NUMBER: () => 0, RANK: () => 0, DENSE_RANK: () => 0, NTILE: () => 0 };

  /* Ce qu'un morceau d'ordre contient, sans entrer dans ses sous-requêtes. */
  const enfants = n => Object.values(n).flatMap(x => Array.isArray(x) ? x.flatMap(y => Array.isArray(y) ? y : [y]) : [x]).flatMap(x => x && typeof x === "object" && !(x instanceof Dec) ? (x.t || x.part ? [x] : x.e ? [x.e] : []) : []).filter(x => x.t !== "requete");
  const chercher = (n, f, l = []) => { if (n) { if (f(n)) l.push(n); else enfants(n).forEach(x => chercher(x, f, l)); } return l; };
  const agrege = n => n.t === "fn" && AGREGATS.has(n.n) && !n.over;
  const pareils = (a, b) => JSON.stringify(a).toLowerCase() === JSON.stringify(b).toLowerCase();
  const vide = sc => sc.map(s => s.cols.map(() => null));

  /* ---------- 5. interroger ---------- */
  class Base {
    constructor({ nom = "valbraise", maintenant = "2027-01-15 09:00:00" } = {}) {
      Object.assign(this, { bases: new Map(), db: nom, maintenant, vars: {}, dernier: 0, touchees: -1, transaction: null, auto: true, ou: "field list", occupees: [], profondeur: 0 });
      this.creerBase(nom);
    }
    creerBase(nom) { this.bases.set(nom, { tables: new Map(), vues: new Map(), procs: new Map(), foncs: new Map(), decls: new Map() }); }
    base(nom = this.db) { if (!nom) refus(1046); return this.bases.get(nom) || refus(1049, nom); }
    dans(clause, f) { const a = this.ou; this.ou = clause; try { return f(); } finally { this.ou = a; } }

    /* Où est cette colonne ? env : { sc: les tables en vue, l: leur ligne, haut: ce qu'il y a autour }. */
    trouver(n, env) {
      const c = bas(n.n);
      if (!n.q) for (let e = env; e; e = e.haut) if (e.locaux && c in e.locaux) return { local: e.locaux, c };
      for (let e = env; e; e = e.haut) {
        let vu;
        if (e.sc) for (let i = 0; i < e.sc.length; i++) if (!n.q || bas(n.q) === bas(e.sc[i].alias)) {
          const k = e.sc[i].cols.findIndex(x => bas(x.nom) === c && (n.q || !(e.sc[i].caches || []).includes(c)));
          if (k >= 0) { if (vu) refus(1052, n.n, this.ou); vu = { e, i, k, col: e.sc[i].cols[k] }; }
        }
        if (vu) return vu;
        if (!n.q && e.alias && c in e.alias) return { alias: e.alias[c], e };
      }
      return refus(1054, (n.q ? n.q + "." : "") + n.n, this.ou);
    }
    val(n, env) {
      const v = x => this.val(x, env);
      switch (n.t) {
        case "lit": return n.v;
        case "col": { const x = this.trouver(n, env); return x.local ? x.local[x.c].v : x.alias ? this.val(x.alias, x.e) : x.e.l[x.i][x.k]; }
        case "var": return n.n in this.vars ? this.vars[n.n] : n.n === "@@autocommit" ? bool(this.auto) : n.n === "@@version" ? "8.0.46" : null;
        case "pose": return this.vars[n.n] = v(n.e);
        case "non": { const a = v(n.a); return a === null ? null : bool(!vrai(a)); }
        case "op": {
          if (n.o === "AND" || n.o === "OR") { const a = v(n.a), et = n.o === "AND"; if (a !== null && vrai(a) !== et) return bool(!et); const b = v(n.b); return b !== null && vrai(b) !== et ? bool(!et) : a === null || b === null ? null : bool(et); }
          if (n.a.t === "rang") { const l = n.a.l.map((x, i) => this.val(op("=", x, n.b.l[i]), env)); return l.some(x => x !== null && !vrai(x)) ? bool(n.o !== "=") : l.includes(null) ? null : bool(n.o === "="); }
          const a = v(n.a), b = v(n.b);
          if (n.o === "XOR") return a === null || b === null ? null : bool(vrai(a) !== vrai(b));
          if (n.o === "<=>") return bool(a === null || b === null ? a === b : comparer(a, b) === 0);
          if (/^[-+*/%D]/.test(n.o)) { const num = (x, y) => x !== null && this.estDate(y, env) ? new Dec(String(x).replace(/\D/g, "")) : x; return calcul(n.o, num(a, n.a), num(b, n.b)); }      // 2027-01-15 + 1 fait 20270116 : ce n'est plus une date
          const c = comparer(a, b); return c === null ? null : bool({ "=": c === 0, "<>": c !== 0, "<": c < 0, ">": c > 0, "<=": c <= 0, ">=": c >= 0 }[n.o]);
        }
        case "est": { const a = v(n.a); return bool((n.quoi === "NULL" ? a === null : a !== null && vrai(a) === (n.quoi === "TRUE")) !== n.non); }
        case "like": {
          const a = v(n.a), b = v(n.b); if (a === null || b === null) return null; let m = "", t = plat(String(b));
          for (let i = 0; i < t.length; i++) m += t[i] === n.ech && i + 1 < t.length ? t[++i].replace(/[^\w\s]/g, "\\$&") : t[i] === "%" ? ".*" : t[i] === "_" ? "." : t[i].replace(/[^\p{L}\p{N}\s]/gu, "\\$&");
          return bool(RegExp("^" + m + "$", "s").test(plat(String(a))) !== n.non);
        }
        case "motif": { const a = v(n.a), b = v(n.b); return a === null || b === null ? null : bool(RegExp(String(b), "iu").test(String(a)) !== n.non); }
        case "entre": { const x = this.val(op("AND", op(">=", n.a, n.b), op("<=", n.a, n.c)), env); return x === null ? null : bool(vrai(x) !== n.non); }
        case "dans": {
          const a = n.a.t === "rang" ? n.a.l.map(v) : [v(n.a)], l = n.q ? this.requete(n.q, env) : { cols: a, lignes: n.l.map(x => x.t === "rang" ? x.l.map(v) : [v(x)]) };
          if (l.cols.length !== a.length) refus(1241, a.length);
          const r = l.lignes.map(x => x.reduce((ok, y, i) => { const c = comparer(a[i], y); return ok === false || (c !== null && c !== 0) ? false : c === null ? null : ok; }, true));
          return r.includes(true) ? bool(!n.non) : r.includes(null) ? null : bool(n.non);
        }
        case "tous": { const a = v(n.a), r = this.requete(n.q, env).lignes.map(l => this.val(op(n.o === "!=" ? "<>" : n.o, lit(a), lit(l[0])), env)); return n.tous ? r.some(x => x !== null && !vrai(x)) ? zero : r.includes(null) ? null : un : r.some(vrai) ? un : r.includes(null) ? null : zero; }
        case "existe": return bool(this.requete(n.q, env).lignes.length > 0);
        case "sous": { const r = this.requete(n.q, env); if (r.cols.length !== 1) refus(1241, 1); if (r.lignes.length > 1) refus(1242); return r.lignes.length ? r.lignes[0][0] : null; }
        case "cas": { const x = n.sur ? v(n.sur) : null, c = n.cas.find(([si]) => n.sur ? comparer(x, v(si)) === 0 : vrai(v(si))); return porter(v(c ? c[1] : n.sinon), this.echelle(n, env)); }
        case "cast": return this.convertir(v(n.a), n.type);
        case "valeur": { const x = env.nouvelle; if (!x) return null; return x.l[x.cols.findIndex(c => bas(c.nom) === bas(n.n))]; }
        case "rang": return refus(1241, 1);
        case "fn": return this.appeler(n, env);
      }
      return this.erreurInterne(n);
    }
    erreurInterne(n) { return inconnu("« " + (n.t || JSON.stringify(n)) + " » à cet endroit"); }
    appeler(n, env) {
      const f = n.n, v = x => this.val(x, env);
      if (n.over) { for (let e = env; e; e = e.haut) if (e.fen && e.fen.has(n)) return e.fen.get(n); return refus(3593, bas(f)); }
      if (n.decolle) refus(1630, this.db, n.dit);
      if (AGREGATS.has(f)) { if (!n.etoile && !n.args.length) refus(1064, ")", 1); for (let e = env; e; e = e.haut) { if (e.groupe) return this.agreger(n, e.groupe); if (e.sc && e.sc.length) break; } return refus(1111); }
      if (f === "IF") { if (n.args.length !== 3) refus(1582, "IF"); return porter(vrai(v(n.args[0])) ? v(n.args[1]) : v(n.args[2]), this.echelle(n, env)); }
      if (f === "IFNULL" || f === "COALESCE") { if (f === "IFNULL" ? n.args.length !== 2 : !n.args.length) refus(1582, f); let r = null; for (const a of n.args) if ((r = v(a)) !== null) break; return porter(r, this.echelle(n, env)); }
      if (f === "DATE_ADD" || f === "DATE_SUB") { const d = n.args[1]; if (n.args.length !== 2) refus(1582, f); return v(n.args[0]) === null ? null : decaler(v(n.args[0]), d.t === "duree" ? v(d.n) : v(d), d.unite || "DAY", f === "DATE_ADD" ? 1 : -1); }
      const def = Object.prototype.hasOwnProperty.call(FN, f) ? FN[f] : null;
      if (!def) { const x = this.base().foncs.get(bas(f)); return x ? this.invoquer(x, n.args.map(v)) : refus(1305, "FUNCTION", this.db + "." + n.dit); }
      if (n.args.length < def[0] || n.args.length > def[1]) refus(1582, n.dit);
      return def[2](this, ...n.args.map(v));
    }
    estDate(n, env) {
      if (n.t === "fn") return /^(CURDATE|NOW|DATE|LAST_DAY)$/.test(n.n) || (/^(DATE_ADD|DATE_SUB|MIN|MAX|IFNULL|COALESCE)$/.test(n.n) && this.estDate(n.args[0], env));
      if (n.t !== "col") return n.t === "cast" && /^(date|moment)$/.test(n.type.k); const x = this.trouver(n, env), c = x.local ? x.local[x.c] : x.col; return x.alias ? this.estDate(x.alias, x.e) : c.d || /^(date|moment)$/.test((c.type || {}).k);
    }
    echelle(n, env) {
      const s = x => this.echelle(x, env);
      switch (n.t) {
        case "lit": return n.v === null ? -1 : n.v instanceof Dec ? n.v.s : undefined;
        case "col": { const x = this.trouver(n, env); return x.local ? x.local[x.c].type.s || (x.local[x.c].type.k === "int" ? 0 : undefined) : x.alias ? this.echelle(x.alias, x.e) : x.col.s; }
        case "op": { if (!/^[-+*/%D]/.test(n.o)) return 0; const a = s(n.a), b = s(n.b); return a === undefined || b === undefined ? undefined : n.o === "*" ? Math.max(0, a) + Math.max(0, b) : n.o === "/" ? a + 4 : n.o === "DIV" ? 0 : Math.max(a, b); }
        case "cas": return large([...n.cas.map(c => s(c[1])), s(n.sinon)]);
        case "cast": return n.type.k === "int" ? 0 : n.type.k === "dec" ? n.type.s : undefined;
        case "sous": return this.requete(n.q, env).cols[0].s;
        case "fn": return n.n in ECHELLES ? ECHELLES[n.n](n.args.map(s), n) : undefined;
        case "non": case "est": case "like": case "motif": case "entre": case "dans": case "existe": case "tous": return 0;
      }
    }
    agreger(n, envs) {
      if (n.etoile) return new Dec(envs.length);
      if (n.ordre) envs = this.trier(envs, n.ordre);
      let l = envs.map(e => n.args.map(a => this.val(a, e))).filter(x => !x.includes(null)); if (n.distinct) l = uniques(l, cles);
      if (n.distinct && n.n === "GROUP_CONCAT" && !n.ordre) l.sort((a, b) => comparer(a[0], b[0]));      // MySQL range pour enlever les doublons
      if (n.n === "COUNT") return new Dec(l.length);
      if (!l.length) return null;
      if (n.n === "GROUP_CONCAT") return l.map(x => x.map(String).join("")).join(n.sep === undefined ? "," : n.sep);
      l = l.map(x => x[0]);
      if (n.n === "MIN" || n.n === "MAX") return l.reduce((a, b) => (comparer(b, a) < 0) === (n.n === "MIN") && comparer(a, b) !== 0 ? b : a);
      const somme = l.reduce((a, b) => calcul("+", a, b), zero); return n.n === "SUM" ? somme : somme instanceof Dec ? quotient(somme, new Dec(l.length), somme.s + 4) : somme / l.length;
    }
    trier(envs, ordre, valeur = (o, e) => this.val(o.e, e)) {
      return envs.map(e => [e, ordre.map(o => valeur(o, e))]).sort(([, a], [, b]) => { for (let i = 0; i < ordre.length; i++) { const c = a[i] === null || b[i] === null ? (b[i] === null) - (a[i] === null) : comparer(a[i], b[i]); if (c) return ordre[i].desc ? -c : c; } return 0; }).map(x => x[0]);
    }
    fenetrer(n, envs, nommees) {
      const o = n.over.nom ? nommees[bas(n.over.nom)] || refus(1054, n.over.nom, "window") : n.over, parts = new Map();
      for (const e of envs) { const k = cles(o.part.map(x => this.val(x, e))); if (!parts.has(k)) parts.set(k, []); parts.get(k).push(e); }
      for (const p of parts.values()) {
        const l = this.trier(p, o.ordre), t = l.map(e => cles(o.ordre.map(x => this.val(x.e, e)))), N = l.length; let rang = 0, dense = 0;
        l.forEach((e, i) => {
          if (!i || t[i] !== t[i - 1]) { rang = i + 1; dense++; }
          const dernier = t.lastIndexOf(t[i]), arg = k => this.val(n.args[k], e), voisin = k => l[k] ? this.val(n.args[0], l[k]) : n.args[2] ? arg(2) : null; let v;
          let [g, a, z] = o.bornes || ["RANGE", -Infinity, o.ordre.length ? 0 : Infinity], de = g === "RANGE" && !a ? t.indexOf(t[i]) : Math.max(0, i + a), fin = g === "RANGE" && !z ? dernier : Math.min(N - 1, i + z); if (a === -Infinity) de = 0; if (z === Infinity) fin = N - 1;
          const cadre = l.slice(de, fin + 1);
          switch (n.n) {
            case "ROW_NUMBER": v = new Dec(i + 1); break; case "RANK": v = new Dec(rang); break; case "DENSE_RANK": v = new Dec(dense); break;
            case "NTILE": { const k = +arg(0), q = Math.floor(N / k), r = N % k; v = new Dec(i < r * (q + 1) ? Math.floor(i / (q + 1)) + 1 : r + Math.floor((i - r * (q + 1)) / (q || 1)) + 1); break; }
            case "LAG": v = voisin(i - (n.args[1] ? +arg(1) : 1)); break; case "LEAD": v = voisin(i + (n.args[1] ? +arg(1) : 1)); break;
            case "FIRST_VALUE": v = cadre.length ? this.val(n.args[0], cadre[0]) : null; break; case "LAST_VALUE": v = cadre.length ? this.val(n.args[0], cadre[cadre.length - 1]) : null; break;
            default: v = this.agreger(n, cadre);
          }
          e.fen.set(n, v);
        });
      }
    }

    /* D'où viennent les lignes. */
    relation(f, env) {
      if (!f.db) for (let e = env; e; e = e.haut) if (e.ctes && bas(f.nom) in e.ctes) return e.ctes[bas(f.nom)]();
      const b = this.base(f.db), t = this.table(f.nom, f.db, true); if (t) return t;
      const v = [...b.vues].find(([n]) => bas(n) === bas(f.nom)); if (!v) refus(1146, (f.db || this.db) + "." + f.nom);
      const r = this.requete(v[1].q, null); return { cols: r.cols.map((c, i) => ({ ...c, nom: v[1].cols ? v[1].cols[i] : c.nom })), lignes: r.lignes };
    }
    table(nom, db, doux) { const m = this.base(db).tables; if (m.has(nom)) return m.get(nom); for (const [n, t] of m) if (bas(n) === bas(nom)) return t; return doux ? null : refus(1146, (db || this.db) + "." + nom); }
    source(f, env) {
      if (f.t === "table") { const r = this.relation(f, env); return { sc: [{ alias: f.alias || f.nom, cols: r.cols, r }], lignes: r.lignes.map(l => [l]) }; }
      if (f.t === "derivee") { const r = this.requete(f.q, env), cols = r.cols.map((c, i) => ({ ...c, nom: f.cols ? f.cols[i] : c.nom })); const d = cols.find((c, i) => cols.findIndex(x => bas(x.nom) === bas(c.nom)) < i); if (d) refus(1060, d.nom); return { sc: [{ alias: f.alias, cols, r }], lignes: r.lignes.map(l => [l]) }; }
      const A = this.source(f.a, env), B = this.source(f.b, env), sc = [...A.sc, ...B.sc.map(s => ({ ...s }))], droite = f.g === "RIGHT", doublon = B.sc.find(b => A.sc.some(a => bas(a.alias) === bas(b.alias))); if (doublon) refus(1066, doublon.alias);
      let on = f.on, par = f.nat ? A.sc.flatMap(s => s.cols).map(c => c.nom).filter(n => B.sc.some(s => s.cols.some(c => bas(c.nom) === bas(n)))) : f.par;
      if (par && par.length) { on = par.map(n => { const cote = S => ({ t: "col", q: (S.sc.find(s => s.cols.some(c => bas(c.nom) === bas(n))) || refus(1054, n, "from clause")).alias, n }); return op("=", cote(A), cote(B)); }).reduce((a, b) => op("AND", a, b)); sc.slice(A.sc.length).forEach(s => { s.caches = [...(s.caches || []), ...par.map(bas)]; }); f.on = on; }
      return this.dans("on clause", () => {
        if (on) this.controler(on, { sc, l: vide(sc), haut: env });
        const ok = l => !on || vrai(this.val(on, { sc, l, haut: env })), marier = (X, Y, coller, rien) => X.flatMap(x => { const l = Y.map(y => coller(x, y)).filter(ok); return l.length || !rien ? l : [coller(x, rien)]; });
        return { sc, commun: par || A.commun ? [...new Set([...(par || []).map(bas), ...(A.commun || [])])] : null, lignes: droite ? marier(B.lignes, A.lignes, (b, a) => [...a, ...b], vide(A.sc)) : marier(A.lignes, B.lignes, (a, b) => [...a, ...b], f.g === "LEFT" ? vide(B.sc) : null) };
      });
    }
    /* Une colonne qui n'existe pas se dit même quand la table est vide. */
    controler(n, env) {
      chercher(n, x => { if (x.t === "col") this.trouver(x, env); else if (x.q && typeof x.q === "object" && x.t !== "requete") { this.requete(x.q, env); if (x.a) this.controler(x.a, env); } else if (x.t === "fn") { const k = x.n; if (!x.over && !AGREGATS.has(k) && !/^(IF|IFNULL|COALESCE|DATE_ADD|DATE_SUB)$/.test(k) && !(k in FN) && !this.base().foncs.has(bas(k))) refus(1305, "FUNCTION", this.db + "." + x.dit); if (x.decolle) refus(1630, this.db, x.dit); } return false; });
    }

    requete(q, env) {
      if (q.t === "coeur") q = { t: "requete", corps: q };
      if (q.ctes) {
        const portee = { haut: env, ctes: {} }; env = portee;
        for (const c of q.ctes) {
          const nommer = r => ({ cols: r.cols.map((x, i) => ({ ...x, nom: c.cols ? c.cols[i] : x.nom })), lignes: r.lignes }), dedans = { haut: { haut: portee.haut, ctes: { ...portee.ctes } } }; let r;
          const soi = c.rec && c.q.corps.t === "ens" && JSON.stringify(c.q.corps.b).toLowerCase().includes('"nom":' + JSON.stringify(bas(c.nom)));
          portee.ctes[bas(c.nom)] = () => {
            if (r) return r; if (!soi) return r = nommer(this.requete(c.q, dedans));
            r = nommer(this.requete(c.q.corps.a, dedans)); let neuves = r.lignes, tours = 0; const tout = [...neuves], vus = new Set(tout.map(cles));
            dedans.haut.ctes[bas(c.nom)] = () => ({ cols: r.cols, lignes: neuves });
            while (neuves.length) { if (++tours > 1000) refus(3636, 1001); neuves = this.requete(c.q.corps.b, dedans).lignes.map(l => l.map((v, i) => porter(v, r.cols[i].s))); if (!c.q.corps.tout) neuves = neuves.filter(l => !vus.has(cles(l)) && vus.add(cles(l))); tout.push(...neuves); }
            return r = { cols: r.cols, lignes: tout };
          };
        }
        Object.values(portee.ctes).forEach(f => f());
      }
      const borne = x => x ? Number(nombre(this.val(x, env))) : undefined;
      let r = q.corps.t === "coeur" ? this.coeur(q.corps, env, q.ordre) : this.ensemble(q.corps, env);
      if (q.ordre && q.corps.t !== "coeur") {
        const sc = [{ alias: "", cols: r.cols }], rang = this.dans("order clause", () => this.trier(r.lignes.map(l => ({ sc, l: [l] })), q.ordre, (o, e) => o.e.t === "lit" ? e.l[0][+o.e.v - 1] : this.val(o.e.q ? { ...o.e, q: undefined } : o.e, e))); r = { cols: r.cols, lignes: rang.map(e => e.l[0]) };
      }
      if (q.limite || q.saut) { const d = borne(q.saut) || 0; r = { ...r, lignes: r.lignes.slice(d, q.limite ? d + borne(q.limite) : undefined) }; }
      return r;
    }
    ensemble(c, env) {
      if (c.t !== "ens") return this.requete(c, env);
      const A = this.ensemble(c.a, env), B = this.ensemble(c.b, env); if (A.cols.length !== B.cols.length) refus(1222);
      const cols = A.cols.map((x, i) => ({ nom: x.nom, s: large([x.s, B.cols[i].s]) })), p = l => l.map((v, i) => porter(v, cols[i].s)), a = A.lignes.map(p), b = B.lignes.map(p); let l;
      if (c.o === "UNION") l = [...a, ...b];
      else { const reste = {}; b.forEach(x => reste[cles(x)] = (reste[cles(x)] || 0) + 1); l = a.filter(x => { const k = cles(x), la = reste[k] > 0; if (c.tout && la) reste[k]--; return la === (c.o === "INTERSECT"); }); }
      return { cols, lignes: c.tout ? l : uniques(l, cles) };
    }
    coeur(q, haut, ordre = []) {
      const S = q.de ? this.source(q.de, haut) : { sc: [], lignes: [[]] }, sc = S.sc, rien = { sc, l: vide(sc), haut };
      const items = q.items.flatMap(x => {
        if (!x.etoile) return [x]; if (!q.de) refus(1064, "", 1); const vus = sc.filter(s => !x.q || bas(s.alias) === bas(x.q)); if (!vus.length) refus(1051, x.q);
        const l = vus.flatMap(s => s.cols.filter(c => x.q || !(s.caches || []).includes(bas(c.nom))).map(c => ({ e: { t: "col", q: s.alias, n: c.nom }, nom: c.nom }))), rang = c => S.commun.indexOf(bas(c.nom));
        return x.q || !S.commun ? l : [...l.filter(c => rang(c) >= 0).sort((a, b) => rang(a) - rang(b)), ...l.filter(c => rang(c) < 0)];      // JOIN … USING : la colonne commune d'abord
      });
      const alias = {}; items.forEach(x => { if (x.nom && !(bas(x.nom) in alias)) alias[bas(x.nom)] = x.e; });
      items.forEach(x => this.controler(x.e, rien));
      if (q.ou) this.dans("where clause", () => { if (chercher(q.ou, agrege).length) refus(1111); this.controler(q.ou, rien); });
      let envs = S.lignes.map(l => ({ sc, l, haut })); if (q.ou) envs = this.dans("where clause", () => envs.filter(e => vrai(this.val(q.ou, e))));
      const place = o => o.t === "lit" && o.v instanceof Dec ? (items[+o.v - 1] || refus(1054, o.v, "order clause")).e : o;
      const tri = ordre.map(o => ({ desc: o.desc, e: o.e.t === "col" && !o.e.q && items.find(x => bas(x.nom) === bas(o.e.n)) ? items.find(x => bas(x.nom) === bas(o.e.n)).e : place(o.e) }));
      const rang = this.dans("order clause", () => { tri.forEach(o => this.controler(o.e, { ...rien, alias })); return tri; });
      const groupes = q.groupe && this.dans("group statement", () => q.groupe.map(g => { g = g.t === "lit" ? place(g) : g; if (g.t === "col" && !g.q && bas(g.n) in alias && !sc.some(s => s.cols.some(c => bas(c.nom) === bas(g.n)))) g = alias[bas(g.n)]; if (chercher(g, agrege).length) refus(1111); this.controler(g, rien); return g; }));
      if (groupes || [...items.map(x => x.e), q.ayant, ...rang.map(o => o.e)].some(e => e && chercher(e, agrege).length)) {
        this.dependre(q, items, rang, groupes, rien);
        const g = new Map(); if (groupes) for (const e of envs) { const k = cles(groupes.map(x => this.val(x, e))); if (!g.has(k)) g.set(k, []); g.get(k).push(e); } else g.set("", envs);
        envs = [...g.values()].map(l => ({ sc, l: l.length ? l[0].l : rien.l, haut, groupe: l, alias }));
      }
      if (q.ayant) envs = this.dans("having clause", () => { const vues = envs.length && envs[0].groupe ? envs : envs.map(e => ({ ...e, alias })); this.controler(q.ayant, { ...rien, alias }); return vues.filter(e => vrai(this.val(q.ayant, e))); });
      const fen = [...items.map(x => x.e), ...rang.map(o => o.e)].flatMap(e => chercher(e, n => n.t === "fn" && n.over));
      if (fen.length) { envs.forEach(e => { e.fen = new Map(); }); new Set(fen).forEach(n => this.fenetrer(n, envs, q.fenetres || {})); if (!rang.length && !fen[fen.length - 1].over.nom) { const o = fen[fen.length - 1].over; envs = this.trier(envs, [...o.part.map(e => ({ e })), ...o.ordre]); } }      // sans ORDER BY, les lignes sortent dans l'ordre de la dernière fenêtre
      const cols = items.map(x => ({ nom: x.nom, s: this.echelle(x.e, { ...rien, groupe: [], alias }), d: this.estDate(x.e, { ...rien, alias }) }));
      let lignes = envs.map(e => ({ e, v: items.map(x => this.val(x.e, e)) })); if (q.distinct) lignes = uniques(lignes, x => cles(x.v));
      if (rang.length) lignes = this.dans("order clause", () => this.trier(lignes, rang, (o, x) => { const i = items.findIndex(y => y.e === o.e); return i >= 0 ? x.v[i] : this.val(o.e, x.e.alias ? x.e : { ...x.e, alias }); }));
      return { cols, lignes: lignes.map(x => x.v) };
    }
    /* ONLY_FULL_GROUP_BY : une colonne affichée doit être dans le GROUP BY, ou découler de ce qui y est. */
    dependre(q, items, rang, groupes, env) {
      const sc = env.sc, id = n => { const x = this.trouver(n, env); return x.e === env ? x.i + "." + x.k : null; }, sures = new Set((groupes || []).filter(g => g.t === "col").map(id)), egales = [];
      const conj = n => n && (n.o === "AND" ? (conj(n.a), conj(n.b)) : n.o === "=" && egales.push([n.a, n.b])), joints = f => f && f.t === "join" && (joints(f.a), joints(f.b), conj(f.on)); joints(q.de); conj(q.ou);
      for (let avant = -1; avant !== sures.size;) {
        avant = sures.size;
        for (const [a, b] of egales) for (const [x, y] of [[a, b], [b, a]]) if (x.t === "col" && (y.t === "lit" || (y.t === "col" && (id(y) === null || sures.has(id(y)))))) sures.add(id(x));
        sc.forEach((s, i) => { if ([s.r.pk, ...(s.r.uniques || []).map(u => u.cols).filter(u => u.every(k => !s.cols[k].nul))].some(k => k && k.length && k.every(c => sures.has(i + "." + c)))) s.cols.forEach((c, k) => sures.add(i + "." + k)); });
      }
      const libre = n => (groupes || []).some(g => pareils(g, n)) || agrege(n) ? null : n.t === "col" ? (() => { const x = this.trouver(n, env); return x.e === env && !x.alias && !sures.has(x.i + "." + x.k) ? x : null; })() : enfants(n).map(libre).find(Boolean) || null;
      const dire = (x, i, quoi) => { const t = sc[x.i], c = (t.r.nom || !t.r.q ? this.db + "." : "") + t.alias + "." + x.col.nom; refus(...(groupes ? [1055] : [1140]), i + 1, quoi, c); };
      items.forEach((it, i) => { const x = libre(it.e); if (x) dire(x, i, "SELECT list"); });
      rang.forEach((o, i) => { const x = libre(o.e); if (x) dire(x, i, "ORDER BY clause"); });
      if (q.ayant && groupes) for (const n of chercher(q.ayant, x => x.t === "col" || agrege(x))) if (n.t === "col") { const vu = items.some(it => bas(it.nom || "") === bas(n.n)); if (!vu) { const x = libre(n); if (x) refus(1054, (n.q ? n.q + "." : "") + n.n, "having clause"); } }
    }

    /* ---------- 6. les tables ---------- */
    convertir(v, type, col = "", ligne = 1) {                      // la valeur, dans le type de la colonne ; ou un refus
      if (v === null) return null;
      const brut = String(v), doux = type.cast;
      switch (type.k) {
        case "int": { const n = typeof v === "string" ? (/^\s*[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?\s*$/i.test(v) || doux ? exact(v.trim()) || nombre(v) : refus(1366, "integer", v, col, ligne)) : v, r = n instanceof Dec ? n.a(0) : new Dec(Math.round(n)); if (!doux && (+r > type.max || +r < type.min)) refus(1264, col, ligne); return r; }
        case "dec": { const n = typeof v === "string" ? exact(v.trim()) || (doux ? exact(String(nombre(v))) : refus(1366, "decimal", v, col, ligne)) : v instanceof Dec ? v : exact(v.toFixed(12)), r = n.a(type.s), max = 10n ** BigInt(type.p); if (r.v >= max || r.v <= -max || +r < type.min) { if (!doux) refus(1264, col, ligne); return new Dec(r.v < 0n ? 1n - max : max - 1n, type.s); } return r; }
        case "dbl": return typeof v === "string" && !/^\s*[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?\s*$/i.test(v) ? refus(1265, col, ligne) : +nombre(v);
        case "txt": if (type.n !== undefined && [...brut].length > type.n) { if (doux) return [...brut].slice(0, type.n).join(""); if (![...brut].slice(type.n).every(c => c === " ") || /^char/.test(type.nom)) refus(1406, col, ligne); return [...brut].slice(0, type.n).join(""); } return /^char/.test(type.nom) && !doux ? brut.replace(/ +$/, "") : brut;
        case "enum": { const x = type.vals.find(y => plat(y) === plat(brut)); return x === undefined ? refus(1265, col, ligne) : x; }
        case "date": case "moment": { const d = lireDate(/^\d{8}$/.test(brut) ? brut.replace(/(....)(..)(..)/, "$1-$2-$3") : brut); if (!d) { if (doux) return null; refus(1292, type.k === "date" ? "date" : "datetime", brut, col, ligne); } return ecrireDate(d.t, type.k === "moment"); }
      }
    }
    colonneDe(c) { const t = c.type; return { ...c, s: t.k === "int" ? 0 : t.k === "dec" ? t.s : undefined }; }
    rangs(t, noms) { return noms.map(n => { const k = t.cols.findIndex(c => bas(c.nom) === bas(n)); return k < 0 ? refus(1072, n) : k; }); }
    poserRegle(t, r) {
      const libre = (racine, pris) => { let n = 1; while (pris.some(x => bas(x) === bas(racine + n))) n++; return racine + n; }, cles = [...t.uniques, ...t.index].map(x => x.nom);
      const cleNom = n => { if (n) { if (cles.some(x => bas(x) === bas(n))) refus(1061, n); return n; } n = r.cols[0]; if (!cles.some(x => bas(x) === bas(n))) return n; let i = 2; while (cles.some(x => bas(x) === bas(n + "_" + i))) i++; return n + "_" + i; };
      if (r.g === "pk") { if (t.pk) refus(1068); t.pk = this.rangs(t, r.cols); t.pk.forEach(k => { t.cols[k].nul = false; }); this.doublons(t, t.pk, "PRIMARY"); t.lignes = this.trier(t.lignes, t.pk.map(k => ({ k })), (o, l) => l[o.k]); }
      else if (r.g === "uni") { const cols = this.rangs(t, r.cols), nom = cleNom(r.nom); this.doublons(t, cols, nom); t.uniques.push({ nom, cols }); }
      else if (r.g === "index") t.index.push({ nom: cleNom(r.nom), cols: this.rangs(t, r.cols) });
      else if (r.g === "check") {
        const nom = r.nom || libre(t.nom + "_chk_", t.checks.map(c => c.nom)); if ([...this.base().tables.values()].some(x => x.checks.some(c => bas(c.nom) === bas(nom)))) refus(3822, nom);
        for (const c of chercher(r.e, x => x.t === "col")) { if (!t.cols.some(x => bas(x.nom) === bas(c.n))) refus(r.sur ? 3820 : 3820, nom, c.n); if (r.sur && bas(c.n) !== bas(r.sur)) refus(3813, nom); }
        const k = { nom, e: r.e }; t.lignes.forEach(l => this.respecter(t, l, [k])); t.checks.push(k);
      } else {
        const nom = r.nom || libre(t.nom + "_ibfk_", t.fks.map(f => f.nom)), cols = this.rangs(t, r.cols);
        if (/myisam/i.test(t.moteur)) return;                      // MyISAM lit la clé étrangère, et l'oublie
        const R = bas(r.ref) === bas(t.nom) ? t : this.table(r.ref, undefined, true) || refus(1824, r.ref), refs = r.refs.map(n => { const k = R.cols.findIndex(c => bas(c.nom) === bas(n)); return k < 0 ? refus(3734, n, nom, r.ref) : k; });
        cols.forEach((k, i) => { const a = t.cols[k].type, b = R.cols[refs[i]].type; if (a.k !== b.k || (a.k === "int" && a.nom !== b.nom)) refus(3780, r.cols[i], r.refs[i], nom); });
        if (![R.pk, ...R.uniques.map(u => u.cols), ...R.index.map(u => u.cols)].some(k => k && refs.every((x, i) => k[i] === x))) refus(1822, nom, r.ref);
        const f = { nom, cols, ref: R.nom, refs, suppr: r.suppr, maj: r.maj }; t.fks.push(f); try { t.lignes.forEach(l => this.rattacher(t, l, [f])); } catch (x) { t.fks.pop(); throw x; }
        if (![t.pk, ...t.uniques.map(u => u.cols), ...t.index.map(u => u.cols)].some(k => k && cols.every((x, i) => k[i] === x))) t.index.push({ nom: r.nom || cleNom(null), cols });
      }
    }
    doublons(t, cols, nom) { const vus = new Set(); for (const l of t.lignes) { const v = cols.map(k => l[k]); if (v.includes(null)) continue; if (vus.has(cles(v))) refus(1062, v.join("-"), t.nom + "." + nom); vus.add(cles(v)); } }
    creerTable(o) {
      const b = this.base(o.db); if (b.tables.has(o.nom) || b.vues.has(o.nom)) { if (o.si) return; refus(1050, o.nom); }
      const t = { nom: o.nom, cols: [], pk: null, uniques: [], index: [], fks: [], checks: [], decls: [], lignes: [], suivant: 1, moteur: (o.options || {}).ENGINE || "InnoDB" };
      if (o.comme) { const m = this.table(o.comme.nom, o.comme.db); Object.assign(t, { cols: m.cols.map(c => ({ ...c })), pk: m.pk, uniques: m.uniques.slice(), index: m.index.slice() }); b.tables.set(o.nom, t); return; }
      if (!/^(innodb|myisam|memory|archive|csv)$/i.test(t.moteur)) refus(1286, t.moteur);
      const r = o.q && this.requete(o.q, null);
      for (const c of o.cols) { if (t.cols.some(x => bas(x.nom) === bas(c.nom))) refus(1060, c.nom); t.cols.push(this.colonneDe(c)); this.defaut(t.cols[t.cols.length - 1]); }
      if (r) r.cols.forEach((c, i) => { if (!t.cols.some(x => bas(x.nom) === bas(c.nom))) t.cols.push({ nom: c.nom, nul: true, def: null, s: c.s, type: c.s === undefined ? { k: "txt", nom: "varchar(255)", n: 65535 } : { k: "dec", p: 30, s: c.s, nom: c.s ? "decimal(10," + c.s + ")" : "int", min: -Infinity } }); });
      const ordre = { pk: 0, uni: 1, index: 2, check: 3, fk: 4 }; [...o.regles].sort((x, y) => ordre[x.g] - ordre[y.g]).forEach(x => this.poserRegle(t, x));
      const auto = t.cols.map((c, k) => c.auto ? k : -1).filter(k => k >= 0); if (auto.length > 1 || (auto.length && ![t.pk, ...t.uniques.map(u => u.cols), ...t.index.map(u => u.cols)].some(k => k && k[0] === auto[0]))) refus(1075);
      auto.forEach(k => { t.cols[k].nul = false; }); if ((o.options || {}).AUTO_INCREMENT) t.suivant = +o.options.AUTO_INCREMENT;
      b.tables.set(o.nom, t); if (r) { const place = r.cols.map(c => t.cols.findIndex(x => bas(x.nom) === bas(c.nom))); r.lignes.forEach((l, i) => { const x = t.cols.map(() => null); place.forEach((k, j) => { x[k] = this.convertir(l[j], t.cols[k].type, t.cols[k].nom, i + 1); }); t.lignes.push(x); }); }
      return r ? r.lignes.length : undefined;
    }
    defaut(c) { if (c.def && c.def.t === "lit" && c.def.v !== null) try { c.def = lit(this.convertir(c.def.v, c.type, c.nom)); } catch (x) { refus(1067, c.nom); } }
    alter(o) {
      const t = this.table(o.nom, o.db), k = n => { const i = t.cols.findIndex(c => bas(c.nom) === bas(n)); return i; }, glisser = (de, vers) => { const p = i => i === de ? vers : i > de && i <= vers ? i - 1 : i < de && i >= vers ? i + 1 : i, d = l => { const [x] = l.splice(de, 1); l.splice(vers, 0, x); return l; }; d(t.cols); t.lignes = t.lignes.map(l => d(l.slice())); renum(p); };
      const renum = p => { for (const x of [...t.uniques, ...t.index, ...t.fks]) x.cols = x.cols.map(p); if (t.pk) t.pk = t.pk.map(p); for (const f of this.fksVers(t)) f.f.refs = f.f.refs.map(p); };
      const nommer = (i, ancien, nom) => { const usee = [...t.checks].find(c => chercher(c.e, x => x.t === "col" && bas(x.n) === bas(ancien)).length); if (usee && bas(ancien) !== bas(nom)) refus(3959, usee.nom, ancien); if (bas(ancien) !== bas(nom) && k(nom) >= 0) refus(1060, nom); t.cols[i].nom = nom; };
      for (const x of o.quoi) {
        if (x.a === "regle") this.poserRegle(t, x.r);
        else if (x.a === "ajoute") {
          if (k(x.c.nom) >= 0) refus(1060, x.c.nom); const c = this.colonneDe(x.c); this.defaut(c); t.cols.push(c); const vide0 = c.auto ? null : c.def ? this.val(c.def, null) : c.nul ? null : { int: zero, dec: zero.a(c.type.s || 0), txt: "", dbl: 0, date: "0000-00-00", moment: "0000-00-00 00:00:00", enum: (c.type.vals || [])[0] }[c.type.k];
          t.lignes = t.lignes.map(l => [...l, c.auto ? new Dec(t.suivant++) : vide0]); x.regles.forEach(r => this.poserRegle(t, r)); if (x.apres !== null) glisser(t.cols.length - 1, x.apres === 0 ? 0 : k(x.apres) + 1);
        } else if (x.a === "sansCol") {
          const i = k(x.nom); if (i < 0) refus(1091, x.nom); const f = t.fks.find(f => f.cols.includes(i)); if (f) refus(1828, x.nom, f.nom); const g = this.fksVers(t).find(f => f.f.refs.includes(i)); if (g) refus(1829, x.nom, g.f.nom, g.t.nom);
          const c = t.checks.find(c => chercher(c.e, y => y.t === "col").some(y => bas(y.n) === bas(x.nom))); if (c) { if (chercher(c.e, y => y.t === "col").some(y => bas(y.n) !== bas(x.nom))) refus(3959, c.nom, x.nom); t.checks = t.checks.filter(y => y !== c); } if (t.cols.length === 1) refus(1090);
          t.cols.splice(i, 1); t.lignes = t.lignes.map(l => l.filter((v, j) => j !== i)); for (const cle1 of ["uniques", "index"]) t[cle1] = t[cle1].map(u => ({ ...u, cols: u.cols.filter(j => j !== i) })).filter(u => u.cols.length); if (t.pk) { t.pk = t.pk.filter(j => j !== i); if (!t.pk.length) t.pk = null; } renum(j => j > i ? j - 1 : j);
        } else if (x.a === "change") {
          const i = k(x.ancien); if (i < 0) refus(1054, x.ancien, t.nom); nommer(i, x.ancien, x.c.nom); const c = this.colonneDe(x.c); this.defaut(c); if (t.pk && t.pk.includes(i)) c.nul = false;
          t.lignes = t.lignes.map((l, n) => l.map((v, j) => { if (j !== i) return v; if (v === null && !c.nul) refus(1265, c.nom, n + 1); return this.convertir(v, c.type, c.nom, n + 1); })); t.cols[i] = c; x.regles.forEach(r => this.poserRegle(t, r)); if (x.apres !== null) glisser(i, x.apres === 0 ? 0 : (p => p > i ? p - 1 : p)(k(x.apres) + 1));
        } else if (x.a === "renomme") { const i = k(x.ancien); if (i < 0) refus(1054, x.ancien, t.nom); nommer(i, x.ancien, x.nom); }
        else if (x.a === "renommeTable") { const b = this.base(o.db); if (b.tables.has(x.nom)) refus(1050, x.nom); b.tables.delete(t.nom); for (const f of this.fksVers(t)) f.f.ref = x.nom; t.nom = x.nom; b.tables.set(x.nom, t); }
        else if (x.a === "defaut") { const i = k(x.nom); if (i < 0) refus(1054, x.nom, t.nom); t.cols[i].def = x.e; this.defaut(t.cols[i]); }
        else if (x.a === "sansPk") { if (!t.pk) refus(1091, "PRIMARY"); if (t.cols.some(c => c.auto)) refus(1075); t.pk = null; }
        else if (x.a === "sansIndex") { const u = [...t.uniques, ...t.index].find(y => bas(y.nom) === bas(x.nom)); if (!u) refus(1091, x.nom); if (t.fks.some(f => f.cols.every((c, j) => u.cols[j] === c) && ![t.pk, ...t.uniques, ...t.index].some(y => y && y !== u && f.cols.every((c, j) => (y.cols || y)[j] === c)))) refus(1553, x.nom); t.uniques = t.uniques.filter(y => y !== u); t.index = t.index.filter(y => y !== u); }
        else if (x.a === "sansRegle") { const g = { fk: ["fks"], check: ["checks"], regle: ["fks", "checks", "uniques"] }[x.g], l = g.find(y => t[y].some(z => bas(z.nom) === bas(x.nom))); if (!l) refus(...(x.g === "regle" ? [3940, x.nom] : x.g === "check" ? [3821, x.nom] : [1091, x.nom])); t[l] = t[l].filter(z => bas(z.nom) !== bas(x.nom)); }
        else if (x.a === "options") { if (x.o.AUTO_INCREMENT) t.suivant = Math.max(+x.o.AUTO_INCREMENT, this.auSommet(t) + 1); if (x.o.ENGINE) t.moteur = x.o.ENGINE; }
      }
    }
    auSommet(t) { const k = t.cols.findIndex(c => c.auto); return k < 0 ? 0 : Math.max(0, ...t.lignes.map(l => Number(l[k]))); }
    fksVers(t) { return [...this.base().tables.values()].flatMap(x => x.fks.filter(f => bas(f.ref) === bas(t.nom)).map(f => ({ t: x, f }))); }
    direFk(t, f, seule) { const n = l => l.map(x => "`" + x + "`").join(", "), R = this.table(f.ref); return "`" + this.db + "`.`" + t.nom + "`, CONSTRAINT `" + f.nom + "`" + (seule ? "" : " FOREIGN KEY (" + n(f.cols.map(k => t.cols[k].nom)) + ") REFERENCES `" + f.ref + "` (" + n(f.refs.map(k => R.cols[k].nom)) + ")" + (f.suppr && !/NO ACTION/.test(f.suppr) ? " ON DELETE " + f.suppr : "") + (f.maj && !/NO ACTION/.test(f.maj) ? " ON UPDATE " + f.maj : "")); }
    montrer(o) {
      const filtre = (nom, l) => ({ cols: [nom], lignes: l.filter(x => !o.comme || vrai(this.val({ t: "like", a: lit(x), b: lit(o.comme), ech: "\\", non: false }, null))).map(x => [x]) });
      if (/DATABASES|SCHEMAS/.test(o.g)) return filtre("Database", [...this.bases.keys(), "information_schema", "mysql", "performance_schema", "sys"].sort());
      if (o.g === "TABLES") return filtre("Tables_in_" + (o.db || this.db), [...this.base(o.db).tables.keys(), ...this.base(o.db).vues.keys()].sort((a, b) => a < b ? -1 : 1));
      if (o.g === "WARNINGS") return { cols: ["Level", "Code", "Message"], lignes: this.avis || [] };
      const t = this.table(o.nom, o.db, true), v = !t && this.relation(o, null); if (v) return { cols: ["Field", "Type", "Null", "Key", "Default", "Extra"], lignes: v.cols.map(c => [c.nom, c.type ? c.type.nom : c.s === undefined ? "varchar(255)" : "decimal", "YES", "", null, ""]) };
      return { cols: ["Field", "Type", "Null", "Key", "Default", "Extra"], lignes: t.cols.map((c, k) => [c.nom, c.type.nom, c.nul ? "YES" : "NO", t.pk && t.pk.includes(k) ? "PRI" : t.uniques.some(u => u.cols.length === 1 && u.cols[0] === k) ? "UNI" : [...t.uniques, ...t.index].some(u => u.cols[0] === k) ? "MUL" : "", !c.def || (c.def.t === "lit" && c.def.v === null) ? null : c.def.t === "lit" ? String(c.def.v) : c.def.n === "NOW" ? "CURRENT_TIMESTAMP" : bas(c.def.n || "") + "()", c.auto ? "auto_increment" : c.def && c.def.t !== "lit" ? "DEFAULT_GENERATED" + (c.maj ? " on update CURRENT_TIMESTAMP" : "") : ""]) };
    }

    /* ---------- 7. écrire dans les tables ---------- */
    respecter(t, l, checks = t.checks) { for (const c of checks) { const v = this.val(c.e, { sc: [{ alias: t.nom, cols: t.cols }], l: [l] }); if (v !== null && !vrai(v)) refus(3819, c.nom); } }
    rattacher(t, l, fks = t.fks) { for (const f of fks) { const v = f.cols.map(k => l[k]); if (v.includes(null)) continue; const R = this.table(f.ref), autres = R === t ? [...R.lignes, l] : R.lignes; if (!autres.some(r => f.refs.every((k, i) => comparer(r[k], v[i]) === 0))) refus(1452, this.direFk(t, f)); } }
    /* Une ligne qui a déjà cette clé : [la clé, la ligne]. */
    jumelle(t, l, sauf) { for (const [nom, cols] of [...(t.pk ? [["PRIMARY", t.pk]] : []), ...t.uniques.map(u => [u.nom, u.cols])]) { const v = cols.map(k => l[k]); if (v.includes(null)) continue; const r = t.lignes.find(x => x !== sauf && cols.every((k, i) => comparer(x[k], v[i]) === 0)); if (r) return { r, v: v.join("-"), nom: t.nom + "." + nom }; } }
    ranger(t) { if (t.pk) t.lignes = this.trier(t.lignes, t.pk.map(k => ({ k })), (o, l) => l[o.k]); }
    declencher(t, quand, quoi, neuve, vieille) { for (const d of t.decls.filter(d => d.quand === quand && d.quoi === quoi)) { const sc = [], l = []; if (neuve) { sc.push({ alias: "NEW", cols: t.cols, libre: quand === "BEFORE" }); l.push(neuve); } if (vieille) { sc.push({ alias: "OLD", cols: t.cols }); l.push(vieille); } this.occupees.push(t); try { this.executer(d.corps, { sc, l, declencheur: d, locaux: {} }); } finally { this.occupees.pop(); } } }
    visee(t) { if (this.occupees.includes(t)) refus(1442, t.nom); return t; }
    insert(o, env) {
      const t = this.visee(this.table(o.nom, o.db)), cols = o.cols ? o.cols.map(n => { const k = t.cols.findIndex(c => bas(c.nom) === bas(n)); return k < 0 ? refus(1054, n, "field list") : k; }) : t.cols.map((c, k) => k), kAuto = t.cols.findIndex(c => c.auto);
      const r = o.q && this.requete(o.q, env), l = r ? r.lignes : o.valeurs; if (r && r.cols.length !== cols.length) refus(1136, 1); if (!r) l.forEach((v, i) => { if (v.length !== cols.length && !(v.length === 0 && !o.cols)) refus(1136, i + 1); });
      if (this.auto && this.transaction === null) this.depart = null;
      let premier = 0, touchees = 0, pris = 0, reserve = 0, doubles = 0; const tete = t.suivant;
      try { l.forEach((valeurs, i) => {
        const x = t.cols.map(() => undefined); (valeurs.length ? cols : []).forEach((k, j) => { const v = r ? valeurs[j] : valeurs[j].t === "defaut" ? undefined : this.val(valeurs[j], { haut: env, sc: [{ alias: t.nom, cols: t.cols }], l: [x.map(y => y === undefined ? null : y)] }); x[k] = v; });
        try {
          let genere = 0; const nuls = [];
          t.cols.forEach((c, k) => {
            if (c.auto && (x[k] === undefined || x[k] === null || (typeof x[k] !== "string" && +x[k] === 0))) { x[k] = zero; return; }
            if (x[k] === undefined) { if (c.def) x[k] = this.convertir(this.val(c.def, null), c.type, c.nom, i + 1); else { x[k] = null; if (!c.nul) nuls.push([1364, c.nom, k]); } }
            else if (x[k] === null) { if (!c.nul) nuls.push([1048, c.nom, k]); } else x[k] = this.convertir(x[k], c.type, c.nom, i + 1);
          });
          const sansDefaut = nuls.find(n => n[0] === 1364); if (sansDefaut && !t.decls.some(d => d.quand === "BEFORE" && d.quoi === "INSERT")) refus(1364, sansDefaut[1]);
          if (nuls.length && !t.decls.some(d => d.quand === "BEFORE" && d.quoi === "INSERT")) { if (o.ignore) nuls.forEach(n => { x[n[2]] = { int: zero, dec: zero, txt: "" }[t.cols[n[2]].type.k] || null; }); else refus(...nuls[0]); }
          this.declencher(t, "BEFORE", "INSERT", x, null); t.cols.forEach((c, k) => { if (x[k] === null && !c.nul) refus(1048, c.nom); });
          this.respecter(t, x);                                    // le numéro ne se prend qu'ici : une ligne refusée plus haut n'en use pas, un doublon si
          if (kAuto >= 0 && +x[kAuto] === 0) { x[kAuto] = new Dec(genere = t.suivant++); pris++; if (!r && !reserve) reserve = genere + l.length; }
          let j = this.jumelle(t, x);
          if (j && o.remplace) { while (j) { this.effacer(t, [j.r]); touchees++; doubles++; j = this.jumelle(t, x); } }
          else if (j && o.sinon) {
            const sc = [{ alias: t.nom, cols: t.cols }], neuve = j.r.slice(), e = { sc: o.alias ? [...sc, { alias: o.alias, cols: t.cols }] : sc, l: o.alias ? [neuve, x] : [neuve], haut: env, nouvelle: { cols: t.cols, l: x } };
            const pose = o.alias ? o.sinon.map(p => ({ c: { ...p.c, q: p.c.q || t.nom }, e: p.e })) : o.sinon; if (this.changer(t, j.r, neuve, pose, e, i + 1)) { touchees += 2; doubles++; } return;
          } else if (j) refus(1062, j.v, j.nom);
          this.rattacher(t, x); t.lignes = [...t.lignes, x]; if (kAuto >= 0 && !genere && x[kAuto] !== null && +x[kAuto] >= t.suivant) t.suivant = +x[kAuto] + 1; if (genere && !premier) premier = genere;
          this.ranger(t); touchees++; this.declencher(t, "AFTER", "INSERT", x, null);
        } catch (y) { if (!o.ignore || !(y instanceof Refus) || !/^(1062|1452|1048|3819|1264|1406|1366|1265)$/.test(y.code)) throw y; (this.avis = this.avis || []).push(["Warning", String(y.code), y.message.replace(/^.*?: /, "")]); }
      }); } finally { t.suivant = Math.max(t.suivant, reserve); }   // plusieurs lignes d'un coup : leurs numéros sont pris ensemble
      if (r && pris) { let n = 1; while (n < pris + 1) n *= 2; t.suivant = Math.max(t.suivant, tete + n - 1); }      // INSERT … SELECT réserve ses numéros par paquets : 1, 2, 4…
      if (premier) this.dernier = premier;
      this.bilan = r || l.length > 1 ? "Records: " + l.length + "  Duplicates: " + (o.sinon || o.remplace ? doubles : l.length - touchees) + "  Warnings: " + (this.avis || []).length : "";
      return touchees;
    }
    /* Une ligne change : ses règles, ses liens, et ceux qui pointaient vers elle. */
    changer(t, ligne, neuve, pose, env, rang) {
      const vieille = ligne.slice();
      if (pose) for (const p of pose) { const x = this.trouver(p.c, env), k = x.k, c = t.cols[k]; let v = p.e.t === "defaut" ? c.def ? this.val(c.def, null) : null : this.val(p.e, env); if (v === null && !c.nul) refus(1048, c.nom); neuve[k] = this.convertir(v, c.type, c.nom, rang); }
      const change = neuve.some((v, k) => v === null || vieille[k] === null ? v !== vieille[k] : String(v) !== String(vieille[k]));
      if (change) t.cols.forEach((c, k) => { if (c.maj && !(pose || []).some(p => bas(p.c.n) === bas(c.nom))) neuve[k] = this.maintenant; });
      this.declencher(t, "BEFORE", "UPDATE", neuve, vieille); this.respecter(t, neuve); const j = this.jumelle(t, neuve, ligne); if (j) refus(1062, j.v, j.nom); if (!change && !t.decls.length) return false;
      t.lignes = t.lignes.map(x => x === ligne ? neuve : x); this.rattacher(t, neuve, t.fks.filter(f => f.cols.some(k => comparer(neuve[k], vieille[k]) !== 0)));
      for (const { t: E, f } of this.fksVers(t)) if (f.refs.some(k => comparer(neuve[k], vieille[k]) !== 0)) {
        const enfants1 = E.lignes.filter(l => l !== neuve && f.cols.every((k, i) => comparer(l[k], vieille[f.refs[i]]) === 0)); if (!enfants1.length) continue; if (!/CASCADE|SET NULL/.test(f.maj)) refus(1451, this.direFk(E, f));
        E.lignes = E.lignes.map(l => enfants1.includes(l) ? l.map((v, k) => f.cols.includes(k) ? f.maj === "CASCADE" ? neuve[f.refs[f.cols.indexOf(k)]] : null : v) : l);
      }
      this.declencher(t, "AFTER", "UPDATE", neuve, vieille); return change;
    }
    effacer(t, lignes) {
      for (const l of lignes) {
        this.declencher(t, "BEFORE", "DELETE", null, l);
        for (const { t: E, f } of this.fksVers(t)) {
          const enfants1 = E.lignes.filter(x => !(E === t && x === l) && f.cols.every((k, i) => comparer(x[k], l[f.refs[i]]) === 0)); if (!enfants1.length) continue;
          if (f.suppr === "CASCADE") this.effacerEnfants(E, enfants1); else if (f.suppr === "SET NULL") E.lignes = E.lignes.map(x => enfants1.includes(x) ? x.map((v, k) => f.cols.includes(k) ? null : v) : x); else refus(1451, this.direFk(E, f));
        }
        t.lignes = t.lignes.filter(x => x !== l); this.declencher(t, "AFTER", "DELETE", null, l);
      }
    }
    effacerEnfants(t, l) { const d = t.decls; t.decls = []; try { this.effacer(t, l); } finally { t.decls = d; } }                    // une cascade ne réveille pas les déclencheurs
    /* Les lignes visées par un UPDATE ou un DELETE, dans l'ordre et dans la limite demandés. */
    viser(o, env, t, i) {
      for (const n of [o.ou, ...(o.pose || []).map(p => p.e)].filter(Boolean)) chercher(n, x => { const q = x.q && typeof x.q === "object" ? x.q : null; if (q) { const lit1 = f => f && (f.t === "table" ? bas(f.nom) === bas(t.nom) && !f.db : f.t === "join" && (lit1(f.a) || lit1(f.b))), dans = c => c.t === "ens" ? dans(c.a) || dans(c.b) : c.corps ? dans(c.corps) : lit1(c.de); if (dans(q)) refus(1093, t.nom); } return false; });
      const S = this.source(o.de, env), rien = { sc: S.sc, l: vide(S.sc), haut: env }; if (o.ou) this.dans("where clause", () => this.controler(o.ou, rien)); (o.pose || []).forEach(p => { this.trouver(p.c, rien); this.controler(p.e, rien); });
      let envs = S.lignes.map(l => ({ sc: S.sc, l, haut: env })); if (o.ou) envs = this.dans("where clause", () => envs.filter(e => vrai(this.val(o.ou, e)))); if (o.ordre) envs = this.dans("order clause", () => this.trier(envs, o.ordre)); if (o.limite) envs = envs.slice(0, Number(nombre(this.val(o.limite, env))));
      return uniques(envs, e => e.l[i]).filter(e => t.lignes.includes(e.l[i]));
    }
    ciblee(f, env, alias) { const l = f.t === "join" ? this.source(f, env).sc : [{ alias: f.alias || f.nom }], i = alias ? l.findIndex(s => bas(s.alias) === bas(alias)) : 0; if (i < 0) refus(1109, alias, "MULTI DELETE"); const noms = x => x.t === "join" ? [...noms(x.a), ...noms(x.b)] : [x], n = noms(f)[i]; if (n.t !== "table") refus(1288, n.alias, "UPDATE"); return [this.visee(this.table(n.nom, n.db)), i]; }
    update(o, env) {
      const S = o.de.t === "join" ? this.source(o.de, env) : null, premiere = o.pose[0].c, qui = S && (premiere.q || S.sc[this.trouver(premiere, { sc: S.sc, l: vide(S.sc) }).i].alias), [t, i] = this.ciblee(o.de, env, qui);
      const vues = this.viser(o, env, t, i); let changees = 0;
      vues.forEach((e, n) => { const l = t.lignes.find(x => x === e.l[i]), neuve = l.slice(), dedans = { ...e, l: e.l.map((x, k) => k === i ? neuve : x) }; if (this.changer(t, l, neuve, o.pose, dedans, n + 1)) changees++; });
      this.ranger(t); this.trouvees = vues.length; return changees;
    }
    supprimer(o, env) { let n = 0; for (const a of o.cibles || [null]) { const [t, i] = this.ciblee(o.de, env, a), l = this.viser(o, env, t, i).map(e => e.l[i]); this.effacer(t, l); n += l.length; } return n; }

    /* ---------- 8. procédures, déclencheurs, transactions ---------- */
    photo() { return [...this.bases.values()].flatMap(b => [...b.tables.values()]).map(t => [t, t.lignes]); }
    remettre(p) { for (const [t, l] of p) if (!/myisam/i.test(t.moteur)) t.lignes = l; }        // MyISAM ne sait pas revenir en arrière
    invoquer(f, args) { const locaux = {}; f.params.forEach((p, i) => { locaux[bas(p.nom)] = { type: p.type, v: this.convertir(args[i], p.type, p.nom) }; }); const r = this.executer(f.corps, { locaux }); return r && r.retour !== undefined ? this.convertir(r.retour, f.type, f.nom) : null; }
    ranger1(cible, v, env) {                                       // SET, SELECT … INTO, paramètres de sortie
      if (cible.t === "var") { if (cible.n === "@@autocommit") { this.auto = vrai(v); if (this.auto) this.transaction = null; } else this.vars[cible.n] = v; return; }
      if (cible.q) { const x = this.trouver(cible, env), s = x.e.sc[x.i]; if (bas(s.alias) === "old" || !s.libre) refus(1362, s.alias.toUpperCase(), bas(s.alias) === "old" ? "" : "after "); const c = s.cols[x.k]; x.e.l[x.i][x.k] = this.convertir(v, c.type, c.nom); return; }
      const c = bas(cible.n); for (let e = env; e; e = e.haut) if (e.locaux && c in e.locaux) { e.locaux[c].v = this.convertir(v, e.locaux[c].type, cible.n); return; }
      if (c === "autocommit") return this.ranger1({ t: "var", n: "@@autocommit" }, v, env); if (c === "sql_safe_updates" || c === "names" || c === "foreign_key_checks") return; refus(env && env.locaux ? 1327 : 1193, cible.n);
    }
    /* Exécute un ordre déjà lu. Rend ce qu'il affiche, ou combien de lignes il touche. */
    executer(o, env = null) {
      const dedans = env && (env.declencheur || env.locaux), DDL = /^(creer|drop|alter|truncate)/; if (/^(creer|drop|alter|truncate|debut|commit|rollback|savepoint)/.test(o.t)) this.compte = 0;
      if (DDL.test(o.t)) this.transaction = null;                  // changer une table valide la transaction en cours
      else if (!this.auto && !this.transaction && /^(insert|update|delete|requete)$/.test(o.t)) this.transaction = { photo: this.photo(), points: [] };
      switch (o.t) {
        case "requete": { const r = this.requete(o, env), dans = o.dans || o.corps.dans; if (!dans) { const s = { cols: r.cols.map(c => c.nom), lignes: r.lignes }; if (env && env.declencheur) refus(1415); this.sorties.push(s); return s; } if (dans.length !== r.cols.length) refus(1222); if (r.lignes.length > 1) refus(1172); this.compte = r.lignes.length; if (r.lignes.length) dans.forEach((c, i) => this.ranger1(c, r.lignes[0][i], env)); return { touchees: this.compte }; }
        case "insert": case "update": case "delete": {
          const p = this.photo(), avant = strict; this.avis = null; this.trouvees = null; this.bilan = "";
          try { strict = !o.ignore; this.touchees = o.t === "insert" ? this.insert(o, env) : o.t === "update" ? this.update(o, env) : this.supprimer(o, env); } catch (x) { if (!this.occupees.length) this.remettre(p); this.touchees = -1; throw x; } finally { strict = avant; }
          this.compte = this.touchees; return { touchees: this.touchees, dit: this.bilan || (o.t === "update" ? "Rows matched: " + this.trouvees + "  Changed: " + this.touchees + "  Warnings: 0" : "") };
        }
        case "truncate": { const t = this.table(o.nom, o.db), f = this.fksVers(t).find(x => x.t !== t); if (f) refus(1701, this.direFk(f.t, f.f, true)); t.lignes = []; t.suivant = 1; return { touchees: 0 }; }
        case "creerTable": { const n = this.creerTable(o); return { touchees: n || 0, dit: n === undefined ? "" : "Records: " + n + "  Duplicates: 0  Warnings: 0" }; }
        case "creerBase": if (this.bases.has(o.nom)) { if (o.si) return { touchees: 1 }; refus(1007, o.nom); } this.creerBase(o.nom); return { touchees: 1 };
        case "creerVue": { const b = this.base(o.db); if (b.tables.has(o.nom) || (b.vues.has(o.nom) && !o.rempl)) refus(1050, o.nom); const r = this.requete(o.q, null), d = r.cols.find((c, i) => !o.cols && r.cols.findIndex(x => bas(x.nom) === bas(c.nom)) < i); if (d) refus(1060, d.nom); b.vues.set(o.nom, o); return { touchees: 0 }; }
        case "creerProc": case "creerFonc": { const m = o.t === "creerProc" ? "procs" : "foncs"; if (this.base()[m].has(bas(o.nom))) { if (o.si) return { touchees: 0 }; refus(1304, o.t === "creerProc" ? "PROCEDURE" : "FUNCTION", o.nom); } this.base()[m].set(bas(o.nom), o); return { touchees: 0 }; }
        case "creerDecl": { const b = this.base(); if (b.decls.has(bas(o.nom))) { if (o.si) return { touchees: 0 }; refus(1359); } const t = this.table(o.table);
          for (const s of chercher(o.corps, x => x.t === "set")) for (const { c } of s.l) if (/^(new|old)$/i.test(c.q || "") && (/old/i.test(c.q) || o.quand === "AFTER")) refus(1362, c.q.toUpperCase(), o.quand === "AFTER" && /new/i.test(c.q) ? "after " : "");
          for (const c of chercher(o.corps, x => x.t === "col" && x.q)) if (/^(new|old)$/i.test(c.q)) { if ((o.quoi === "INSERT" && /old/i.test(c.q)) || (o.quoi === "DELETE" && /new/i.test(c.q))) refus(1363, c.q.toUpperCase(), o.quoi); if (!t.cols.some(x => bas(x.nom) === bas(c.n))) refus(1054, c.n, c.q.toUpperCase()); } b.decls.set(bas(o.nom), t); t.decls.push(o); return { touchees: 0 }; }
        case "drop": {
          const b = o.g === "DATABASE" ? this.bases : this.base()[{ TABLE: "tables", VIEW: "vues", PROCEDURE: "procs", FUNCTION: "foncs", TRIGGER: "decls" }[o.g]];
          for (const nom of o.noms) {
            const k = [...b.keys()].find(x => bas(x) === bas(nom)); if (k === undefined) { if (o.si) continue; refus(...({ DATABASE: [1008, nom], TRIGGER: [1360], PROCEDURE: [1305, "PROCEDURE", this.db + "." + nom], FUNCTION: [1305, "FUNCTION", this.db + "." + nom] }[o.g] || [1051, this.db + "." + nom])); }
            if (o.g === "TABLE") { const f = this.fksVers(b.get(k)).find(x => x.t !== b.get(k) && !o.noms.some(n => bas(n) === bas(x.t.nom))); if (f) refus(3730, nom, f.f.nom, f.t.nom); for (const [n, t] of this.base().decls) if (t === b.get(k)) this.base().decls.delete(n); }
            if (o.g === "TRIGGER") b.get(k).decls = b.get(k).decls.filter(d => bas(d.nom) !== k); if (o.g === "DATABASE" && k === this.db) this.db = null; b.delete(k);
          }
          return { touchees: 0 };
        }
        case "alter": { const t = this.table(o.nom, o.db), avant = { ...t, cols: t.cols.map(c => ({ ...c })), uniques: t.uniques.map(u => ({ ...u })), index: t.index.map(u => ({ ...u })), fks: t.fks.map(u => ({ ...u })), checks: t.checks.slice() }; try { this.alter(o); } catch (x) { Object.assign(t, avant); throw x; } return { touchees: 0, dit: "Records: 0  Duplicates: 0  Warnings: 0" }; }
        case "use": this.base(o.nom); this.db = o.nom; return {};
        case "show": { const r = this.montrer(o); this.sorties.push(r); return r; }
        case "debut": this.transaction = { photo: this.photo(), points: [] }; return { touchees: 0 };
        case "commit": this.transaction = null; return { touchees: 0 };
        case "rollback": { const x = this.transaction; if (!o.point) { if (x) this.remettre(x.photo); this.transaction = null; return { touchees: 0 }; } const i = x ? x.points.map(p => bas(p.nom)).lastIndexOf(bas(o.point)) : -1; if (i < 0) refus(1305, "SAVEPOINT", o.point); this.remettre(x.points[i].photo); x.points.length = i + 1; return { touchees: 0 }; }
        case "savepoint": { const x = this.transaction; if (o.libere) { const i = x ? x.points.findIndex(p => bas(p.nom) === bas(o.nom)) : -1; if (i < 0) refus(1305, "SAVEPOINT", o.nom); x.points.length = i; } else if (x) { x.points = x.points.filter(p => bas(p.nom) !== bas(o.nom)); x.points.push({ nom: o.nom, photo: this.photo() }); } return { touchees: 0 }; }
        case "call": {
          const f = this.base().procs.get(bas(o.nom)); if (!f) refus(1305, "PROCEDURE", this.db + "." + o.nom); if (o.args.length !== f.params.length) refus(1318, "PROCEDURE", this.db + "." + f.nom, f.params.length, o.args.length); this.compte = 0; if (++this.profondeur > 20) inconnu("une procédure qui s'appelle sans fin");
          const locaux = {}; f.params.forEach((p, i) => { if (p.g !== "IN" && !/^(var|col)$/.test(o.args[i].t)) refus(1414, i + 1, this.db + "." + f.nom); locaux[bas(p.nom)] = { type: p.type, v: p.g === "OUT" ? null : this.convertir(this.val(o.args[i], env), p.type, p.nom) }; });
          try { this.executer(f.corps, { locaux }); } finally { this.profondeur--; } f.params.forEach((p, i) => { if (p.g !== "IN") this.ranger1(o.args[i], locaux[bas(p.nom)].v, env); }); return { touchees: this.compte };
        }
        case "set": for (const { c, e } of o.l) this.ranger1(c, this.val(e, env), env); return { touchees: 0 };
        case "signal": return refus(1644, this.val(o.e, env));
        case "bloc": { const e = { haut: env, locaux: {} }; for (const x of o.l) { if (x.t === "declare") { for (const n of x.noms) e.locaux[bas(n)] = { type: x.type, v: this.convertir(this.val(x.def, e), x.type, n) }; continue; } const r = this.executer(x, e); if (r && r.retour !== undefined) return r; } return; }
        case "si": { const c = o.cas.find(([x]) => vrai(this.val(x, env))); return c ? this.executer(c[1], env) : o.sinon ? this.executer(o.sinon, env) : undefined; }
        case "tantque": for (let n = 0; vrai(this.val(o.c, env)); n++) { if (n > 5000) inconnu("une boucle qui ne finit pas"); const r = this.executer(o.corps, env); if (r && r.retour !== undefined) return r; } return;
        case "retour": return { retour: this.val(o.e, env) };
      }
      if (!dedans) refus(1064, "", 1); return this.erreurInterne(o);
    }

    /* ---------- 9. le client ---------- */
    /* Joue un texte entier : tous ses ordres, l'un après l'autre, jusqu'au premier refus. */
    jouer(brut) {
      const resultats = [], ordres = decouper(brut); if (ordres.ouvert) return { resultats, erreur: "Une apostrophe ou un guillemet ouvre un texte, et rien ne le referme : MySQL attend la suite." };
      for (const ordre of ordres) {
        this.sorties = [];
        try {
          const L = new Lecteur(ordre); if (L.j.k === "fin") continue; const o = L.ordre(); if (L.j.k !== "fin") L.faute();
          const r = this.executer(o) || {}, dit = n => "Query OK, " + n + (n === 1 ? " row" : " rows") + " affected";
          if (this.sorties.length) resultats.push(...this.sorties.map(s => ({ colonnes: s.cols, lignes: s.lignes.map(l => l.map(texte)) })));
          else resultats.push({ message: o.t === "use" ? "Database changed" : dit(r.touchees || 0) + (r.dit ? "\n" + r.dit : "") });
        } catch (x) { if (!(x instanceof Refus)) throw x; resultats.push(...this.sorties.map(s => ({ colonnes: s.cols, lignes: s.lignes.map(l => l.map(texte)) }))); return { resultats, erreur: x.message }; }
      }
      return { resultats };
    }
  }
  Object.assign(PHRASES, { 3734: ["HY000", "Failed to add the foreign key constraint. Missing column '%s' for constraint '%s' in the referenced table '%s'"], 12920: ["22007", "Truncated incorrect %s value: '%s'"], 1583: ["42000", "Incorrect parameters in the call to native function '%s'"], 1286: ["42000", "Unknown storage engine '%s'"], 1193: ["HY000", "Unknown system variable '%s'"], 1288: ["HY000", "The target table %s of the %s is not updatable"], 1415: ["0A000", "Not allowed to return a result set from a trigger"], 3821: ["HY000", "Check constraint '%s' is not found in the table."] });

  /* Le client coupe le texte à chaque « ; », ou à ce que dit DELIMITER, jamais dans un texte ni dans une note. */
  function decouper(t) {
    const l = [], M = /'(?:[^'\\]|\\[\s\S]|'')*'|"(?:[^"\\]|\\[\s\S]|"")*"|`[^`]*`|--(?=\s|$)[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\//y; let fin = ";", d = 0, i = 0;
    while (i < t.length) {
      const m = (i === 0 || t[i - 1] === "\n") && /^[ \t]*delimiter[ \t]+(\S+)[^\n]*(\n|$)/i.exec(t.slice(i));
      if (m) { if (t.slice(d, i).trim()) l.push(t.slice(d, i)); fin = m[1]; d = i += m[0].length; continue; }
      M.lastIndex = i; const x = M.exec(t); if (x) { i += x[0].length; continue; } if (/['"`]/.test(t[i])) l.ouvert = true;
      if (t.startsWith(fin, i)) { l.push(t.slice(d, i).trimEnd()); d = i += fin.length; } else i++;
    }
    l.push(t.slice(d).trimEnd()); l.fin = fin; return l;
  }

  /* Les refus du jeu, en français : leur numéro, et ce qu'ils veulent dire. */
  const sens = {
    1064: "MySQL ne comprend pas la phrase. L'erreur est au premier mot cité après « near », ou juste avant.", 1054: "Aucune colonne ne porte ce nom ici. Et si c'est un texte, il lui faut des apostrophes.", 1146: "Aucune table ne porte ce nom.",
    1062: "Cette valeur est déjà prise, dans une colonne où elle ne sert qu'une fois.", 1048: "Cette colonne ne peut pas rester vide.", 1364: "Cette colonne est obligatoire, et n'a pas de valeur par défaut : il faut la donner.", 1452: "Le lien pointe vers une ligne qui n'existe pas.",
    1451: "D'autres lignes dépendent encore de celle-ci.", 3819: "Une règle <code>CHECK</code> dit non.", 1406: "C'est trop long pour cette colonne.", 1264: "Ce nombre ne tient pas dans cette colonne.", 1366: "Cette valeur n'est pas du bon type.", 1292: "Cette date n'existe pas.",
    1265: "Cette valeur n'est pas de celles que la colonne accepte.", 1136: "Il n'y a pas autant de valeurs que de colonnes.", 1055: "Cette colonne n'est ni dans le <code>GROUP BY</code>, ni dans un calcul : pour tout un groupe, laquelle montrer ?", 1140: "Un calcul sur toutes les lignes, et une colonne qui en a plusieurs : laquelle montrer ?",
    1111: "Un calcul comme <code>COUNT</code> n'a pas sa place ici : les lignes ne sont pas encore regroupées.", 1052: "Plusieurs tables ont une colonne de ce nom : dis laquelle, avec son nom devant et un point.", 1222: "Les deux SELECT doivent montrer le même nombre de colonnes.", 1242: "La requête entre parenthèses rend plusieurs lignes, là où il en faut une.",
    1241: "Ce qu'il y a entre parenthèses ne doit montrer qu'une colonne.", 1248: "Une table écrite entre parenthèses a besoin d'un surnom.", 1305: "Cela n'existe pas dans cette base.", 1318: "Il n'y a pas le bon nombre de valeurs entre les parenthèses.", 1050: "Ce nom est déjà pris.", 1304: "Ce nom est déjà pris.", 1359: "Ce nom est déjà pris.",
    1093: "On ne modifie pas une table en la lisant dans la même phrase.", 1630: "Pas d'espace entre le nom de cette fonction et sa parenthèse.", 1824: "La table désignée n'existe pas encore.", 1701: "Une autre table pointe vers celle-ci : on ne la vide pas d'un coup.", 1075: "Une colonne <code>AUTO_INCREMENT</code> doit être une clé.",
    1363: "Il n'y a pas de <code>NEW</code> quand on efface, ni de <code>OLD</code> quand on ajoute.", 1362: "Trop tard : après l'écriture, <code>NEW</code> ne se change plus."
  };

  /* sqlserver.js bâtit sur ce cœur, avec ses propres mots, ses refus et son alphabet : c'est « autre ». */
  return { Base, decouper, nom: "MySQL", rien: "Empty set", sens, atelier: { Refus, inconnu, Dec, exact, un, zero, bool, vrai, bas, comparer, cles, uniques, op, lit, FENETRES, AGREGATS, Lecteur, chercher, enfants, agrege, vide } };
});
