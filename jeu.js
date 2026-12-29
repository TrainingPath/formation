/* L'étape « Jeu » : un épisode d'histoire où l'on n'avance qu'avec le geste de la leçon.
   Un épisode tient dans cours-xxx/jeuNN.js (var JEU) ; son format est décrit dans _regles-ajout.md.
   1. les juges      quatre sortes d'étapes ; chaque juge rend [juste, ce qu'il faut en dire]
   2. le registre    exécuter du SQL dans la page
   3. la scène       le décor, le carnet d'indices, les écrans
   parcours.js pose l'épisode dans la leçon ; _verify_jeu.js rejoue les juges hors du navigateur. */
var Jeu = (function () {
  "use strict";
  const X = typeof Exercices === "undefined" ? require("./exercices.js") : Exercices;
  const { el, bouton, net } = X;

  /* ---------- 1. les juges ---------- */
  const pluriel = (n, mot) => n + " " + mot + (n > 1 ? "s" : "");
  const droit = s => String(s).replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\u00a0|\u202f/g, " ");

  const ERREURS = [
    [/near "(.*?)": syntax error/, m => "Le registre bute sur « " + net(m[1]) + " ». Relis ce mot, et celui qui le précède."],
    [/incomplete input/, () => "Ton ordre s'arrête trop tôt : il manque la suite."],
    [/no such table: (\S+)/, m => "Aucune table ne s'appelle « " + net(m[1]) + " » dans le registre."],
    [/no such column: (.+)/, (m, e) => "Aucune colonne ne s'appelle « " + net(m[1]) + " » ici." + (e.solution.includes("'") ? " Si c'est un texte, il lui faut des apostrophes." : "")],
    [/unrecognized token: (.+)/, m => "Le registre ne sait pas lire " + net(m[1]) + "."],
    [/UNIQUE constraint failed: \w+\.(\w+)/, m => "Refusé : dans « " + m[1] + " », une valeur ne sert qu'une fois, et celle-ci est déjà prise."],
    [/NOT NULL constraint failed: \w+\.(\w+)/, m => "Refusé : la colonne « " + m[1] + " » ne peut pas rester vide."],
    [/CHECK constraint failed: (.+)/, m => "Refusé par la règle « " + net(m[1]) + " »."],
    [/FOREIGN KEY constraint failed/, () => "Refusé : un lien pointerait vers une ligne qui n'existe pas."],
    [/(\d+) values for (\d+) columns/, m => "Tu nommes " + pluriel(+m[2], "colonne") + " et tu donnes " + pluriel(+m[1], "valeur") + "."],
    [/table (\w+) has (\d+) columns? but (\d+) values?/, m => m[1] + " a " + pluriel(+m[2], "colonne") + " et tu donnes " + pluriel(+m[3], "valeur") + "."],
    [/(table|view|index) (\w+) already exists/, m => "« " + m[2] + " » existe déjà dans le registre."],
    [/duplicate column name: (\w+)/, m => "La table a déjà une colonne « " + m[1] + " »."],
    [/ambiguous column name: (\S+)/, m => "« " + net(m[1]) + " » existe dans plusieurs tables. Dis laquelle, avec son nom devant et un point."],
    [/misuse of aggregate/, () => "Un calcul comme COUNT ou SUM n'a pas sa place ici : à cet endroit, les lignes ne sont pas encore comptées."],
    [/do not have the same number of result columns/, () => "Les deux SELECT doivent montrer le même nombre de colonnes."],
    [/sub-select returns (\d+) columns/, () => "Ce qu'il y a entre parenthèses ne doit montrer qu'une colonne."],
    [/has more than one primary key/, () => "Une table n'a qu'une clé primaire. Si elle porte sur deux colonnes, on l'écrit à la fin, avec les deux entre parenthèses."],
    [/Cannot add a NOT NULL column/, () => "Des lignes existent déjà : une nouvelle colonne obligatoire a besoin d'une valeur par défaut, pour elles."],
    [/clause should come after/, () => "Un seul <code>ORDER BY</code>, et tout à la fin, après le dernier SELECT."],
    [/cannot (commit|rollback) - no transaction/, () => "Aucune transaction n'est ouverte : il n'y a rien à valider ni à annuler."],
    [/no such function: (\S+)/, m => "Le registre ne connaît pas de fonction « " + net(m[1]) + " »."]
  ];
  const traduire = (brut, e) => { for (const [motif, dire] of ERREURS) { const m = brut.match(motif); if (m) return dire(m, e); } return "Le registre refuse : " + net(brut); };

  /* r : { colonnes, lignes }, { erreur }, ou {} quand il n'y a rien à montrer. pieges : ce que donnent les ordres
     faux prévus ; un résultat identique dit quelle erreur on a faite. L'ordre des lignes ne compte que si « trie ». */
  function requete(e, r, pieges = []) {
    const nom = c => c.toLowerCase(), v = x => typeof x === "number" ? Math.round(x * 1e6) / 1e6 : x;
    const suite = lignes => lignes.map(l => JSON.stringify(l.map(v))), rang = lignes => suite(lignes).sort(), memes = (x, y) => rang(x).join() === rang(y).join();
    const vu = x => x.erreur || (x.lignes ? (e.nomme ? x.colonnes.map(nom) : "") + (e.trie ? suite : rang)(x.lignes).join() : "");
    const piege = e.faux.find((f, i) => f.non && pieges[i] && vu(pieges[i]) === vu(r));
    if (piege) return [false, piege.non];
    if (r.erreur) return [false, traduire(r.erreur, e)];
    if (!r.lignes) return [false, "Ton ordre est passé, mais il n'y a aucune ligne à montrer. Relis ce qu'on te demande."];
    const a = e.attendu, noms = r.colonnes.map(nom), voulus = a.colonnes.map(nom);
    if (noms.length !== voulus.length) return [false, "On attend " + pluriel(voulus.length, "colonne") + ", et il y en a " + noms.length + "."];
    if (!memes(r.lignes, a.lignes)) {
      const melees = l => l.map(x => x.slice().map(String).sort());
      if (memes(melees(r.lignes), melees(a.lignes))) return [false, "Les bonnes colonnes, mais pas dans l'ordre demandé."];
      if (memes([...new Set(rang(r.lignes))].map(JSON.parse), a.lignes)) return [false, "Les bonnes valeurs, mais certaines reviennent plusieurs fois."];
      const intruse = e.nomme ? -1 : noms.findIndex(n => !voulus.includes(n));
      if (intruse >= 0) return [false, "On ne cherche pas la colonne « " + net(r.colonnes[intruse]) + " ». Vérifie ce que tu lis, et dans quelle table."];
      if (r.lignes.length !== a.lignes.length) return [false, "On attend " + pluriel(a.lignes.length, "ligne") + ", et il y en a " + r.lignes.length + "."];
      const i = voulus.findIndex((x, k) => !memes(r.lignes.map(l => [l[k]]), a.lignes.map(l => [l[k]])));
      return [false, i < 0 ? "Les bonnes valeurs, mais mal associées d'une colonne à l'autre." : "Les valeurs de la " + (i ? i + 1 + "e" : "1re") + " colonne ne sont pas celles attendues."];
    }
    if (e.trie && suite(r.lignes).join() !== suite(a.lignes).join()) return [false, "Les bonnes lignes, mais pas dans l'ordre demandé."];
    if (e.exige && !RegExp(e.exige.motif, "i").test(r.ordre)) return [false, e.exige.non];
    const k = e.nomme ? voulus.findIndex((n, i) => n !== noms[i]) : -1;
    return k < 0 ? [true] : [false, "Les valeurs sont justes ! Reste le nom : la colonne « " + net(r.colonnes[k]) + " » doit s'appeler « " + net(a.colonnes[k]) + " »."];
  }

  /* Une ligne de code : les espaces hors des guillemets ne comptent pas, les majuscules si. */
  const code = s => droit(s).trim().split(/("[^"]*"|'[^'\n]*')/).map((x, i) => i % 2 ? x : x.replace(/\s+/g, " ").replace(/ ?([^\w ]) ?/g, "$1")).join("");
  /* Un langage que la page compare sans l'exécuter : ce qui n'y change rien (un commentaire, le guillemet choisi) ne compte pas. */
  const nue = (s, note) => droit(s).replace(note, (x, texte) => texte || "").replace(/'([^'"$\\\n]*)'/g, '"$1"');
  const NOTES = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\/\/.*|\/\*[\s\S]*?\*\//g;
  const PAREIL = {
    /* En C, 'A' et "A" ne disent pas la même chose. Seul sur sa ligne ou dans un for, i++ vaut ++i. */
    c: s => droit(s).replace(NOTES, (x, texte) => texte || "").replace(/(^|[;{})]\s*)([\w.[\]]+)(\+\+|--)(?=\s*[;)])/g, "$1$3$2"),
    /* Finir une ligne avec "\n", '\n' ou std::endl, dans le même envoi ou dans le suivant : à l'écran, c'est pareil. */
    cpp: s => PAREIL.c(s).replace(/'\\n'|std::endl/g, '"\\n"').replace(/"\s*<<\s*"/g, ""),
    php: s => nue(s, /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\/\/.*|#(?!\[).*|\/\*[\s\S]*?\*\//g).replace(/\belse\s+if\b/g, "elseif"),
    /* Un point-virgule, une virgule ou un simple retour à la ligne séparent de la même façon ; (x) => et x => disent la même chose. */
    typescript: s => nue(s, /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|\/\/.*|\/\*[\s\S]*?\*\//g).trim().replace(/;/g, ",").replace(/=\s*\|/g, "=").replace(/([\w"'`\])}>?])[ \t]*\n\s*(?=[\w"'`{[@#])/g, "$1,").replace(/,(\s*,)*\s*/g, ",").replace(/,(?=[}\])]|$)|(?<=[{([])\s*,/g, "").replace(/\((\w+)\)\s*=>/g, "$1=>")
  };
  const sortie = s => droit(s).replace(/\s+$/, "").split("\n").map(l => l.trimEnd());
  /* Jusqu'où deux lignes de code disent la même chose : [nombre de signes communs, le début écrit par l'élève]. */
  function commun(v, a) {
    const mots = s => [...droit(s).matchAll(/"[^"]*"?|\w+|[^\w\s]/g)], x = mots(v), y = mots(a);
    let k = 0; while (k < x.length && y[k] && x[k][0] === y[k][0]) k++;
    return [k, k === x.length, k ? droit(v).slice(0, x[k - 1].index + x[k - 1][0].length).split("\n").pop().trim() : ""];
  }
  const COMPARER = {
    code(v, a) {
      const x = code(v), y = code(a), sans = r => x.replace(r, "") === y.replace(r, "");
      if (x === y) return [true];
      const [k, fini, debut] = commun(v, a);
      return [false, x.toLowerCase() === y.toLowerCase() ? "Tous les mots y sont. Regarde les majuscules et les minuscules."
        : sans(/;$/) ? "Il ne manque que le point-virgule final." : sans(/"/g) ? "Un texte à afficher se met entre guillemets." : sans(/[()]/g) ? "Vérifie les parenthèses."
          : fini ? "Tout est juste jusqu'ici. Il manque la suite." : k ? "Jusqu'à <code>" + net(debut) + "</code>, c'est ce qu'on attend. Compare ce qui vient après." : "On ne commence pas comme ça. Relis ce qu'on te demande.", k];
    },
    sql: (v, a) => COMPARER.code(...[v, a].map(s => s.toLowerCase().replace(/;\s*$/, ""))),        // le SQL se moque des majuscules
    sortie(v, a) {
      const x = sortie(v), y = sortie(a), i = y.findIndex((l, k) => l !== x[k]), colle = l => l.join("").replace(/\s/g, "");
      return x.join("\n") === y.join("\n") ? [true] : [false, colle(x) === colle(y) ? "Chaque mot est juste, mais pas les retours à la ligne ou les espaces."
        : x.length !== y.length ? "On attend " + pluriel(y.length, "ligne") + ", tu en as écrit " + x.length + "." : y.length > 1 ? "La ligne " + (i + 1) + " n'est pas ce qui s'affichera." : "Pas cette valeur. Suis les lignes une à une, en notant ce que contient chaque variable."];
    },
    mots(v, a) {
      const l = s => X.nu(s).replace(/[^\p{L}\d]/gu, ""), x = l(v), y = l(a), n = [...y].filter((c, i) => c === x[i]).length;
      return x === y ? [true] : [false, x.length !== y.length ? "Il faut " + pluriel(y.length, "lettre") + ", tu en as écrit " + x.length + "." : n ? "Lettres bien placées : " + n + " sur " + y.length + "." : "Aucune lettre n'est à sa place."];
    }
  };

  /* « @ » marque la place de la réponse, dans ce que la page montre (montre) ou dans ce qu'elle ne montre pas (preuve.dans).
     Seul sur sa ligne, il donne son décalage à toute la réponse : en Python, c'est lui qui fait les blocs. */
  const TROU = /@(?![\w"])/, marge = l => l.match(/^\s*/)[0].length;
  function percer(lignes, r) {
    if (!lignes || !lignes.some(l => TROU.test(l))) return r;
    const siennes = r.split("\n"), commune = Math.min(...siennes.filter(l => l.trim()).map(marge));
    return lignes.map(l => /^\s*@\s*$/.test(l) ? siennes.map(x => " ".repeat(marge(l)) + x.slice(commune)).join("\n") : l).join("\n").replace(TROU, () => r);
  }
  /* Trois langages se jouent pour de vrai dans la page, avec pseudo.js, python.js et web.js : ce qui compte, c'est ce que fait
     le programme, pas la façon de l'écrire. « plat » reconnaît une réponse prévue, « relire » prépare le texte pour « exige ». */
  const MOTEURS = {
    pseudo: {
      nom: "l'algorithme", champ: "Ton algorithme… (la flèche s'écrit aussi <-)", de: () => typeof Pseudo === "undefined" ? require("./pseudo.js") : Pseudo,
      relire: s => MOTEURS.pseudo.de().nu(s), plat: s => code(MOTEURS.pseudo.relire(s).trim().replace(/<-/g, "←").replace(/\s*\n\s*/g, "¶"))
    },
    python: {
      nom: "ton programme", champ: "Ton code Python…", attente: "⏳ Python se réveille… La première fois, c'est un peu long.", de: () => typeof Python === "undefined" ? require("./python.js") : Python,
      relire: s => s.replace(/^((?:[^"'#\n]|"[^"\n]*"|'[^'\n]*')*)#.*$/gm, "$1"),
      /* Peu importe le nom d'un compteur ou d'un paramètre, le guillemet choisi, ou la question posée par input(). */
      plat(s) {
        const t = MOTEURS.python.relire(s).replace(/'([^'"\n]*)'/g, '"$1"').replace(/\binput\("[^"\n]*"\)/g, "input()");
        const siens = [...t.matchAll(/\b(?:for|lambda|as|def\s+\w+\()([\w\s,]*)/g)].flatMap(m => m[1].split(/\bin\b/)[0].match(/[a-z_]\w*/gi) || []).filter(n => n !== "self");
        const nom = n => siens.includes(n) ? "§" + siens.indexOf(n) : n;
        return t.replace(/\bf"[^"\n]*"|"[^"\n]*"|\.\w+|\w+/g, x => /^[".]/.test(x) ? x : /^f"/.test(x) ? x.replace(/\{[^{}]*\}/g, y => y.replace(/[a-z_]\w*/gi, nom)) : nom(x))
          .split("\n").filter(l => l.trim()).map(l => " ".repeat(marge(l)) + code(l)).join("¶");
      }
    },
    web: {
      nom: "ta page", champ: "Ton code…", de: () => typeof Web === "undefined" ? require("./web.js") : Web, relire: s => MOTEURS.web.de().relire(s),
      plat: s => code(MOTEURS.web.relire(s).replace(/'([^'"\n]*)'/g, '"$1"').replace(/;\s*(?=\n|\}|$)/g, " ")),
      vue: (e, t) => /<(?!script|style|!)[a-z]/i.test(t) ? [MOTEURS.web.de().montrer(t, e.preuve, { "images/tison.svg": "data:image/svg+xml," + encodeURIComponent(TISON.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"')) })] : []
    }
  };
  const seJoue = e => MOTEURS[(e.preuve || {}).lang], entier = (e, r) => percer(e.preuve.dans, percer(e.montre, r));
  const lancer = (e, r) => seJoue(e).de().jouer(entier(e, r), e.preuve.entree, e.preuve);                // le résultat, ou sa promesse
  /* r : ce que le programme vient de faire. Sans lui (le fichier unique, où Python ne tourne pas), on compare. */
  function jouee(e, v, r) {
    const { plat, relire } = seJoue(e), connue = e.faux.find(f => f.non && plat(f.t) === plat(v));
    if (connue) return [false, connue.non];
    if (!r) return e.reponses.some(a => plat(a) === plat(v)) ? [true] : [false, "Ici, sans Internet, Python ne tourne pas : la page compare, et ta réponse n'est pas écrite comme la sienne. Elle est peut-être juste !"];
    const dit = r.dit || r.erreur || r.arret, x = sortie(r.sortie || ""), y = sortie(e.preuve.sortie), i = x.findIndex((l, k) => l !== y[k]);
    if (dit) return [false, "<code>" + net(r.extrait || "") + "</code> : " + net(dit)];
    if (x.join("\n") !== y.join("\n")) return [false, i < 0 ? "C'est juste jusque-là, mais il manque des lignes." : y[i] === undefined ? "Il y a des lignes de trop." : "À la ligne " + (i + 1) + ", on attend « " + net(y[i]) + " », et on lit « " + net(x[i]) + " »."];
    return e.exige && !RegExp(e.exige.motif).test(relire(v).trim()) ? [false, e.exige.non] : [true];
  }
  function ecrire(e, v, r) {
    if (e.comme === "code" && seJoue(e)) return jouee(e, v, r);
    const pareil = e.comme === "code" && PAREIL[(e.preuve || {}).lang] || (s => s), comparer = (x, y) => COMPARER[e.comme || "mots"](pareil(x), pareil(y)), essais = e.reponses.map(a => comparer(v, a));
    if (essais.some(([ok]) => ok)) return [true];
    const connue = e.faux.find(f => comparer(v, f.t)[0]);
    return [false, (connue && connue.non) || essais.sort((x, y) => (y[2] || 0) - (x[2] || 0))[0][1]];                // la réponse admise la plus proche
  }

  const toucher = (e, i) => e.choix[i].oui ? [true] : [false, e.choix[i].non];

  const entiers = e => e.morceaux.concat((e.intrus || []).map(x => x.t));
  function ordonner(e, t) {
    const intrus = (e.intrus || []).find(x => t.includes(x.t)), k = e.morceaux.findIndex((m, i) => m.trim() !== t[i]);
    if (k < 0 && t.length === e.morceaux.length) return [true];
    return [false, intrus ? intrus.non : k === t.length ? "Tout est bien placé jusqu'ici. Il manque la suite." : k ? (k > 1 ? "Les " + k + " premiers morceaux sont bien placés" : "Le premier morceau est bien placé") + ". Ça coince juste après." : "On ne commence pas par celui-là."];
  }

  const JUGES = { requete, ecrire, toucher, ordonner };
  const juger = (e, reponse, vu) => JUGES[e.type](e, reponse, vu);                             // vu : les pièges d'une requête, ou ce qu'a fait le programme

  /* ---------- 2. le registre ---------- */
  const SQLJS = "https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/";                          // la même adresse que les exercices d'écriture
  let ouvert;
  const ouvrir = () => ouvert = ouvert || new Promise((ok, non) => {
    if (window.initSqlJs) return ok();
    const s = el("script"); s.src = SQLJS + "sql-wasm.js"; s.onload = ok; s.onerror = non; document.head.append(s);
  }).then(() => initSqlJs({ locateFile: f => SQLJS + f })).catch(x => { ouvert = null; throw x; });
  const sql = s => droit(s).replace(/\bSTART\s+TRANSACTION\b/gi, "BEGIN");                    // SQLite ne connaît que BEGIN
  /* Chaque ordre a sa base neuve. « ensuite » : les ordres lancés après le sien, que le registre accepte ou refuse ;
     « voir » : ce qu'on regarde à la fin, quand l'ordre lui-même n'affiche rien. */
  const executer = (base, ordres, { ensuite, voir } = {}) => ouvrir().then(SQL => ordres.map(ordre => {
    const b = new SQL.Database(), passe = s => { try { b.run(s); return true; } catch (x) { return false; } };
    try {
      b.run(base);
      let r = b.exec(sql(ordre)).pop(), passes;
      if (voir) { passes = ensuite && ensuite.ordres.map(o => passe(o.t)); r = b.exec(voir).pop(); }
      return Object.assign({ ordre, passes }, r && { colonnes: r.columns, lignes: r.values });
    } catch (x) { return { erreur: x.message }; } finally { b.close(); }
  }));

  /* ---------- 3. la scène ---------- */
  const lisible = html => html.replace(/ ([!?:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0").replace(/\?>/g, "?\u2060>");     // jamais un « ! » tout seul en début de ligne, ni un « ?> » coupé en deux
  const p = (classe, html) => el("p", classe, lisible(html));

  const TISON = '<svg class="tison" viewBox="0 0 120 120" aria-hidden="true"><path class="flamme" d="M97 57c8-7 15-5 21-12-1 9-5 11-3 17-6-2-11 3-18 1z" fill="#ffb545"/><path d="M38 96c-16 6-30-2-31-15 7 6 14 5 20-1l12 6z" fill="#1f7d78"/><path d="M7 81l-6-9 11 2z" fill="#ffd27a"/><path d="M46 62C30 44 20 44 12 50c8 2 9 8 8 14 6-3 10-1 12 5 5-3 10-2 14 3z" fill="#d9673f"/><ellipse cx="52" cy="86" rx="24" ry="22" fill="#2fa79d"/><ellipse cx="57" cy="90" rx="14" ry="15" fill="#ff8a3d"/><ellipse cx="58" cy="93" rx="8" ry="9" fill="#ffc861"/><path d="M38 104c-4 4-4 8 1 8h9c3 0 3-6-1-9zM62 104c-2 4 0 8 4 8h8c4 0 4-5 0-8z" fill="#1f7d78"/><path d="M58 34l-4-17 6 3 3-6 4 6 6-2-3 16z" fill="#ffd27a"/><path d="M42 50c0-14 11-22 24-22 12 0 17 7 19 14 6 1 13 5 13 12 0 8-9 11-20 11-22 2-36-1-36-15z" fill="#2fa79d"/><ellipse cx="66" cy="47" rx="7.5" ry="8.5" fill="#fff"/><ellipse class="pupille" cx="68" cy="48" rx="4" ry="5.5" fill="#1b1430"/><circle cx="91" cy="50" r="1.8" fill="#0f4a4c"/><g fill="none" stroke="#0f4a4c" stroke-width="2.5" stroke-linecap="round"><path class="sourire" d="M76 58c5 3 12 3 17 0"/><path class="moue" d="M78 60c4-3 10-3 13 0"/><path d="M58 37c4-4 10-5 14-2"/></g></svg>';
  const halo = (x, y, r) => [r, r * .6, r * .3].map(k => '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="#ffb24d" opacity=".13"/>').join("");
  const phalene = (x, y, angle, taille) => '<path transform="translate(' + x + " " + y + ") rotate(" + angle + ") scale(" + taille + ')" d="M0 0c-6-13-24-15-28-5-1 9 13 13 26 8-10 1-17 8-13 14 6 4 14-5 15-15 1 10 9 19 15 15 4-6-3-13-13-14 13 5 27 1 26-8-4-10-22-8-28 5z"/>';
  const lampe = (x, y) => halo(x, y, 62) + '<path d="M' + x + " 0v" + (y - 6) + '" stroke="#120b10" stroke-width="2"/><path d="M' + (x - 5) + " " + (y - 6) + 'h10l4 14h-18z" fill="#ffcf6b"/>';
  const dormeur = (x, y, taille, couleur) => '<g transform="translate(' + x + " " + y + ") scale(" + taille + ')"><path d="M-27-22l-9-7 3 12zM-17-31l-5-10-3 14zM-3-36l0-12-9 11zM11-33l5-11-12 6z" fill="#ffd27a"/><path d="M-38 1c-3-25 15-39 37-37 11 1 18 6 23 13 9-4 20 0 21 9 1 7-3 12-9 15z" fill="' + couleur + '"/><path d="M25-24l1-13 9 11z" fill="#ffd27a"/><path d="M-24 1c0-17 11-26 27-25-6 4-9 9-9 14-6 0-10 5-11 11z" fill="#120b10" opacity=".28"/><path d="M27-10c3 3 7 3 10 0" stroke="#120b10" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M-54-3c5 13 103 13 108 0l6 21H-60z" fill="#7a4a34"/><path d="M-50 4l20 8M-20 8l22 7M12 8l24 6M44 4l8 8" stroke="#9a6446" stroke-width="2.4" stroke-linecap="round"/><path d="M-37-2c-13 3-17 13-10 19l-7 3 12 7 4-13-4 1c-4-4-1-9 6-11z" fill="' + couleur + '"/></g>';
  /* La vallée du golem : cinq pics gris, dont les « plies » premiers se penchent vers les dragons. */
  const pic = (x, h, l, penche, couleur) => {
    const y = 156 - h + Math.abs(penche) * .5, b = x + penche, m = y + h * .42, d = x + penche * .3;
    return '<path d="M' + (x - l * 1.7) + " 158C" + (x - l * .8) + " " + (156 - h * .3) + " " + (d - l * .5) + " " + m + " " + b + " " + y + "C" + (d + l * .5) + " " + m + " " + (x + l * .8) + " " + (156 - h * .3) + " " + (x + l * 1.7) + ' 158z" fill="' + couleur + '"/>'
      + '<path d="M' + b + " " + y + "L" + (d + (b - d) * .55 - l * .3) + " " + (y + h * .17) + "l" + l * .22 + " -3 " + l * .14 + " 5 " + l * .24 + ' -6z" fill="#e9e6f5" opacity=".8"/>';
  };
  const doigts = (plies, repos, clair) => [[356, 74, 20, 40], [408, 108, 21, 32], [470, 128, 23, 14], [534, 112, 21, -30], [590, 82, 21, -40]].map(([x, h, l, b], i) => pic(x, h, l, [2, 0, 3, 1, 4].indexOf(i) < plies ? b : b * repos, i % 2 ? clair || "#5d5878" : "#6b6588")).join("");
  const vallee = plies => doigts(plies, .08)
    + '<path d="M300 160c40-14 90-20 172-20s130 6 168 18v12H300z" fill="#2b2746"/>' + [[372, 151, 5], [398, 147, 4], [424, 153, 6], [452, 147, 4], [474, 153, 5], [500, 148, 4], [524, 154, 6], [552, 149, 4], [578, 153, 5]].map(([x, y, t]) => '<circle cx="' + x + '" cy="' + y + '" r="' + t * 2.2 + '" fill="#ff9a4a" opacity=".22"/><path d="M' + (x - t) + " " + (y + 2) + "a" + t + " " + t * .8 + " 0 0 1 " + t * 2 + ' 0z" fill="#ffc067"/>').join("") + '<path d="M0 158c90-12 180 2 300-2s230-4 340 6v8H0z" fill="#0e0c1f"/>';
  /* L'atelier : des moules ouverts contre le mur, de la taille d'un golem à celle d'une théière. */
  const moule = (x, taille) => '<g transform="translate(' + x + " 152) scale(" + taille + ')"><path d="M-66 0v-112c0-10 6-16 16-16h100c10 0 16 6 16 16V0z" fill="#565a78"/><path d="M-66 0v-112c0-10 6-16 16-16h8c-10 0-14 6-14 16V0z" fill="#7a7fa0"/><path d="M-49-4v-68c0-10 8-16 18-16h4v-16c0-9 7-15 16-15h22c9 0 16 6 16 15v16h4c10 0 18 6 18 16v68h-22v-28h-54v28z" fill="#1a1c30"/></g>';
  /* L'Opéra des Glaces : la salle et ses loges (n encore allumées), les automates, les boîtes à musique. */
  const loge = (x, y, allumee) => '<path d="M' + x + " " + (y + 28) + "v-16a11 11 0 0 1 22 0v16z\" fill=\"" + (allumee ? "#ffcf7a" : "#17142b") + '"/>' + (allumee ? '<path d="M' + (x + 5) + " " + (y + 28) + 'c0-7 2-11 6-11l-1-4 3 3 3-3v4c3 1 4 4 3 6l-4 1 1 4z" fill="#4a2440"/>' : "");
  const salle = n => [0, 1, 2].map(r => [0, 1, 2, 3, 4, 5, 6, 7].map(k => loge(338 + 38 * k, 10 + 46 * r + Math.abs(k - 3.5) * 1.2, (k * 5 + r * 11) % 24 < n)).join("") + '<path d="M326 ' + (43 + 46 * r) + "c100-8 220-8 326 2v9c-106-10-226-10-326-2z\" fill=\"#7a2f4c\"/><path d=\"M326 " + (43 + 46 * r) + 'c100-8 220-8 326 2" fill="none" stroke="#d9a75a" stroke-width="2"/>').join("") + '<path d="M0 158c120-8 240-4 340-6s200 0 300 4v14H0z" fill="#130f24"/>';
  const boite = (x, y, c) => '<path d="M' + x + " " + y + 'h30v20h-30z" fill="#6b4a3a"/><path d="M' + x + " " + y + 'h30v5h-30z" fill="#9a6b4c"/><path d="M' + (x + 30) + " " + (y + 12) + 'h5v-6h3" fill="none" stroke="#d9a75a" stroke-width="2"/><circle cx="' + (x + 15) + '" cy="' + (y + 13) + '" r="3.4" fill="' + c + '"/><circle cx="' + (x + 15) + '" cy="' + (y + 13) + '" r="11" fill="' + c + '" opacity=".22"/>';
  const engrenage = (x, y, r, c) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + c + '" stroke-width="' + r * .42 + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r * 1.28 + '" fill="none" stroke="' + c + '" stroke-width="' + r * .3 + '" stroke-dasharray="' + r * .402 + '"/><path d="M' + (x - r) + " " + y + "h" + 2 * r + "M" + x + " " + (y - r) + "v" + 2 * r + '" stroke="' + c + '" stroke-width="' + r * .2 + '"/>';
  const aurore = '<path d="M0 60c90-50 180 10 290-22s190-50 350 4V0H0z" fill="#58dcae" opacity=".22"/><path d="M0 34c120 40 210-24 330-6s200 30 310-14V0H0z" fill="#74c8ff" opacity=".2"/><path d="M120 0c70 44 190 30 280 52s160-10 240-30V0z" fill="#b38cff" opacity=".2"/>';
  /* L'Observatoire, et ce qu'il reste d'étoiles au-dessus : les plus grosses partent les premières. */
  const ETOILES = [[554, 65, 3.6], [576, 83, 3.1], [413, 31, 3.1], [388, 19, 2.8], [337, 84, 2.6], [396, 87, 2.6], [348, 15, 2.4], [334, 32, 2.3], [439, 84, 2.2], [483, 64, 2.1], [618, 33, 2], [581, 37, 2], [359, 66, 1.9], [458, 60, 1.9], [598, 18, 1.8], [463, 11, 1.8], [371, 45, 1.7], [513, 16, 1.7], [519, 61, 1.6], [417, 94, 1.6], [486, 9, 1.5], [424, 8, 1.5], [425, 64, 1.4], [614, 89, 1.4], [623, 55, 1.3], [548, 24, 1.3], [394, 47, 1.2], [443, 32, 1.2], [321, 55, 1.1], [478, 34, 1]];
  const etoile = (x, y, r) => (r > 2 ? halo(x, y, r * 5) : "") + '<path transform="translate(' + x + " " + y + ") scale(" + r + ')" d="M0-2.4L.5-.5 2.4 0 .5.5 0 2.4-.5.5-2.4 0-.5-.5z" fill="#fff6dc"/>';
  const observatoire = n => ETOILES.slice(30 - n).map(e => etoile(...e)).join("") + '<path d="M300 170l52-34 40 12 46-30 30-2h104l26 6 42 28v20z" fill="#0d1026"/><path d="M462 118h116v-8h-116z" fill="#1b2146"/><path d="M468 110a52 52 0 0 1 104 0z" fill="#232b58"/><path d="M520 58c-9 14-13 32-13 52h26c0-20-4-38-13-52z" fill="#ffcf7a" opacity=".85"/><path d="M516 100l-26-46 9-5 27 46z" fill="#c9a062"/><path d="M487 57l15-9-3-6-16 10z" fill="#e6c48a"/><path d="M476 126h18v22h-18zM546 126h18v22h-18z" fill="#ffcf7a" opacity=".7"/>';
  /* Le lac gelé, ses trous en rangées de une, deux, trois… et les lampes qu'on y pose. */
  const RANGEES = [0, 1, 2, 3, 4, 5].flatMap(i => Array.from({ length: i + 1 }, (_, j) => [480 + (j - i / 2) * (22 + i * 5), 84 + i * 14, 1 + i * .16]));
  const lac = n => '<path d="M150 104l70-30 60 14 64-44 30 18 46-40 52 38 40-24 44 30 34-20 50 32v40H150z" fill="#131a3c"/><path d="M0 150c60-34 190-68 330-74h310v94H0z" fill="#27406b"/><path d="M640 84c-90 10-150-4-226 8M640 130c-70-8-110 14-190 6" stroke="#4a6fa0" stroke-width="1.6" fill="none" opacity=".7"/>'
    + RANGEES.map(([x, y, t], i) => i < n ? halo(x, y - 6 * t, 15 * t) + '<path d="M' + (x - 3.4 * t) + " " + y + "h" + 6.8 * t + "l-1.2-" + 9 * t + "h-" + (6.8 * t - 2.4) + 'z" fill="#ffd98a"/>' : '<ellipse cx="' + x + '" cy="' + y + '" rx="' + 5 * t + '" ry="' + 2 * t + '" fill="#0c1430"/>').join("");
  /* Lovée, la ville enroulée : cinq anneaux de maisons blanches, un clou planté au sommet, et des écailles pour qui regarde bien. */
  const ecailles = (x, y, l, n, r) => Array.from({ length: n }, (_, k) => "M" + (x + k * l / n) + " " + (y + Math.sin((k + .5) / n * Math.PI) * r) + "q" + l / n / 2 + " " + l / n * .55 + " " + l / n + " 0").join("");
  const clou = (x, y, t) => '<path transform="translate(' + x + " " + y + ") scale(" + t + ')" d="M-11-52h22v7h-6v36l-5 9-5-9v-36h-6z" fill="#3b3038"/><path transform="translate(' + x + " " + y + ") scale(" + t + ')" d="M-11-52h9v7h-3v40l-2-4v-36h-4z" fill="#7a5a4e"/>';
  const maison = (x, y, t, mur, toit, vitre) => '<g transform="translate(' + x + " " + y + ") scale(" + t + ')"><path d="M0 0h9v-9H0z" fill="' + mur + '"/><path d="M-1.5-9l6-6 6 6z" fill="' + toit + '"/><path d="M3-6h3v3.4H3z" fill="' + vitre + '"/></g>';
  const anneau = ([y, l, h, n], i, dedans) => {
    const e = l * .17, x = 478, maisons = Array.from({ length: n }, (_, k) => { const a = (k + .5) / n * Math.PI, m = .75 + .35 * Math.sin(a); return maison(x - Math.cos(a) * l * .95 - 4 * m, y - h + Math.sin(a) * e + 1, m, dedans ? "#ffe9b8" : k % 3 ? "#eef1fa" : "#cfd6ea", ["#7a4a52", "#5b6f8f", "#8a6a4a"][(k + i) % 3], dedans ? "#fff" : (k + i) % 2 ? "#ffcf6b" : "#6d7898"); }).join("");
    return '<path d="M' + (x - l) + " " + y + "a" + l + " " + e + " 0 0 0 " + 2 * l + " 0v" + -h + "a" + l + " " + e + " 0 0 1 " + -2 * l + ' 0z" fill="' + (dedans ? ["#f0b95c", "#ffcf7a"] : ["#aab4d2", "#c3cbe2"])[i % 2] + '"/><path d="' + ecailles(x - l + 4, y - h * .62, 2 * l - 8, Math.round(l / 6), e) + ecailles(x - l + 8, y - h * .25, 2 * l - 16, Math.round(l / 6) - 1, e) + '" fill="none" stroke="' + (dedans ? "#fff3cf" : "#8995ba") + '" stroke-width="1" opacity=".8"/><ellipse cx="' + x + '" cy="' + (y - h) + '" rx="' + l + '" ry="' + e + '" fill="' + (dedans ? "#ffe2a0" : "#dfe5f3") + '"/>' + maisons;
  };
  const ANNEAUX = [[144, 152, 20, 16], [122, 118, 19, 13], [101, 87, 18, 10], [81, 58, 17, 7], [62, 32, 14, 4]];
  const lovee = dedans => (dedans ? halo(478, 112, 170) : "") + '<path d="M290 170c34-22 96-28 188-28s154 6 188 28z" fill="' + (dedans ? "#5a3a3a" : "#5d6a8c") + '"/><g transform="translate(95.6 32) scale(.8)">' + ANNEAUX.map((a, i) => anneau(a, i, dedans)).join("") + clou(478, 54, .78) + "</g>";
  /* Vipérine, son lorgnon, et le début de son cou : le reste suit. */
  const viperine = (x, y, t) => '<g transform="translate(' + x + " " + y + ") scale(" + t + ')"><path d="M-27 2C-29-11-14-20 3-19 19-18 27-8 27 3 27 13 14 17 0 17-15 17-26 13-27 2z" fill="#f6f3ea"/><path d="M-25 8c8 8 34 12 50 1-3 6-13 8-25 8-14 0-22-3-25-9z" fill="#d9d6cf"/><path d="M-21 8c8 4 22 4 31-1" fill="none" stroke="#9a7a72" stroke-width="1.8" stroke-linecap="round"/><path d="M-27 6l-9 2-4-3M-36 8l-3 4" fill="none" stroke="#d8506a" stroke-width="1.8" stroke-linecap="round"/><circle cx="-12" cy="-4" r="7.4" fill="#fff"/><circle cx="7" cy="-5" r="8" fill="#fff"/><circle cx="-13.5" cy="-3.5" r="2.8" fill="#2a2030"/><circle cx="5" cy="-4.5" r="3" fill="#2a2030"/><path d="M-4.6-5c1-2 3-2 3.6 0M15-5c10 2 8 16 14 22" fill="none" stroke="#c9973a" stroke-width="1.6"/><g fill="none" stroke="#c9973a" stroke-width="2"><circle cx="-12" cy="-4" r="7.4"/><circle cx="7" cy="-5" r="8"/></g></g>';
  const pierres = (x, l) => [0, 1, 2, 3, 4, 5].map(r => Array.from({ length: 9 }, (_, k) => { const px = x + (k - (r % 2) / 2) * l / 8; return '<path d="M' + px + " " + (2 + r * 27) + "h" + (l / 8 - 2.5) + "v24h" + -(l / 8 - 2.5) + 'z" fill="' + ["#d6dbe9", "#c8cee0", "#dfe4f0"][(k * 2 + r) % 3] + '"/>'; }).join("")).join("");
  /* Clairevoie, le palais aux fenêtres : chacune donne ailleurs, et on en ferme vingt par jour. La grande est vide, tendue de blanc. */
  const ailleurs = [["#7fc4e8", "M0 17c4-3 8-3 12 0s8 3 12 0v11H0z", "#2f7fa8"], ["#ffc98a", "M0 21c6-7 11-7 16-2s6 2 8 0v9H0z", "#c9803f"], ["#28345f", "M0 24l7-10 5 6 5-8 7 12v4H0z", "#141b3a"], ["#c9e6b0", "M0 22c5-4 9-2 12 0s8-3 12-1v7H0z", "#5f9a55"], ["#ffdf9e", "M3 28v-8h18v8zM7 20v-6h10v6z", "#9a5b3c"]];
  const croisee = (x, y, k, close) => { const [ciel, sol, c] = ailleurs[k % 5]; return '<g transform="translate(' + x + " " + y + ')"><path d="M-3-3h30v34h-30z" fill="#2a2440"/>' + (close ? '<path d="M0 0h11.5v28H0zM12.5 0H24v28H12.5z" fill="#6b4a3a"/><path d="M1.5 4h8.5M1.5 9h8.5M1.5 14h8.5M1.5 19h8.5M1.5 24h8.5M14 4h8.5M14 9h8.5M14 14h8.5M14 19h8.5M14 24h8.5" stroke="#4a3028" stroke-width="1.6"/>' : '<path d="M0 0h24v28H0z" fill="' + ciel + '"/>' + (k % 5 === 2 ? '<circle cx="17" cy="7" r="3" fill="#fff1c9"/>' : "") + '<path d="' + sol + '" fill="' + c + '"/><path d="M12 0v28M0 13h24" stroke="#2a2440" stroke-width="1.8"/>') + "</g>"; };
  const PLACES = [310, 350, 390, 544, 584, 624].flatMap(x => [12, 56, 100].map(y => [x, y]));
  const toile = (x, y, l, h, teinte) => '<path d="M' + (x - 9) + " " + (y - 9) + "h" + (l + 18) + "v" + (h + 18) + "h-" + (l + 18) + 'z" fill="#5a3a26"/><path d="M' + (x - 9) + " " + (y - 9) + "h" + (l + 18) + "v5h-" + (l + 18) + 'z" fill="#a86a3e"/><path d="M' + x + " " + y + "h" + l + "v" + h + "h-" + l + 'z" fill="' + teinte + '"/><path d="' + Array.from({ length: Math.floor(h / 7) }, (_, k) => "M" + x + " " + (y + 5 + 7 * k) + "h" + l).join("") + Array.from({ length: Math.floor(l / 7) }, (_, k) => "M" + (x + 4 + 7 * k) + " " + y + "v" + h).join("") + '" stroke="#8ea2cf" stroke-width=".7" opacity=".34"/>';
  /* La Fileuse : elle descend du plafond, avec ses quatre paires de lunettes, et coud à l'envers. */
  const fileuse = (x, y, t) => '<g transform="translate(' + x + " " + y + ") scale(" + t + ')"><path d="M0-90v62" stroke="#e9e6f5" stroke-width="1.4"/><g fill="none" stroke="#8570b4" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M-12-10l-20-18-12 20M-14-2l-26-4-8 22M-12 6l-20 8-2 20M12-10l20-18 12 20M14-2l26-4 8 22M12 6l20 8 2 20"/></g><ellipse cy="-16" rx="19" ry="17" fill="#4a3866"/><path d="M-10-27c6-4 14-4 20 0" stroke="#7a64a0" stroke-width="3" fill="none" stroke-linecap="round"/><circle cy="8" r="14" fill="#5a4678"/><g fill="#fff" stroke="#d9a75a" stroke-width="1.7"><circle cx="-6" cy="3" r="4.6"/><circle cx="6" cy="3" r="4.6"/><circle cx="-5" cy="11" r="3.4"/><circle cx="5" cy="11" r="3.4"/><circle cx="-11" cy="-3" r="2.6"/><circle cx="11" cy="-3" r="2.6"/><circle cx="-3.4" cy="-4.4" r="2.2"/><circle cx="3.4" cy="-4.4" r="2.2"/></g><g fill="#2a2030"><circle cx="-6" cy="4" r="1.7"/><circle cx="6" cy="4" r="1.7"/><circle cx="-5" cy="11.6" r="1.2"/><circle cx="5" cy="11.6" r="1.2"/></g></g>';
  /* Quelqu'un que seules les petites fenêtres montrent : la règle est dans commun.css. */
  const filigrane = (x, y, t, classe = "filigrane") => {
    const aile = '<path d="M-12-56C-30-88-58-100-82-92-72-84-70-72-74-60-62-68-54-62-51-48-44-58-34-56-29-42-25-48-18-48-12-42z"/><path d="M-13-52L-74-60M-13-50L-51-48"/>', corne = '<path d="M-13-119c-8-5-14-14-13-27 9 4 17 12 20 23z"/><path d="M-25-104c-9-7-19-8-26-5 5 3 7 7 7 12 6-1 13 1 19 5z"/>', miroir = d => d + '<g transform="scale(-1 1)">' + d + "</g>";
    return '<g class="' + classe + '" transform="translate(' + x + " " + y + ") scale(" + t + ')"><g fill="#fbfaf6" stroke="#8193c4" stroke-width="1.7" stroke-dasharray="4.5 2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M18-8c30 10 66 4 70-22 1-10-4-17-11-18l3-13-20 13 13 15 3-10c6 4 3 20-14 24-16 4-30-2-40-10z"/>' + miroir(aile)
      + '<path d="M-29 0c-14-15-12-38 3-50 9-7 14-14 13-28h26c-1 14 4 21 13 28 15 12 17 35 3 50z"/><path d="M-15 0c-8-16-6-36 2-50 3-6 4-14 4-22H9c0 8 1 16 4 22 8 14 10 34 2 50z"/><path d="M-9-64H9M-11-52h22M-14-39h28M-17-26h34M-17-13h34"/><path d="M-27-7c-9-1-15 5-10 9h20c4-5-1-9-10-9zM27-7c9-1 15 5 10 9H17c-4-5 1-9 10-9z"/>' + miroir(corne)
      + '<path d="M-27-102c0-14 12-22 27-22s27 8 27 22c0 9-7 11-10 19-3 9-8 13-17 13s-14-4-17-13c-3-8-10-10-10-19z"/><path d="M-6-123l6-11 6 11M-24-34c-8 4-14 2-18-3 5 0 9-4 14-10M22-48c10-2 18-10 22-20 6-1 9 3 7 8-4 11-13 20-25 23z"/></g><g fill="#2a2440"><ellipse cx="-13.5" cy="-102" rx="4.3" ry="5.6"/><ellipse cx="13.5" cy="-102" rx="4.3" ry="5.6"/><circle cx="-5" cy="-83" r="1.5"/><circle cx="5" cy="-83" r="1.5"/></g><g fill="#fff"><circle cx="-12" cy="-104" r="1.7"/><circle cx="15" cy="-104" r="1.7"/></g><path d="M-9-76c5 3.6 13 3.6 18 0" fill="none" stroke="#2a2440" stroke-width="1.8" stroke-linecap="round"/><g fill="#f3b8b0" opacity=".75"><circle cx="-20" cy="-92" r="3.4"/><circle cx="20" cy="-92" r="3.4"/></g></g>';
  };
  const clairevoie = n => PLACES.map(([x, y], k) => croisee(x, y, k * 7 % 5 + (k % 3), (k * 7) % 18 < n)).join("") + '<path d="M296 144h344v5H296z" fill="#8a80b0"/><path d="M0 158c120-6 240-4 340-6s200 0 300 2v16H0z" fill="#17132a"/>' + toile(440, 20, 78, 122, "#f6f3ea") + fileuse(479, 44, .62) + filigrane(392, 157, .9);
  /* Maître Volet, qui ferme les fenêtres sans jamais regarder dedans, et Loquet, sa gargouille, qui regarde pour deux. */
  const volet = (x, y, t) => '<g transform="translate(' + x + " " + y + ") scale(" + t + ')"><path d="M-17 0l5-68c1-11 23-11 24 0l5 68z" fill="#33294a"/><path d="M-11.5-58h23M-12.4-48h25M-13.2-38h26.6M-14-28h28M-14.8-18h29.6M-15.6-8h31" stroke="#5d4f7c" stroke-width="2.6"/><path d="M10-56l20 12" stroke="#33294a" stroke-width="7" stroke-linecap="round"/>' + halo(33, -26, 34) + '<path d="M32-44v7" stroke="#d9a75a" stroke-width="2"/><path d="M26-37h13l2 18h-17z" fill="#ffd98a"/><path d="M24-19h17v3h-17zM27-40h11v3h-11z" fill="#8a5a30"/><path d="M-9-83c0-9 4-13 9-13s9 4 9 13c0 8-4 13-9 13s-9-5-9-13z" fill="#e8cdb8"/><path d="M-11-82c-4-16 26-16 22 0-3-6-7-7-11-7s-8 1-11 7z" fill="#e6e2ea"/><path d="M-8-76c4-3 7 0 8 0s4-3 8 0c-2 5-6 4-8 3-2 1-6 2-8-3z" fill="#e6e2ea"/><path d="M-6-82h4M2-82h4" stroke="#33294a" stroke-width="1.4" stroke-linecap="round"/></g>';
  const loquet = (x, y, t) => '<g transform="translate(' + x + " " + y + ") scale(" + t + ')"><path d="M-9-14c-9-7-14-6-18-2 5 0 7 3 8 7 4-1 7 0 10 3zM9-14c9-7 14-6 18-2-5 0-7 3-8 7-4-1-7 0-10 3z" fill="#6d6f85"/><path d="M-11 0c-4-10 0-19 11-19S15-10 11 0z" fill="#8f91a6"/><path d="M-12-24l-7-13 12 6zM12-24l7-13-12 6z" fill="#8f91a6"/><circle cy="-24" r="13" fill="#a3a5b8"/><circle cx="-5" cy="-26" r="4" fill="#fff"/><circle cx="5" cy="-26" r="4" fill="#fff"/><circle cx="-4.4" cy="-25.4" r="1.7" fill="#2a2030"/><circle cx="5.6" cy="-25.4" r="1.7" fill="#2a2030"/><path d="M-5-17h10" stroke="#5d5f74" stroke-width="1.8" stroke-linecap="round"/><path d="M0-11v7M0-4h3M0-7h3" stroke="#ffd27a" stroke-width="2"/><circle cy="-12" r="2.4" fill="none" stroke="#ffd27a" stroke-width="1.8"/></g>';
  const bobine = (x, y, c) => '<path d="M' + (x - 9) + " " + (y - 24) + "h18v4h-18zM" + (x - 9) + " " + (y - 4) + 'h18v4h-18z" fill="#a86a3e"/><path d="M' + (x - 7) + " " + (y - 20) + 'h14v16h-14z" fill="' + c + '"/><path d="M' + (x - 7) + " " + (y - 16) + "h14M" + (x - 7) + " " + (y - 12) + "h14M" + (x - 7) + " " + (y - 8) + 'h14" stroke="#1b1430" stroke-width=".8" opacity=".35"/>';
  /* Le métier : la fenêtre 404 de tout près, blanche, puis teinte ; une tache y reste blanche. */
  const metier = teinte => '<path d="M0 0h640v170H0z" fill="#3a3056"/>' + toile(372, 14, 196, 132, teinte ? "#26386e" : "#f6f3ea") + (teinte ? [[392, 30], [420, 52], [540, 28], [552, 66], [404, 92], [548, 112], [388, 126]].map(([x, y]) => etoile(x, y, 1.5)).join("") + '<path d="M416 60h92v80h-92z" fill="#f6f3ea"/>' : "") + '<path d="M0 158c120-6 240-4 340-6s200 0 300 2v16H0z" fill="#17132a"/>' + fileuse(604, 74, .86) + bobine(316, 154, "#f6f3ea") + bobine(338, 154, "#2fa79d") + bobine(327, 130, "#cfd6ea") + filigrane(462, 138, teinte ? .52 : .84);
  const chambre = '<path d="M0 0h640v152H0z" fill="#34406e"/>' + [0, 1, 2, 3].flatMap(r => Array.from({ length: 15 }, (_, k) => '<path transform="translate(' + (10 + k * 44 + r % 2 * 22) + " " + (16 + r * 36) + ')" d="M0-4L1-1 4 0 1 1 0 4-1 1-4 0-1-1z" fill="#5b6aa0"/>')).join("") + '<path d="M0 146h640v24H0z" fill="#4a3a4c"/><path d="M0 164c120-4 240-2 340-4s200 0 300 0v10H0z" fill="#17132a"/>'
    + '<path d="M548 66h62v62h-62z" fill="#5a3a26"/><path d="M553 71h52v52h-52z" fill="#141b3a"/><circle cx="590" cy="86" r="8" fill="#fff1c9"/><path d="M553 112c10-8 18-6 26 0s18 2 26-3v14h-52z" fill="#0c1230"/><path d="M579 71v52M553 96h52" stroke="#5a3a26" stroke-width="3"/><path d="M562 128h34v10h-34z" fill="#d9a75a"/><path d="M567 131v4h4M571 130v7M576 130h5v7h-5zM587 131v4h4M591 130v7" stroke="#3b2a20" stroke-width="1.3" fill="none"/>'
    + '<path d="M306 156v-46h7v46zM404 156v-32h7v32z" fill="#7a4a34"/><path d="M313 124h91v24h-91z" fill="#b8434f"/><path d="M313 124h23v12h-23zM359 124h23v12h-23zM336 136h23v12h-23zM382 136h22v12h-22z" fill="#ffd27a"/><path d="M314 112c8-4 20-4 26 0v12h-26z" fill="#f6f3ea"/><path d="M520 156l5-16h-14l-5-10h36l-6 10h-6l5 16z" fill="#c98a54"/><path d="M524 130v-22l16 20z" fill="#f6f3ea"/>' + filigrane(462, 158, .84);
  const ronde = '<path d="M0 0h640v170H0z" fill="#241d3a"/><path d="M296 0h344L560 40H400zM296 170h344l-80-46H400z" fill="#1b1530"/><path d="M400 40h160v84H400z" fill="#120d22"/>' + [[306, 1.5], [348, 1.1], [378, .8]].map(([x, t]) => '<g transform="translate(' + x + " " + (82 - 26 * t) + ") scale(" + t + ')">' + croisee(0, 0, 0, true) + "</g>").join("") + [[558, .8], [582, 1.1], [612, 1.5]].map(([x, t], k) => '<g transform="translate(' + x + " " + (82 - 26 * t) + ") scale(" + t + ')">' + croisee(0, 0, k + 1, k < 2) + "</g>").join("") + volet(462, 153, 1.04) + loquet(524, 156, .8) + '<path d="M0 162c120-6 240-4 340-4s200 0 300 2v12H0z" fill="#120d1f"/>' + filigrane(590, 158, .66);
  const grandvent = '<circle cx="478" cy="118" r="30" fill="#fff4cf"/>' + halo(478, 118, 110) + PLACES.map(([x, y], k) => '<path d="M' + (x - 13) + " " + (y - 2) + "l10 4v26l-10 5zM" + (x + 37) + " " + (y - 2) + 'l-10 4v26l10 5z" fill="#8a5a42"/>' + croisee(x, y, k * 7 % 5 + (k % 3), false) + '<path d="M' + (x + 2) + " " + (y + 1) + "c5 8-2 15 2 26 7-3 13-1 " + (18 + k % 3 * 4) + " 5-5-10-2-21-9-31z\" fill=\"#fffaf0\" opacity=\".9\"/>").join("") + '<path d="M296 144h344v5H296z" fill="#f3d9c4"/><path d="M431 11h96v140h-96z" fill="#6b4530"/><path d="M440 20h78v122h-78z" fill="#ffe9b8"/><path d="M440 108c14-12 26-10 40-2s26 0 38-8v44h-78z" fill="#e79a6c"/>' + filigrane(479, 156, .98, "sorti") + '<path d="M0 104c80-8 170 6 240 34s240 18 400 18v14H0z" fill="#4a2c4e"/>';
  /* L'Auberge du Col : dehors, en cuisine, en salle, au cellier, et le passe-plat enfin ouvert. */
  const monts = '<path d="M250 170l96-92 34 26 58-84 46 62 30-22 44 50 40-70 92 86v44z" fill="#1c2142"/><path d="M380 104l58-84 46 62-16 6-12-12-14 16-16-14-20 22zM558 110l40-70 30 28-10 10-12-8-10 14-12-6z" fill="#cfd6f2" opacity=".8"/>';
  const logis = (n, x, y, t) => '<g transform="translate(' + x + " " + y + ") scale(" + t + ')"><path d="M0 40h150v52H0z" fill="#3b2a30"/><path d="M-12 42L18 4h114l30 38z" fill="#55313a"/><path d="M-12 42L18 4h114l30 38-10-2-8 4-14-5-16 5-18-5-18 5-20-5-18 5-16-5-14 4z" fill="#eef1fb"/><path d="M100-14h16V10h-16z" fill="#3b2a30"/><path d="M98-16h20v5H98z" fill="#eef1fb"/><path d="M108-20c-8-10 8-14 0-26s10-14 4-26" fill="none" stroke="#c9cee6" stroke-width="5" opacity=".35" stroke-linecap="round"/><path d="M66 58h20v34H66z" fill="#1d1418"/>'
    + [[8, 50], [28, 50], [48, 50], [94, 50], [114, 50], [132, 50], [8, 72], [28, 72], [48, 72], [94, 72], [114, 72], [132, 72], [34, 20], [66, 20], [98, 20]].map(([a, b], k) => { const vive = (k * 4) % 15 < n; return (vive ? '<circle cx="' + (a + 5) + '" cy="' + (b + 6) + '" r="12" fill="#ffb24d" opacity=".14"/>' : "") + '<path d="M' + a + " " + b + 'h10v12h-10z" fill="' + (vive ? "#ffcf7a" : "#241a22") + '"/>'; }).join("") + "</g>";
  const auberge = n => ETOILES.slice(0, 20).map(([x, y, t]) => y < 60 ? etoile(x, y * .7, t * .6) : "").join("") + monts + '<path d="M262 170c46-20 100-26 170-27s130-4 208 3v24z" fill="#dfe4f6"/>' + logis(n, 424, 58, .98) + '<path d="M300 170c50-16 110-20 170-18s120 4 170 0v18z" fill="#f3f5fd"/>';
  const bocal = (x, y, c) => '<path d="M' + x + " " + y + 'h12v15h-12z" fill="' + c + '"/><path d="M' + (x + 1) + " " + (y - 3) + 'h10v4h-10z" fill="#c9a062"/><path d="M' + (x + 2) + " " + (y + 5) + 'h8v5h-8z" fill="#f6efdd"/>';
  const casserole = (x, y, r) => '<path d="M' + x + " 0v" + (y - r) + '" stroke="#8a6a4c" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#c06f3e"/><circle cx="' + x + '" cy="' + y + '" r="' + r * .72 + '" fill="#e08c52"/><path d="M' + (x - r * .5) + " " + (y - r * .5) + "a" + r * .8 + " " + r * .8 + ' 0 0 1 ' + r * .8 + ' -' + r * .2 + '" fill="none" stroke="#ffd2a0" stroke-width="2"/>';
  const murCuisine = '<path d="M0 0h640v170H0z" fill="#3a241f"/><path d="M0 0h640v170H0z" fill="#4b2e26" opacity=".6"/><path d="M0 152h640v18H0z" fill="#241512"/>' + [0, 1, 2, 3].map(r => '<path d="M0 ' + (26 + 36 * r) + 'h640" stroke="#2c1a16" stroke-width="2"/>').join("");
  const fourneau = '<path d="M318 74h118v78H318z" fill="#17141c"/><path d="M312 68h130v9H312z" fill="#2b2733"/>' + halo(377, 118, 74) + '<path d="M348 100h58v36h-58z" fill="#ff9a3c"/><path d="M356 136c0-14 8-16 10-28 8 6 8 14 12 18 2-6 6-8 6-14 8 8 12 14 12 24z" fill="#ffe08a"/><path d="M348 100h58v36h-58z" fill="none" stroke="#3d3848" stroke-width="4"/><path d="M330 52h34v16h-34z" fill="#8d97a8"/><path d="M328 50h38v5h-38z" fill="#b7c0cf"/><path d="M336 46c-6-8 6-10 0-20M350 46c-6-8 6-10 0-20" fill="none" stroke="#e9ecf6" stroke-width="3" opacity=".4" stroke-linecap="round"/>';
  const cuisine = murCuisine + [[388, 18, 12], [416, 26, 15], [444, 16, 10]].map(c => casserole(...c)).join("") + '<path d="M474 60h112v5H474z" fill="#8a5c3e"/>' + ["#7a9a5a", "#c9583f", "#d9a23c", "#8a5a9a", "#5a8a9a", "#b8763c", "#9ab05a"].map((c, k) => bocal(478 + 15 * k, 45, c)).join("") + fourneau
    + '<path d="M478 70h118v70H478z" fill="#6d4630"/><path d="M486 76h102v54H486z" fill="#8e2330"/>' + [0, 1, 2, 3, 4, 5].map(k => '<path d="M' + (486 + 17 * k) + ' 76h8c-3 18 3 36 0 54h-8z" fill="#a9303c"/>').join("") + '<path d="M470 130h134v10H470z" fill="#8a5c3e"/><circle cx="549" cy="98" r="5.4" fill="#0f0a12"/><circle cx="550.4" cy="97.4" r="2.2" fill="#ffd257"/><path d="M618 40v36" stroke="#c9a062" stroke-width="2"/><path d="M610 76c0-10 16-10 16 0l3 6h-22z" fill="#e2b45e"/>';
  const chapeau = (x, y, k) => ['<path d="M-13 0h26v3h-26zM-8 0v-15h16V0z"/>', '<path d="M-14 1c4-4 24-4 28 0-6 4-22 4-28 0zM-8-1c0-12 16-12 16 0z"/>', '<path d="M-10 2c0-14 6-22 14-24-2 6 4 14 6 24z"/>'][k % 3].replace(/<path/g, '<path transform="translate(' + x + " " + y + ')" fill="' + ["#6c6590", "#59537c", "#7a719f"][k % 3] + '"');
  const salleSombre = n => '<path d="M0 0h640v170H0z" fill="#14121f"/><path d="M300 0h100l-26 170H240z" fill="#8e2330" opacity=".16"/>' + [0, 1, 2].map(r => [0, 1, 2, 3, 4].map(k => { const x = 352 + 58 * k + r * 12, y = 62 + 40 * r, i = r * 5 + k; return '<path d="M' + (x - 9) + " " + y + "h18v" + 22 + 'h-18z" fill="#231f36"/><path d="M' + (x - 9) + " " + (y + 22) + "v14M" + (x + 9) + " " + (y + 22) + 'v14" stroke="#231f36" stroke-width="3"/>' + ((i * 4) % 15 < n ? chapeau(x, y - 1, i) : ""); }).join("") + '<path d="M326 ' + (88 + 40 * r) + "h314v6H326z\" fill=\"#2f2a48\"/>").join("");
  const tonneau = (x, y, or) => '<path d="M' + x + " " + y + 'c-6 16-6 34 0 50h42c6-16 6-34 0-50z" fill="#6a4630"/><path d="M' + (x - 3) + " " + (y + 12) + "h48M" + (x - 4) + " " + (y + 36) + 'h50" stroke="#2c1d18" stroke-width="4"/><path d="M' + (x + 1) + " " + y + 'c4-9 36-9 40 0z" fill="#f4efe2"/>' + (or ? [[10, -3], [22, -6], [31, -2]].map(([a, b]) => '<circle cx="' + (x + a) + '" cy="' + (y + b) + '" r="3" fill="#ffd257"/>').join("") + halo(x + 21, y - 3, 26) : "");
  const cellier = '<path d="M0 0h640v170H0z" fill="#2a2024"/><path d="M296 170V60c0-40 60-60 170-60s174 20 174 60v110z" fill="#382a2e"/>' + lampe(470, 40) + [[322, 96], [376, 100], [548, 96], [596, 102]].map(([x, y]) => tonneau(x, y, false)).join("") + [[436, 104], [492, 104]].map(([x, y]) => tonneau(x, y, true)).join("") + '<path d="M0 154h640v16H0z" fill="#1c1418"/>';
  const col = etoile(360, 26, 1.4) + etoile(420, 14, 1) + etoile(610, 30, 1.6) + '<circle cx="590" cy="34" r="17" fill="#f4f1dc"/><circle cx="583" cy="30" r="15" fill="#232a55"/>' + monts + '<path d="M270 170c40-34 90-48 170-62s120-22 200-44v106z" fill="#dfe4f6"/><path d="M372 176c26-24 50-32 84-42s54-24 84-34" fill="none" stroke="#a9b3d8" stroke-width="22" stroke-linecap="round"/><path d="M372 176c26-24 50-32 84-42s54-24 84-34" fill="none" stroke="#c3cbea" stroke-width="12" stroke-linecap="round"/>' + logis(3, 530, 56, .42);
  const passeplat = murCuisine + '<path d="M392 6h232v140H392z" fill="#6d4630"/><path d="M404 18h208v116H404z" fill="#171427"/>' + halo(508, 84, 120) + '<path d="M404 18h26c-6 34 4 66-6 98l-20 18zM612 18h-22c8 34-4 66 6 98l16 18z" fill="#a9303c"/><path d="M604 134c-6-46-30-70-62-70-20 0-32 10-38 22l-24 8c-8 4-8 14 0 18l26 6c10 10 26 16 44 16z" fill="#5f8f5a"/><path d="M548 66l6-20 10 22zM568 74l14-16 4 24z" fill="#d9c27a"/><path d="M528 84a6 6 0 1 1 .1 0z" fill="#fff6dc"/><circle cx="526" cy="84" r="2.8" fill="#1b1430"/><path d="M482 108c14 6 30 6 40 0" fill="none" stroke="#2f4a30" stroke-width="3" stroke-linecap="round"/><path d="M380 134h256v12H380z" fill="#8a5c3e"/><path d="M432 116h40c0 14-8 20-20 20s-20-6-20-20z" fill="#e9ecf6"/><path d="M428 112h48v5h-48z" fill="#fff"/><path d="M440 108c-6-10 6-12 0-24M452 108c-6-10 6-12 0-24M464 108c-6-10 6-12 0-24" fill="none" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/><g transform="translate(0 26)"><path d="M298 170c0-44 8-66 30-78-18-4-24-20-22-36 2-20 18-32 38-30s34 18 30 38c-2 14-8 22-18 28 26 8 38 34 40 78z" fill="#8a7f9c"/><path d="M318 170c0-30 4-52 20-66 22 6 36 30 38 66z" fill="#f4efe2"/><path d="M306 44c2-22 18-34 36-32 20 0 34 14 34 32-14-8-50-10-70 0zM334 12a11 11 0 1 1 18 0z" fill="#5a3a44"/><circle cx="356" cy="58" r="3" fill="#1b1430"/><path d="M346 72c6 5 14 5 20-1" fill="none" stroke="#4a3f58" stroke-width="3" stroke-linecap="round"/></g>';
  const miroite = d => d + '<g transform="scale(-1 1)">' + d + "</g>";
  /* Le Casse à l'envers : la cave de Maraude, l'Enfilade et ses portes numérotées, sa concierge, et tout en bas, Monceau sur son tas. */
  const maraude = (x, y, t) => '<g transform="translate(' + x + " " + y + ") scale(" + t + ')"><path d="M24-6c26 4 40-14 34-34-2-8-12-8-13 0 3 12-6 20-21 16z" fill="#8f94a3"/><path d="M45-40c4-3 10-2 13 0l-1 7-12 1zM46-26l12 1-4 9-11-4zM36-14l8 9-11 1-4-7z" fill="#3a3d4a"/><path d="M-27 0c-2-30 6-46 27-46S29-30 27 0z" fill="#23242f"/><path d="M-12-44c6 7 18 7 24 0l3 7c-8 8-22 8-30 0z" fill="#c9434f"/>' + miroite('<path d="M-20-86c-4-10-2-18 4-20 7 2 11 8 12 15z" fill="#8f94a3"/><path d="M-16-90c-2-5-1-9 2-11 3 2 5 5 6 9z" fill="#e8d6cf"/>')
    + '<path d="M-24-70c0-17 10-26 24-26s24 9 24 26c0 13-10 25-24 25s-24-12-24-25z" fill="#aab0bd"/><path d="M-9-62c3-8 15-8 18 0 1 9-3 16-9 16s-10-7-9-16z" fill="#eef0f5"/>' + miroite('<path d="M-24-72c4-8 14-10 21-4 2 5-1 11-7 12-7 1-13-1-14-8z" fill="#2b2d38"/><circle cx="-11" cy="-71" r="4.6" fill="#fff"/><circle cx="-10" cy="-70" r="2.3" fill="#1b1430"/><path d="M-30-24c-6 8-6 16 0 22l12-3-2-16z" fill="#15161d"/>') + '<path d="M-5-59h10l-5 6z" fill="#2b2d38"/><path d="M-6-51c4 3 9 3 12-1" fill="none" stroke="#6b6f7d" stroke-width="1.8" stroke-linecap="round"/><path d="M-26-88c6-16 44-18 52-2l-3 5c-14-7-32-7-46 0z" fill="#3d3a52"/><path d="M-20-90c12-6 28-6 40 0l1-4c-12-7-30-7-42 0z" fill="#8a6a4c"/></g>';
  const cave = '<path d="M0 0h640v170H0z" fill="#2c2530"/>' + [0, 1, 2, 3, 4, 5].flatMap(r => Array.from({ length: 13 }, (_, k) => '<path d="M' + (k * 54 - (r % 2) * 27 + 1.5) + " " + (r * 24 + 1.5) + 'h51v21h-51z" fill="' + ["#39303d", "#352c39", "#3e3441"][(k * 2 + r) % 3] + '"/>')).join("") + halo(560, 40, 120) + '<path d="M560 0v24" stroke="#17131c" stroke-width="3"/><path d="M546 38c2-18 26-18 28 0z" fill="#8a5a30"/><circle cx="560" cy="41" r="6" fill="#ffe9b8"/><path d="M318 14h110v78H318z" fill="#d8c9a8"/><path d="M326 84l46-34v-14l48-14v26l-48 6v12z" fill="#b9a67e"/><path d="M326 84l94-60M372 50v-14" stroke="#7a5f42" stroke-width="1.6" fill="none"/>' + [[338, 72], [350, 63], [362, 54], [380, 44], [392, 38], [404, 31]].map(([x, y]) => '<path d="M' + x + " " + y + 'v-7h4v5z" fill="#7a5f42"/>').join("") + '<circle cx="414" cy="80" r="7" fill="none" stroke="#c9434f" stroke-width="2.4"/><path d="M312 8h12v12h-12zM422 8h12v12h-12z" fill="#c9434f" opacity=".8"/>'
    + maraude(496, 146, 1.12) + '<path d="M0 138h640v32H0z" fill="#5a3b2a"/><path d="M0 134h640v7H0z" fill="#8a5c3e"/><path d="M572 134v-20h34v20z" fill="#3a5a7a"/><path d="M569 108h40v8h-40z" fill="#4a7096"/><path d="M586 112h6v8h-6z" fill="#ffd27a"/><path d="M424 134l6-11 9 3 9-6 5 14z" fill="#15161d"/>';
  /* Les portes de l'Enfilade s'éloignent vers le fond : [abscisse, grandeur], à gauche et à droite du couloir. */
  const enfilade = (qui = "") => '<path d="M0 0h640v170H0z" fill="#241f33"/><path d="M240 0h400L486 66h-52z" fill="#2f2842"/><path d="M240 170h400L486 100h-52z" fill="#4a3550"/><path d="M400 170h100l-28-70h-16z" fill="#8e3a4a"/><path d="M412 170h76l-22-70h-8z" fill="#a8485a"/><path d="M434 66h52v34h-52z" fill="#120f1d"/>' + halo(460, 84, 46)
    + [[300, 1.9], [356, 1.32], [394, .9], [418, .6]].flatMap(([x, t], k) => [[x, 1, 2 * k + 1], [920 - x, -1, 2 * k + 2]].map(([a, s, n]) => '<g transform="translate(' + a + " " + (83 + 46 * t) + ") scale(" + s * t + " " + t + ')"><path d="M-13 0v-58c0-8 26-6 26 2V-6z" fill="#17131f"/><path d="M-10-2v-54c0-6 20-4 20 3v45z" fill="' + ["#7a4a34", "#6a5a86", "#4f7a6a", "#8a6a3a"][(k + n) % 4] + '"/><circle cx="6" cy="-26" r="1.8" fill="#ffd27a"/></g><path d="M' + (a - 10 * t) + " " + (83 - 21 * t) + "h" + 20 * t + "v" + 9 * t + "h-" + 20 * t + 'z" fill="#f4efe2"/><text x="' + a + '" y="' + (83 - 14 * t) + '" font-size="' + 7.4 * t + '" text-anchor="middle" font-family="monospace" fill="#3b2f20">' + (4000 + n * 4) + "</text>")).join("") + qui;
  /* Flèche, le groom : il porte des numéros de porte, jamais ce qu'il y a derrière. */
  const fleche = (x, y, t) => '<g transform="translate(' + x + " " + y + ") scale(" + t + ')"><path d="M12-4c22 6 30-8 22-18-3-4-8-1-6 3 3 6-4 9-16 5z" fill="#4f9a5a"/><path d="M-13 0c-2-22 2-34 13-34S15-22 13 0z" fill="#b8434f"/><g fill="#ffd27a"><circle cx="-4" cy="-24" r="1.6"/><circle cx="4" cy="-24" r="1.6"/><circle cx="-4" cy="-16" r="1.6"/><circle cx="4" cy="-16" r="1.6"/></g><path d="M-13-46c0-9 6-13 14-13 10 0 20 5 21 12 0 6-10 9-20 9-9 0-15-2-15-8z" fill="#5fb06a"/><circle cx="4" cy="-52" r="4.4" fill="#fff"/><circle cx="5.4" cy="-51.6" r="2.1" fill="#1b1430"/><path d="M4-42c6 1 11 0 15-3" fill="none" stroke="#2f5a36" stroke-width="1.6" stroke-linecap="round"/><path d="M-12-57c2-10 20-10 22 0z" fill="#b8434f"/><path d="M-13-58h24v3h-24z" fill="#ffd27a"/><path d="M-12-26l-14 6 2 5 13-3z" fill="#b8434f"/><path d="M-36-30h14v11h-14z" fill="#f4efe2"/><path d="M-33-26h8M-33-23h6" stroke="#6b6f7d" stroke-width="1.4"/></g>';
  /* Segmonde, la concierge : des bigoudis, des pantoufles, et un seul mot. */
  const segmonde = (x, y, t) => '<g transform="translate(' + x + " " + y + ") scale(" + t + ')"><path d="M-40 0c-6-46 6-78 40-78S46-46 40 0z" fill="#6d6f9a"/><path d="M-28 0c-4-34 6-56 28-56S32-34 28 0z" fill="#e8d6cf"/>' + [[-14, -40], [10, -46], [16, -20], [-10, -14], [2, -28]].map(([a, b]) => '<circle cx="' + a + '" cy="' + b + '" r="3" fill="#c9708a"/>').join("") + '<path d="M-26-90c-2-20 10-30 26-30s28 10 26 30c-2 14-12 20-26 20s-24-6-26-20z" fill="#8fa37a"/>' + [[-20, -114], [-7, -121], [8, -121], [21, -114]].map(([a, b]) => '<path d="M' + (a - 6) + " " + b + 'h12v9h-12z" fill="#d98aa0"/><path d="M' + (a - 6) + " " + (b + 3) + 'h12" stroke="#a85a72" stroke-width="1.6"/>').join("") + '<path d="M-17-97l12 3M17-97l-12 3" stroke="#4f5f3f" stroke-width="3" stroke-linecap="round"/><circle cx="-10" cy="-90" r="3" fill="#1b1430"/><circle cx="10" cy="-90" r="3" fill="#1b1430"/><path d="M-6-87c3-4 9-4 12 0 2 5-14 5-12 0z" fill="#75886a"/><path d="M-10-76h20" stroke="#4f5f3f" stroke-width="2.6" stroke-linecap="round"/><path d="M-6-76l2-6 3 6zM4-76l2-6 3 6z" fill="#fff"/><path d="M42-108v108" stroke="#8a5c3e" stroke-width="5"/><path d="M32-14h20l5 16H27z" fill="#d9a23c"/><circle cx="40" cy="-44" r="8" fill="#8fa37a"/><path d="M-34 2c0-8 26-8 26 0zM8 2c0-8 26-8 26 0z" fill="#c9708a"/></g>';
  const bibelots = [[330, 150], [352, 158], [382, 148], [404, 156], [430, 142], [452, 152], [478, 146], [506, 156], [530, 146], [560, 154], [586, 148], [614, 156], [372, 164], [420, 166], [470, 166], [520, 166], [572, 166], [448, 134], [492, 134], [540, 136]];
  const CHOSES = ['<path d="M-9 1c-4-4 1-9 5-6L7-1l-2 2-9-3z" fill="#c9d2e0"/>', '<circle r="5" fill="#c9434f"/><circle cx="-1.6" cy="-1.6" r="1" fill="#5a1a24"/><circle cx="1.6" cy="1.6" r="1" fill="#5a1a24"/>', '<path d="M-7 3v-9h6v5l8 1v3z" fill="#8a5c3e"/>', '<path d="M-6 4v-9H5v9z" fill="#e8f0ff"/><path d="M5-3c5 0 5 5 0 5" fill="none" stroke="#e8f0ff" stroke-width="2"/>', '<path d="M-7-5H7V4H-7z" fill="#f4efe2"/><path d="M-4-1l3-3 5 4" stroke="#4a7096" fill="none" stroke-width="1.6"/>', '<path d="M-6 3a4 4 0 1 1 5-5l8 3-1 3-3-1-1 2-3-1c0 1-2 2-5-1z" fill="#ffd257"/>', '<path d="M0-7l2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5z" fill="#ffd98a"/>'];
  const tas = (oeil, bille) => '<path d="M0 0h640v170H0z" fill="#17121f"/><path d="M270 170C280 60 360 0 470 0s180 40 190 170z" fill="#241b2c"/>' + halo(470, 96, 150) + '<path d="M600 168c60-30 60-110-6-138-50-20-116-14-160 14-30 18-44 44-40 66l26 4c0-20 16-40 44-52 40-16 90-12 114 10 22 22 18 56-8 74z" fill="#b8863c"/><path d="M434 44c10-10 20-14 28-14l-4 14zM474 26c10-8 20-10 28-8l-6 12zM514 18c10-6 20-6 28-2l-8 10zM554 22c10-2 18 0 24 6l-10 7zM586 40c10 2 16 6 20 14l-12 2z" fill="#8f642a"/><path d="M296 170c30-34 100-48 180-46s120 22 164 46z" fill="#4b3a2c"/>' + bibelots.map(([x, y], k) => '<g transform="translate(' + x + " " + y + ") scale(1.25) rotate(" + (k * 47 % 90 - 45) + ')">' + CHOSES[k % 7] + "</g>").join("")
    + '<path d="M330 124c-10-20 0-40 24-46 26-6 54 6 62 26 6 16-2 32-20 34-24 4-56 4-66-14z" fill="#c9973f"/><path d="M398 80l24-22-6 30zM376 76l10-26 6 26z" fill="#e8d6a8"/><path d="M334 112c-8 2-14 0-18-4 2 10 10 14 20 12z" fill="#b8863c"/><path d="M346 126c14 6 34 4 44-4" fill="none" stroke="#7a5520" stroke-width="2.6" stroke-linecap="round"/><circle cx="336" cy="104" r="2.4" fill="#5a3d14"/>' + (oeil ? '<ellipse cx="372" cy="98" rx="9" ry="8" fill="#fff6dc"/><circle cx="370" cy="98" r="4.4" fill="#2a1c0c"/><circle cx="371.4" cy="96.4" r="1.4" fill="#fff"/><path d="M358 90c8-6 20-6 26 2" fill="none" stroke="#7a5520" stroke-width="2.4" stroke-linecap="round"/>' : '<path d="M362 98c6 5 14 5 20-1" fill="none" stroke="#5a3d14" stroke-width="3" stroke-linecap="round"/>') + '<path d="M350 122c-8 14-12 22-8 32M362 126c-4 12-4 20 0 28" fill="none" stroke="#e8d6a8" stroke-width="2.2" stroke-linecap="round"/>' + (bille ? '<circle cx="452" cy="126" r="24" fill="#7fc4ff" opacity=".22"/><circle cx="452" cy="126" r="9" fill="#3f86d9"/><path d="M446 124c4-5 9-4 12 0" stroke="#bfe2ff" stroke-width="2" fill="none"/><circle cx="455" cy="129" r="1.8" fill="#e8f6ff"/>' : '<ellipse cx="452" cy="130" rx="12" ry="5" fill="#120d17"/>');
  /* La Dragonne aux vingt et un fils : Tiens-Bon sur sa falaise, Organdi au-dessus, et les fils qui restent. Derrière la mairie, la nuit, il y a
     un tas de pierres. Personne n'en parle. */
  const TOITS = [[322, 158], [352, 154], [384, 150], [416, 146], [498, 136], [530, 132], [606, 123], [632, 119]], NOEUD = [434, 82];
  const ATTACHES = [0, 7, 3, 5, 1, 8, 2, 6, 4].map(k => TOITS.concat([[566, 116]])[k]), fil = k => [ATTACHES[k % 9][0] + [2, -7, 9][Math.floor(k / 9)], ATTACHES[k % 9][1] - 24];
  const bicoque = (x, y, k) => '<path d="M' + (x - 13) + " " + y + "l2-17h22l2 17v14h-26z" + '" fill="' + ["#d9b48c", "#c98f7a", "#b8a9c9", "#d9c58c"][k % 4] + '"/><path d="M' + (x - 16) + " " + (y - 14) + "l14-14 18 11-2 5z" + '" fill="' + ["#8a3f4a", "#4a5a8a", "#6a4a78"][k % 3] + '"/><path d="M' + (x - 5) + " " + (y - 8) + 'h8v9h-8z" fill="#ffd98a"/>';
  const organdi = (x, y, t, vive) => '<g transform="translate(' + x + " " + y + ") scale(" + t + ')"><path d="M-6 8c-40 18-86 10-118 34-10 8-24 6-30-4" fill="none" stroke="#f2b8c6" stroke-width="7" stroke-linecap="round"/>' + [[-46, 18, "#8ed1c9"], [-84, 27, "#ffd27a"], [-118, 40, "#b79be6"]].map(([a, b, c]) => '<path d="M' + a + " " + b + "l-9-9-3 12zM" + a + " " + b + 'l9-7 1 12z" fill="' + c + '"/>').join("")
    + '<path d="M-4-6C-34-40-74-62-118-64c10 10 12 20 10 30 12-4 22-2 30 6 8-8 18-8 28 0 8-6 20-4 30 6z" fill="#f7a58f"/><path d="M-4-6L-118-64M-10-4l-68-24M-14-2l-36-26" stroke="#c9604f" stroke-width="2" fill="none"/><path d="M4-6C30-44 66-68 112-72c-8 12-10 22-6 32-12-2-22 2-30 10-8-8-18-6-28 2-10-6-20-2-30 8z" fill="#ffd27a"/><path d="M4-6l108-66M10-4l66-26M14-2l34-26" stroke="#c98f2f" stroke-width="2" fill="none"/>'
    + '<path d="M-24 10c-4-20 12-30 34-28 18 2 30-6 38-18l22 6c-6 26-26 42-50 46-18 4-40 6-44-6z" fill="#f2b8c6"/><path d="M-8 8c10 4 26 2 38-4" stroke="#d98aa0" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M42-22c-2-16 10-26 26-24 12 2 22 10 32 12 4 8-4 16-16 18-14 6-38 8-42-6z" fill="#f7c9d4"/><path d="M50-40l-14-18 22 12zM62-46l-2-20 12 20z" fill="#b79be6"/>'
    + (vive ? '<ellipse cx="68" cy="-31" rx="6" ry="6.6" fill="#fff"/><circle cx="69.6" cy="-29.6" r="3.2" fill="#2a2440"/><circle cx="70.6" cy="-31.2" r="1.1" fill="#fff"/>' : '<circle cx="68" cy="-31" r="5.6" fill="#8a5c3e"/><path d="M65.6-33.4l4.8 4.8M70.4-33.4l-4.8 4.8" stroke="#f4efe2" stroke-width="1.4"/>') + '<path d="M80-18c6 1 12-1 16-6" fill="none" stroke="#b0607a" stroke-width="2" stroke-linecap="round"/></g>';
  /* Monsieur Delest, le maire : ses poches sont pleines de pierres. Dame Amarre, qui attache tout ce qu'elle aime. Dame Faufile, des épingles à la bouche. */
  const delest = (x, y, t) => '<g transform="translate(' + x + " " + y + ") scale(" + t + ')"><path d="M-30 0c-6-34 6-54 30-54S36-34 30 0z" fill="#4a5a8a"/><path d="M-5-52h10l3 40-8 8-8-8z" fill="#f4efe2"/><path d="M-27-24h15v17h-15zM12-24h15v17H12z" fill="#3a4872"/>' + [[-24, -24], [-16, -25], [15, -25], [23, -24], [-20, -28], [19, -28]].map(([a, b]) => '<circle cx="' + a + '" cy="' + b + '" r="4.4" fill="#9aa3b4"/>').join("") + '<path d="M-26-52l52 34" stroke="#c9434f" stroke-width="7"/><path d="M-14-70c0-10 6-15 14-15s14 5 14 15-6 15-14 15-14-5-14-15z" fill="#f0cdb4"/><path d="M-13-76c0-12 26-12 26 0-8-4-18-4-26 0z" fill="#e8c26a"/><circle cx="-5" cy="-70" r="1.9" fill="#2a2440"/><circle cx="5" cy="-70" r="1.9" fill="#2a2440"/><path d="M-6-62c4 3 8 3 12 0" fill="none" stroke="#a8604a" stroke-width="1.8" stroke-linecap="round"/></g>';
  const amarre = (x, y, t) => '<g transform="translate(' + x + " " + y + ") scale(" + t + ')"><path d="M-22 0l6-70c4-10 28-10 32 0l6 70z" fill="#2f4a5f"/><path d="M-17-54c14 8 26 22 36 44M-17-46c12 8 24 22 32 42M-16-38c10 8 18 18 24 36" fill="none" stroke="#d9b98a" stroke-width="4"/><path d="M-12-88c0-10 5-15 13-15s13 5 13 15-5 15-13 15-13-5-13-15z" fill="#e3bfa2"/><path d="M-14-90c-3-20 33-20 30 0-4-8-26-8-30 0z" fill="#dfe4ee"/><path d="M-16-94h34l-4-12h-26z" fill="#1f3444"/><circle cx="-4" cy="-88" r="1.8" fill="#2a2440"/><circle cx="7" cy="-88" r="1.8" fill="#2a2440"/><path d="M-4-79h10" stroke="#8a5a48" stroke-width="1.8" stroke-linecap="round"/></g>';
  const faufile = (x, y, t) => '<g transform="translate(' + x + " " + y + ") scale(" + t + ')"><path d="M-22 0c-2-30 4-52 22-52S24-30 22 0z" fill="#7a5a9a"/><path d="M-13-38h26l4 38h-34z" fill="#f4efe2"/><path d="M-6-20h12v12H-6z" fill="#d9c8e8"/><path d="M14-40l22-10" stroke="#7a5a9a" stroke-width="8" stroke-linecap="round"/><path d="M36-50l16-10M36-50l18 0" stroke="#cfd6ea" stroke-width="2.6" stroke-linecap="round"/><path d="M-12-66c0-9 5-14 13-14s13 5 13 14-5 14-13 14-13-5-13-14z" fill="#c99a7a"/><path d="M-14-68c-4-18 34-20 30 0-8-8-22-8-30 0z" fill="#3a2a4a"/><circle cy="-86" r="7" fill="#3a2a4a"/><path d="M-6-90l14 8" stroke="#ffd27a" stroke-width="2"/><circle cx="-4" cy="-67" r="1.8" fill="#2a2440"/><circle cx="7" cy="-67" r="1.8" fill="#2a2440"/><path d="M-3-58l-9 2M1-57l-3 7M6-58l8 4" stroke="#cfd6ea" stroke-width="1.4" stroke-linecap="round"/></g>';
  const falaise = '<path d="M284 172c30-10 70-14 130-22s150-16 226-34v56z" fill="#5a4a58"/><path d="M284 172c30-10 70-14 130-22s150-16 226-34v6c-76 16-160 26-226 34s-90 10-116 16z" fill="#7f9a5a"/>';
  const ciel = (n, quoi) => {
    const nuit = quoi === "nuit", orage = quoi === "orage", vive = n < 11, [a, b] = NOEUD;
    return '<path d="M0 0h640v170H0z" fill="' + (orage ? "#2a3344" : nuit ? "#1d2348" : "#33457e") + '"/>' + (orage ? '<path d="M280 0h360v44c-40 16-70-8-110 6s-80-14-120 2-90-6-130 6z" fill="#1c2331"/><path d="M590 34l-14 24h10l-10 24 26-32h-12l10-16z" fill="#ffe08a"/>' : nuit ? ETOILES.slice(0, 16).map(([x, y, t]) => etoile(x, y * .7, t * .6)).join("") + '<circle cx="606" cy="52" r="11" fill="#fff1c9"/>' : '<path d="M190 0c90 74 260 40 450 96V0z" fill="#4a62a6" opacity=".55"/><circle cx="604" cy="54" r="15" fill="#ffdf9e"/>')
      + '<path d="M300 26c40-10 60 8 100-2M560 60c26-8 44 6 80-4M296 96c26-8 40 4 66-2" fill="none" stroke="#dfe8ff" stroke-width="2.4" opacity=".35" stroke-linecap="round"/>' + falaise + '<g stroke="#fff6dc" stroke-width="1.1" opacity=".85">' + (n ? '<path d="M' + Array.from({ length: n }, (_, k) => fil(k).join(" ") + "L" + a + " " + b).join("M") + '" fill="none"/>' : "") + "</g>"
      + TOITS.map(([x, y], k) => bicoque(x, y, k)).join("") + '<g transform="translate(100 -8)"><path d="M448 142V96h36v42z" fill="#e8dcc6"/><path d="M443 98l23-16 23 16z" fill="#4a5a8a"/><path d="M460 122h12v18h-12z" fill="#6a4630"/><circle cx="466" cy="108" r="5" fill="#fff"/><path d="M466 105v3l2 2" stroke="#2a2440" stroke-width="1.2" fill="none"/></g>'
      + (nuit ? '<g transform="translate(92 -9)"><path d="M488 140c2-8 8-10 12-14 6 4 10 8 12 13z" fill="#8a93a6"/><circle cx="494" cy="136" r="3.6" fill="#a9b1c2"/><circle cx="502" cy="131" r="3.6" fill="#b8bfce"/><circle cx="506" cy="137" r="3.4" fill="#9aa3b4"/></g>' : "") + (n ? organdi(a - 2, b - 17, .68, vive) + '<circle cx="' + a + '" cy="' + b + '" r="4.4" fill="#c9434f"/><circle cx="' + a + '" cy="' + b + '" r="1.6" fill="#ffd27a"/>' : organdi(536, 62, .46, true))
      + '<path d="M478 172v-10" stroke="#6a4630" stroke-width="3"/><path d="M453 149h50v14h-50z" fill="#e8d6b0"/><text x="478" y="159.2" font-size="8.4" text-anchor="middle" font-family="sans-serif" font-weight="700" fill="#3b2f20">TIENS-BON</text>' + ({ delest: () => delest(588, 170, .98), amarre: () => amarre(596, 170, .94) }[quoi] || (() => ""))();
  };
  const soierie = '<path d="M0 0h640v170H0z" fill="#33283f"/><path d="M0 150h640v20H0z" fill="#241b2e"/><path d="M300 0h340v10H300z" fill="#6a4630"/>' + [[330, "#f7a58f", "M0 0l22 26-22 44-22-44z"], [384, "#8ed1c9", "M0 0l26 18-10 34h-32l-10-34z"], [438, "#ffd27a", "M0 0l18 34-18 28-18-28z"], [584, "#b79be6", "M0 0l24 22-24 48-24-48z"], [626, "#f2b8c6", "M0 0l18 30-18 30-18-30z"]].map(([x, c, d], k) => '<path d="M' + x + ' 10v14" stroke="#cbb9d9" stroke-width="1.2"/><g transform="translate(' + x + ' 24)"><path d="' + d + '" fill="' + c + '"/><path d="' + d + 'M0 0v62" fill="none" stroke="#fff" stroke-width="1.4" stroke-dasharray="4 3" opacity=".7"/></g>').join("") + halo(516, 60, 90) + '<path d="M516 10v20" stroke="#cbb9d9" stroke-width="1.6"/><path d="M500 42c2-16 30-16 32 0z" fill="#c98a4a"/><circle cx="516" cy="45" r="5" fill="#ffe9b8"/>'
    + faufile(520, 142, .98) + '<path d="M340 122h286v9H340z" fill="#a86a3e"/><path d="M352 131h8v39h-8zM606 131h8v39h-8z" fill="#7a4a34"/><path d="M364 122c18-14 40-4 56-12 10 4 22 2 30 12z" fill="#f2b8c6"/>' + bobine(576, 122, "#c9434f") + bobine(598, 122, "#fff6dc");

  /* Le Dernier Pont : le guichet où l'on déclare, le pont dehors, l'étude du notaire, et le Vague, où rien n'a de bord. Tout ce qui est
     mauve est la même personne, dessinée debout sur (0, 0) : il n'y a donc jamais deux choses mauves dans une image. */
  const MAUVE = {
    chaise: '<path d="M-15-46h5V0h-5zM10-20h5V0h-5z" fill="#8d6fc4"/><path d="M-15-46h5v8h-5zM-16-24h32v6h-32zM-12-42h2v18h-2z" fill="#b79be6"/><path d="M-10-41h16v4h-16zM-10-32h16v4h-16z" fill="#d8c6f7"/>',
    lampe: '<circle cy="-26" r="34" fill="#d8c6f7" opacity=".2"/><path d="M-11 0h22l-4-7h-14z" fill="#8d6fc4"/><path d="M-9-7h18v-6H-9zM-7-41h14l3 5h-20z" fill="#b79be6"/><path d="M-9-13c-5-8-4-18 1-23H8c5 5 6 15 1 23z" fill="#efe6ff"/><path d="M0-32c5 6 5 14 0 17-5-3-5-11 0-17z" fill="#b79be6"/><path d="M-6-41c0-9 12-9 12 0" fill="none" stroke="#8d6fc4" stroke-width="2.4"/>',
    balance: '<path d="M-12 0h24v-5h-24zM-2-5h4v-38h-4z" fill="#8d6fc4"/><path d="M-26-38l26-5 26 5v3l-26-5-26 5z" fill="#b79be6"/><path d="M-26-36l-8 18h16zM26-36l-8 18h16z" fill="none" stroke="#8d6fc4" stroke-width="1.6"/><path d="M-36-18h20c0 9-20 9-20 0zM16-18h20c0 9-20 9-20 0z" fill="#d8c6f7"/>',
    boite: '<path d="M-3 0h6v-20h-6z" fill="#8d6fc4"/><path d="M-17-20v-16c0-12 34-12 34 0v16z" fill="#b79be6"/><path d="M-17-20v-16c0-12 14-12 14 0v16z" fill="#8d6fc4"/><path d="M2-31h11v3H2z" fill="#4b3a73"/><path d="M17-32h4v-12h7v6h-7v6z" fill="#d8c6f7"/>',
    planche: '<path d="M-30 0l4-7h56l-4 7z" fill="#b79be6"/><path d="M-26-7h56v3h-57z" fill="#d8c6f7"/><path d="M-18-3h12M2-4h16" stroke="#8d6fc4" stroke-width="1.4"/>',
    nid: '<path d="M-10-13c0-13 5-22 11-22s11 9 11 22z" fill="#f4efe2"/><circle cx="-2" cy="-24" r="1.8" fill="#c98a4a"/><circle cx="5" cy="-19" r="2.2" fill="#c98a4a"/><path d="M-24-15c4 20 44 20 48 0-10 6-38 6-48 0z" fill="#8d6fc4"/><path d="M-26-14c10 7 42 7 52 0M-22-8c10 6 34 6 44 0M-20-15l8 9M18-15l-9 10M-4-11l7 9" fill="none" stroke="#d8c6f7" stroke-width="2.2" stroke-linecap="round"/>',
    poele: '<path d="M-4-44h8v-90h-8z" fill="#8d6fc4"/><path d="M-19-6v-34c0-6 38-6 38 0v34zM-15 0v-6h5v6zM10 0v-6h5v6z" fill="#b79be6"/><path d="M-22-42h44v5h-44z" fill="#8d6fc4"/><path d="M-10-28h20v16h-20z" fill="#3b2b5c"/><path d="M0-27c6 6 6 12 0 14-6-2-6-8 0-14z" fill="#ffd98a"/>',
    theiere: '<path d="M-15-9c0-14 30-14 30 0 0 12-30 12-30 0z" fill="#b79be6"/><path d="M14-12c8 0 8-10 15-11l2 4c-6 1-6 12-16 13zM-14-15c-12-4-13 13-1 11l1-4c-6 1-6-6 0-4z" fill="#8d6fc4"/><path d="M-8-19h16l-2-4H-6z" fill="#8d6fc4"/><circle cy="-25" r="2.6" fill="#d8c6f7"/><path d="M-6-32c-4-6 4-8 0-14M4-32c-4-6 4-8 0-14" fill="none" stroke="#efe6ff" stroke-width="2.4" opacity=".6" stroke-linecap="round"/>',
    tampon: '<path d="M-16 0h32v-7h-32z" fill="#8d6fc4"/><path d="M-13-7h26l-4-7H-9z" fill="#b79be6"/><path d="M-5-14c4-6 2-8-1-13-5-10 17-10 12 0-3 5-5 7-1 13z" fill="#d8c6f7"/>',
    miroir: '<path d="M-20 0l6-10h28l6 10h-6l-4-6h-20l-4 6z" fill="#8d6fc4"/><ellipse cy="-46" rx="21" ry="38" fill="#b79be6"/><ellipse cy="-46" rx="16" ry="32" fill="#cfdcf4"/><path d="M-8-62l12-12M-9-50l20-20" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>',
    matelas: '<path d="M-34 0v-13c0-4 4-6 8-6h52c4 0 8 2 8 6V0z" fill="#b79be6"/><path d="M-34-7h68M-20-19v19M-6-19v19M8-19v19M22-19v19" stroke="#8d6fc4" stroke-width="2"/><path d="M-32-20h20v5h-20z" fill="#efe6ff"/>',
    cle: '<path d="M-22-14a9 9 0 1 1 .1 0zM-22-20a3.6 3.6 0 1 0-.1 0z" fill="#b79be6" fill-rule="evenodd"/><path d="M-14-25h36v5h-36zM12-20h5v9h-5zM19-20h4v6h-4z" fill="#8d6fc4"/>',
    mouchoir: '<path d="M-20-2l8-20 18-4 14 14-6 14-18-4z" fill="#d8c6f7"/><path d="M-12-22l6 12-14 8M6-26l-12 16 8 8M20-12l-26 2" fill="none" stroke="#8d6fc4" stroke-width="1.6"/><path d="M12-8c5-1 6 4 2 5" fill="none" stroke="#8d6fc4" stroke-width="1.8"/>',
    patere: '<path d="M-13 0l11-8h4l11 8h-7l-6-4-6 4zM-2.4-6h4.8v-78h-4.8z" fill="#8d6fc4"/><path d="M-2-74c-14 0-16-6-14-14M2-74c14 0 16-6 14-14M-2-62c-10 0-12-4-12-9M2-62c10 0 12-4 12-9" fill="none" stroke="#b79be6" stroke-width="4" stroke-linecap="round"/><circle cy="-86" r="4" fill="#d8c6f7"/>',
    moule: '<path d="M-26 0v-20h52V0z" fill="#8d6fc4"/><path d="M-26-20l6-9h52l-6 9z" fill="#b79be6"/><path d="M-8-22a4.6 3 0 1 1 .1 0M-4-24h20l-1 3h-4l-1 2h-3v-2H-5z" fill="#4b3a73"/>',
    crayon: '<path d="M-24-3l3-9 34-30 8 9-34 30z" fill="#b79be6"/><path d="M-24-3l3-9 8 8z" fill="#efe6ff"/><path d="M-24-3l1.4-4 3.4 3z" fill="#3b2b5c"/><path d="M13-42l4-4c4-3 11 5 8 9l-4 4z" fill="#8d6fc4"/>',
    rouage: '<path d="M-4-48h8l2 7 7 3 6-4 6 6-4 6 3 7 7 2v8l-7 2-3 7 4 6-6 6-6-4-7 3-2 7h-8l-2-7-7-3-6 4-6-6 4-6-3-7-7-2v-8l7-2 3-7-4-6 6-6 6 4 7-3z" transform="translate(0 -4) scale(.8)" fill="#b79be6"/><circle cy="-18" r="8" fill="#8d6fc4"/><circle cy="-18" r="4" fill="#241c3a"/>',
    panneau: '<path d="M-3 0h6v-52h-6z" fill="#8d6fc4"/><path d="M-4-52h30l10 7-10 7H-4z" fill="#b79be6"/><path d="M4-34h-30l-10 7 10 7H4z" fill="#d8c6f7"/>',
    marteau: '<path d="M-20-4l26-26 6 6-26 26z" fill="#8d6fc4"/><path d="M-6-36l12-12 8 2 16 16-4 4-6-2-10 10z" fill="#b79be6"/><path d="M-6-36l12-12 4 1-13 14z" fill="#d8c6f7"/>',
    porte: '<path d="M-23 0v-62c0-22 46-22 46 0V0z" fill="#8d6fc4"/><path d="M-18 0v-60c0-17 36-17 36 0V0z" fill="#b79be6"/><path d="M-6-74V0M7-74V0" stroke="#8d6fc4" stroke-width="2"/><path d="M-18-48h12v3h-12zM-18-16h12v3h-12z" fill="#4b3a73"/>',
    bouteille: '<path d="M-7-26c-6 3-7 8-7 14V-3c0 2 1 3 3 3h22c2 0 3-1 3-3v-9c0-6-1-11-7-14v-10H-7z" transform="rotate(-24)" fill="#b79be6"/><path d="M-8-18h16v12H-8z" transform="rotate(-24)" fill="#fbf7ec"/><path d="M-5-41H5v6H-5z" transform="rotate(-24)" fill="#c98a4a"/>',
    valise: '<path d="M-21-22h42V0h-42z" fill="#b79be6"/><path d="M-21-22h42v5h-42zM-13-22V0h4v-22zM9-22V0h4v-22z" fill="#8d6fc4"/><path d="M-7-22c0-9 14-9 14 0" fill="none" stroke="#8d6fc4" stroke-width="3"/>',
    assis: '<path d="M-19-52h5V0h-5zM10-22h5V0h-5zM-20-26h36v5h-36z" fill="#a5713e"/><path d="M-14-46h4v20h-4z" fill="#c98a54"/><path d="M-12-26c-2-18 0-30 9-32-7-4-8-20 5-20s12 16 5 20c8 3 9 14 8 26 8 0 9 6 9 14v18h-8V-14c-10 3-22 2-28-12z" fill="#b79be6"/><circle cx="-1" cy="-69" r="1.6" fill="#3b2b5c"/><circle cx="6" cy="-69" r="1.6" fill="#3b2b5c"/><path d="M-1-64c2 2 5 2 7 0" fill="none" stroke="#3b2b5c" stroke-width="1.4" stroke-linecap="round"/>'
  };
  const lui = (quoi, x, y, t = 1) => quoi ? '<g transform="translate(' + x + " " + y + ") scale(" + t + ')">' + MAUVE[quoi] + "</g>" : "";
  const griffonne = (x, y, t) => '<g transform="translate(' + x + " " + y + ") scale(" + t + ')">' + miroite('<path d="M-18-22c-28-4-44-24-48-52 12 8 20 9 27 7-3-8-3-15-7-23 18 8 31 22 35 42z" fill="#b9793c"/><path d="M-20-30c-18-4-30-16-36-34M-18-40c-10-4-18-12-22-24" fill="none" stroke="#8f5a2c" stroke-width="2"/>')
    + '<path d="M-26 0c-3-30 6-45 26-45S29-30 26 0z" fill="#2f4470"/><path d="M-17-41c7 9 27 9 34 0l5 8c-11 11-33 11-44 0z" fill="#f4efe2"/><g fill="#ffd27a"><circle cy="-22" r="2.2"/><circle cy="-13" r="2.2"/><circle cy="-4" r="2.2"/></g>' + miroite('<path d="M-13-76l-9-13 15 6z" fill="#e2d6bf"/>')
    + '<path d="M-20-59c0-15 8-24 20-24s20 9 20 24c0 13-9 21-20 21s-20-8-20-21z" fill="#fbf7ec"/><path d="M-21-73c3-13 39-13 42 0v5h-42z" fill="#2f4470"/><path d="M-23-70h46v4h-46z" fill="#ffd27a"/><path d="M-7-54H7l-2 9-5 8-5-8z" fill="#f2a93b"/><path d="M-7-54H7l-1 4H-6z" fill="#ffcf7a"/><g fill="#e8f3ff" stroke="#3b3040" stroke-width="1.8"><circle cx="-8.4" cy="-58" r="6.6"/><circle cx="8.4" cy="-58" r="6.6"/></g><path d="M-1.8-58h3.6" stroke="#3b3040" stroke-width="1.8"/><g fill="#2a2030"><circle cx="-7.6" cy="-57.4" r="2.3"/><circle cx="7.6" cy="-57.4" r="2.3"/></g></g>';
  const brume = (x, y, l, o) => [1, .84, .66, .46].map(t => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + l * t + '" ry="' + l * t * .26 + '" fill="#d9d6ea" opacity="' + o * .42 + '"/>').join("");
  /* Dans la brume, des choses qui ont presque un bord : une maison, un arbre, un dragon. */
  const presque = (x, y, t, k) => '<path transform="translate(' + x + " " + y + ") scale(" + t + ')" d="' + ["M-22 0v-26l22-18 22 18V0M-6 0v-14H6V0", "M-3 0v-20c-22 4-22-30 3-30s25 34 3 30V0", "M-34 0c-6-20 8-30 22-28 0-14 10-20 20-16l-6 8c10 2 14 12 10 20 10 2 16 8 18 16M-16-28l-6-22 18 12"][k] + '" fill="none" stroke="#e6e3f4" stroke-width="3" stroke-dasharray="9 7 2 8" stroke-linecap="round" opacity=".5"/>';
  const guichet = (quoi, ou = [600, 134, 1]) => '<path d="M0 0h640v170H0z" fill="#1f3140"/><path d="' + Array.from({ length: 16 }, (_, k) => "M" + (12 + 42 * k) + " 0v134").join("") + '" stroke="#192733" stroke-width="2.5"/><path d="M536 12h92v88h-92z" fill="#3c2c26"/><path d="M542 18h80v76h-80z" fill="#565673"/><svg x="542" y="18" width="80" height="76">' + brume(20, 62, 50, .5) + brume(60, 44, 44, .35) + brume(30, 24, 40, .22) + presque(26, 56, .62, 0) + presque(60, 66, .5, 2) + '</svg><path d="M582 18v76M542 56h80" stroke="#3c2c26" stroke-width="4"/>'
    + '<path d="M318 10h84v82h-84z" fill="#3c2c26"/>' + [0, 1, 2].flatMap(r => [0, 1, 2, 3].map(k => '<path d="M' + (322 + 20 * k) + " " + (14 + 26 * r) + 'h16v22h-16z" fill="#231a18"/>' + ((r * 4 + k) % 5 === 3 ? "" : '<path d="M' + (324 + 20 * k) + " " + (22 + 26 * r + k % 2 * 3) + "h12v" + (14 - k % 2 * 3) + 'h-12z" fill="' + ["#f4efe2", "#d8c9a8", "#c9d6e6"][(r + k) % 3] + '"/>'))).join("") + lampe(440, 24) + griffonne(476, 134, 1.06)
    + '<path d="M0 134h640v36H0z" fill="#5a3b2a"/><path d="M0 130h640v7H0z" fill="#8a5c3e"/><path d="M336 130l3-14h40l-3 14z" fill="#f4efe2"/><path d="M340 114h40l-2 4h-39z" fill="#d8c9a8"/><path d="M394 130c0-6 34-6 36-12l4 3c-2 6-4 9-8 9z" fill="#c9434f"/><path d="M392 130h42v3h-42z" fill="#7d8aa0"/>' + lui(quoi, ...ou);
  const planches = (de, a, y) => Array.from({ length: Math.round((a - de) / 15) }, (_, k) => '<path d="M' + (de + 15 * k) + " " + y + 'h13v7h-13z" fill="' + ["#a5713e", "#8f5f34", "#b9824a"][k * 2 % 3] + '"/>').join("");
  /* Les planches s'arrêtent où le Vague commence : « fin », sur 640, avance vers la gauche au fil du livre. */
  const pont = (fin, quoi, ou = [470, 118, 1]) => ETOILES.slice(0, 26).map(([x, y, t]) => y < 78 && x < fin - 40 ? etoile(x, y, t * .7) : "").join("") + '<path d="M250 170c10-34 40-52 78-52v52z" fill="#0b1020"/>' + [372, 458, 544].map(x => '<path d="M' + (x - 9) + " 126h18l4 44h-26z\" fill=\"" + (x < fin ? "#4a5270" : "#4a527033") + '"/>').join("") + [[381, 449], [467, 535], [553, 640]].map(([a, b]) => '<path d="M' + a + " 128c20 24 " + (b - a - 20) + " 24 " + (b - a) + ' 0" fill="none" stroke="#39415c" stroke-width="5"' + (b < fin + 40 ? "" : ' opacity=".25"') + "/>").join("") + planches(306, fin, 118) + '<path d="M306 104h' + (fin - 318) + 'M306 111h' + (fin - 318) + '" stroke="#6b452c" stroke-width="2.4"/><path d="M330 118v-18M390 118v-18M450 118v-18" stroke="#6b452c" stroke-width="3.4"/>'
    + '<path d="M296 60h54v58h-54z" fill="#2c4254"/><path d="M288 62l35-28 35 28z" fill="#7a3a42"/><path d="M308 74h24v22h-24z" fill="#ffd98a"/><path d="M320 74v22M308 85h24" stroke="#3c2c26" stroke-width="2.4"/>' + halo(320, 85, 34) + '<path d="M364 118v-34h5v34z" fill="#8a3a3a"/><path d="M366 88h52v5h-52z" fill="#f4efe2"/><path d="M372 88h9v5h-9zM390 88h9v5h-9zM408 88h9v5h-9z" fill="#c9434f"/>' + lui(quoi, ...ou)
    + Array.from({ length: Math.ceil((640 - fin) / 110) }, (_, k) => fin + 110 * k).map(x => brume(x + 46, 96, 96, .42) + brume(x + 76, 58, 100, .3) + brume(x + 66, 134, 120, .5) + brume(x + 90, 26, 90, .2)).join("") + (fin < 540 ? presque(fin + 88, 116, .9, 0) + presque(fin + 40, 66, .6, 1) : "");
  const vague = (quoi, ou = [470, 140, 1.2]) => '<path d="M0 0h640v170H0z" fill="#2a2a42"/>' + [[380, 40, 150, .16], [560, 70, 170, .2], [420, 110, 190, .2], [600, 140, 170, .26], [330, 152, 160, .22]].map(b => brume(...b)).join("") + presque(352, 128, 1.1, 0) + presque(588, 128, 1.4, 2) + presque(416, 104, .8, 1) + presque(520, 100, .7, 0) + lui(quoi, ...ou) + brume(470, 158, 170, .3);
  /* Maître Flou, sa plume, et son étude, où rien n'est accroché dans le bon sens. */
  const flou = (x, y, t, lunettes) => '<g transform="translate(' + x + " " + y + ") scale(" + t + ')"><path d="M-30 0c0-34 8-54 30-54S30-34 30 0z" fill="#4d3a5c"/><path d="M-8-52h16l4 30-12 12-12-12z" fill="#f4efe2"/><path d="M-8-44h16M-9-36h18M-10-28h20" stroke="#d8cdb8" stroke-width="2"/><path d="M-17-66c0-14 7-21 17-21s17 7 17 21c0 11-7 18-17 18s-17-7-17-18z" fill="#eccdb4"/>' + miroite('<path d="M-13-82c-9 0-13 6-11 12-6 2-6 10-1 12-4 4-1 11 5 10 5 0 7-4 6-8 3-6 0-12-1-14 2-4 3-8 2-12z" fill="#f1eef6"/>')
    + '<path d="M-19-80c2-9 36-9 38 0l3-1v-13c0-7-44-7-44 0v13z" fill="#33263f"/><path d="M-24-79h48v4h-48z" fill="#c9a062"/>' + (lunettes ? '<g fill="#fff" stroke="#3b3040" stroke-width="1.8"><circle cx="-8" cy="-66" r="6.4"/><circle cx="8" cy="-66" r="6.4"/></g><path d="M-1.6-66h3.2" stroke="#3b3040" stroke-width="1.8"/><circle cx="-7" cy="-66" r="3" fill="#2a2030"/><circle cx="7" cy="-66" r="3" fill="#2a2030"/>' : '<path d="M-10-67h7M4-67h7" stroke="#3b2a3a" stroke-width="2.2" stroke-linecap="round"/>') + '<path d="M-11-72l8 2M12-72l-8 2" stroke="#b9a48f" stroke-width="1.8" stroke-linecap="round"/><path d="M-1-66c-4 6-6 10-2 11 3 1 6 0 5-3z" fill="#dba78a"/><path d="M-6-53c4 3 9 3 13 0" fill="none" stroke="#7a4a42" stroke-width="1.8" stroke-linecap="round"/><path d="M22-30l22-8" stroke="#4d3a5c" stroke-width="9" stroke-linecap="round"/><circle cx="46" cy="-39" r="4.6" fill="#eccdb4"/><path d="M40-14l10-40c2-24 14-40 26-46-2 20-8 38-22 48l-11 39z" fill="#fbf7ec"/><path d="M41-14l12-42 20-40" fill="none" stroke="#c9bfa8" stroke-width="1.6"/><path d="M39-10l1-6 3 1z" fill="#1b1430"/></g>';
  const etude = '<path d="M0 0h640v170H0z" fill="#3a2230"/><path d="' + Array.from({ length: 22 }, (_, k) => "M" + (8 + 30 * k) + " 0v170").join("") + '" stroke="#42283a" stroke-width="9"/><path d="M318 14h74v96h-74z" fill="#241620"/>' + [0, 1, 2, 3].map(r => '<path d="M318 ' + (34 + 24 * r) + 'h74v4h-74z" fill="#6b452c"/>' + [0, 1, 2, 3, 4].map(k => (r * 3 + k) % 4 === 1 ? '<path d="M' + (322 + 14 * k) + " " + (30 + 24 * r) + 'h26v-7h-26z" fill="#d8c9a8"/>' : '<circle cx="' + (328 + 14 * k) + '" cy="' + (28 + 24 * r) + '" r="5.6" fill="#f4efe2"/><circle cx="' + (328 + 14 * k) + '" cy="' + (28 + 24 * r) + '" r="2.4" fill="#c9b48c"/>').join("")).join("") + '<g transform="rotate(178 444 44)"><path d="M416 20h56v50h-56z" fill="#c9a062"/><path d="M421 25h46v40h-46z" fill="#8fb4c9"/><path d="M421 57l12-14 9 9 11-16 14 21v8h-46z" fill="#4f7a5a"/><circle cx="430" cy="34" r="4" fill="#ffe9b8"/></g>'
    + '<path d="M560 60h66v74h-66z" fill="#4a5160"/><path d="M566 66h54v62h-54z" fill="#5d6575"/><circle cx="593" cy="96" r="12" fill="#2f3542"/><path d="M593 84v24M581 96h24" stroke="#c9d2e0" stroke-width="3"/><path d="M572 70h22v9h-22z" fill="#f4efe2"/><path d="M575 74h16" stroke="#3b3040" stroke-width="1.6"/>' + halo(540, 104, 44) + flou(500, 140, 1.08) + '<path d="M0 138h640v32H0z" fill="#4a2e22"/><path d="M0 134h640v7H0z" fill="#7a5038"/><path d="M536 134v-24h8v24z" fill="#f4efe2"/><path d="M540 109c5-6 4-10 0-15-4 5-5 9 0 15z" fill="#ffd98a"/><path d="M404 134l5-9h40l-5 9z" fill="#f4efe2"/>';
  const DECORS = {
    cave, enfilade: enfilade(), "enfilade-groom": () => enfilade(fleche(566, 160, 1.5)), "enfilade-concierge": () => enfilade(segmonde(462, 168, 1.05)), tas: tas(false, false), "tas-oeil": () => tas(true, false), "tas-bille": () => tas(true, true),
    soierie, ...Object.fromEntries(["", "-nuit", "-orage", "-delest", "-amarre"].flatMap(q => Array.from({ length: 22 }, (_, n) => ["fils-" + n + q, () => ciel(n, q.slice(1))]))),
    ...Object.fromEntries(Object.keys(MAUVE).map(q => ["guichet-" + q, () => guichet(q)])),                  // un dessin qui a beaucoup de sœurs n'est fait qu'au moment de le montrer
    guichet: guichet(), pont: pont(610), "pont-planche": () => pont(580, "planche", [491, 126, .5]), "pont-panneau": () => pont(470, "panneau", [404, 118, .9]), "pont-porte": () => pont(430, "porte", [420, 118, 1]), "pont-ronge": () => pont(430), "vague-perdu": () => vague(), "vague-bouteille": () => vague("bouteille"),
    "guichet-lunettes": () => guichet() + flou(584, 131, .98, true), etude, vague: vague(),
    auberge: auberge(15), auberge1: auberge(8), auberge2: auberge(3), auberge3: auberge(1), cuisine, couverts: salleSombre(14), couverts1: salleSombre(7), couverts2: salleSombre(2), couverts3: salleSombre(0), cellier, col, passeplat,
    clairevoie: clairevoie(1), clairevoie1: clairevoie(5), clairevoie2: clairevoie(9), clairevoie3: clairevoie(13), clairevoie4: clairevoie(18),
    metier: metier(false), teinture: metier(true), chambre, ronde, grandvent,
    lovee: lovee(false), mue: ETOILES.slice(0, 22).map(([x, y, t]) => y < 70 ? etoile(x, y * .6, t * .7) : "").join("") + lovee(true),
    loge: '<path d="M296 0h344v170H296z" fill="#8a93b3"/>' + pierres(300, 344) + '<path d="M296 150h344v20H296z" fill="#6b7596"/><path d="M548 170v-78c0-26 18-44 42-44s42 18 42 44v78z" fill="#5a3f34"/><path d="M556 170v-76c0-22 15-37 34-37s34 15 34 37v76z" fill="#7a5644"/><path d="M590 57v113M573 63v107M607 63v107" stroke="#5a3f34" stroke-width="2.5"/><circle cx="582" cy="118" r="3.6" fill="#ffd27a"/><circle cx="590" cy="88" r="10.5" fill="#eef1fa"/><ellipse cx="590" cy="88" rx="4" ry="5.4" fill="none" stroke="#5a3f34" stroke-width="2.2"/>'
      + halo(462, 34, 60) + '<path d="M462 0v22M455 22h14l4 15h-22z" stroke="#3b3038" stroke-width="2" fill="#ffcf6b"/><circle cx="462" cy="98" r="33" fill="#221a2c"/><path d="M452 106c10-1 18 2 29 13" fill="none" stroke="#e6e2d8" stroke-width="21"/><circle cx="462" cy="98" r="37" fill="none" stroke="#6b7596" stroke-width="8"/><path d="M430 90c2-18 16-26 32-26s30 8 32 26c-6-8-9-10-12-9-4 1-5 7-10 7s-5-7-10-7-5 7-10 7-6-8-10-7-7 3-12 9z" fill="#b8434f"/><path d="M432 82c6-12 18-18 30-18s24 6 30 18" fill="none" stroke="#7a2a38" stroke-width="3"/>' + viperine(446, 106, 1.05)
      + '<path d="M326 40c14-6 26 4 30 18-10-6-22-2-26 8-6-8-8-18-4-26zM520 8c10-4 20 2 22 12-8-3-16 0-18 7-5-6-7-13-4-19zM352 118c12-4 22 4 24 15-8-5-18-2-21 6-6-6-7-15-3-21z" fill="#f7f8fd"/>',
    tuyaux: '<path d="M300 0h340v170H300z" fill="#1c2436"/>' + [0, 1, 2, 3, 4, 5, 6].map(l => Array.from({ length: 9 }, (_, k) => '<path d="M' + (300 + k * 44 - (l % 2) * 22) + " " + (l * 27 - 14) + "a22 26 0 0 0 44 0a22 30 0 0 0-44 0z\" fill=\"" + ["#717c98", "#65718f", "#7d87a2"][(k + l) % 3] + '" stroke="#3a4560" stroke-width="2.5"/>').reverse().join("")).reverse().join("")
      + [[34, 15], [112, 19]].map(([y, e]) => '<path d="M290 ' + y + 'h350" stroke="#5a3a26" stroke-width="' + e + '"/><path d="M290 ' + (y - e * .18) + 'h350" stroke="#a86a3e" stroke-width="' + e * .5 + '"/><path d="M290 ' + (y - e * .28) + 'h350" stroke="#e0a066" stroke-width="' + e * .14 + '"/>').join("") + '<path d="M420 170V34M556 112V0" stroke="#5a3a26" stroke-width="16"/><path d="M418 170V34M554 112V0" stroke="#a86a3e" stroke-width="8"/>'
      + [[420, 34], [420, 112], [556, 112], [556, 34], [350, 112], [610, 34]].map(([x, y]) => '<path d="M' + (x - 13) + " " + (y - 13) + 'h26v26h-26z" fill="#6b452c"/><path d="M' + (x - 13) + " " + (y - 13) + 'h26v6h-26z" fill="#c98a54"/>').join("") + '<path d="M486 112v26h26" fill="none" stroke="#a86a3e" stroke-width="13"/><path d="M508 126h14v24h-14z" fill="#c98a54"/><path d="M522 128l18-9v38l-18-9z" fill="#e0a066"/>' + lampe(344, 66) + lampe(604, 84),
    clou: ETOILES.slice(4).map(([x, y, t]) => x < 440 || x > 520 ? etoile(x, y * .9 + 20, t * .8) : "").join("") + '<path d="M250 170c40-34 130-46 230-46s170 12 200 46z" fill="#c3cbe2"/><path d="' + [[372, 137, 220, 8], [330, 149, 300, 11], [306, 162, 340, 12]].map(([x, y, l, n]) => ecailles(x, y, l, n, -5)).join("") + '" fill="none" stroke="#8995ba" stroke-width="1.8"/><path d="M456 126c8 5 40 5 48 0l-5-6h-38z" fill="#4a3d48"/>' + clou(480, 127, 1.6)
      + '<path d="M480 125l-58 15M480 125l62 17M479 122l12 27M481 122l-32 28" stroke="#6a5a66" stroke-width="2.2"/>' + maison(338, 142, 2.6, "#dfe5f3", "#7a4a52", "#ffcf6b") + maison(368, 136, 1.9, "#eef1fa", "#5b6f8f", "#6d7898") + maison(586, 140, 2.4, "#eef1fa", "#8a6a4a", "#ffcf6b"),
    horizon: '<circle cx="334" cy="106" r="26" fill="#fff4cf"/><circle cx="334" cy="106" r="58" fill="#fff4cf" opacity=".28"/><path d="M0 110h640v60H0z" fill="#405a8c"/><path d="M0 110h640v5H0z" fill="#ffe2b0" opacity=".7"/><path d="M296 118h76M308 126h52M318 134h32" stroke="#fff0c4" stroke-width="3" opacity=".8"/>'
      + '<path d="M500 170c-20-6-34-14-34-24 0-16 40-22 90-22s96 6 96 24v22z" fill="#c9b9b4"/><g transform="translate(276 58) scale(.62)">' + ANNEAUX.slice(1).map((a, i) => anneau(a, i, false)).join("") + '</g>' + [["#c9c4ba", 27, 153], ["#f6f3ea", 21, 150]].map(([c, l, y]) => '<path d="M650 ' + y + 'c-60 22-150 24-196 6-34-14-20-34 6-30 30 5 24 22-6 14-34-10-52-28-46-56" fill="none" stroke="' + c + '" stroke-width="' + l + '" stroke-linecap="round"/>').join("") + viperine(400, 74, 1.2),
    observatoire: observatoire(30), observatoire20: observatoire(20), observatoire10: observatoire(10), observatoire4: observatoire(4), observatoire0: observatoire(0),
    puits: [[170, "#15132a"], [138, "#1e1b38"], [106, "#292548"], [74, "#373260"]].map(([r, c]) => '<ellipse cx="478" cy="72" rx="' + r + '" ry="' + r * .72 + '" fill="' + c + '"/>').join("") + '<ellipse cx="478" cy="60" rx="46" ry="31" fill="#3a63a8"/>' + [[458, 52, 1.4], [486, 46, 1], [500, 66, 1.2], [470, 74, .9]].map(e => etoile(...e)).join("")
      + '<g stroke="#120f24" stroke-width="3" fill="none"><path d="M326 20c30 40 30 90-6 130M630 20c-30 40-30 90 6 130M392 4c-14 8-26 20-32 34M566 4c14 8 26 20 32 34"/></g>' + lampe(366, 88) + lampe(590, 96) + lampe(424, 128) + lampe(536, 132),
    lac: ETOILES.slice(24).map(([x, y, t]) => etoile(x, y * .4, t)).join("") + lac(0), lampes: lac(10), piste: lac(21),
    descente: lac(21) + [[480, 66, 2.6], [446, 57, 2], [514, 57, 2], [414, 50, 1.6], [546, 50, 1.6], [384, 44, 1.3], [576, 44, 1.3], [356, 39, 1], [604, 39, 1]].map(([x, y, t]) => halo(x, y, t * 11) + '<path transform="translate(' + x + " " + y + ") scale(" + t + ')" d="M0-3l1.6 2.2 8-3.8-4.4 5.6 1 2.6-3.4-1.4L0 6l-2.8-4.8-3.4 1.4 1-2.6-4.4-5.6 8 3.8z" fill="#fff6dc"/>').join(""),
    opera: aurore + '<path d="M250 170l52-84 34 22 30-62 40 34 34-52 44 40 42-46 38 52 30-24 46 60v60z" fill="#3a5f86"/><path d="M302 86l34 22-20 62h-66zM406 80l34-52 12 62-30 80zM526 22l38 52-8 96-40-90z" fill="#5f8fb4" opacity=".75"/><path d="M398 82h148l-74-34z" fill="#cfe6f2"/><path d="M404 88h136v8H404z" fill="#a9cfe2"/><path d="M410 98h14v52h-14zM440 98h14v52h-14zM490 98h14v52h-14zM520 98h14v52h-14z" fill="#e6f3f9"/><path d="M460 150v-30a12 12 0 0 1 24 0v30z" fill="#ffd27a"/>' + halo(472, 134, 44) + '<path d="M392 150h160v7H392zM380 157h184v7H380z" fill="#cfe6f2"/><path d="M0 158c90-10 200 2 320-2l60 8h184l76-6v12H0z" fill="#0d1730"/>',
    scene: '<path d="M330 0h310v150H330z" fill="#4a1a30"/>' + [336, 372, 408, 444, 480, 516, 552, 588, 624].map(x => '<path d="M' + x + ' 0c8 50 8 100 0 150h14c8-50 8-100 0-150z" fill="#7a2c48"/>').join("") + halo(486, 104, 84)
      + '<g fill="#d09a56"><circle cx="394" cy="98" r="8"/><path d="M384 108h20l5 40h-30z"/><path d="M402 112l18-10" stroke="#8a5a30" stroke-width="4"/><path d="M398 96l28 20" stroke="#f0d9a8" stroke-width="1.6"/><circle cx="486" cy="74" r="11"/><path d="M472 88h28l8 60h-44z"/><circle cx="578" cy="96" r="8"/><path d="M568 106h20l4 20h-28z"/></g><path d="M490 148c-13 0-17-12-9-20-5-9 0-18 9-18s14 9 9 18c8 8 4 20-9 20z" fill="#8a4a28"/><path d="M490 80v68M470 122l44-12" stroke="#f0d9a8" stroke-width="1.8"/><path d="M556 126h46v22h-46z" fill="#b8543e"/><path d="M556 126h46v4h-46zM556 144h46v4h-46z" fill="#f0d9a8"/><path d="M562 92l16 26M604 88l-20 30" stroke="#f0d9a8" stroke-width="2.4"/>'
      + '<path d="M0 156c120-8 230-2 330-6h310v20H0z" fill="#160c1c"/>' + [352, 392, 432, 472, 512, 552, 592, 628].map(x => '<path d="M' + (x - 8) + ' 156a8 8 0 0 1 16 0z" fill="#ffe08a"/><circle cx="' + x + '" cy="152" r="17" fill="#ffc861" opacity=".16"/>').join(""),
    coulisses: lampe(356, 70) + '<g stroke="#8a7a5c" stroke-width="2.4">' + [404, 420, 470, 524, 540, 608].map((x, i) => '<path d="M' + x + " 0v" + [120, 88, 54, 104, 70, 92][i] + '"/>').join("") + '</g><path d="M396 120c0 14 4 20 8 20s8-6 8-20zM600 92c0 14 4 20 8 20s8-6 8-20z" fill="#6b5a3c"/><path d="M380 22h260v6H380z" fill="#4a4258"/>' + engrenage(470, 84, 26, "#b07a40") + engrenage(520, 116, 17, "#8a5c30") + engrenage(566, 78, 34, "#c99050") + '<path d="M0 158c120-6 300-10 640-6v18H0z" fill="#120f1c"/>',
    boites: [[338, "#74c8ff"], [398, "#ffcf7a"], [458, "#8ce0b0"], [518, "#f0a0c0"], [578, "#b9a0ff"]].map(([x, c], i) => [0, 1, 2].map(r => boite(x, 16 + 46 * r, ["#74c8ff", "#ffcf7a", "#8ce0b0", "#f0a0c0", "#b9a0ff"][(i + 2 * r) % 5])).join("")).join("") + [0, 1, 2].map(r => '<path d="M324 ' + (36 + 46 * r) + 'h316v6H324z" fill="#3a2c3c"/>').join("") + '<path d="M0 158c110-6 220-2 330-6h310v18H0z" fill="#120c18"/>',
    salle: salle(24), salle3: salle(17), salle2: salle(11), salle1: salle(5), salle0: salle(0),
    concert: aurore + salle(24) + '<path d="M320 150c40-60 120-20 170-70s90-40 150-78v30c-50 20-90 20-140 66s-120 30-150 62z" fill="#8ff0c8" opacity=".3"/><g fill="#fff6dc">' + [[352, 124, 1], [398, 96, 1.2], [452, 92, .9], [500, 58, 1.3], [556, 44, 1], [606, 20, 1.2]].map(([x, y, t]) => '<path transform="translate(' + x + " " + y + ") scale(" + t + ')" d="M0 0a4.6 3.6 -20 1 0 1 3V-17l9 4v-5l-11-5V0z"/>').join("") + "</g>",
    envol: '<circle cx="470" cy="112" r="38" fill="#fff1c9"/><circle cx="470" cy="112" r="74" fill="#fff1c9" opacity=".25"/>' + doigts(0, -.5, "#76698c") + '<path d="M300 160c40-14 90-20 172-20s130 6 168 18v12H300z" fill="#4a3a5c"/><g fill="#33264a">' + [[436, 52, 1.1], [512, 30, 1.5], [572, 62, 1.1], [388, 74, .75], [606, 26, .9], [350, 34, .9], [470, 84, .6], [548, 96, .55], [300, 66, .6], [262, 30, .5]].map(([x, y, t]) => '<path transform="translate(' + x + " " + y + ") scale(" + t + ')" d="M-17-5c7-6 13-3 16 4l1-6 1 6c3-7 9-10 16-4-6-1-10 2-12 7l-4 1c2 4 1 9-1 14-2-5-3-10-1-14l-4-1c-2-5-6-8-12-7z"/>').join("") + '</g><path d="M0 112c70-16 150-4 230 20s200 24 410 28v10H0z" fill="#241a35"/>',
    atelier: moule(386, .64) + moule(520, .82) + moule(596, .34) + lampe(450, 66) + '<path d="M0 160c140-6 300-8 640-6v16H0z" fill="#10111f"/><path d="M300 152h26l4-22h-34zM312 130l-3-20 6-3 4 23zM322 130l9-17 5 3-8 15z" fill="#10111f"/>',
    bras: [[330, 1], [398, .8], [456, .62], [504, .47], [544, .35]].map(([x, t], i) => '<path d="M' + x + " 0h" + (640 - x) + "v170h-" + (640 - x) + "c" + 34 * t + "-30 " + 34 * t + "-140 0-170z\" fill=\"" + ["#3c3350", "#352c48", "#2d253f", "#251e35", "#1c162a"][i] + '"/><path d="M' + (x + 10 * t) + " " + (30 + 14 * i) + "c" + 22 * t + " " + 24 * t + " -6 " + 50 * t + " " + 12 * t + " " + 82 * t + '" fill="none" stroke="#ff8a3d" stroke-width="' + 3 * t + '" opacity=".75"/>').join("") + halo(596, 92, 60) + '<path d="M0 158c120-10 240-4 340-6l240-22 60 2v38H0z" fill="#0f0b18"/>',
    coeur: halo(494, 78, 118) + halo(494, 78, 70) + '<path d="M494 28l34 26-8 50-26 24-26-24-8-50z" fill="#ff9a4a"/><path d="M494 28l34 26-34 12zM494 66l26 38-26 24z" fill="#ffc861"/><path d="M494 28l-34 26 34 12z" fill="#ffb045"/><path d="M494 66v62l-26-24z" fill="#e0722c"/>' + [[352, 1], [380, .8], [604, 1], [576, .8]].map(([x, o]) => [0, 1, 2, 3, 4].map(k => '<path d="M' + (x - 12) + " " + (30 + 24 * k) + 'h24v17h-24z" fill="#4a3f5e" opacity="' + o + '"/><path d="M' + (x - 8) + " " + (35 + 24 * k) + 'h16M' + (x - 8) + " " + (40 + 24 * k) + 'h10" stroke="#ffb24d" stroke-width="1.6" opacity="' + o * .7 + '"/>').join("")).join("") + '<path d="M0 158c90-8 200-4 320-8s230-4 320 4v16H0z" fill="#140d18"/>',
    riviere: '<path d="M0 0h640v34l-30 14-26-16-34 26-30-20-40 18-36-22-30 24-44-16-40 20-34-26-46 18-60-20-90 16-100-18z" fill="#0b1020"/><path d="M640 78c-70 6-92 26-150 30s-88 26-170 28-190 6-320 4v30h640z" fill="#1d5a78"/><path d="M640 90c-66 6-96 26-150 30s-96 22-176 24-190 6-314 4v22h640z" fill="#2f8ba3"/><path d="M640 108c-60 4-100 22-150 24s-110 18-176 20-180 4-314 4v14h640z" fill="#6fc4cf" opacity=".5"/>' + [[372, 96, 15], [430, 66, 19], [496, 84, 13], [548, 52, 21], [604, 58, 12], [330, 122, 9], [470, 104, 8], [578, 84, 8]].map(([x, y, r]) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#cdeff2" opacity=".2"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#e8fbfc" stroke-width="1.4" opacity=".7"/><path d="M' + (x - r * .6) + " " + y + "c" + r * .3 + "-" + r * .5 + " " + r * .45 + "-" + r * .3 + " " + r * .6 + " 0c" + r * .15 + "-" + r * .3 + " " + r * .3 + "-" + r * .5 + " " + r * .6 + ' 0" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".85"/>').join("") + '<path d="M0 158c110-6 220 4 330 0s210 2 310-2v14H0z" fill="#0b1020"/>',
    vallee: vallee(0), vallee1: vallee(1), vallee2: vallee(2), vallee3: vallee(3), vallee4: vallee(4), vallee5: vallee(5),
    tour: '<path d="M0 118l60-34 48 22 70-52 62 44 54-26 72 40 60-30 74 36 66-40 74 34v58H0z" fill="#251f4d"/><path d="M426 170V70l-7-4V52h9v7h9v-7h10v7h9v-7h9v14l-7 4v100zM470 170v-62h40v-9h8v-7h8v7h8v71z" fill="#120f2c"/><path d="M438 84h6v11h-6zM438 112h6v11h-6zM486 122h6v10h-6zM506 122h6v10h-6z" fill="#ffcf6b"/><path d="M0 148c90-18 180 6 300-6s230-12 340 6v22H0z" fill="#0d0b22"/><path d="M596 58c-9-1-15 3-20 9-3-7-9-12-18-13 5 4 7 9 7 14-8-3-15-2-22 3 9-1 15 2 20 7 3 6 9 9 16 8 6 0 11 4 13 9 1-7-3-13-9-16 3-8 6-15 13-21z" fill="#0d0b22"/>',
    grotte: '<path d="M0 0h640v26l-22 26-18-20-26 38-20-30-30 22-22-30-34 40-26-34-30 20-28-30-40 34-26-30-34 24-30-30-40 30-34-26-40 22-30-24z" fill="#0c0816"/><path d="M430 170V96c0-10 8-16 18-16h4V62c0-9 7-15 16-15h24c9 0 16 6 16 15v18h4c10 0 18 6 18 16v74h-22v-34h-16v34z" fill="#4a3d56"/><path d="M462 64h12v7h-12zM486 64h12v7h-12z" fill="#ffb545"/><path d="M448 104l20 12-6 20M512 100l-14 18 8 16" stroke="#ff8a3d" stroke-width="2.4" fill="none"/><path d="M0 150h250l14 8h130l16-8h230v20H0z" fill="#0c0816"/>',
    mer: '<path d="M330 128l26-34 20 14 30-44 34 40 22-18 40 42z" fill="#163a52"/><path d="M0 124h640v46H0z" fill="#0e2c42"/><path d="M0 138c40-8 60 6 100 0s60-8 100 0 60 6 100 0 60-8 100 0 60 6 100 0 60-8 140 0v32H0z" fill="#0a2134"/><path d="M416 132h124c6-6 8-14 6-24l-4-12 8 5 8-1 6-7 1 13c4 24-16 48-46 50h-71c-16 0-28-8-32-24z" fill="#2a1c26"/><path d="M556 108h3v3h-3z" fill="#ffd27a"/><path d="M470 132V84" stroke="#2a1c26" stroke-width="4"/><circle cx="470" cy="80" r="6" fill="#ffd27a"/><path d="M0 100c120-10 220 10 340 0s200-8 300 2v12c-120-8-200 6-300 4S120 108 0 116z" fill="#cfe3ec" opacity=".16"/>',
    escalier: '<path d="M0 0h118l-26 74 14 50-24 46H0zM640 170v-58l-30 18-14 40z" fill="#0a0d20"/>' + halo(574, 66, 92) + '<path d="M546 90V56c0-13 12-22 28-22s28 9 28 22v34z" fill="#0a0d20"/><path d="M556 86V59c0-9 8-15 18-15s18 6 18 15v27z" fill="#ffd98a"/><path d="M226 158l50-6 4 12-50 6zM288 146l48-9 5 12-48 9zM346 137l44-3 2 12-44 4zM402 119l44-10 5 12-44 10zM458 107l42-2 1 11-42 3zM508 94l38-6 4 10-38 7zM198 128l8 3-3 7-8-2zM330 96l7 2-2 6-7-1zM430 78l6 2-2 6-6-1z" fill="#4b4276"/><path d="M226 158l50-6-6-7-48 6zM288 146l48-9-7-6-46 9zM346 137l44-3-5-7-42 4zM402 119l44-10-7-6-42 10zM458 107l42-2-5-6-40 2zM508 94l38-6-6-5-36 7z" fill="#7c70b4"/><path d="M0 167h640v3H0z" fill="#0a0d20"/>',
    phalenes: halo(476, 108, 130) + '<path d="M296 60h44M354 60h18M296 78h26M336 78h52M302 96h30M560 58h48M590 76h30M572 150h40M300 146h26" fill="none" stroke="#5a4862" stroke-width="3" stroke-linecap="round"/><path d="M462 170v-40c5 4 9-1 14 0s9 5 14-1v41z" fill="#e9dcc0"/><path d="M476 88c9 11 12 20 8 28-3 7-13 7-16 0-3-9 3-17 8-28z" fill="#ffc861"/><path d="M476 102c4 6 5 10 3 14-2 3-5 3-7 0-1-5 2-9 4-14z" fill="#fff3cf"/><path d="M476 120v10" stroke="#120d1f" stroke-width="2"/><g fill="#f4f1ee">' + phalene(402, 92, -18, 1) + phalene(540, 74, 24, .8) + phalene(566, 128, -32, .62) + phalene(352, 126, 14, .55) + phalene(470, 54, 6, .5) + phalene(604, 96, 10, .4) + '</g><path d="M0 162h640v8H0z" fill="#120d1f"/>',
    ciel: '<path d="M0 128c60-14 90 4 140-6s80-18 130-8 90 14 140 2 90-14 130-4 70 2 100-4v62H0z" fill="#4a3f78" opacity=".75"/><path transform="translate(-486 -52) scale(1.7)" d="M596 58c-9-1-15 3-20 9-3-7-9-12-18-13 5 4 7 9 7 14-8-3-15-2-22 3 9-1 15 2 20 7 3 6 9 9 16 8 6 0 11 4 13 9 1-7-3-13-9-16 3-8 6-15 13-21z" fill="#0d0b22"/><path d="M0 150c50-12 90-2 130-8s90-14 150-2 110 6 160-4 130-8 200 4v30H0z" fill="#0d0b22"/>',
    refuge: lampe(356, 72) + lampe(472, 82) + lampe(584, 76) + '<path d="M0 0h640v40l-34 18-30-14-40 10-34-18-44 14-40-16-38 18-46-12-36 20-40-16-44 12-38-20-36 16-46-8-54 20z" fill="#120b10"/>' + dormeur(364, 146, .8, "#5b7fa6") + dormeur(476, 144, 1.06, "#8a5f8f") + dormeur(590, 147, .7, "#5f9a7a") + '<path d="M0 162h640v8H0z" fill="#120b10"/>',
    aube: '<circle cx="292" cy="112" r="30" fill="#fff1c9"/><path d="M0 134l70-30 60 20 80-40 70 34 90-30 80 34 70-24 120 30v42H0z" fill="#8a5a7c"/><g transform="translate(414 16) scale(1.38)">' + TISON.replace(/^<svg[^>]*>|<path class="moue"[^>]*>|<\/svg>$/g, "") + '</g><path d="M352 170v-70l-6-4V80h8v6h8v-6h9v6h8v-6h8v16l-6 4v70zM386 170v-46h30v-8h7v-6h7v6h7v54z" fill="#4a2c4e"/><path d="M362 108h6v10h-6zM362 132h6v10h-6zM398 136h6v9h-6zM414 136h6v9h-6z" fill="#ffe08a"/><path d="M0 156c90-14 180 4 300-6s230-8 340 6v14H0z" fill="#4a2c4e"/>'
  };

  const cellule = v => v === null ? "<i>vide</i>" : net(v);
  function tableau({ titre, colonnes, lignes }) {
    const t = el("div", "jeu-table");
    t.innerHTML = "<table>" + (titre ? "<caption>" + titre + "</caption>" : "") + "<thead><tr>" + colonnes.map(c => "<th>" + net(c) + "</th>").join("") + "</tr></thead><tbody>" + lignes.map(l => "<tr>" + l.map(v => "<td>" + cellule(v) + "</td>").join("") + "</tr>").join("") + "</tbody></table>";
    return t;
  }
  /* Sur un petit écran, une ligne coupée reste sous son début, et « // » ne se sépare pas de ce qu'il met en commentaire. */
  const ligne = l => '<code class="ligne" style="--retrait:' + l.search(/\S|$/) + '">' + net(l.trim().replace(/^(\/\/|#|--) /, "$1\u00a0")) + "</code>";
  const programme = texte => el("pre", "ligne-code", texte.replace(TROU, "✏️").split("\n").map(ligne).join(""));          // le crayon marque la place de la réponse

  /* Ce que chaque sorte d'étape montre, et comment on y lit la réponse. */
  function champ(e, nom, lignes) {
    const c = el(lignes > 1 ? "textarea" : "input", "jeu-champ");
    Object.assign(c, lignes > 1 ? { rows: lignes } : { type: "text" }, { spellcheck: false, autocomplete: "off", placeholder: nom });
    ["autocapitalize", "autocorrect"].forEach(x => c.setAttribute(x, "off")); c.setAttribute("aria-label", nom);     // un téléphone ne doit pas « corriger » piege en piège
    return { zone: [c], lire: () => c.value, vide: v => !v.trim(), figer: () => { c.readOnly = true; } };
  }
  /* Au téléphone, les noms et les signes qu'un clavier cache se posent du doigt. */
  const SIGNES = [..."$←(){}[];\"'=≠<>+-*/%&|!?@#:_\\"];                                                 // pour du code, seulement ceux que cette étape peut demander
  const PLUS_LOIN = { web: /(\{|<(?!\/|!|(br|hr|img|input|meta|link)\b)[^<>]*>)\s*$/, autre: /[:{]\s*$/ };
  function saisie(e, nom, lignes, signes) {
    const c = champ(e, nom, lignes), t = c.zone[0], touches = el("div", "jeu-touches");
    const noms = [e.tables || "", ...[...e.demande.matchAll(/<code>(\$?\w+)<\/code>/g)].map(m => m[1])].join(" ").match(/\$?\w+/g);
    touches.append(...[...new Set(noms), ...signes].map(signe => {
      const b = bouton("touche", signe, () => {
        const avant = t.value.slice(0, t.selectionStart), colle = /[^\W_]|[*=]/.test(signe) && /[^\s('".![_$]$/.test(avant) && !avant.endsWith("->");
        t.setRangeText((colle ? " " : "") + (signe === "⇥" ? "    " : signe), t.selectionStart, t.selectionEnd, "end"); t.focus();
      });
      b.addEventListener("pointerdown", x => x.preventDefault());                             // le clavier reste ouvert
      return b;
    }));
    /* Une ligne de plus garde le décalage de la précédente, ou en gagne un après « : », « { » ou une balise ouverte ; effacer en rend un entier. */
    const page = (e.preuve || {}).lang === "web", pas = page ? 2 : 4;
    t.addEventListener("beforeinput", x => {
      const s = t.selectionStart, debut = t.value.slice(0, s).split("\n").pop(), blancs = marge(debut);
      if (x.inputType === "insertLineBreak") { x.preventDefault(); t.setRangeText("\n" + " ".repeat(blancs + (PLUS_LOIN[page ? "web" : "autre"].test(debut) ? pas : 0)), s, t.selectionEnd, "end"); }
      if (x.inputType === "deleteContentBackward" && s === t.selectionEnd && debut && blancs === debut.length) { x.preventDefault(); t.setRangeText("", s - ((blancs - 1) % pas + 1), s, "end"); }
    });
    return Object.assign(c, { zone: [t, touches], figer: () => { t.readOnly = true; touches.remove(); } });
  }
  const ZONES = {
    requete: e => saisie(e, "Ton ordre SQL…", 3, "*,='();"),
    ecrire: e => e.comme === "sql" ? ZONES.requete(e) : e.comme === "code" ? saisie(e, (seJoue(e) || { champ: "Ton code…" }).champ, Math.max(2, e.reponses[0].split("\n").length), [...((e.preuve || {}).lang === "python" && e.reponses[0].includes("\n") ? "⇥" : ""), ...SIGNES.filter(s => e.reponses.concat(e.faux.map(f => f.t)).join("").includes(s))]) : champ(e, e.comme === "sortie" && !e.preuve.dans ? "Ce qui s'affichera, ligne par ligne…" : "Ta réponse…", e.comme === "sortie" ? 3 : 1),
    toucher(e, essayer) {
      const b = e.choix.map((c, i) => { const x = bouton(e.colonnes ? "toucher" : "choix", e.colonnes ? "👆" : e.code ? ligne(c.t) : lisible(c.t), () => essayer(i)); if (e.colonnes) x.setAttribute("aria-label", "Choisir : " + c.t.join(", ")); return x; });
      const marquer = (i, ok) => { b[i].closest("tr, .choix").classList.add(ok ? "ok" : "ko"); }, figer = () => b.forEach(x => { x.disabled = true; });
      if (!e.colonnes) return { zone: b, marquer, figer };
      const t = tableau({ titre: e.titre, colonnes: e.colonnes, lignes: e.choix.map(c => c.t) });
      t.querySelector("thead tr").prepend(el("td")); t.querySelectorAll("tbody tr").forEach((l, i) => { const c = el("td"); c.append(b[i]); l.prepend(c); l.addEventListener("click", x => { if (x.target !== b[i]) b[i].click(); }); });
      return { zone: [t], marquer, figer };
    },
    ordonner(e) {
      const reponse = el("div", "etiquettes reponse"), reserve = el("div", "etiquettes"), textes = entiers(e).map(t => t.trim());
      let m; do m = X.melange(textes, Math.random); while (m.join() === textes.join());
      const pieces = m.map(t => { const b = bouton("etiquette", net(t), () => {
        const voisine = b.nextElementSibling || b.previousElementSibling || b;                 // au clavier, on passe à la pièce d'à côté
        (b.parentNode === reserve ? reponse : reserve).append(b); voisine.focus({ preventScroll: true });
      }); if ((e.preuve || {}).lang === "python") b.style.setProperty("--retrait", marge(entiers(e).find(x => x.trim() === t))); return b; });       // en Python, le décalage fait partie du code
      reponse.setAttribute("aria-label", "Ta réponse, dans l'ordre"); reponse.setAttribute("role", "group"); reserve.append(...pieces);
      return { zone: [reponse, reserve], colonne: e.code, lire: () => [...reponse.children].map(b => b.textContent), vide: t => !t.length, figer: () => pieces.forEach(b => { b.disabled = true; }) };
    }
  };
  const solution = e => e.type === "requete" ? e.solution : e.type === "ecrire" ? e.reponses[0] : e.type === "ordonner" ? e.morceaux.join(e.code ? "\n" : " ") : [].concat(e.choix.find(c => c.oui).t).join(" · ");

  /* Ce qu'un programme vient de faire : la page qu'il dessine, ses quinze premières lignes, et ce qui l'a arrêté. */
  function rejouer(e, r, texte) {
    const M = seJoue(e), l = sortie(r.ecran || r.sortie || ""), dit = lisible(r.dit || r.erreur || r.arret || ""), vue = M.vue ? M.vue(e, entier(e, texte)) : [];
    return [p("jeu-tables", "Ce que fait " + M.nom + " :"), ...vue, ...(vue.length && !dit && !l.join("") ? [] : [programme((r.erreur ? ["⛔ " + r.extrait, dit] : [...(l.join("") ? l.slice(0, 15) : ["(rien ne s'affiche)"]), ...(l.length > 15 ? ["…"] : []), ...(r.arret ? ["⛔ " + dit] : [])]).join("\n"))])];
  }

  /* Une étape : chercher, se tromper sans rien perdre, demander un indice, trouver, continuer. */
  function etape(e, base, humeur, trouver, continuer) {
    const b = el("div", "exo"), Z = ZONES[e.type](e, essayer), resultat = el("div"), retour = el("div", "feedback"), aides = el("div"), boutons = el("div", "etiquettes jeu-boutons");
    retour.setAttribute("role", "status"); aides.setAttribute("role", "status");
    if (Z.colonne) b.classList.add("en-colonne");
    let vus = 0, occupe = false, depart = 0;
    const suivre = () => (b.querySelector(".jeu-suite") || retour).scrollIntoView({ block: "nearest" });       // un résultat qui arrive ou grandit après coup pousse le message : il doit rester à l'écran
    new ResizeObserver(() => { if (Date.now() - depart < 1500) suivre(); }).observe(resultat);
    const M = seJoue(e);
    if (M && M.de().reveiller) M.de().reveiller();                                            // Python est long à charger : autant commencer tout de suite
    const dire = (h, html) => { retour.className = "feedback show " + (h === "doute" ? "ko" : "ok"); retour.innerHTML = "<div>" + lisible(html) + "</div>"; humeur(h, retour); retour.scrollIntoView({ block: "nearest" }); };

    async function essayer(choix) {
      if (occupe) return;
      const v = Z.lire ? Z.lire() : choix;
      if (Z.vide && Z.vide(v)) return dire("doute", (e.type === "ordonner" ? "Pose d'abord un ou deux morceaux" : "Écris d'abord ta réponse, même incomplète") + " : se tromper ne coûte rien ici.");
      let r = v, pieges;
      if (e.type === "requete") {
        const regarde = e.voir && /^\s*select\b[^;]*;?\s*$/i.test(v);                          // on a le droit de regarder avant de toucher
        occupe = true; dire("", "⏳ Le registre s'ouvre…");
        try { [r, ...pieges] = await API.executer(base, [v, ...e.faux.map(f => f.t)], regarde ? {} : e); }
        catch (x) { return dire("doute", "📡 Le registre est hors de portée : exécuter du SQL demande une connexion Internet. Ta place est gardée, réessaie dans un instant."); }
        finally { occupe = false; }
        const n = (r.lignes || []).length, titre = (e.voir && !regarde ? "Dans le registre, maintenant" : "Ce que ton ordre affiche") + (n > 15 ? " (15 lignes sur " + n + ")" : "");
        resultat.replaceChildren(...(r.passes ? [tableau({ titre: e.ensuite.titre, colonnes: ["ce qui est tenté", "le registre répond"], lignes: e.ensuite.ordres.map((o, i) => [o.nom, r.passes[i] ? "accepté" : "⛔ refusé"]) })] : []), ...(n ? [tableau({ titre, colonnes: r.colonnes, lignes: r.lignes.slice(0, 15) })] : []));
        if (regarde && !r.erreur) return dire("", "👀 Regarder avant de toucher, c'est sage. " + (n ? "Rien n'a changé pour l'instant : à toi de le faire." : "Mais il n'y a aucune ligne à voir."));
      }
      const essaye = e.comme === "code" ? v : e.code && (e.type === "ordonner" ? v.length === e.morceaux.length && v.map(t => entiers(e).find(m => m.trim() === t)).join("\n") : e.montre ? e.choix[choix].t : e.choix[choix].oui && e.choix.map(c => c.t).join("\n"));
      let joue = M && essaye ? lancer(e, essaye) : null;
      depart = Date.now();
      if (joue && joue.then && e.comme === "code") {
        occupe = true; if (M.attente) dire("", M.attente);
        try { joue = await joue; }
        catch (x) { joue = null; if (!API.isole) return dire("doute", "📡 Python est hors de portée : l'exécuter demande une connexion Internet. Ta place est gardée ; recharge la page quand la connexion revient."); }
        finally { occupe = false; }
      }
      const [ok, message] = juger(e, r, M ? joue : pieges), entiere = !ok && !e.voir && r.lignes && v.match(/^\s*select\s+\*\s+from\s+(\w+)\s*;?\s*$/i);
      if (entiere && RegExp("\\b" + entiere[1] + "\\b", "i").test(e.solution)) return dire("", "👀 Voilà tout ce que contient <code>" + entiere[1] + "</code>. À toi d'y trouver ce qu'on te demande.");       // regarder n'est pas se tromper
      if (Z.marquer) Z.marquer(choix, ok);
      if (M) resultat.replaceChildren(...(joue && !joue.then ? rejouer(e, joue, essaye) : []));
      if (M && joue && joue.then) joue.then(x => { if (Date.now() - depart < 800) { resultat.replaceChildren(...rejouer(e, x, essaye)); suivre(); } }, () => { });
      if (!ok) { if (!vue) boutons.append(voir); return dire("doute", "<strong>Pas encore.</strong> " + message); }          // la solution n'existe qu'après un essai
      Z.figer(); boutons.remove(); aides.remove(); trouver();
      if (e.comme === "code" && !joue && e.preuve.sortie && (e.preuve.affiche || !e.preuve.dans)) resultat.replaceChildren(p("jeu-tables", "Ce que le programme affiche :"), programme(e.preuve.sortie));      // sorti du vrai compilateur, par _verify_jeu.js
      dire("content", "<strong>Trouvé !</strong> " + e.reussite);
      const suite = bouton("check jeu-suite", "Continuer", continuer); retour.after(suite); suite.scrollIntoView({ block: "nearest" }); suite.focus({ preventScroll: true });
    }

    const montrer = x => { aides.append(x); x.scrollIntoView({ block: "nearest" }); };
    const nommer = () => { aider.textContent = "💡 Indice (" + vus + "/" + e.indices.length + ")"; aider.disabled = vus === e.indices.length; };
    const aider = bouton("etiquette jeu-indice", "", () => { montrer(p("conseil", "💡 " + e.indices[vus++])); nommer(); });
    let vue = false;
    const voir = bouton("etiquette jeu-solution", "👁 Voir la solution", () => { vue = true; voir.remove(); montrer(programme(solution(e))); });
    nommer();
    if (Z.lire) { boutons.append(bouton("check jeu-valider", e.type === "requete" ? "▶ Lancer l'ordre" : "Vérifier", () => essayer())); b.addEventListener("keydown", t => { if (t.key === "Enter" && t.target.matches(".jeu-champ") && (t.ctrlKey || t.target.tagName === "INPUT")) { t.preventDefault(); essayer(); } }); }
    boutons.append(aider);
    b.append(el("div", "q", lisible(e.demande)), ...(e.tables ? [p("jeu-tables", "Dans le registre : <code>" + e.tables + "</code>")] : []), ...(e.comme === "sql" ? [p("jeu-tables", "Cet ordre-là ne s'exécute pas dans cette page : il est comparé à la bonne réponse.")] : []), ...(e.compare ? [tableau(e.compare)] : []), ...(e.montre ? [programme(e.montre.join("\n"))] : []), ...Z.zone, boutons, resultat, retour, aides);
    return [p("jeu-recit", e.recit), b];
  }

  /* L'épisode entier : une entrée, ses étapes, une fin. « gagne » prévient la leçon. */
  function poser(jeu, cours, n, gagne) {
    const cle = "jeu-" + cours + "-" + n, etat = Object.assign({ e: 0 }, Carnet.lire(cle, {})), garder = () => Carnet.ecrire(cle, etat), N = jeu.etapes.length;
    const s = el("section", "card ecran jeu"), tete = el("header"), carnet = el("div", "jeu-carnet"), corps = el("div", "jeu-corps");
    tete.innerHTML = '<div class="jeu-ciel"><svg class="paysage" viewBox="0 0 640 170" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"></svg></div>' + TISON + '<p>' + jeu.livre + ", épisode " + n + '</p><h2 tabindex="-1">' + jeu.titre + '</h2><p class="jeu-feux" role="img"></p>';
    s.append(tete, carnet, corps); corps.tabIndex = -1;
    const peindre = decor => { const c = tete.querySelector(".jeu-ciel"); c.dataset.decor = decor; const d = DECORS[decor]; c.firstChild.innerHTML = typeof d === "function" ? d() : d; };
    const tison = tete.querySelector(".tison"), humeur = (h, ou = tete) => { s.dataset.humeur = h; ou.append(tison); };       // Tison est en haut, ou à côté de ce qu'on vient de te dire

    function montrer(ecran, bouge) {
      corps.replaceChildren(...ecran); noter();
      if (bouge) { s.scrollIntoView({ block: "start" }); corps.focus({ preventScroll: true }); }
    }
    function noter() {
      const f = tete.querySelector(".jeu-feux"), trouves = jeu.etapes.slice(0, etat.e).map(e => e.trouve).filter(Boolean);
      f.innerHTML = jeu.etapes.map((e, i) => '<span class="' + (i < etat.e ? "allume" : "") + '">🔥</span>').join(""); f.setAttribute("aria-label", "Étapes franchies : " + etat.e + " sur " + N);
      carnet.innerHTML = trouves.length ? "<h3>📜 Ton carnet</h3><ul>" + trouves.map(t => "<li>" + lisible(t) + "</li>").join("") + "</ul>" : "";
    }
    const entree = () => (peindre(jeu.decor), humeur("entree"), [...(jeu.avant ? [p("jeu-avant", "<strong>Précédemment.</strong> " + jeu.avant)] : []), p("jeu-recit", jeu.debut), p("jeu-but", "🎯 " + jeu.but), bouton("check jeu-suite", "Entrer dans l'histoire", () => montrer(courante(), true))]);
    const courante = () => (peindre(jeu.decor), humeur(""), etape(jeu.etapes[etat.e], [jeu.base, jeu.etapes[etat.e].base].join("\n"), humeur, () => {
      const premiere = ++etat.e === N && !etat.gagne;
      if (premiere) etat.gagne = Carnet.jour();
      garder(); noter();
      if (premiere) Carnet.gagner(10);                                                        // une seule fois : rejouer ne rapporte rien
      if (etat.e === N) gagne(s);
    }, () => montrer(etat.e < N ? courante() : fin(), true)));
    function fin() {
      peindre(jeu.decorFin || jeu.decor); humeur("fin");
      const suivant = (CATALOGUE[cours][4] || []).find(k => k > n), actions = el("div", "etiquettes"), f = [p("jeu-recit", jeu.fin), p("jeu-suivre", jeu.suite), p("jeu-but", "🎒 " + jeu.acquis)];
      if (suivant) { const a = el("a", "etiquette", "Lire l'épisode " + suivant); a.href = Carnet.fichier(cours, suivant); actions.append(a); }
      else f.push(p("jeu-avant", n === CATALOGUE[cours][3] ? "🏁 Fin du livre « " + jeu.livre + " »." : "La suite de cette histoire n'est pas encore écrite."));
      actions.append(bouton("etiquette jeu-rejouer", "🔄 Rejouer l'épisode", () => { etat.e = 0; garder(); montrer(entree(), true); }));
      return f.concat(actions);
    }
    montrer(etat.e >= N ? fin() : etat.e ? courante() : entree());
    if (etat.gagne) s.dataset.fait = "1";
    return s;
  }

  const API = { SQLJS, DECORS, TROU, percer, entier, seJoue, juger, solution, sql, executer, poser };
  return API;
})();
if (typeof module !== "undefined") module.exports = Jeu;
