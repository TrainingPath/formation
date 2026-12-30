/* Rejoue sur le vrai SQL Server de Microsoft les ordres que sqlserver.js vient de jouer dans la page, et dit ce qui diffère.
   Entrée : [[où, { base, ordre, ensuite, voir }], …] en JSON. Sortie : les écarts, en JSON. Code 3 : pas de SQL Server ici.
   Il tourne sur les machines de GitHub, dans sa boîte Docker, avec le client « tedious » (NODE_PATH y mène) ; SQLSERVER_MDP est son mot de passe.
   Avec --essais, il ne lit rien : il joue essais-sqlserver.sql, et montre les écarts.
   Chaque ordre a sa base vide. Trois choses ne se comparent pas : les noms que le serveur tire au hasard (PK__JEU__3213E83F…), l'ordre
   des lignes quand rien ne le demande, et les refus qui suivent le premier, dans un lot refusé d'avance ou après un CREATE DATABASE. */
"use strict";
let tedious, jetons; try { tedious = require("tedious"); jetons = require("tedious/lib/token/handler").RequestTokenHandler.prototype; } catch (x) { process.exit(3); }
const fs = require("fs"), path = require("path"), SqlServer = require("../../sqlserver.js"), { Connection, Request } = tedious, NOM = "valbraise", OUVRIERS = 6, MDP = process.env.SQLSERVER_MDP || "Valbraise-2027";
const INSTANT = "CAST('2027-01-15T09:00:00' AS DATETIME)";              // dans les jeux, il est toujours neuf heures, le 15 janvier 2027

const attendre = ms => new Promise(ok => setTimeout(ok, ms));
const joindre = () => new Promise((ok, non) => { const c = new Connection({ server: "localhost", authentication: { type: "default", options: { userName: "sa", password: MDP } }, options: { port: 1433, encrypt: false, trustServerCertificate: true, requestTimeout: 60000, connectTimeout: 5000 } }); c.on("error", () => { }); c.connect(x => x ? non(x) : ok(c)); });
async function connecter() { for (let k = 0; ; k++) try { return await joindre(); } catch (x) { if (k > 60) throw x; await attendre(2000); } }      // il met une vingtaine de secondes à se réveiller

const moment = (v, m) => { const s = v.toISOString(), t = m.type.name; return t === "Date" ? s.slice(0, 10) : s.slice(0, 19).replace("T", " ") + (t.startsWith("DateTime2") ? m.scale ? "." + (s.slice(20, 23) + "0000").slice(0, m.scale) : "" : s.slice(19, 23)); };
const valeur = ({ value: v, metadata: m }) => v === null ? null : typeof v === "boolean" ? String(+v) : v instanceof Date ? moment(v, m) : /^(Decimal|Numeric)/.test(m.type.name) ? v.toFixed(m.scale) : String(v);
/* Le nombre de lignes touchées ne se dit que pour INSERT, DELETE, UPDATE et MERGE : le serveur le rend aussi pour SET @x = 1, et l'outil de Microsoft le tait. */
const ECRITURES = new Set([195, 196, 197, 279]);
for (const m of ["onDone", "onDoneInProc", "onDoneProc"]) { const avant = jetons[m]; jetons[m] = function (j) { if (this.connection.noter) this.connection.noter(j.rowCount, j.curCmd); return avant.call(this, j); }; }
/* Un lot, joué par le vrai : ce qu'il montre et ce qu'il dit, dans l'ordre. */
const lancer = (c, texte) => new Promise((ok, non) => {
  let noter; const l = [], message = x => { if (x.number === 0) l.push({ message: x.message }); else if (x.number === 3621) l.push({ termine: true }); }, erreur = x => l.push({ refus: true, message: "Msg " + x.number + ", Level " + x.class + ", State " + x.state + (x.procName ? ", Procedure " + x.procName : "") + ", Line " + x.lineNumber + "\n" + x.message });
  noter = (n, ordre) => { if (n !== undefined && ECRITURES.has(ordre)) l.push({ message: "(" + n + " row" + (n === 1 ? "" : "s") + " affected)", compte: true }); };
  const r = new Request(texte, x => { c.off("infoMessage", message); c.off("errorMessage", erreur); x && !l.some(y => y.refus) ? non(x) : ok(l); });
  r.on("columnMetadata", m => l.push({ colonnes: m.map(x => x.colName || "(No column name)"), lignes: [] })); r.on("row", x => l[l.length - 1].lignes.push(x.map(valeur)));
  c.noter = noter; c.on("infoMessage", message); c.on("errorMessage", erreur); c.execSqlBatch(r);
});

