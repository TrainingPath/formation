/* Le téléphone d'essai : un petit site (index.html, style.css, app.js, sw.js, manifest.webmanifest) dans un cadre de la taille d'un téléphone,
   avec ce que la page d'une leçon n'a pas : une position, un réseau que l'on coupe, une heure réglable, un écran d'accueil, un service worker.
   Le HTML, le CSS et le JavaScript sont les vrais, exécutés par le navigateur. Tout ce qui touche à l'appareil est imité ici : aucune position
   n'est demandée, aucun numéro n'est appelé, rien ne part sur Internet. _verify_mobile.js rejoue les mêmes exercices dans un vrai Chrome.
     atelier: { telephone: { position: [50.5, 4], maintenant: "2027-01-12T22:40", commandes: "reseau position" }, depart: { "index.html": "…" }, … }
   atelier.js s'en sert ; le format est dans _regles-ajout.md. */
var Telephone = (function () {
  "use strict";
  const ICI = document.currentScript.src.replace(/[^/]*$/, ""), BASE = "https://roue-libre.example/";
  const el = (nom, classe, texte) => { const e = document.createElement(nom); if (classe) e.className = classe; if (texte !== undefined) e.textContent = texte; return e; };
  const net = s => String(s).replace(/\s+/g, " ").trim(), TYPES = { html: "text/html; charset=utf-8", css: "text/css", js: "text/javascript", json: "application/json", webmanifest: "application/manifest+json" };
  const chiffre = n => String(n).padStart(2, "0"), brut = c => { const x = parseInt(c.slice(1), 16); return [x >> 16, x >> 8 & 255, x & 255]; };

  /* ---------- la ville de Brumeval : une carte dessinée, là où une vraie irait chercher ses images ---------- */
  const VILLE = [50.5, 4], M = 111320;                                                       // le centre, et le nombre de mètres dans un degré
  const RUES = [[[-3200, -200], [-900, -60], [0, 0], [1100, 150], [3400, 900]], [[-300, 3300], [-120, 900], [0, 0], [200, -1000], [150, -3400]], [[-2300, 2100], [-700, 640], [0, 0], [900, -800], [2500, -2100]], [[2300, 2600], [640, 760], [0, 0], [-760, -700], [-2600, -2300]]];
  const NOMS = [["Grand-Place", 0, 60, 15], ["Gare", 820, 560, 15], ["Parc des Tilleuls", -620, 420, 15], ["Quai de la Brume", 420, -620, 16], ["BRUMEVAL", 0, -230, 12], ["Bois de Haute-Roue", -1500, 1700, 13], ["La Brume", 1500, -1010, 14]];
  function tuile(z, tx, ty) {
    const c = el("canvas"), n = 2 ** z, g = c.getContext("2d"), kx = 256 * n / 360, ech = kx / (M * Math.cos(VILLE[0] * Math.PI / 180)); c.width = c.height = 256;      // ech : pixels par mètre
    const y0 = (1 - Math.asinh(Math.tan(VILLE[0] * Math.PI / 180)) / Math.PI) / 2 * n * 256 - ty * 256, x0 = (VILLE[1] + 180) * kx - tx * 256, P = (x, y) => [x0 + x * ech, y0 - y * ech];
    const trait = (L, w, coul, tirets = []) => { g.beginPath(); L.forEach(([x, y], i) => g[i ? "lineTo" : "moveTo"](...P(x, y))); g.lineWidth = w; g.strokeStyle = coul; g.setLineDash(tirets); g.lineCap = g.lineJoin = "round"; g.stroke(); };
    const tache = (x, y, rx, ry, coul) => { const [a, b] = P(x, y); g.beginPath(); g.ellipse(a, b, rx * ech, ry * ech, 0.3, 0, 7); g.fillStyle = coul; g.fill(); };
    g.fillStyle = "#eef0e6"; g.fillRect(0, 0, 256, 256); tache(0, 0, 1500, 1250, "#e6e3dc"); tache(-1500, 1700, 900, 560, "#c5dcb4"); tache(-620, 420, 260, 170, "#cbe5bd"); tache(1900, 1300, 520, 300, "#dfe7c4"); tache(-2100, -900, 620, 420, "#dfe7c4");
    const eau = []; for (let x = -9000; x <= 9000; x += 200) eau.push([x, -900 + 130 * Math.sin(x / 700)]); trait(eau, Math.max(2, 46 * ech), "#a9cfe6");
    if (z >= 14) for (let k = -8; k <= 8; k++) { const d = 145 * k, l = Math.sqrt(Math.max(0, 1300 ** 2 - d * d)); trait([[d, -l * .6], [d + 40, l]], Math.max(1, 6 * ech), "#fff"); trait([[-l, d], [l, d + 50]], Math.max(1, 6 * ech), "#fff"); }
    trait([[-4000, 1150], [820, 520], [4000, 260]], Math.max(1.2, 5 * ech), "#8d8d98", [7, 5]);
    RUES.forEach(r => { trait(r, Math.max(2, 13 * ech + 2), "#d9b46a"); trait(r, Math.max(1.2, 13 * ech), "#fbe3a6"); });
    g.setLineDash([]); g.textAlign = "center"; NOMS.forEach(([t, x, y, des]) => { if (z < des || z > des + 5) return; const [a, b] = P(x, y); g.font = (t === t.toUpperCase() ? "700 14px" : "600 12px") + " system-ui, sans-serif"; g.lineWidth = 3.5; g.strokeStyle = "rgba(255,255,255,.9)"; g.strokeText(t, a, b); g.fillStyle = "#333c50"; g.fillText(t, a, b); });
    return c;
  }

  /* Les feuilles de style communes : celle du cours « Une application pour téléphone », écrite à sa leçon 4, et celle du guichet d'une commune (« Maquettes, ergonomie et accessibilité »). */
  const FOURNIS = { "roue-libre.css": `* { box-sizing: border-box; }
body { margin: 0; padding: 16px; font: 1rem/1.5 system-ui, sans-serif; color: #1c2333; background: white; }
h1 { margin: 0 0 8px; font-size: 1.5rem; line-height: 1.2; }
h2 { margin: 16px 0 8px; font-size: 1.15rem; }
p { margin: 0 0 12px; }
button + p, .bouton + p, button + ul { margin-top: 12px; }
button, .bouton { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 0 20px; border: 0; border-radius: 12px; background: #dff3f1; color: #0b4f4f; font: 600 1rem system-ui, sans-serif; text-decoration: none; touch-action: manipulation; }
.principal { background: #0f6e6e; color: white; }
button:disabled { background: #e4e7ee; color: #535c70; }
label { display: block; margin: 0 0 12px; font-weight: 600; }
input, select, textarea { display: block; width: 100%; min-height: 48px; margin-top: 4px; padding: 0 12px; border: 1px solid #8a93a8; border-radius: 12px; background: white; color: inherit; font: 1rem system-ui, sans-serif; }
.liste { display: grid; gap: 8px; margin: 0 0 12px; padding: 0; list-style: none; }
.liste li { padding: 12px 16px; border-radius: 12px; background: #f1f5f8; }
.rang { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 12px; }
.doux { color: #566077; }
.alerte { padding: 12px 16px; border-radius: 12px; background: #fdecd8; }
`, "guichet.css": `* { box-sizing: border-box; }
body { margin: 0; padding: 16px; font: 1rem/1.5 system-ui, sans-serif; color: #1d2433; background: white; overflow-wrap: anywhere; }
h1 { margin: 0 0 12px; font-size: 1.6rem; line-height: 1.2; }
h2 { margin: 24px 0 8px; font-size: 1.2rem; line-height: 1.3; }
p { margin: 0 0 12px; }
a { color: #1b4f9c; }
button, .bouton { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 0 20px; border: 2px solid #1b4f9c; border-radius: 8px; background: white; color: #1b4f9c; font: 600 1rem system-ui, sans-serif; text-decoration: none; }
.principal { background: #1b4f9c; color: white; }
button:disabled { border-color: #8c94a6; background: #eceef3; color: #535c70; }
label, legend { display: block; margin: 0 0 4px; font-weight: 600; }
input, select, textarea { display: block; width: 100%; min-height: 48px; margin: 0 0 16px; padding: 8px 12px; border: 1px solid #6c7589; border-radius: 8px; background: white; color: inherit; font: 1rem system-ui, sans-serif; }
input[type="checkbox"], input[type="radio"] { display: inline-block; width: 22px; min-height: 22px; height: 22px; margin: 0 8px 0 0; vertical-align: -4px; }
fieldset, details { margin: 0 0 16px; padding: 0; border: 0; }
summary { padding: 8px 0; }
.liste { margin: 0 0 16px; padding: 0; list-style: none; }
.liste li { padding: 12px 0; border-bottom: 1px solid #ccd2de; }
.rang { display: flex; flex-wrap: wrap; gap: 12px; margin: 0 0 16px; }
.aide { margin: 0 0 6px; color: #535c70; font-size: .9rem; }
.erreur { margin: 0 0 6px; color: #a3211a; font-weight: 600; }
.info, .reussi, .alerte { padding: 12px 16px; border-left: 5px solid #1b4f9c; background: #eaf1fb; }
.reussi { border-color: #137a47; background: #e6f6ed; }
.alerte { border-color: #a3211a; background: #fdeceb; }
.pour-lecteur { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
` };

  /* ---------- les claviers d'un téléphone ---------- */
  const ENTREE = { search: "Rechercher", send: "Envoyer", go: "Aller", next: "Suivant", done: "Terminé", enter: "Entrée", previous: "Précédent" };
  function clavier(c) {
    const t = (c.getAttribute("type") || "text").toLowerCase(), m = (c.getAttribute("inputmode") || "").toLowerCase(), k = m || { tel: "tel", email: "email", url: "url", number: "decimal", search: "search" }[t] || "text";
    if (/^(date|time|month|week|datetime-local)$/.test(t)) return { sorte: t === "time" ? "horloge" : "calendrier", touches: [], entree: "" };
    const lettres = ["azertyuiop", "qsdfghjklm", "wxcvbn"], K = { tel: ["téléphone", ["123", "456", "789", "*0#"]], numeric: ["chiffres", ["123", "456", "789", "0"]], decimal: ["chiffres et virgule", ["123", "456", "789", ",0-"]], email: ["adresse électronique", [...lettres, "@.-_"]], url: ["adresse web", [...lettres, "/.-"]], none: ["aucun", []] }[k] || ["lettres", lettres];
    return { sorte: K[0], touches: K[1], entree: ENTREE[c.getAttribute("enterkeyhint")] || (k === "search" || t === "search" ? "Rechercher" : "Entrée") };
  }

  const pinceau = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const couleur = c => { pinceau.clearRect(0, 0, 1, 1); pinceau.fillStyle = "transparent"; pinceau.fillStyle = c; pinceau.fillRect(0, 0, 1, 1); const [r, v, b, a] = pinceau.getImageData(0, 0, 1, 1).data; return [r, v, b, a / 255]; };       // rouge, vert, bleu, et ce qui est opaque, quelle que soit l'écriture
  /* Le contraste d'un texte avec ce qu'il a derrière lui, de 1 à 21, comme le mesurent les règles d'accessibilité. Avec « trait » (« border-top-color »), celui d'un bord avec la page. */
  function contraste(W, e, trait) {
    const lire = couleur, lum = c => { const [r, v, b] = c.map(x => { x /= 255; return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * v + .0722 * b; };
    let fond = [255, 255, 255], piles = []; for (let p = trait ? e.parentElement : e; p && p.nodeType === 1; p = p.parentElement) { const c = lire(W.getComputedStyle(p).backgroundColor); if (c.length < 4 || c[3] > 0) { piles.unshift(c); if (c.length < 4 || c[3] === 1) break; } }
    piles.forEach(c => { const a = c[3] ?? 1; fond = fond.map((x, i) => c[i] * a + x * (1 - a)); }); const t = lire(W.getComputedStyle(e).getPropertyValue(trait || "color")), a = t[3] ?? 1, texte = fond.map((x, i) => t[i] * a + x * (1 - a)), [x, y] = [lum(texte), lum(fond)].sort((m, n) => n - m); return (x + .05) / (y + .05);
  }

  /* Ce que dirait, à peu près, un lecteur d'écran, dans l'ordre de la page : le nom de chaque chose, puis ce qu'elle est. */
  const REPERE = e => { const n = net(e.getAttribute("aria-label") || (i => i && i.innerText)(e.ownerDocument.getElementById(e.getAttribute("aria-labelledby") || "")) || ""), dans = e.parentElement && e.parentElement.closest("main,article,section,nav,aside"), r = { MAIN: "contenu principal", NAV: "navigation", HEADER: dans ? "" : "en-tête du site", FOOTER: dans ? "" : "pied de page", ASIDE: "complément", SECTION: n ? "région" : "", FORM: n ? "formulaire" : "", UL: "liste", OL: "liste", DIALOG: "dialogue" }[e.tagName]; return r && (r === "liste" ? r + " de " + e.children.length + " élément" + (e.children.length > 1 ? "s" : "") : r + (n ? " : " + n : "")); };
  const DIT = { button: "bouton", link: "lien", heading: "titre de niveau ", img: "image", checkbox: "case à cocher", radio: "bouton radio", textbox: "champ de texte", searchbox: "champ de recherche", spinbutton: "champ de nombre", combobox: "liste déroulante", slider: "curseur", tab: "onglet", switch: "interrupteur" };
  function lecture(W, oreille) {                                                   // avec « oreille » : les repères, les listes, et ce qui décrit un champ
    const d = W.document, R = [], enLigne = e => /^inline|^contents/.test(W.getComputedStyle(e).display), cache = e => e.getAttribute("aria-hidden") === "true" || /^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT)$/.test(e.tagName) || (s => s.display === "none" || s.visibility === "hidden")(W.getComputedStyle(e)) || !!(e.parentElement && e.parentElement.tagName === "DETAILS" && !e.parentElement.open && e.tagName !== "SUMMARY");
    const role = e => e.getAttribute("role") || { A: e.hasAttribute("href") ? "link" : "", BUTTON: "button", SUMMARY: "button", IMG: "img", SELECT: "combobox", TEXTAREA: "textbox", INPUT: { checkbox: "checkbox", radio: "radio", range: "slider", button: "button", submit: "button", reset: "button", search: "searchbox", number: "spinbutton" }[e.type] || "textbox" }[e.tagName] || (/^H[1-6]$/.test(e.tagName) ? "heading" : "");
    const dedans = (e, sauf) => [...e.childNodes].map(n => { if (n.nodeType === 3) return n.data; if (n.nodeType !== 1 || n === sauf || cache(n)) return ""; const t = nom(n); return enLigne(n) ? t : " " + t + " "; }).join("");
    const nom = e => {
      const par = (e.getAttribute("aria-labelledby") || "").split(/\s+/).map(i => i && d.getElementById(i)).filter(Boolean); if (par.length) return par.map(x => dedans(x)).join(" "); const dit = (e.getAttribute("aria-label") || "").trim(); if (dit) return dit;
      if (e.tagName === "IMG") return e.getAttribute("alt") ?? e.title; if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName)) return e.labels && e.labels.length ? [...e.labels].map(l => dedans(l, e)).join(" ") : /^(button|submit|reset)$/.test(e.type) ? e.value : e.title || e.placeholder || "";
      return dedans(e) || e.title;
    };
    R.fiches = [];                                                                  // pour chaque chose nommée : obligatoire, non valide, et ce qui la décrit
    let phrase = ""; const finir = () => { const t = net(phrase); if (t) R.push(t); phrase = ""; };
    const voir = e => {
      if (cache(e) || e.tagName === "IMG" && e.getAttribute("alt") === "") return; const r = role(e), mot = DIT[r];
      if (mot) { finir(); const sien = e.getAttribute("aria-label") || e.getAttribute("aria-labelledby") || (e.tagName === "IMG" ? e.getAttribute("alt") : /^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName) ? e.labels.length : net(dedans(e))), decrit = net((e.getAttribute("aria-describedby") || "").split(/\s+/).map(i => i && d.getElementById(i)).filter(Boolean).map(x => dedans(x)).join(" ")) || (sien ? net(e.title || "") : ""), obligatoire = !!e.required || e.getAttribute("aria-required") === "true", invalide = e.getAttribute("aria-invalid") === "true"; R.fiches.push([obligatoire, invalide, decrit]); R.push([net(nom(e)) || "sans nom", mot + (r === "heading" ? e.getAttribute("aria-level") || e.tagName[1] : ""), r === "combobox" && e.selectedOptions && e.selectedOptions[0] ? net(e.selectedOptions[0].textContent) : /box$/.test(r) && e.type !== "password" && r !== "checkbox" ? e.value : "", r === "checkbox" || r === "radio" ? e.checked || e.getAttribute("aria-checked") === "true" ? "cochée" : "non cochée" : "", e.tagName === "SUMMARY" ? e.parentElement.open ? "ouvert" : "fermé" : { true: "ouvert", false: "fermé" }[e.getAttribute("aria-expanded")], { true: "enfoncé", false: "non enfoncé" }[e.getAttribute("aria-pressed")], e.disabled ? "grisé" : "", ...(oreille ? [obligatoire ? "obligatoire" : "", invalide ? "non valide" : "", e.getAttribute("aria-current") === "page" ? "page en cours" : "", decrit] : [])].filter(Boolean).join(", ")); return; }
      const repere = oreille && REPERE(e); if (repere) { finir(); R.push("— " + repere + " —"); }
      const bloc = !enLigne(e); if (bloc) finir(); e.childNodes.forEach(n => { if (n.nodeType === 3) phrase += n.data; else if (n.nodeType === 1) voir(n); }); if (bloc) finir();
    };
    if (d.body) voir(d.body); finir(); R.nom = e => net(nom(e)); return R;
  }
  /* Ce qu'un lecteur d'écran dit sans qu'on le lui demande : le texte qui change dans une zone vivante, ou une alerte qui arrive. */
  function annoncer(W, dire) {
    const VIVE = "[role=status],[role=alert],output,[aria-live=polite],[aria-live=assertive]";
    new W.MutationObserver(L => { const Z = new Set(); L.forEach(m => { const c = m.target.nodeType === 1 ? m.target : m.target.parentElement, z = c && c.closest(VIVE); if (z) Z.add(z); m.addedNodes.forEach(n => { if (n.nodeType === 1) [n, ...n.querySelectorAll("[role=alert]")].forEach(y => { if (y.getAttribute("role") === "alert") Z.add(y); }); }); }); Z.forEach(z => { const t = z.getClientRects().length ? net(z.innerText) : ""; if (t) dire(t); }); }).observe(W.document.body, { subtree: true, childList: true, characterData: true });
  }
  /* Combien de lettres tiennent sur la première ligne d'un texte. */
  function lettres(W, e) {
    const n = W.document.createTreeWalker(e, 4).nextNode(), r = W.document.createRange(); let k = 0, y;
    for (; n && k < n.length; k++) { r.setStart(n, k); r.setEnd(n, k + 1); const t = r.getClientRects()[0]; if (!t) continue; if (y === undefined) y = t.top; else if (t.top > y + 4) break; } return k;
  }
  /* Choisir au clavier. Un navigateur n'accorde pas toujours « :focus-visible » à un script : l'attribut data-clavier le remplace, et medias() l'ajoute aux règles. */
  const choisir = e => { e.focus({ focusVisible: true }); e.setAttribute("data-clavier", ""); e.addEventListener("blur", () => e.removeAttribute("data-clavier"), { once: true }); };
  /* Cela se voit-il, quand un élément est choisi au clavier ? */
  function anneau(W) {
    const a = W.document.activeElement, S = () => { const s = W.getComputedStyle(a); return [s.outlineStyle === "none" ? "" : s.outlineWidth + s.outlineColor, s.boxShadow, s.borderColor, s.borderWidth, s.backgroundColor, s.textDecoration].join("|"); }; if (!a || a === W.document.body) return false;
    choisir(a); const avec = S(); a.blur(); const sans = S(); choisir(a); return avec !== sans;
  }
  /* Où la touche Tab s'arrête, dans l'ordre : ce qui se touche, se voit, et n'est ni grisé ni caché derrière un dialogue ouvert. Un groupe de boutons ronds
     ne compte que pour un arrêt, et une zone qui défile en est un aussi, quand rien ne se touche dedans. */
  function arrets(W) {
    const d = W.document, S = "a[href],button,input,select,textarea,summary,[contenteditable],[tabindex]", modal = [...d.querySelectorAll("dialog[open]")].filter(e => e.matches(":modal")).pop(), style = e => W.getComputedStyle(e);
    const touche = e => e.matches(S) && !e.matches(":disabled") && e.type !== "hidden" && e.tabIndex >= 0, defile = e => (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1) && /auto|scroll/.test(style(e).overflow) && e !== d.scrollingElement && ![...e.querySelectorAll(S)].some(touche);
    const L = [...(modal || d.body).querySelectorAll("*")].filter(e => (touche(e) || defile(e)) && e.getClientRects().length && style(e).visibility !== "hidden" && !e.closest("[inert]"));
    const seuls = L.filter(e => e.type !== "radio" || !e.name || e === (L.find(y => y.name === e.name && y.form === e.form && y.checked) || L.find(y => y.name === e.name && y.form === e.form))); return seuls.map((e, i) => [e.tabIndex > 0 ? e.tabIndex : 1e6, i, e]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(t => t[2]);
  }

  /* Le CSS d'un téléphone : pas de survol, un doigt, et une application installée ou non. Le cadre, lui, est sur un ordinateur. */
  const MEDIAS = (P, T) => ({ hover: T.bureau ? "hover" : "none", "any-hover": T.bureau ? "hover" : "none", pointer: T.bureau ? "fine" : "coarse", "any-pointer": T.bureau ? "fine" : "coarse", "display-mode": P.autonome ? "standalone" : "browser", "prefers-color-scheme": P.sombre ? "dark" : "light", "prefers-reduced-motion": P.calme ? "reduce" : "no-preference" });
  const medias = (css, P, T) => { const V = MEDIAS(P, T); return css.replace(/\(\s*([\w-]+)\s*(?::\s*([\w-]+)\s*)?\)/g, (tout, nom, v) => nom in V ? ((v ? V[nom] === v : V[nom] !== "none" && V[nom] !== "no-preference") ? "(min-width: 0px)" : "(max-width: 0px)") : tout).replace(/:focus-visible\b/g, ":is(:focus-visible,[data-clavier])"); };

  /* ---------- le téléphone ---------- */
  function cadre(boite, x, O) {
    const T = x.telephone === true ? {} : { ...x.telephone }, T0 = { ...T }, C = { f: null, W: null, lignes: [], erreurs: [], serveur: null, surLigne: () => {}, surAdresse: () => {}, surEtat: () => {}, vitesse: 1, pret: null, telephone: true };
    const tel = el("div", "tel" + (T.bureau ? " tel-bureau" : "")), etat = el("div", "tel-etat"), adresse = el("div", "tel-adresse"), vue = el("div", "tel-vue"), dessous = el("div", "tel-bas"), tour = el("div", "tel-boite"); etat.setAttribute("aria-hidden", "true"); vue.append(dessous); tel.append(etat, adresse, vue); tour.append(tel); boite.append(tour);
    let P, F = {}, minuteurs = [];
    const neuf = () => ({ reseau: T.reseau || "bon", heure: T.maintenant || "", position: T.position || VILLE, precision: T.precision || 20, gps: T.gps || 0, permission: { position: T.permission || "à demander", notification: "à demander" }, memoire: {}, passage: {}, caches: new Map(), ouvrier: null, attente: null, controle: false, sorties: [], demandes: [], journal: [], annonces: [], installe: null, autonome: false, message: null, copie: "", largeur: T.largeur || 360, hauteur: T.hauteur || 560, enCours: 0, ko: 0, vus: [], texte: 1, sombre: false, calme: false });
    const ligne = (genre, m) => { const l = { genre, texte: m }; C.lignes.push(l); if (genre === "erreur") C.erreurs.push(m); C.surLigne(l); };
    const attendre = ms => O.dodo(ms / C.vitesse), occupe = async p => { const moi = P; moi.enCours++; try { return await p; } finally { moi.enCours--; } };
    const maintenant = () => P.heure ? new Date(Date.parse(P.heure) + (performance.now() - P.depuis)) : new Date();

    /* Une feuille qui monte du bas de l'écran : le système pose une question, ou une autre application s'ouvre. */
    function feuille(titre, boutons, detail) {
      if (P.feuille) P.feuille.fermer(boutons[boutons.length - 1]);
      return new Promise(ok => {
        const d = el("div", "tel-feuille"); d.setAttribute("role", "dialog"); d.setAttribute("aria-label", titre); d.append(el("p", "tel-titre", titre)); if (detail) d.append(el("p", "tel-detail", detail));
        const fermer = b => { d.remove(); P.feuille = null; ok(b); }, rang = el("div", "tel-boutons"); boutons.forEach(b => { const y = el("button", "", b); y.type = "button"; y.addEventListener("click", () => fermer(b)); rang.append(y); });
        d.append(rang); vue.append(d); P.feuille = { d, titre: net(titre + " " + (detail || "")), boutons, fermer };
      });
    }
    const sortir = async (quoi, titre, bouton, detail) => { if (await feuille(titre, [bouton, "Annuler"], detail) === bouton) P.sorties.push(quoi); };

    /* ---------- le réseau : les fichiers du site, le serveur d'essai, et rien d'autre ---------- */
    const absent = nom => new Response("Rien ici : " + nom, { status: 404, statusText: "Not Found" });
    async function reseau(req) {
      const u = new URL(req.url), signal = req.signal, perdu = () => new C.W.TypeError("Failed to fetch"), chute = signal && new Promise((ok, non) => { const f = () => non(signal.reason || new DOMException("signal is aborted without reason", "AbortError")); if (signal.aborted) f(); else signal.addEventListener("abort", f); });
      const travail = (async () => {
        P.journal.push(req.method + " " + u.pathname + u.search); await attendre(P.reseau === "lent" ? 6000 : 25);
        if (P.reseau === "coupé") throw perdu(); if (u.origin + "/" !== BASE) throw perdu();
        if (/^\/api\//.test(u.pathname) && C.serveur) return C.serveur.fetch(req);
        const nom = decodeURIComponent(u.pathname.slice(1)) || "index.html"; if (T.images && T.images[nom]) { P.ko += T.images[nom].ko || 0; return new Response("image", { headers: { "Content-Type": "image/webp" } }); }
        const t = F[nom] ?? FOURNIS[nom]; return t === undefined ? absent(nom) : new Response(t, { headers: { "Content-Type": TYPES[nom.split(".").pop()] || "text/plain" } });
      })(); travail.catch(() => {});
      return occupe(chute ? Promise.race([travail, chute]) : travail);
    }
    async function charger(req, navigation) {                                                 // d'abord le service worker, s'il tient la page
      const S = navigation ? P.ouvrier : P.controle && P.ouvrier; if (navigation) P.controle = !!S;
      const r = S && await S.demander(req, navigation); return r || reseau(req);
    }

    /* ---------- les réserves (caches) et le service worker ---------- */
    const cle = (r, W) => new URL(typeof r === "string" ? r : r.url || String(r), BASE).href;
    const reserve = (nom, L) => ({
      match: async (r, o) => { const u = cle(r), k = [...L.keys()].find(k => k === u || o && o.ignoreSearch && k.split("?")[0] === u.split("?")[0]); return k && L.get(k).clone(); },
      put: async (r, rep) => { if (r.method && r.method !== "GET") throw new C.W.TypeError("Failed to execute 'put' on 'Cache': Request method '" + r.method + "' is unsupported"); if (rep.bodyUsed) throw new C.W.TypeError("Failed to execute 'put' on 'Cache': Response body is already used"); const corps = await rep.arrayBuffer(); L.set(cle(r), new Response(rep.status === 204 ? null : corps, { status: rep.status, statusText: rep.statusText, headers: rep.headers })); },
      add(r) { return this.addAll([r]); },
      async addAll(R) { const lus = await Promise.all(R.map(async r => { const q = typeof r === "string" ? new C.W.Request(r) : r, rep = await reseau(q); if (!rep.ok) throw new C.W.TypeError("Failed to execute 'addAll' on 'Cache': Request failed (" + new URL(q.url).pathname + ", " + rep.status + ")"); return [q, rep]; })); for (const [q, rep] of lus) await this.put(q, rep); },
      keys: async () => [...L.keys()].map(k => new C.W.Request(k)), delete: async r => L.delete(cle(r))
    });
    const caches = {
      open: async n => { if (!P.caches.has(n)) P.caches.set(n, new Map()); return reserve(n, P.caches.get(n)); }, has: async n => P.caches.has(n), keys: async () => [...P.caches.keys()], delete: async n => P.caches.delete(n),
      match: async (r, o) => { for (const [n, L] of P.caches) { const t = await reserve(n, L).match(r, o); if (t) return t; } }
    };
    const avertir = (titre, o = {}) => { titre = String(titre); P.message = { titre, corps: o.body || "", donnees: o.data, balise: o.tag, objet: { title: titre, body: o.body, data: o.data, tag: o.tag, close: () => fermerMessage() } }; dessiner(); };
    const fermerMessage = () => { P.message = null; dessiner(); };
    /* Une adresse courte (« /api/gardes ») se lit depuis la page du téléphone, pas depuis la leçon. Une balise <base> le ferait aussi, mais certains hébergeurs l'interdisent. */
    const situer = (W, ou) => { const Vraie = W.Request; Object.defineProperty(W, "Request", { configurable: true, writable: true, value: class Request extends Vraie { constructor(r, o) { super(r && r.url ? r : new URL(String(r), ou()).href, o); } } }); };
    /* Il survit aux pages : il lui faut une pièce à lui. Du code dont le cadre a disparu ne tourne plus. */
    function piece() { const moi = P, s = el("iframe", "tel-piece"); s.hidden = true; s.title = ""; s.setAttribute("sandbox", "allow-scripts allow-same-origin"); tour.append(s); const d = s.contentDocument; d.open(); d.write("<!DOCTYPE html>"); d.close(); const W = s.contentWindow; situer(W, () => BASE); for (const [n, g] of [["log", "dit"], ["info", "dit"], ["warn", "attention"], ["error", "erreur"]]) W.console[n] = (...a) => { if (moi === P) ligne(g, a.map(x => typeof x === "object" ? JSON.stringify(x) : String(x)).join(" ")); }; return W; }
    function ouvrier(code) {
      const E = {}, S = { code, etat: "installing" }, W = piece();
      const enregistrement = { scope: BASE, showNotification: async (t, o) => { if (P.permission.notification !== "accordée") throw new W.TypeError("No notification permission has been granted for this origin."); avertir(t, o); }, getNotifications: async () => P.message ? [P.message.objet] : [] };
      const portee = { addEventListener: (t, f) => (E[t] = E[t] || []).push(f), skipWaiting: async () => { S.presse = true; if (P.attente === S && S.etat === "installed") await activer(S); }, registration: enregistrement, caches, fetch: (r, o) => reseau(new W.Request(r, o)), location: new URL("sw.js", BASE), console: W.console,
        clients: { claim: async () => { S.prend = true; if (P.ouvrier === S) prendre(); }, matchAll: async () => P.ouverte ? [{ url: BASE, focus: async () => {}, postMessage: d => C.ecouteurs.message.forEach(f => f({ data: d })) }] : [], openWindow: async u => { P.sorties.push("ouvre " + new URL(u, BASE).pathname + new URL(u, BASE).search); await ouvrir(u); } },
        importScripts: () => { throw new W.Error("importScripts n'est pas imité ici"); } }; portee.self = portee;
      const absents = ["window", "document", "localStorage", "sessionStorage", "alert"];
      new W.Function(...Object.keys(portee), ...absents, code + "\n//# sourceURL=sw.js").call(portee, ...Object.values(portee));
      S.emettre = async (type, plus = {}) => { const A = [], ev = { type, waitUntil: p => A.push(p), ...plus }; for (const f of E[type] || []) await f(ev); if (portee["on" + type]) await portee["on" + type](ev); await Promise.all(A); return (E[type] || []).length > 0 || !!portee["on" + type]; };
      S.demander = async (req, navigation) => { let rep; const L = (E.fetch || []).concat(portee.onfetch || []); if (!L.length) return null; const ev = { type: "fetch", request: navigation ? Object.defineProperty(req, "mode", { value: "navigate" }) : req, respondWith: p => { if (rep) throw new W.DOMException("The event has already been responded to.", "InvalidStateError"); rep = Promise.resolve(p); rep.catch(() => {}); }, waitUntil: p => occupe(Promise.resolve(p)).catch(e => ligne("erreur", "sw.js : " + e.message)) };
        for (const f of L) f(ev); if (!rep) return null; const r = await occupe(rep); if (!r) throw new W.TypeError("Failed to fetch"); return r; };
      return S;
    }
    async function activer(S) { if (P.ouvrier && P.ouvrier !== S) P.ouvrier.etat = "redundant"; P.attente = null; P.ouvrier = S; S.etat = "activating"; await S.emettre("activate"); S.etat = "activated"; if (S.prend || P.controleAvant) prendre(); C.ecouteurs.pret.splice(0).forEach(f => f()); }
    const prendre = () => { const avant = P.controle; P.controle = true; if (!avant || P.change) { P.change = false; C.ecouteurs.controllerchange.forEach(f => f({ type: "controllerchange" })); } };
    const fiche = () => { const vers = S => S && { state: S.etat, scriptURL: BASE + "sw.js", postMessage: d => S.emettre("message", { data: d }) }; return { scope: BASE, active: vers(P.ouvrier), waiting: vers(P.attente), installing: null, update: () => inscrire(P.adresseSw), showNotification: async (t, o) => avertir(t, o), addEventListener: () => {}, pushManager: { subscribe: async o => { if (!o || !o.userVisibleOnly) throw new C.W.DOMException("Push subscription requires userVisibleOnly", "NotAllowedError"); if (!o.applicationServerKey) throw new C.W.DOMException("Registration failed - missing applicationServerKey", "AbortError"); if (P.permission.notification !== "accordée") await demanderNotification(); if (P.permission.notification !== "accordée") throw new C.W.DOMException("Registration failed - permission denied", "NotAllowedError"); P.abonne = { endpoint: "https://push.example/envoi/7f3a", toJSON: () => ({ endpoint: "https://push.example/envoi/7f3a", keys: { p256dh: "BNc…", auth: "k8J…" } }) }; return P.abonne; }, getSubscription: async () => P.abonne || null } }; };
    async function inscrire(url) {
      const moi = P, vieux = () => moi !== P && new Promise(() => {});                                            // l'essai suivant a commencé : cette inscription n'intéresse plus personne
      const r = await reseau(new C.W.Request(url)); if (!r.ok) throw new C.W.TypeError("Failed to register a ServiceWorker: A bad HTTP response code (" + r.status + ") was received when fetching the script.");
      const code = await r.text(); await vieux(); P.adresseSw = url; if ((P.attente || P.ouvrier || {}).code === code) return fiche();
      let S; try { S = ouvrier(code); await occupe(S.emettre("install")); } catch (e) { await vieux(); ligne("erreur", "sw.js : " + e.message); throw new C.W.TypeError("Failed to register a ServiceWorker: ServiceWorker script evaluation failed"); }
      await vieux(); S.etat = "installed"; if (!P.ouvrier || S.presse) { P.change = !!P.ouvrier; P.controleAvant = P.controle; await activer(S); } else P.attente = S;
      return fiche();
    }
    async function demanderNotification() { P.demandes.push("notification"); if (T.systeme === "iphone" && !P.autonome) { P.permission.notification = "refusée"; return; } if (P.permission.notification === "à demander") P.permission.notification = await feuille("« Roue Libre » voudrait t'envoyer des notifications", ["Autoriser", "Refuser"]) === "Autoriser" ? "accordée" : "refusée"; }
    const EN = { "accordée": "granted", "refusée": "denied", "à demander": "default" };

    /* ---------- ce que la page trouve dans ce téléphone ---------- */
    function equiper(W) {
      const def = (o, n, v) => Object.defineProperty(o, n, typeof v === "function" && v.lire ? { configurable: true, get: v.lire } : { configurable: true, writable: true, value: v }), lire = f => { const g = () => {}; g.lire = f; return g; }, N = W.navigator, sienne = f => (...a) => new W.Promise((ok, non) => { Promise.resolve().then(() => f(...a)).then(ok, non); });     // une promesse que personne n'attrape se signale dans le téléphone, pas dans la leçon
      const sans = (o, ...L) => L.forEach(n => { for (let q = o; q; q = Object.getPrototypeOf(q)) try { delete q[n]; } catch (e) { /* une propriété scellée : elle reste */ } });      // ce qu'un appareil ne connaît pas n'existe pas du tout : « in » doit répondre non
      situer(W, () => P.adresse); C.ecouteurs = { controllerchange: [], message: [], pret: [] };
      const dire = v => typeof v === "string" ? v : v instanceof W.Error || v instanceof Error ? v.message || String(v) : (() => { try { return typeof v === "object" && v !== null ? JSON.stringify(v) : String(v); } catch (e) { return String(v); } })();
      const noter = (g, m) => { if (C.W === W) ligne(g, m); };                                                   // une page quittée n'a plus rien à dire
      for (const [n, g] of [["log", "dit"], ["info", "dit"], ["warn", "attention"], ["error", "erreur"]]) W.console[n] = (...a) => noter(g, a.map(dire).join(" ").slice(0, 600));
      W.addEventListener("error", e => { if (!e.message) return; const n = [...(C.sources || [])].find(([u]) => u === e.filename); noter("erreur", (n ? n[1] + ", ligne " + e.lineno + " : " : "") + e.message.replace(/^Uncaught /, "")); e.preventDefault(); });
      W.addEventListener("unhandledrejection", e => { noter("erreur", dire(e.reason)); e.preventDefault(); });
      // l'heure, et des minuteurs que les essais accélèrent
      const Vraie = W.Date; def(W, "Date", class Date extends Vraie { constructor(...a) { if (a.length) super(...a); else super(maintenant().getTime()); } static now() { return maintenant().getTime(); } });
      for (const [poser, oter] of [["setTimeout", "clearTimeout"], ["setInterval", "clearInterval"]]) { const v = W[poser].bind(W), c = W[oter].bind(W); W[poser] = (g, ms, ...a) => { const n = v(g, (ms || 0) / C.vitesse, ...a); minuteurs.push(() => c(n)); return n; }; }
      W.requestAnimationFrame = f => W.setTimeout(() => f(W.performance.now()), 16); W.cancelAnimationFrame = n => W.clearTimeout(n);                 // un cadre que personne ne regarde n'a pas d'images à dessiner
      const limite = W.AbortSignal.timeout; if (limite) W.AbortSignal.timeout = ms => limite.call(W.AbortSignal, Math.max(1, Math.round(ms / C.vitesse)));
      // la mémoire
      const garde = tiroir => ({ getItem: k => k in tiroir ? tiroir[k] : null, setItem: (k, v) => { tiroir[k] = String(v); }, removeItem: k => { delete tiroir[k]; }, clear: () => { Object.keys(tiroir).forEach(k => delete tiroir[k]); }, key: i => Object.keys(tiroir)[i] ?? null, get length() { return Object.keys(tiroir).length; } });
      def(W, "localStorage", garde(P.memoire)); def(W, "sessionStorage", garde(P.passage));
      // le réseau
      W.fetch = sienne((r, o) => { const q = new W.Request(r, o); return occupe(charger(q).then(rep => { Object.defineProperty(rep, "url", { configurable: true, value: q.url }); for (const n of ["json", "text", "blob"]) { const v = rep[n].bind(rep); def(rep, n, () => occupe(v())); } return rep; })); });      // lire une réponse prend un instant : le téléphone est occupé jusque-là def(N, "onLine", lire(() => P.reseau !== "coupé"));
      if (T.securise === false) { def(W, "isSecureContext", false); sans(N, "serviceWorker", "share", "canShare", "clipboard"); sans(W, "caches", "Notification"); } else { def(W, "isSecureContext", true); def(W, "caches", caches); const S = { register: sienne(u => occupe(P.adresseSw === u && (P.ouvrier || P.attente) ? Promise.resolve(fiche()) : inscrire(u))), get controller() { return P.controle ? fiche().active : null; }, get ready() { return P.ouvrier && P.ouvrier.etat === "activated" ? Promise.resolve(fiche()) : new Promise(ok => C.ecouteurs.pret.push(() => ok(fiche()))); }, getRegistration: async () => P.ouvrier || P.attente ? fiche() : undefined, addEventListener: (t, f) => (C.ecouteurs[t] = C.ecouteurs[t] || []).push(f) }; def(N, "serviceWorker", S); }
      // la position
      const erreur = (code, message) => ({ code, message, PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3 }), lue = () => ({ coords: { latitude: P.position[0], longitude: P.position[1], accuracy: P.precision, altitude: null, altitudeAccuracy: null, heading: null, speed: null }, timestamp: maintenant().getTime() });
      const demander = async (ok, non = () => {}, o = {}) => {
        if (typeof ok !== "function") throw new W.TypeError("Failed to execute 'getCurrentPosition' on 'Geolocation': 1 argument required, but only 0 present.");
        const moi = P; P.demandes.push("position"); if (T.securise === false) return non(erreur(1, "Only secure origins are allowed (see: https://goo.gl/Y0ZkNV)."));
        if (P.permission.position === "à demander") P.permission.position = await feuille("« roue-libre.example » veut connaître ta position", ["Autoriser", "Refuser"]) === "Autoriser" ? "accordée" : "refusée";
        if (moi !== P) return; if (P.permission.position === "refusée") return non(erreur(1, "User denied Geolocation"));
        const lent = P.gps === 3 ? 60000 : T.delaiGps || 400, max = o.timeout ?? Infinity; await occupe(attendre(Math.min(lent, max))); if (moi !== P) return;
        if (max < lent) return non(erreur(3, "Timeout expired")); if (P.gps === 2) return non(erreur(2, "Position unavailable")); ok(lue());
      };
      let suivis = 0; const S = new Map(); C.bouger = () => S.forEach(f => f(lue())); C.arreterSuivis = () => S.clear();
      def(N, "geolocation", { getCurrentPosition: (...a) => { demander(...a).catch(e => ligne("erreur", dire(e))); }, watchPosition: (ok, non, o) => { const n = ++suivis; S.set(n, ok); demander(p => S.has(n) && ok(p), non, o); return n; }, clearWatch: n => S.delete(n) }); C.suivis = () => S.size;
      def(N, "permissions", { query: async ({ name }) => ({ state: { geolocation: { "accordée": "granted", "refusée": "denied", "à demander": "prompt" }[P.permission.position], notifications: { "accordée": "granted", "refusée": "denied", "à demander": "prompt" }[P.permission.notification] }[name], addEventListener: () => {} }) });
      // partager, copier, vibrer
      if (T.partage === false || T.securise === false) sans(N, "share", "canShare"); else { def(N, "canShare", () => true); def(N, "share", sienne(async d => { if (!C.geste) throw new W.DOMException("Failed to execute 'share' on 'Navigator': Must be handling a user gesture to perform a share request.", "NotAllowedError"); const dit = [d.title, d.text, d.url].filter(Boolean).join(" · "); if (await feuille("Partager", ["Messages", "Annuler"], dit) === "Annuler") throw new W.DOMException("Share canceled", "AbortError"); P.sorties.push("partage : " + dit); })); }
      if (T.securise !== false) def(N, "clipboard", { writeText: sienne(async t => { P.copie = String(t); }), readText: sienne(async () => P.copie) }); if (T.systeme === "iphone") sans(N, "vibrate"); else def(N, "vibrate", d => { P.vus.push("vibre " + [].concat(d).join(",")); return true; });
      if (T.systeme === "iphone") def(N, "standalone", P.autonome); if (T.systeme) def(N, "userAgent", T.systeme === "iphone" ? "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Mobile/15E148 Safari/604.1" : "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Mobile Safari/537.36");
      const Avis = class Notification { constructor() { throw new W.TypeError("Failed to construct 'Notification': Illegal constructor. Use ServiceWorkerRegistration.showNotification() instead."); } static get permission() { return EN[P.permission.notification]; } static async requestPermission() { await demanderNotification(); return EN[P.permission.notification]; } }; if (T.securise === false || T.systeme === "iphone" && !P.autonome) sans(W, "Notification"); else def(W, "Notification", Avis);
      const media = W.matchMedia.bind(W); W.matchMedia = q => { const r = media(medias(q, P, T)); return Object.defineProperty(r, "media", { value: q }); };
      W.alert = m => ligne("dit", "alerte : " + m); W.confirm = m => { ligne("dit", "question : " + m); return true; }; W.open = u => { partir(u); return null; };
      def(W, "L", { set: undefined }); let carte; Object.defineProperty(W, "L", { configurable: true, get: () => carte, set: L => { carte = L; if (L && L.TileLayer) { L.Map.addInitHook(function () { P.carte = this; }); const vrai = L.TileLayer.prototype.getTileUrl; L.TileLayer.prototype.createTile = function (k, fini) { let u = ""; try { u = vrai.call(this, k); } catch (e) { u = this._url; } P.tuiles = u; const c = tuile(this._getZoomForUrl ? this._getZoomForUrl() : k.z, k.x, k.y); setTimeout(() => fini(null, c)); return c; }; } } });
      // une feuille, un script ou une image ajoutés en cours de route passent par le même chemin que les autres
      for (const [n, a] of [["HTMLScriptElement", "src"], ["HTMLLinkElement", "href"], ["HTMLImageElement", "src"]]) { const v = Object.getOwnPropertyDescriptor(W[n].prototype, a); Object.defineProperty(W[n].prototype, a, { ...v, set(h) {
        h = String(h); const lib = h.match(/leaflet[^/]*\.(js|css)$/), i = n === "HTMLImageElement" && image(h), nom = h.replace(/^\//, ""); if (!lib && !i && !(n !== "HTMLImageElement" && nom in F)) return v.set.call(this, h);
        if (P.reseau === "coupé") return void setTimeout(() => this.dispatchEvent(new W.Event("error"))); if (i) { this.dataset.src = h; P.ko += T.images[h].ko || 0; return v.set.call(this, i); } P.journal.push("GET " + new URL(h, P.adresse).pathname);
        v.set.call(this, lib ? ICI + "leaflet/leaflet." + lib[1] : URL.createObjectURL(new Blob([F[nom]], { type: a === "src" ? "text/javascript" : "text/css" })));
      } }); }
      // les gestes : un lien qui sort, un champ qui ouvre son clavier
      W.addEventListener("click", e => { C.geste = true; setTimeout(() => { C.geste = false; }, 1500); }, true);
      W.addEventListener("click", e => { const a = e.target.closest && e.target.closest("a[href]"); if (!a || e.defaultPrevented) return; e.preventDefault(); const h = a.getAttribute("href"); if (h[0] === "#") { const c = W.document.getElementById(h.slice(1)); if (c) c.scrollIntoView(); } else partir(h); });
      W.addEventListener("submit", e => { if (!e.defaultPrevented) { e.preventDefault(); ligne("attention", "Cet envoi rechargerait toute la page : il manque event.preventDefault()."); } });
      W.addEventListener("focusin", e => { C.champ = e.target.matches("input:not([type=checkbox],[type=radio],[type=button],[type=submit],[type=range],[type=color],[type=file]),textarea") && !e.target.readOnly ? e.target : null; dessinerClavier(); }); W.addEventListener("focusout", () => { C.champ = null; dessinerClavier(); });
    }
    async function partir(h) {
      const [, p, reste] = h.match(/^(tel|sms|mailto|geo):(.*)$/) || [], clair = s => { try { return decodeURIComponent(s.replace(/\+(?=\S)/, "+")); } catch (e) { return s; } };
      if (p === "tel") return sortir(h, "📞 " + clair(reste).replace(/^\+32(\d\d)(\d\d)(\d\d)(\d\d)$/, "+32 $1 $2 $3 $4"), "Appeler"); if (p === "sms") return sortir(h, "💬 Message à " + clair(reste.split("?")[0]), "Envoyer", clair((reste.match(/body=([^&]*)/) || [])[1] || "")); if (p === "mailto") return sortir(h, "✉️ Courriel à " + clair(reste.split("?")[0]), "Écrire", clair((reste.match(/subject=([^&]*)/) || [])[1] || "")); if (p) return sortir(h, "🗺️ Ouvrir l'application de cartes", "Ouvrir", clair(reste));
      const u = new URL(h, BASE); if (u.origin + "/" !== BASE) return sortir(h, /maps|openstreetmap/.test(h) ? "🗺️ Ouvrir l'itinéraire" : "🌐 Ouvrir " + u.host, "Ouvrir", u.href.slice(0, 120)); return ouvrir(u.href);
    }

    /* ---------- ouvrir une page ---------- */
    const image = nom => { const i = T.images && T.images[nom]; if (!i) return null; const [l, h] = [i.l || 192, i.h || 192]; return "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + l + '" height="' + h + '" viewBox="0 0 ' + l + " " + h + '"><rect width="100%" height="100%" fill="' + (i.fond || "#0f6e6e") + '"/>' + (i.texte ? i.texte.split("|").map((t, k, L) => '<text x="' + l / 2 + '" y="' + h * (k + 1) / (L.length + 1) + '" fill="#fff" font-family="system-ui,sans-serif" font-weight="700" text-anchor="middle" dominant-baseline="middle" font-size="' + Math.min(h / (L.length + 1) * .8, l / Math.max(...L.map(x => x.length)) * 1.6) + '">' + t.trim().replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</text>").join("") : '<g fill="none" stroke="#fff" stroke-width="' + h / 22 + '"><circle cx="' + l / 2 + '" cy="' + h / 2 + '" r="' + h * .3 + '"/>' + [0, 45, 90, 135].map(a => '<path transform="rotate(' + a + " " + l / 2 + " " + h / 2 + ')" d="M' + (l / 2 - h * .3) + " " + h / 2 + "h" + h * .6 + '"/>').join("") + "</g>") + "</svg>"); };
    async function ouvrir(u, neuve) {
      minuteurs.forEach(f => f()); minuteurs = []; if (C.arreterSuivis) C.arreterSuivis(); C.champ = null; if (P.feuille) P.feuille.fermer(""); P.accueil = false; P.ko = 0;
      const vieux = C.f, f = C.f = el("iframe", "at-cadre"); f.title = "L'écran du téléphone"; f.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-modals"); if (vieux) vieux.replaceWith(f); else vue.prepend(f); mesurer();
      const W = C.W = f.contentWindow, d = f.contentDocument; P.adresse = new URL(u, BASE); let html, ok = true; d.open(); equiper(W);
      try { const r = await charger(new W.Request(P.adresse.href), true); html = await r.text(); if (!r.ok) ligne("erreur", "GET " + P.adresse.pathname + " " + r.status + " (introuvable)"); } catch (e) { ok = false; P.horsLigne = true; html = '<!DOCTYPE html><html lang="fr"><meta name="viewport" content="width=device-width"><body style="font:16px/1.5 system-ui,sans-serif;padding:40px 24px;color:#333c50"><h1 style="font-size:1.4rem">Pas de connexion</h1><p>Le navigateur n\'a pas pu ouvrir ' + P.adresse.host + ".</p>"; }
      if (ok) P.horsLigne = false; P.ouverte = true; html = await relier(html, W); C.sources = C.sources || [];
      const charge = new Promise(fini => W.addEventListener("load", fini, { once: true })); d.write(html); d.close(); await Promise.race([charge, O.dodo(4000)]);
      const meta = d.querySelector('meta[name="viewport"]'); P.etroit = !!(T.bureau || meta && /width\s*=\s*device-width/.test(meta.content)); const theme = d.querySelector('meta[name="theme-color"]'); P.theme = theme && /^#[0-9a-f]{6}$/i.test(theme.content) ? theme.content : ""; if (P.texte !== 1) d.documentElement.style.fontSize = P.texte * 100 + "%"; mesurer(); dessiner(); C.surAdresse(P.adresse.pathname); if (T.oreille && d.body) annoncer(W, t => { P.annonces.push(t); ligne("dit", "📢 " + t); });
      if (ok && P.adresseSw && (P.ouvrier || P.attente) && P.reseau !== "coupé") await inscrire(P.adresseSw).catch(e => ligne("erreur", e.message));                 // le navigateur relit sw.js à chaque ouverture
      if (ok && !P.installe && T.systeme !== "iphone" && !(await installable()).manque.length) { const ev = new W.Event("beforeinstallprompt", { cancelable: true }); ev.prompt = async () => { ev.userChoice = installer().then(o => ({ outcome: o ? "accepted" : "dismissed" })); return ev.userChoice; }; C.propose = !W.dispatchEvent(ev); }
      return ok;
    }
    /* Les feuilles, les scripts et les images arrivent par le réseau du téléphone, pas par celui de la page. */
    async function relier(html, W) {
      C.sources = []; const D = new DOMParser().parseFromString(html, "text/html"), lire = async (e, attr, quoi) => { const h = e.getAttribute(attr); try { const r = await charger(new W.Request(new URL(h, P.adresse))); if (!r.ok) throw new Error(r.status + " (introuvable)"); return await r.text(); } catch (er) { ligne("erreur", quoi + " " + h + " : " + (/introuvable/.test(er.message) ? er.message : "pas de réseau")); e.remove(); return null; } };
      await Promise.all([...D.querySelectorAll('link[rel="stylesheet"],script[src],img[src],link[rel="icon"],link[rel="apple-touch-icon"]')].map(async e => {
        const s = e.tagName === "SCRIPT", h = e.getAttribute(s || e.tagName === "IMG" ? "src" : "href") || "", lib = h.match(/leaflet[^/]*\.(js|css)$/);
        if (e.tagName === "LINK" && e.rel !== "stylesheet") return e.remove();
        if (e.tagName === "IMG") { const i = image(h); if (i) { e.dataset.src = h; e.setAttribute("src", i); if (e.getAttribute("loading") !== "lazy") P.ko += T.images[h].ko || 0; } else if (!/^data:/.test(h)) { ligne("erreur", "GET /" + h + " 404 (introuvable)"); e.setAttribute("src", "data:,"); } return; }
        if (lib) { try { const r = P.controle || P.reseau === "coupé" ? await charger(new W.Request(new URL(h, P.adresse))) : null; if (r && !r.ok) throw r; } catch (er) { ligne("erreur", h + " : pas de réseau"); return e.remove(); } P.journal.push("GET " + new URL(h, BASE).pathname); e.setAttribute(s ? "src" : "href", ICI + "leaflet/leaflet." + lib[1]); e.removeAttribute("integrity"); e.removeAttribute("crossorigin"); return; }
        if (/^https?:/.test(h) && !h.startsWith(BASE)) { ligne("attention", "Dans ces leçons, la page ne va rien chercher ailleurs : " + h); return e.remove(); }
        const t = await lire(e, s ? "src" : "href", s ? "le script" : "la feuille"); if (t === null) return;
        if (s) { const b = URL.createObjectURL(new Blob([t], { type: "text/javascript" })); C.sources.push([b, h]); e.setAttribute("src", b); } else { const y = D.createElement("style"); y.dataset.f = h; y.textContent = medias(t, P, T); e.replaceWith(y); }
      }));
      D.querySelectorAll("style:not([data-f])").forEach(y => { y.textContent = medias(y.textContent, P, T); });
      const anneau = D.createElement("style"); anneau.textContent = "@layer{[data-clavier]{outline:2px solid Highlight}}"; D.head.prepend(anneau);             // celui du navigateur, que n'importe quelle règle de la page remplace
      return "<!DOCTYPE html>" + D.documentElement.outerHTML;
    }

    /* ---------- l'écran d'accueil ---------- */
    async function installable() {
      const l = C.f.contentDocument.querySelector('link[rel="manifest"]'), R = { manque: [], m: null }; if (T.securise === false) R.manque.push("une adresse en https"); if (!l) { R.manque.push("le lien vers le manifeste, dans la page"); return R; }
      const t = F[(l.getAttribute("href") || "").replace(/^\//, "")]; if (t === undefined) { R.manque.push("le fichier " + l.getAttribute("href")); return R; }
      try { R.m = JSON.parse(t); } catch (e) { R.manque.push("un manifeste écrit en JSON (" + e.message.slice(0, 80) + ")"); return R; }
      const m = R.m, tailles = (m.icons || []).filter(i => !T.images || T.images[String(i.src).replace(/^\//, "")]).flatMap(i => String(i.sizes || "").split(" ")); if (!m.name && !m.short_name) R.manque.push("un nom (name ou short_name)"); if (!tailles.includes("192x192")) R.manque.push("une icône de 192 pixels"); if (!tailles.includes("512x512")) R.manque.push("une icône de 512 pixels"); if (!m.start_url) R.manque.push("l'adresse de départ (start_url)"); if (!/^(standalone|fullscreen|minimal-ui)$/.test(m.display)) R.manque.push('l\'affichage (display: "standalone")'); if (m.prefer_related_applications) R.manque.push("prefer_related_applications à enlever");
      return R;
    }
    async function installer() { const { manque, m } = await installable(); if (manque.length) { await feuille("Le navigateur ne propose pas l'installation", ["Fermer"], "Il manque " + manque.join(", ") + "."); return false; } if (await feuille("Installer « " + (m.name || m.short_name) + " » ?", ["Installer", "Annuler"], m.description || BASE.slice(8, -1)) !== "Installer") return false; P.installe = m; C.W.dispatchEvent(new C.W.Event("appinstalled")); accueil(); return true; }
    const accueil = () => { P.accueil = true; dessiner(); };
    const lancerIcone = async () => { if (!P.installe) throw new Error("aucune icône sur l'écran d'accueil"); P.autonome = true; return ouvrir(P.installe.start_url); };

    /* ---------- dessiner ce qui entoure la page ---------- */
    function mesurer() {
      if (!C.f || !P) return; const l = P.largeur, h = P.hauteur, large = P.etroit === false ? 980 : l, k = l / large; Object.assign(C.f.style, { width: large + "px", height: Math.round(h / k) + "px", transform: k === 1 ? "" : "scale(" + k + ")", transformOrigin: "0 0" }); vue.style.width = l + "px"; vue.style.height = h + "px";
      const dispo = tour.clientWidth || l + 20, z = Math.min(1, dispo / (l + 20)); tel.style.transform = z === 1 ? "" : "scale(" + z + ")"; tour.style.height = Math.ceil((tel.offsetHeight || h) * z) + "px";
    }
    function dessinerClavier() { dessous.replaceChildren(); if (!C.champ) return; const k = clavier(C.champ), b = el("div", "tel-clavier"); b.setAttribute("aria-hidden", "true"); if (!k.touches.length) b.append(el("p", "", k.sorte === "aucun" ? "" : k.sorte === "horloge" ? "🕙 L'horloge du téléphone" : "📅 Le calendrier du téléphone")); k.touches.forEach(r => { const y = el("div"); [...r].forEach(c => y.append(el("span", "", c))); b.append(y); }); if (k.touches.length) { const y = el("div"); if (/lettres|adresse/.test(k.sorte)) y.append(el("span", "tel-espace", "espace")); y.append(el("span", "tel-entree", k.entree)); b.append(y); } dessous.append(b); }
    function dessiner() {
      const h = maintenant(); etat.replaceChildren(el("span", "", chiffre(h.getHours()) + ":" + chiffre(h.getMinutes())), el("span", "", P.reseau === "coupé" ? "✈️" : P.reseau === "lent" ? "📶 lent" : "📶")); const sombre = P.theme && brut(P.theme).reduce((s, v, i) => s + v * [.299, .587, .114][i], 0) < 140; etat.style.background = P.theme; etat.style.color = P.theme ? sombre ? "#fff" : "#111" : "";
      adresse.textContent = (T.securise === false ? "⚠️ Non sécurisé  http://192.168.0.12" : "🔒 " + (T.site || "roue-libre.example")) + (P.adresse && P.adresse.pathname.length > 1 ? P.adresse.pathname : ""); adresse.hidden = P.autonome || P.accueil || !!T.bureau; vue.querySelectorAll(".tel-accueil,.tel-message").forEach(e => e.remove());
      if (P.accueil) { const a = el("div", "tel-accueil"), i = el("button", "tel-icone"); i.type = "button"; const grande = (P.installe.icons || [])[0], im = el("img"); im.alt = ""; im.src = grande && image(String(grande.src).replace(/^\//, "")) || image("x") || "data:,"; i.append(im, el("span", "", P.installe.short_name || P.installe.name)); i.addEventListener("click", () => lancerIcone()); a.append(i); vue.append(a); }
      if (P.message) { const m = el("button", "tel-message"); m.type = "button"; m.append(el("strong", "", P.message.titre), el("span", "", P.message.corps)); m.addEventListener("click", () => toucherMessage()); vue.append(m); }
      mesurer(); C.surEtat();
    }
    async function toucherMessage() { const n = P.message; if (!n) throw new Error("aucune notification à toucher"); P.message = null; dessiner(); const S = P.ouvrier; if (S) await S.emettre("notificationclick", { notification: { ...n.objet, close: () => {} }, action: "" }); }

    /* ---------- ce qu'atelier.js demande à tout écran d'essai ---------- */
    C.lancer = async (fichiers, depart, garder) => {
      if (!garder || !P) { Object.keys(T).forEach(k => delete T[k]); Object.assign(T, T0); P = C.P = neuf(); P.depuis = performance.now(); C.serveur = x.serveur ? Object.assign(O.serveur(x.serveur), x.reglages, { maintenant }) : null; tour.querySelectorAll(".tel-feuille,.tel-accueil,.tel-message,.tel-piece").forEach(e => e.remove()); }
      C.lignes.length = C.erreurs.length = 0; F = fichiers; mesurer();
      if (window.Web && !C.muet) { const r = Web.relu(F["index.html"] || "", { fichiers: { ...FOURNIS, ...F } }); if (r) ligne("attention", (r.ligne ? "index.html, ligne " + r.ligne + " : " : "") + r.dit + (r.extrait ? "  « " + r.extrait.slice(0, 70) + " »" : "")); }
      try { return await ouvrir(depart || "/"); } catch (e) { ligne("erreur", e.message); return false; }
    };
    C.calme = async () => { await O.dodo(0); for (let i = 0; i < 800 && P.enCours > 0 && !P.feuille; i++) await O.dodo(4); for (let i = 0; i < 3; i++) await O.dodo(0); };
    C.hauteur = () => mesurer(); C.adresse = () => P.adresse ? P.adresse.pathname + P.adresse.search : "/"; C.aller = async u => { await ouvrir(u); };
    if (window.ResizeObserver) new ResizeObserver(() => mesurer()).observe(boite);
    C.mains = (A, champ) => ({
      feuille: () => P.feuille ? P.feuille.titre : "", async repondre(b) { if (!P.feuille) throw new Error("le téléphone ne demande rien"); if (!P.feuille.boutons.includes(b)) throw new Error("pas de bouton « " + b + " » sur cette feuille"); P.feuille.fermer(b); await C.calme(); },
      presser: b => { const e = A.bouton(b); if (e.disabled) throw new Error("« " + b + " » est grisé"); e.click(); },                 // sans attendre la suite
      contraste: (c, trait) => contraste(C.W, typeof c === "string" ? A.cible(c) : c, trait), ligne: c => lettres(C.W, typeof c === "string" ? A.cible(c) : c), lu: () => lecture(C.W, T.oreille), annonces: () => P.annonces.slice(), ecouter: () => lecture(C.W, T.oreille).forEach(l => ligne("dit", "🔊 " + l)), sorties: () => P.sorties.slice(), copie: () => P.copie, demandes: () => P.demandes.slice(), memoire: () => ({ ...P.memoire }), poids: () => P.ko, vus: () => P.vus.slice(), suivis: () => C.suivis(),
      async reseau(r) { P.reseau = r; dessiner(); if (C.W) C.W.dispatchEvent(new C.W.Event(r === "coupé" ? "offline" : "online")); await C.calme(); }, gps: n => { P.gps = n; }, position: async (a, b) => { P.position = [a, b]; C.bouger(); await C.calme(); }, heure: h => { P.heure = h; P.depuis = performance.now(); },
      async recharger() { P.controleAvant = false; await ouvrir(P.adresse.href); await C.calme(); }, async rouvrir() { if (P.attente) await activer(P.attente); P.controleAvant = false; await ouvrir(P.adresse.href); await C.calme(); },
      async largeur(l, h) { P.largeur = l; if (h) P.hauteur = h; mesurer(); await O.dodo(30); await C.calme(); }, async tourner() { await this.largeur(P.hauteur, P.largeur); }, async texteAgrandi(k) { P.texte = k; C.W.document.documentElement.style.fontSize = k * 100 + "%"; await O.dodo(20); }, async sombre(oui) { P.sombre = oui; await this.recharger(); }, async moinsAnime(oui) { P.calme = oui; await this.recharger(); },
      async sansPartage() { T.partage = false; await this.recharger(); }, async iphone() { T.systeme = "iphone"; await this.recharger(); }, async viser(c) { champ(c).focus(); dessinerClavier(); await C.calme(); },
      deborde: () => Math.max(0, C.W.document.documentElement.scrollWidth - (P.etroit === false ? 980 : P.largeur)), taille: c => { const r = (typeof c === "string" ? A.cible(c) : c).getBoundingClientRect(); return { l: Math.round(r.width), h: Math.round(r.height), x: Math.round(r.left), y: Math.round(r.top), bas: Math.round(P.hauteur - r.bottom) }; },
      clavier: c => clavier(champ(c)).sorte, entree: c => clavier(champ(c)).entree, zoome: c => T.systeme !== "android" && parseFloat(C.W.getComputedStyle(champ(c)).fontSize) < 16, style: (c, p) => C.W.getComputedStyle(typeof c === "string" ? A.cible(c) : c).getPropertyValue(p),
      /* le clavier : e.tab(3), e.arriere(), e.presse("Enter") ; e.focus() dit où l'on est, e.anneau() si cela se voit */
      async tab(n = 1, sens = 1) {
        for (; n > 0; n--) {
          const d = C.W.document, L = arrets(C.W), a = d.activeElement || d.body; if (!a.dispatchEvent(new C.W.KeyboardEvent("keydown", { key: "Tab", shiftKey: sens < 0, bubbles: true, cancelable: true }))) continue;
          const i = L.indexOf(a), apres = i >= 0 ? L[i + sens] : a === d.body ? L[sens > 0 ? 0 : L.length - 1] : sens > 0 ? L.find(e => a.compareDocumentPosition(e) & 4) : [...L].reverse().find(e => a.compareDocumentPosition(e) & 2);
          if (apres) choisir(apres); else a.blur(); await C.calme();               // au bout de la file, le vrai Tab passe à la barre du navigateur
        }
      },
      arriere(n = 1) { return this.tab(n, -1); },
      async presse(k) {
        const d = C.W.document, a = d.activeElement || d.body, o = { key: k === "Espace" ? " " : k, bubbles: true, cancelable: true }, suite = a.dispatchEvent(new C.W.KeyboardEvent("keydown", o)), modal = d.querySelector("dialog:modal");
        if (suite && k === "Escape" && modal) { if (modal.dispatchEvent(new C.W.Event("cancel", { cancelable: true }))) modal.close(); }
        else if (suite && (k === "Enter" && a.matches("button,a[href],summary") || k === "Espace" && a.matches("button,summary,input[type=checkbox],input[type=radio]"))) a.click();
        else if (suite && k === "Enter" && a.form) { const b = a.form.querySelector("button:not([type=button]),input[type=submit]"); if (b && !b.disabled) b.click(); }
        a.dispatchEvent(new C.W.KeyboardEvent("keyup", o)); await C.calme();
      },
      focus: () => { const a = C.W.document.activeElement; return !a || a === C.W.document.body ? "" : lecture(C.W).nom(a) || a.tagName.toLowerCase(); }, arrets: () => { const n = lecture(C.W).nom; return arrets(C.W).map(e => n(e) || e.tagName.toLowerCase()); },
      anneau: () => anneau(C.W),
      installable: async () => (await installable()).manque, async installer(b = "Installer") { const p = installer(); await O.dodo(0); if (P.feuille) P.feuille.fermer(b); await p; await C.calme(); return !!P.installe; }, icone: () => P.installe ? P.installe.short_name || P.installe.name : "", async lancerIcone() { await lancerIcone(); await C.calme(); }, autonome: () => P.autonome, horsLigne: () => !!P.horsLigne,
      reserves: () => [...P.caches].map(([n, L]) => [n, [...L.keys()].map(k => k.slice(BASE.length - 1))]), async pousser(d, texte = "") { if (typeof d === "string") d = { titre: d, texte }; if (!P.ouvrier) throw new Error("aucun service worker pour recevoir le message"); await P.ouvrier.emettre("push", { data: { json: () => d, text: () => JSON.stringify(d) } }); await C.calme(); }, message: () => P.message ? net(P.message.titre + " " + P.message.corps) : "", async toucherMessage() { await toucherMessage(); await C.calme(); }, tuiles: () => P.tuiles || "", carte: () => P.carte, etatOuvrier: () => (P.ouvrier || {}).etat || "aucun", enAttente: () => !!P.attente, journal: () => P.journal.slice()
    });
    /* La télécommande : ce que l'élève règle lui-même autour du téléphone. */
    C.telecommande = main => {
      const z = el("div", "tel-commandes"), aJour = [], M = () => main(), bouton = (dit, f) => { const b = el("button", "", typeof dit === "string" ? dit : ""); b.type = "button"; if (typeof dit !== "string") { const g = () => { b.textContent = dit(); }; g(); aJour.push(g); } b.addEventListener("click", async () => { try { await f(); } catch (e) { ligne("attention", e.message); } C.surEtat(); }); return b; };
      const tourner = (L, v) => L[(L.indexOf(v) + 1) % L.length], K = {
        reseau: () => bouton(() => "📶 Réseau : " + P.reseau, () => M().reseau(tourner(["bon", "lent", "coupé"], P.reseau))),
        position: () => bouton(() => "📍 Position : " + (P.gps === 2 ? "introuvable" : P.permission.position), async () => { const v = tourner(["à demander", "accordée", "refusée", "introuvable"], P.gps === 2 ? "introuvable" : P.permission.position); P.gps = v === "introuvable" ? 2 : 0; P.permission.position = v === "introuvable" ? "accordée" : v; await M().recharger(); }),
        heure: () => { const l = el("label", "", "🕙 "), i = el("input"); i.type = "datetime-local"; i.setAttribute("aria-label", "La date et l'heure du téléphone"); const g = () => { const h = maintenant(); i.value = h.getFullYear() + "-" + chiffre(h.getMonth() + 1) + "-" + chiffre(h.getDate()) + "T" + chiffre(h.getHours()) + ":" + chiffre(h.getMinutes()); }; g(); i.addEventListener("change", async () => { if (!i.value) return; P.heure = i.value; P.depuis = performance.now(); await M().recharger(); }); l.append(i); return l; },
        tourner: () => bouton("↻ Tourner", () => M().tourner()), largeur: () => bouton(() => "↔ " + P.largeur + " pixels", () => M().largeur(tourner(T.largeurs || [360, 320, 700], P.largeur))), texte: () => bouton(() => "🔠 Texte : " + P.texte * 100 + " %", () => M().texteAgrandi(tourner([1, 1.5, 2], P.texte))), sombre: () => bouton(() => P.sombre ? "🌙 Sombre" : "☀️ Clair", () => M().sombre(!P.sombre)),
        yeux: () => bouton(() => "👁 Vue " + (P.vue || "nette"), () => { P.vue = tourner(["nette", "floue", "d'un daltonien"], P.vue || "nette"); C.f.style.filter = { floue: "blur(3px)", "d'un daltonien": "url(#tel-daltonien)" }[P.vue] || ""; if (P.vue === "d'un daltonien" && !document.getElementById("tel-daltonien")) { const s = el("div"); s.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="tel-daltonien" color-interpolation-filters="linearRGB"><feColorMatrix values="0.367 0.861 -0.228 0 0  0.280 0.673 0.047 0 0  -0.012 0.043 0.969 0 0  0 0 0 1 0"/></filter></svg>'; document.body.append(s.firstChild); } }),
        clavier: () => { const s = el("span", "tel-touches"), dit = () => ligne("dit", "⇥ " + (M().focus() || "(la barre du navigateur)")); s.append(bouton("⇥ Tab", async () => { await M().tab(); dit(); }), bouton("⏎ Entrée", () => M().presse("Enter")), bouton("Échap", () => M().presse("Escape"))); return s; },
        ecouter: () => bouton("🔊 Écouter la page", () => M().ecouter()), fermer: () => bouton("✕ Fermer et rouvrir", () => M().rouvrir()), installer: () => bouton(() => P.installe ? P.accueil ? "↩ Revenir au site" : "⌂ Écran d'accueil" : "➕ Installer", async () => { if (!P.installe) return installer(); if (P.accueil) return M().recharger(); accueil(); }), pousser: () => bouton("✉️ Envoyer une notification", () => M().pousser(T.message || { titre: "Roue Libre", texte: "Margaux arrive." }))
      };
      String(T.commandes || "").split(" ").filter(Boolean).forEach(c => z.append(K[c]())); C.surEtat = () => aJour.forEach(g => g()); return z;
    };
    P = C.P = neuf(); P.depuis = performance.now(); C.pret = Promise.resolve(C); mesurer(); return C;
  }
  return { cadre, clavier, tuile, contraste, lecture, annoncer, lettres, anneau, arrets, BASE, FOURNIS };
})();
