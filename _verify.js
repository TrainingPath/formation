/* Vérificateur universel des exercices d'écriture.
   Usage : node _verify.js cours-XXX/leconNN.html
   Extrait l'objet ECRITURE et, pour chaque item, exécute la solution de référence + ses tests,
   afin de garantir que les tests écrits sont corrects (la solution DOIT passer 100 % de ses tests).
   Le langage est donné par item.lang : "python" par défaut, "js" et "sql", qui tournent aussi dans
   la page ; "java", "c", "cpp", "csharp", "php", "asm" et "bash", vérifiés seulement ici.
   Affiche, par item : "<fichier> <id> END_VERIFY pass:N/N" (ou FAIL avec le détail).

   Formats attendus par langage :
   - python : { solution:"…", stdin:[…]?, tests:[{code, label}] }  (assertions Python ; __output__ = sortie)
   - js     : { solution:"…", tests:[{code, label}] }                (assertions JS ; document DOM via jsdom si dispo)
   - sql    : { schema:"…CREATE/INSERT…", solution:"…SELECT…", tests:[{ query?, expect, ordreLibre? }] }
              expect = tableau de lignes attendues.
              Exercice « écris un SELECT » : PAS de query — un des résultats de l'élève doit être expect,
              et l'énoncé doit donc dire les colonnes voulues (ordreLibre:true si aucun tri n'est demandé).
              Exercice qui modifie la base (CREATE, INSERT, UPDATE…) : query l'interroge APRÈS la réponse.
              Corrigé que SQLite ne sait pas jouer : runnable:false et moteur:"mysql" ou "postgresql".
   - tableau, recherche, jql, workflow, message, maquette : exercices sans code (pratique.js), format dans _regles-ajout.md
   - atelier : du code et l'écran qu'il dessine (atelier.js), joué par _check_navigateur.js
   - autres : { solution:"…", atoi:{ cmd, expected } }  (la sortie annoncée à l'élève doit être la vraie)
   Contre-épreuve : une réponse vide ne doit jamais passer tous les tests d'un exercice. */
const fs = require("fs");
const { spawnSync } = require("child_process");

const file = process.argv[2];
if (!file) { console.error("usage: node _verify.js <lecon.html>"); process.exit(2); }
const html = fs.readFileSync(file, "utf8");
const m = html.match(/var ECRITURE = ([\s\S]*?);\s*<\/script>/);
if (!m) { console.log(file, "END_VERIFY no-ECRITURE"); process.exit(0); }
let ECR;
try { ECR = eval("(" + m[1] + ")"); } catch (e) { console.log(file, "END_VERIFY parse-error:", e.message); process.exit(1); }

let allOk = true;
(ECR.items || []).forEach(function (x) {
  if (x.tableau || x.recherche || x.jql || x.workflow || x.message || x.maquette) {
    const r = require("./_verify_pratique.js")(x);
    if (r.length) { allOk = false; console.log(file, x.id, "END_VERIFY FAIL\n" + r.map(l => "  FAIL " + l).join("\n")); } else console.log(file, x.id, "END_VERIFY pass:1/1");
    return;
  }
  if (x.atelier) { console.log(file, x.id, "END_VERIFY no-navigateur"); return; }             // joué par _check_navigateur.js
  if (!x.solution || ECR.outil) { console.log(file, x.id, "END_VERIFY no-tests"); return; }
  if (x.runnable === false && !x.moteur) { console.log(file, x.id, "END_VERIFY disabled"); return; }
  const lang = x.lang || "python";
  const teste = { python: verifyPython, js: verifyJs, sql: verifySql }[lang];
  let res;
  if (x.moteur) res = verifyMoteur(x);
  else if (teste) {
    res = teste(x);
    if (res.ok && teste(Object.assign({}, x, { solution: { python: "pass", js: "void 0;", sql: "SELECT 1" }[lang] })).ok)
      res = { ok: false, msg: "  une réponse vide passe tous les tests : ils ne regardent pas la réponse de l'élève" };
  }
  else if (lang === "java") res = verifyJava(x);
  else if (lang === "c") res = verifyCompiled(x, "c");
  else if (lang === "cpp") res = verifyCompiled(x, "cpp");
  else if (lang === "bash") res = verifyBash(x);
  else if (lang === "asm" || lang === "php") res = verifyCommande(x);
  else if (lang === "csharp") res = verifyCsharp(x);
  else res = { ok: false, msg: "lang inconnu: " + lang };
  if (res.skip) { console.log(file, x.id, "END_VERIFY " + res.skip); return; }
  if (res.ok) console.log(file, x.id, "END_VERIFY pass:" + res.passed + "/" + res.total);
  else { allOk = false; console.log(file, x.id, "END_VERIFY FAIL\n" + (res.msg || "").trim()); }
});
process.exit(allOk ? 0 : 1);