/* Pour comparer : « The statement has been terminated. » suit son refus, un compte derrière un tableau ne se montre pas, les noms tirés au hasard
   s'effacent, et l'en-tête vide qu'un SELECT laisse avant d'échouer ne compte pas. */
const hasard = m => m.replace(/\b(PK|UQ|CK|FK|DF)(__\w+?)__[0-9A-F]{8}([0-9A-F]{8})?\b/g, "$1$2__…").replace(/[ \t]+$/gm, "");
function dire(l, ordonne) {
  const r = [];
  for (const x of l) {
    const d = r[r.length - 1]; if (x.termine) { if (d) d.m += "\nThe statement has been terminated."; continue; }
    if (x.compte && (/^Commands/.test(x.message) || (d && d.lignes))) continue; if (x.colonnes && !x.colonnes.length) continue;
    if (x.refus) { if (d && d.lignes && !d.lignes.length) r.pop(); for (const m of x.message.split(/\n(?=Msg \d+, Level)/).slice(0, -1)) { r.push({ m: hasard(m), refus: true }); } }
    r.push(x.lignes ? { colonnes: x.colonnes, lignes: ordonne ? x.lignes : x.lignes.slice().sort((a, b) => JSON.stringify(a) < JSON.stringify(b) ? -1 : 1) } : { m: hasard(x.refus ? x.message.split(/\n(?=Msg \d+, Level)/).pop() : x.message), ...(x.refus ? { refus: true } : {}) });
  }
  return r;
}
const montrer = l => l.map(x => x.m !== undefined ? (x.refus ? "⛔ " : "") + x.m.replace(/\n/g, " ⏎ ") : "[" + x.colonnes.join(", ") + "] " + x.lignes.map(y => y.map(v => v === null ? "NULL" : v).join(" | ")).join(" ⏎ ")).join("\n              ") || "(rien)";

const VIDER = `IF @@TRANCOUNT > 0 ROLLBACK; SET NOCOUNT OFF; SET XACT_ABORT OFF; DECLARE @s NVARCHAR(MAX) = N'';
SELECT @s += N'ALTER TABLE ' + QUOTENAME(OBJECT_NAME(parent_object_id)) + N' DROP CONSTRAINT ' + QUOTENAME(name) + N';' FROM sys.foreign_keys;
SELECT @s += N'DROP TABLE ' + QUOTENAME(name) + N';' FROM sys.tables;
SELECT @s += N'DROP ' + CASE type WHEN 'V' THEN N'VIEW ' WHEN 'P' THEN N'PROCEDURE ' ELSE N'FUNCTION ' END + QUOTENAME(name) + N';' FROM sys.objects WHERE type IN ('V', 'P', 'FN', 'IF', 'TF') AND is_ms_shipped = 0;
EXEC sp_executesql @s;`;

