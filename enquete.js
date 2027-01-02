/* Une enquête, dans la page : les traces d'une affaire inventée, et un terminal pour les fouiller (terminal.js, avec la trousse d'enquete-outils.js). Rien ne quitte la page.
     Atelier.poser({ depart: { "carnet.txt": "adresse : ", terminal: "ls preuves" }, enquete: { … }, buts: [["ce qu'on doit trouver", e => …], …] }, garde)
     enquete : { lecon: 9 (les pièces arrivent leçon après leçon), flocon: true (le terminal est celui du serveur attaqué, pas celui de l'enquête), affaire: "parapluie" (« poudrin », par défaut), plus: { "releve.txt": "…" } (d'autres fichiers), maintenant: "2027-01-18 08:00:00" }
               { fiche: "plan.txt", montrer: (r, V, F) => "…" } : des réponses, « clé : valeur », sans terminal. Avec un terminal, « montrer » s'ajoute dessous, et reçoit aussi (pièce, n) => la ligne n
     e, dans un but : e.r (les réponses du carnet, relues), e.V (ce qui s'est vraiment passé), e.heure(saisie, vraie) et e.nombre(saisie, vrai) (ils disent ce qui cloche), e.sortie, e.tape(/grep/), e.dit(/grep/, /412/),
               e.essai("bash veilleur.sh preuves/var/log/auth.log", { "autre.log": "…" }) → { code, sortie }, sur un disque tout neuf, e.ligne("preuves/…", 12), e.F (ce que l'élève a écrit) */