/* ---------- Python ---------- */
function verifyPython(x) {
  if (!x.tests || !x.tests.length) return { skip: "no-tests" };
  const tests = x.tests.map(t => (typeof t === "string") ? { label: "test", code: t } : { label: t.label || "test", code: t.code });
  const harness = `
import io, sys, builtins, json
_stdin = json.loads(${JSON.stringify(JSON.stringify(x.stdin || []))})
_it = iter(_stdin)
def _fi(p=''):
    try: print(p, end='')
    except Exception: pass
    try: return str(next(_it))
    except StopIteration: return ''
builtins.input = _fi
ns = {}
_buf = io.StringIO(); _old = sys.stdout; sys.stdout = _buf
_SOLUTION = ${pyStr(x.solution)}
try:
    exec(_SOLUTION, ns)
except Exception as e:
    sys.stdout = _old
    print("SOLUTION_ERROR:", repr(e)); sys.exit(3)
ns['__output__'] = _buf.getvalue()
sys.stdout = _old
_tests = json.loads(${JSON.stringify(JSON.stringify(tests))})
_passed = 0
for _t in _tests:
    try:
        exec(_t['code'], ns); _passed += 1
    except Exception as e:
        print("  FAIL:", _t['label'], "->", repr(e))
print("PASS", _passed, len(_tests))
`;
  // Exécution dans un dossier temporaire jetable : si une solution écrit un fichier
  // (ex. taches.json), il atterrit là et non dans le dépôt.
  const os = require("os"), path = require("path"), fs2 = require("fs");
  const dir = fs2.mkdtempSync(path.join(os.tmpdir(), "pyv"));
  const r = spawnSync("python3", ["-c", harness], { encoding: "utf8", cwd: dir });
  try { fs2.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
  return parsePass((r.stdout || "") + (r.stderr || ""));
}

/* ---------- JavaScript / DOM (mini-shim maison, jsdom étant bloqué) ----------
   Suffisant pour le vocabulaire des tests que l'on écrit : createElement, get/querySelector(All)
   par balise/#id/.classe (avec descendant "a b"), appendChild, textContent, innerHTML (simple),
   value, addEventListener('click')/click(), classList, children/childElementCount. */
function verifyJs(x) {
  if (!x.tests || !x.tests.length) return { skip: "no-tests" };
  const vm = require("vm");
  const tests = x.tests.map(t => (typeof t === "string") ? { label: "test", code: t } : { label: t.label || "test", code: t.code });
  let passed = 0, msg = "";
  try {
    const { document, window } = makeDom(x.solution || "");
    const sandbox = { document, window, console };
    vm.createContext(sandbox);
    // exécute les <script> du code élève (le DOM a déjà été construit par makeDom)
    (x.solution.match(/<script[^>]*>([\s\S]*?)<\/script>/gi) || []).forEach(function (block) {
      const js = block.replace(/<script[^>]*>/i, "").replace(/<\/script>/i, "");
      vm.runInContext(js, sandbox);
    });
    // si le code n'a aucune balise, c'est du JS pur : on l'exécute tel quel
    if (!/</.test(x.solution)) vm.runInContext(x.solution, sandbox);
    for (const t of tests) {
      try { vm.runInContext(t.code, sandbox); passed++; }
      catch (e) { msg += "  FAIL: " + t.label + " -> " + e.message + "\n"; }
    }
  } catch (e) { return { ok: false, msg: "SOLUTION_ERROR: " + e.message + "\n" + msg }; }
  return { ok: passed === tests.length, passed: passed, total: tests.length, msg: msg };
}

function makeDom(html) {
  function El(tag) {
    this.tagName = (tag || "div").toUpperCase(); this.children = []; this.parentNode = null;
    this.attributes = {}; this._text = ""; this._listeners = {}; this.style = {};
    this.classList = {
      _s: this, add: function (c) { var l = (this._s.attributes["class"] || "").split(/\s+/).filter(Boolean); if (l.indexOf(c) < 0) l.push(c); this._s.attributes["class"] = l.join(" "); },
      remove: function (c) { this._s.attributes["class"] = (this._s.attributes["class"] || "").split(/\s+/).filter(function (y) { return y && y !== c; }).join(" "); },
      contains: function (c) { return (this._s.attributes["class"] || "").split(/\s+/).indexOf(c) >= 0; },
      toggle: function (c) { this.contains(c) ? this.remove(c) : this.add(c); }
    };
  }
  Object.defineProperty(El.prototype, "id", { get: function () { return this.attributes.id || ""; }, set: function (v) { this.attributes.id = v; } });
  Object.defineProperty(El.prototype, "className", { get: function () { return this.attributes["class"] || ""; }, set: function (v) { this.attributes["class"] = v; } });
  Object.defineProperty(El.prototype, "value", { get: function () { return this.attributes.value || ""; }, set: function (v) { this.attributes.value = v; } });
  Object.defineProperty(El.prototype, "childElementCount", { get: function () { return this.children.length; } });
  Object.defineProperty(El.prototype, "textContent", {
    get: function () { return this._text + this.children.map(function (c) { return c.textContent; }).join(""); },
    set: function (v) { this.children = []; this._text = String(v); }
  });
  Object.defineProperty(El.prototype, "innerHTML", {
    get: function () { return this._text; },
    set: function (v) { this.children = []; this._text = ""; var kids = parseNodes(String(v)); var self = this; kids.forEach(function (k) { self.appendChild(k); }); }
  });
  El.prototype.appendChild = function (c) { c.parentNode = this; this.children.push(c); return c; };
  El.prototype.setAttribute = function (k, v) { this.attributes[k] = v; };
  El.prototype.getAttribute = function (k) { return this.attributes[k]; };
  El.prototype.addEventListener = function (ev, fn) { (this._listeners[ev] = this._listeners[ev] || []).push(fn); };
  El.prototype.click = function () { (this._listeners["click"] || []).forEach(function (f) { f.call(this, { type: "click", target: this }); }, this); };
  El.prototype.querySelectorAll = function (sel) { return selectAll(this, sel); };
  El.prototype.querySelector = function (sel) { return selectAll(this, sel)[0] || null; };
  El.prototype.getElementsByTagName = function (t) { return selectAll(this, t); };
  Object.defineProperty(El.prototype, "firstChild", { get: function () { return this.children[0] || null; } });

  function walk(node, fn) { node.children.forEach(function (c) { fn(c); walk(c, fn); }); }
  function matches(el, part) {
    part = part.trim();
    if (part.charAt(0) === "#") return el.attributes.id === part.slice(1);
    if (part.charAt(0) === ".") return (el.attributes["class"] || "").split(/\s+/).indexOf(part.slice(1)) >= 0;
    return el.tagName === part.toUpperCase();
  }
  function selectAll(root, sel) {
    var res = [];
    sel.split(",").forEach(function (one) {
      var parts = one.trim().split(/\s+/);
      var current = [root];
      parts.forEach(function (p) {
        var next = [];
        current.forEach(function (ctx) { walk(ctx, function (el) { if (matches(el, p)) next.push(el); }); });
        current = next;
      });
      current.forEach(function (e) { if (res.indexOf(e) < 0) res.push(e); });
    });
    return res;
  }
  function parseNodes(str) {
    var out = [], stack = [], re = /<\/?([a-zA-Z0-9]+)([^>]*)>|([^<]+)/g, m;
    var selfClose = { br: 1, img: 1, input: 1, hr: 1, meta: 1, link: 1 };
    function top() { return stack[stack.length - 1]; }
    while ((m = re.exec(str))) {
      if (m[3]) { var txt = m[3]; if (top()) top()._text += txt; else if (txt.trim()) { var tn = new El("text"); tn._text = txt; out.push(tn); } continue; }
      var tag = m[1].toLowerCase(), attrs = m[2] || "", closing = m[0].charAt(1) === "/";
      if (closing) { var done = stack.pop(); if (!stack.length && done) out.push(done); continue; }
      var e = new El(tag);
      var am; var ar = /([a-zA-Z_-]+)\s*=\s*"([^"]*)"|([a-zA-Z_-]+)\s*=\s*'([^']*)'/g;
      while ((am = ar.exec(attrs))) { var k = am[1] || am[3]; var v = am[2] !== undefined ? am[2] : am[4]; e.attributes[k] = v; }
      if (top()) top().appendChild(e);
      if (!selfClose[tag] && !/\/>$/.test(m[0])) stack.push(e); else if (!top()) out.push(e);
    }
    while (stack.length) { var r = stack.shift(); if (!r.parentNode) out.push(r); }
    return out;
  }

  var doc = new El("html");
  var body = new El("body"); doc.appendChild(body);
  var htmlOnly = html.replace(/<script[\s\S]*?<\/script>/gi, "");
  parseNodes(htmlOnly).forEach(function (n) { body.appendChild(n); });
  doc.body = body;
  doc.createElement = function (t) { return new El(t); };
  doc.createTextNode = function (t) { var n = new El("text"); n._text = String(t); return n; };
  doc.getElementById = function (id) { var f = null; walk(body, function (el) { if (!f && el.attributes.id === id) f = el; }); return f; };
  doc.querySelector = function (s) { return selectAll(body, s)[0] || null; };
  doc.querySelectorAll = function (s) { return selectAll(body, s); };
  doc.getElementsByTagName = function (t) { return selectAll(body, t); };
  var win = { document: doc, alert: function () {}, console: console };
  win.Function = Function;
  return { document: doc, window: win };
}

