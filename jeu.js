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
  const code = s => droit(s).trim().split(/("[^"]*")/).map((x, i) => i % 2 ? x : x.replace(/\s+/g, " ").replace(/ ?([^\w ]) ?/g, "$1")).join("");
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

  /* « @ » marque la place de la réponse, dans ce que la page montre (montre) ou dans ce qu'elle ne montre pas (preuve.dans). */
  const TROU = /@(?![\w"])/, percer = (lignes, r) => lignes && lignes.some(l => TROU.test(l)) ? lignes.join("\n").replace(TROU, () => r) : r;
  /* Le pseudocode se joue pour de vrai, avec pseudo.js : ce qui compte, c'est ce que fait l'algorithme, pas la façon de l'écrire. */
  const interprete = () => typeof Pseudo === "undefined" ? require("./pseudo.js") : Pseudo, seJoue = e => (e.preuve || {}).lang === "pseudo";
  const lancer = (e, r) => interprete().jouer(percer(e.preuve.dans, percer(e.montre, r)), e.preuve.entree);
  function algorithme(e, v) {
    const { nu } = interprete(), plat = s => code(nu(s).trim().replace(/<-/g, "←").replace(/\s*\n\s*/g, "¶")), connue = e.faux.find(f => plat(f.t) === plat(v));
    if (connue) return [false, connue.non];
    const r = lancer(e, v), dit = r.erreur || r.arret, x = sortie(r.sortie || ""), y = sortie(e.preuve.sortie), i = x.findIndex((l, k) => l !== y[k]);
    if (dit) return [false, "<code>" + net(r.extrait) + "</code> : " + net(dit)];
    if (x.join("\n") !== y.join("\n")) return [false, i < 0 ? "C'est juste jusque-là, mais il manque des lignes." : y[i] === undefined ? "Il affiche des lignes de trop." : "À la ligne " + (i + 1) + ", on attend « " + net(y[i]) + " », et il affiche « " + net(x[i]) + " »."];
    return e.exige && !RegExp(e.exige.motif).test(nu(v)) ? [false, e.exige.non] : [true];
  }
  function ecrire(e, v) {
    if (e.comme === "code" && seJoue(e)) return algorithme(e, v);
    const comparer = COMPARER[e.comme || "mots"], essais = e.reponses.map(a => comparer(v, a));
    if (essais.some(([ok]) => ok)) return [true];
    const connue = e.faux.find(f => comparer(v, f.t)[0]);
    return [false, (connue && connue.non) || essais.sort((x, y) => (y[2] || 0) - (x[2] || 0))[0][1]];                // la réponse admise la plus proche
  }

  const toucher = (e, i) => e.choix[i].oui ? [true] : [false, e.choix[i].non];

  function ordonner(e, t) {
    const intrus = (e.intrus || []).find(x => t.includes(x.t)), k = e.morceaux.findIndex((m, i) => m.trim() !== t[i]);
    if (k < 0 && t.length === e.morceaux.length) return [true];
    return [false, intrus ? intrus.non : k === t.length ? "Tout est bien placé jusqu'ici. Il manque la suite." : k ? (k > 1 ? "Les " + k + " premiers morceaux sont bien placés" : "Le premier morceau est bien placé") + ". Ça coince juste après." : "On ne commence pas par celui-là."];
  }

  const JUGES = { requete, ecrire, toucher, ordonner };
  const juger = (e, reponse, pieges) => JUGES[e.type](e, reponse, pieges);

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
  const lisible = html => html.replace(/ ([!?:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");     // jamais un « ! » tout seul en début de ligne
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
  const DECORS = {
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
  const SIGNES = [..."←(){}[];\"'=≠<>+-*/%&|!@:"];                                                 // pour du code, seulement ceux que cette étape peut demander
  function saisie(e, nom, lignes, signes) {
    const c = champ(e, nom, lignes), t = c.zone[0], touches = el("div", "jeu-touches");
    const noms = [e.tables || "", ...[...e.demande.matchAll(/<code>(\w+)<\/code>/g)].map(m => m[1])].join(" ").match(/\w+/g);
    touches.append(...[...new Set(noms), ...signes].map(signe => {
      const b = bouton("touche", signe, () => {
        const colle = /[\w*=]/.test(signe) && /[^\s('".![]$/.test(t.value.slice(0, t.selectionStart));
        t.setRangeText((colle ? " " : "") + signe, t.selectionStart, t.selectionEnd, "end"); t.focus();
      });
      b.addEventListener("pointerdown", x => x.preventDefault());                             // le clavier reste ouvert
      return b;
    }));
    return Object.assign(c, { zone: [t, touches], figer: () => { t.readOnly = true; touches.remove(); } });
  }
  const ZONES = {
    requete: e => saisie(e, "Ton ordre SQL…", 3, "*,='();"),
    ecrire: e => e.comme === "sql" ? ZONES.requete(e) : e.comme === "code" ? saisie(e, seJoue(e) ? "Ton algorithme… (la flèche s'écrit aussi <-)" : "Ton code…", Math.max(2, e.reponses[0].split("\n").length), SIGNES.filter(s => e.reponses.concat(e.faux.map(f => f.t)).join("").includes(s))) : champ(e, e.comme === "sortie" && !e.preuve.dans ? "Ce qui s'affichera, ligne par ligne…" : "Ta réponse…", e.comme === "sortie" ? 3 : 1),
    toucher(e, essayer) {
      const b = e.choix.map((c, i) => { const x = bouton(e.colonnes ? "toucher" : "choix", e.colonnes ? "👆" : e.code ? ligne(c.t) : lisible(c.t), () => essayer(i)); if (e.colonnes) x.setAttribute("aria-label", "Choisir : " + c.t.join(", ")); return x; });
      const marquer = (i, ok) => { b[i].closest("tr, .choix").classList.add(ok ? "ok" : "ko"); }, figer = () => b.forEach(x => { x.disabled = true; });
      if (!e.colonnes) return { zone: b, marquer, figer };
      const t = tableau({ titre: e.titre, colonnes: e.colonnes, lignes: e.choix.map(c => c.t) });
      t.querySelector("thead tr").prepend(el("td")); t.querySelectorAll("tbody tr").forEach((l, i) => { const c = el("td"); c.append(b[i]); l.prepend(c); l.addEventListener("click", x => { if (x.target !== b[i]) b[i].click(); }); });
      return { zone: [t], marquer, figer };
    },
    ordonner(e) {
      const reponse = el("div", "etiquettes reponse"), reserve = el("div", "etiquettes"), textes = e.morceaux.concat((e.intrus || []).map(x => x.t)).map(t => t.trim());
      let m; do m = X.melange(textes, Math.random); while (m.join() === textes.join());
      const pieces = m.map(t => { const b = bouton("etiquette", net(t), () => {
        const voisine = b.nextElementSibling || b.previousElementSibling || b;                 // au clavier, on passe à la pièce d'à côté
        (b.parentNode === reserve ? reponse : reserve).append(b); voisine.focus({ preventScroll: true });
      }); return b; });
      reponse.setAttribute("aria-label", "Ta réponse, dans l'ordre"); reponse.setAttribute("role", "group"); reserve.append(...pieces);
      return { zone: [reponse, reserve], colonne: e.code, lire: () => [...reponse.children].map(b => b.textContent), vide: t => !t.length, figer: () => pieces.forEach(b => { b.disabled = true; }) };
    }
  };
  const solution = e => e.type === "requete" ? e.solution : e.type === "ecrire" ? e.reponses[0] : e.type === "ordonner" ? e.morceaux.join(e.code ? "\n" : " ") : [].concat(e.choix.find(c => c.oui).t).join(" · ");

  /* Ce qu'un algorithme vient de faire : ses quinze premières lignes, et ce qui l'a arrêté. */
  function rejouer(e, r) {
    const l = sortie(r.sortie || "");
    return [p("jeu-tables", "Ce que fait l'algorithme :"), programme((r.erreur ? ["⛔ " + r.extrait, r.erreur] : [...(l.join("") ? l.slice(0, 15) : ["(rien ne s'affiche)"]), ...(l.length > 15 ? ["…"] : []), ...(r.arret ? ["⛔ " + r.arret] : [])]).join("\n"))];
  }

  /* Une étape : chercher, se tromper sans rien perdre, demander un indice, trouver, continuer. */
  function etape(e, base, humeur, trouver, continuer) {
    const b = el("div", "exo"), Z = ZONES[e.type](e, essayer), resultat = el("div"), retour = el("div", "feedback"), aides = el("div"), boutons = el("div", "etiquettes jeu-boutons");
    retour.setAttribute("role", "status"); aides.setAttribute("role", "status");
    if (Z.colonne) b.classList.add("en-colonne");
    let vus = 0, occupe = false;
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
      const [ok, message] = juger(e, r, pieges), entiere = !ok && !e.voir && r.lignes && v.match(/^\s*select\s+\*\s+from\s+(\w+)\s*;?\s*$/i);
      if (entiere && RegExp("\\b" + entiere[1] + "\\b", "i").test(e.solution)) return dire("", "👀 Voilà tout ce que contient <code>" + entiere[1] + "</code>. À toi d'y trouver ce qu'on te demande.");       // regarder n'est pas se tromper
      if (Z.marquer) Z.marquer(choix, ok);
      const essaye = e.comme === "code" ? v : e.code && (e.type === "ordonner" ? v.length === e.morceaux.length && v.join("\n") : e.montre ? e.choix[choix].t : ok && e.choix.map(c => c.t).join("\n"));
      if (seJoue(e)) resultat.replaceChildren(...(essaye ? rejouer(e, lancer(e, essaye)) : []));
      if (!ok) { if (!vue) boutons.append(voir); return dire("doute", "<strong>Pas encore.</strong> " + message); }          // la solution n'existe qu'après un essai
      Z.figer(); boutons.remove(); aides.remove(); trouver();
      if (e.comme === "code" && !seJoue(e) && e.preuve.sortie && (e.preuve.affiche || !e.preuve.dans)) resultat.replaceChildren(p("jeu-tables", "Ce que le programme affiche :"), programme(e.preuve.sortie));      // sorti du vrai compilateur, par _verify_jeu.js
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
    const peindre = decor => { const c = tete.querySelector(".jeu-ciel"); c.dataset.decor = decor; c.firstChild.innerHTML = DECORS[decor]; };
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

  const API = { SQLJS, DECORS, TROU, percer, juger, solution, sql, executer, poser };
  return API;
})();
if (typeof module !== "undefined") module.exports = Jeu;
