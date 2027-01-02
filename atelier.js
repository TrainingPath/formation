/* L'atelier : du code à écrire, dans un ou plusieurs fichiers, et l'écran qu'il dessine pour de vrai, dans un cadre à part.
   La page agit sur cet écran comme une personne (toucher un bouton, remplir un champ, lire) et dit ce qui marche.
     Atelier.poser({ depart: { "app.ts": "…" }, lecture: ["jeux.ts"], adresse: true, serveur: { jeux: […] }, buts: [[dit, async e => …], …] }, garde)
     appareil: { position: [50.5, 4], refus: 1, delai: 200 } : une position d'essai, pour une application Angular. telephone: { … } : des pages, dans un téléphone (telephone.js). java: true : des classes Java, et ce que Main affiche (java.js). nosql: { … } : des ordres pour MongoDB et Redis, ou une application qui leur parle (nosql.js). kube: { … } : des objets Kubernetes et un terminal (kube.js). audit: { … } : un site, son serveur et un terminal (audit.js). enquete: { … } : des traces à fouiller, dans un terminal (enquete.js). guet: { … } : des outils en Python, dans un terminal (guet.js).
     { tests: true, pannes: [[fichier, cherché, remplacé, dit], …] } : l'élève écrit des tests. Ils doivent passer sur le vrai code, et échouer sur chaque panne.
     Atelier.eprouver(atelier, fichiers) : les mêmes essais sans rien montrer, pour les contrôles du site.
   Le vrai Angular (angular.js, 1,7 Mo) n'est chargé qu'au premier lancement, et vient du site lui-même : ça marche sans connexion. */
