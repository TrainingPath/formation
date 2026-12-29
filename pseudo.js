/* Le pseudocode du cours d'algorithmique, joué pour de vrai : Pseudo.jouer(texte, saisies).
   Rend { ligne, erreur } quand l'algorithme ne se lit pas ; sinon { sortie, arret, ligne } : ce qu'il affiche, et ce
   qui l'a arrêté en route s'il n'est pas allé au bout. Les messages s'adressent à l'élève.
   1. les valeurs    ce qu'une case peut contenir, et comment on l'affiche
   2. découper       le texte en mots et en signes
   3. lire           ces mots : chaque instruction devient une fonction
   4. jouer          ces fonctions, en comptant les tours pour arrêter une boucle sans fin
   jeu.js s'en sert dans la page ; _verify_jeu.js, pour prouver les épisodes. */
var Pseudo = (function () {
  "use strict";
  const TOURS = 100000, APPELS = 200;                              // au-delà, ça ne s'arrêtera plus
  class Faute extends Error { constructor(j, quoi) { super(quoi); this.ligne = j.ligne; } }
  const faute = (j, quoi) => { throw new Faute(j, quoi); };
  const nu = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();            // écrire, Ecrire et ÉCRIRE se valent

  /* ---------- 1. les valeurs ---------- */
  class Tableau { constructor(nom, cases) { this.nom = nom; this.cases = cases; } }
  class Attente { constructor(nom, genre) { this.nom = nom; this.genre = genre; this.suite = []; } }       // une pile ou une file
  const dire = v => v === true ? "VRAI" : v === false ? "FAUX" : v === undefined ? " " : typeof v === "number" ? String(Math.round(v * 1e6) / 1e6)
    : v instanceof Tableau ? v.cases.map(c => c instanceof Tableau ? dire(c) : "[ " + dire(c) + " ]").join(v.cases[0] instanceof Tableau ? "\n" : "")
      : v instanceof Attente ? v.suite.map(c => "[ " + dire(c) + " ]").join("") : v;
  const nommer = v => typeof v === "string" ? "le texte « " + v + " »" : v instanceof Tableau ? "le tableau « " + v.nom + " »" : dire(v);
  const TYPES = { ENTIER: Number.isInteger, REEL: v => typeof v === "number", CHAINE: v => typeof v === "string", BOOLEEN: v => typeof v === "boolean" };

  function ranger(m, j, v) {
    if (m.compteurs.includes(j.v)) faute(j, "Dans un POUR, on ne touche pas au compteur : la boucle s'occupe elle-même de « " + j.v + " ».");
    const type = m.types && m.types[j.v];
    if (m.types && !type) faute(j, "« " + j.v + " » n'est pas déclarée : sa place est après VARIABLES, avant DEBUT.");
    if (TYPES[type] && !TYPES[type](v)) faute(j, "« " + j.v + " » est de type " + type + " : impossible d'y ranger " + nommer(v) + ".");
    m.cases[j.v] = v;
  }
  function relire(m, j) {
    if (j.v in m.cases) return m.cases[j.v];
    const proche = Object.keys(Object.assign({}, m.types, m.cases)).find(n => n !== j.v && nu(n) === j.cle);
    faute(j, proche ? "« " + j.v + " » et « " + proche + " » sont deux noms différents : les majuscules comptent."
      : m.fonction && !(m.types && m.types[j.v]) ? "« " + j.v + " » n'existe pas dans cette fonction : elle ne voit que ce qu'on lui donne, et ses propres variables."
        : "« " + j.v + " » ne contient encore rien." + (m.types && m.types[j.v] ? "" : " Si c'est un texte, il lui faut des guillemets."));
  }
  function place(t, i, j) {                                        // vérifie qu'une case existe, et rend son rang
    const n = t instanceof Tableau ? t.cases.length : typeof t === "string" ? t.length : faute(j, dire(t) + " n'est pas un tableau.");
    if (!Number.isInteger(i)) faute(j, "Un numéro de case est un entier, pas " + nommer(i) + ".");
    if (i < 1 || i > n) faute(j, "Débordement : " + nommer(t) + " n'a pas de case " + i + ", elles vont de 1 à " + n + ".");
    return i - 1;
  }

  const nombre = (x, j) => typeof x === "number" ? x : faute(j, "« " + j.v + " » calcule avec des nombres, pas avec " + nommer(x) + "." + (j.cle === "+" && typeof x === "string" ? " Pour coller des textes, c'est &." : ""));
  const logique = (x, j) => typeof x === "boolean" ? x : faute(j, "« " + j.v + " » attend du VRAI ou du FAUX, pas " + nommer(x) + ".");
  const calcul = f => (a, b, j) => f(nombre(a, j), nombre(b(), j), j);
  const entiers = f => calcul((a, b, j) => { [a, b].forEach(x => Number.isInteger(x) || faute(j, "« " + j.v + " » ne partage que des entiers, pas " + dire(x) + ".")); return b ? f(a, b) : faute(j, "Impossible de diviser par zéro."); });
  const compare = f => (a, b, j) => { b = b(); return typeof a === typeof b && (typeof a !== "boolean" || /[=≠]/.test(j.cle)) ? f(a, b) : faute(j, "Impossible de comparer " + nommer(a) + " et " + nommer(b) + " avec " + j.v + "."); };
  const PRODUIT = { "*": calcul((a, b) => a * b), "/": calcul((a, b, j) => b ? a / b : faute(j, "Impossible de diviser par zéro.")), DIV: entiers((a, b) => Math.trunc(a / b)), MOD: entiers((a, b) => a % b) };
  const SOMME = { "+": calcul((a, b) => a + b), "-": calcul((a, b) => a - b) };
  const COLLE = { "&": (a, b) => dire(a) + dire(b()) };
  const COMPARE = { "=": compare((a, b) => a === b), "≠": compare((a, b) => a !== b), "<": compare((a, b) => a < b), ">": compare((a, b) => a > b), "<=": compare((a, b) => a <= b), ">=": compare((a, b) => a >= b) };
  const ET = { ET: (a, b, j) => logique(a, j) && logique(b(), j) }, OU = { OU: (a, b, j) => logique(a, j) || logique(b(), j) };       // la seconde moitié n'est lue que si elle compte
  const texteOu = (v, j) => typeof v === "string" ? v : faute(j, j.v + " attend un texte, pas " + nommer(v) + ".");
  const attente = (v, j) => v instanceof Attente ? v.suite : faute(j, dire(v) + " n'est ni une pile, ni une file.");
  const sortir = (geste, manque) => (v, j) => attente(v, j).length ? geste(v.suite) : faute(j, "« " + v.nom + " » est vide : il n'y a rien à " + manque + ".");
  const OUTILS = {
    TAILLE: (v, j) => v instanceof Tableau ? v.cases.length : faute(j, "TAILLE compte les cases d'un tableau, pas de " + nommer(v) + "."),
    LONGUEUR: (v, j) => texteOu(v, j).length, MAJUSCULE: (v, j) => texteOu(v, j).toUpperCase(), MINUSCULE: (v, j) => texteOu(v, j).toLowerCase(),
    ABS: (v, j) => Math.abs(nombre(v, j)), ARRONDI: (v, j, n = 0) => Math.round(nombre(v, j) * 10 ** n) / 10 ** n,
    ESTVIDE: (v, j) => !attente(v, j).length, SOMMET: sortir(s => s[s.length - 1], "regarder"), DEPILER: sortir(s => s.pop(), "dépiler"), DEFILER: sortir(s => s.shift(), "défiler")
  };

  /* ---------- 2. découper ---------- */
  const JETON = /(\n)|[^\S\n]+|\/\/.*|\/\*[\s\S]*?\*\/|"([^"\n]*)"|(\d+(?:\.\d+)?)|((?:JUSQU['’ ]?[^\S\n]?[AÀ]|TANT[^\S\n]?QUE|FIN[^\S\n](?:SI|POUR|TANT[^\S\n]?QUE)|SINON[^\S\n]+SI)(?![\p{L}\d_])|[\p{L}_][\p{L}\d_]*)|(<-|<=|>=|<>|\.\.|\+\+|\+=|:=|[^])/giu;
  const SIGNES = { "<-": "←", "≤": "<=", "≥": ">=", "<>": "≠", "×": "*", "−": "-", "÷": "/" };
  function decouper(texte) {
    const jetons = []; let ligne = 1, debut = true;
    for (const [tout, saut, chaine, chiffres, mot, signe] of texte.replace(/[“”]/g, '"').matchAll(JETON)) {
      const j = { v: tout, ligne, debut };
      if (chaine !== undefined) jetons.push(Object.assign(j, { v: chaine, valeur: chaine }));
      else if (chiffres) jetons.push(Object.assign(j, { valeur: +chiffres }));
      else if (mot) jetons.push(Object.assign(j, { mot: true, cle: nu(mot).replace(/[^\w]/g, "") }));
      else if (signe) jetons.push(Object.assign(j, { cle: SIGNES[signe] || signe }));
      ligne += tout.split("\n").length - 1;
      debut = saut ? true : debut && /^(\s|\/[/*])/.test(tout);
    }
    jetons.push({ v: "la fin", ligne, debut: true, fin: true });
    jetons.forEach((j, i) => { if (/^(DEBUT|FIN)$/.test(j.cle) && !(j.debut && jetons[i + 1].debut)) j.cle += "_"; });       // au milieu d'une ligne, « fin » n'est qu'un nom
    return jetons;
  }

  /* ---------- 3. lire ---------- */
  const FERME = new Set("ALORS SINON SINONSI FINSI FAIRE FINTANTQUE FINPOUR JUSQUA FIN DEBUT".split(" "));
  const DECLARE = "VARIABLES VARIABLE VAR CONSTANTES CONSTANTE CONST".split(" ");
  const MOTS = new Set([...FERME, ...DECLARE, ..."ALGORITHME SI TANTQUE POUR REPETER ET OU NON DIV MOD VRAI FAUX FONCTION PROCEDURE RETOURNER".split(" ")]);

  function lire(texte) {
    const J = decouper(texte), fonctions = {}; let k = 0;
    const voir = () => J[k], est = (...cles) => cles.includes(J[k].cle), prendre = () => J[k++];
    const attendre = (cle, quoi, j = J[k]) => est(cle) ? prendre() : est("←") ? faute(J[k], "La flèche ← range une valeur. Pour poser une question, c'est =.") : faute(j, quoi);
    const recette = J.some(j => j.cle === "DEBUT") && !J.some(j => j.cle && !j.mot && !/^[',.!-]$/.test(j.cle));      // comme au jour 1 : que des phrases, à suivre une à une
    const nom = quoi => voir().mot && !MOTS.has(voir().cle) ? prendre() : faute(voir(), quoi + ", pas « " + voir().v + " ».");

    /* les expressions, de la plus faible priorité à la plus forte */
    const suite = (plusFort, ops) => () => {
      let g = plusFort();
      while (ops[voir().cle]) { const j = prendre(), a = g, b = plusFort(), op = ops[j.cle]; g = m => op(a(m), () => b(m), j); }
      return g;
    };
    const colle = suite(suite(suite(atome, PRODUIT), SOMME), COLLE);
    function comparaison() {
      if (est("NON")) { const j = prendre(), a = comparaison(); return m => !logique(a(m), j); }
      const a = colle();
      if (est("←") && J[k].v === "<-") { J.splice(k, 1, Object.assign({}, J[k], { v: "<", cle: "<" }), Object.assign({}, J[k], { v: "-", cle: "-" })); }       // x <-1 : plus petit que moins un
      if (!COMPARE[voir().cle]) return a;
      const j = prendre(), b = colle();
      if (COMPARE[voir().cle]) faute(voir(), "Une seule comparaison à la fois : écris-en deux, reliées par ET.");
      return m => COMPARE[j.cle](a(m), () => b(m), j);
    }
    const expression = suite(suite(comparaison, ET), OU);
    function atome() {
      const j = prendre();
      if (j.valeur !== undefined) return () => j.valeur;
      if (j.cle === "VRAI" || j.cle === "FAUX") return () => j.cle === "VRAI";
      if (j.cle === "-") { const a = atome(); return m => -nombre(a(m), j); }
      if (j.cle === "(") { const a = expression(); attendre(")", "Une parenthèse s'ouvre et ne se referme pas."); return a; }
      if (j.mot && !MOTS.has(j.cle)) return est("(") ? appel(j) : acces(j).lire;
      k--;
      return faute(j, j.cle === '"' ? "Un texte s'ouvre avec des guillemets et ne se referme pas." : j.fin || j.debut ? "La ligne d'avant s'arrête trop tôt : il manque une valeur." : "Il manque une valeur avant « " + j.v + " ».");
    }
    function acces(j) {                                            // une variable, ou l'une de ses cases : t[i], t[i][j]
      let lieu = { lire: m => relire(m, j), ecrire: (m, v) => ranger(m, j, v) };
      while (est("[")) {
        const c = prendre(), base = lieu, rang = expression();
        attendre("]", "Un crochet s'ouvre et ne se referme pas.");
        lieu = {
          lire(m) {
            const t = base.lire(m), i = rang(m), p = place(t, i, c);
            return typeof t === "string" ? t[p] : t.cases[p] === undefined ? faute(c, "La case " + i + " de « " + t.nom + " » est encore vide.") : t.cases[p];
          },
          ecrire(m, v) {
            const t = base.lire(m), i = rang(m), p = place(t, i, c);
            if (typeof t === "string") faute(c, "On lit une lettre d'un texte, on ne la remplace pas.");
            t.cases[p] = v;
          }
        };
      }
      return lieu;
    }
    function valeurs() {                                           // ce qui est entre les parenthèses d'un appel
      const l = [];
      prendre();
      while (!est(")")) { l.push(expression()); if (est(",")) prendre(); else if (!est(")")) faute(voir(), voir().fin || voir().debut ? "Une parenthèse s'ouvre et ne se referme pas." : "Il faut une virgule avant « " + voir().v + " »."); }
      prendre();
      return l;
    }
    function appel(j, seul) {                                      // seul : une instruction, dont on n'attend pas de résultat
      const args = valeurs(), outil = OUTILS[j.cle];
      if (outil) return m => { const [a, ...reste] = args.map(x => x(m)); return a === undefined ? faute(j, j.v + " attend une valeur.") : outil(a, j, ...reste); };
      return m => {
        const f = fonctions[j.v], proche = Object.keys(fonctions).find(n => nu(n) === j.cle);
        if (!f) faute(j, proche ? "« " + j.v + " » et « " + proche + " » sont deux noms différents." : "Aucune fonction ne s'appelle « " + j.v + " ».");
        if (args.length !== f.params.length) faute(j, "« " + j.v + " » attend " + f.params.length + " valeur(s), et en reçoit " + args.length + ".");
        const recus = args.map(x => x(m)), b = bulle(m.p, f.declarations);
        tour(m, j);
        if (++m.p.appels > APPELS) faute(j, "« " + j.v + " » s'appelle elle-même sans fin : elle n'arrive jamais à un cas qui l'arrête.");
        f.params.forEach((x, i) => { if (b.types) b.types[x.v] = x.type || "?"; if (TYPES[x.type] && !TYPES[x.type](recus[i])) faute(j, "« " + x.v + " » est de type " + x.type + " : impossible d'y ranger " + nommer(recus[i]) + "."); b.cases[x.v] = recus[i]; });
        const r = f.corps(b);
        m.p.appels--;
        if (!seul && !r) faute(j, f.rend ? "« " + j.v + " » se termine sans RETOURNER : elle ne renvoie rien." : "« " + j.v + " » est une procédure : elle fait, mais elle ne renvoie rien.");
        return r && r.v;
      };
    }

    /* les instructions : une fonction chacune, qui rend { v } quand elle rencontre RETOURNER */
    function bloc(ouvre, manque, ...fins) {
      const l = [];
      while (!est(...fins)) { if (voir().fin || FERME.has(voir().cle)) faute(voir().fin ? ouvre : voir(), voir().fin ? manque : "« " + voir().v + " » ne va pas ici. " + manque); l.push(instruction()); }
      return m => { for (const faire of l) { const r = faire(m); if (r) return r; } };
    }
    const tour = (m, j) => { if (++m.p.tours > TOURS) faute(j, "Ça ne s'arrête plus : rien ne change ce qui doit mettre fin à la répétition."); };
    function instruction() {
      const j = voir(), faire = UNE[j.cle] && J[k + 1].cle !== "←" ? UNE[prendre().cle](j) : autre(), apres = voir();
      if (est(";")) prendre();
      else if (!apres.debut && !FERME.has(apres.cle)) faute(apres, apres.cle === "=" ? "« = » compare deux valeurs. Pour en ranger une, c'est la flèche ←." : "Je ne comprends pas la fin de cette ligne, à partir de « " + apres.v + " ».");
      return faire;
    }
    const UNE = {
      SI(j) {
        const cas = [], branche = (...fins) => { const ouvre = J[k - 1]; if (est(...fins)) faute(ouvre, "Il n'y a rien après « " + ouvre.v + " » : que faut-il faire dans ce cas ?"); return bloc(j, "Ce SI n'est jamais refermé : il lui faut FINSI.", ...fins); };
        let sinon = () => undefined, si = true;
        while (si) {
          const c = expression(); attendre("ALORS", "Après la condition d'un SI, il faut ALORS.", J[k - 1]);
          cas.push([c, branche("SINONSI", "SINON", "FINSI")]);
          si = est("SINONSI") && prendre();
        }
        if (est("SINON")) { prendre(); sinon = branche("FINSI"); }
        prendre();
        return m => { for (const [c, faire] of cas) if (logique(c(m), j)) return faire(m); return sinon(m); };
      },
      TANTQUE(j) {
        const c = expression(); attendre("FAIRE", "Après la condition d'un TANT QUE, il faut FAIRE.", J[k - 1]);
        const corps = bloc(j, "Ce TANT QUE n'est jamais refermé : il lui faut FINTANTQUE.", "FINTANTQUE"); prendre();
        return m => { while (logique(c(m), j)) { tour(m, j); const r = corps(m); if (r) return r; } };
      },
      REPETER(j) {
        const corps = bloc(j, "Ce RÉPÉTER ne sait pas quand s'arrêter : il lui faut JUSQU'À.", "JUSQUA"); prendre();
        const c = expression();
        return m => { do { tour(m, j); const r = corps(m); if (r) return r; } while (!logique(c(m), j)); };
      },
      POUR(j) {
        const i = nom("Après POUR, il faut un compteur");
        attendre("DE", "Un compteur part DE quelque part : POUR " + i.v + " DE … A … FAIRE."); const de = expression();
        attendre("A", "Il manque « A » : jusqu'où va le compteur ?"); const a = expression();
        const pas = est("PAS") ? (prendre(), expression()) : () => 1;
        attendre("FAIRE", "À la fin de la ligne du POUR, il faut FAIRE.", J[k - 1]);
        const corps = bloc(j, "Ce POUR n'est jamais refermé : il lui faut FINPOUR.", "FINPOUR"); prendre();
        return m => {
          const debut = nombre(de(m), j), fin = nombre(a(m), j), p = nombre(pas(m), j) || faute(j, "Un pas de 0 n'avance jamais.");
          let x = debut;
          if (m.compteurs.includes(i.v)) faute(i, "« " + i.v + " » compte déjà les tours de la boucle du dehors : il faut un autre nom.");
          m.compteurs.push(i.v);
          for (; p > 0 ? x <= fin : x >= fin; x += p) {
            tour(m, j); m.cases[i.v] = x;
            const r = corps(m); if (r) return r;
          }
          m.cases[i.v] = x; m.compteurs.pop();
        };
      },
      RETOURNER(j) { const v = voir().debut || FERME.has(voir().cle) ? () => undefined : expression(); return m => m.fonction ? { v: v(m) } : faute(j, "RETOURNER n'a de sens que dans une fonction."); },
      ECRIRE() {
        const l = est("(") ? valeurs() : [expression()]; let saut = "\n";
        while (est(",")) { prendre(); l.push(expression()); }                                  // Écrire "a", b : sans parenthèses
        if (est("SANS") && !voir().debut) { saut = ""; while (!voir().debut && !est(";") && !FERME.has(voir().cle)) prendre(); }       // « sans saut de ligne »
        return m => { const t = l.map(x => dire(x(m))).join("") + saut; m.p.sortie += t; };             // d'abord calculer : une fonction appelée ici peut écrire, elle aussi
      },
      ALLER() { while (!voir().debut && !est(";")) prendre(); return m => { m.p.sortie += "\n"; }; },                                   // « Aller à la ligne »
      LIRE(j) {
        const l = [], ouvre = est("(") && prendre();
        do { const v = nom("Lire attend une variable"); l.push([v, acces(v)]); } while (est(",") && prendre());
        if (ouvre) attendre(")", "Une parenthèse s'ouvre et ne se referme pas.");
        return m => l.forEach(([v, lieu]) => {
          if (!m.p.saisies.length) faute(j, "Lire attend une réponse, et plus personne ne tape rien.");
          const s = m.p.saisies.shift();
          m.p.sortie += "⌨ " + s + "\n";                                                       // ce qu'on tape se voit, comme dans un vrai dialogue
          lieu.ecrire(m, /^-?\d+(\.\d+)?$/.test(s) && (m.types || {})[v.v] !== "CHAINE" ? +s : s);
        });
      },
      ECHANGER() { const a = acces(nom("On échange deux variables")); attendre("ET", "On échange une chose ET une autre."); const b = acces(nom("On échange deux variables")); return m => { const x = a.lire(m); a.ecrire(m, b.lire(m)); b.ecrire(m, x); }; },
      EMPILER: j => poser(j, "pile"), ENFILER: j => poser(j, "file")
    };
    UNE.AFFICHER = UNE.ECRIRE;                                     // le cours dit les deux
    function poser(j, genre) {                                     // la première valeur posée crée la pile, ou la file
      const v = J[k + 1], l = est("(") ? valeurs() : [];
      if (l.length !== 2 || !v.mot) faute(j, j.v + " attend une " + genre + ", puis une valeur.");
      return m => { if (!(v.v in m.cases)) m.cases[v.v] = new Attente(v.v, genre); attente(l[0](m), j).push(l[1](m)); };
    }
    function phrase() {
      const l = texte.split("\n")[prendre().ligne - 1].replace(/\/\/.*/, "").trim();
      while (!voir().debut) prendre();
      return m => { m.p.sortie += l + "\n"; };
    }
    function autre() {
      if (FERME.has(voir().cle)) faute(voir(), "« " + voir().v + " » ne va pas ici : rien ne l'attend.");
      const j = nom("Une ligne commence par une instruction ou une variable");
      if (est("(")) { const a = appel(j, true); return m => { a(m); }; }
      if (est("=", ":") && J[k + 1].cle === "[") { prendre(); return tableau(j); }
      const lieu = acces(j);
      if (est("=", ":=", "+=", "++")) faute(voir(), est("=") ? "« = » compare deux valeurs. Pour en ranger une, c'est la flèche ←." : "« " + voir().v + " » n'existe pas en pseudocode. Écris " + j.v + " ← …");
      if (!est("←")) faute(j, "Je ne comprends pas cette ligne. Pour ranger une valeur dans « " + j.v + " », il faut la flèche ←.");
      if (J[k + 1].debut) faute(prendre(), "La ligne s'arrête trop tôt : il manque ce qu'il faut ranger.");
      prendre();
      const v = expression();
      return m => lieu.ecrire(m, v(m));
    }
    function tableau(j) {                                          // t = [ 5 ][ 2 ][ 8 ], une ligne de plus par rangée
      const rangees = [];
      while (est("[") && (!rangees.length || voir().debut)) {
        const r = [];
        do { prendre(); r.push(expression()); attendre("]", "Un crochet s'ouvre et ne se referme pas."); } while (est("[") && !voir().debut);
        rangees.push(r);
      }
      return m => { const l = rangees.map(r => new Tableau(j.v, r.map(x => x(m)))); m.cases[j.v] = l.length > 1 ? new Tableau(j.v, l) : l[0]; };
    }

    /* les déclarations, les fonctions, puis l'algorithme lui-même */
    function type() {
      const j = prendre(), bornes = [];
      while (j.cle === "TABLEAU" && est("[")) { prendre(); expression(); attendre("..", "Un tableau va de 1 à sa taille : TABLEAU[1..5]."); bornes.push(expression()); attendre("]", "Un crochet s'ouvre et ne se referme pas."); }
      while (!voir().debut && !est(",", ")", ";", ":")) prendre();                             // « D'ENTIERS », « DE CARACTÈRES »
      return { cle: j.cle, bornes };
    }
    function declarations() {
      const l = [], groupe = () => { let i = k; while (J[i].mot && !MOTS.has(J[i].cle) && J[i + 1].cle === ",") i += 2; return J[i].mot && !MOTS.has(J[i].cle) && J[i + 1].cle === ":" && J[i + 2].cle !== "["; };
      let vu = false;
      while (est(...DECLARE)) {
        const constantes = /^C/.test(prendre().cle); vu = true;
        while (constantes && voir().mot && !MOTS.has(voir().cle) && /[=←]/.test(J[k + 1].cle)) { const n = prendre(); prendre(); const v = expression(); l.push([n, null, v]); }
        while (!constantes && groupe()) { const noms = [prendre()]; while (est(",")) { prendre(); noms.push(prendre()); } prendre(); const t = type(); noms.forEach(n => l.push([n, t])); if (est(";")) prendre(); }
      }
      return vu && l;
    }
    function fonction() {
      const rend = prendre().cle === "FONCTION", n = nom("Une fonction porte un nom"), params = [];
      attendre("(", "Après le nom d'une fonction, il faut des parenthèses."); let sansType = [];
      while (!est(")")) {
        const p = nom("Un paramètre est un nom"); params.push(p); sansType.push(p);
        if (est(":")) { prendre(); const t = type().cle; sansType.forEach(x => { x.type = t; }); sansType = []; }
        if (est(",", ";")) prendre(); else if (!est(")")) faute(voir(), "Il faut une virgule entre deux paramètres.");
      }
      prendre();
      if (est(":")) { prendre(); if (!est("RETOURNER")) type(); }
      const d = declarations(); let corps;
      if (est("RETOURNER") && !voir().debut) corps = instruction();                                             // tout sur une ligne, comme au jour 21
      else { attendre("DEBUT", "Avant les instructions de « " + n.v + " », il faut DEBUT."); corps = bloc(n, "« " + n.v + " » n'est jamais refermée : il lui faut FIN.", "FIN"); prendre(); }
      fonctions[n.v] = { params, rend, corps, declarations: d };
    }
    let entete, debut, fin, premiere, declares = false; const corps = [];
    while (!voir().fin) {
      const j = voir();
      if (est("FONCTION", "PROCEDURE")) fonction();
      else if (est("ALGORITHME")) { if (entete || declares || debut || premiere) faute(j, "ALGORITHME ouvre tout : rien ne vient avant."); entete = prendre(); while (!voir().debut) prendre(); }
      else if (est(...DECLARE)) { if (debut) faute(j, "Les variables se déclarent avant DEBUT."); declares = (declares || []).concat(declarations()); }
      else if (est("DEBUT")) { if (debut) faute(j, "Il n'y a qu'un DEBUT."); if (premiere) faute(premiere, "Cette ligne vient avant DEBUT : les instructions se mettent après."); debut = prendre(); }
      else if (est("FIN")) { if (!debut || fin) faute(j, debut ? "Il n'y a qu'un FIN." : "Ce FIN n'a pas de DEBUT."); fin = prendre(); }
      else { if (fin) faute(j, "Après FIN, plus rien ne se joue."); premiere = premiere || j; corps.push(recette ? phrase() : instruction()); }
    }
    if (debut && !fin) faute(debut, "Ce DEBUT n'a pas de FIN.");
    return p => { const m = bulle(p, declares); m.fonction = false; for (const faire of corps) faire(m); };

    function bulle(p, l) {                                         // les cases d'un algorithme, ou d'un appel de fonction
      const m = { p, cases: Object.create(null), types: l ? {} : null, compteurs: [], fonction: true };
      (l || []).forEach(([n, t, constante]) => {
        m.types[n.v] = t ? t.cle : "CONSTANTE";
        const creer = b => new Tableau(n.v, Array.from({ length: b[0](m) }, () => b.length > 1 ? creer(b.slice(1)) : undefined));
        if (!t) m.cases[n.v] = constante(m);
        else if (t.bornes.length) m.cases[n.v] = creer(t.bornes);
        else if (/^(PILE|FILE)$/.test(t.cle)) m.cases[n.v] = new Attente(n.v, t.cle.toLowerCase());
      });
      return m;
    }
  }

  /* ---------- 4. jouer ---------- */
  function jouer(texte, saisies) {
    const lignes = texte.split("\n"), dit = x => { if (!(x instanceof Faute)) throw x; return { ligne: x.ligne, extrait: (lignes[x.ligne - 1] || "").trim() }; };
    let algorithme;
    try { algorithme = lire(texte); } catch (x) { return Object.assign(dit(x), { erreur: x.message }); }
    const p = { sortie: "", tours: 0, appels: 0, saisies: saisies ? saisies.split("\n") : [] };
    try { algorithme(p); return { sortie: p.sortie, arret: "" }; }
    catch (x) { return Object.assign(dit(x), { sortie: p.sortie, arret: x.message }); }
  }
  return { jouer, nu };
})();
if (typeof module !== "undefined") module.exports = Pseudo;