(async () => {
  const ESSAIS = process.argv.includes("--essais"), lus = () => { const [base, ...l] = fs.readFileSync(path.join(__dirname, "essais-sqlserver.sql"), "utf8").split(/^-- ====\r?\n/m); return l.map((ordre, i) => ["bloc " + (i + 1), { base, ordre }]); };
  const jobs = ESSAIS ? lus() : JSON.parse(fs.readFileSync(0, "utf8")), ecarts = [], total = jobs.length;
  await Promise.all(Array.from({ length: OUVRIERS }, async (x, k) => {
    const c = await connecter(), db = NOM + "_" + k; await attendre(k * 700); await lancer(c, "IF DB_ID('" + db + "') IS NULL CREATE DATABASE " + db);
    for (let j; j = jobs.shift();) {
      const [ou, { base, ordre, ensuite, voir }] = j, parties = [ordre, ...(ensuite || []), ...(voir ? [voir] : [])], b = new SqlServer.Base({ nom: NOM }), siennes = [...new Set([...[base, ...parties].join("\n").matchAll(/\bcreate\s+database\s+\[?(\w+)/gi)].map(m => m[1]))];
      const la = t => siennes.reduce((s, n) => s.replace(RegExp("\\b" + n + "\\b", "gi"), n + "_" + k), t).replace(/\bGETDATE\s*\(\s*\)|\bCURRENT_TIMESTAMP\b/gi, INSTANT).replace(/\bSYSDATETIME\s*\(\s*\)/gi, INSTANT.replace("DATETIME)", "DATETIME2)"));      // une base créée par le jeu ne doit gêner personne
      const ici = m => siennes.reduce((s, n) => s.split(n + "_" + k).join(n), m.split(db).join(NOM));
      await lancer(c, "USE " + db); await lancer(c, VIDER); const ecart = (texte, a, v) => ecarts.push([ou, "\n     " + texte.trim().replace(/\n/g, "\n     ") + "\n     ici :     " + montrer(a) + "\n     le vrai : " + montrer(v)]);
      let fini = false, refuse = false;
      for (const [n, partie] of [base || "", ...parties].entries()) {
        for (const lot of SqlServer.decouper(partie)) {
          if (!lot.trim() || fini) continue; const A = b.jouer(lot); refuse = refuse || !!A.erreur; if (A.erreur && !A.erreur.startsWith("Msg")) { fini = true; continue; }       // « ce petit SQL Server ne connaît pas… » : il l'a dit, il n'invente rien
          const V = (await lancer(c, la(lot))).map(y => y.message ? { ...y, message: ici(y.message) } : y.lignes ? { ...y, lignes: y.lignes.map(x => x.map(v => v && ici(v))) } : y), trie = /\border\s+by\b/i.test(lot.replace(/\([^()]*\)/g, "").replace(/\([^()]*\)/g, ""));
          const avant = A.resultats.findIndex(y => y.avant), coupe = avant >= 0 || /\bcreate\s+database\b/i.test(lot) ? l => { const i = l.findIndex(y => y.refus); return i < 0 ? l : l.slice(0, i + 1); } : l => l, a = coupe(dire(A.resultats, trie)), v = coupe(dire(V, trie));
          if (JSON.stringify(a) !== JSON.stringify(v)) { ecart(lot, a, v); fini = true; }
        }
        if (refuse) { if (!n) ecarts.push([ou, "la base de départ est refusée"]); break; }                                    // l'ordre est refusé : la suite ne se joue pas
      }
      if (siennes.length) { await lancer(c, "IF @@TRANCOUNT > 0 ROLLBACK; USE " + db); for (const n of siennes) await lancer(c, "DROP DATABASE IF EXISTS " + n + "_" + k); }
    }
    c.close();
  }));
  process.stdout.write(ESSAIS ? ecarts.map(e => "❌ " + e.join("") + "\n").join("") + (ecarts.length ? ecarts.length + " écart(s), sur " + total + " ordres.\n" : "✅ " + total + " ordres : la page répond comme le vrai SQL Server.\n") : JSON.stringify(ecarts), () => process.exit(ESSAIS && ecarts.length ? 1 : 0));
})().catch(x => { console.error(x); process.exit(1); });
