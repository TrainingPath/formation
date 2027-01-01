/* Un schéma de classes, ou un simple chemin d'une boîte à l'autre, dessiné dans la page depuis quelques lignes de texte. <pre class="sc-texte" data-dit="la légende"> :
     Caisse : - tarif: Tarif ; + total(age: int): double        une boîte, ses attributs, ses méthodes ; les boîtes d'une même rangée se séparent par « | »
     Tarif (i) : + prix(age: int): double                       (i) interface, (a) abstraite, (e) enum, (r) record ; (+) classe nouvelle, (!) classe à modifier
     TarifPlein | TarifNuit (+)
     Caisse --> Tarif : demande                                 --> connaît, ..> utilise, ..|> réalise, --|> hérite, o--> regroupe, *--> possède ; et -> mène à, pour un chemin
   Un trait relie deux boîtes voisines, ou deux rangées qui se suivent. */
var Schema = (function () {
  "use strict";
  const L = 7.9, PAS = 18, GENRES = { i: "«interface»", a: "«abstraite»", e: "«enum»", r: "«record»" }, DIT = { "-->": "connaît", "..>": "utilise", "..|>": "réalise", "--|>": "hérite de", "o-->": "regroupe", "*-->": "possède", "->": "mène à" };
  function lire(texte) {
    const rangs = [], liens = [], B = new Map();
    texte.trim().split("\n").map(l => l.trim()).filter(Boolean).forEach(l => {
      const r = l.match(/^(.+?) (-->|->|\.\.>|\.\.\|>|--\|>|o-->|\*-->) (.+?)(?: : (.+))?$/); if (r) { liens.push({ de: r[1], trait: r[2], vers: r[3], dit: r[4] || "" }); return; }
      rangs.push(l.split(" | ").map(t => { const m = t.trim().match(/^(.+?)(?: \(([iaer+!]+)\))?(?: : (.*))?$/), f = m[2] || "", b = { nom: m[1], genre: GENRES[(f.match(/[iaer]/) || [])[0]] || "", sorte: (f.match(/[iaer]/) || [""])[0], neuf: f.includes("+"), touche: f.includes("!"), membres: m[3] ? m[3].split(" ; ") : [] }; b.attributs = b.membres.filter(x => !x.includes("(")); b.methodes = b.membres.filter(x => x.includes("(")); B.set(b.nom, b); return b; }));
    });
    liens.forEach(l => { [l.de, l.vers].forEach(n => { if (!B.has(n)) throw new Error("schéma : « " + n + " » n'a pas de boîte"); }); l.a = B.get(l.de); l.b = B.get(l.vers); }); return { rangs, liens, boites: [...B.values()] };
  }
  const phrase = ({ boites, liens }) => boites.filter(b => b.genre || b.membres.length || b.neuf || b.touche).map(b => b.nom + (b.genre ? ", " + b.genre.slice(1, -1) : "") + (b.neuf ? ", nouvelle" : "") + (b.touche ? ", à modifier" : "") + (b.membres.length ? " : " + b.membres.map(m => m.replace(/^[-+#] /, "")).join(", ") : "")).concat(liens.map(l => l.de + " " + DIT[l.trait] + " " + l.vers + (l.dit ? " (" + l.dit + ")" : ""))).join(". ") + ".";
  const net = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), n = x => Math.round(x * 10) / 10;

  function dessiner(texte) {
    const S = lire(texte), { rangs, liens } = S, etiquette = b => b.neuf ? "nouvelle" : b.touche ? "à modifier" : "";
    rangs.forEach((r, i) => r.forEach((b, k) => { b.r = i; b.k = k; b.w = Math.max(76, Math.ceil(Math.max(b.nom.length * 8.6, (b.genre + etiquette(b)).length * 7 + (b.genre && etiquette(b) ? 12 : 0), ...b.membres.map(m => m.length * L)) + 22)); b.tete = 28 + (b.genre || etiquette(b) ? 15 : 0); b.h = b.tete + [b.attributs, b.methodes].reduce((h, x) => h + (x.length ? x.length * PAS + 9 : 0), 0); }));
    /* les rangées : assez d'air entre deux voisines reliées, puis tout se centre */
    const entre = (a, b) => { const l = liens.filter(l => (l.a === a && l.b === b) || (l.a === b && l.b === a)); return l.length ? Math.max(48, ...l.map(l => l.dit.length * 7 + 30)) : 20; }, large = r => r.reduce((w, b, i) => w + b.w + (i ? entre(r[i - 1], b) : 0), 0), W = Math.max(...rangs.map(large)) + 4; let y = 2;
    const trous = rangs.map((r, i) => new Set(liens.filter(l => Math.min(l.a.r, l.b.r) === i && l.a.r !== l.b.r).map(l => l.vers + l.trait)).size);
    rangs.forEach((r, i) => { let x = (W - large(r)) / 2; const h = Math.max(...r.map(b => b.h)); r.forEach((b, k) => { if (k) x += entre(r[k - 1], b); b.x = x; b.y = y + (rangs.length > 1 && i ? 0 : h - b.h); x += b.w; }); r.bas = y + h; y += h + (i < rangs.length - 1 ? 40 + 13 * trous[i] : 2); });
    /* les ports : là où un trait touche une boîte ; les traits de même pointe, vers la même boîte, arrivent au même endroit */
    const ports = new Map(), port = (b, cote, cle, autre) => { const k = b.nom + cote; if (!ports.has(k)) ports.set(k, []); const P = ports.get(k); let p = P.find(q => q.cle === cle); if (!p) P.push(p = { cle, b, vus: [] }); p.vus.push(autre); return p; };
    liens.forEach(l => { if (l.a.r === l.b.r) { if (Math.abs(l.a.k - l.b.k) !== 1) throw new Error("schéma : " + l.de + " et " + l.vers + " ne sont pas voisines"); return; } if (Math.abs(l.a.r - l.b.r) !== 1) throw new Error("schéma : " + l.de + " et " + l.vers + " sont trop loin"); const haut = l.a.r > l.b.r; l.pa = port(l.a, haut ? "h" : "b", l.vers + l.trait + l.dit, l.b); l.pb = port(l.b, haut ? "b" : "h", "→" + l.trait, l.a); });
    ports.forEach(P => { const m = p => p.vus.reduce((s, b) => s + b.x + b.w / 2, 0) / p.vus.length; P.sort((p, q) => m(p) - m(q)).forEach((p, i) => { p.x = p.b.x + p.b.w * (i + 1) / (P.length + 1); }); });
    /* un trait presque droit devient droit ; deux verticales qui se confondraient s'écartent */
    const debout = liens.filter(l => l.pa), dans = (b, x) => x > b.x + 10 && x < b.x + b.w - 10;
    debout.forEach(l => { if (l.pb.vus.length === 1 && Math.abs(l.pa.x - l.pb.x) < 16 && dans(l.b, l.pa.x)) l.pb.x = l.pa.x; });
    debout.forEach(l => { if (debout.some(q => q.pb !== l.pb && Math.min(q.a.r, q.b.r) === Math.min(l.a.r, l.b.r) && Math.abs(q.pa.x - l.pb.x) < 10)) l.pb.x += dans(l.b, l.pb.x + 14) ? 14 : -14; });
    let LARGE = W; const T = [], voies = new Map(), faits = new Map();
    const pointe = (quoi, x, y, dx, dy, base) => { const px = -dy, py = dx, at = (d, c) => n(x - dx * d + px * c) + " " + n(y - dy * d + py * c); return quoi === "|>" ? '<path class="sc-creux" d="M' + at(0, 0) + "L" + at(12, 7) + "L" + at(12, -7) + 'Z"/>' : quoi === "<>" ? '<path class="' + base + '" d="M' + at(0, 0) + "L" + at(8, 5.5) + "L" + at(16, 0) + "L" + at(8, -5.5) + 'Z"/>' : '<path d="M' + at(10, 5.5) + "L" + at(0, 0) + "L" + at(10, -5.5) + '"/>'; };
    liens.forEach(l => {
      const creux = l.trait.includes("|>"), perle = /^[o*]/.test(l.trait), cls = l.trait.includes("..") ? ' class="sc-pointille"' : ""; let d, fin, debut, tx, ty, ancre = "start";
      if (l.a.r === l.b.r) { const s = l.a.k < l.b.k ? 1 : -1, xa = s > 0 ? l.a.x + l.a.w : l.a.x, xb = s > 0 ? l.b.x : l.b.x + l.b.w, bas = Math.min(l.a.y + l.a.h, l.b.y + l.b.h), haut = Math.max(l.a.y, l.b.y), freres = liens.filter(q => q.a.r === q.b.r && [q.a, q.b].includes(l.a) && [q.a, q.b].includes(l.b)), yy = haut + (bas - haut) * (freres.indexOf(l) + 1) / (freres.length + 1);
        d = "M" + n(xa + (perle ? 16 * s : 0)) + " " + n(yy) + "H" + n(xb - (creux ? 12 * s : 0)); fin = [xb, yy, s, 0]; debut = [xa, yy, -s, 0]; tx = (xa + xb) / 2 + (perle ? 8 * s : 0) - 4 * s; ty = yy - 6; ancre = "middle"; }
      else { const s = l.a.r < l.b.r ? 1 : -1, ya = s > 0 ? l.a.y + l.a.h : l.a.y, yb = s > 0 ? l.b.y : l.b.y + l.b.h, xa = l.pa.x, xb = l.pb.x, g = Math.min(l.a.r, l.b.r), cle = g + l.vers + l.trait, H = rangs[g].bas, B2 = Math.min(...rangs[g + 1].map(b => b.y));
        if (!voies.has(cle)) voies.set(cle, [...voies.keys()].filter(k => k.startsWith(g + "")).length); const total = trous[g], ym = H + (B2 - H) * (voies.get(cle) + 1) / (total + 1), droit = Math.abs(xa - xb) < 3;
        const f = faits.get(cle); d = "M" + n(xa) + " " + n(ya + (perle ? 16 * s : 0)) + (droit && !f ? "" : "V" + n(ym));                 // un tronc commun ne se dessine qu'une fois : des tirets superposés feraient un trait plein
        if (!f) { faits.set(cle, [xa, xb]); d += (droit ? "" : "H" + n(xb)) + "V" + n(yb - (creux ? 12 * s : 0)); } else { const a = Math.min(...f), z = Math.max(...f); if (xa < a) d += "H" + n(a); else if (xa > z) d += "H" + n(z); f.push(xa); } fin = [xb, yb, 0, s]; debut = [xa, ya, 0, -s]; tx = xa + 7; ty = s > 0 ? ya + 16 : ya - 8; if (droit) ty = (ya + yb) / 2 + 4; if (l.dit) LARGE = Math.max(LARGE, tx + l.dit.length * 7 + 4); }
      T.push("<g" + cls + '><path d="' + d + '"/></g>' + pointe(creux ? "|>" : ">", ...fin) + (perle ? pointe("<>", ...debut, l.trait[0] === "*" ? "sc-plein" : "sc-creux") : "") + (l.dit ? '<text class="sc-dit" text-anchor="' + ancre + '" x="' + n(tx) + '" y="' + n(ty) + '">' + net(l.dit) + "</text>" : ""));
    });
    const boites = S.boites.map(b => { const c = b.x + b.w / 2, haut = [b.genre, etiquette(b)].filter(Boolean).join(" · "), t = (x, y, s, cl, a) => '<text class="' + cl + '" x="' + n(x) + '" y="' + n(y) + '"' + (a ? ' text-anchor="' + a + '"' : "") + ">" + net(s) + "</text>"; let y = b.y + b.tete, h = '<rect x="' + n(b.x) + '" y="' + n(b.y) + '" width="' + b.w + '" height="' + b.h + '" rx="6"/>' + (haut ? t(c, b.y + 16, haut, "sc-genre", "middle") : "") + t(c, b.y + b.tete - 9, b.nom, "sc-nom", "middle");
      [b.attributs, b.methodes].forEach(x => { if (!x.length) return; h += '<path class="sc-filet" d="M' + n(b.x) + " " + n(y) + "h" + b.w + '"/>'; x.forEach((m, i) => { h += t(b.x + 11, y + 17 + i * PAS, m, ""); }); y += x.length * PAS + 9; }); return '<g class="sc-boite' + (b.sorte ? " sc-" + b.sorte : "") + (b.neuf ? " sc-neuf" : b.touche ? " sc-touche" : "") + '">' + h + "</g>"; });
    return '<svg role="img" aria-label="' + net((liens.length && liens.every(l => l.trait === "->") ? "Schéma. " : "Schéma de classes. ") + phrase(S)) + '" width="' + Math.ceil(LARGE) + '" height="' + Math.ceil(y) + '" style="min-width:' + Math.ceil(LARGE * .8) + 'px" viewBox="0 0 ' + Math.ceil(LARGE) + " " + Math.ceil(y) + '">' + '<g class="sc-traits">' + T.join("") + "</g>" + boites.join("") + "</svg>";
  }
  const figure = pre => { const f = document.createElement("figure"); f.className = "sc"; f.innerHTML = '<div class="sc-cadre">' + dessiner(pre.textContent) + "</div>"; if (pre.dataset.dit) { const c = document.createElement("figcaption"); c.innerHTML = pre.dataset.dit; f.append(c); } pre.replaceWith(f); const d = f.firstChild; if (d.scrollWidth > d.clientWidth + 1) { d.tabIndex = 0; d.setAttribute("role", "group"); d.setAttribute("aria-label", "Schéma plus large que l'écran : fais-le glisser"); } };
  if (typeof document !== "undefined") document.addEventListener("DOMContentLoaded", () => document.querySelectorAll(".sc-texte").forEach(figure));
  return { dessiner, lire, figure };
})();
if (typeof module !== "undefined") module.exports = Schema;