var Atelier = (function () {
  "use strict";
  const ICI = document.currentScript.src.replace(/[^/]*$/, "");
  const el = (nom, classe, texte) => { const e = document.createElement(nom); if (classe) e.className = classe; if (texte !== undefined) e.textContent = texte; return e; };
  const net = s => String(s).replace(/\s+/g, " ").trim(), dodo = (ms, minuteur = setTimeout) => new Promise(r => minuteur(() => sauter(r), ms));
  /* Safari ralentit à une seconde une chaîne de minuteurs qui change un écran hors de vue : repartir d'un message coupe la chaîne. */
  const sauter = f => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); f(); }; c.port2.postMessage(0); };

  /* ---------- les erreurs, dites en français sous le message d'origine ---------- */
  const AIDES = [
    [/NG0?304: '([^']+)' is not a known element/, m => "Angular ne connaît pas <" + m[1] + ">. Sa classe est-elle dans « imports » du composant qui s'en sert ? Son « selector » s'écrit-il exactement pareil ?"],
    [/NG0?303: Can't bind to '([^']+)' since it isn't a known property of '([^']+)'/, m => "<" + m[2] + "> n'a pas de propriété « " + m[1] + " ». Est-elle bien écrite, déclarée avec input() dans la classe, et la classe est-elle dans « imports » ?"],
    [/NG0?201: No provider found for `?(\w+)|No provider for (\w+)/, m => "Personne ne fournit « " + (m[1] || m[2]) + " ». Il manque @Injectable({ providedIn: \"root\" }) sur le service, ou une ligne dans « providers »."],
    [/NG0?203/, () => "inject() ne marche que pendant la création du composant : écris-le dans une propriété de la classe, pas dans une méthode."],
    [/NG0?950/, () => "Un input.required() est lu, mais le parent ne lui a rien donné. Dans son modèle, ajoute [nom]=\"valeur\"."],
    [/NG0?951/, () => "viewChild.required() n'a rien trouvé : l'élément n'est pas encore dessiné, ou son nom ne correspond pas."],
    [/NG0?600/, () => "Un signal a été modifié pendant l'affichage ou dans un computed(), ce qui est interdit : modifie-le dans une méthode appelée par un clic."],
    [/NG0?2008/, () => "Ce fichier n'existe pas ici : vérifie son nom."],
    [/NG0?5104|did not match any elements/, () => "La page contient <app-root>. Le « selector » de App doit être \"app-root\"."],
    [/NG0?4002|Cannot match any routes/, () => "Aucune route ne correspond à cette adresse : regarde les « path » de tes routes. Ils s'écrivent sans barre au début."],
    [/NG0?302|The pipe '(\w+)' could not be found/, () => "Ce pipe n'est pas connu du composant : ajoute sa classe dans « imports »."],
    [/Unexpected closing tag "([^"]+)"/, m => "Une balise </" + m[1] + "> ferme quelque chose qui n'est pas ouvert, ou une autre balise n'est pas refermée avant elle."],
    [/Unexpected closing block/, () => "Une accolade fermante est seule. Il manque la deuxième accolade d'un {{ … }}, ou l'ouverture d'un bloc @if, @for ou @switch."],
    [/Unclosed block|Incomplete block/, () => "Un bloc @if, @for ou @switch n'est pas refermé : il lui manque son accolade."],
    [/Unclosed element|has no closing tag/i, () => "Une balise n'est pas refermée."],
    [/@for loop must have a "track" expression/, () => "@for demande toujours « track » : @for (jeu of jeux(); track jeu.id)."],
    [/Parser Error|Unexpected character|Missing expected/, () => "Une expression du modèle est mal écrite : regarde l'endroit que montre le message."],
    [/Unexpected token[^(]*\((\d+):(\d+)\)/, m => "Une faute de frappe vers la ligne " + m[1] + " : une accolade, une parenthèse, une virgule ou un guillemet en trop ou en moins."],
    [/\((\d+):(\d+)\)/, m => "Regarde la ligne " + m[1] + ", et celle d'avant."],
    [/Cannot find module '([^']+)'/, m => "« " + m[1] + " » n'est pas un fichier de cet exercice, ni une bibliothèque qu'il connaît. Un fichier du projet commence par ./ et s'écrit sans .ts."],
    [/^(?:ReferenceError: )?(\w+) is not defined/, m => "« " + m[1] + " » n'est ni déclaré ni importé. Regarde les lignes import, en haut du fichier."],
    [/ctx\.([\w.]+) is not a function/, m => "Le modèle appelle " + m[1] + "(), que la classe n'a pas, ou qui n'est pas une fonction. Un signal se lit avec des parenthèses, une valeur ordinaire sans."],
    [/(\S+) is not a function/, m => "« " + m[1] + " » n'est pas une fonction. Un signal se lit avec des parenthèses, une valeur ordinaire sans."],
    [/Cannot read propert(?:y|ies) (?:of )?(?:undefined|null)/, () => "On cherche une propriété dans quelque chose qui n'existe pas encore : la donnée est-elle arrivée ?"],
    [/n'exporte pas/, () => "La classe doit s'écrire « export class App »."]
  ];
  const aider = (m, page) => { if (page) return Web.traduire(m.replace(/^[\w.-]+, ligne \d+ : |^sw\.js : /, "").replace(/^\w*Error: /, "")).replace(/^Le script s'arrête : .*/, ""); const t = AIDES.find(([r]) => r.test(m)), ou = m.match(/\/(\w+)\/template\.html@(\d+)/); return (t ? t[1](m.match(t[0])) : "") + (ou ? " C'est dans le modèle de " + ou[1] + ", à la ligne " + (+ou[2] + 1) + "." : ""); };
  const court = m => net(String(m).replace(/^Uncaught (\(in promise\) )?/, "").replace(/\s*Find more at https?:\S+/g, "").replace(/^(ERROR|Error:)\s+/, "").replace(/^Error transforming [^:]+: /, "").split(/\n\s*at |\n\nIf /)[0]).slice(0, 420);

  /* ---------- un petit serveur, pour les leçons qui demandent des données ----------
     { jeux: [{ id: 1, … }] } répond à GET /api/jeux, GET /api/jeux/1, POST, PUT, PATCH et DELETE, comme un vrai. Réglages : panne (un code
     d'erreur), delai, jeton (exigé dans Authorization, partout ou pour les « proteges »), comptes (POST /api/connexion donne alors le jeton), unique (le champ qui ne
     peut pas se répéter), pages (la taille d'une page : la liste arrive alors comme Spring Data la donne, { content, page }). */
  function serveur(donnees) {
    const D = JSON.parse(JSON.stringify(donnees)), journal = [], S = { donnees: D, journal, panne: 0, delai: 40 };
    S.fetch = async (demande, options) => {
      const r = typeof demande === "string" || demande instanceof URL ? { url: String(demande), method: (options && options.method) || "GET" } : demande, u = new URL(r.url, "http://localhost:4200"), corps = typeof demande === "string" ? options && options.body : demande.method === "GET" ? "" : await demande.text();
      const entetes = new Headers((options && options.headers) || demande.headers || {}), [, api, nom, id] = u.pathname.split("/"), methode = r.method.toUpperCase();
      journal.push({ ligne: methode + " " + u.pathname + u.search, corps: corps ? String(corps) : "", autorisation: entetes.get("Authorization") || "" });
      await dodo(S.delai);
      const rendre = (code, quoi) => new Response(code === 204 ? null : JSON.stringify(quoi), { status: code, statusText: { 200: "OK", 201: "Created", 204: "No Content", 400: "Bad Request", 401: "Unauthorized", 404: "Not Found", 409: "Conflict", 500: "Internal Server Error" }[code], headers: { "Content-Type": "application/json", Date: (S.maintenant ? S.maintenant() : new Date()).toUTCString() } });
      if (S.panne) return rendre(S.panne, { message: "Panne simulée" });
      if (S.comptes && methode === "POST" && u.pathname === "/api/connexion") { let c = {}; try { c = JSON.parse(corps); } catch (e) { /* un corps illisible ne connecte personne */ } return S.comptes[c.nom] && S.comptes[c.nom] === c.code ? rendre(200, { jeton: S.jeton, prenom: c.nom }) : rendre(401, { message: "Nom ou code inconnu" }); }
      const L = api === "api" && D[nom], i = L ? L.findIndex(x => String(x.id) === id) : -1;
      if (L && methode === "GET" && id === "proches") return proches(L, u.searchParams, rendre);                 // « autour de moi », comme la requête SQL de la leçon 16 du cours téléphone
      if (L && methode === "GET" && id === "maintenant") { const m = S.maintenant ? S.maintenant() : new Date(); return rendre(200, L.filter(g => new Date(g.de) <= m && m < new Date(g.a))); }
      if (!L || (id && i < 0)) return rendre(404, { message: "Rien à cette adresse" });
      if (S.jeton && (!S.proteges || S.proteges.includes(nom)) && entetes.get("Authorization") !== "Bearer " + S.jeton) return rendre(401, { message: "Il faut se connecter" });
      if (methode === "GET" && id) return rendre(200, L[i]);
      if (methode === "GET") {
        const lus = L.filter(x => [...u.searchParams].every(([k, v]) => S.pages && k === "page" || (k === "q" ? Object.values(x).some(y => String(y).toLowerCase().includes(v.toLowerCase())) : String(x[k]) === v))), n = +u.searchParams.get("page") || 0;
        return rendre(200, S.pages ? { content: lus.slice(n * S.pages, (n + 1) * S.pages), page: { size: S.pages, number: n, totalElements: lus.length, totalPages: Math.ceil(lus.length / S.pages) } } : lus);
      }
      let b = {}; try { b = corps ? JSON.parse(corps) : {}; } catch (e) { return rendre(400, { message: "Le corps n'est pas du JSON" }); }
      if (methode === "POST" && S.unique && L.some(y => y[S.unique] === b[S.unique])) return rendre(409, { message: "Déjà pris" });
      if (methode === "POST") { const neuf = { ...b, id: Math.max(0, ...L.map(x => +x.id || 0)) + 1 }; L.push(neuf); return rendre(201, neuf); }
      if (methode === "PUT" || methode === "PATCH") { L[i] = { ...(methode === "PATCH" ? L[i] : {}), ...b, id: L[i].id }; return rendre(200, L[i]); }
      if (methode === "DELETE") { L.splice(i, 1); return rendre(204); }
      return rendre(400, { message: "Méthode inconnue" });
    };
    return S;
  }

  function proches(L, q, rendre) {
    const lat = Number(q.get("lat") ?? NaN), lon = Number(q.get("lon") ?? NaN), rayon = Number(q.get("rayon") ?? 5000), rad = d => d * Math.PI / 180; if (!(Math.abs(lat) <= 90 && Math.abs(lon) <= 180 && rayon <= 50000)) return rendre(400, { message: "lat, lon ou rayon invalide" });
    const metres = x => Math.round(2 * 6370986 * Math.asin(Math.sqrt(Math.sin(rad(x.lat - lat) / 2) ** 2 + Math.cos(rad(lat)) * Math.cos(rad(x.lat)) * Math.sin(rad(x.lon - lon) / 2) ** 2)));
    return rendre(200, L.map(x => ({ ...x, metres: metres(x) })).filter(x => x.metres <= rayon).sort((a, b) => a.metres - b.metres).slice(0, 20));
  }

  /* Ceux qui ont leur propre ouvrier, et jugent eux-mêmes. */
  const ouvrierDe = x => x.nosql ? NoSql : x.kube ? Kube : x.audit ? Audit : x.enquete ? Enquete : x.guet ? Guet : null;

  /* ---------- le cadre où l'application vit ---------- */
  const STYLE = "body{font:16px/1.5 system-ui,sans-serif;margin:14px;color:#1c2333;background:#fff}button,input,select,textarea{font:inherit;margin:2px 8px 2px 0}button{padding:4px 12px}a{color:#0b57a4}a:has(+a){margin-right:14px}img{max-width:100%}h1,h2,h3{margin:.4em 0;line-height:1.25}h1{font-size:1.8rem}h2{font-size:1.4rem}";
  function cadre(boite, x) {
    if (x.java) return Java.cadre(boite, x);
    if (ouvrierDe(x)) return ouvrierDe(x).cadre(boite, x);
    if (x.telephone) return Telephone.cadre(boite, x, { dodo, serveur });                                    // des pages ordinaires, dans un téléphone d'essai
    const f = el("iframe", "at-cadre"); f.title = "L'écran de ton application"; f.setAttribute("sandbox", "allow-scripts allow-same-origin allow-modals allow-forms");
    const C = { f, lignes: [], erreurs: [], serveur: null, surLigne: () => {}, surAdresse: () => {} }, minuteurs = new Set();
    f.srcdoc = '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><style>' + STYLE + "</style></head><body><app-root></app-root></body></html>";
    const ligne = (genre, m) => { const l = { genre, texte: m }; C.lignes.push(l); if (genre === "erreur") C.erreurs.push(m); C.surLigne(l); };
    const dire = v => typeof v === "string" ? v : v instanceof C.W.Error || v instanceof Error ? v.message || String(v) : (() => { try { return typeof v === "object" && v !== null ? JSON.stringify(v) : String(v); } catch (e) { return String(v); } })();
    C.pret = new Promise((oui, non) => f.addEventListener("load", () => {
      const W = C.W = f.contentWindow, vraiTimeout = W.setTimeout.bind(W);
      for (const [n, g] of [["log", "dit"], ["info", "dit"], ["warn", "attention"], ["error", "erreur"]]) W.console[n] = (...a) => { const m = a.map(dire).join(" "); if (n === "error" || !/development mode|NG0?912|HMR/i.test(m)) ligne(g, n === "error" ? court(m) : m.slice(0, 600)); };
      W.addEventListener("error", e => { ligne("erreur", court(e.message)); e.preventDefault(); });
      W.addEventListener("unhandledrejection", e => { ligne("erreur", court(dire(e.reason))); e.preventDefault(); });
      for (const [poser, oter] of [["setTimeout", "clearTimeout"], ["setInterval", "clearInterval"]]) { const v = W[poser].bind(W), c = W[oter].bind(W); W[poser] = (g, ms, ...a) => { const n = v(g, ms, ...a); minuteurs.add([c, n]); return n; }; }
      W.addEventListener("click", e => { const a = e.target.closest && e.target.closest("a[href]"); if (a && !e.defaultPrevented && !/^(#|tel:|mailto:|sms:)/.test(a.getAttribute("href"))) { e.preventDefault(); ligne("attention", "Ce lien rechargerait toute la page : " + a.getAttribute("href")); } });
      W.addEventListener("submit", e => { if (!e.defaultPrevented) { e.preventDefault(); ligne("attention", "Cet envoi rechargerait toute la page : le formulaire n'est relié à aucune méthode."); } });
      if (x.appareil) Object.defineProperty(W.navigator, "geolocation", { configurable: true, value: { getCurrentPosition: (ok, non = () => {}) => { const a = C.appareil; a.demandes++; vraiTimeout(() => a.refus ? non({ code: a.refus, message: "User denied Geolocation" }) : ok({ coords: { latitude: a.position[0], longitude: a.position[1], accuracy: 20 }, timestamp: Date.now() }), a.delai); } } });       // une position d'essai, pour Angular aussi
      W.fetch = (d, o) => C.serveur ? C.serveur.fetch(d, o) : Promise.reject(new W.TypeError("Failed to fetch"));
      const s = W.document.createElement("script"); s.src = ICI + "angular.js"; s.onload = () => { W.NG.minuteur = vraiTimeout; oui(C); }; s.onerror = () => non(new Error("Le fichier angular.js n'a pas pu être chargé.")); W.document.head.append(s);
    }, { once: true }));
    boite.append(f);

    C.lancer = async (fichiers, depart, garder) => {
      await C.pret; const W = C.W, d = W.document; if (x.appareil) C.appareil = { demandes: 0, delai: 40, ...x.appareil };
      W.NG.arreter(); minuteurs.forEach(([c, n]) => c(n)); minuteurs.clear(); C.lignes.length = C.erreurs.length = 0; if (!garder || !C.serveur) C.serveur = x.serveur ? Object.assign(serveur(x.serveur), x.reglages) : null; if (!garder) try { W.localStorage.removeItem("atelier"); } catch (e) { /* stockage refusé */ }
      d.querySelectorAll("head style:not(:first-of-type)").forEach(e => e.remove()); d.body.innerHTML = "<app-root></app-root>"; d.title = "";
      if (x.tests) { C.rapport = null; try { C.rapport = await W.NG.tester(fichiers); } catch (e) { ligne("erreur", court(e.message || e)); } rapporter(d, C.rapport); return !!C.rapport; }
      try { await W.NG.lancer(fichiers, depart || x.depart_adresse || "/"); W.NG.suivre(C.surAdresse); } catch (e) { ligne("erreur", court(e.message || e)); return false; }
      if (/\[(Input |Computed|Model )?Signal[:\]]|\[Computed[:\]]/.test(d.body.innerText)) ligne("attention", "« [Signal: …] » à l'écran : il manque les parenthèses. Un signal se lit en l'appelant, {{ nom() }}.");
      return true;
    };
    C.hauteur = () => { const d = C.W.document; f.style.height = "0"; const h = Math.min(560, Math.max(120, d.documentElement.scrollHeight + 6)); f.style.height = h + "px"; };
    C.calme = async () => { for (let i = 0; i < 3; i++) { await C.W.NG.calme(); await dodo(0, C.W.NG.minuteur); } }; C.adresse = () => C.W.NG.adresse(); C.aller = u => C.W.NG.aller(u);
    return C;
  }

  /* Le rapport des tests, une ligne par test, comme dans un terminal. */
  function rapporter(d, R) {
    d.body.replaceChildren(...(R || []).flatMap(t => [Object.assign(d.createElement("p"), { textContent: (t.ok ? "✓ " : "✗ ") + t.nom, style: "margin:3px 0;font-weight:600;color:" + (t.ok ? "#15703a" : "#a01818") }), ...(t.ok ? [] : [Object.assign(d.createElement("p"), { textContent: court(t.message), style: "margin:0 0 8px 20px;font:14px/1.45 ui-monospace,Consolas,monospace" })])]));
    const bons = (R || []).filter(t => t.ok).length; d.body.append(Object.assign(d.createElement("p"), { textContent: !R ? "Les tests ne se lancent pas." : !R.length ? "Aucun test pour l'instant." : bons + " réussi" + (bons > 1 ? "s" : "") + " sur " + R.length, style: "margin:10px 0 0;font-weight:700" }));
  }

  /* ---------- la main : ce qu'une personne ferait devant l'écran ---------- */
  function main(C, fichiers) {
    const tous = s => [...C.W.document.body.querySelectorAll(s)], visible = e => e.getClientRects().length > 0, nom = e => net(e.getAttribute("aria-label") || e.innerText || e.value || e.title || "");
    const calme = C.calme;
    const css = s => { try { return C.W.document.body.querySelector(s); } catch (e) { return null; } };
    const cible = (c, quoi, dit) => { if (typeof c !== "string") return c; const L = tous(quoi).filter(visible), e = L.find(y => nom(y) === c) || L.find(y => nom(y).includes(c)) || css(c); if (!e) throw new Error("rien à l'écran : " + dit + " « " + c + " »"); return e; };
    const champ = c => { if (typeof c !== "string") return c; const l = tous("label").find(y => net(y.innerText).replace(/\s*[:*]$/, "") === c) || tous("label").find(y => net(y.innerText).includes(c)), e = (l && (l.control || l.querySelector("input,select,textarea"))) || tous("input,select,textarea").find(y => y.getAttribute("aria-label") === c || y.placeholder === c) || css(c); if (!e) throw new Error("rien à l'écran : le champ « " + c + " »"); return e; };
    const envoyer = (e, ...types) => types.forEach(t => e.dispatchEvent(new C.W.Event(t, { bubbles: true, cancelable: true })));
    const M = {
      get W() { return C.W; }, get D() { return C.W.document; }, get appareil() { return C.appareil; }, C, calme, tous, un: css, console: () => C.lignes.map(l => l.texte), serveur: C.serveur, journal: () => C.serveur ? C.serveur.journal.map(l => l.ligne) : [], attendre: async ms => { await dodo(ms / (C.vitesse || 1)); await calme(); },
      texte: s => { const e = s ? css(s) : C.W.document.body; return e ? net(e.innerText) : ""; }, voit: t => net(C.W.document.body.innerText).includes(t), code: f => (fichiers[f] || "").replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, "").replace(/(^|\s)\/\/.*$/gm, "$1"),
      bouton: t => cible(t, "button,[role=button]", "le bouton"), champ, cible: c => cible(c, "button,a,summary,input,select,textarea,label,[role=button],img,h1,h2,h3,p,li", "« à voir »"), adresse: () => C.adresse(),
      clic: async c => { const e = cible(c, "button,a,summary,[role=button],[role=tab],label,option", "« à toucher »"); if (e.disabled) throw new Error("« " + (nom(e) || c) + " » est grisé"); if (e.focus) e.focus(); e.click(); await calme(); },
      taper: (c, v) => { const e = champ(c); if (e.disabled || e.readOnly) throw new Error("le champ « " + c + " » est bloqué"); e.focus(); e.value = v; envoyer(e, "input", "change"); },   // sans attendre la suite
      ecrire: async (c, v) => { M.taper(c, v); await calme(); },
      quitter: async c => { const e = champ(c); e.focus(); e.blur(); e.dispatchEvent(new C.W.FocusEvent("blur")); e.dispatchEvent(new C.W.FocusEvent("focusout", { bubbles: true })); await calme(); },
      choisir: async (c, v) => { const e = champ(c), o = [...e.options].find(y => net(y.text) === v || y.value === v); if (!o) throw new Error("pas de choix « " + v + " » dans « " + c + " »"); e.value = o.value; o.selected = true; envoyer(e, "input", "change"); await calme(); },
      cocher: async (c, oui = true) => { const e = champ(c); if (e.checked !== oui) { e.click(); await calme(); } },
      touche: async (c, t) => { const e = champ(c); e.focus(); e.dispatchEvent(new C.W.KeyboardEvent("keydown", { key: t, bubbles: true, cancelable: true })); e.dispatchEvent(new C.W.KeyboardEvent("keyup", { key: t, bubbles: true, cancelable: true })); if (t === "Enter" && e.form) { const b = e.form.querySelector("button:not([type=button]),input[type=submit]"); if (b && !b.disabled) b.click(); } await calme(); },
      aller: async u => { await C.aller(u); await calme(); },
      recharger: async () => { if (!await C.lancer(fichiers, C.adresse(), true)) throw new Error("l'application ne redémarre pas"); await calme(); }
    };
    return C.mains ? Object.assign(M, C.mains(M, champ)) : M;
  }

  /* Chaque but repart d'une application neuve : l'un ne peut pas gâcher l'autre. */
  async function essayer(C, x, fichiers) {
    const points = [];
    for (const [dit, vrai] of x.buts) {
      let ok = false, raison = "";
      if (await C.lancer(fichiers)) { try { if (x.telephone) await C.calme(); ok = !!await vrai(main(C, fichiers)); } catch (e) { raison = e.message; } if (C.erreurs.length && ok) { ok = false; raison = "la console signale une erreur"; } } else raison = "l'application ne démarre pas";
      points.push([dit + (raison ? " (" + raison + ")" : ""), ok, raison]);
      if (/ne démarre pas/.test(raison)) break;
    }
    return points;
  }
  /* Un bon jeu de tests passe sur le vrai code, et voit chaque panne qu'on y glisse. */
  async function essayerTests(C, x, fichiers) {
    const ok = await C.lancer(fichiers), R = C.rapport || [], tous = ok && R.length > 0 && R.every(t => t.ok), points = [["Tes tests passent sur le vrai code (" + R.length + " test" + (R.length > 1 ? "s" : "") + ")" + (ok ? "" : " (ils ne se lancent pas)"), tous]];
    for (const [f, de, vers, dit] of x.pannes) points.push(["Ils voient la panne : " + dit, tous && await C.lancer({ ...fichiers, [f]: fichiers[f].replace(de, () => vers) }) && C.rapport.some(t => !t.ok)]);
    return points;
  }
  async function juger(C, x, F) {
    if (x.java) { const r = x.buts ? await Java.essayer(F, x.buts) : { points: [] }; return r.premier ? [["ton programme ne démarre pas encore : Java bute sur la ligne " + r.premier.ligne + " de " + r.premier.fichier, false]] : r.points; }
    if (ouvrierDe(x)) return x.buts ? (await ouvrierDe(x).essayer(F, x)).points : [];
    C.vitesse = x.telephone ? 25 : 1; C.muet = true;                                                           // au téléphone, une attente de cinq secondes n'en prend qu'un cinquième
    try { return x.tests && x.pannes ? await essayerTests(C, x, F) : x.buts ? await essayer(C, x, F) : []; } finally { C.vitesse = 1; C.muet = false; }
  }
  async function eprouver(x, fichiers) {
    if (x.java) return Java.eprouver(x, fichiers);
    if (ouvrierDe(x)) return ouvrierDe(x).eprouver(x, fichiers);
    const boite = el("div"); boite.style.cssText = "position:fixed;left:0;top:0;width:700px;opacity:0;pointer-events:none;z-index:-1"; document.body.append(boite);
    try { const C = cadre(boite, x); await C.pret; const F = { ...x.depart, ...fichiers }, points = await juger(C, x, F); if (!points.length) await C.lancer(F); if (x.telephone) { C.vitesse = 25; await C.calme(); } for (const [g, ...a] of x.gestes || []) await main(C, F)[g](...a); if (x.apres) x.apres(C.W); return { points, erreurs: C.erreurs.slice(), lignes: C.lignes.slice(), texte: net(C.W.document.body.innerText), autour: net(boite.innerText), html: C.W.document.body.innerHTML }; } finally { boite.remove(); }
  }

  /* ---------- un terminal : des commandes, jouées à part dans un ouvrier, et ce qu'elles répondent ----------
     { ici, fichiers: ["mongo", …] (à charger ; chacun pose une variable, son nom en majuscules ou celui que donne « noms »), source(…leurs valeurs), limite, demande(F, x, buts, largeur), titre, classe, attente, rien, boucle, invites: [[fichier, étiquette, conseil]] (« * » : toujours), avant(lignes), apres(réponse, boîte), patience (un « preparer » d'abord, avec sa limite à lui, pour ce qui vient d'Internet) et sansReseau (ce qu'on dit s'il n'arrive pas) } */
  function terminal(r) {
    let ouvrier = null, numero = 0, pret = null; const attentes = new Map(), nom = n => (r.noms || {})[n] || n.toUpperCase(), BOUCLE = "Ton code ne s'arrête pas : coupé après " + r.limite / 1000 + " secondes.";
    const charger = n => new Promise((ok, non) => { if (window[nom(n)]) return ok(); const s = el("script"); s.src = r.ici + n + ".js"; s.onload = () => ok(); s.onerror = () => non(new Error("Le fichier " + n + ".js n'a pas pu être chargé.")); document.head.append(s); });
    async function demander(m) {
      await (pret || (pret = Promise.all(r.fichiers.map(charger)).catch(e => { pret = null; throw e; })));
      if (!ouvrier) { const u = URL.createObjectURL(new Blob([r.source(...r.fichiers.map(n => window[nom(n)])) + "\nself.onmessage = async ({ data }) => { try { postMessage({ n: data.n, ...await OUTIL[data.quoi](data) }); } catch (e) { postMessage({ n: data.n, panne: String(e && e.message || e) }); } };"], { type: "text/javascript" })); ouvrier = new Worker(u); URL.revokeObjectURL(u); ouvrier.onmessage = ({ data: d }) => { const a = attentes.get(d.n); if (!a) return; clearTimeout(a.t); attentes.delete(d.n); if (d.panne) a.non(new Error(d.panne)); else a.ok(d); }; ouvrier.onerror = e => { const a = [...attentes.values()].pop(); if (a) a.non(new Error(e.message || "l'ouvrier s'arrête")); }; }
      const envoyer = (m, limite) => new Promise((ok, non) => { const n = ++numero; attentes.set(n, { ok, non, t: setTimeout(() => { attentes.delete(n); ouvrier.terminate(); ouvrier = null; ok({ boucle: true, lignes: [], points: [] }); }, limite) }); ouvrier.postMessage({ n, ...m }); });
      /* Un outil à faire venir d'abord, parfois d'Internet : il a sa patience à lui. */
      if (r.patience) { let p; try { p = await envoyer({ ...m, quoi: "preparer" }, r.patience); } catch (e) { p = { boucle: true, pourquoi: e.message }; } if (p.boucle) return { panne: true, lignes: [{ genre: "erreur", texte: r.sansReseau, aide: p.pourquoi && p.pourquoi !== "sans connexion" ? "Ce qui s'est passé : " + p.pourquoi : undefined }], points: [] }; }
      return envoyer(m, r.limite);
    }
    const ligne = l => { const s = el("span", "bd-" + l.genre, (l.genre === "attention" ? "⚠ " : "") + l.texte + "\n"); if (!l.aide) return s; const f = document.createDocumentFragment(); f.append(s, el("span", "bd-aide", l.aide + "\n")); return f; };
    function cadre(boite, a) {
      const t = el("pre", "at-terminal at-base" + (r.classe ? " " + r.classe : "")), C = { java: true, lignes: [], erreurs: [], surLigne: () => {}, pret: Promise.resolve(), hauteur: () => {}, adresse: () => "", calme: async () => {}, aller: async () => {}, sortie: "" }; t.tabIndex = 0; t.setAttribute("aria-label", r.titre); boite.append(t);
      const largeur = () => { const s = el("span", "", "0".repeat(50)); t.append(s); const l = s.getBoundingClientRect().width / 50; s.remove(); return l ? Math.max(34, Math.min(80, Math.floor((t.clientWidth - 34) / l))) : 80; };
      const ajouter = L => (r.avant && r.avant(L), L).forEach(l => { if (l.genre === "erreur") C.erreurs.push(l.texte); C.lignes.push(l); t.append(ligne(l)); }), apres = d => { if (r.apres && !d.boucle) r.apres(d, boite, a); };
      C.attente = () => { t.textContent = r.attente; t.classList.add("at-attente"); };
      C.lancer = async F => { C.lignes.length = C.erreurs.length = 0; let d; try { d = await demander(r.demande(F, a, null, largeur())); } catch (e) { d = { lignes: [{ genre: "erreur", texte: e.message }] }; } t.classList.remove("at-attente"); t.replaceChildren(); if (d.boucle) d.lignes = [{ genre: "erreur", texte: BOUCLE, aide: r.boucle }]; ajouter(d.lignes); if (!d.lignes.length) t.textContent = r.rien; C.sortie = C.lignes.filter(l => l.genre !== "invite").map(l => l.texte).join("\n"); C.reponse = d; apres(d); return !d.boucle; };
      /* Une ligne de plus, après la réponse, pour fouiller soi-même. */
      if (!a.muet) for (const [base, etiquette, conseil] of r.invites.filter(([b]) => b === "*" || b in a.depart)) {
        const f = el("form", "at-encore"), i = el("input"), l = el("label", "", etiquette), passe = []; let ou = 0; l.htmlFor = i.id = "bd" + ++numero; i.autocomplete = "off"; i.autocapitalize = "off"; i.spellcheck = false; i.setAttribute("autocorrect", "off"); i.setAttribute("enterkeyhint", "send"); i.placeholder = conseil; f.append(l, i); boite.append(f);
        f.addEventListener("submit", async e => { e.preventDefault(); const texte = i.value.trim(); if (!texte || !C.reponse) return; passe.push(texte); ou = passe.length; i.value = ""; const d = await demander({ quoi: "encore", base, texte }); ajouter(d.boucle ? [{ genre: "erreur", texte: BOUCLE }] : d.lignes); apres(d); t.scrollTop = t.scrollHeight; });
        i.addEventListener("keydown", e => { const d = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (!d || !passe.length) return; e.preventDefault(); ou = Math.max(0, Math.min(passe.length, ou + d)); i.value = passe[ou] || ""; });
      }
      return C;
    }
    async function essayer(F, a) { const d = await demander(r.demande(F, a, a.buts, 80)); return d.panne ? { points: a.buts.map(([x]) => [x + " (pas de connexion)", false]) } : d.boucle ? { points: a.buts.map(([x]) => [x + " (ton code ne s'arrête pas)", false]) } : d; }
    async function eprouver(a, fichiers) { const F = { ...a.depart, ...fichiers }, y = a.buts ? await essayer(F, a) : { points: [] }, b = el("div"), C = cadre(b, { ...a, muet: true }); await C.lancer(F); return { points: y.points, erreurs: C.erreurs.slice(), lignes: C.lignes.slice(), texte: C.sortie, html: b.innerHTML }; }
    return { cadre, essayer, eprouver, demander };
  }

  /* ---------- à l'écran : les fichiers, l'éditeur, l'application et sa console ---------- */
  let suite = 0;
  function poser(x, garde = {}) {
    const zone = el("div", "atelier"), onglets = el("div", "at-onglets"), code = el("textarea", "at-code"), pied = el("p", "at-pied"), vue = el("div", "at-vue"), numero = "at" + ++suite, noms = Object.keys(x.depart), lecture = x.lecture || [];
    let F = { ...x.depart }, ici = noms.find(n => !lecture.includes(n)) || noms[0], C = null, consoleBox = null, barre = null;
    try { const g = garde.lire && JSON.parse(garde.lire() || "null"); if (g) noms.forEach(n => { if (!lecture.includes(n) && typeof g[n] === "string") F[n] = g[n]; }); } catch (e) { /* une sauvegarde illisible : on repart du début */ }
    onglets.setAttribute("role", "tablist"); onglets.setAttribute("aria-label", "Les fichiers"); code.id = numero; code.spellcheck = false; code.autocapitalize = "off"; code.setAttribute("autocorrect", "off"); code.setAttribute("autocomplete", "off"); code.wrap = "off";
    const boutons = noms.map(n => { const b = el("button", "at-onglet", (lecture.includes(n) ? "🔒 " : "") + n), i = b.textContent.lastIndexOf("/") + 1; if (i) b.firstChild.splitText(i).before(el("wbr")); b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("aria-controls", numero); b.addEventListener("click", () => montrer(n)); onglets.append(b); return b; });
    onglets.addEventListener("keydown", e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const i = (noms.indexOf(ici) + d + noms.length) % noms.length; montrer(noms[i]); boutons[i].focus(); });
    const ligne = () => { const t = code.value.slice(0, code.selectionStart); pied.textContent = lecture.includes(ici) ? "Ce fichier est donné : tu peux le lire, pas le modifier." : "Ligne " + t.split("\n").length; };
    function montrer(n) { ici = n; code.value = F[n]; code.readOnly = lecture.includes(n); code.classList.toggle("at-texte", /\.(txt|md)$/.test(n)); code.setAttribute("aria-label", "Le fichier " + n); code.rows = Math.min(24, Math.max(8, F[n].split("\n").length + 1)); boutons.forEach((b, i) => { const oui = noms[i] === n; b.setAttribute("aria-selected", oui); b.tabIndex = oui ? 0 : -1; }); ligne(); }
    /* Tab indente, Entrée garde l'indentation, et Échap puis Tab sort de l'éditeur au clavier. */
    let sortir = false;
    code.addEventListener("keydown", e => {
      if (e.key === "Escape") { sortir = true; return; }
      if (code.readOnly || e.isComposing) return;
      const inserer = (t, recul = 0) => { e.preventDefault(); const a = code.selectionStart, b = code.selectionEnd; code.setRangeText(t, a, b, "end"); if (recul) code.selectionStart = code.selectionEnd = code.selectionEnd - recul; code.dispatchEvent(new Event("input")); };
      const py = /\.py$/.test(ici), cran = py || /\.java$/.test(ici) ? "    " : "  ";
      if (e.key === "Tab" && !e.shiftKey && !sortir) inserer(cran);
      else if (e.key === "Enter") { const debut = code.value.slice(0, code.selectionStart).split("\n").pop(), marge = debut.match(/^\s*/)[0], ouvre = /[{(\[]\s*$/.test(debut) || py && /:\s*(#.*)?$/.test(debut), ferme = ouvre && /^\s*[})\]]/.test(code.value.slice(code.selectionEnd)); inserer("\n" + marge + (ouvre ? cran : "") + (ferme ? "\n" + marge : ""), ferme ? marge.length + 1 : 0); }
      if (e.key !== "Tab") sortir = false;
    });
    code.addEventListener("input", () => { F[ici] = code.value; ligne(); if (garde.ecrire) garde.ecrire(JSON.stringify(F)); });
    ["keyup", "click"].forEach(t => code.addEventListener(t, ligne));
    zone.append(onglets, code, pied); montrer(ici);

    const ecrireLigne = l => { const p = el("p", "at-" + l.genre, (l.genre === "erreur" ? "✖ " : l.genre === "attention" ? "⚠ " : "") + l.texte), ou = x.java && l.texte.match(/^(\w+\.java), ligne (\d+)/); consoleBox.append(p);
      if (ou && ou[1] in F) {                                                                                  // plusieurs fichiers : on y va d'un geste
        const b = el("button", "at-aller", "y aller"); b.type = "button"; b.setAttribute("aria-label", "Aller à la ligne " + ou[2] + " de " + ou[1]); p.append(" ", b);
        b.addEventListener("click", () => { montrer(ou[1]); const L = F[ou[1]].split("\n"), debut = L.slice(0, ou[2] - 1).reduce((n, t) => n + t.length + 1, 0); code.focus(); code.setSelectionRange(debut, debut + (L[ou[2] - 1] || "").length); ligne(); });
      }
      const a = l.genre === "erreur" && (l.aide ?? aider(l.texte, x.telephone)); if (a) consoleBox.append(el("p", "at-aide", a)); consoleBox.hidden = false; };
    function preparer() {
      if (C) return C.pret;
      const ecran = el("div", "at-ecran"), haut = el("div", "at-barre"), boite = el("div"), neuf = el("button", "", "⟳"); neuf.type = "button"; const relancer = x.java ? "Relancer le programme" : ouvrierDe(x) ? "Relancer depuis le début" : "Recharger la page"; neuf.title = relancer; neuf.setAttribute("aria-label", relancer);
      neuf.addEventListener("click", async () => { const u = C.adresse(); consoleBox.replaceChildren(); consoleBox.hidden = true; await C.lancer(F, u, true); if (barre) barre.vider(); C.hauteur(); }); consoleBox = el("div", "at-console"); consoleBox.setAttribute("role", "log"); consoleBox.setAttribute("aria-label", "La console"); consoleBox.hidden = true;
      if (x.adresse) {
        const f = el("form"), champ = el("input"), passe = [], suivre = u => { champ.value = "http://localhost:4200" + u; };
        const retour = el("button", "", "←"); retour.type = "button"; retour.setAttribute("aria-label", "Page précédente"); champ.setAttribute("aria-label", "Adresse"); champ.spellcheck = false; champ.autocapitalize = "off"; f.append(retour, neuf, champ); haut.append(f);
        barre = { suivre: (u, neuf) => { if (neuf) passe.push(u); else if (passe.length) passe[passe.length - 1] = u; else passe.push(u); suivre(u); retour.disabled = passe.length < 2; }, vider: () => { passe.length = 0; passe.push(C.adresse()); suivre(C.adresse()); retour.disabled = true; } };
        retour.addEventListener("click", async () => { passe.pop(); suivre(passe[passe.length - 1]); retour.disabled = passe.length < 2; await C.aller(passe[passe.length - 1]); });
        f.addEventListener("submit", async e => { e.preventDefault(); const u = champ.value.replace(/^https?:\/\/[^/]*/, "") || "/"; await C.lancer(F, u); barre.vider(); C.hauteur(); });
      } else haut.append(el("span", "", x.java ? "Ce que ton programme affiche" : x.nosql ? "Ce que répondent les bases" : x.kube ? (x.kube.fiche ? "Tes réponses, relues" : x.kube.machine ? "La machine qui démarre" : "Le terminal, et le cluster") : x.audit ? (x.audit.fiche ? "Tes réponses, relues" : x.audit.sansSite ? "Le terminal" : "Le site, et ton terminal") : x.enquete ? (x.enquete.fiche ? "Tes réponses, relues" : "La machine d'enquête") : x.guet ? "Ton terminal, avec Python" : x.tests ? "Le rapport de tes tests" : x.telephone ? "Le téléphone d'essai" : "L'écran de ton application"), neuf);
      ecran.append(haut, boite, consoleBox); vue.append(ecran); C = cadre(boite, x); if (C.telecommande) { ecran.classList.add("at-tel"); haut.after(C.telecommande(() => main(C, { ...F }))); } C.surAdresse = (u, neuf) => barre && barre.suivre(u, neuf);
      return C.pret;
    }
    /* Dessine l'application, après avoir essayé les buts s'il y en a : elle reste là, toute neuve, pour jouer avec. */
    async function lancer() {
      await preparer(); C.surLigne = () => {}; if (C.attente) C.attente(); const points = await juger(C, x, { ...F }), premiere = C.erreurs[0];
      consoleBox.replaceChildren(); consoleBox.hidden = true; C.surLigne = ecrireLigne; const ok = await C.lancer({ ...F }); if (!C.lignes.some(l => l.genre === "erreur") && premiere && points.some(p => !p[1])) ecrireLigne({ genre: "erreur", texte: premiere });
      if (barre) barre.vider(); C.hauteur(); if (!x.telephone && !C.java) new C.W.ResizeObserver(() => C.hauteur && C.f.isConnected && C.W.document.documentElement.scrollHeight > C.f.clientHeight && C.f.clientHeight < 560 && C.hauteur()).observe(C.W.document.body);
      return { ok, points };
    }
    return { zone, vue, lancer, fichiers: () => ({ ...F }), remettre: () => { F = { ...x.depart }; montrer(ici); if (garde.ecrire) garde.ecrire(""); }, remplir: f => { F = { ...F, ...f }; montrer(ici); if (garde.ecrire) garde.ecrire(JSON.stringify(F)); } };
  }

  /* ---------- dans la théorie ---------- */
  const lireExemple = ex => { const f = {}; ex.querySelectorAll("pre[data-f]").forEach(p => { f[p.dataset.f] = p.dataset.tout || [...p.childNodes].map(n => (n.classList && n.classList.contains("x") ? "   " : "") + n.textContent).join(""); }); return f; };   // data-tout : la page entière, quand la leçon n'en montre qu'un morceau ; sinon le texte, dont exercices.js a mis les commentaires à part
  /* Un écran de téléphone n'est pas un dessin : c'est la page de l'exemple, lancée quand on arrive dessus. */
  const guetteur = window.IntersectionObserver && new IntersectionObserver(L => L.forEach(i => { if (i.isIntersecting) { guetteur.unobserve(i.target); allumer(i.target); } }));
  window.addEventListener("load", async () => {                                                                // après parcours.js : un cadre que l'on déplace se vide
    if (!document.querySelector(".at-vif")) return; for (let i = 0; i < 100 && !(window.Parcours && Parcours.pret); i++) await dodo(30);
    document.querySelectorAll(".at-vif").forEach(v => { if (guetteur) guetteur.observe(v); else allumer(v); });
  });
  async function allumer(vif) {
    const ex = vif.closest(".exemple"), regle = JSON.parse(ex.dataset.regle || "{}"), F = lireExemple(ex), C = cadre(vif, { depart: {}, ...regle }), sortie = el("div", "at-console");
    await C.pret; C.vitesse = 25; await C.lancer(F); await C.calme();
    try { for (const [g, ...a] of JSON.parse(vif.dataset.gestes || "[]")) await main(C, F)[g](...a); } catch (e) { if (!vif.getClientRects().length && guetteur) { vif.replaceChildren(); guetteur.observe(vif); return; } }                 // « Essayer » a caché ce téléphone pendant qu'il s'allumait : il recommencera
    C.vitesse = 1;
    if (C.lignes.length && (vif.dataset.console || C.erreurs.length)) { C.lignes.forEach(l => { sortie.append(el("p", "at-" + l.genre, (l.genre === "erreur" ? "✖ " : l.genre === "attention" ? "⚠ " : "") + l.texte)); const a = l.genre === "erreur" && aider(l.texte, true); if (a) sortie.append(el("p", "at-aide", a)); }); vif.append(sortie); }
    vif.dataset.fait = "1";
  }
  /* « ▶ Essayer » sous un exemple : le même code, qui tourne et qu'on peut changer. */
  document.addEventListener("click", async e => {
    const b = e.target.closest && e.target.closest(".at-essayer"); if (!b) return;
    const ex = b.closest(".exemple"), depart = lireExemple(ex), regle = JSON.parse(ex.dataset.regle || "{}");
    const A = poser({ depart, ...regle }), avant = [...ex.children], lancer = el("button", "check", "▶ Relancer"), fermer = el("button", "at-fermer", "↩ Revenir à l'exemple"), rangee = el("div", "rangee"), avis = el("p", "note"); lancer.type = fermer.type = "button"; rangee.append(lancer, fermer);
    const tourner = async () => { lancer.disabled = true; try { await A.lancer(); } catch (err) { avis.textContent = err.message; } lancer.disabled = false; };
    avant.forEach(y => { y.hidden = true; }); ex.append(A.zone, rangee, avis, A.vue); lancer.addEventListener("click", tourner); fermer.addEventListener("click", () => { [A.zone, rangee, avis, A.vue].forEach(y => y.remove()); avant.forEach(y => { y.hidden = !!y.dataset.cache; }); b.focus(); });
    await tourner(); ex.scrollIntoView({ block: "nearest" });
  });

  return { poser, eprouver, aider, main, serveur, terminal };
})();
