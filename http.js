/* Un tout petit serveur HTTP, pour les jeux du cours sur les API. Il lit une requête écrite en toutes lettres, ou une commande curl, et y répond
   selon les règles de HTTP. Rien ne quitte la page : le « serveur » est un tableau d'objets, neuf à chaque essai. _outils/jeu/banc-http.js envoie les mêmes
   requêtes à un vrai serveur, avec un vrai client, et compare.

   Http.jouer(texte, "", { serveur }) rend { sortie, arret, dit, extrait }. Une ligne « ### » sépare deux requêtes ; à partir de la deuxième, la réponse est
   précédée de « > GET /objets/5 ». Dans serveur :
     hote       le nom du serveur (tour.valbraise.example)
     enveloppe  true                                      l'outil complète la lettre : HTTP/1.1, Host et, s'il y a un corps, Content-Type
     tables     { objets: [{ id: 5, … }] }                    une collection par nom ; l'élément est /objets/5
     sous       { temoins: ["objets", "objet"] }              /objets/5/temoins : les témoins dont « objet » vaut 5 ; /temoins n'existe pas
     seul       { contrats: ["GET"], "objets/1": ["GET"] }    les seules méthodes permises sur une collection et ses éléments, ou sur un seul élément
     regles     { objets: { quoi: { requis: true } } }        requis, texte, nombre, booleen, de, a, parmi : sinon 422
     unique     { recherches: ["objet", "statut", "en_cours"] }  un second objet pareil, avec ce statut : 409
     prochain   { objets: 13 }                                le numéro du prochain
     entetes    { Server: "Repartie" }                        ajoutés à toutes les réponses
     erreurs    true                                          les erreurs portent { "erreur": { code, message, details } }
     page       20                                            la taille d'une page : les listes arrivent dans une enveloppe
     fermee     true                                       410 à tout le monde
     versions   { v1: { renomme: { quoi: "nom" }, entetes: {}, fermee: true } }
     jetons     { "eyJ…": { sub: 12, role: "membre" } }       les jetons valides ; cles : pareil, pour X-API-Key
     acces      { "POST /objets": ["membre"] }                qui peut quoi ; "sien" : seulement si « personne » (ou l'id de la personne) est la sienne
     comptes    { "a@b.example": ["mot de passe", { token: "…" }] }   pour POST /auth/login ; renouveler : { "le refresh": { access: "…" } }, pour POST /auth/refresh
     cache      300                                           Cache-Control et ETag sur les lectures ; 304 si rien n'a changé
     debit      3                                             plus de requêtes que cela : 429
     origines   ["https://vitrine.example"]                   CORS ; navigateur: "https://…" : la requête part d'une page de cette origine. Dans le programme,
                « CORS_ALLOWED_ORIGINS = ["…"] » les règle, et « ### depuis https://… » change de page
     panne      [500, { … }]                                 à chaque requête ; un texte part tel quel
   Et preuve.voir : "codes" ne montre que les codes, "corps" que les corps, "nombre" combien d'objets porte la dernière réponse, un nom d'en-tête ses valeurs.
   "forme" est à part : le texte est du JSON, dont on ne garde que les noms et les sortes de valeurs (« texte », « nombre »…) ; un mot en capitales reste. */
