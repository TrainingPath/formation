/* Le YAML de Kubernetes, lu comme le lit kubectl (go-yaml 2) : mêmes valeurs, mêmes messages, mêmes numéros de ligne. Et réécrit comme il l'écrit.
     KYAML().lire(texte) → la valeur        KYAML().documents(texte) → les morceaux séparés par « --- »        KYAML().ecrire(valeur) → le texte
   Chaque objet garde la ligne de ses clés : KYAML().ligne(objet, cle). Une erreur porte « vraie », la vraie ligne (celle du message est parfois celle d'avant). */
var KYAML = function () {
  "use strict";
  const blanc = c => c === " " || c === "\t", saut = c => c === "\n" || c === "\r", fin = c => c === undefined || saut(c), vide = c => blanc(c) || fin(c), LIGNES = new WeakMap();
  const casse = (probleme, m, contexte, lecture) => { const n = m.ligne ? m.ligne + (lecture ? 1 : 0) : contexte ? contexte.ligne : 0, e = new Error("yaml: " + (n ? "line " + n + ": " : "") + probleme); e.name = "YAML"; e.vraie = m.ligne + 1; e.probleme = probleme; e.debut = contexte && contexte.ligne + 1; return e; };

  /* ---------- les morceaux (scannerc.go) ---------- */
  function decouper(T) {
    let p = 0, ligne = 0, col = 0, indent = -1, niveau = 0, permis = true, lus = 0; const file = [], indents = [], cles = [{}];
    const ici = () => ({ i: p, ligne, col }), avance = () => { p++; col++; }, passerLigne = () => { p += T[p] === "\r" && T[p + 1] === "\n" ? 2 : 1; ligne++; col = 0; }, rate = (texte, contexte) => { throw casse(texte, ici(), contexte, true); };
    const oter = () => { const k = cles.at(-1); if (k.possible && k.requis) rate("could not find expected ':'", k.m); k.possible = false; };
    const valide = k => { if (!k.possible) return false; if (k.m.ligne < ligne || k.m.i + 1024 < p) { if (k.requis) rate("could not find expected ':'", k.m); k.possible = false; } return k.possible; };
    const garder = () => { if (!permis) return; const k = { possible: true, requis: !niveau && indent === col, n: lus + file.length, m: ici() }; oter(); cles[cles.length - 1] = k; };
    const monter = (c, n, type, m) => { if (niveau || indent >= c) return; indents.push(indent); indent = c; n < 0 ? file.push({ type, m }) : file.splice(n - lus, 0, { type, m }); };
    const descendre = c => { while (!niveau && indent > c) { file.push({ type: "fin", m: ici() }); indent = indents.pop(); } };

    const bloc = (litteral, m) => {                                                                             // | et >
      avance(); let garde = 0, plus = 0; const signe = () => { if (T[p] === "+" || T[p] === "-") { garde = T[p] === "+" ? 1 : -1; avance(); } }, chiffre = () => { if (/[0-9]/.test(T[p] || "")) { if (T[p] === "0") rate("found an indentation indicator equal to 0", m); plus = +T[p]; avance(); } };
      signe(); chiffre(); if (plus) signe(); while (blanc(T[p])) avance(); if (T[p] === "#") while (!fin(T[p])) avance(); if (!fin(T[p])) rate("did not find expected comment or line break", m); if (saut(T[p])) passerLigne();
      let marge = plus ? (indent >= 0 ? indent + plus : plus) : 0, s = "", saute = "", vides = "", avant = false;
      const creux = () => { let max = 0; for (;;) { while ((!marge || col < marge) && T[p] === " ") avance(); max = Math.max(max, col); if ((!marge || col < marge) && T[p] === "\t") rate("found a tab character where an indentation space is expected", m); if (!saut(T[p])) break; vides += "\n"; passerLigne(); } if (!marge) marge = Math.max(max, indent + 1, 1); };
      creux(); while (col === marge && T[p] !== undefined) { const retrait = blanc(T[p]); if (!litteral && !avant && !retrait && saute) s += vides ? "" : " "; else s += saute; saute = ""; s += vides; vides = ""; avant = retrait; while (!fin(T[p])) { s += T[p]; avance(); } if (saut(T[p])) { saute = "\n"; passerLigne(); } creux(); }
      if (garde !== -1) s += saute; if (garde === 1) s += vides; return { type: "texte", v: s, style: litteral ? "|" : ">", m };
    };
    const cite = (simple, m) => {                                                                               // '…' et "…"
      avance(); let s = "";
      for (;;) {
        if (col === 0 && /^(---|\.\.\.)(?=\s|$)/.test(T.slice(p, p + 4))) rate("found unexpected document indicator", m); if (T[p] === undefined) { rate("found unexpected end of stream", m); }
        let coupe = false;
        while (!vide(T[p])) {
          if (simple && T[p] === "'" && T[p + 1] === "'") { s += "'"; avance(); avance(); } else if (T[p] === (simple ? "'" : '"')) break;
          else if (!simple && T[p] === "\\" && saut(T[p + 1])) { avance(); passerLigne(); coupe = true; break; }
          else if (!simple && T[p] === "\\") { const c = T[p + 1], n = { x: 2, u: 4, U: 8 }[c], l = { 0: "\0", a: "\x07", b: "\b", t: "\t", "\t": "\t", n: "\n", v: "\v", f: "\f", r: "\r", e: "\x1B", " ": " ", '"': '"', "'": "'", "\\": "\\", N: "\x85", _: "\xA0", L: "\u2028", P: "\u2029" }[c]; if (!n && l === undefined) rate("found unknown escape character", m); avance(); avance(); if (n) { const h = T.slice(p, p + n); if (!new RegExp("^[0-9a-fA-F]{" + n + "}$").test(h)) rate("did not find expected hexdecimal number", m); s += String.fromCodePoint(parseInt(h, 16)); for (let i = 0; i < n; i++) avance(); } else s += l; }
          else { s += T[p]; avance(); }
        }
        if (T[p] === (simple ? "'" : '"')) break; let blancs = "", premier = "", autres = "";
        while (blanc(T[p]) || saut(T[p])) if (blanc(T[p])) { if (!coupe) blancs += T[p]; avance(); } else { if (!coupe) { blancs = ""; premier = "\n"; coupe = true; } else autres += "\n"; passerLigne(); }
        s += coupe ? (premier ? autres || " " : autres) : blancs;
      }
      avance(); return { type: "texte", v: s, style: simple ? "'" : '"', m };
    };
    const nu = m => {                                                                                           // un texte sans guillemets
      let s = "", blancs = "", premier = "", autres = "", coupe = false; const marge = indent + 1;
      for (;;) {
        if (T[p] === "#" || (col === 0 && /^(---|\.\.\.)(?=\s|$)/.test(T.slice(p, p + 4)))) break;
        while (!vide(T[p])) { if ((T[p] === ":" && vide(T[p + 1])) || (niveau && ",?[]{}".includes(T[p]))) break; if (coupe) { s += autres || " "; autres = ""; premier = ""; coupe = false; } else { s += blancs; } blancs = ""; s += T[p]; avance(); }
        if (!blanc(T[p]) && !saut(T[p])) break;
        while (blanc(T[p]) || saut(T[p])) if (blanc(T[p])) { if (coupe && col < marge && T[p] === "\t") rate("found a tab character that violates indentation", m); if (!coupe) blancs += T[p]; avance(); } else { if (!coupe) { blancs = ""; premier = "\n"; coupe = true; } else autres += "\n"; passerLigne(); }
        if (!niveau && col < marge) break;
      }
      if (coupe) permis = true; return { type: "texte", v: s, style: "", m };
    };
    const nom = () => { avance(); let s = ""; while (/[\w-]/.test(T[p] || "")) { s += T[p]; avance(); } if (!s || !(vide(T[p]) || "?:,]}%@`".includes(T[p]))) rate("did not find expected alphabetic or numeric character"); return s; };

    function suivre() {
      for (;;) { while (T[p] === " " || ((niveau || !permis) && T[p] === "\t")) avance(); if (T[p] === "#") while (!fin(T[p])) avance(); if (!saut(T[p])) break; passerLigne(); if (!niveau) permis = true; }
      descendre(col); const c = T[p], apres = vide(T[p + 1]), m = ici(), un = type => { avance(); file.push({ type, m }); };
      if (c === undefined || (col === 0 && /^\.\.\.(\s|$)/.test(T.slice(p, p + 4)))) { if (col) { col = 0; ligne++; } descendre(-1); oter(); permis = false; file.push({ type: c === undefined ? "bout" : "...", m: ici() }); }
      else if (c === "%" && col === 0) rate("found unknown directive name", m);
      else if (c === "[" || c === "{") { garder(); cles.push({}); niveau++; permis = true; un(c); }
      else if (c === "]" || c === "}") { oter(); if (niveau) { niveau--; cles.pop(); } permis = false; un(c); }
      else if (c === ",") { oter(); permis = true; un(c); }
      else if (c === "-" && apres) { if (!niveau) { if (!permis) rate("block sequence entries are not allowed in this context"); monter(col, -1, "liste", m); } oter(); permis = true; un("-"); }
      else if (c === "?" && (niveau || apres)) { if (!niveau) { if (!permis) rate("mapping keys are not allowed in this context"); monter(col, -1, "objet", m); } oter(); permis = !niveau; un("cle"); }
      else if (c === ":" && (niveau || apres)) { const k = cles.at(-1); if (valide(k)) { file.splice(k.n - lus, 0, { type: "cle", m: k.m }); monter(k.m.col, k.n, "objet", k.m); k.possible = false; permis = false; } else { if (!niveau) { if (!permis) rate("mapping values are not allowed in this context"); monter(col, -1, "objet", m); } permis = !niveau; } un("valeur"); }
      else if (c === "*" || c === "&") { garder(); permis = false; file.push({ type: c, v: nom(), m }); }
      else if (c === "!") { garder(); permis = false; let s = ""; while (!vide(T[p])) { s += T[p]; avance(); } file.push({ type: "!", v: s, m }); }
      else if ((c === "|" || c === ">") && !niveau) { oter(); permis = true; file.push(bloc(c === "|", m)); }
      else if (c === "'" || c === '"') { garder(); permis = false; file.push(cite(c === "'", m)); }
      else if (!(blanc(c) || "-?:,[]{}#&*!|>'\"%@`".includes(c)) || (c === "-" && !blanc(T[p + 1])) || (!niveau && "?:".includes(c) && !apres)) { garder(); permis = false; file.push(nu(m)); }
      else rate("found character that cannot start any token", m);
    }
    return { voir() { while (!file.length || (k => k && valide(k))(cles.find(k => k.possible && k.n === lus))) suivre(); return file[0]; }, passer() { lus++; return file.shift(); } };
  }

  /* ---------- nombre, vrai ou faux, rien, ou texte (resolve.go) ---------- */
  const MOTS = new Map([[true, "y Y yes Yes YES true True TRUE on On ON"], [false, "n N no No NO false False FALSE off Off OFF"], [null, "~ null Null NULL"]].flatMap(([v, l]) => l.split(" ").map(m => [m, v])).concat([["", null]]));
  function valeur(s) {
    if (MOTS.has(s)) return MOTS.get(s); if (!/^[-+.0-9]/.test(s) || /^\d{4}-\d\d?-\d\d?($|[Tt ])/.test(s)) return s; const t = s.replace(/_/g, ""), signe = t[0] === "-" ? -1 : 1, n = t.replace(/^[-+]/, "");
    if (/^(0|[1-9]\d*)$/.test(n)) return signe * Number(n); if (/^0[xX][0-9a-fA-F]+$|^0[bB][01]+$|^0[oO][0-7]+$/.test(n)) return signe * Number(n); if (/^0[0-7]+$/.test(n)) return signe * parseInt(n, 8); if (/^(\.\d+|\d+(\.\d*)?)([eE][-+]?\d+)?$/.test(n)) return Number(t); return s;
  }

  /* ---------- l'assemblage (parserc.go) ---------- */
  function lire(T) {
    const { voir, passer } = decouper(T.replace(/^\uFEFF/, "")), ancres = {}, ouvertes = new Set(), go = v => v === null ? "interface {}(nil)" : typeof v === "string" ? JSON.stringify(v) : typeof v === "object" ? (Array.isArray(v) ? "[]interface {}{" + v.map(go).join(", ") : "map[interface {}]interface {}{" + Object.keys(v).map(k => JSON.stringify(k) + ":" + go(v[k])).join(", ")) + "}" : String(v), rate = (texte, j, m) => { throw casse(texte, j.m, m, false); }, est = (...t) => t.includes(voir().type);
    const poser = (o, k, v, m) => { if (k === "<<" && v && typeof v === "object") { for (const x of [].concat(v)) for (const c in x) if (!(c in o)) o[c] = x[c]; return; } (o === null || typeof o !== "object") || LIGNES.get(o)[Array.isArray(o) ? o.length - 1 : k] === undefined && (LIGNES.get(o)[k] = m.ligne + 1); o[k] = v; };
    const neuf = (o, m) => { LIGNES.set(o, { "": m.ligne + 1 }); return o; }, cleDe = v => v === null ? "null" : typeof v === "object" ? (refus = refus || casse("invalid map key: " + go(v), { ligne: LIGNES.get(v)[""] - 1 }, null, false), "?") : String(v); let refus = null;
    function noeud(bloc, colle) {
      let j = voir(), ancre, etiquette; if (j.type === "*") { passer(); if (ouvertes.has(j.v)) throw casse("anchor '" + j.v + "' value contains itself", { ligne: 0 }, null, false); if (!(j.v in ancres)) throw casse("unknown anchor '" + j.v + "' referenced", { ligne: 0 }, null, false); return ancres[j.v]; }
      while (est("&", "!")) { const x = passer(); if (x.type === "&") ancre = x.v; else etiquette = x.v; } j = voir(); if (ancre) { ouvertes.add(ancre); try { return ancres[ancre] = contenu(j, bloc, colle, etiquette, true); } finally { ouvertes.delete(ancre); } } return contenu(j, bloc, colle, etiquette, false);
    }
    function contenu(j, bloc, colle, etiquette, ancre) {
      if (colle && j.type === "-") { const L = neuf([], j.m); while (est("-")) { const m = passer().m; LIGNES.get(L)[L.length] = m.ligne + 1; L.push(est("-", "cle", "valeur", "fin") ? null : noeud(true, false)); } return L; }
      if (j.type === "texte") { passer(); return (j.style || etiquette === "!!str" || etiquette === "!" ? j.v : valeur(j.v)); }
      if (j.type === "[") { const L = neuf([], j.m); passer(); for (let un = true; !est("]"); un = false) { if (!un) { if (!est(",")) rate("did not find expected ',' or ']'", voir(), j.m); passer(); if (est("]")) break; } LIGNES.get(L)[L.length] = voir().m.ligne + 1; if (est("cle")) { const o = neuf({}, passer().m), k = est("valeur", ",", "]") ? null : noeud(false, false); let v = null; if (est("valeur")) { passer(); v = est(",", "]") ? null : noeud(false, false); } o[cleDe(k)] = v; L.push(o); } else L.push(noeud(false, false)); } passer(); return L; }
      if (j.type === "{") { const o = neuf({}, j.m); passer(); for (let un = true; !est("}"); un = false) { if (!un) { if (!est(",")) rate("did not find expected ',' or '}'", voir(), j.m); passer(); if (est("}")) break; } let k = null, v = null; const m = voir().m; if (est("cle")) { passer(); if (!est("valeur", ",", "}")) k = noeud(false, false); if (est("valeur")) { passer(); if (!est(",", "}")) v = noeud(false, false); } } else k = noeud(false, false); poser(o, cleDe(k), v, m); } passer(); return o; }
      if (bloc && j.type === "liste") { const L = neuf([], j.m); passer(); while (est("-")) { const m = passer().m; LIGNES.get(L)[L.length] = m.ligne + 1; L.push(est("-", "fin") ? null : noeud(true, false)); } if (!est("fin")) rate("did not find expected '-' indicator", voir(), j.m); passer(); return L; }
      if (bloc && j.type === "objet") { const o = neuf({}, j.m); passer(); while (est("cle")) { const m = passer().m, k = est("cle", "valeur", "fin") ? null : noeud(true, true); let v = null; if (est("valeur")) { passer(); if (!est("cle", "valeur", "fin")) v = noeud(true, true); } poser(o, cleDe(k), v, m); } if (!est("fin")) rate("did not find expected key", voir(), j.m); passer(); return o; }
      if (ancre || etiquette) return null; rate("did not find expected node content", j, j.m);
    }
    if (est("bout")) return null; const v = noeud(true, false); voir(); if (refus) { refus.message = "yaml: " + refus.probleme; throw refus; } return v;
  }
  /* kubectl coupe d'abord le fichier aux lignes « --- ». Rend [{ texte, debut }], debut : le nombre de lignes d'avant. */
  function documents(T) { const D = []; let L = [], debut = 0; T.split("\n").forEach((l, i, tout) => { if (l.startsWith("---")) { if (L.some(x => x !== "")) D.push({ texte: L.join("\n") + "\n", debut }); L = []; debut = i + 1; } else { if (!L.length) debut = i; L.push(l + (i < tout.length - 1 ? "" : "")); } }); if (L.some(x => x.trim())) D.push({ texte: L.join("\n"), debut }); return D; }

  /* ---------- écrire (encode.go, emitterc.go) ---------- */
  const lettre = c => /\p{L}/u.test(c), chiffre = c => c >= "0" && c <= "9";
  function avant(a, b) {
    const A = [...a], B = [...b]; for (let i = 0; i < A.length && i < B.length; i++) { if (A[i] === B[i]) continue; const x = lettre(A[i]), y = lettre(B[i]); if (x && y) return A[i] < B[i] ? -1 : 1; if (x || y) return y ? -1 : 1; let n = 0, m = 0, ia = i, ib = i; if (A[i] === "0" || B[i] === "0") for (let j = i - 1; j >= 0 && chiffre(A[j]); j--) if (A[j] !== "0") { n = m = 1; break; } for (; ia < A.length && chiffre(A[ia]); ia++) n = n * 10 + +A[ia]; for (; ib < B.length && chiffre(B[ib]); ib++) m = m * 10 + +B[ib]; if (n !== m) return n < m ? -1 : 1; if (ia !== ib) return ia < ib ? -1 : 1; return A[i] < B[i] ? -1 : 1; } return A.length - B.length;
  }
  const instant = /^\d{4}-(0?[1-9]|1[0-2])-(0?[1-9]|[12]\d|3[01])(?:[Tt](?:[01]?\d|2[0-3]):\d\d?:\d\d?(?:\.\d+)?(?:Z|[-+]\d\d:\d\d)| (?:[01]?\d|2[0-3]):\d\d?:\d\d?(?:\.\d+)?)?$/, texteYaml = (s, marge, col) => {
    if (s.includes("\n") && !/[ \t]\n|[ \t]$|\t|[^\n\x20-\x7e\xa0-\ud7ff\ue000-\ufffd\t]/u.test(s.replace(/[\u{10000}-\u{10ffff}]/gu, ""))) return "|" + (/^[ \n]/.test(s) ? "2" : "") + (/\n\n$/.test(s) ? "+" : s.endsWith("\n") ? "" : "-") + "\n" + s.replace(/\n$/, "").split("\n").map(l => l && marge + l).join("\n");
    /* Passé 80 colonnes, il va à la ligne au prochain espace. */
    const plier = (t, bord) => { if (col === undefined) return t; let r = "", c = col; for (let i = 0; i < t.length; i++) if (t[i] === " " && c > 80 && t[i - 1] !== " " && t[i + 1] !== " " && i >= bord && i < t.length - bord) { r += "\n" + marge; c = marge.length; } else { r += t[i]; c++; } return r; };
    if (/[\n\t\x00-\x1f\x7f]/.test(s)) { let r = '"', c = (col || 0) + 1, blancs = false; for (let i = 0; i < s.length; i++) { const x = s[i]; if (x === " " && col !== undefined && !blancs && c > 80 && i && i < s.length - 1) { r += "\n" + marge + (s[i + 1] === " " ? "\\" : ""); c = marge.length + (s[i + 1] === " " ? 1 : 0); } else { const t = { "\n": "\\n", "\t": "\\t", '"': '\\"', "\\": "\\\\", "\r": "\\r", "\0": "\\0", "\x07": "\\a", "\b": "\\b", "\v": "\\v", "\f": "\\f", "\x1b": "\\e" }[x] || (x < " " || x === "\x7f" ? "\\x" + x.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0") : x); r += t; c += t.length; } blancs = x === " "; } return r + '"'; }
    if (typeof valeur(s) !== "string" || instant.test(s) || /^[-+]?\d[\d_]*(?::[0-5]?\d)+(?:\.[\d_]*)?$/.test(s)) return '"' + s + '"'; // un nombre, un oui ou une date, mais entre guillemets
    return s === "" || /^[ ,[\]{}#&*!|>'"%@`]|^[-?:](?=\s|$)|^(---|\.\.\.)|: |:$| #|[ \t]$/.test(s) ? plier("'" + s.replace(/'/g, "''") + "'", 2) : plier(s, 0);
  };
  function ecrire(v, marge = "") {
    const plein = x => x && typeof x === "object" && (Array.isArray(x) ? x.length : Object.keys(x).some(k => x[k] !== undefined)), un = (x, m, c) => x === null || x === undefined ? "null" : typeof x === "object" ? (Array.isArray(x) ? "[]" : "{}") : typeof x === "string" ? texteYaml(x, m, c) : String(x);
    if (!plein(v)) return un(v, marge, 0) + "\n";
    if (Array.isArray(v)) return v.map(x => marge + "- " + (plein(x) ? ecrire(x, marge + "  ").slice(marge.length + 2) : un(x, marge + "  ", marge.length + 2) + "\n")).join("");
    return Object.keys(v).filter(k => v[k] !== undefined).sort(avant).map(k => [k, texteYaml(k, "")]).map(([k, t]) => marge + t + ":" + (plein(v[k]) ? "\n" + ecrire(v[k], Array.isArray(v[k]) ? marge : marge + "  ") : " " + un(v[k], marge + "  ", marge.length + t.length + 2) + "\n")).join("");
  }
  return { lire, documents, ecrire, valeur, avant, ligne: (o, k) => (LIGNES.get(o) || {})[k === undefined ? "" : k] };
};
if (typeof module === "object" && module.exports) module.exports = KYAML;
