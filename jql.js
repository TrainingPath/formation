/* Le JQL, la langue de recherche de Jira, exécuté dans la page sur les tickets d'un projet inventé (cours-jira/tickets.js).
   Champs, opérateurs et fonctions suivent la documentation d'Atlassian ; ce que la page ne connaît pas, elle le dit.
   1. lire une requête      2. ce que chaque champ accepte      3. y répondre      4. comparer à un corrigé, et dessiner */
var JQL = (function () {
  "use strict";
  const MAINTENANT = Date.parse("2027-03-10T10:00Z"), MOI = "Zoé", JOUR = 864e5;                    // un mercredi, 10 h ; on est Zoé
  const faute = (anglais, francais) => { const e = new Error(francais); e.jira = anglais; throw e; };
  const nu = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""), pareil = (a, b) => nu(a) === nu(b);

  /* ---------- 1. lire ---------- */
  const RESERVES = /[+;?|*/%^$#@[\]{}]/, MOTS = new Set("and or not in is was changed empty null order by after before on during from to asc desc".split(" "));
  const FONCTIONS = new Set("currentuser membersof opensprints closedsprints futuresprints releasedversions unreleasedversions latestreleasedversion earliestunreleasedversion linkedissues linkedworkitems now startofday endofday startofweek endofweek startofmonth endofmonth startofyear endofyear".split(" "));
  function decouper(q) {
    const l = [], re = /\s+|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(!~|!=|>=|<=|&&|\|\||[()=<>~,!])|([^\s()=<>~,!"']+)|(["'])/g; let m;
    while ((m = re.exec(q))) {
      if (m[1]) l.push({ s: m[1].slice(1, -1).replace(/\\(.)/g, "$1"), cite: true, brut: m[1] });
      else if (m[2]) l.push({ op: m[2] === "&&" ? "and" : m[2] === "||" ? "or" : m[2], s: m[2] });
      else if (m[3]) l.push({ s: m[3], mot: m[3].toLowerCase() });
      else if (m[4]) faute("The quoted string has not been completed.", "Un guillemet s'ouvre et ne se referme pas.");
    }
    return l;
  }
  function analyser(q) {
    const l = decouper(q); let i = 0;
    const voir = (d = 0) => l[i + d] || {}, est = (...m) => m.every((x, d) => !voir(d).cite && (voir(d).mot === x || voir(d).op === x)), prendre = (...m) => est(...m) && ((i += m.length), true), ici = () => voir().s === undefined ? "la fin de la requête" : "« " + (voir().brut || voir().s) + " »";
    const attendre = (s, quoi) => prendre(s) || faute("Expecting '" + s + "' but got " + (voir().s || "the end of the query") + ".", "Il manque « " + s + " » " + quoi + ", avant " + ici() + ".");
    const ou = () => { const g = [et()]; while (prendre("or")) g.push(et()); return g.length > 1 ? { et: false, l: g } : g[0]; };
    const et = () => { const g = [non()]; while (prendre("and")) g.push(non()); return g.length > 1 ? { et: true, l: g } : g[0]; };
    const non = () => prendre("not") || prendre("!") ? { non: non() } : prendre("(") ? (x => (attendre(")", "pour fermer la parenthèse"), x))(ou()) : terme();
    function mot(role) {
      const t = voir();
      if (t.s === undefined || t.op) faute("Expecting " + role + " but got " + (t.s || "the end of the query") + ".", role === "a field" ? "Il faut un champ ici, comme <code>status</code> ou <code>assignee</code>, et non " + ici() + "." : "Il manque une valeur, avant " + ici() + ".");
      if (!t.cite && MOTS.has(t.mot) && (role === "a field" || !/^(empty|null)$/.test(t.mot))) faute("Expecting " + role + " but got '" + t.s + "'.", role === "a field" ? "« " + t.s + " » est un mot réservé du JQL, pas un champ." : "Il manque une valeur, avant « " + t.s + " ».");
      const r = !t.cite && !/^cf\[\d+\]$/.test(t.mot) && t.s.match(RESERVES); if (r) faute("The character '" + r[0] + "' is a reserved JQL character. You must enclose it in a string.", "Le signe « " + r[0] + " » est réservé : mets la valeur entre guillemets, <code>\"" + t.s + "\"</code>.");
      i++; return t;
    }
    function valeur() {
      const t = mot("a value"); if (!t.cite && /^(empty|null)$/.test(t.mot)) return { vide: true };
      if (!t.cite && est("(")) { if (!FONCTIONS.has(t.mot)) faute("The function '" + t.s + "' does not exist.", "« " + t.s + " ( » : Jira y voit une fonction, et celle-là n'existe pas. S'il s'agit d'une nouvelle condition, il manque <code>AND</code> ou <code>OR</code>."); i++; const a = []; if (!est(")")) do a.push(mot("a value").s); while (prendre(",")); attendre(")", "à la fin de la fonction"); return { f: t.mot, a }; }
      if (!t.cite && voir().s !== undefined && !voir().op && !voir().cite && !MOTS.has(voir().mot) && !voir(1).op && !/^(not|in|is|was|changed)$/.test(voir(1).mot)) faute("Error in the JQL Query: Expecting either 'OR' or 'AND' but got '" + voir().s + "'.", "« " + t.s + " " + voir().s + " » : une valeur de plusieurs mots se met entre guillemets.");
      return { v: t.s };
    }
    function terme() {
      const c = mot("a field"), n = { champ: c.s };
      if (est("(")) faute("Expecting an operator but got '('.", "« " + c.s + "( » est une fonction : elle se place après un opérateur, pas au début.");
      const op = prendre("not", "in") ? "not in" : prendre("in") ? "in" : prendre("is", "not") ? "is not" : prendre("is") ? "is" : prendre("was", "not", "in") ? "was not in" : prendre("was", "in") ? "was in" : prendre("was", "not") ? "was not" : prendre("was") ? "was" : prendre("changed") ? "changed" : ["!=", "!~", ">=", "<=", "=", "~", ">", "<"].find(o => prendre(o));
      if (!op) faute("Expecting operator but got " + (voir().s || "the end of the query") + ". The valid operators are '=', '!=', '<', '>', '<=', '>=', '~', '!~', 'IN', 'NOT IN', 'IS' and 'IS NOT'.", "Après le champ « " + c.s + " », il faut un opérateur (<code>=</code>, <code>!=</code>, <code>~</code>, <code>in</code>, <code>is</code>…), et non " + ici() + ".");
      n.op = op;
      if (/in$/.test(op)) { if (!est("(") && voir(1).s === "(" && !voir().op) n.l = [valeur()]; else { attendre("(", "après « " + op.toUpperCase() + " », pour ouvrir la liste"); n.l = [valeur()]; while (prendre(",")) n.l.push(valeur()); attendre(")", "à la fin de la liste"); } }
      else if (op !== "changed") n.l = [valeur()];
      if (/^is/.test(op) && !n.l[0].vide) faute("The operator '" + op + "' only supports EMPTY or NULL.", "<code>IS</code> et <code>IS NOT</code> ne vont qu'avec <code>EMPTY</code>. Pour une valeur, écris <code>=</code> ou <code>!=</code>.");
      if (/^(was|changed)/.test(op)) { n.p = []; for (let k; (k = ["after", "before", "on", "during", "by", "from", "to"].find(x => est(x))); ) { i++; if (k === "during") { attendre("(", "après DURING"); const a = valeur(); attendre(",", "entre les deux dates"); n.p.push([k, a, valeur()]); attendre(")", "après les deux dates"); } else n.p.push([k, valeur()]); } }
      return n;
    }
    const arbre = !l.length || est("order") ? null : ou(), tri = [];
    if (prendre("order")) { attendre("by", "après « ORDER »"); do { const c = mot("a field"); tri.push([c.s, prendre("desc") ? -1 : (prendre("asc"), 1)]); } while (prendre(",")); }
    if (i < l.length) faute("Expecting either 'OR' or 'AND' but got '" + voir().s + "'.", arbre ? "Entre deux conditions, il faut <code>AND</code> ou <code>OR</code> : il en manque un avant " + ici() + "." : "La requête ne se comprend pas à partir de " + ici() + ".");
    return { arbre, tri };
  }

  /* ---------- 2. les champs ---------- */
  const LISTE = "=,!=,in,not in,is,is not", DATES = "=,!=,>,>=,<,<=,in,not in,is,is not", SUIVI = ",was,was not,was in,was not in,changed";
  const RANGS = ["Lowest", "Low", "Medium", "High", "Highest"], CATEGORIES = { "À faire": "To Do", "En cours": "In Progress", "En revue": "In Progress", "Terminé": "Done" };
  const CHAMPS = [
    ["project space", "liste", t => [t.cle.split("-")[0]], LISTE], ["type issuetype worktype", "liste", t => [t.type], LISTE], ["status", "liste", t => [t.etat], LISTE + SUIVI], ["statuscategory", "liste", t => [CATEGORIES[t.etat]], LISTE],
    ["priority", "rang", t => [t.priorite], DATES + SUIVI], ["assignee", "personne", t => [t.assigne], LISTE + SUIVI], ["reporter", "personne", t => [t.rapporteur], LISTE + SUIVI], ["creator", "personne", t => [t.rapporteur], LISTE], ["watcher", "personne", t => t.observe, LISTE],
    ["labels", "libre", t => t.etiquettes, LISTE], ["component", "liste", t => t.composants, LISTE], ["fixversion", "liste", t => [t.version], LISTE + SUIVI], ["sprint", "liste", t => t.sprints, LISTE], ["resolution", "liste", t => [t.resolution], LISTE + SUIVI],
    ["parent", "cle", t => [t.parent], "=,!=,in,not in"], ["key issuekey issue id workitem workitemkey", "cle", t => [t.cle], "=,!=,>,>=,<,<=,in,not in"], ["created createddate", "date", t => [t.cree], DATES], ["updated updateddate", "date", t => [t.change], DATES], ["resolved resolutiondate", "date", t => [t.resolu], DATES], ["due duedate", "jour", t => [t.echeance], DATES],
    ["story points|storypoints|story point estimate", "nombre", t => [t.points], DATES], ["summary", "texte", t => [t.resume], "~,!~,is,is not"], ["description", "texte", t => [t.description], "~,!~,is,is not"], ["comment", "texte", t => t.commentaires, "~,!~"], ["text textfields", "texte", t => [t.resume, t.description, ...t.commentaires], "~"]
  ].map(([noms, genre, de, ops]) => ({ noms: noms.includes("|") ? noms.split("|") : noms.split(" "), genre, de: t => de(t).filter(v => v !== "" && v !== null && v !== undefined), ops: ops.split(",") }));
  const leChamp = nom => CHAMPS.find(c => c.noms.includes(nom.toLowerCase())) || faute("Field '" + nom + "' does not exist or you do not have permission to view it.", "Le champ « " + nom + " » n'existe pas" + (/^(statut|etat|état|assigné|priorité|étiquettes?|créé|résumé|échéance|projet|espace)$/i.test(nom) ? " : les champs du JQL gardent leur nom anglais." : ", ou cette page ne le connaît pas."));

  /* ---------- 3. répondre ---------- */
  const UNITES = { m: 6e4, h: 36e5, d: JOUR, w: 7 * JOUR };
  const decaler = (d, s) => { const x = new Date(d); String(s).trim().split(/\s+/).forEach((p, k, t) => { const m = p.match(/^([+-]?)(\d+)([yMwdhm])$/) || faute("Date value '" + s + "' is invalid.", "« " + s + " » n'est pas un décalage : essaie <code>-7d</code>, <code>-2w</code> ou <code>1M</code>."), n = (m[1] || (t[0].match(/^[+-]/) || ["+"])[0]) === "-" ? -m[2] : +m[2]; if (m[3] === "y") x.setUTCFullYear(x.getUTCFullYear() + n); else if (m[3] === "M") x.setUTCMonth(x.getUTCMonth() + n); else x.setTime(x.getTime() + n * UNITES[m[3]]); }); return x.getTime(); };
  function borne(f, a) {
    const [, bout, quoi] = f.match(/^(start|end)of(day|week|month|year)$/), d = new Date(MAINTENANT); d.setUTCHours(0, 0, 0, 0);
    if (quoi === "week") d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7); if (/month|year/.test(quoi)) d.setUTCDate(1); if (quoi === "year") d.setUTCMonth(0);
    const pas = { day: "d", week: "w", month: "M", year: "y" }[quoi]; let t = d.getTime(); if (a !== undefined) t = decaler(t, /^[+-]?\d+$/.test(a) ? a + pas : a);
    return bout === "start" ? t : decaler(t, "1" + pas) - 6e4;
  }
  function date(v) {
    if (v.f) return v.f === "now" ? MAINTENANT : /^(start|end)of(day|week|month|year)$/.test(v.f) ? borne(v.f, v.a[0]) : faute("The function '" + v.f + "' does not exist.", "« " + v.f + "() » ne donne pas une date. Essaie <code>startOfDay()</code>, <code>startOfWeek()</code>, <code>endOfMonth()</code> ou <code>now()</code>.");
    const m = v.v.match(/^(\d{4})[-/](\d\d?)[-/](\d\d?)(?: (\d\d?):(\d\d))?$/); if (m) return Date.UTC(m[1], m[2] - 1, m[3], m[4] || 0, m[5] || 0);
    if (/^[+-]?\d+[yMwdhm]( |$)/.test(v.v)) return decaler(MAINTENANT, v.v);
    return faute("Date value '" + v.v + "' is invalid. Valid formats include: 'YYYY/MM/DD HH:mm', 'YYYY-MM-DD HH:mm', 'YYYY/MM/DD', 'YYYY-MM-DD', or a period format e.g. '-5d', '4w 2d'.", "« " + v.v + " » n'est pas une date pour Jira. Écris <code>2027-03-10</code>, ou un décalage comme <code>-7d</code>.");
  }
  function repondre(q, D) {
    const { arbre, tri } = analyser(q), T = D.tickets;
    const connus = c => new Set(c.noms[0] === "priority" ? RANGS.slice().reverse() : T.flatMap(c.de).concat(c.genre === "personne" ? D.equipe : c.noms[0] === "sprint" ? D.sprints.map(s => s[0]) : c.noms[0] === "fixversion" ? D.versions.map(v => v[0]) : c.noms[0] === "statuscategory" ? Object.values(CATEGORIES) : c.noms[0] === "status" ? Object.keys(CATEGORIES) : c.noms[0] === "type" ? ["Epic", "Story", "Tâche", "Bug", "Sous-tâche"] : c.noms[0] === "resolution" ? ["Terminé", "Annulé"] : []));
    const CALCULS = {
      currentuser: ["personne", () => [MOI]], membersof: ["personne", a => D.groupes[Object.keys(D.groupes).find(g => pareil(g, a[0] || ""))] || faute("Function 'membersOf' can not generate a list of usernames for group '" + a[0] + "'; the group does not exist.", "Le groupe « " + (a[0] || "") + " » n'existe pas. Ici : " + Object.keys(D.groupes).join(", ") + ".")],
      opensprints: ["sprint", () => D.sprints.filter(s => s[1] === "ouvert").map(s => s[0])], closedsprints: ["sprint", () => D.sprints.filter(s => s[1] === "fermé").map(s => s[0])], futuresprints: ["sprint", () => D.sprints.filter(s => s[1] === "futur").map(s => s[0])],
      releasedversions: ["fixversion", () => D.versions.filter(v => v[1]).map(v => v[0])], unreleasedversions: ["fixversion", () => D.versions.filter(v => !v[1]).map(v => v[0])], latestreleasedversion: ["fixversion", () => D.versions.filter(v => v[1]).slice(-1).map(v => v[0])], earliestunreleasedversion: ["fixversion", () => D.versions.filter(v => !v[1]).slice(0, 1).map(v => v[0])],
      linkedissues: ["cle", a => T.filter(t => t.liens.some(l => pareil(l[1], a[0] || "") && (!a[1] || pareil(INVERSE[l[0]] || l[0], a[1])))).map(t => t.cle)], linkedworkitems: ["cle", a => CALCULS.linkedissues[1](a)]
    };
    const INVERSE = { blocks: "is blocked by", "is blocked by": "blocks", "relates to": "relates to", duplicates: "is duplicated by", "is duplicated by": "duplicates" };
    /* Les valeurs que désigne un opérande, vérifiées comme le fait Jira : un nom inconnu est une erreur, pas « aucun résultat ». */
    function valeurs(c, v, op) {
      if (v.vide) return /^(=|!=|in|not in)$/.test(op) ? [null] : faute("The operator '" + op + "' does not support EMPTY.", "Pour « vide », écris <code>" + c.noms[0] + " is EMPTY</code>.");
      if (v.f) { const f = CALCULS[v.f] || (/^(date|jour)$/.test(c.genre) ? null : faute("The function '" + v.f + "' is not supported by the field '" + c.noms[0] + "'.", "« " + v.f + "() » donne une date : elle ne va pas avec « " + c.noms[0] + " ».")); if (f) { if (f[0] !== c.genre && f[0] !== c.noms[0]) faute("The function '" + v.f + "' is not supported by the field '" + c.noms[0] + "'.", "« " + v.f + "() » ne va pas avec le champ « " + c.noms[0] + " »."); if (/(sprints|versions)$|membersof|linked/.test(v.f) && !/in$/.test(op)) faute("The operator '" + op + "' does not support the list function '" + v.f + "()'.", "« " + v.f + "() » donne une liste : utilise <code>in</code> ou <code>not in</code>."); return f[1](v.a); } }
      if (c.genre === "date") return [date(v)]; if (c.genre === "jour") return [date(v) - (date(v) % JOUR)];
      if (c.genre === "nombre") return [/^-?\d+(\.\d+)?$/.test(v.v) ? +v.v : faute("'" + v.v + "' is an invalid number.", "« " + v.v + " » n'est pas un nombre.")];
      if (c.genre === "libre") return [v.v];
      const x = [...connus(c)].find(y => pareil(y, v.v));
      return [x !== undefined ? x : c.noms[0] === "resolution" && pareil(v.v, "unresolved") ? null : faute("The value '" + v.v + "' does not exist for the field '" + c.noms[0] + "'.", "La valeur « " + v.v + " » n'existe pas pour le champ « " + c.noms[0] + " ». Ici : " + [...connus(c)].slice(0, 6).join(", ") + (connus(c).size > 6 ? "…" : "") + ".")];
    }
    const cle = k => +String(k).split("-")[1], ordre = (c, a) => c.genre === "rang" ? RANGS.indexOf(a) : c.genre === "cle" ? cle(a) : a;
    const COMPARER = { ">": (a, b) => a > b, ">=": (a, b) => a >= b, "<": (a, b) => a < b, "<=": (a, b) => a <= b };
    function contient(textes, x) {                                                         // tous les mots, l'étoile en fin de mot, une suite exacte entre guillemets doublés
      const phrases = [...x.matchAll(/"([^"]+)"/g)].map(m => nu(m[1])), mots = nu(x.replace(/"[^"]+"/g, " ")).match(/[\p{L}\d]+\*?/gu) || [];
      return textes.some(t => { const n = nu(t), m = n.match(/[\p{L}\d]+/gu) || []; return phrases.every(p => n.includes(p)) && mots.every(y => y.endsWith("*") ? m.some(z => z.startsWith(y.slice(0, -1))) : m.includes(y)); });
    }
    /* L'histoire d'un champ : qui l'a changé, quand, de quoi vers quoi. */
    const NOMS = { status: "etat", assignee: "assigne", priority: "priorite", fixversion: "version", resolution: "resolution", reporter: "rapporteur" };
    const quand = (p, debut, fin, par) => p.every(([k, a, b]) => k === "by" ? valeurs(CHAMPS.find(c => c.noms[0] === "assignee"), a, "in").includes(par) : k === "after" ? fin > date(a) : k === "before" ? debut < date(a) : k === "on" ? debut < date(a) + JOUR && fin >= date(a) : k === "during" ? debut <= date(b) && fin >= date(a) : true);
    function histoire(c, t) { const n = NOMS[c.noms[0]], h = t.histoire.filter(e => e.champ === n); let debut = t.cree, par = t.rapporteur, v = h.length ? h[0].de : t[n]; const p = []; h.forEach(e => { p.push([v, debut, e.date, par]); v = e.a; debut = e.date; par = e.par; }); p.push([v, debut, MAINTENANT, par]); return { etats: p, changes: h }; }

    /* « NOT » retourne l'opérateur, comme dans Jira : NOT assignee = Tom ne rend pas les tickets sans personne. */
    const CONTRAIRE = { "=": "!=", "!=": "=", "~": "!~", "!~": "~", in: "not in", "not in": "in", is: "is not", "is not": "is", ">": "<=", "<=": ">", "<": ">=", ">=": "<", was: "was not", "was not": "was", "was in": "was not in", "was not in": "was in" };
    function juge(n, non) {
      if (n.non) return juge(n.non, !non);
      if (n.l && !n.champ) { const f = n.l.map(x => juge(x, non)); return n.et !== !!non ? t => f.every(g => g(t)) : t => f.some(g => g(t)); }
      const c = leChamp(n.champ), dit = n.op; if (!c.ops.includes(dit)) faute("The operator '" + dit + "' is not supported by the '" + n.champ + "' field.", "L'opérateur <code>" + dit.toUpperCase() + "</code> ne va pas avec « " + n.champ + " »." + (c.genre === "texte" ? " Un texte se cherche avec <code>~</code>." : /~/.test(dit) ? " Essaie <code>=</code> ou <code>in</code> : <code>~</code> est réservé aux textes." : /^(was|changed)/.test(dit) ? " Jira ne garde pas l'histoire de ce champ pour la recherche." : ""));
      if (dit === "changed") { const p = n.p, ft = ["from", "to"].map(k => { const x = p.find(y => y[0] === k); return x && valeurs(c, x[1], "="); }); return t => histoire(c, t).changes.some(e => (!ft[0] || ft[0].includes(e.de)) && (!ft[1] || ft[1].includes(e.a)) && quand(p.filter(y => !/^(from|to)$/.test(y[0])), e.date, e.date, e.par)) !== !!non; }
      const op = non ? CONTRAIRE[dit] : dit; if (/^is/.test(op)) return t => (c.de(t).length === 0) === (op === "is");
      const x = n.l.flatMap(v => c.genre === "texte" ? [v.v === undefined ? faute("Text expected.", "Il faut un texte à chercher.") : v.v] : valeurs(c, v, dit));
      if (/^was/.test(op)) { const la = t => histoire(c, t).etats.some(([v, a, b, par]) => x.includes(v) && quand(n.p, a, b, par)); return /not/.test(op) ? t => !la(t) : la; }
      if (op === "~") return t => contient(c.de(t), x[0]); if (op === "!~") return t => c.de(t).length > 0 && !contient(c.de(t), x[0]);
      if (COMPARER[op]) return t => c.de(t).some(v => COMPARER[op](ordre(c, v), ordre(c, x[0])));
      const la = t => c.de(t).some(v => x.some(y => typeof y === "string" ? pareil(v, y) : v === y)) || (x.includes(null) && !c.de(t).length);
      return /^(=|in)$/.test(op) ? la : t => (c.de(t).length > 0 || x.includes(null)) && !la(t);                // « différent de » écarte aussi les champs vides
    }
    const f = arbre ? juge(arbre) : () => true, l = T.filter(f), tris = tri.map(([nom, sens]) => [leChamp(nom === "rank" ? "key" : nom), sens]);
    const poids = (c, t) => { const v = c.de(t)[0]; return v === undefined ? undefined : c.genre === "rang" ? RANGS.indexOf(v) : c.genre === "cle" ? cle(v) : typeof v === "string" ? nu(v) : v; };
    l.sort((a, b) => { for (const [c, sens] of tris) { const x = poids(c, a), y = poids(c, b); if (x === y) continue; if (x === undefined) return 1; if (y === undefined) return -1; return (x < y ? -1 : 1) * sens; } return cle(b.cle) - cle(a.cle); });
    return { tickets: l, rangs: l.map(t => tris.map(([c]) => String(poids(c, t))).join("|")).join(" "), trie: tri.length > 0 };
  }

  /* Les valeurs dynamiques d'une règle d'automatisation : {{issue.key}}, {{issue.assignee.displayName}}, {{issue.duedate.format("dd/MM")}}.
     Une valeur vide ou inconnue ne laisse rien, sans prévenir, comme dans Jira ; ici « inconnues » les nomme. */
  function remplir(texte, t) {
    const VALEURS = { "issue.key": t.cle, "issue.summary": t.resume, "issue.description": t.description, "issue.status.name": t.etat, "issue.priority.name": t.priorite, "issue.issuetype.name": t.type, "issue.assignee.displayname": t.assigne, "issue.reporter.displayname": t.rapporteur, "issue.duedate": t.echeance, "issue.created": t.cree, now: MAINTENANT, "issue.url": "https://ma-ludotheque.atlassian.net/browse/" + t.cle }, inconnues = [], d2 = n => String(n).padStart(2, "0");
    const rendu = texte.replace(/\{\{\s*([^{}]*?)\s*\}\}/g, (tout, s) => {
      const m = s.match(/^([\w.]+?)(?:\.format\("([^"]*)"\))?$/), k = m && ["", ".name", ".displayname"].map(f => m[1].toLowerCase() + f).find(k => k in VALEURS); if (!k) { inconnues.push(tout); return ""; }
      const v = VALEURS[k]; if (typeof v !== "number") return v || ""; const d = new Date(v), j = d2(d.getUTCDate()), M = d2(d.getUTCMonth() + 1), a = String(d.getUTCFullYear());
      return m[2] ? m[2].replace(/yyyy|dd|MM/g, x => ({ yyyy: a, dd: j, MM: M })[x]) : a + "-" + M + "-" + j;
    });
    return { rendu, inconnues };
  }

  /* ---------- 4. comparer, et dessiner ---------- */
  const donnees = () => typeof PROJET !== "undefined" ? PROJET : require("./cours-jira/tickets.js");
  function comparer(q, corrige, o = {}) {
    const [A, B] = donnees(); let r;
    try { r = repondre(q, A); } catch (e) { if (!e.jira) throw e; return { erreur: e.message + "<br><small>Jira dirait : " + net(e.jira) + "</small>" }; }
    const voulu = repondre(corrige, A), memes = (x, y) => x.tickets.length === y.tickets.length && x.tickets.every(t => y.tickets.includes(t)), plus = r.tickets.filter(t => !voulu.tickets.includes(t)).length, moins = voulu.tickets.filter(t => !r.tickets.includes(t)).length;
    const points = [[(o.dit || "Les bons tickets, et rien d'autre") + (plus || moins ? " (" + [plus && plus + " en trop", moins && moins + " oublié" + (moins > 1 ? "s" : "")].filter(Boolean).join(", ") + ")" : ""), !plus && !moins]];
    if (!plus && !moins) { points.push(["Elle marche aussi avec d'autres tickets : la page l'a rejouée sur un deuxième projet", memes(repondre(q, B), repondre(corrige, B))]); if (voulu.trie) points.push(["Dans le bon ordre", r.trie && r.rangs === voulu.rangs && repondre(q, B).rangs === repondre(corrige, B).rangs]); }
    return { tickets: r.tickets, points };
  }
  const net = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"), jour = d => d ? new Date(d).toLocaleDateString("fr", { day: "numeric", month: "short", timeZone: "UTC" }) : "";
  function tableau(l) {
    const t = document.createElement("table"); t.className = "tickets";
    t.innerHTML = "<thead><tr>" + ["Clé", "Résumé", "Type", "État", "Priorité", "Assigné à", "Échéance"].map(x => "<th>" + x + "</th>").join("") + "</tr></thead><tbody>" + l.map(x => "<tr>" + ["<strong>" + x.cle + "</strong>", net(x.resume), x.type, x.etat, x.priorite, x.assigne || "personne", jour(x.echeance)].map(y => "<td>" + y + "</td>").join("") + "</tr>").join("") + "</tbody>"; return t;
  }

  /* Un graphique de rapport, à partir du texte d'une boîte : son genre (burndown, courbes, barres, flux), son titre, « x : 1 2 3 », puis « Nom : 4 8 5 » par série. */
  function graphe(boite) {
    const [genre, titre, ...lignes] = boite.textContent.trim().split("\n").map(s => s.trim()), series = lignes.map(s => { const [nom, v] = s.split(" : "); return [nom, v.split(/\s+/)]; }), jours = series.shift()[1], d = series.map(([nom, v]) => [nom, v.map(Number)]), n = jours.length;
    const cumul = genre === "flux", barres = genre === "barres", L = Math.min(640, Math.max(260, innerWidth - 100)), H = L < 500 ? 190 : 240, g = 34, bas = H - 24;
    const max = Math.max(...jours.map((j, i) => cumul ? d.reduce((s, y) => s + y[1][i], 0) : Math.max(...d.map(y => y[1][i])))) * 1.08, x = i => g + (L - g - 12) * (barres ? (i + .5) / n : i / (n - 1)), y = v => bas - (bas - 10) * v / max, teinte = i => "hsl(" + [214, 28, 152, 280][i] + " 70% var(--l))";
    const pas = Math.max(1, Math.ceil(max / 25) * 5), texte = (a, b, s, ancre) => '<text x="' + a + '" y="' + b + '" text-anchor="' + ancre + '">' + s + "</text>";
    let dessin = ""; for (let v = 0; v <= max; v += pas) dessin += '<line x1="' + g + '" x2="' + (L - 12) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="var(--trait)"/>' + texte(g - 7, y(v) + 4, v, "end");
    jours.forEach((j, i) => { dessin += texte(x(i), H - 6, j, "middle"); });
    let socle = jours.map(() => 0);
    d.forEach(([nom, v], i) => {
      const chemin = l => l.map((w, k) => x(k) + " " + y(w)), large = (L - g - 12) / n / (d.length + 1);
      if (barres) v.forEach((w, k) => { dessin += '<rect x="' + (x(k) + (i - d.length / 2) * large) + '" y="' + y(w) + '" width="' + (large - 4) + '" height="' + (bas - y(w)) + '" rx="3" fill="' + teinte(i) + '"/>' + texte(x(k) + (i - d.length / 2) * large + large / 2 - 2, y(w) - 4, w, "middle"); });
      else if (cumul) { const haut = v.map((w, k) => w + socle[k]); dessin += '<path d="M' + chemin(haut).join("L") + "L" + chemin(socle).reverse().join("L") + 'Z" fill="' + teinte(i) + '" fill-opacity=".8"/>'; socle = haut; }
      else dessin += '<path d="M' + chemin(v).join("L") + '" fill="none" stroke="' + teinte(i) + '" stroke-linejoin="round" stroke-width="' + (nom === "Idéal" ? '2" stroke-dasharray="6 5' : 3.5) + '"/>';
    });
    const f = document.createElement("figure"); f.className = "graphe";
    f.innerHTML = "<figcaption><strong>" + net(titre) + '</strong></figcaption><svg viewBox="0 0 ' + L + " " + H + '" role="img" aria-label="' + net(titre + ". " + lignes.join(". ")) + '" font-size="12" fill="var(--muted)">' + dessin + "</svg><p>" + d.map(([nom], i) => '<span><b style="color:' + teinte(i) + '">■</b> ' + net(nom) + "</span>").join(" ") + "</p>";
    boite.replaceWith(f);
  }

  return { analyser, repondre, comparer, remplir, tableau, graphe, tickets: () => donnees()[0].tickets, MAINTENANT, MOI };
})();
if (typeof module !== "undefined") module.exports = JQL;