var Enquete = (function () {
  "use strict";
  const PAGE = typeof document === "object", ICI = PAGE ? document.currentScript.src.replace(/[^/]*$/, "") : "", LIMITE = 20000;

  /* ---------- l'ouvrier : une seule fonction, qui ne voit rien de la page ---------- */
  function OUVRIER(T, B, AFFAIRES) {
    "use strict";
    const ICI = "/home/toi/enquete/", { existe, enfants } = T.outils, CAS = {}, COPIE = "2027-01-16 08:05:00", texteDe = f => f.t ?? f.b ?? f.z;
    /* Une affaire, avec le registre des empreintes de ses pièces. Calculée une fois. */
    const cas = nom => { if (CAS[nom]) return CAS[nom]; const A = CAS[nom] = AFFAIRES[nom](), S = A.V.scellees; if (S) A.fichiers["preuves/SHA256SUMS"] = { t: S.map(c => { const f = A.fichiers["preuves/" + c]; return (f.sceau || B.sha256(f.b ? Uint8Array.from(f.b, k => k.charCodeAt()) : B.enOctets(f.t))) + "  " + c + "\n"; }).join(""), le: "2027-01-16 06:52:40" }; return A; };
    const visible = (A, c, n) => { const r = (A.V.arrive || []).filter(([p]) => c.startsWith(p)).pop(); return !r || n >= r[1] && n <= (r[2] ?? 99); };
    /* Le disque de la machine d'enquête : les pièces, en lecture seule et avec leurs dates, et ce que l'élève écrit. */
    function ouvrir(F, x, plus = {}) {
      const A = cas(x.affaire || "poudrin"), P = Object.entries(A.fichiers).filter(([c]) => x.toutes || visible(A, c, x.lecon ?? 99)), fichiers = { "~/enquete/": {} }; for (const [c, f] of P) fichiers["~/enquete/" + c] = { t: texteDe(f), brut: true, mode: "444", le: f.le };
      for (const [c, t] of Object.entries({ ...x.plus, ...F, ...plus })) if (c !== "terminal") fichiers["~/enquete/" + c] = { t, brut: true, mode: /^#!/.test(t) ? "755" : "644", le: COPIE };
      const X = T.ouvrir({ machine: "loupe", qui: "toi", zone: "UTC", heure: x.maintenant || "2027-01-16 10:30:00", ne: COPIE, ici: "~/enquete", largeur: x.largeur || 80, env: { TIME_STYLE: "+%F %T", TZ: "UTC" }, programmes: B.programmes, fichiers }), copie = T.instant(COPIE);
      for (const [c, f] of P) { const n = existe(X, ICI + c); n.change = copie; if (f.b) { n.binaire = true; n.poids = f.b.length; } if (f.z !== undefined) { n.z = f.z; n.poids = f.poids; n.sceau = f.sceau; n.dedans = "\uFFFDGZIP|" + T.outils.octets(f.z); } }
      const dates = n => { let d = 0; for (const k of enfants(n)) { const m = n.dedans.get(k); d = Math.max(d, m.genre === "d" ? dates(m) : m.le); } n.le = d; n.change = copie; n.mode = 0o555; return d; }; for (const h of new Set(P.map(([c]) => c.split("/")[0]))) { const n = existe(X, ICI + h); if (n && n.genre === "d") dates(n); } return { X, A };
    }

    /* flocon lui-même, à 07:41, pour qui prend la photo : ps, ss et who y répondent ce qu'ils ont répondu ce matin-là. */
    function surFlocon(F, x, plus = {}) {
      const A = cas("poudrin"), dit = (nom, c) => (a, y, io) => { (y.W.photo = y.W.photo || []).push((nom + " " + a.join(" ")).trim()); io[1].put(A.fichiers["photo/" + c].t); }, fichiers = { "/mnt/cle/": { ".": { a: "basile:basile" } }, "/var/www/boutique/index.php": A.fichiers["preuves/var/www/boutique/index.php"].t }; for (const [c, t] of Object.entries({ ...x.plus, ...F, ...plus })) if (c !== "terminal") fichiers["/mnt/cle/" + c] = { t, brut: true, mode: /^#!/.test(t) ? "755" : "644" };
      const X = T.ouvrir({ machine: "flocon", qui: "basile", zone: "UTC", heure: A.V.top, ne: "2025-02-11 08:40:00", ici: "/mnt/cle", largeur: x.largeur || 80, env: { TIME_STYLE: "+%F %T" }, programmes: { ...B.programmes, ps: dit("ps", "processus.txt"), ss: dit("ss", "reseau.txt"), who: dit("who", "connectes.txt"), w: dit("w", "connectes.txt"), reboot: (a, y, io) => { y.W.photo = ["reboot"]; io[1].put("flocon redémarre. La mémoire est vide. Le programme caché a disparu, et l'adresse de son complice avec lui.\n"); return 1; } }, fichiers }); return { X, A };
    }

    /* ---------- ce qu'on montre ---------- */
    const AIDES = [[/^jq: parse error/m, "Ce texte n'est pas du JSON : jq ne sait lire que lui. Pour un journal ordinaire : grep, cut, awk."], [/^jq: error: syntax error/m, "jq ne comprend pas ce filtre. Il se met entre apostrophes, et chaque champ commence par un point."], [/^jq: error: (\S+) is not defined/m, "jq ne connaît pas ce mot. Un champ commence par un point : .compte, pas compte."], [/^jq: error \(at/m, "Le filtre ne convient pas à cet objet : un champ qui n'existe pas, ou qui n'est pas du bon genre."], [/FAILED/, "Une empreinte ne correspond pas : ce fichier n'est plus celui qu'on avait scellé."],
      [/preuves\/?[^\n]*: Permission denied|temoins[^\n]*: Permission denied|photo[^\n]*: Permission denied|voisins[^\n]*: Permission denied/, "Les pièces sont en lecture seule, exprès : on ne modifie jamais une preuve. Écris à côté, dans ~/enquete."], [/is not in sorted order/, "comm compare deux listes triées : passe-les d'abord par sort."], [/not in gzip format/, "Ce fichier n'est pas compressé : cat, grep ou less suffisent."], [/I cannot figure out how to interpret/, "Cette date n'a pas une forme que l'outil comprend. Essaie : 2027-01-16 01:30:00"], [/^date: invalid date/m, "Cette date n'a pas une forme que l'outil comprend. Essaie : 2027-01-16 07:12 +0100, ou @1800081660"]];
    const aider = t => { const a = AIDES.find(([r]) => r.test(t)); return a ? a[1] : T.expliquer(t).replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&amp;/g, "&"); }, pluriel = n => n.toLocaleString("fr-FR");
    function ecrire(r) {
      const ici = r.invite.replace(/^[^:]*:/, "").replace(/[$#] $/, ""), R = [{ genre: "invite", texte: (/^(~\/enquete|\/mnt\/cle)$/.test(ici) ? "" : ici.replace(/^~\/enquete\//, "")) + "$ " + r.texte, ligne: r.ligne }], s = r.sortie.replace(/\uE010/g, "").replace(/\r/g, "").replace(/\n$/, "").replace(/[\x00-\x08\x0b-\x1f\x7f-\x9f]/g, "·"), rate = r.code !== 0 && /^(bash|[\w./-]+\.(sh|awk)|[a-z]\w*(\.\w+)?): |^🔧|FAILED/m.test(s), L = s.split("\n"), TROP = 300;
      if (s && L.length > TROP) R.push({ genre: "dit", texte: L.slice(0, 120).join("\n") }, { genre: "temps", texte: "… " + pluriel(L.length - 140) + " lignes de plus. Trop pour un écran : ajoute « | head », « | less » ou un filtre." }, { genre: "dit", texte: L.slice(-20).join("\n") }); else if (s) R.push({ genre: rate || r.ailleurs ? "erreur" : "dit", texte: s, aide: rate || r.ailleurs ? aider(s) || undefined : undefined }); else if (r.code) R.push({ genre: "temps", texte: "(rien, et le code " + r.code + ")" });
      if (r.attend) R.push({ genre: "attention", texte: "Cet ordre attend une réponse au clavier : ici, il ne peut pas l'avoir." }); return R;
    }
    /* Une fiche : « clé : valeur », et sous une clé sans valeur, des lignes qui commencent par un tiret. */
    function lireFiche(t) { const r = {}; let k = ""; for (const l of (t || "").split("\n")) { if (!l.trim() || /^\s*#/.test(l)) continue; const e = l.match(/^\s*-\s+(.*)$/); if (e && k) { r[k] = [].concat(r[k] || [], e[1].trim()); continue; } const m = l.match(/^(.+?)\s+:\s*(.*)$/) || l.match(/^([^:]+?)\s*:\s*(.*)$/); if (!m) continue; k = m[1].trim().toLowerCase(); r[k] = m[2].trim(); } return r; }

    /* ---------- les buts : comparer une réponse à la vérité, et dire ce qui cloche ---------- */
    let LIEU = "de Hautefroide"; const rate = dit => { throw new Error(dit); }, deux = n => String(n).padStart(2, "0"), MOIS = "jan feb mar apr may jun jul aug sep oct nov dec".split(" "), NOM = "janv févr mars avr mai juin juil août sept oct nov déc".split(" ");
    /* Une heure, comme on l'écrit : 2027-01-16T01:12:04Z, 2027-01-16 01:12:04, 16/Jan/2027:01:12:04 +0000, 16 janvier 01:12:04, 01:12:04, 1 h 12. Rend { jour, s, sec, ecart }. */
    function lireHeure(t) { let s = t.trim().replace(/[[\]]/g, ""), jour = null, m; if ((m = s.match(/(\d{4})-(\d\d?)-(\d\d?)/))) jour = [+m[1], +m[2], +m[3]]; else if ((m = s.match(/(\d\d?)\/([A-Za-z]{3})\/(\d{4}):?/))) jour = [+m[3], MOIS.indexOf(m[2].toLowerCase()) + 1, +m[1]]; else if ((m = s.match(/(\d\d?)\s+([a-zéûA-Z]{3,9})\.?(?:\s+(\d{4}))?/)) && NOM.some(n => m[2].toLowerCase().startsWith(n.slice(0, 3)))) jour = [+(m[3] || 2027), NOM.findIndex(n => m[2].toLowerCase().startsWith(n.slice(0, 4))) + 1, +m[1]]; if (m) s = s.replace(m[0], " "); const h = s.match(/(\d\d?)\s*(?::|h)\s*(\d\d)(?:\s*(?::|min)?\s*(\d\d))?/); if (!h) return null; const z = s.slice(h.index + h[0].length).match(/([+-])(\d\d):?(\d\d)/); return { jour, s: +h[1] * 3600 + +h[2] * 60 + +(h[3] || 0), sec: h[3] !== undefined, ecart: z ? (z[1] === "-" ? -1 : 1) * (z[2] * 3600 + z[3] * 60) : 0 }; }
    function heure(saisie, vraie, { souple = 0 } = {}) {
      if (!saisie) rate("à remplir"); const l = lireHeure(saisie); if (!l) rate("écris-la comme ceci : 2027-01-16 01:30:00"); const v = typeof vraie === "number" ? vraie : Date.parse(vraie) / 1000, d = new Date(v * 1000), J = [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()], j = l.jour || J, t = Date.UTC(j[0], j[1] - 1, j[2]) / 1000 + l.s - l.ecart, e = t - v; if (Math.abs(e) <= souple) return true; if (!l.sec && Math.floor(t / 60) === Math.floor(v / 60)) return rate("ajoute les secondes");
      if (Math.abs(e - 3600) <= souple || !l.sec && Math.floor((t - 3600) / 60) === Math.floor(v / 60)) rate("c'est l'heure " + LIEU + " : ici, on note l'heure UTC"); if (Math.abs(e - 252) <= 1) rate("c'est l'heure de « remise », dont l'horloge avance"); if (l.jour && Math.abs(e) >= 43200 && Math.abs(e) % 86400 === 0) rate("la bonne heure, mais pas le bon jour"); return rate(Math.abs(e) < 120 ? "presque : c'est une ligne voisine" : "ce n'est pas celle-là");
    }
    function nombre(saisie, vrai) { if (!saisie) rate("à remplir"); const m = String(saisie).replace(/(\d)[ \u00a0\u202f'](?=\d{3})/g, "$1").match(/-?\d+(?:[.,]\d+)?/); if (!m) rate("un nombre, en chiffres"); const n = +m[0].replace(",", "."); if (vrai === undefined) return n; if (n === vrai) return true; return rate(Math.abs(n - vrai) === 1 ? "à une unité près : as-tu compté une ligne de trop, ou oublié la dernière ?" : n > vrai ? "c'est trop" : "ce n'est pas assez"); }
    const nu = t => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’‘]/g, "'").replace(/^[\s«"'`]+|[\s»"'`.]+$/g, "").replace(/\s+/g, " ");
    function outils(M) {
      const V = cas(M.x.affaire || "poudrin").V; LIEU = V.lieu || "de Hautefroide"; const e = { F: M.F, r: M.r, V, L: M.L, sortie: M.L.map(r => r.sortie).join(""), heure, nombre, lireHeure, lireFiche, nu, rate, tape: r => M.L.some(l => r.test(l.texte) && !l.code), dit: (c, r) => M.L.some(l => c.test(l.texte) && r.test(l.sortie)),
        egal: (saisie, ...bons) => { if (!saisie) rate("à remplir"); return bons.some(b => b instanceof RegExp ? b.test(nu(saisie)) : nu(b) === nu(saisie)); }, ligne: (c, n) => texteDe(cas(M.x.affaire || "poudrin").fichiers[c] || { t: "" }).split("\n")[n - 1],
        piece: c => { const f = cas(M.x.affaire || "poudrin").fichiers[c]; return f && texteDe(f); }, essai: (ordre, plus) => { const { X } = (M.x.flocon ? surFlocon : ouvrir)(M.F, M.x, plus); let code = 0, s = ""; for (const o of T.decouper(ordre)) { const r = T.taper(X, o.texte); s += r.sortie; code = r.code; } return { code, sortie: s, photo: X.W.photo || [], liste: c => { const n = existe(X, c); return n && n.genre === "d" ? enfants(n) : []; }, lire: c => { const n = existe(X, c[0] === "/" ? c : ICI + c); return n && n.dedans; } }; } }; return e;
    }

    /* ---------- jouer un exercice ---------- */
    let dernier = null; const carnet = F => Object.keys(F).find(n => /^(carnet|plan|fiche|registre|reponses)\b.*\.txt$/.test(n));
    function faire({ F, x, buts }) {
      const M = { F, x, L: [], r: lireFiche(F[x.fiche || carnet(F)]) }; let lignes;
      if (x.fiche) { const t = x.montrer ? (0, eval)("(" + x.montrer + ")")(M.r, cas(x.affaire || "poudrin").V, F) : Object.entries(M.r).map(([k, v]) => k + " : " + [].concat(v).join(", ")).join("\n"); lignes = Array.isArray(t) ? t : [{ genre: "dit", texte: String(t) }]; }
      else { M.X = (x.flocon ? surFlocon : ouvrir)(F, x).X; for (const e of T.decouper(F.terminal || "")) M.L.push({ ligne: e.ligne, ...T.taper(M.X, e.texte) }); lignes = M.L.flatMap(ecrire); if (F.terminal === undefined) lignes = []; if (x.montrer) lignes.push(...[].concat((0, eval)("(" + x.montrer + ")")(M.r, cas(x.affaire || "poudrin").V, F, (c, n) => texteDe(cas(x.affaire || "poudrin").fichiers[c] || { t: "" }).split("\n")[n - 1])).map(t => typeof t === "string" ? { genre: "dit", texte: t } : t)); }
      const E = outils(M), points = []; for (const [dit, source] of buts || []) { let ok = false, raison = ""; try { ok = !!(0, eval)("(" + source + ")")(E); } catch (e) { raison = e.message || String(e); } points.push([dit + (raison ? " (" + raison + ")" : ""), ok, raison]); } dernier = M; return { lignes, points, ...(x.brut ? { brut: M.L.map(r => ({ texte: r.texte, sortie: r.sortie, code: r.code })) } : {}) };
    }
    const encore = ({ texte }) => { const M = dernier; if (!M || !M.X) return { lignes: [] }; const n = M.L.length; for (const e of T.decouper(texte)) M.L.push(T.taper(M.X, e.texte)); return { lignes: M.L.slice(n).flatMap(ecrire) }; };
    return { faire, encore, cas, ouvrir };
  }

  const source = (TERMINAL, TROUSSE, POUDRIN, PARAPLUIE) => "var OUTIL = (() => { const T = (" + TERMINAL + ")(); return (" + OUVRIER + ")(T, (" + TROUSSE + ")(T), { poudrin: " + POUDRIN + ", parapluie: " + PARAPLUIE + " }); })();";
  if (!PAGE) return { source, LIMITE };

  /* ---------- la page ---------- */
  const demande = (F, a, buts, largeur) => ({ quoi: "faire", F, x: { lecon: (window.DAY || {}).num, ...a.enquete, montrer: a.enquete.montrer && String(a.enquete.montrer), largeur }, buts: (buts || []).map(([t, f]) => [t, String(f)]) });
  let hote = null; const H = () => hote || (hote = Atelier.terminal({ ici: ICI, fichiers: ["terminal", "enquete-outils", "cours-enquete/poudrin", "cours-enquete/parapluie"], noms: { terminal: "TERMINAL", "enquete-outils": "TROUSSE", "cours-enquete/poudrin": "POUDRIN", "cours-enquete/parapluie": "PARAPLUIE" }, source, limite: LIMITE, demande, titre: "Le terminal", classe: "au-terminal en-terminal", attente: "La machine d'enquête s'ouvre…", rien: "(rien à montrer : écris une commande ci-dessous)", boucle: "Une boucle sans fin, dans ton script ou dans tes commandes.", invites: [["*", "$", "essaie une commande, puis Entrée"]] }));
  return { cadre: (b, a) => H().cadre(b, a.enquete.fiche ? { ...a, muet: true } : a), essayer: (...a) => H().essayer(...a), eprouver: (...a) => H().eprouver(...a), source, demande };
})();
if (typeof module === "object" && module.exports) module.exports = Enquete;
