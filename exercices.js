/* Les exercices que le site fabrique tout seul à partir des leçons, sans rien écrire deux fois.
   Une « paire » associe une ligne d'exemple de la théorie à son explication, un mot à sa traduction,
   un terme à sa définition : { genre: "code", "mot", "terme" ou "question", g, d }. Les gammes la font reconnaître, compléter, reconstruire, puis retrouver
   de mémoire. Partagé par parcours.js (les leçons) et revision.html (la révision du jour). */
var Exercices = (function () {
  "use strict";

  /* ---------- texte ---------- */
  const ENTITES = { lt: "<", gt: ">", quot: '"', nbsp: " ", amp: "&" };
  const texte = html => String(html).replace(/<br\s*\/?>/g, "\n").replace(/<\/?[a-z][^>]*>|<!--[\s\S]*?-->/gi, "")
    .replace(/&#(\d+);/g, (m, n) => String.fromCharCode(n)).replace(/&(lt|gt|quot|nbsp|amp);/g, (m, e) => ENTITES[e]);
  const nu = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe");
  const serre = s => s.trim().replace(/("[^"]*"|'[^']*')|\s{2,}/g, (m, cite) => cite || " ");       // les espaces d'un texte cité comptent
  const mots = s => nu(s).match(/[\p{L}\d]+/gu) || [];

  /* Français ou langue étrangère ? On compte les petits mots propres à chacun. */
  const FR = new Set("les des du une au aux est sont je il elle nous vous ils elles mon ma mes ton ta tes sa ses ce cette ces qui ne pas plus pour avec sans sur dans par et ou leur leurs etre avoir fait quand meme".split(" "));
  const AUTRE = new Set("el los las una del por para con esta muy pero cuando como no yo su sus al der die das ein eine einen ist sind nicht und ich wir ihr sie mit von zu auf im dem den fur het een zijn niet ik jij hij zij wij van op met voor dat maar ook naar bij the is are not and you he she we they to of with for this that my your his her was were have has do does did".split(" "));
  const francais = s => mots(s).reduce((n, m) => n + FR.has(m) - AUTRE.has(m), 0) + (/[êçàùœîô]|\b(c|d|j|l|m|n|qu|s|t)['’]/i.test(s) ? 1 : 0);

  const fois = (s, c) => s.split(c).length - 1;
  const equilibre = s => fois(s, "(") === fois(s, ")") && fois(s, "[") === fois(s, "]") && fois(s, "{") === fois(s, "}") && fois(s, "«") === fois(s, "»") && fois(s, '"') % 2 === 0;

  /* ---------- les paires ---------- */
  const COMMENTEE = /^\s*(\/\/|#|--|;|\/\*|\*|<!--|\{\{--)(\s|$)/;

  /* Coupe « code   // explication », en ignorant ce qui ressemble à un commentaire entre guillemets. */
  function commentaire(ligne) {
    for (const m of ligne.matchAll(/(\s{2,}|\s|;)(\/\/|#|--|←|<!--|\{\{--|\/\*|;|!)(?=\s)/g)) {
      const avant = ligne.slice(0, m.index) + (m[1] === ";" ? ";" : "");
      if (!avant.trim() || fois(avant, '"') % 2 || fois(avant, "`") % 2) continue;
      if (/^(;|--|!)$/.test(m[2]) && m[1].length < 2) continue;                  // « for (;;) », « git log -- fichier »
      return [avant, ligne.slice(m.index + m[0].length).replace(/\s*(-->|--\}\}|\*\/)\s*$/, ""), ligne.slice(avant.length).trim()];
    }
    return null;
  }
  const colonnes = ligne => ligne.trim().split(/\s{2,}/);
  const propre = s => serre(s).replace(/^(<--|<-|←|->|→|…|\.\.\.|[—–#'!:]\s|\/\/)\s*/g, "").replace(/\s*(…|\.\.\.)$/, "");

  /* « das Haus     la maison » : un tableau à deux colonnes, dont la deuxième parle français. */
  const entete = lignes => {                                                                 // « PSEUDOCODE   JAVA »
    const tete = ((lignes[0] && commentaire(lignes[0])) || [lignes[0] || ""])[0];
    return /\S\s{3,}\S/.test(tete) && tete === tete.toUpperCase() && /\p{Lu}{3}/u.test(tete) && !/[;{}()="]/.test(tete);
  };
  function deuxColonnes(lignes) {
    const droites = lignes.map(colonnes).filter(c => c.length === 2 || c.length === 3).map(c => c[c.length - 1]);
    return !entete(lignes) && droites.length > 0 && droites.reduce((n, d) => n + Math.sign(francais(d)), 0) >= droites.length / 3;
  }
  const paireDeColonnes = cols => cols.length === 2 || (cols.length === 3 && /^\(/.test(cols[2]));

  function pairesDuBloc(lignes) {
    const P = [];
    const ajouter = (genre, g, d) => P.push({ genre, g: serre(g).replace(/^(\d+[.)]|\[ \]|▸|→)\s+/, ""), d: propre(d.replace(/\s{2,}(\/\/|#|--|;|←)\s+/g, " — ")) });
    const tableau = entete(lignes), traduit = deuxColonnes(lignes);

    lignes.forEach((brute, i) => {
      if (tableau && !i) return;
      const c = !COMMENTEE.test(brute) && commentaire(brute);
      if (c) {
        const cols = colonnes(c[0]);
        if (cols.length > 1 && (tableau || francais(cols[1]) > 0)) ajouter("code", tableau ? cols[cols.length - 1] : cols[0], c[1]);
        else ajouter("code", c[0], c[1]);
        return;
      }
      const ligne = brute.replace(/^\s*(\/\/|#+|--|;|•|-|\*)\s+/, "").trim();
      let cols = colonnes(ligne);
      if (/^\d+\s?%$/.test(cols[0])) cols = cols.slice(1);                                 // « 70 %   often   souvent »

      // « frühstücken → prendre le petit-déj     einkaufen → faire les courses »
      if (cols.length > 1 && cols.every(x => /^\S.*?\s?(→|=)\s?\S/.test(x))) {
        cols.forEach(x => { const m = x.match(/^(.*?)\s?(?:→|=)\s?(.*)$/); ajouter("terme", m[1], m[2]); });
        return;
      }
      if (cols.length > 1 && /^=\s/.test(cols[1])) { ajouter("mot", cols[0], cols[1].slice(1)); return; }   // « querer que   = vouloir que »

      // Un seul signe « → », « : » ou « = » entre un terme et ce qu'il veut dire, dit en français.
      const m = ligne.match(/^([^"{}<>→]{1,60}?)(\s+(?:→|->|⇒)\s+|\s+:\s+|:\s+|\s+=\s+)(\S.*)$/);
      if (m && equilibre(m[1]) && !/[;{]$/.test(ligne) && !/→|->|⇒/.test(m[3]) && !/https?$/.test(m[1])) {
        const sens = francais(m[3]), code = /\s=\s/.test(m[1]) || /[()]/.test(m[3]);
        const juste = /→|->|⇒/.test(m[2]) ? sens > 0 || (sens === 0 && !code)
          : sens > 0 && mots(m[3]).length > 1 && m[1].length < 46 && !(/=/.test(m[2]) && /^\d/.test(m[3]));
        if (juste) { ajouter("terme", m[1], m[3]); return; }
      }
      if (COMMENTEE.test(brute)) return;
      if (traduit && paireDeColonnes(cols)) {
        ajouter("mot", cols[0], cols.slice(1).join(" ").replace(/^\((.*)\)$/, "$1"));
      } else if (cols.length === 4 && francais(cols[1]) > 0 && francais(cols[3]) > 0) { ajouter("mot", cols[0], cols[1]); ajouter("mot", cols[2], cols[3]); }
      // Une phrase étrangère, puis sa traduction à la ligne suivante.
      else if (cols.length === 1 && francais(ligne) < 0 && lignes[i + 1] && colonnes(lignes[i + 1]).length === 1 && francais(lignes[i + 1]) > 0) ajouter("mot", ligne, lignes[i + 1].replace(/^\s*[(=→]\s*|\)\s*$/g, ""));
    });
    return P;
  }

  /* Une paire sert à apprendre si elle est entière, claire, ni trop longue ni trop courte. */
  const ETIQUETTE = /^(ex|exemples?|nb|notes?|attention|remarques?|regles?|buts?|idees?|sorties?|resultats?|etapes?|ok|ko|avant|apres|oui|non|cas|pieges?|astuces?|conseils?|objectifs?|roles?|prudence|questions?|reponses?|solutions?|sinon|puis|ici|donc|total|semaines?|jours?|lecons?|actif|passif|bon|mauvais|faux|vrai|correct|incorrect|version|partie|niveau|et|ou|mais|pour|si|c'est|ce|cela|dans|sur|avec|sans|en|chemin|conclusion|ordre|toujours|jamais|idem|un sujet|deux sujets)\b/;
  function utile({ genre, g, d }) {
    if (g.length > 64 || d.length > 120 || d.length < (genre === "code" ? 8 : 3) || nu(g) === nu(d)) return false;
    if ((g.length > 3 && !/\p{L}/u.test(g)) || /^[\s{}()\[\];,.|+\\_=<>/-]*$/.test(g) || (g.length < 2 && !/[%_*?+^$|\\]/.test(g))) return false;
    if (!/\p{L}{2}/u.test(d) || /^(idem|pareil|meme chose|voir |cf\b|ici\b|oui\b|non\b|ok\b|suite\b)/.test(nu(d)) || /[,(:[—-]$/.test(d)) return false;
    if (/^=\s|^\\|[✗✘❌─│┌┐└┘├┤┬┴┼═║]|^[|+]|[→⇒\\]$/.test(g) || fois(g, " | ") > (/^\d/.test(g) ? 0 : 1) || /^[=→⇒]|\( \)|\(o\)/.test(d) || !equilibre(d)) return false;
    if (genre === "mot" && /;$|[_{}<>]/.test(d)) return false;
    if (genre !== "code" && (/^[=+→]|->$| -- /.test(g) || ETIQUETTE.test(nu(g)))) return false;
    return true;
  }

  const blocs = theorie => [...String(theorie).matchAll(/<pre(?![^>]*-texte)[^>]*>([\s\S]*?)<\/pre>/g)].map(m => texte(m[1]).split("\n").filter(l => l.trim()));

  /* Jamais deux fois le même exemple, ni la même explication : à relier, il n'y a qu'une réponse. */
  function uniques(P) {
    const vus = new Set();
    return P.filter(({ g, d }) => {
      const a = "g" + (nu(g).replace(/[^\p{L}\d]/gu, "") || g), b = "d" + nu(d);
      return !vus.has(a) && !vus.has(b) && vus.add(a) && vus.add(b);
    });
  }
  const paires = theorie => uniques(blocs(theorie).flatMap(pairesDuBloc).filter(utile));

  /* Leçon sans exemples expliqués : ses propres questions servent de paires. */
  function pairesDesQuestions(jour) {
    return jour.exercises.concat(jour.final ? jour.final.questions : []).flatMap(q => {
      const d = serre(texte(q.q)), a = q.type === "qcm" ? q.opts[q.a] : q.type === "vf" ? "" : [].concat(q.a)[0], g = serre(texte(a));
      if (!g || g.length > 64 || d.length > 120 || /suivant|parmi|laquelle|lequel|lesquel|cette ligne|ci-dessus/i.test(d)) return [];
      return [{ genre: "question", g, d }];
    });
  }

  /* ---------- hasard et choix ---------- */
  function melange(liste, alea) {
    const t = liste.slice();
    for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(alea() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; }
    return t;
  }
  const morceaux = g => (fois(g, "'") % 2 ? g.match(/(?:"[^"]*"|\S)+/g) : g.match(/(?:"[^"]*"|'[^']*'|[^\s"'])+/g)) || [];
  function valeur({ genre, g, d }) {
    return (g.length >= 4 && g.length <= 42 ? 2 : 0) + (equilibre(g) ? 1 : 0) - (/[,({|&]$|^[.)}\]]/.test(g) ? 2 : 0)
      + (d.length >= 12 && d.length <= 80 ? 1 : 0) - (genre === "code" && (d.length < 12 || /^\d/.test(d)) ? 2 : 0);
  }

  /* ---------- les quatre paliers d'une gamme ---------- */

  /* Compléter : on retire le mot qui distingue cette ligne des autres, et on propose ceux des autres. */
  const JETON = /(?:[$@#]|--?)?[\p{L}_][\p{L}\d_]*(?:['’-][\p{L}\d]+)*/gu;
  const jetons = g => [...g.replace(/"[^"]*"/g, x => " ".repeat(x.length)).matchAll(JETON)].map(m => ({ mot: m[0], i: m.index, appel: g[m.index + m[0].length] === "(" })).filter(j => j.mot.length > 1);
  const famille = j => /^[$@#-]/.test(j.mot) ? j.mot[0] : j.appel ? "(" : j.mot === j.mot.toUpperCase() ? "A" : /^\p{Lu}/u.test(j.mot) ? "Aa" : "a";
  function trou(p, toutes, alea) {
    const ici = jetons(p.g), dit = new Set(mots(p.d)), autres = toutes.filter(x => x !== p).flatMap(x => jetons(x.g));
    if (ici.length < 2) return null;
    const present = new Set(ici.map(j => nu(j.mot)));
    const note = j => 3 / (1 + autres.filter(a => nu(a.mot) === nu(j.mot)).length) + (j.appel ? 1.5 : 0) + (j.mot.length > 3 ? 1 : 0) - (dit.has(nu(j.mot)) ? 1.5 : 0) + alea() / 2;
    for (const j of ici.slice().sort((a, b) => note(b) - note(a))) {
      const choix = [];
      for (const a of melange(autres, alea).sort((x, y) => (famille(y) === famille(j)) - (famille(x) === famille(j)))) {
        if (!present.has(nu(a.mot)) && !choix.some(c => nu(c) === nu(a.mot))) choix.push(a.mot);
        if (choix.length === 3) return { avant: p.g.slice(0, j.i), bon: j.mot, apres: p.g.slice(j.i + j.mot.length), choix: melange(choix.concat(j.mot), alea), aide: p.d, paire: p };
      }
    }
    return null;
  }

  /* Reconstruire : une ligne ou une phrase en désordre, un chemin de menus, une requête. */
  function chemins(jour) {
    const T = [];
    for (const section of String(jour.theory).split(/(?=<h3)/)) {
      const titre = serre(texte((section.match(/<h3[^>]*>([\s\S]*?)<\/h3>/) || [])[1] || jour.title)).replace(/^\d+[.)]\s*/, "");
      for (const lignes of blocs(section)) {
        lignes.forEach(l => {
          const c = commentaire(l), menu = (c ? c[0] : l).trim().replace(/^(\d+[.)]|▸|-)\s+/, "");
          const m = menu.split(/[▸›]/.test(menu) ? /\s*[▸›]\s*/ : /^\p{Lu}[\p{L} ]+ > \p{L}/u.test(menu) ? /\s+>\s+/ : "\n");
          if (m.length >= 3 && m.length <= 7 && m.every(x => x.length > 1 && x.length < 56) && new Set(m).size === m.length) T.push({ sorte: "chemin", aide: c ? propre(c[1]) : titre, morceaux: m });
        });
        const sql = lignes.filter(l => !COMMENTEE.test(l)).map(l => serre((commentaire(l) || [l])[0]));
        const de = sql.findIndex(l => /^SELECT\b/.test(l)), a = sql.findIndex((l, i) => i >= de && /;$/.test(l));
        if (de >= 0 && a - de >= 2 && a - de <= 6 && sql.slice(de + 1, a + 1).every(l => /^(FROM|JOIN|INNER|LEFT|WHERE|GROUP|HAVING|ORDER|LIMIT)\b/.test(l)) && new Set(sql.slice(de, a + 1)).size === a - de + 1) T.push({ sorte: "requête", aide: titre, morceaux: sql.slice(de, a + 1) });
      }
    }
    return T;
  }
  const enDesordre = (m, alea) => { let d; do d = melange(m, alea); while (d.join() === m.join()); return d; };

  function gammes(jour, alea = Math.random) {
    let P = paires(jour.theory);
    if (P.length < 5) P = uniques(P.concat(pairesDesQuestions(jour)));
    const classees = melange(P, alea).sort((a, b) => valeur(b) - valeur(a));
    const base = melange(classees.slice(0, Math.max(6, Math.ceil(P.length / 2))), alea).slice(0, 6);
    const lignes = base.concat(classees.filter(p => !base.includes(p)));

    const completer = [];
    for (const p of lignes) { if (completer.length === 3) break; const t = p.genre !== "question" && p.g.length < 60 && trou(p, P, alea); if (t && !completer.some(c => c.bon === t.bon)) completer.push(t); }

    const ordre = melange(chemins(jour), alea).slice(0, 1).map(t => Object.assign(t, { melange: enDesordre(t.morceaux, alea) }));
    for (const p of lignes) {
      const m = morceaux(p.g);
      if (ordre.length === 2) break;
      if (p.genre !== "question" && m.length >= 4 && m.length <= 9 && new Set(m).size > 1 && m.join(" ") === p.g && equilibre(p.g) && !/(^|\s)([/→↑↓·…|]|\.\.\.)(\s|$)/.test(p.g) && (p.genre === "code" || !/[+«»()=:]/.test(p.g)) && m.filter(x => /^--?\w/.test(x)).length < 2) ordre.push({ sorte: p.genre === "code" ? "ligne" : "phrase", aide: p.d, morceaux: m, melange: enDesordre(m, alea), paire: p });
    }

    const memoire = lignes.filter(p => p.g.length <= 36 && equilibre(p.g) && !/…|\.\.\.|→/.test(p.g)).slice(0, 3);
    return { relier: base.slice(0, 5), completer, ordre, memoire };
  }

  /* 2 : exactement la réponse ; 1 : la même, à un détail près (accent, espace, majuscule) ; 0 : autre chose. */
  function compare(saisie, attendu) {
    const p = s => serre(String(s)).replace(/[’‘]/g, "'").replace(/[“”]/g, '"');
    const detail = s => nu(p(s)).replace(/\s+/g, "").replace(/[.,;!?]+$/, "");
    return p(saisie) === p(attendu) ? 2 : detail(saisie) && detail(saisie) === detail(attendu) ? 1 : 0;
  }

  /* ---------- à l'écran ----------
     Chaque fonction rend une boîte, et appelle « fini(réussi du premier coup) » une seule fois. */
  function el(balise, classe, html) {
    const e = document.createElement(balise);
    if (classe) e.className = classe;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  const net = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const bouton = (classe, html, agir) => { const b = el("button", classe, html); b.type = "button"; b.addEventListener("click", agir); return b; };

  function boite(consigne, fini) {
    const b = el("div", "exo gamme"), retour = el("div", "feedback");
    retour.setAttribute("role", "status");
    b.append(el("div", "q", consigne));
    let clos = false;
    return { b, retour, clore(ok, html, premierCoup = ok) {
      if (html !== undefined) { retour.className = "feedback show " + (ok ? "ok" : "ko"); retour.innerHTML = html; retour.scrollIntoView({ block: "nearest" }); }
      if (!clos) { clos = true; b.classList.add(ok ? "done-ok" : "done-ko"); fini(premierCoup); }
    } };
  }

  /* Une question déjà vue (échauffement, révision du jour). Son contenu vient du carnet : seules les
     balises de mise en forme passent. */
  const PERMISES = /^(code|strong|em|b|i|br|pre|sub|sup|span|p|ul|ol|li|u|small)$/i;
  function sur(html) {
    const d = new DOMParser().parseFromString(String(html), "text/html").body;
    d.querySelectorAll("*").forEach(e => { if (!PERMISES.test(e.tagName)) e.replaceWith(...e.childNodes); else [...e.attributes].forEach(a => { if (a.name !== "class") e.removeAttribute(a.name); }); });
    return d.innerHTML;
  }
  function question(q, fini) {
    const { b, retour, clore } = boite(sur(q.q), fini);
    const options = q.type === "vf" ? ["Vrai", "Faux"] : q.type === "qcm" ? q.opts : null, bonne = q.type === "vf" ? (q.a === true ? 0 : 1) : q.a;
    const fin = (ok, attendu) => clore(ok, (ok ? "✅ Bonne réponse !" : "❌ Pas cette fois. La réponse : <strong>" + attendu + "</strong>") + (q.exp ? '<div class="exp">' + sur(q.exp) + "</div>" : ""));
    if (options) {
      const boutons = melange(options.map((o, k) => bouton("choix", sur(o), function () {
        boutons.forEach(x => { x.disabled = true; });
        this.classList.add(k === bonne ? "ok" : "ko"); boutons.find(x => x.k === bonne).classList.add("ok");
        fin(k === bonne, sur(options[bonne]));
      })).map((x, k) => Object.assign(x, { k })), q.type === "vf" ? () => .99 : Math.random);
      b.append(...boutons);
    } else {
      const bonnes = [].concat(q.a);
      b.append(saisie(q.ph || "Ta réponse…", v => { fin(bonnes.some(a => compare(v, a) || (nu(a) && nu(a) === nu(v.trim()))), net(bonnes[0])); return true; }));
    }
    b.append(retour);
    return b;
  }

  /* L'aide écrite dans une case se coupe au téléphone, et s'efface dès qu'on écrit : au-delà de vingt signes, elle passe au-dessus. */
  function aide(champ, texte) {
    if ((texte || "").length > 20) { champ.before(el("p", "aide-case", net(texte))); champ.placeholder = "Ta réponse…"; }
  }

  function saisie(invite, valider) {
    const f = el("form", "saisie"), champ = el("input"), ok = el("button", "check", "Vérifier");
    Object.assign(champ, { type: "text", placeholder: invite, autocomplete: "off", spellcheck: false }); champ.setAttribute("aria-label", invite); champ.setAttribute("autocapitalize", "off");
    f.append(champ, ok); aide(champ, invite);
    f.addEventListener("submit", e => { e.preventDefault(); if (champ.value.trim() && valider(champ.value)) champ.disabled = ok.disabled = true; });
    return f;
  }

  const LIGNE = p => p.genre === "code" ? "<code>" + net(p.g) + "</code>" : net(p.g);

  function relier(paires, fini) {
    const { b, retour, clore } = boite("Associe chaque élément à son explication.", fini), table = el("div", "relier");
    let choisi = null, erreurs = 0, reste = paires.length;
    const cote = (liste, rendre) => { const c = el("div"); liste.forEach(p => { const x = bouton("choix", rendre(p), () => toucher(x)); x.paire = p; x.cote = c; x.setAttribute("aria-pressed", "false"); c.append(x); }); return c; };
    function toucher(x) {
      if (choisi) { choisi.classList.remove("pris"); choisi.setAttribute("aria-pressed", "false"); }
      if (!choisi || choisi.cote === x.cote) { choisi = choisi === x ? null : x; if (choisi) { x.classList.add("pris"); x.setAttribute("aria-pressed", "true"); } return; }
      const deux = [choisi, x]; choisi = null;
      if (deux[0].paire === deux[1].paire) {
        deux.forEach(e => { e.classList.add("ok"); e.disabled = true; });
        if (!--reste) clore(true, erreurs ? "✅ Tout est relié, avec " + erreurs + " essai" + (erreurs > 1 ? "s" : "") + " en trop." : "✅ Sans une seule erreur !", !erreurs);
      } else { erreurs++; deux.forEach(e => { e.classList.add("ko"); setTimeout(() => e.classList.remove("ko"), 500); }); }
    }
    table.append(cote(paires, LIGNE), cote(melange(paires, Math.random), p => net(p.d)));
    b.append(table, retour);
    return b;
  }

  function completer(t, fini) {
    const { b, retour, clore } = boite("Complète : <em>" + net(t.aide) + "</em>", fini);
    const vide = el("span", "vide", "?"), ligne = el("p", "ligne-code"), choix = el("div", "etiquettes");
    ligne.append(t.avant, vide, t.apres);
    let essais = 0;
    t.choix.forEach(c => choix.append(bouton("etiquette", net(c), function () {
      if (c !== t.bon) { essais++; this.classList.add("ko"); this.disabled = true; return; }
      vide.textContent = c; vide.classList.add("plein"); choix.querySelectorAll("button").forEach(x => { x.disabled = true; }); this.classList.add("ok");
      clore(true, essais ? "✅ C'est ça, au " + (essais + 1) + "e essai." : "✅ Du premier coup !", !essais);
    })));
    b.append(ligne, choix, retour);
    return b;
  }

  const DESORDRE = { ligne: "Remets la ligne dans l'ordre", phrase: "Remets les mots dans l'ordre", chemin: "Remets le chemin des menus dans l'ordre", "requête": "Remets la requête dans l'ordre" };
  function ordre(o, fini) {
    const { b, retour, clore } = boite(DESORDRE[o.sorte] + " : <em>" + net(o.aide) + "</em>", fini);
    const reponse = el("div", "etiquettes reponse"), reserve = el("div", "etiquettes"), entre = o.sorte === "chemin" ? " ▸ " : o.sorte === "requête" ? "\n" : " ";
    if (o.sorte === "requête") b.classList.add("en-colonne");
    let essais = 0;
    const pieces = o.melange.map(m => bouton("etiquette", net(m), function () { (this.parentNode === reserve ? reponse : reserve).append(this); verifier.disabled = reserve.childElementCount > 0; pieces.forEach(p => p.classList.remove("ok", "ko")); }));
    const verifier = bouton("check", "Vérifier", () => {
      const posees = [...reponse.children], juste = posees.map(p => p.textContent).join("\n") === o.morceaux.join("\n");
      if (!juste) posees.forEach((p, i) => p.classList.add(p.textContent === o.morceaux[i] ? "ok" : "ko"));
      if (!juste && !essais++) { retour.className = "feedback show ko"; retour.textContent = "Presque : ce qui est en vert est bien placé. Touche une étiquette pour la reprendre."; return; }
      pieces.concat(verifier).forEach(p => { p.disabled = true; });
      clore(juste, juste ? (essais ? "✅ C'est ça, au 2e essai." : "✅ Du premier coup !") : "Voici l'ordre attendu :<p class=\"ligne-code\">" + net(o.morceaux.join(entre)) + "</p>", juste && !essais);
    });
    verifier.disabled = true;
    reserve.append(...pieces); b.append(reponse, reserve, verifier, retour);
    return b;
  }

  const INVITE = { code: "Quelle ligne fait ceci ?", mot: "Comment le dit-on ?", terme: "De quoi s'agit-il ?", question: "" };
  function memoire(p, fini) {
    const { b, retour, clore } = boite((INVITE[p.genre] ? INVITE[p.genre] + " " : "") + "<em>" + net(p.d) + "</em>", fini);
    const oubli = bouton("lien", "Je ne sais plus", () => montrer(""));
    const champ = saisie("Écris-le de mémoire…", v => { montrer(v); return true; });
    function montrer(v) {
      const accord = v ? compare(v, p.g) : 0, attendu = '<p class="ligne-code">' + net(p.g) + "</p>";
      champ.querySelectorAll("input,button").forEach(x => { x.disabled = true; }); oubli.remove();
      if (accord) return clore(true, accord === 2 ? "✅ Exactement !" : "✅ C'est ça, à un détail près :" + attendu);
      if (!v) return clore(false, "La réponse, à relire une fois à voix haute :" + attendu);
      retour.className = "feedback show"; retour.innerHTML = "Compare avec la leçon :" + attendu;
      const juger = ok => { choix.remove(); clore(ok); };
      const choix = el("div", "etiquettes"); choix.append(bouton("etiquette", "J'avais juste, autrement écrit", () => juger(true)), bouton("etiquette", "Je la reverrai", () => juger(false)));
      retour.append(choix);
    }
    b.append(champ, oubli, retour);
    return b;
  }

  /* Un dessin fait de caractères (boîtes, branches, colonnes larges) ne supporte pas qu'on déplace ses morceaux. Une arborescence, si. */
  const dessin = lignes => lignes.some(l => /[─┌┐┘┬┴┼║═●]|\+-{2,}|-{2,}\+/.test(l.replace(/[├└]─+/g, "")) || (/^[\s|│\\/]*[|│\\/][\s|│\\/]*$/.test(l) && l.trim() !== "//") || /^.{50,}$/.test((l.match(/^.*\S\s{3,}\S.*\S\s{3,}\S+/) || [""])[0]));

  /* Un exemple commenté, ou un tableau de vocabulaire, se lit sur deux colonnes sans défiler de côté.
     « Deviner d'abord » cache les explications : on les découvre une par une. */
  function separer(l, etiquettes) {                                                          // [exemple, "", traduction]
    const cols = colonnes(l), m = (etiquettes && l.match(/^(\s*\S[^:]*?)\s+(:\s.*)$/))
      || (paireDeColonnes(cols) && l.match(/^(\s*\S.*?)\s{2,}(\S.*)$/))
      || (cols.length === 3 && l.match(/^(\s*\S.*\S)\s{2,}((?:→|->).*)$/));
    return m && [m[1], "", m[2]];
  }
  function annoter(pre) {
    if (pre.classList.contains("at-terminal")) return;                                       // ce qu'un terminal a répondu se montre tel quel
    const lignes = texte(pre.innerHTML).replace(/\n$/, "").split("\n"), nues = lignes.filter(l => l.trim() && !COMMENTEE.test(l));
    const traduit = deuxColonnes(nues) && nues.filter(l => colonnes(l).length > 2 && !separer(l)).length * 3 <= nues.length;    // un vrai tableau à trois colonnes reste tel quel
    const etiquettes = nues.some(l => /\S\s{2,}:\s/.test(l));                                  // « Phase 1   : revoir… »
    const C = lignes.map(l => COMMENTEE.test(l) ? null : commentaire(l) || (traduit ? separer(l, etiquettes) : null)), nombre = C.filter(Boolean).length;
    if (!nombre || pre.querySelector("a, button") || dessin(lignes.map((l, i) => C[i] ? C[i][0] : l))) return;
    pre.classList.add("annote"); pre.textContent = "";
    const notes = [];
    lignes.forEach((l, i) => {
      const c = C[i], t = c ? c[0].trimEnd() : l, r = l.search(/\S|$/), code = el("span", "l"), x = el("span", "x");
      code.append(el("span", "bord", net(t.slice(0, r + 1))), t.slice(r + 1)); code.style.setProperty("--retrait", r); if (c) { x.textContent = c[2].replace(/« /g, "«\u00a0").replace(/ ([»?!:;])/g, "\u00a0$1"); notes.push(x); } else code.classList.add("seule");
      pre.append(code, ...(c ? [x] : []), "\n");
    });
    if (nombre < 3) return;
    const montrer = x => { x.classList.remove("cache"); x.removeAttribute("role"); x.removeAttribute("tabindex"); if (!notes.some(y => y.classList.contains("cache"))) b.textContent = "🤔 Deviner d'abord"; };
    const b = bouton("lien", "🤔 Deviner d'abord", () => {
      const cachees = notes.some(x => x.classList.contains("cache"));
      if (cachees) return notes.forEach(montrer);
      notes.forEach(x => { x.classList.add("cache"); x.setAttribute("role", "button"); x.tabIndex = 0; x.setAttribute("aria-label", "Montrer l'explication"); });
      b.textContent = "Tout montrer";
    });
    pre.addEventListener("click", e => { if (e.target.classList.contains("cache")) montrer(e.target); });
    pre.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("cache")) { e.preventDefault(); montrer(e.target); } });
    pre.after(b);
  }

  /* Une carte du carnet : une question déjà rencontrée, ou une paire à retrouver de mémoire. */
  const carte = (c, fini) => c.q ? question(c.q, fini) : memoire(c.p, fini);

  /* Une suite d'exercices, un par écran : la révision du jour, un défi. liste : [[titre, poser(fini)]]. */
  function enchainer(zone, liste, fin) {
    const avance = el("progress"), s = el("section", "card"), pied = el("div", "pied-etape"), ou = el("span", "ou"), suite = bouton("suite", "", () => { i++; montrer(); });
    let i = 0, justes = 0;
    avance.max = liste.length; avance.setAttribute("aria-label", "Avancement");
    pied.append(ou, suite); zone.replaceChildren(avance, s, pied);
    function montrer() {
      avance.value = i;
      if (i === liste.length) return fin(justes);
      const [titre, poser] = liste[i];
      ou.textContent = (i + 1) + " sur " + liste.length; suite.textContent = "Passer"; suite.className = "suite passer";
      s.replaceChildren(el("h3", "", titre), poser(ok => { justes += ok; suite.textContent = i + 1 < liste.length ? "Continuer" : "Terminer"; suite.className = "suite"; suite.focus({ preventScroll: true }); }));
      s.firstChild.tabIndex = -1; s.firstChild.focus({ preventScroll: true }); if (i) avance.scrollIntoView({ block: "start" });
    }
    montrer();
  }

  /* Les données d'une autre leçon (échauffement, défi). Il faut un serveur : un fichier ouvert seul ne peut pas en lire un autre. */
  const lire = adresse => fetch(adresse).then(r => r.text()).then(h => new Function(h.match(/<script>\s*(var DAY = [\s\S]*?)<\/script>/)[1] + "; return DAY;")());

  return { texte, nu, mots, lire, paires, gammes, compare, melange, annoter, el, net, bouton, aide, question, relier, completer, ordre, memoire, carte, enchainer };
})();
if (typeof module !== "undefined") module.exports = Exercices;