const Http = (() => {
  const MOTS = { 200: "OK", 201: "Created", 204: "No Content", 301: "Moved Permanently", 304: "Not Modified", 400: "Bad Request", 401: "Unauthorized", 403: "Forbidden", 404: "Not Found", 405: "Method Not Allowed", 409: "Conflict", 410: "Gone", 415: "Unsupported Media Type", 422: "Unprocessable Entity", 429: "Too Many Requests", 500: "Internal Server Error", 503: "Service Unavailable" };
  const METHODES = ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"];
  const json = v => Array.isArray(v) ? v.length ? v.some(x => x && typeof x === "object") ? "[ " + v.map(json).join(",\n  ") + " ]" : "[" + v.map(json).join(", ") + "]" : "[]"
    : v && typeof v === "object" ? "{ " + Object.entries(v).map(([k, x]) => JSON.stringify(k) + ": " + json(x)).join(", ") + " }" : JSON.stringify(v);

  /* ---------- lire ce qu'on envoie ---------- */
  const mal = (dit, extrait) => { throw { dit, extrait }; };
  function adresse(url) {                          // « https://hote/chemin?a=b » ou « /chemin?a=b »
    const m = url.match(/^(?:(https?):\/\/([^/?#\s]+))?(\/[^?#\s]*)?(?:\?([^#\s]*))?$/);
    if (!m || !m[2] && !m[3]) mal("Ce n'est pas une adresse : après la méthode, il faut un chemin, qui commence par « / ».", url);
    return { hote: m[2], cible: (m[3] || "/") + (m[4] === undefined ? "" : "?" + m[4]) };
  }
  function lettre(texte, s) {                      // une requête en toutes lettres
    const l = texte.replace(/\r/g, "").replace(/^\s*\n/, "").split("\n"), m = l[0].trim().match(/^(\S+)\s+(\S+)(?:\s+(\S+))?$/);
    if (!m) mal("La première ligne a trois morceaux : la méthode, le chemin, puis HTTP/1.1.", l[0]);
    if (!METHODES.includes(m[1])) mal(METHODES.includes(m[1].toUpperCase()) ? "Les méthodes s'écrivent en majuscules." : "« " + m[1] + " » n'est pas une méthode de HTTP.", l[0]);
    const { hote, cible } = adresse(m[2]);
    if (m[3] ? m[3] !== "HTTP/1.1" : !hote && !s.enveloppe) mal(m[3] ? "La version s'écrit HTTP/1.1." : "Il manque la fin de la première ligne : HTTP/1.1.", l[0]);
    const vide = l.findIndex((x, i) => i && !x.trim()), tete = l.slice(1, vide < 0 ? l.length : vide), entetes = {};
    for (const x of tete) {
      const [, nom, valeur] = x.match(/^([\w-]+):\s*(.*?)\s*$/) || mal(/^\s*[{["]/.test(x) ? "Le corps commence trop tôt : une ligne vide doit le séparer des en-têtes." : "Un en-tête s'écrit « Nom: valeur ».", x);
      entetes[nom.toLowerCase()] = valeur;
    }
    if (hote || s.enveloppe && !entetes.host) entetes.host = hote || s.hote;
    if (!entetes.host) mal("À qui écris-tu ? En HTTP/1.1, l'en-tête Host est obligatoire.", l[0]);
    const corps = vide < 0 ? "" : l.slice(vide + 1).join("\n").trim();
    if (s.enveloppe && corps && !entetes["content-type"]) entetes["content-type"] = "application/json";
    return { methode: m[1], cible, entetes, corps, tout: true };
  }
  function curl(texte) {                           // une commande curl, avec -i, -X, -H et -d
    const mots = [...texte.replace(/\\\n/g, " ").trim().matchAll(/((?:"(?:[^"\\]|\\.)*"|'[^']*'|[^\s"'])+)|(["'])/g)].map(m => m[2] ? mal("Une apostrophe ou un guillemet s'ouvre, et ne se referme pas.", texte)
      : m[1].replace(/"((?:[^"\\]|\\.)*)"|'([^']*)'/g, (x, a, b) => a === undefined ? b : a.replace(/\\(["\\$`])/g, "$1"))).slice(1), q = { entetes: {}, tout: false };
    const courts = { "--include": "-i", "--request": "-X", "--header": "-H", "--data": "-d", "--silent": "-s" };
    while (mots.length) {
      const x = mots.shift(), o = courts[x] || (/^-[XHd]./.test(x) ? (mots.unshift(x.slice(2)), x.slice(0, 2)) : x);
      if (o === "-i") q.tout = true;
      else if (o === "-s") continue;
      else if (/^-[XHd]$/.test(o)) {
        const v = mots.shift();
        if (v === undefined) mal("Après " + o + ", il manque quelque chose.", texte);
        if (o === "-X") q.methode = v;
        else if (o === "-d") q.corps = v;
        else { const m = v.match(/^([\w-]+):\s*(.*)$/) || mal("Après -H, un en-tête : \"Nom: valeur\".", v); q.entetes[m[1].toLowerCase()] = m[2]; }
      } else if (o[0] === "-") mal("Cette commande n'utilise que -i, -X, -H et -d.", x);
      else if (q.url) mal("curl croit lire deux adresses : un texte avec des espaces se met entre apostrophes.", x);
      else q.url = x;
    }
    if (!q.url) mal("curl ne sait pas où aller : il manque l'adresse.", texte);
    const { hote, cible } = adresse(/^https?:/.test(q.url) ? q.url : "http://" + q.url);
    if (q.corps !== undefined && !q.entetes["content-type"]) q.entetes["content-type"] = "application/x-www-form-urlencoded";
    if (!METHODES.includes(q.methode = q.methode || (q.corps === undefined ? "GET" : "POST"))) mal("« " + q.methode + " » n'est pas une méthode de HTTP.", texte);
    return { methode: q.methode, cible, entetes: { host: hote, ...q.entetes }, corps: q.corps || "", tout: q.tout };
  }
  const lire = (texte, s = {}) => /^\s*curl\b/.test(texte) ? curl(texte) : lettre(texte, s);

  /* ---------- répondre ---------- */
  function repondre(s, q) {
    const refus = (code, nom, message, plus = {}, details) => ({ code, entetes: plus, corps: s.erreurs ? { erreur: { code: nom, message, ...(details ? { details } : {}) } } : { message } });
    const [chemin, question = ""] = q.cible.split("?"), h = q.entetes, lit = q.methode === "GET";
    const r = (() => {
      if (s.debit && ++s.recues > s.debit) return refus(429, "TROP_DE_REQUETES", "Trop de requêtes. Attends un peu.", { "Retry-After": "60" });
      if (s.panne) return { code: s.panne[0], corps: s.panne[1], entetes: typeof s.panne[1] === "string" ? { "Content-Type": "text/plain" } : {} };
      if (s.fermee) return refus(410, "DISPARU", "A existé, n'existe plus.");
      let bouts = chemin.split("/").slice(1).map(decodeURIComponent), v = {};
      if (s.versions) {
        v = s.versions[bouts.shift()];
        if (!v) return refus(404, "INTROUVABLE", "Cette adresse ne mène à rien.");
        if (v.fermee) return refus(410, "DISPARU", "A existé, n'existe plus.");
      }
      const vers = Object.entries(v.renomme || {}), dehors = o => o && Object.fromEntries(Object.entries(o).map(([k, x]) => [(vers.find(([a]) => a === k) || [])[1] || k, x])), dedans = o => Object.fromEntries(Object.entries(o).map(([k, x]) => [(vers.find(([, b]) => b === k) || [])[0] || k, x]));
      const rendre = (code, corps, entetes) => ({ code, entetes: { ...entetes, ...v.entetes }, corps: Array.isArray(corps) ? corps.map(dehors) : corps && corps.results ? { ...corps, results: corps.results.map(dehors) } : dehors(corps) });
      const contenu = () => {
        if (!/^application\/json\b/.test(h["content-type"] || "")) return [refus(415, "FORMAT", "Ce corps n'est pas annoncé comme du JSON : Content-Type ?")];
        try { const d = JSON.parse(q.corps); return d && typeof d === "object" && !Array.isArray(d) ? [null, d] : [refus(422, "VALIDATION", "On attend un objet JSON.")]; }
        catch (x) { return [refus(400, "ILLISIBLE", "Le corps n'est pas du JSON.")]; }
      };
      const porte = bouts.join("/");
      if (s.comptes && porte === "auth/login" || s.renouveler && porte === "auth/refresh") {
        if (q.methode !== "POST") return refus(405, "METHODE", "Cette méthode n'est pas permise ici.", { Allow: "POST" });
        const [non, d] = contenu(); if (non) return non;
        if (porte === "auth/refresh") return Object.hasOwn(s.renouveler, d.refresh) ? { code: 200, corps: s.renouveler[d.refresh] } : refus(401, "IDENTITE", "Ce jeton n'est pas valable.");
        const c = s.comptes[d.email];
        return c && c[0] === d.mot_de_passe ? { code: 200, corps: c[1] } : refus(401, "IDENTIFIANTS", "Adresse ou mot de passe incorrect.");
      }
      /* où mène ce chemin ? */
      const [coll, id, sous, id2] = bouts, T = s.tables, parent = sous !== undefined && (T[coll] || []).find(x => String(x.id) === id), lien = parent && (s.sous || {})[sous];
      const nom = sous === undefined ? (s.sous || {})[coll] ? "" : coll : lien && lien[0] === coll ? sous : "", table = Object.hasOwn(T, nom) && T[nom], num = sous === undefined ? id : id2;
      if (!table || bouts.length > 4 || bouts.includes("")) return refus(404, "INTROUVABLE", "Cette adresse ne mène à rien.");
      const permises = ((s.seul || {})[nom + "/" + num] || (s.seul || {})[nom] || METHODES).filter(m => (num === undefined ? ["GET", "POST"] : ["GET", "PUT", "PATCH", "DELETE"]).includes(m));
      /* qui demande, et en a-t-il le droit ? */
      const badge = (h.authorization || "").replace(/^Bearer\s+/, ""), qui = h.authorization && /^Bearer\s/.test(h.authorization) && Object.hasOwn(s.jetons || {}, badge) ? s.jetons[badge] : Object.hasOwn(s.cles || {}, h["x-api-key"]) ? s.cles[h["x-api-key"]] : null;
      if (h.authorization && s.jetons && !qui) return refus(401, "IDENTITE", "Ce jeton n'est pas valable.", { "WWW-Authenticate": "Bearer" });
      const el = num === undefined ? null : table.find(x => String(x.id) === num && (!lien || x[lien[1]] === parent.id)), regle = (s.acces || {})[q.methode + " /" + (sous === undefined ? coll : coll + "/" + sous)];
      if (regle && permises.includes(q.methode)) {
        if (!qui) return refus(401, "IDENTITE", "Qui es-tu ? Prouve-le.", { "WWW-Authenticate": "Bearer" });
        if (!regle.includes(qui.role) && !(regle.includes("sien") && el && (nom === "personnes" ? el.id : el.personne) === qui.sub)) return refus(403, "INTERDIT", "Je sais qui tu es. Et c'est non.");
      }
      if (num !== undefined && !el) return refus(404, "INTROUVABLE", "Cette adresse ne mène à rien.");
      if (!permises.includes(q.methode)) return refus(405, "METHODE", "Cette méthode n'est pas permise ici.", { Allow: permises.join(", ") });
      if (lit && el) return rendre(200, el);
      if (lit) {
        let liste = lien ? table.filter(x => x[lien[1]] === parent.id) : table;
        const p = Object.fromEntries(question.split("&").filter(Boolean).map(x => x.split("=").map(y => decodeURIComponent(y.replace(/\+/g, " "))))), champs = new Set(table.flatMap(Object.keys)), entier = n => /^[1-9]\d*$/.test(n);
        for (const [k, x] of Object.entries(p)) {
          if (k === "tri" ? !champs.has(x.replace(/^-/, "")) : /^page(_size)?$/.test(k) ? !entier(x || "") : k !== "q" && !champs.has(k)) return refus(400, "PARAMETRE", k === "tri" || /^page/.test(k) ? "Valeur invalide pour « " + k + " »." : "Paramètre inconnu : « " + k + " ».");
          if (k === "q") liste = liste.filter(o => Object.values(o).some(y => typeof y === "string" && y.toLowerCase().includes((x || "").toLowerCase())));
          else if (champs.has(k) && !/^(tri|page|page_size)$/.test(k)) liste = liste.filter(o => String(o[k]) === x);
        }
        if (p.tri) { const c = p.tri.replace(/^-/, ""), sens = p.tri[0] === "-" ? -1 : 1; liste = [...liste].sort((a, b) => sens * (typeof a[c] === "number" ? a[c] - b[c] : String(a[c]).localeCompare(String(b[c]), "fr"))); }
        if (!s.page && !p.page && !p.page_size) return rendre(200, liste);
        const n = +(p.page || 1), t = Math.min(100, +(p.page_size || s.page || 20)), autre = k => k < 1 || (k - 1) * t >= liste.length ? null : "https://" + h.host + chemin + "?" + [...question.split("&").filter(x => x && !/^page(_size)?=/.test(x)), "page=" + k, "page_size=" + t].join("&");
        return rendre(200, { count: liste.length, next: autre(n + 1), previous: autre(n - 1), results: liste.slice((n - 1) * t, n * t) });
      }
      if (q.methode === "DELETE") { table.splice(table.indexOf(el), 1); return rendre(204); }
      /* ce qui reste écrit : POST, PUT, PATCH */
      const cle = q.methode === "POST" && h["idempotency-key"];
      if (cle && s.cle_vues[cle]) return s.cle_vues[cle];
      const [non, recu] = contenu(); if (non) return non;
      const brut = dedans(recu), R = (s.regles || {})[nom] || {}, details = {}, d = Object.fromEntries([...new Set([...Object.keys(table[0] || {}), ...Object.keys(R), ...Object.keys(brut)])].filter(k => k in brut).map(k => [k, brut[k]]));       // rangés comme au registre
      for (const [k, g] of Object.entries(R)) {
        const x = d[k], borne = g.de !== undefined && (!Number.isInteger(x) || x < g.de || x > g.a);
        const dit = x === undefined || x === null ? g.requis && q.methode !== "PATCH" || x === null && g.requis ? "est obligatoire" : "" : borne ? "doit être un entier entre " + g.de + " et " + g.a : g.texte && typeof x !== "string" ? "doit être un texte" : g.texte && !x.trim() ? "ne peut pas être vide"
          : g.nombre && typeof x !== "number" ? "doit être un nombre" : g.booleen && typeof x !== "boolean" ? "doit être true ou false" : g.parmi && !g.parmi.includes(x) ? "doit valoir " + g.parmi.join(" ou ") : "";
        if (dit) details[(vers.find(([a]) => a === k) || [])[1] || k] = [dit];
      }
      const n = Object.keys(details).length;
      if (n) return refus(422, "VALIDATION", n > 1 ? n + " champs sont invalides." : "1 champ est invalide.", {}, details);
      const [champ, etat, valeur] = (s.unique || {})[nom] || [];
      if (q.methode === "POST") {
        if (champ && table.some(x => x[champ] === d[champ] && (!etat || x[etat] === valeur))) return refus(409, "CONFLIT", "Cela existe déjà.");
        const nouveau = { id: (s.prochain || {})[nom] || Math.max(0, ...table.map(x => x.id)) + 1, ...(lien ? { [lien[1]]: parent.id } : {}), ...d };
        delete (s.prochain || {})[nom]; table.push(nouveau);
        const fait = rendre(201, nouveau, { Location: chemin + "/" + nouveau.id });
        if (cle) s.cle_vues[cle] = fait;
        return fait;
      }
      const apres = q.methode === "PUT" ? { id: el.id, ...(lien ? { [lien[1]]: parent.id } : {}), ...d } : { ...el, ...d };
      Object.keys(el).forEach(k => delete el[k]); Object.assign(el, apres, { id: apres.id });
      return rendre(200, el);
    })();
    r.entetes = { ...r.entetes };
    if (r.corps !== undefined && r.corps !== null) r.texte = typeof r.corps === "string" ? r.corps : json(r.corps);
    if (s.cache && lit && r.code === 200) {
      let x = 7; for (const c of r.texte) x = (x * 31 + c.codePointAt(0)) % 16777213;
      const e = '"' + x.toString(16).padStart(6, "0") + '"';
      Object.assign(r.entetes, { "Cache-Control": "max-age=" + s.cache, ETag: e });
      if (h["if-none-match"] === e) { r.code = 304; delete r.texte; }
    }
    if (r.texte !== undefined) r.entetes = { "Content-Type": "application/json", ...r.entetes };
    if (s.debit) Object.assign(r.entetes, { "X-RateLimit-Limit": String(s.debit), "X-RateLimit-Remaining": String(Math.max(0, s.debit - s.recues)) });
    if (s.origines && h.origin) {
      const admise = s.origines.includes(h.origin);
      if (q.methode === "OPTIONS") Object.assign(r, { code: 204, texte: undefined, entetes: admise ? { "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE", "Access-Control-Allow-Headers": "authorization, content-type" } : {} });
      if (admise) r.entetes["Access-Control-Allow-Origin"] = h.origin;
    }
    Object.assign(r.entetes, s.entetes);
    return r;
  }

  const neuf = serveur => Object.assign(JSON.parse(JSON.stringify(serveur)), { recues: 0, cle_vues: {} });
  const ecrire = r => ["HTTP/1.1 " + r.code + " " + MOTS[r.code], ...Object.entries(r.entetes).map(([k, v]) => k + ": " + v), "", ...(r.texte === undefined ? [] : [r.texte])].join("\n").trimEnd();
  /* Ce que fait un navigateur, quand la page vient d'ailleurs : il demande la permission, puis garde la réponse pour lui si personne ne l'autorise. */
  function naviguer(s, q) {
    const d = s.navigateur, dits = [];
    q.entetes.origin = d;
    if (!["GET", "POST"].includes(q.methode) || q.entetes.authorization || /json/.test(q.entetes["content-type"] || "")) {
      const r = repondre(s, { methode: "OPTIONS", cible: q.cible, corps: "", entetes: { host: q.entetes.host, origin: d } });
      dits.push("> OPTIONS " + q.cible, ecrire(r), "> " + q.methode + " " + q.cible);
      if (r.entetes["Access-Control-Allow-Origin"] !== d) return [...dits, "⛔ Le navigateur n'envoie rien : personne n'a dit oui."].join("\n");
    }
    const r = repondre(s, q);
    return [...dits, r.entetes["Access-Control-Allow-Origin"] === d ? ecrire(r) : "⛔ Le navigateur a reçu la réponse, et la garde pour lui."].join("\n");
  }
  const forme = v => Array.isArray(v) ? v.map(forme) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, forme(x)])) : typeof v === "string" ? /^[A-Z_]{3,}$/.test(v) ? v : v.trim() ? "texte" : "" : v === null ? null : { number: "nombre", boolean: "vrai ou faux" }[typeof v];
  function jouer(texte, entree, preuve) {
    if (preuve.voir === "forme") {
      try { return { sortie: json(forme(JSON.parse(texte))) + "\n", arret: "" }; } catch (x) { return { sortie: "", arret: "", dit: "Ce n'est pas du JSON : relis les guillemets, les virgules et les accolades.", extrait: texte.trim().split("\n")[0] }; }
    }
    const s = neuf(preuve.serveur), dits = [];
    for (const entier of texte.split(/^(?=###)/m)) {
      const depuis = entier.match(/^### depuis (\S+)/), bloc = entier.replace(/^(?:#|\/\/).*\n?/gm, "").replace(/^\s*CORS_ALLOWED_ORIGINS\s*=\s*(\[[^\]]*\]).*\n?/m, (x, l) => { try { s.origines = JSON.parse(l.replace(/,\s*\]/, "]")); } catch (y) { s.origines = []; } return ""; });
      if (depuis) s.navigateur = depuis[1];
      if (!bloc.trim()) continue;
      const i = dits.length;
      let q;
      try { q = lire(bloc, s); } catch (x) { if (!x.dit) throw x; return { sortie: dits.join("\n"), arret: "", ...x }; }
      if (q.entetes.host.replace(/:\d+$/, "") !== s.hote) return { sortie: dits.join("\n"), arret: "", dit: "Personne n'habite à « " + q.entetes.host + " ».", extrait: q.methode + " " + q.cible };
      if (i) dits.push("", "> " + q.methode + " " + q.cible);
      const r = s.navigateur ? naviguer(s, q) : repondre(s, q);
      dits.push(typeof r === "string" ? r : q.tout ? ecrire(r) : r.texte === undefined ? "" : r.texte);
    }
    const tout = dits.join("\n") + "\n", corps = tout.split("\n").filter((l, i, L) => /^[[{ ]/.test(l) && !/^HTTP/.test(l)), codes = [...tout.matchAll(/^HTTP\/1\.1 (\d+)/gm)].map(m => m[1]);
    return { sortie: preuve.voir === "codes" ? codes.join("\n") + "\n" : preuve.voir === "corps" ? corps.join("\n") + "\n" : preuve.voir === "nombre" ? (x => (x.results || x).length)(JSON.parse(corps.slice(corps.findLastIndex(l => /^[[{]/.test(l))).join("\n"))) + "\n"
      : preuve.voir ? [...tout.matchAll(RegExp("^" + preuve.voir + ": (.*)$", "gm"))].map(m => m[1]).join("\n") + "\n" : tout, arret: "" };
  }
  /* Deux requêtes disent la même chose : l'ordre des en-têtes, leur casse et les espaces du JSON ne comptent pas. */
  function plat(texte) {
    try {
      const q = lire(texte, { enveloppe: true, hote: "ici" }); let c = q.corps; try { c = JSON.stringify(JSON.parse(c)); } catch (x) { /* un corps illisible reste tel quel */ }
      return JSON.stringify([q.methode, q.cible, Object.entries(q.entetes).sort(), c, q.tout]);
    } catch (x) { return texte.replace(/[ \t]+/g, " ").replace(/ ?\n ?/g, "\n").trim(); }                    // un morceau de lettre : la ligne vide, elle, compte
  }
  return { jouer, plat, lire, repondre, neuf, ecrire, json };
})();
if (typeof module !== "undefined") module.exports = Http;