/* ---------- SQL (SQLite via le module python3) ---------- */
function verifySql(x) {
  if (!x.tests || !x.tests.length) return { skip: "no-tests" };
  const harness = `
import sqlite3, json
schema = ${pyStr(x.schema || "")}
sol = ${pyStr(x.solution || "")}
tests = json.loads(${JSON.stringify(JSON.stringify(x.tests))})
def jeux(cur, code):
    # Comme sql.js dans la page : un jeu de lignes par instruction qui en renvoie.
    out, bout = [], ""
    for morceau in (code + "\\n;").split(";"):
        bout += morceau + ";"
        if sqlite3.complete_statement(bout):
            rows = [list(r) for r in cur.execute(bout).fetchall()]
            if rows: out.append(rows)
            bout = ""
    return out or [[]]
def plat(rows, libre):
    rows = [[int(v) if isinstance(v, float) and v == int(v) else v for v in r] for r in rows]
    return sorted(rows, key=repr) if libre else rows
passed = 0
for t in tests:
    con = sqlite3.connect(":memory:"); cur = con.cursor()
    try:
        cur.executescript(schema)
        eleve = jeux(cur, sol)
        obtenus = jeux(cur, t['query']) if t.get('query') else eleve
        libre = t.get('ordreLibre')
        assert any(plat(r, libre) == plat(t['expect'], libre) for r in obtenus), "got %r expected %r" % (obtenus, t['expect'])
        passed += 1
    except Exception as e:
        print("  FAIL:", t.get('label','test'), "->", repr(e))
    finally:
        con.close()
print("PASS", passed, len(tests))
`;
  // Exécution dans un dossier temporaire jetable : si une solution écrit un fichier
  // (ex. taches.json), il atterrit là et non dans le dépôt.
  const os = require("os"), path = require("path"), fs2 = require("fs");
  const dir = fs2.mkdtempSync(path.join(os.tmpdir(), "pyv"));
  const r = spawnSync("python3", ["-c", harness], { encoding: "utf8", cwd: dir });
  try { fs2.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
  return parsePass((r.stdout || "") + (r.stderr || ""));
}

/* ---------- Java (exécution locale via `java Fichier.java`, JDK 11+ en mode fichier unique) ----------
   Non exécutable dans le navigateur ; ici on VÉRIFIE seulement que la sortie attendue (x.atoi.expected)
   annoncée à l'élève correspond bien à ce que produit la solution de référence. */
function verifyJava(x) {
  if (!x.atoi || x.atoi.expected === undefined) return { skip: "no-atoi" };
  const os = require("os"), path = require("path"), fs2 = require("fs");
  const dir = fs2.mkdtempSync(path.join(os.tmpdir(), "jv"));
  const m = String(x.solution || "").match(/public\s+class\s+(\w+)/);
  const cls = m ? m[1] : "Main";
  const file = path.join(dir, cls + ".java");
  fs2.writeFileSync(file, x.solution || "");
  const r = spawnSync("java", [file], { encoding: "utf8", timeout: 25000, cwd: dir });
  try { fs2.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
  const out = (r.stdout || "").replace(/\s+$/g, "");
  const exp = String(x.atoi.expected).replace(/\s+$/g, "");
  if (r.error) return { ok: false, msg: "java error: " + r.error.message };
  if (out === exp) return { ok: true, passed: 1, total: 1 };
  return { ok: false, msg: "got:\n" + out + "\n--- expected:\n" + exp + (r.stderr ? "\n--- stderr:\n" + r.stderr.trim() : "") };
}

/* ---------- C / C++ (compilation gcc/g++ puis exécution ; contrôle de la sortie attendue) ----------
   Non exécutables dans le navigateur ; on vérifie seulement que x.atoi.expected correspond à la sortie
   réelle de la solution de référence. input() simulé via x.stdin (lignes fournies au programme). */
function verifyCompiled(x, lang) {
  if (!x.atoi || x.atoi.expected === undefined) return { skip: "no-atoi" };
  const os = require("os"), path = require("path"), fs2 = require("fs");
  const dir = fs2.mkdtempSync(path.join(os.tmpdir(), lang));
  const ext = lang === "c" ? "c" : "cpp";
  const src = path.join(dir, "prog." + ext);
  const bin = path.join(dir, "prog.out");
  fs2.writeFileSync(src, x.solution || "");
  const compiler = lang === "c" ? "gcc" : "g++";
  const args = lang === "c" ? [src, "-o", bin, "-lm"] : ["-std=c++17", src, "-o", bin];
  const c = spawnSync(compiler, args, { encoding: "utf8", timeout: 40000 });
  if (c.status !== 0) { try { fs2.rmSync(dir, { recursive: true, force: true }); } catch (e) {} return { ok: false, msg: "compile error:\n" + (c.stderr || "").trim() }; }
  const stdin = (x.stdin && x.stdin.length) ? (x.stdin.join("\n") + "\n") : "";
  const r = spawnSync(bin, [], { encoding: "utf8", timeout: 15000, input: stdin, cwd: dir });
  try { fs2.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
  if (r.error) return { ok: false, msg: "run error: " + r.error.message };
  const got = (r.stdout || "").replace(/\s+$/g, "");
  const exp = String(x.atoi.expected).replace(/\s+$/g, "");
  if (got === exp) return { ok: true, passed: 1, total: 1 };
  return { ok: false, msg: "got:\n" + got + "\n--- expected:\n" + exp + (r.stderr ? "\n--- stderr:\n" + r.stderr.trim() : "") };
}

/* ---------- Bash (exécution d'un script shell autonome ; contrôle de la sortie attendue) ----------
   Pour les commandes Linux déterministes et auto-portantes. x.stdin fournit l'entrée éventuelle. */
function verifyBash(x) {
  if (!x.atoi || x.atoi.expected === undefined) return { skip: "no-atoi" };
  const os = require("os"), path = require("path"), fs2 = require("fs");
  const dir = fs2.mkdtempSync(path.join(os.tmpdir(), "sh"));
  const src = path.join(dir, "prog.sh");
  fs2.writeFileSync(src, "cd " + JSON.stringify(dir) + "\n" + (x.solution || ""));
  const stdin = (x.stdin && x.stdin.length) ? (x.stdin.join("\n") + "\n") : "";
  const r = spawnSync("bash", [src], { encoding: "utf8", timeout: 15000, input: stdin, cwd: dir });
  try { fs2.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
  if (r.error) return { ok: false, msg: "bash error: " + r.error.message };
  const got = (r.stdout || "").replace(/\s+$/g, "");
  const exp = String(x.atoi.expected).replace(/\s+$/g, "");
  if (got === exp) return { ok: true, passed: 1, total: 1 };
  return { ok: false, msg: "got:\n" + got + "\n--- expected:\n" + exp + (r.stderr ? "\n--- stderr:\n" + r.stderr.trim() : "") };
}

/* ---------- Assembleur et PHP : la commande annoncée à l'élève, telle quelle ---------- */
function verifyCommande(x) {
  if (!x.atoi || x.atoi.expected === undefined) return { skip: "no-atoi" };
  const fichier = x.atoi.cmd.match(/\S+\.(?:asm|php)\b/)[0];
  return executer({ [fichier]: x.solution }, fichier.endsWith(".asm") ? "nasm" : "php", null, x.atoi.cmd, x.atoi.expected);
}

/* ---------- C# : compilé toujours, exécuté quand l'énoncé annonce une sortie ----------
   Exécuté en français de Belgique, comme chez l'élève : un double s'y affiche avec une virgule. */
function verifyCsharp(x) {
  const compilation = require("./_csharp.js")();
  if (!compilation) return absent("dotnet");
  const sources = { "prog.cs": x.solution, "prog.runtimeconfig.json": JSON.stringify({ runtimeOptions: { framework: { name: "Microsoft.NETCore.App", version: "10.0.0" } } }) };
  return executer(sources, "dotnet", compilation, "dotnet exec prog.dll", x.atoi ? x.atoi.expected : undefined);
}

/* ---------- MySQL et PostgreSQL : les corrigés que SQLite ne sait pas jouer ----------
   Même contrat que les SELECT de la page : un des résultats du corrigé doit être expect. Les deux
   clients écrivent chaque résultat en tableau HTML (-H), et c'est ce qu'on relit. */
function verifyMoteur(x) {
  const [client, options, neuf] = {
    mysql: ["mysql", ["-H", "--default-character-set=utf8mb4"], "DROP DATABASE IF EXISTS verif_corriges; CREATE DATABASE verif_corriges; USE verif_corriges;"],
    postgresql: ["psql", ["-H", "-X", "-q", "-v", "ON_ERROR_STOP=1", "-P", "null=NULL"], "DROP SCHEMA IF EXISTS verif_corriges CASCADE; CREATE SCHEMA verif_corriges; SET search_path = verif_corriges;"],
  }[x.moteur];
  const r = spawnSync(client, options, { input: [neuf, x.schema, x.solution].join("\n"), encoding: "utf8", timeout: 30000 });
  if (r.error || /Can't connect|Access denied|connection to server/.test(r.stderr)) return absent(x.moteur);
  if (r.status !== 0) return { ok: false, msg: r.stderr };
  const cellule = v => v === null ? "NULL" : /^-?\d+(\.\d+)?$/.test(v) ? String(+v) : String(v);   // 45.50 = 45.5
  const texte = html => html.replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
  const plat = (lignes, libre) => { const l = lignes.map(r => JSON.stringify(r.map(cellule))); return (libre ? l.sort() : l).join("\n"); };
  const jeux = [...r.stdout.matchAll(/<table[\s\S]*?<\/table>/gi)].map(t => [...t[0].matchAll(/<tr[\s\S]*?<\/tr>/gi)].slice(1)
    .map(l => [...l[0].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map(c => texte(c[1]))));
  const rates = x.tests.filter(t => !jeux.some(j => plat(j, t.ordreLibre) === plat(t.expect, t.ordreLibre)));
  if (!rates.length) return { ok: true, passed: x.tests.length, total: x.tests.length };
  return { ok: false, msg: rates.map(t => "  FAIL: " + t.label + " -> got " + JSON.stringify(jeux) + " expected " + JSON.stringify(t.expect)).join("\n") };
}

/* ---------- utilitaires ---------- */
// Outil absent : toléré sur un poste de travail, jamais sur GitHub, où le vert doit tout couvrir.
function absent(outil) { return process.env.CI ? { ok: false, msg: "outil absent : " + outil } : { skip: "no-" + outil }; }
// Écrit les sources dans un dossier jetable, compile s'il le faut, lance la commande et compare la
// sortie à celle annoncée. Sans sortie annoncée, compiler suffit.
function executer(sources, outil, compilation, commande, attendu) {
  if (spawnSync(outil, ["--version"]).error) return absent(outil);
  const os = require("os"), path = require("path");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "verif"));
  for (const nom in sources) fs.writeFileSync(path.join(dir, nom), sources[nom]);
  const options = { encoding: "utf8", timeout: 60000, cwd: dir, env: Object.assign({}, process.env, { XDEBUG_MODE: "off", LC_ALL: "fr_BE.UTF-8" }) };
  const net = s => String(s || "").replace(/\r/g, "").replace(/\s+$/, "");
  try {
    const c = compilation && spawnSync(compilation[0], compilation.slice(1), options);
    if (c && c.status !== 0) return { ok: false, msg: "compile error:\n" + net(c.stdout + c.stderr) };
    if (attendu === undefined) return { ok: true, passed: 1, total: 1 };
    const r = spawnSync(commande, Object.assign({ shell: true }, options));
    if (net(r.stdout) === net(attendu)) return { ok: true, passed: 1, total: 1 };
    return { ok: false, msg: "got:\n" + net(r.stdout) + "\n--- expected:\n" + net(attendu) + "\n--- stderr:\n" + net(r.stderr) };
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}
function parsePass(out) {
  const mm = out.match(/PASS (\d+) (\d+)/);
  if (mm && mm[1] === mm[2]) return { ok: true, passed: +mm[1], total: +mm[2] };
  return { ok: false, msg: out };
}
function pyStr(s) {
  return '"""' + String(s).replace(/\\/g, "\\\\").replace(/"""/g, '\\"\\"\\"') + '"""';
}
