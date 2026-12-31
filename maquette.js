/* Une maquette « fil de fer » : un écran dessiné à gros traits, depuis quelques lignes de texte. Le texte se lit seul, et le dessin suit pendant qu'on l'écrit.
     === Signaler                              un écran, et son nom ; un autre « === » en ouvre un second
     titre Signaler un lampadaire              une ligne, un bloc : le genre, puis son texte
     champ Rue | rue des Ormes | aide : …      ce qui est déjà écrit dedans ; « aide : » et « erreur : » s'ajoutent
     choix Panne | Éteint | Clignote           les réponses possibles
     bouton Retour // action Envoyer → Merci   « // » : côte à côte ; « → » : l'écran où l'on arrive ; ① à ⑨ en fin de ligne : un repère
   Dans la théorie : <pre class="mq-texte" data-dit="la légende">. Dans la pratique : maquette: { depart, buts, faux }, voir _regles-ajout.md. */
var Maquette = (function () {
  "use strict";
  const GENRES = { titre: "Le nom de la page", "sous-titre": "Une partie", texte: "Une phrase utile", champ: "Rue", zone: "Ce que tu as vu", liste: "Village | Choisir", case: "Me prévenir", choix: "Panne | Éteint | Clignote", recherche: "Chercher une démarche", action: "Envoyer", bouton: "Ajouter une photo", lien: "Appeler la commune", menu: "Accueil | Démarches | Contact", image: "La rue, de nuit", plan: "Le quartier", fiche: "Salle des fêtes | 80 personnes", etape: "2 / 4", info: "Bon à savoir", erreur: "Ce qui bloque", reussi: "C'est fait", pied: "Commune de Sart-les-Ormes", "---": "" };
  const nu = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/[’]/g, "'").trim();
  const el = (b, c, t) => { const e = document.createElement(b); if (c) e.className = c; if (t !== undefined) e.textContent = t; return e; };
  const ecart = (a, b) => { const L = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) for (let j = 1, d = L[0]++, t; j <= b.length; j++) { t = L[j]; L[j] = Math.min(L[j] + 1, L[j - 1] + 1, d + (a[i - 1] !== b[j - 1])); d = t; } return L[b.length]; };

  function lire(texte) {
    const ecrans = [], fautes = []; let E = null;
    String(texte).split("\n").forEach((brut, n) => {
      const l = brut.trim(); if (!l) return; const t = l.match(/^===+\s*(.*?)\s*=*$/); if (t) { ecrans.push(E = { nom: t[1] || "Écran " + (ecrans.length + 1), rangs: [] }); return; }
      if (!E) ecrans.push(E = { nom: "", rangs: [] });
      E.rangs.push(l.split(/\s+\/\/\s+/).map(bout => {
        let s = bout.trim(), marque = "", vers = ""; s = s.replace(/\s*([①-⑨])$/, (m, c) => { marque = c; return ""; }).replace(/\s*(?:→|->|=>)\s*(\S.*)$/, (m, v) => { vers = v.trim(); return ""; });
        const [, mot, reste] = s.match(/^(\S+)\s*(.*)$/), g = /^-{3,}$/.test(mot) ? "---" : nu(mot.replace(/:$/, "")), P = reste.split("|").map(x => x.trim()), b = { genre: g, texte: P[0], options: [], aide: "", erreur: "", vers, marque, ligne: n + 1 };
        P.slice(1).forEach(o => { const a = o.match(/^(aide|erreur)\s*:\s*(.*)$/i); if (a) b[nu(a[1])] = a[2]; else b.options.push(o); });
        if (!(g in GENRES)) { const proche = Object.keys(GENRES).sort((x, y) => ecart(g, x) - ecart(g, y))[0]; b.inconnu = true; fautes.push("Ligne " + (n + 1) + " : je ne connais pas « " + mot + " »." + (ecart(g, proche) <= 3 ? " Voulais-tu dire « " + proche + " » ?" : "")); }
        return b;
      }));
    });
    ecrans.forEach(e => e.rangs.flat().forEach(b => { if (b.vers && !ecrans.some(x => nu(x.nom) === nu(b.vers))) fautes.push("Ligne " + b.ligne + " : aucun écran ne s'appelle « " + b.vers + " »."); })); return { ecrans, fautes };
  }

  /* Ce que les buts interrogent. Un genre (« champ »), ou un bout de texte (/rue/i), désigne un bloc. */
  function voir(ecrans) {
    const blocs = ecrans.flatMap(e => e.rangs.flat().filter(b => b.genre !== "---")), tout = b => [b.texte, ...b.options, b.aide, b.erreur].join(" "), est = c => typeof c === "string" ? b => b.genre === c : b => c.test(b.nu) || c.test(tout(b));
    blocs.forEach(b => { b.nu = nu(tout(b)); });                                 // sans majuscules ni accents
    const M = { blocs, questions: blocs.filter(b => /^(champ|zone|liste|choix|case)$/.test(b.genre)).length, ecrans: ecrans.map(e => e.nom), tous: c => blocs.filter(est(c)), un: c => blocs.find(est(c)) || null, combien: c => blocs.filter(est(c)).length, dit: r => blocs.some(est(r)), texte: blocs.map(tout).join("\n"), mots: tout_(blocs, tout),
      avant: (a, b) => { const i = blocs.findIndex(est(a)), j = blocs.findIndex(est(b)); return i >= 0 && j >= 0 && i < j; }, cote: (a, b) => ecrans.some(e => e.rangs.some(r => r.some(est(a)) && r.some(est(b)) && r.length > 1)),
      dans: nom => voir(ecrans.filter(e => typeof nom === "string" ? nu(e.nom) === nu(nom) : nom.test(nu(e.nom)))),
      gestes: (de, vers) => { let ici = [nu(de)], n = 0; const vus = new Set(ici); while (ici.length) { if (ici.includes(nu(vers))) return n; ici = ecrans.filter(e => ici.includes(nu(e.nom))).flatMap(e => e.rangs.flat().filter(b => b.vers).map(b => nu(b.vers))).filter(x => !vus.has(x) && vus.add(x)); n++; } return -1; } };
    return M;
  }
  const tout_ = (blocs, tout) => blocs.map(tout).join(" ").split(/\s+/).filter(w => /[\p{L}\d]/u.test(w)).length;

  /* ---------- le dessin ---------- */
  const lie = s => s.replace(/« /g, "«\u00a0").replace(/ ([»?!:;%€])/g, "\u00a0$1");      // « ? » ne se retrouve jamais seul à la ligne
  function bloc(b, aller) {
    b = { ...b, texte: lie(b.texte), options: b.options.map(lie), aide: lie(b.aide), erreur: lie(b.erreur) };
    const g = b.genre, d = el("div", "mq-b mq-" + (g === "---" ? "trait" : b.inconnu ? "inconnu" : g)), boite = (t, c = "") => el("div", "mq-boite " + c, t || "\u00a0"), etiq = () => { if (b.texte) d.append(el("div", "mq-etiq", b.texte)); if (b.aide) d.append(el("div", "mq-aide", b.aide)); };
    if (b.inconnu) d.textContent = "? " + b.genre + " " + b.texte;
    else if (g === "champ" || g === "zone" || g === "liste") { etiq(); d.append(boite(b.options[0], b.options[0] ? "" : "mq-vide")); }
    else if (g === "recherche") { d.append(boite("🔍 " + (b.options[0] || b.texte))); }
    else if (g === "case") d.append(el("div", "mq-option", b.texte)), b.aide && d.append(el("div", "mq-aide", b.aide));
    else if (g === "choix") { etiq(); b.options.forEach(o => d.append(el("div", "mq-option", o))); }
    else if (g === "action" || g === "bouton" || g === "lien") { const e = el(b.vers ? "button" : "div", "mq-touche", b.texte); if (b.vers) { e.type = "button"; e.addEventListener("click", () => aller(b.vers)); } d.append(e); if (b.vers) d.append(el("div", "mq-vers", "→ " + b.vers)); }
    else if (g === "menu") [b.texte, ...b.options].forEach(o => d.append(el("span", "", o)));
    else if (g === "image" || g === "plan") d.append(el("span", "", (g === "plan" ? "📍 " : "") + b.texte));
    else if (g === "fiche") { d.append(el("div", "mq-etiq", b.texte), ...b.options.map(o => el("div", "", o))); if (b.vers) { const e = el("button", "mq-touche", "Ouvrir"); e.type = "button"; e.setAttribute("aria-label", "Ouvrir " + b.texte); e.addEventListener("click", () => aller(b.vers)); d.append(e, el("div", "mq-vers", "→ " + b.vers)); } }
    else if (g === "etape") { const [i, n] = (b.texte.match(/\d+/g) || [1, 1]).map(Number), barre = el("div", "mq-barre"), part = el("i"); part.style.width = Math.min(100, 100 * i / (n || 1)) + "%"; barre.append(part); d.append(el("div", "mq-etiq", "Étape " + i + " sur " + n + (b.options[0] ? " : " + b.options[0] : "")), barre); }
    else if (g === "info" || g === "erreur" || g === "reussi") d.append(el("div", "", { info: "ⓘ ", erreur: "⚠ ", reussi: "✓ " }[g] + b.texte));
    else if (g !== "---") d.textContent = b.texte;
    if (b.erreur) d.append(el("div", "mq-faute", "⚠ " + b.erreur)); if (b.marque) d.append(el("b", "mq-marque", String("①②③④⑤⑥⑦⑧⑨".indexOf(b.marque) + 1))); return d;
  }
  function dessiner(texte, { bureau = false } = {}) {
    const { ecrans, fautes } = lire(texte), vue = el("div", "mq" + (bureau ? " mq-bureau" : "")), cadres = new Map();
    const aller = nom => { const c = cadres.get(nu(nom)); if (!c) return; cadres.forEach(x => x.classList.toggle("mq-ici", x === c)); c.scrollIntoView({ block: "nearest", inline: "center" }); c.focus({ preventScroll: true }); };
    ecrans.forEach((e, i) => { const c = el("div", "mq-ecran"); if (e.nom) c.append(el("div", "mq-nom", e.nom)); c.tabIndex = -1; e.rangs.forEach(r => { if (r.length === 1) return c.append(bloc(r[0], aller)); const d = el("div", "mq-rang"); r.forEach(b => d.append(bloc(b, aller))); c.append(d); }); if (!i) c.classList.add("mq-ici"); cadres.set(nu(e.nom), c); vue.append(c); });
    vue.fautes = fautes; vue.aller = aller; return vue;
  }
  function essayer(x, texte) { const { ecrans, fautes } = lire(texte), m = voir(ecrans); return fautes.length ? [...x.buts.map(([d]) => [d, false]), [fautes[0], false]] : x.buts.map(([d, f]) => { try { return [d, !!f(m)]; } catch (e) { return [d, false]; } }); }

  /* ---------- écrire une maquette, le dessin à côté ---------- */
  let suite = 0;
  function poser(x, garde = {}) {
    const zone = el("div", "mq-atelier"), code = el("textarea", "at-code"), outils = el("div", "mq-outils"), aide = el("p", "at-pied"), papier = el("div", "mq-papier"), gauche = el("div"); let seul = false;
    code.spellcheck = false; code.autocapitalize = "off"; code.setAttribute("autocorrect", "off"); code.setAttribute("aria-label", "Le texte de la maquette, une ligne par bloc"); code.id = "mq" + ++suite; aide.setAttribute("role", "status"); papier.setAttribute("aria-label", "La maquette dessinée"); papier.setAttribute("role", "group");
    const dessine = () => { const v = dessiner(code.value, x); papier.replaceChildren(v); papier.classList.toggle("mq-seul", seul); aide.textContent = v.fautes[0] || "Une ligne, un bloc. Le dessin suit."; proto.hidden = !/^===/m.test(code.value.replace(/^\s*===.*\n/, "")); code.rows = Math.min(26, Math.max(9, code.value.split("\n").length + 1)); };
    const ecrit = () => { dessine(); if (garde.ecrire) garde.ecrire(code.value); };
    code.addEventListener("input", ecrit);
    const bouton = (t, f) => { const b = el("button", "", t); b.type = "button"; b.addEventListener("click", f); outils.append(b); return b; };
    (x.outils || "titre texte champ choix action bouton lien").split(" ").forEach(g => bouton("+ " + (g === "etape" ? "étape" : g === "reussi" ? "réussi" : g), () => {                     // la ligne arrive sous celle du curseur, son texte déjà sélectionné
      const v = code.value, fin = v.indexOf("\n", code.selectionStart), ou = fin < 0 ? v.length : fin, saut = v && ou && v[ou - 1] !== "\n" ? "\n" : "", debut = ou + saut.length + g.length + 1; code.setRangeText(saut + g + " " + GENRES[g], ou, ou, "end"); code.focus(); code.setSelectionRange(debut, debut + GENRES[g].length); ecrit(); }));
    const proto = bouton("▶ Essayer le prototype", () => { seul = !seul; proto.textContent = seul ? "▦ Revoir tous les écrans" : "▶ Essayer le prototype"; dessine(); }); proto.className = "mq-proto";
    try { code.value = (garde.lire && garde.lire()) || x.depart.trim(); } catch (e) { code.value = x.depart.trim(); }
    gauche.append(outils, code, aide); zone.append(gauche, papier); dessine();
    return { zone, texte: () => code.value, remettre: () => { code.value = x.depart.trim(); dessine(); if (garde.ecrire) garde.ecrire(""); }, remplir: t => { code.value = t; ecrit(); } };
  }

  /* Dans la théorie : le dessin, sa légende, et de quoi le changer. */
  function figure(pre) {
    const texte = pre.textContent.replace(/^\n/, "").trimEnd(), bureau = pre.dataset.bureau !== undefined, f = el("figure", "mq-figure"), pied = el("figcaption"), b = el("button", "mq-changer", "✏️ Changer cette maquette"); pied.innerHTML = pre.dataset.dit || ""; b.type = "button";
    f.append(dessiner(texte, { bureau }), pied, b); pre.replaceWith(f); b.addEventListener("click", () => { const P = poser({ depart: texte, bureau, outils: "titre texte champ zone liste case choix action bouton lien image fiche etape info erreur reussi" }), fermer = el("button", "at-fermer", "↩ Revenir au dessin"); fermer.type = "button"; const d = el("div", "mq-figure"), rang = el("div", "rangee"); rang.append(fermer); d.append(P.zone, rang); f.replaceWith(d); fermer.addEventListener("click", () => { d.replaceWith(f); b.focus(); }); });
  }
  if (typeof document !== "undefined") document.addEventListener("DOMContentLoaded", () => document.querySelectorAll("pre.mq-texte").forEach(figure));
  return { lire, voir, dessiner, essayer, poser, figure, GENRES };
})();
if (typeof module !== "undefined") module.exports = Maquette;
