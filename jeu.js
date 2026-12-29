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
    [/no such column: (.+)/, m => "Aucune colonne ne s'appelle « " + net(m[1]) + " » dans cette table."],
    [/unrecognized token: (.+)/, m => "Le registre ne sait pas lire " + net(m[1]) + "."]
  ];
  const traduire = brut => { for (const [motif, dire] of ERREURS) { const m = brut.match(motif); if (m) return dire(m); } return "Le registre refuse : " + net(brut); };

  /* r : { colonnes, lignes }, { erreur }, ou {} quand l'ordre n'affiche rien. L'ordre des lignes ne compte pas. */
  function requete(e, r) {
    if (r.erreur) return [false, traduire(r.erreur)];
    if (!r.lignes) return [false, "Ton ordre est passé, mais il n'affiche aucune ligne. Relis ce qu'on te demande de voir."];
    const a = e.attendu, nom = c => c.toLowerCase(), noms = r.colonnes.map(nom), voulus = a.colonnes.map(nom);
    const v = x => typeof x === "number" ? Math.round(x * 1e6) / 1e6 : x;
    const rang = lignes => lignes.map(l => JSON.stringify(l.map(v))).sort(), memes = (x, y) => rang(x).join() === rang(y).join();
    if (noms.length !== voulus.length) return [false, "Il faut " + pluriel(voulus.length, "colonne") + ", et ton résultat en montre " + noms.length + "."];
    if (!memes(r.lignes, a.lignes)) {
      const melees = l => l.map(x => x.slice().map(String).sort());
      if (memes(melees(r.lignes), melees(a.lignes))) return [false, "Les bonnes colonnes, mais pas dans l'ordre demandé."];
      if (memes([...new Set(rang(r.lignes))].map(JSON.parse), a.lignes)) return [false, "Les bonnes valeurs, mais certaines reviennent plusieurs fois."];
      const intruse = e.nomme ? -1 : noms.findIndex(n => !voulus.includes(n));
      if (intruse >= 0) return [false, "On ne cherche pas la colonne « " + net(r.colonnes[intruse]) + " ». Vérifie ce que tu lis, et dans quelle table."];
      if (r.lignes.length !== a.lignes.length) return [false, "Ton résultat a " + pluriel(r.lignes.length, "ligne") + ", on en attend " + a.lignes.length + "."];
      const i = voulus.findIndex((x, k) => !memes(r.lignes.map(l => [l[k]]), a.lignes.map(l => [l[k]])));
      return [false, "Les valeurs de la " + (i ? i + 1 + "e" : "1re") + " colonne ne sont pas celles attendues."];
    }
    const k = e.nomme ? voulus.findIndex((n, i) => n !== noms[i]) : -1;
    return k < 0 ? [true] : [false, "Les valeurs sont justes ! Reste le nom : la colonne « " + net(r.colonnes[k]) + " » doit s'appeler « " + net(a.colonnes[k]) + " »."];
  }

  /* Une ligne de code : les espaces hors des guillemets ne comptent pas, les majuscules si. */
  const code = s => droit(s).trim().split(/("[^"]*")/).map((x, i) => i % 2 ? x : x.replace(/\s+/g, " ").replace(/ ?([^\w ]) ?/g, "$1")).join("");
  const sortie = s => droit(s).replace(/\s+$/, "").split("\n").map(l => l.trimEnd());
  const COMPARER = {
    code(v, a) {
      const x = code(v), y = code(a), sans = r => x.replace(r, "") === y.replace(r, "");
      return x === y ? [true] : [false, x.toLowerCase() === y.toLowerCase() ? "Tous les mots y sont. Regarde les majuscules et les minuscules."
        : sans(/;$/) ? "Il ne manque que le point-virgule final." : sans(/"/g) ? "Un texte à afficher se met entre guillemets." : sans(/[()]/g) ? "Vérifie les parenthèses." : ""];
    },
    sortie(v, a) {
      const x = sortie(v), y = sortie(a), i = y.findIndex((l, k) => l !== x[k]), colle = l => l.join("").replace(/\s/g, "");
      return x.join("\n") === y.join("\n") ? [true] : [false, colle(x) === colle(y) ? "Chaque mot est juste, mais pas les retours à la ligne ou les espaces."
        : x.length !== y.length ? "On attend " + pluriel(y.length, "ligne") + ", tu en as écrit " + x.length + "." : "La ligne " + (i + 1) + " n'est pas ce qui s'affichera."];
    },
    mots(v, a) {
      const l = s => X.nu(s).replace(/[^\p{L}\d]/gu, ""), x = l(v), y = l(a), n = [...y].filter((c, i) => c === x[i]).length;
      return x === y ? [true] : [false, x.length !== y.length ? "Il faut " + pluriel(y.length, "lettre") + ", tu en as écrit " + x.length + "." : n ? "Lettres bien placées : " + n + " sur " + y.length + "." : "Aucune lettre n'est à sa place."];
    }
  };
  function ecrire(e, v) {
    const comparer = COMPARER[e.comme || "mots"], essais = e.reponses.map(a => comparer(v, a));
    if (essais.some(([ok]) => ok)) return [true];
    const connue = e.faux.find(f => comparer(v, f.t)[0]);
    return [false, (connue && connue.non) || essais[0][1] || "Ce n'est pas encore ça. Compare, signe par signe, avec ce qu'on te demande."];
  }

  const toucher = (e, i) => e.choix[i].oui ? [true] : [false, e.choix[i].non];

  function ordonner(e, t) {
    const intrus = (e.intrus || []).find(x => t.includes(x.t)), k = e.morceaux.findIndex((m, i) => m.trim() !== t[i]);
    if (k < 0 && t.length === e.morceaux.length) return [true];
    return [false, intrus ? intrus.non : k === t.length ? "Tout est bien placé jusqu'ici. Il manque la suite." : k ? (k > 1 ? "Les " + k + " premiers morceaux sont bien placés" : "Le premier morceau est bien placé") + ". Ça coince juste après." : "On ne commence pas par celui-là."];
  }

  const JUGES = { requete, ecrire, toucher, ordonner };
  const juger = (e, reponse) => JUGES[e.type](e, reponse);

  /* ---------- 2. le registre ---------- */
  const SQLJS = "https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/";                          // la même adresse que les exercices d'écriture
  let ouvert;
  const ouvrir = () => ouvert = ouvert || new Promise((ok, non) => {
    if (window.initSqlJs) return ok();
    const s = el("script"); s.src = SQLJS + "sql-wasm.js"; s.onload = ok; s.onerror = non; document.head.append(s);
  }).then(() => initSqlJs({ locateFile: f => SQLJS + f })).catch(x => { ouvert = null; throw x; });
  const executer = (base, ordre) => ouvrir().then(SQL => {                                    // une base neuve à chaque essai
    const b = new SQL.Database();
    try { b.run(base); const r = b.exec(ordre).pop(); return r ? { colonnes: r.columns, lignes: r.values } : {}; }
    catch (x) { return { erreur: x.message }; } finally { b.close(); }
  });

  /* ---------- 3. la scène ---------- */
  const lisible = html => html.replace(/ ([!?:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");     // jamais un « ! » tout seul en début de ligne
  const p = (classe, html) => el("p", classe, lisible(html));

  const TISON = '<svg class="tison" viewBox="0 0 120 120" aria-hidden="true"><path class="flamme" d="M97 57c8-7 15-5 21-12-1 9-5 11-3 17-6-2-11 3-18 1z" fill="#ffb545"/><path d="M38 96c-16 6-30-2-31-15 7 6 14 5 20-1l12 6z" fill="#1f7d78"/><path d="M7 81l-6-9 11 2z" fill="#ffd27a"/><path d="M46 62C30 44 20 44 12 50c8 2 9 8 8 14 6-3 10-1 12 5 5-3 10-2 14 3z" fill="#d9673f"/><ellipse cx="52" cy="86" rx="24" ry="22" fill="#2fa79d"/><ellipse cx="57" cy="90" rx="14" ry="15" fill="#ff8a3d"/><ellipse cx="58" cy="93" rx="8" ry="9" fill="#ffc861"/><path d="M38 104c-4 4-4 8 1 8h9c3 0 3-6-1-9zM62 104c-2 4 0 8 4 8h8c4 0 4-5 0-8z" fill="#1f7d78"/><path d="M58 34l-4-17 6 3 3-6 4 6 6-2-3 16z" fill="#ffd27a"/><path d="M42 50c0-14 11-22 24-22 12 0 17 7 19 14 6 1 13 5 13 12 0 8-9 11-20 11-22 2-36-1-36-15z" fill="#2fa79d"/><ellipse cx="66" cy="47" rx="7.5" ry="8.5" fill="#fff"/><ellipse class="pupille" cx="68" cy="48" rx="4" ry="5.5" fill="#1b1430"/><circle cx="91" cy="50" r="1.8" fill="#0f4a4c"/><g fill="none" stroke="#0f4a4c" stroke-width="2.5" stroke-linecap="round"><path class="sourire" d="M76 58c5 3 12 3 17 0"/><path class="moue" d="M78 60c4-3 10-3 13 0"/><path d="M58 37c4-4 10-5 14-2"/></g></svg>';
  const DECORS = {
    tour: '<path d="M0 118l60-34 48 22 70-52 62 44 54-26 72 40 60-30 74 36 66-40 74 34v58H0z" fill="#251f4d"/><path d="M426 170V70l-7-4V52h9v7h9v-7h10v7h9v-7h9v14l-7 4v100zM470 170v-62h40v-9h8v-7h8v7h8v71z" fill="#120f2c"/><path d="M438 84h6v11h-6zM438 112h6v11h-6zM486 122h6v10h-6zM506 122h6v10h-6z" fill="#ffcf6b"/><path d="M0 148c90-18 180 6 300-6s230-12 340 6v22H0z" fill="#0d0b22"/><path d="M596 58c-9-1-15 3-20 9-3-7-9-12-18-13 5 4 7 9 7 14-8-3-15-2-22 3 9-1 15 2 20 7 3 6 9 9 16 8 6 0 11 4 13 9 1-7-3-13-9-16 3-8 6-15 13-21z" fill="#0d0b22"/>',
    grotte: '<path d="M0 0h640v26l-22 26-18-20-26 38-20-30-30 22-22-30-34 40-26-34-30 20-28-30-40 34-26-30-34 24-30-30-40 30-34-26-40 22-30-24z" fill="#0c0816"/><path d="M430 170V96c0-10 8-16 18-16h4V62c0-9 7-15 16-15h24c9 0 16 6 16 15v18h4c10 0 18 6 18 16v74h-22v-34h-16v34z" fill="#4a3d56"/><path d="M462 64h12v7h-12zM486 64h12v7h-12z" fill="#ffb545"/><path d="M448 104l20 12-6 20M512 100l-14 18 8 16" stroke="#ff8a3d" stroke-width="2.4" fill="none"/><path d="M0 150h250l14 8h130l16-8h230v20H0z" fill="#0c0816"/>',
    mer: '<path d="M330 128l26-34 20 14 30-44 34 40 22-18 40 42z" fill="#163a52"/><path d="M0 124h640v46H0z" fill="#0e2c42"/><path d="M0 138c40-8 60 6 100 0s60-8 100 0 60 6 100 0 60-8 100 0 60 6 100 0 60-8 140 0v32H0z" fill="#0a2134"/><path d="M416 132h124c6-6 8-14 6-24l-4-12 8 5 8-1 6-7 1 13c4 24-16 48-46 50h-71c-16 0-28-8-32-24z" fill="#2a1c26"/><path d="M556 108h3v3h-3z" fill="#ffd27a"/><path d="M470 132V84" stroke="#2a1c26" stroke-width="4"/><circle cx="470" cy="80" r="6" fill="#ffd27a"/><path d="M0 100c120-10 220 10 340 0s200-8 300 2v12c-120-8-200 6-300 4S120 108 0 116z" fill="#cfe3ec" opacity=".16"/>'
  };

  const cellule = v => v === null ? "<i>vide</i>" : net(v);
  function tableau({ titre, colonnes, lignes }) {
    const t = el("div", "jeu-table");
    t.innerHTML = "<table>" + (titre ? "<caption>" + titre + "</caption>" : "") + "<thead><tr>" + colonnes.map(c => "<th>" + net(c) + "</th>").join("") + "</tr></thead><tbody>" + lignes.map(l => "<tr>" + l.map(v => "<td>" + cellule(v) + "</td>").join("") + "</tr>").join("") + "</tbody></table>";
    return t;
  }
  /* Sur un petit écran, une ligne coupée reste sous son début, et « // » ne se sépare pas de ce qu'il met en commentaire. */
  const ligne = l => '<code class="ligne" style="--retrait:' + l.search(/\S|$/) + '">' + net(l.trim().replace(/^(\/\/|#|--) /, "$1\u00a0")) + "</code>";
  const programme = texte => el("pre", "ligne-code", texte.split("\n").map(ligne).join(""));

  /* Ce que chaque sorte d'étape montre, et comment on y lit la réponse. */
  function champ(e, nom, lignes) {
    const c = el(lignes > 1 ? "textarea" : "input", "jeu-champ");
    Object.assign(c, lignes > 1 ? { rows: lignes } : { type: "text" }, { spellcheck: false, autocomplete: "off", placeholder: nom });
    ["autocapitalize", "autocorrect"].forEach(x => c.setAttribute(x, "off")); c.setAttribute("aria-label", nom);     // un téléphone ne doit pas « corriger » piege en piège
    return { zone: [c], lire: () => c.value, vide: v => !v.trim(), figer: () => { c.readOnly = true; } };
  }
  const ZONES = {
    requete: e => champ(e, "Ton ordre SQL…", 3),
    ecrire: e => champ(e, e.comme === "sortie" ? "Ce qui s'affichera, ligne par ligne…" : e.comme === "code" ? "Ta ligne de code…" : "Ta réponse…", { sortie: 3, code: 2 }[e.comme] || 1),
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
      let r = v;
      if (e.type === "requete") {
        occupe = true; dire("", "⏳ Le registre s'ouvre…");
        try { r = await API.executer(base, v); }
        catch (x) { return dire("doute", "📡 Le registre est hors de portée : exécuter du SQL demande une connexion Internet. Ta place est gardée, réessaie dans un instant."); }
        finally { occupe = false; }
        resultat.replaceChildren(...(r.lignes ? [tableau({ titre: "Ce que ton ordre affiche", colonnes: r.colonnes, lignes: r.lignes.slice(0, 30) })] : []));
      }
      const [ok, message] = juger(e, r);
      if (Z.marquer) Z.marquer(choix, ok);
      if (!ok) { if (!vue) boutons.append(voir); return dire("doute", "<strong>Pas encore.</strong> " + message); }          // la solution n'existe qu'après un essai
      Z.figer(); boutons.remove(); aides.remove(); trouver();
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
    b.append(el("div", "q", lisible(e.demande)), ...(e.tables ? [p("jeu-tables", "Dans le registre : <code>" + e.tables + "</code>")] : []), ...(e.compare ? [tableau(e.compare)] : []), ...(e.montre ? [programme(e.montre.join("\n"))] : []), ...Z.zone, boutons, resultat, retour, aides);
    return [p("jeu-recit", e.recit), b];
  }

  /* L'épisode entier : une entrée, ses étapes, une fin. « gagne » prévient la leçon. */
  function poser(jeu, cours, n, gagne) {
    const cle = "jeu-" + cours + "-" + n, etat = Object.assign({ e: 0 }, Carnet.lire(cle, {})), garder = () => Carnet.ecrire(cle, etat), N = jeu.etapes.length;
    const s = el("section", "card ecran jeu"), tete = el("header"), carnet = el("div", "jeu-carnet"), corps = el("div", "jeu-corps");
    tete.innerHTML = '<div class="jeu-ciel" data-decor="' + jeu.decor + '"><svg class="paysage" viewBox="0 0 640 170" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">' + DECORS[jeu.decor] + "</svg></div>" + TISON + '<p>' + jeu.livre + ", épisode " + n + '</p><h2 tabindex="-1">' + jeu.titre + '</h2><p class="jeu-feux" role="img"></p>';
    s.append(tete, carnet, corps); corps.tabIndex = -1;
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
    const entree = () => (humeur("entree"), [...(jeu.avant ? [p("jeu-avant", "<strong>Précédemment.</strong> " + jeu.avant)] : []), p("jeu-recit", jeu.debut), p("jeu-but", "🎯 " + jeu.but), bouton("check jeu-suite", "Entrer dans l'histoire", () => montrer(courante(), true))]);
    const courante = () => (humeur(""), etape(jeu.etapes[etat.e], jeu.base, humeur, () => {
      const premiere = ++etat.e === N && !etat.gagne;
      if (premiere) etat.gagne = Carnet.jour();
      garder(); noter();
      if (premiere) Carnet.gagner(10);                                                        // une seule fois : rejouer ne rapporte rien
      if (etat.e === N) gagne(s);
    }, () => montrer(etat.e < N ? courante() : fin(), true)));
    function fin() {
      humeur("fin");
      const suivant = (CATALOGUE[cours][4] || []).find(k => k > n), actions = el("div", "etiquettes"), f = [p("jeu-recit", jeu.fin), p("jeu-suivre", jeu.suite), p("jeu-but", "🎒 " + jeu.acquis)];
      if (suivant) { const a = el("a", "etiquette", "Lire l'épisode " + suivant); a.href = Carnet.fichier(cours, suivant); actions.append(a); }
      else f.push(p("jeu-avant", "La suite de cette histoire n'est pas encore écrite."));
      actions.append(bouton("etiquette jeu-rejouer", "🔄 Rejouer l'épisode", () => { etat.e = 0; garder(); montrer(entree(), true); }));
      return f.concat(actions);
    }
    montrer(etat.e >= N ? fin() : etat.e ? courante() : entree());
    if (etat.gagne) s.dataset.fait = "1";
    return s;
  }

  const API = { SQLJS, DECORS, juger, solution, executer, poser };
  return API;
})();
if (typeof module !== "undefined") module.exports = Jeu;
