/* Le HTML, le CSS et le JavaScript des jeux : une vraie page, dans un cadre à part, qui ne va rien chercher sur Internet.
   Web.jouer(texte, largeurs, preuve) promet { sortie, arret, extrait, dit } : ce que la page écrit dans sa console, ce qui
   l'arrête, la ligne en cause, et le tout dit en français. preuve.essai interroge la page une fois qu'elle est là : c'est lui
   qui fait parler du HTML ou du CSS. Web.montrer(texte, preuve) rend la même page, à regarder.
   _verify_jeu.js ouvre ce fichier dans Chrome : l'élève voit ce qui a été prouvé. */
var Web = (function () {
  "use strict";
  const blanchir = s => s.replace(/[^\n]/g, " "), estPage = t => /^\s*</.test(t);
  const CHAINES = /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)/;
  const RIEN = { js: RegExp(CHAINES.source + "|\\/\\/[^\\n]*|\\/\\*[^]*?\\*\\/", "g"), css: RegExp(CHAINES.source + "|\\/\\*[^]*?\\*\\/", "g") };
  /* Sans ses commentaires, ligne pour ligne. Dans une page, chaque morceau a les siens. */
  const sans = (t, langue) => t.replace(RIEN[langue], (x, chaine) => chaine || blanchir(x));
  const relire = t => estPage(t) ? t.replace(/<!--[^]*?-->/g, blanchir).replace(/(<(script|style)\b[^>]*>)([^]*?)(<\/\2>)/gi, (x, a, nom, b, c) => a + sans(b, /style/i.test(nom) ? "css" : "js") + c) : sans(t, "js");

  /* ---------- 1. ce que le navigateur ne dit jamais ---------- */
  /* Il répare une page mal écrite sans prévenir. Ceci dit ce que dirait un validateur : ce qui n'est pas fermé, et qui vit chez qui. */
  const SEULES = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr|!doctype)$/, UNIQUES = /^(h1|main|title|head|body)$/;
  const CHEZ = { li: "ul ol", tr: "table thead tbody", td: "tr", th: "tr", thead: "table", tbody: "table", caption: "table", figcaption: "figure", option: "select" };
  const RIEN_QUE = { html: "head body", ul: "li", ol: "li", table: "tr caption thead tbody", thead: "tr", tbody: "tr", tr: "td th", select: "option" };
  const chevrons = noms => noms.split(" ").map(n => "<" + n + ">").join(" ou ");
  function balises(t) {
    const page = relire(t).replace(/(<(script|style)\b[^>]*>)([^]*?)(<\/\2>)/gi, (x, a, nom, b, c) => a + blanchir(b) + c), pile = [], vues = [], ids = [], visees = [];
    const faute = (i, dit) => ({ ligne: page.slice(0, i).split("\n").length, dit }), vide = page.search(/<\/?\s+[a-z]/i);
    if (vide >= 0) return faute(vide, "Pas d'espace après le premier chevron d'une balise.");
    let fini = 0, niveau = 0;
    for (const { 0: tout, 1: ferme, 2: brut, 3: attributs, 4: fin, index } of page.matchAll(/<(\/?)([a-z!][\w-]*)((?:[^"'<>]|"[^"]*"|'[^']*')*)(>?)/gi)) {
      const nom = brut.toLowerCase(), dans = (pile[pile.length - 1] || [""])[0], texte = page.slice(fini, index).trim(), attribut = n => (attributs.match(RegExp("\\s" + n + "\\s*=\\s*[\"']([^\"']*)")) || [])[1];
      fini = index + tout.length;
      if (texte && RIEN_QUE[dans]) return faute(index - page.slice(0, index).match(/\s*$/)[0].length, "« " + texte.slice(0, 30) + " » est posé directement dans <" + dans + ">, hors de " + chevrons(RIEN_QUE[dans]) + ".");
      if (!fin) return faute(index, "La balise <" + nom + "> n'est pas finie : il lui manque un chevron, ou un guillemet.");
      if (ferme) {
        if (SEULES.test(nom)) return faute(index, "<" + nom + "> n'entoure rien : elle ne se ferme pas.");
        if (!pile.length) return faute(index, tout + " ferme une balise que rien n'a ouverte.");
        if (dans !== nom) return faute(index, "On attend </" + dans + ">, et c'est " + tout + " qui arrive : la dernière ouverte se ferme la première.");
        pile.pop(); continue;
      }
      if (dans === nom && !/^(div|section|article|ul|ol)$/.test(nom)) return faute(index, "Un <" + nom + "> dans un <" + nom + "> : le premier n'est pas refermé. Il lui manque la barre, </" + nom + ">.");
      if (nom === "!doctype" && page.slice(0, index).trim()) return faute(index, "Cette ligne-là se met tout en haut, avant le reste.");
      if (RIEN_QUE[dans] && !RIEN_QUE[dans].split(" ").includes(nom)) return faute(index, "Directement dans <" + dans + ">, on ne met que " + chevrons(RIEN_QUE[dans]) + ".");
      if (CHEZ[nom] && !CHEZ[nom].split(" ").includes(dans)) return faute(index, "<" + nom + "> vit directement dans " + chevrons(CHEZ[nom]) + (dans ? ", pas dans <" + dans + ">." : "."));
      if (/^(title|meta|link)$/.test(nom) && vues.includes("html") && dans !== "head") return faute(index, "<" + nom + "> se range dans <head>, avec ce qui ne se voit pas.");
      if (/^(head|body)$/.test(nom) && vues.includes("html") && dans !== "html") return faute(index, "<" + nom + "> se met directement dans <html>.");
      if (UNIQUES.test(nom) && vues.includes(nom)) return faute(index, "Un deuxième <" + nom + "> : il n'en faut qu'un par page.");
      if (nom === "img" && attribut("alt") === undefined) return faute(index, "Une image sans alt : qui ne la voit pas ne saura rien d'elle.");
      if (/^h[1-6]$/.test(nom)) { if (niveau && +nom[1] > niveau + 1) return faute(index, "On saute un niveau : après <h" + niveau + ">, c'est <h" + (niveau + 1) + ">."); niveau = +nom[1]; }
      if (ids.includes(attribut("id"))) return faute(index, "Deux éléments ont l'id « " + attribut("id") + " » : un id ne sert qu'une fois.");
      if (attribut("id")) ids.push(attribut("id"));
      if (nom === "label" && attribut("for") !== undefined) visees.push([attribut("for"), index]);
      vues.push(nom);
      if (!SEULES.test(nom)) pile.push([nom, index]);
    }
    if (pile.length) return faute(pile[pile.length - 1][1], "<" + pile[pile.length - 1][0] + "> s'ouvre, et ne se referme jamais.");
    const perdue = visees.find(([id]) => !ids.includes(id));
    return perdue ? faute(perdue[1], "Cette étiquette vise « " + perdue[0] + " », et aucun champ ne porte cet id.") : null;
  }
  /* Une erreur de CSS ne se voit pas : le navigateur passe à la suite sans rien dire. */
  function regles(css) {
    const faute = (extrait, dit) => ({ extrait: extrait.trim().replace(/\s+/g, " "), dit }), pile = [];
    for (const [, bout, signe] of sans(css, "css").matchAll(/((?:"[^"]*"|'[^']*'|\((?:[^()]|\([^()]*\))*\)|[^{};])*?)([{};]|$)/g)) {
      const mots = bout.trim();
      if (signe === "{") {
        if (!mots) return faute("{", "Il manque le sélecteur, devant l'accolade : à qui parles-tu ?");
        if (mots[0] !== "@") try { document.querySelector(mots); } catch (e) { return faute(mots, "Ce sélecteur ne se lit pas."); }
        pile.push(mots); continue;
      }
      if (mots) {
        const [, nom, valeur] = mots.match(/^([\w-]+)\s*:\s*([^]*)$/) || [];
        if (!pile.length) return faute(mots, "Cette ligne n'est dans aucune accolade.");
        if (!nom) return faute(mots, "Une déclaration s'écrit avec deux-points : propriété: valeur;");
        const suite = valeur.match(/^([^\n]*)\n\s*[\w-]+\s*:/);
        if (suite) return faute(nom + ": " + suite[1], "Il manque le point-virgule à la fin de cette ligne.");
        if (!/^--/.test(nom) && !CSS.supports(nom, valeur)) return faute(mots, nom in document.documentElement.style ? "« " + nom + " » ne connaît pas la valeur « " + valeur + " »." : "Aucune propriété ne s'appelle « " + nom + " ».");
      }
      if (signe === "}" && !pile.pop()) return faute("}", "Une accolade se ferme sans s'être ouverte.");
    }
    return pile.length ? faute(pile.pop() + " {", "Cette accolade s'ouvre, et ne se referme jamais.") : null;
  }

  /* Ce que JavaScript répond, dans les trois familles de navigateurs. */
  const DIRE = [
    [/^sans fin/, () => "La boucle tourne sans fin : rien ne la fait sortir."],
    [/^(\S+) is not defined|^Can't find variable: (\S+)/, m => "JavaScript ne connaît pas « " + (m[1] || m[2]) + " ». Une faute de frappe, une variable jamais créée, ou un texte sans guillemets ?"],
    [/^Cannot access '(\S+)' before|^can't access lexical declaration '(\S+)'|uninitialized variable/, m => (m[1] || m[2] ? "« " + (m[1] || m[2]) + " »" : "Cette variable") + " n'est créée que plus bas : on ne peut pas s'en servir avant."],
    [/^Assignment to constant|invalid assignment to const|assign to readonly/, () => "Une const ne change jamais de valeur. Si elle doit évoluer, c'est let."],
    [/^Missing initializer in const|missing = in const|Unexpected token ';'.*const/, () => "Une const reçoit sa valeur tout de suite, sur la même ligne."],
    [/^Identifier '(\S+)' has already|redeclaration of \w+ (\S+)|Cannot declare .* twice: '(\S+)'/, m => "« " + (m[1] || m[2] || m[3]) + " » existe déjà. Pour changer sa valeur, pas de let ni de const devant."],
    [/^(?:Cannot (?:read|set) propert.* of (?:null|undefined) \((?:reading|setting) '(\S+)'\)|can't access property "(\S+)".*|.* is null|(?:null|undefined) is not an object \(evaluating '[^]*\.(\w+)[^\w.]*[^.]*'\)|.* is not an object.*)/, m => (m[1] || m[2] || m[3] ? "On demande « " + (m[1] || m[2] || m[3]) + " » à quelque chose qui n'existe pas. " : "On demande quelque chose à un élément qui n'existe pas. ") + "Le sélecteur n'a peut-être rien trouvé."],
    [/^(\S+?)\.addEventListener is not a function/, () => "On n'écoute qu'un élément à la fois : querySelector, pas querySelectorAll."],
    [/^(\S+) is not a function/, m => "« " + m[1] + " » n'est pas une fonction. Vérifie son nom, et ses majuscules."],
    [/^(.+) is not iterable|not a function or its return value is not iterable/, m => "On ne peut pas parcourir « " + (m[1] || "ceci") + " » : ce n'est pas un tableau."],
    [/appendChild/, () => "appendChild attend un élément, comme en fabrique createElement, pas du texte."],
    [/is not a valid selector|invalid or illegal string|did not match the expected pattern/, () => "Ce sélecteur ne se lit pas."],
    [/^Failed to fetch|NetworkError|Load failed/, () => "Le messager n'est jamais revenu, et rien n'attrape la panne."],
    [/await is only valid|await.*async/, () => "await n'a le droit d'être là que dans une fonction marquée async."],
    [/^missing \) after|expected '?\)|Expected '?\)/i, () => "Il manque une parenthèse fermante, ou un + entre deux morceaux."],
    [/^Unexpected end of input|^Unexpected end of script|^Unexpected EOF|^missing \} (?:after|in)|expected '?\}/i, () => "Quelque chose s'ouvre, et ne se referme jamais : compte les accolades et les parenthèses."],
    [/^Unexpected token '(.+?)'|expression, got '(.+?)'/, m => "« " + (m[1] || m[2]) + " » n'a rien à faire là. Relis ce qui le précède."],
    [/^Invalid or unexpected token|unterminated string|string literal contains an unescaped|Unexpected (?:string|number|identifier)|unexpected token: (?:identifier|string)|escape sequence/i, () => "JavaScript ne sait pas lire cette ligne : un guillemet, un + ou une virgule manque."],
    [/^Illegal return|return not in function|Return statements are only valid/, () => "return n'a de sens que dans une fonction."],
    [/^Invalid left-hand side|invalid assignment left-hand|Left side of assignment/, () => "À gauche d'un seul signe égal, il faut le nom d'une variable. Pour comparer, c'est trois signes égal."],
    [/JSON/, () => "Ce texte n'est pas du JSON : les noms et les textes s'y mettent entre guillemets doubles."],
    [/^Maximum call stack|too much recursion/, () => "La fonction s'appelle elle-même, sans jamais s'arrêter."],
    [/./, m => "Le script s'arrête : « " + m.input + " »."]
  ];
  const traduire = brut => { for (const [motif, dire] of DIRE) { const m = brut.match(motif); if (m) return dire(m); } };

  /* ---------- 2. la page ---------- */
  /* Une boucle sans fin figerait tout : chaque tour demande la permission. */
  function compter(js) {
    let r = "", i = 0; const T = "__tour()&&(", ouvertes = [];
    for (const m of js.matchAll(RegExp(CHAINES.source + "|\\/\\/[^\\n]*|\\/\\*[^]*?\\*\\/|\\b(for|while)\\s*\\(|[();]", "g"))) {
      const x = m[0], fin = m.index + x.length, avant = js.slice(i, m.index), o = ouvertes[ouvertes.length - 1];
      let ajout = x;
      if (m[2]) { ouvertes.push({ mot: m[2], n: 0 }); if (m[2] === "while") ajout += T; }
      else if (x === "(") ouvertes.push({});
      else if (x === ")") { ouvertes.pop(); if (o && (o.mot === "while" || o.n === 1)) ajout = ")" + x; }
      else if (x === ";" && o && o.mot === "for") { o.n++; ajout = o.n === 1 ? ";" + T + (/^\s*;/.test(js.slice(fin)) ? "true" : "") : ")" + x; }
      r += avant + ajout; i = fin;
    }
    return r + js.slice(i);
  }
  /* Chaque script dit son numéro en partant : une panne ne donne qu'une ligne, comptée depuis le début du sien. */
  const scripts = page => { let n = 0; return page.replace(/(<script\b[^>]*>)([^]*?)(<\/script>)/gi, (x, a, js, c) => a + "__bloc=" + n++ + ";" + compter(js) + c); };
  function ligneEnCause(page, debut, { ligne, bloc = -1, question, brut }) {
    if (question && ligne < 2) return question;
    const siens = [...page.matchAll(/<script\b[^>]*>([^]*?)<\/script>/gi)].map(m => m[1].split("\n")), k = /SyntaxError/.test(brut) && !question ? bloc + 1 : bloc;
    return (ligne > debut ? page.split("\n")[ligne - debut] : (siens[k] || [])[ligne - 1]) || "";
  }

  /* Ce qui tourne dans le cadre : écouter la console et les pannes, poser les questions une à une, tout rendre à la fin. */
  function harnais(ESSAI, RESEAU) {
    const sortie = [], dehors = parent, rendre = m => dehors.postMessage(m, "*");
    window.parent = null; ["localStorage", "sessionStorage"].forEach(n => Object.defineProperty(window, n, { value: null }));       // ce qu'on écrit ici ne touche pas à la leçon
    const pause = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0); });       // un setTimeout serait ralenti dans un cadre que personne ne voit
    let panne, tours = 0, question;
    const dire = x => typeof x === "string" ? x : x instanceof Element ? "<" + x.tagName.toLowerCase() + ">" : x && typeof x === "object" ? JSON.stringify(x) : String(x);
    console.log = (...x) => { sortie.push(x.map(dire).join(" ")); };
    window.__tour = () => { if (++tours > 1e6) throw new Error("sans fin"); return true; };
    const tomber = (brut, ligne) => { panne = panne || { arret: String(brut).replace(/^.*'Document': /, "").replace(/^Uncaught /, "").replace(/^(\w*Error: )+/, ""), ligne, question, brut, bloc: window.__bloc }; };
    window.onerror = (brut, f, ligne) => { tomber(brut, ligne); return true; };
    window.onunhandledrejection = e => { e.preventDefault(); tomber((e.reason || {}).message || e.reason); };
    window.$ = s => document.querySelector(s) || document.createElement("i");                 // une question ne tombe pas sur ce qui manque
    window.$$ = s => [...document.querySelectorAll(s)];
    window.fetch = async url => {
      const r = RESEAU[url], perdu = r === undefined ? 404 : typeof r === "number" && r;
      if (r === null) throw new TypeError("Failed to fetch");
      return { ok: !perdu, status: perdu || 200, json: async () => { if (perdu) throw new SyntaxError("JSON"); return JSON.parse(JSON.stringify(r)); } };
    };
    /* On ne sort pas du cadre : un lien suivi, un formulaire envoyé se racontent. */
    const sortir = (e, quoi) => { if (!e.defaultPrevented) { e.preventDefault(); sortie.push(quoi); } };
    addEventListener("click", e => { const a = e.target.closest && e.target.closest("a"); if (a && a.hasAttribute("href") && !/^#/.test(a.getAttribute("href"))) sortir(e, "→ " + a.getAttribute("href")); });
    addEventListener("submit", e => sortir(e, "↻ envoyé : la page se recharge"));
    if (ESSAI.length) addEventListener("invalid", e => sortir(e, "✋ envoi bloqué : " + (e.target.name || e.target.id)), true);       // sans la bulle du navigateur, que personne ne verrait
    addEventListener("load", async () => {
      do await pause(); while (!innerWidth && performance.now() < 2000);                     // un cadre isolé apprend sa largeur un peu après
      for (question of ESSAI) { const s = document.createElement("script"); s.textContent = question; document.head.append(s); s.remove(); await pause(); }
      await pause();
      rendre(Object.assign({ sortie: sortie.join("\n"), titre: document.title, haut: Math.ceil(document.documentElement.getBoundingClientRect().height) }, panne));
    });
  }
  const REGLES = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; img-src data:; form-action \'none\'">';
  const json = x => JSON.stringify(x).replace(/</g, "\\u003c");
  /* Une feuille ou un script à part se glissent à la place de leur lien : le cadre ne va rien chercher dehors. */
  const relier = (t, fichiers = {}) => t.replace(/<link\b[^>]*>/gi, x => { const f = fichiers[(x.match(/\bhref="([^"]*)"/) || [])[1]]; return f !== undefined && /\brel="stylesheet"/.test(x) ? "<style>" + f + "</style>" : x; })
    .replace(/<script\b[^>]*\bsrc="([^"]*)"[^>]*><\/script>/gi, (x, f) => fichiers[f] === undefined ? x : "<script>" + fichiers[f] + "</script>");
  const entiere = (t, { fichiers } = {}) => relier(estPage(t) ? t : "<script>" + t + "</script>", fichiers);
  function cadre(page, essai, reseau) {
    const c = document.createElement("iframe"), tete = "<!DOCTYPE html>" + REGLES + "<script>(" + harnais + ")(" + json(essai || []) + ", " + json(reseau || {}) + ")</script>";
    c.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms");
    c.ecrire = () => {                                                                         // écrite, plutôt que donnée à srcdoc : là, Safari tait les erreurs
      const d = c.contentDocument, tout = tete + scripts(page);
      if (d) { d.open(); d.write(tout); d.close(); } else c.srcdoc = tout;
    };
    c.debut = tete.split("\n").length;                                                         // la page commence sur la dernière ligne de sa tête
    return c;
  }
  const attendre = (c, ms) => new Promise(ok => {
    const recu = e => { if (e.source === c.contentWindow) finir(e.data); }, finir = r => { removeEventListener("message", recu); clearTimeout(tard); ok(r); }, tard = setTimeout(finir, ms, { sortie: "", arret: "muet" });
    addEventListener("message", recu);
  });

  function relu(texte, preuve = {}) {                                                          // ce qu'on voit sans rien lancer
    const b = estPage(texte) && balises(texte);
    if (b) return Object.assign(b, { extrait: texte.split("\n")[b.ligne - 1].trim() });
    for (const [, css] of entiere(texte, preuve).matchAll(/<style\b[^>]*>([^]*?)<\/style>/gi)) { const f = regles(css); if (f) return f; }
    return null;
  }
  /* largeurs : une par ligne ; la page est jouée à chacune. */
  async function jouer(texte, largeurs, preuve = {}) {
    const faute = relu(texte, preuve), page = entiere(texte, preuve), tout = [];
    if (faute) return Object.assign({ sortie: "", erreur: faute.dit }, faute);
    for (const l of String(largeurs || 640).split("\n")) {
      const c = cadre(page, preuve.essai, preuve.reseau);
      const fini = attendre(c, 5000), coin = document.createElement("div");
      c.style.cssText = "width:" + l + "px;height:480px;border:0"; c.tabIndex = -1; coin.setAttribute("aria-hidden", "true");
      coin.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none";       // dans un coin de l'écran, sans rien montrer
      coin.append(c); document.body.append(coin); c.ecrire();
      const r = await fini;
      coin.remove();
      tout.push(r.sortie);
      if (r.arret) return { sortie: tout.join("\n"), arret: r.arret, dit: r.arret === "muet" ? "La page ne répond plus." : traduire(r.arret), extrait: ligneEnCause(page, c.debut, r).trim().slice(0, 120) };
    }
    return { sortie: tout.join("\n"), arret: "" };
  }
  function montrer(texte, preuve, images = {}) {
    const c = cadre(entiere(texte, preuve).replace(/(<img\b[^>]*\bsrc=")([^"]*)"/gi, (x, a, f) => a + (images[f] || f) + '"'), [], (preuve || {}).reseau);
    setTimeout(c.ecrire);                                                                      // une fois posée dans la leçon
    attendre(c, 5000).then(r => { if (r.haut) c.style.height = Math.min(Math.max(r.haut, 60), 340) + "px"; if (r.titre) onglet.textContent = r.titre; });
    const f = document.createElement("div"), onglet = document.createElement("span");
    f.className = "jeu-fenetre"; onglet.textContent = "sans titre"; c.title = "Ce que montre ta page"; f.append(onglet, c);
    return f;
  }
  return { jouer, montrer, relire, estPage, compter, balises, relu, traduire };
})();
if (typeof module !== "undefined") module.exports = Web;
