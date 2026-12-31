/* Un petit tableau de cartes, pour apprendre Trello et Jira avec les doigts : la théorie le dessine (« figure »),
   la pratique le donne à manipuler (« poser »). Rien n'est envoyé, aucun compte n'est demandé. Ce n'est ni Trello ni Jira :
   c'est le même geste, et la page sait dire s'il est fait.
   1. l'état et les gestes, sans écran : _verify.js y rejoue chaque corrigé      2. l'automatisation
   3. la recherche      4. l'écran
   Le format des textes est décrit dans _regles-ajout.md, « Un tableau à manipuler ». */
var Tableau = (function () {
  "use strict";

  /* ---------- 1. l'état et les gestes ---------- */
  const TEINTES = { vert: 150, jaune: 95, orange: 60, rouge: 25, violet: 300, bleu: 262, ciel: 222, citron: 125, rose: 350, gris: 0 };
  const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  const iso = s => { const [j, m] = s.split("/"); return "2027-" + m.padStart(2, "0") + "-" + j.padStart(2, "0"); };
  const clair = d => +d.slice(8) + " " + MOIS[d.slice(5, 7) - 1];
  const plusTard = (d, n) => new Date(Date.parse(d + "T12:00Z") + n * 864e5).toISOString().slice(0, 10);
  const stop = quoi => { throw new Error(quoi); };

  const neuve = (nom, cle = "") => ({ cle, nom, desc: "", etiquettes: [], membres: [], debut: "", echeance: "", finie: false, checklists: [], pieces: [], commentaires: [], champs: {}, couverture: "" });
  /* « Louer la salle | rouge Urgent | @Inès | !12/03 | ☐ Appeler; ☑ Visiter | = une description | Priorité : Haute » */
  function carte(ligne) {
    const [tete, ...traits] = ligne.split(/\s+\|\s+/), m = tete.match(/^([A-Z]+-\d+) (.+)$/), c = m ? neuve(m[2], m[1]) : neuve(tete);
    for (const a of traits) {
      const d = a.match(/^([!>])(\d+\/\d+)( ✓)?$/), k = a.match(/^(?:([^☐☑:]+) : )?([☐☑].*)$/), f = a.match(/^([^:]+) : (.+)$/);
      if (d) { c[d[1] === "!" ? "echeance" : "debut"] = iso(d[2]); c.finie = c.finie || !!d[3]; }
      else if (a === "✓") c.finie = true;
      else if (a[0] === "@") c.membres.push(...a.split("@").slice(1).map(x => x.trim()));
      else if (k) c.checklists.push({ nom: k[1] || "Checklist", points: k[2].split(/\s*;\s*/).map(x => [x.slice(1).trim(), x[0] === "☑"]) });
      else if (a[0] === "=") c.desc = a.slice(1).trim();
      else if (a[0] === "«") c.commentaires.push(a.slice(1, -1).trim());
      else if (a.startsWith("📎")) c.pieces.push(a.slice(2).trim());
      else if (a.startsWith("🎨")) c.couverture = a.slice(2).trim();
      else if (a.split(" ")[0] in TEINTES) c.etiquettes.push(a);
      else if (f) c.champs[f[1]] = f[2];
      else stop("trait inconnu, « " + a + " »");
    }
    return c;
  }
  function lire(texte, plus = {}) {
    const t = Object.assign({ jour: "2027-03-10", cle: "", dernier: 0, etiquettes: [], membres: [], champs: {}, transitions: null, regles: [] }, JSON.parse(JSON.stringify(plus)), { listes: [], archives: [], journal: [] });
    texte.split("\n").map(l => l.trim()).filter(Boolean).forEach(l => {
      const m = l.match(/^# (.+?)(?: \(max (\d+)\)| (\(en cours\)))?$/);
      if (m) t.listes.push(Object.assign({ nom: m[1], max: +m[2] || 0, cartes: [] }, m[3] && { ouvert: true })); else t.listes[t.listes.length - 1].cartes.push(carte(l));
    });
    const z = t.listes.findIndex(l => l.nom.startsWith("🗄")); if (z >= 0) { const [l] = t.listes.splice(z, 1); t.archives = l.cartes; l.cartes.forEach(c => { c.venait = l.nom.slice(2).trim(); }); }      // « # 🗄 À faire » : archivées avant le début
    const reunir = (dites, vues) => [...new Set(dites.concat(vues))];
    t.etiquettes = reunir(t.etiquettes, toutes(t).flatMap(c => c.etiquettes)); t.membres = reunir(t.membres, toutes(t).flatMap(c => c.membres));
    toutes(t).forEach(c => { const m = c.cle.match(/^(.+)-(\d+)$/); if (m) { t.cle = m[1]; t.dernier = Math.max(t.dernier, +m[2]); } });
    return t;
  }

  const toutes = t => t.listes.flatMap(l => l.cartes);
  const laListe = (t, x) => typeof x === "object" ? x : t.listes.find(l => l.nom === x) || stop("Aucune liste « " + x + " ».");
  const laCarte = (t, x) => typeof x === "object" ? x : [...toutes(t), ...t.archives].find(c => c.nom === x || c.cle === x) || stop("Aucune carte « " + x + " ».");
  const chez = (t, c) => t.listes.find(l => l.cartes.includes(c));
  const lEtiquette = (t, x) => t.etiquettes.find(e => e === x || nomDe(e) === x) || stop("Aucune étiquette « " + x + " ».");
  const nomDe = e => e.split(" ").slice(1).join(" ") || e;
  const points = c => c.checklists.flatMap(k => k.points);
  const retirer = (t, c) => { [...t.listes.map(l => l.cartes), t.archives].forEach(l => { const i = l.indexOf(c); if (i >= 0) l.splice(i, 1); }); };
  const mettre = (l, c, rang) => l.cartes.splice(rang === undefined || rang === null ? l.cartes.length : rang, 0, c);

  /* Chaque geste : la phrase qui l'écrit dans un corrigé, et ce qu'il fait. L'écran et l'automatisation passent par les mêmes. */
  const G = {
    ajouter: [/^Ajouter « (.+) » dans « ([^»]+) »( en haut)?$/, (t, nom, l, haut, type) => { nom = nom.trim() || stop("Il manque un titre."); const c = neuve(nom, t.cle && t.cle + "-" + ++t.dernier); if (type) c.champs.Type = type; l = laListe(t, l); mettre(l, c, haut ? 0 : null); arrive(t, "creee", c, l.nom); return c; }],
    creer: [/^Créer « (.+) », de type (.+?), dans « ([^»]+) »$/, (t, nom, type, l) => faire(t, "ajouter", nom, l, false, type)],
    deplacer: [/^Déplacer « (.+) » vers « ([^»]+) »( en haut)?$/, (t, c, l, haut, rang) => {
      c = laCarte(t, c); l = laListe(t, l); const avant = chez(t, c);
      if (t.transitions && avant !== l && !(t.transitions[avant.nom] || []).includes(l.nom)) stop("Le workflow n'a pas de transition de « " + avant.nom + " » vers « " + l.nom + " ».");
      retirer(t, c); mettre(l, c, haut ? 0 : rang); if (avant !== l) arrive(t, "arrive", c, l.nom);
    }],
    renommer: [/^Renommer « (.+) » en « (.+) »$/, (t, c, nom) => { laCarte(t, c).nom = nom.trim() || stop("Une carte a besoin d'un titre."); }],
    decrire: [/^Décrire « (.+?) » : ([\s\S]+)$/, (t, c, texte) => { laCarte(t, c).desc = texte.trim().replace(/ *⏎ */g, "\n"); }],
    etiqueter: [/^Étiqueter « (.+) » avec « ([^»]+) »$/, (t, c, e) => { c = laCarte(t, c); e = lEtiquette(t, e); if (!c.etiquettes.includes(e)) { c.etiquettes.push(e); arrive(t, "etiquetee", c, nomDe(e)); } }],
    desetiqueter: [/^Retirer l'étiquette « (.+) » de « (.+) »$/, (t, e, c) => { c = laCarte(t, c); e = lEtiquette(t, e); c.etiquettes = c.etiquettes.filter(x => x !== e); }],
    assigner: [/^Assigner « (.+) » à (\S+)$/, (t, c, m) => { c = laCarte(t, c); if (!t.membres.includes(m)) stop(m + " n'est pas membre du tableau."); if (t.cle) c.membres = [m]; else if (!c.membres.includes(m)) c.membres.push(m); }],
    desassigner: [/^Retirer (\S+) de « (.+) »$/, (t, m, c) => { c = laCarte(t, c); c.membres = c.membres.filter(x => x !== m); }],
    echeance: [/^Fixer l'échéance de « (.+) » au (\d+\/\d+)$/, (t, c, d) => { laCarte(t, c).echeance = /\//.test(d) ? iso(d) : d; }],
    debut: [/^Fixer le début de « (.+) » au (\d+\/\d+)$/, (t, c, d) => { laCarte(t, c).debut = /\//.test(d) ? iso(d) : d; }],
    finir: [/^Marquer « (.+) » terminée$/, (t, c, oui = true) => { c = laCarte(t, c); const avant = c.finie; c.finie = !!oui; if (oui && !avant) arrive(t, "finie", c); }],
    checklist: [/^Ajouter la checklist « (.+) » à « (.+) »$/, (t, nom, c) => { laCarte(t, c).checklists.push({ nom: nom.trim() || "Checklist", points: [] }); }],
    point: [/^Ajouter le point « (.+) » à « (.+) »$/, (t, p, c) => { c = laCarte(t, c); p = p.trim() || stop("Un point a besoin d'un texte."); if (!c.checklists.length) stop("Il faut d'abord une checklist."); c.checklists[c.checklists.length - 1].points.push([p, false]); }],
    cocher: [/^Cocher « (.+) » dans « (.+) »$/, (t, p, c, oui = true) => { c = laCarte(t, c); const x = points(c).find(y => y === p || y[0] === p) || stop("Aucun point « " + p + " »."); x[1] = !!oui; if (oui && points(c).every(y => y[1])) arrive(t, "cochee", c); }],
    commenter: [/^Commenter « (.+?) » : ([\s\S]+)$/, (t, c, texte) => { laCarte(t, c).commentaires.push(texte.trim() || stop("Un commentaire a besoin d'un texte.")); }],
    joindre: [/^Joindre « (.+) » à « (.+) »$/, (t, p, c) => { laCarte(t, c).pieces.push(p.trim() || stop("Colle une adresse, ou écris le nom d'un fichier.")); }],
    couvrir: [/^Donner à « (.+) » une couverture (\S+)$/, (t, c, teinte) => { laCarte(t, c).couverture = teinte; }],
    champ: [/^Régler « ([^»]+) » de « (.+) » sur « (.+) »$/, (t, nom, c, v) => { c = laCarte(t, c); const avant = c.champs[nom]; if (v) c.champs[nom] = v; else delete c.champs[nom]; if (v !== avant) arrive(t, "champ", c, nom); }],
    copier: [/^Copier « (.+) » en « (.+) » dans « ([^»]+) »$/, (t, c, nom, l) => { const n = Object.assign(JSON.parse(JSON.stringify(laCarte(t, c))), { nom, cle: t.cle && t.cle + "-" + ++t.dernier }); l = laListe(t, l); mettre(l, n); arrive(t, "creee", n, l.nom); return n; }],
    archiver: [/^Archiver « (.+) »$/, (t, c) => { c = laCarte(t, c); c.venait = (chez(t, c) || {}).nom; retirer(t, c); t.archives.push(c); }],
    restaurer: [/^Restaurer « (.+) »$/, (t, c) => { c = laCarte(t, c); retirer(t, c); mettre(t.listes.find(l => l.nom === c.venait) || t.listes[0], c); }],
    presser: [/^Presser « (.+) » sur « (.+) »$/, (t, nom, c) => { arrive(t, "bouton", laCarte(t, c), nom); }],
    nouvelleListe: [/^Ajouter la liste « (.+) »$/, (t, nom) => { nom = nom.trim() || stop("Une liste a besoin d'un nom."); t.listes.push({ nom, max: 0, cartes: [] }); }],
    renommerListe: [/^Renommer la liste « (.+) » en « (.+) »$/, (t, l, nom) => { laListe(t, l).nom = nom.trim() || stop("Une liste a besoin d'un nom."); }],
    placerListe: [/^Placer la liste « (.+) » en position (\d+)$/, (t, l, rang) => { l = laListe(t, l); t.listes.splice(t.listes.indexOf(l), 1); t.listes.splice(rang - 1, 0, l); }],
    archiverListe: [/^Archiver la liste « (.+) »$/, (t, l) => { t.listes.splice(t.listes.indexOf(laListe(t, l)), 1); }],
    limiter: [/^Limiter « (.+) » à (\d+)$/, (t, l, max) => { laListe(t, l).max = +max; }],
    demarrer: [/^Démarrer « (.+) »$/, (t, l) => { l = laListe(t, l); if (t.listes.some(x => x.ouvert)) stop("Un sprint est déjà en cours : termine-le d'abord."); if (!l.cartes.length) stop("Un sprint vide ne démarre pas : ajoute-lui des tickets."); l.ouvert = true; }],
    terminer: [/^Terminer « (.+) », le reste vers « (.+) »$/, (t, l, vers) => { l = laListe(t, l); vers = laListe(t, vers); if (!l.ouvert) stop("Ce sprint n'est pas en cours."); l.cartes.filter(c => c.champs["État"] !== "Terminé").forEach(c => { retirer(t, c); mettre(vers, c); }); l.ouvert = false; l.fini = true; }]
  };
  const faire = (t, geste, ...quoi) => G[geste][1](t, ...quoi);
  /* Un corrigé, une ligne par geste. */
  const jouer = (t, texte) => { texte.split("\n").map(l => l.trim()).filter(Boolean).forEach(l => { const g = Object.keys(G).reverse().find(k => G[k][0].test(l)) || stop("geste inconnu, « " + l + " »"); faire(t, g, ...l.match(G[g][0]).slice(1)); }); return t; };

  /* Ce que les objectifs d'un exercice peuvent demander : t.ou("Affiche") === "En cours". Une carte absente n'arrête rien. */
  const vue = t => ({
    ou: n => { const c = toutes(t).find(x => x.nom === n || x.cle === n); return c ? chez(t, c).nom : ""; }, carte: n => toutes(t).find(x => x.nom === n || x.cle === n) || neuve(""),
    dans: n => { const l = t.listes.find(x => x.nom === n); return l ? l.cartes.map(c => c.nom) : []; }, liste: n => t.listes.find(l => l.nom === n) || { cartes: [], max: 0 }, listes: t.listes.map(l => l.nom), cartes: toutes(t), archives: t.archives.map(c => c.nom),
    etiquettes: n => vue(t).carte(n).etiquettes.map(nomDe), points: n => points(vue(t).carte(n)), journal: t.journal
  });
  const juger = (but, t) => but.map(([dit, vrai]) => { let ok = false; try { ok = !!vrai(vue(t)); } catch (e) { /* rien à cet endroit : pas fait */ } return [dit, ok]; });

  /* ---------- 2. l'automatisation : quand…, alors… ---------- */
  const QUAND = {                                                 // « pour Trello | pour Jira »
    arrive: ["une carte arrive dans la liste|un ticket passe à l'état", "liste"], creee: ["une carte est créée dans la liste|un ticket est créé dans l'état", "liste"], etiquetee: ["une carte reçoit l'étiquette|un ticket reçoit l'étiquette", "etiquette"],
    cochee: ["tous les points d'une carte sont cochés"], finie: ["une carte est marquée terminée"], champ: ["un champ change|un ticket change de valeur pour le champ", "champ"], bouton: ["on appuie sur le bouton de la carte", "texte"]
  };
  const ALORS = {
    deplacer: ["déplacer la carte dans|faire passer le ticket à l'état", "liste"], finir: ["marquer la carte terminée"], etiqueter: ["ajouter l'étiquette", "etiquette"], desetiqueter: ["retirer l'étiquette", "etiquette", (t, c, x) => faire(t, "desetiqueter", x, c)],
    assigner: ["ajouter le membre|assigner le ticket à", "membre"], echeance: ["fixer l'échéance dans (jours)", "nombre", (t, c, x) => { c.echeance = plusTard(t.jour, +x); }], cocherTout: ["cocher tous les points", "", (t, c) => points(c).forEach(p => { p[1] = true; })],
    checklist: ["ajouter la checklist", "texte", (t, c, x) => faire(t, "checklist", x, c)], commenter: ["écrire le commentaire", "texte"], archiver: ["archiver la carte"], priorite: ["régler la priorité sur", "priorite", (t, c, x) => faire(t, "champ", "Priorité", c, x)]
  };
  const mots = (table, quoi, t) => { const l = table[quoi][0].split("|"); return l[t && t.cle ? l.length - 1 : 0]; }, phrase = (table, [quoi, avec], t) => mots(table, quoi, t) + (avec ? " « " + avec + " »" : "");
  const vide = v => v === undefined || v === null || v === "";
  function arrive(t, quoi, c, avec = "") {                         // une règle n'en réveille pas une autre : on sait toujours pourquoi une carte a bougé
    if (t.occupe) return;
    t.regles.filter(r => r.quand[0] === quoi && (vide(r.quand[1]) || r.quand[1] === avec) && (!r.si || c.champs[r.si[0]] === r.si[1] || c.etiquettes.map(nomDe).includes(r.si[1]))).forEach(r => {
      t.occupe = true;
      try { r.alors.forEach(([g, x]) => ALORS[g][2] ? ALORS[g][2](t, c, x) : faire(t, g, c, ...(vide(x) ? [] : [x]))); t.journal.push("« " + c.nom + " » : " + r.alors.map(a => phrase(ALORS, a, t)).join(", ")); }
      catch (e) { t.journal.push("« " + c.nom + " » : la règle s'arrête. " + e.message); }
      finally { delete t.occupe; }
    });
  }
  /* Une règle écrite : « Quand une carte arrive dans la liste « Terminé » : marquer la carte terminée ; archiver la carte » */
  function regle(texte) {
    const lireUn = (table, s) => { for (const k in table) for (const m of table[k][0].split("|")) { if (s === m) return [k, ""]; if (table[k][1] && s.startsWith(m + " « ") && s.endsWith(" »")) return [k, s.slice(m.length + 3, -2)]; } return stop("règle illisible, « " + s + " »"); };
    const [, quand, si, alors] = texte.trim().match(/^Quand (.+?)(?:, si (.+? = [^:]+?))? : (.+)$/) || stop("règle illisible, « " + texte + " »");
    return { quand: lireUn(QUAND, quand), si: si ? si.split(" = ") : null, alors: alors.split(" ; ").map(s => lireUn(ALORS, s)) };
  }

  /* Un workflow écrit, un passage par ligne : « En revue > Terminé : Malik » (lui seul), « En revue > En cours : commentaire » (il en faut un),
     « * > Annulé » (depuis partout). peut("Tom", "À faire > En cours > En revue", "commentaire") suit un chemin, texte() en fait un tableau à dessiner. */
  function workflow(texte, etats) {
    const nomme = s => etats.find(e => nu(e) === nu(s)) || stop("« " + s + " » n'est pas un état ici. Tu as : " + etats.join(", ") + ".");
    const l = texte.split("\n").map(s => s.trim()).filter(Boolean).map(s => { const m = s.match(/^(.+?)\s*(?:->|>|→)\s*([^:>]+?)\s*(?::\s*(.+))?$/) || stop("« " + s + " » ne se lit pas. Écris un passage par ligne : État > État."); return { de: m[1] === "*" ? "*" : nomme(m[1]), vers: nomme(m[2]), regle: (m[3] || "").trim() }; });
    const suite = e => l.filter(p => p.vers !== e && (p.de === e || p.de === "*")), ok = (p, qui, avec) => !p.regle || nu(p.regle) === nu(qui) || nu(avec).includes(nu(p.regle));
    return { passages: l, suite: e => suite(e).map(p => p.vers), peut: (qui, chemin, avec = "") => { const c = chemin.split(" > "); return c.slice(1).every((v, i) => suite(c[i]).some(p => p.vers === v && ok(p, qui, avec))); }, texte: () => etats.map(e => "# " + e + "\n" + suite(e).map(p => "→ " + p.vers + (p.regle ? " (" + p.regle + ")" : "")).join("\n")).join("\n") };
  }

  /* ---------- 3. la recherche de Trello : ses opérateurs, en anglais comme là-bas ---------- */
  const nu = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  function chercher(t, requete, moi = "Toi") {
    const mots = requete.match(/-?(?:[\w]+:|[@#])?(?:"[^"]*"|[^\s"]+)/g) || [], tri = [];
    const jours = c => (Date.parse(c.echeance) - Date.parse(t.jour)) / 864e5, delai = { day: 1, week: 7, month: 28 }, dans = (texte, x) => nu(texte).includes(x);
    const [tableau, nomListe] = [c => (chez(t, c) || { nom: c.venait || "" }).nom.split(" / ")[0], c => (chez(t, c) || { nom: c.venait || "" }).nom.split(" / ").pop()];
    const TESTS = {
      member: (c, x) => c.membres.some(m => nu(m) === (x === "me" ? nu(moi) : x)), label: (c, x) => c.etiquettes.some(e => nu(nomDe(e)) === x || nu(e.split(" ")[0]) === ({ green: "vert", yellow: "jaune", red: "rouge", purple: "violet", blue: "bleu", pink: "rose", sky: "ciel", lime: "citron", black: "gris" }[x] || x)),
      list: (c, x) => dans(nomListe(c), x), board: (c, x) => dans(tableau(c), x), name: (c, x) => dans(c.nom, x), description: (c, x) => dans(c.desc, x), comment: (c, x) => c.commentaires.some(y => dans(y, x)), checklist: (c, x) => c.checklists.some(k => dans(k.nom, x) || k.points.some(p => dans(p[0], x))),
      has: (c, x) => ({ attachments: c.pieces.length, description: c.desc, cover: c.couverture, members: c.membres.length, stickers: 0 })[x], is: (c, x) => ({ open: !t.archives.includes(c), archived: t.archives.includes(c) })[x],
      due: (c, x) => c.echeance && (x === "complete" ? c.finie : x === "incomplete" ? !c.finie : x === "overdue" ? !c.finie && jours(c) < 0 : jours(c) >= 0 && jours(c) <= (delai[x] || +x))
    };
    const VALEURS = { has: "attachments description cover members stickers", is: "open archived", due: "day week month overdue complete incomplete", sort: "due -due" };
    const filtres = mots.map(m => {
      const non = m[0] === "-" && m.length > 1, [, op, reste] = (non ? m.slice(1) : m).match(/^(\w+:|[@#])?([\s\S]*)$/), x = nu(reste.replace(/"/g, "")), k = op === "@" ? "member" : op === "#" ? "label" : op ? op.slice(0, -1).toLowerCase() : "";
      if (k && !TESTS[k] && k !== "sort") stop("« " + op + " » n'est pas un opérateur de Trello.");
      if (k && !x) stop("Il manque quelque chose après « " + op + " » : l'opérateur et sa valeur se touchent, sans espace.");
      if (VALEURS[k] && !VALEURS[k].split(" ").includes(x) && !(k === "due" && /^\d+$/.test(x))) stop("« " + op + " » n'accepte pas « " + reste + " ». Essaie : " + VALEURS[k].split(" ").join(", ") + (k === "due" ? ", ou un nombre de jours." : "."));
      if (k === "sort") { tri.push(x); return () => true; }
      const test = k ? c => TESTS[k](c, x) : c => [c.nom, c.desc, ...c.commentaires, ...c.checklists.flatMap(l => [l.nom, ...l.points.map(p => p[0])])].some(y => dans(y, x));
      return c => !!test(c) !== non;
    });
    const l = [...toutes(t), ...t.archives].filter(c => filtres.every(f => f(c)));
    if (tri.length) l.sort((a, b) => (tri[0][0] === "-" ? -1 : 1) * (a.echeance || "9").localeCompare(b.echeance || "9"));
    return l;
  }

  /* ---------- 4. l'écran ---------- */
  const el = (nom, classe, contenu) => { const e = document.createElement(nom); if (classe) e.className = classe; if (contenu !== undefined) e.innerHTML = contenu; return e; };
  const net = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const etiquette = e => '<span class="tb-et" style="--h:' + TEINTES[e.split(" ")[0]] + '">' + net(nomDe(e)) + "</span>";
  const portrait = m => '<span class="tb-qui" title="' + net(m) + '" style="--h:' + [...m].reduce((n, l) => n * 7 + l.charCodeAt(0), 3) % 360 + '">' + net(m.slice(0, 2)) + "</span>";
  const SIGNES = { Epic: "🟪", Story: "🟩", "Tâche": "🟦", Bug: "🟥", "Sous-tâche": "🔹", Highest: "⏫", High: "🔼", Medium: "=", Low: "🔽", Lowest: "⏬" };
  function interieur(t, c) {
    const p = points(c), retard = c.echeance && !c.finie && c.echeance < t.jour, presse = c.echeance && c.echeance <= plusTard(t.jour, 1), { Type, "Priorité": priorite, Points, ...autres } = c.champs, dates = c.echeance ? (c.debut ? clair(c.debut) + " – " : "") + clair(c.echeance) : c.debut ? "dès le " + clair(c.debut) : "";
    const reperes = [Type && (SIGNES[Type] || "") + " " + net(Type), priorite && (SIGNES[priorite] || "") + " " + net(priorite), Points && '<b class="tb-pts">' + net(Points) + "</b>", dates && '<span class="' + (c.finie ? "tb-fini" : retard ? "tb-retard" : presse ? "tb-presse" : "") + '">🕒 ' + dates + (c.finie ? " ✓" : retard ? " en retard" : "") + "</span>",
      !dates && c.finie && '<span class="tb-fini">✓ terminée</span>', c.desc && "≡", c.pieces.length && "📎 " + c.pieces.length, c.commentaires.length && "💬 " + c.commentaires.length, p.length && "☑ " + p.filter(x => x[1]).length + "/" + p.length, ...Object.entries(autres).map(([k, v]) => net(k) + " : " + net(v))].filter(Boolean);
    return (c.couverture ? '<span class="tb-couv" style="--h:' + TEINTES[c.couverture] + '"></span>' : "") + (c.etiquettes.length ? "<span>" + c.etiquettes.map(etiquette).join(" ") + "</span>" : "") + "<strong>" + (c.cle ? "<small>" + c.cle + "</small> " : "") + net(c.nom) + "</strong>" +
      (reperes.length || c.membres.length ? '<span class="tb-reperes">' + reperes.map(r => "<span>" + r + "</span>").join("") + c.membres.map(portrait).join("") + "</span>" : "");
  }
  const tete = l => l.nom.split(" / ").map((n, i, t) => i < t.length - 1 ? "<small>" + net(n) + " · </small>" : net(n)).join("") + " <small>" + l.cartes.length + (l.max ? " / " + l.max + " max" : "") + "</small>" + (l.ouvert ? ' <small class="tb-fini">en cours</small>' : l.fini ? " <small>terminé</small>" : "");

  /* Dans la théorie : le texte d'une boîte « tb-texte » devient un tableau dessiné. */
  function figure(boite) {
    const t = lire(boite.textContent), b = el("div", "tb-listes"); boite.className = "tb fige"; boite.replaceChildren(b);
    t.listes.forEach(l => { const s = el("div", "tb-liste" + (l.max && l.cartes.length > l.max ? " trop" : "")); s.append(el("p", "tb-nom", tete(l)), ...l.cartes.map(c => el("div", "tb-carte", interieur(t, c)))); b.append(s); });
  }

  /* Dans la pratique : x = { depart, outils, but, regles, essais… }. Rend { zone, etat(), regles(), remettre() }. */
  function poser(x) {
    const plus = x.plus || {}, outils = (x.outils || "deplacer").split(" "), a = o => outils.includes(o); let t, ouverte = null, gauche = 0;
    const zone = el("div", "tb"), boite = el("div", "tb-listes"), fiche = el("div", "tb-fiche"), dit = el("p", "tb-dit"); dit.setAttribute("role", "status"); zone.append(boite, dit, fiche);
    const constructeur = x.essais && atelier(x, () => t);
    const essayer = (f, garder) => { const n = t.journal.length; try { f(); dit.textContent = t.journal.length > n ? "⚡ " + t.journal.slice(n).join(" — ") : ""; dit.className = "tb-dit"; } catch (e) { dit.textContent = "🚫 " + e.message; dit.className = "tb-dit non"; } peindre(garder); };
    const b = (texte, f, o = {}) => { const e = el("button", "tb-b" + (o.pris ? " pris" : ""), texte); e.type = "button"; e.dataset.f = o.f || e.textContent; if (o.pris !== undefined) e.setAttribute("aria-pressed", o.pris); if (o.nom) e.setAttribute("aria-label", o.nom); e.disabled = !!o.non; e.addEventListener("click", f); return e; };
    const saisie = (nom, aide, f, type = "text") => { const z = el("form", "tb-saisie"), i = el("input"); i.type = type; i.placeholder = aide; i.setAttribute("aria-label", nom); i.dataset.f = nom; z.append(i, b(nom, () => { }, { f: "ok " + nom })); z.lastChild.type = "submit"; z.addEventListener("submit", e => { e.preventDefault(); const v = i.value.replace(/[‘’]/g, "'"); i.value = ""; f(v); }); return z; };       // le clavier d'un téléphone courbe les apostrophes
    const rang = (nom, ...quoi) => { const r = el("div", "tb-rang"); r.append(el("span", "tb-quoi", nom), ...quoi); return r; };
    const agir = (g, ...quoi) => essayer(() => faire(t, g, ...quoi));

    function peindre(garder) {
      const foyer = document.activeElement && zone.contains(document.activeElement) && document.activeElement.dataset.f; gauche = boite.scrollLeft;
      boite.replaceChildren(...t.listes.map((l, i) => {
        const s = el("section", "tb-liste" + (l.max && l.cartes.length > l.max ? " trop" : "")), h = a("liste") ? b(tete(l), () => ouvrir(l), { f: "liste " + i, pris: ouverte === l }) : el("p", "tb-nom", tete(l)); h.classList.add("tb-nom");
        s.append(h, ...l.cartes.map(c => {
          const k = b(interieur(t, c), () => ouvrir(c), { f: "carte " + c.nom + i }); k.className = "tb-carte" + (ouverte === c ? " ouverte" : ""); k.setAttribute("aria-expanded", ouverte === c);
          if (a("deplacer")) { k.draggable = true; k.addEventListener("dragstart", e => { zone.tenue = c; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", c.nom); }); }
          return k;
        }));
        if (a("ajouter")) {
          const z = saisie("Ajouter", t.cle ? "+ un ticket" : "+ une carte", v => essayer(() => { faire(t, "ajouter", v, l, false, y && y.value); })), y = t.champs.Type && el("select");
          if (y) { y.setAttribute("aria-label", "Type"); y.dataset.f = "type" + i; t.champs.Type.forEach(v => y.append(new Option(v, v))); z.prepend(y); }
          z.querySelector("input").setAttribute("aria-label", "Ajouter dans « " + l.nom.split(" / ").pop() + " »"); s.append(z);
        }
        s.lastChild.querySelectorAll("[data-f]").forEach(e => { if (/^(ok )?Ajouter$/.test(e.dataset.f)) e.dataset.f += i; });
        s.addEventListener("dragover", e => { if (zone.tenue) e.preventDefault(); });
        s.addEventListener("drop", e => { const c = zone.tenue; if (!c) return; e.preventDefault(); zone.tenue = null; const r = [...s.querySelectorAll(".tb-carte")].filter((k, j) => l.cartes[j] !== c).findIndex(k => e.clientY < k.getBoundingClientRect().top + k.offsetHeight / 2); agir("deplacer", c, l, false, r < 0 ? undefined : r); });
        return s;
      }));
      if (a("liste")) { const s = el("section", "tb-liste neuve"); s.append(saisie("Ajouter une liste", t.cle ? "+ une colonne" : "+ une liste", v => agir("nouvelleListe", v))); boite.append(s); }
      boite.scrollLeft = gauche;
      if (!garder) peindreFiche();
      if (foyer && !garder) { const e = [...zone.querySelectorAll("[data-f]")].find(y => y.dataset.f === foyer); if (e) e.focus({ preventScroll: true }); }
    }
    function ouvrir(quoi) { ouverte = ouverte === quoi ? null : quoi; dit.textContent = ""; peindre(); if (ouverte) fiche.scrollIntoView({ block: "nearest" }); }

    function peindreFiche() {
      const c = ouverte; fiche.replaceChildren(); fiche.hidden = !c && !(a("archiver") && t.archives.length);
      if (a("archiver") && t.archives.length && !c) fiche.append(rang("🗄 Archives", ...t.archives.map(y => b("↩ " + net(y.nom), () => agir("restaurer", y), { nom: "Restaurer « " + y.nom + " »" }))));
      if (!c) return;
      const h = el("p", "tb-titre", (c.cartes ? (t.cle ? "Colonne « " : "Liste « ") : (c.cle ? c.cle + " " : "") + "« ") + net(c.nom) + " »"); h.append(b("Fermer", () => ouvrir(c))); fiche.append(h);
      if (c.cartes) {
        const i = t.listes.indexOf(c);
        fiche.append(saisie("Renommer", c.nom, v => agir("renommerListe", c, v)), rang("Place", b("←", () => agir("placerListe", c, i), { non: !i, nom: "Vers la gauche" }), b("→", () => agir("placerListe", c, i + 2), { non: i === t.listes.length - 1, nom: "Vers la droite" }), b("🗄 " + (t.cle ? "Supprimer la colonne" : "Archiver la liste"), () => { ouverte = null; agir("archiverListe", c); })));
        if (a("limiter")) fiche.append(saisie("Limiter", "nombre de " + (t.cle ? "tickets" : "cartes") + " au plus", v => agir("limiter", c, v), "number"));
        if (a("demarrer")) fiche.append(rang("Sprint", ...(c.ouvert ? t.listes.filter(y => y !== c).map(y => b("■ Terminer, le reste vers " + net(y.nom), () => { ouverte = null; agir("terminer", c, y); })) : [b("▶ Démarrer", () => agir("demarrer", c), { non: c.fini })])));
        return;
      }
      const l = chez(t, c), i = l.cartes.indexOf(c), blocs = [];
      if (a("deplacer")) blocs.push(rang(t.transitions ? "État" : "Déplacer", ...t.listes.map(y => b(net(y.nom.split(" / ").join(" : ")), () => agir("deplacer", c, y), { pris: y === l, non: y === l })), b("↑", () => agir("deplacer", c, l, false, i - 1), { non: !i, nom: "Monter" }), b("↓", () => agir("deplacer", c, l, false, i + 1), { non: i === l.cartes.length - 1, nom: "Descendre" })));
      if (a("renommer")) blocs.push(saisie("Renommer", c.nom, v => agir("renommer", c, v)));
      if (a("etiquettes")) blocs.push(rang("Étiquettes", ...t.etiquettes.map(e => b(etiquette(e), () => c.etiquettes.includes(e) ? agir("desetiqueter", e, c) : agir("etiqueter", c, e), { pris: c.etiquettes.includes(e), f: "étiquette " + e }))));
      if (a("membres")) blocs.push(rang(t.cle ? "Assigné à" : "Membres", ...t.membres.map(m => b(portrait(m) + " " + net(m), () => c.membres.includes(m) ? agir("desassigner", m, c) : agir("assigner", c, m), { pris: c.membres.includes(m), f: "membre " + m }))));
      Object.entries(t.champs).forEach(([nom, choix]) => {
        const s = el("select"); s.setAttribute("aria-label", nom); s.dataset.f = "champ " + nom; s.append(new Option("—", "")); [].concat(choix === "ticket" ? toutes(t).filter(y => y !== c).map(y => y.cle) : choix).forEach(v => s.append(new Option(choix === "ticket" ? v + " " + laCarte(t, v).nom : v, v))); s.value = c.champs[nom] || "";
        s.addEventListener("change", () => agir("champ", nom, c, s.value)); blocs.push(rang(nom, s));
      });
      if (a("dates")) {
        const date = (nom, g) => { const d = el("input"); d.type = "date"; d.value = c[g]; d.min = "2027-01-01"; d.max = "2027-12-31"; d.setAttribute("aria-label", nom); d.dataset.f = g; d.addEventListener("change", () => { if (!d.value || d.value.startsWith("2027-")) agir(g, c, d.value); }); const z = el("label", "tb-date", nom + " "); z.append(d); return z; };
        blocs.push(rang("Dates", date("Début", "debut"), date("Échéance", "echeance"), b("✓ Terminée", () => agir("finir", c, !c.finie), { pris: c.finie })));
      }
      if (a("checklist")) {
        c.checklists.forEach((k, j) => blocs.push(rang("☑ " + net(k.nom), ...k.points.map((p, n) => { const z = el("label", "tb-point"), q = el("input"); q.type = "checkbox"; q.checked = p[1]; q.dataset.f = "point " + j + "." + n; q.addEventListener("change", () => agir("cocher", p, c, q.checked)); z.append(q, " " + p[0]); return z; }))));
        if (c.checklists.length) blocs.push(saisie("Ajouter un point", "un point de plus", v => agir("point", v, c)));
        blocs.push(saisie("Ajouter une checklist", "nom de la checklist", v => agir("checklist", v, c)));
      }
      if (a("decrire")) { const z = el("textarea", "tb-desc"); z.value = c.desc; z.placeholder = "Une description…"; z.setAttribute("aria-label", "Description"); z.dataset.f = "description"; z.addEventListener("input", () => { c.desc = z.value; peindre(true); }); blocs.push(rang("Description", z)); }
      if (a("couvrir")) blocs.push(rang("Couverture", ...["vert", "jaune", "rouge", "bleu", "violet"].map(k => b('<span class="tb-et" style="--h:' + TEINTES[k] + '">' + k + "</span>", () => agir("couvrir", c, c.couverture === k ? "" : k), { pris: c.couverture === k, f: "couverture " + k }))));
      if (a("joindre")) blocs.push(...(c.pieces.length ? [rang("📎", ...c.pieces.map(p => el("span", "", net(p))))] : []), saisie("Joindre", "une adresse, ou un nom de fichier", v => agir("joindre", v, c)));
      if (a("commenter")) blocs.push(...(c.commentaires.length ? [rang("💬", ...c.commentaires.map(m => el("span", "tb-mot", net(m))))] : []), saisie("Commenter", "écrire un commentaire…", v => agir("commenter", c, v)));
      if (a("copier")) blocs.push(saisie("Copier", "titre de la copie", v => agir("copier", c, v || c.nom, l)));
      (constructeur ? constructeur.regles() : t.regles).filter(r => r.quand[0] === "bouton" && r.quand[1]).forEach(r => blocs.push(rang("⚡", b(net(r.quand[1]), () => agir("presser", r.quand[1], c)))));
      if (a("archiver")) blocs.push(rang("Ranger", b("🗄 Archiver", () => { ouverte = null; agir("archiver", c); })));
      fiche.append(...blocs);
    }

    const remettre = () => { t = lire(x.depart, plus); if (constructeur) t.regles = constructeur.regles(); ouverte = null; dit.textContent = ""; peindre(); };
    if (constructeur) { zone.prepend(constructeur.zone); constructeur.quand(() => { t.regles = constructeur.regles(); peindre(); }); }
    remettre();
    return { zone, remettre, etat: () => t, regles: () => constructeur.regles(), poserRegles: r => constructeur.poser(r) };
  }

  /* L'atelier d'une règle : un déclencheur, une condition si la leçon la connaît, des actions. */
  function atelier(x, etat) {
    const zone = el("fieldset", "tb-regle"), { quand, alors, si } = x.offre; zone.append(el("legend", "", "⚡ Ta règle")); let r = { quand: ["", ""], si: null, alors: [["", ""]] }, change = () => { };
    const choix = (l, v, nom, f) => { const s = el("select"); s.setAttribute("aria-label", nom); s.append(new Option("choisis…", "")); l.forEach(([k, d]) => s.append(new Option(d, k))); s.value = v; s.addEventListener("change", () => { f(s.value); peindre(); change(); }); return s; };
    const complement = (genre, v, nom, f) => {
      if (!genre) return [];
      const t = etat(), l = { liste: () => t.listes.map(y => y.nom), etiquette: () => t.etiquettes.map(nomDe), membre: () => t.membres, champ: () => Object.keys(t.champs), priorite: () => t.champs["Priorité"] || ["Haute", "Moyenne", "Basse"] }[genre];
      if (l) return [choix(l().map(y => [y, y]), v, nom, f)];
      const i = el("input"); i.type = genre === "nombre" ? "number" : "text"; i.value = v; i.setAttribute("aria-label", nom); i.addEventListener("input", () => { f(i.value); change(); }); return [i];
    };
    const ligne = (mot, table, permis, cle, poser, ...plus) => { const z = el("div", "tb-rang"); z.append(el("span", "tb-quoi", mot), choix(permis.map(k => [k, mots(table, k, etat())]), cle[0], mot, v => poser([v, ""])), ...complement(cle[0] && table[cle[0]][1], cle[1], mot + ", précision", v => { cle[1] = v; }), ...plus); return z; };
    const petit = (texte, nom, f) => { const b = el("button", "tb-b", texte); b.type = "button"; b.setAttribute("aria-label", nom); b.addEventListener("click", () => { f(); peindre(); change(); }); return b; };
    function peindre() {
      zone.replaceChildren(zone.firstChild, ligne("Quand", QUAND, quand, r.quand, v => { r.quand = v; }));
      if (si) { const z = el("div", "tb-rang"); z.append(el("span", "tb-quoi", "Si"), choix(si.map(s => [s, s]), r.si ? r.si.join(" = ") : "", "Si", v => { r.si = v ? v.split(" = ") : null; })); zone.append(z); }
      r.alors.forEach((y, i) => zone.append(ligne(i ? "puis" : "Alors", ALORS, alors, y, v => { r.alors[i] = v; }, ...(r.alors.length > 1 ? [petit("✕", "Retirer cette action", () => r.alors.splice(i, 1))] : []))));
      zone.append(petit("+ une action", "Ajouter une action", () => r.alors.push(["", ""])));
    }
    const complete = ([k, v], table) => k && (!table[k][1] || !vide(v));
    setTimeout(peindre);
    return { zone, quand: f => { change = f; }, poser: n => { r = n; peindre(); change(); }, regles: () => complete(r.quand, QUAND) && r.alors.every(y => complete(y, ALORS)) ? [JSON.parse(JSON.stringify(r))] : [] };
  }
  /* Les essais d'une règle : des gestes joués sur un tableau neuf, et ce qu'on doit y voir. */
  const eprouver = (x, regles) => x.essais.map(([dit, gestes, vrai]) => { try { const t = lire(x.depart, x.plus); t.regles = regles; jouer(t, gestes); return [dit, regles.length > 0 && juger([[dit, vrai]], t)[0][1]]; } catch (e) { return [dit, false]; } });

  return { lire, jouer, faire, juger, regle, eprouver, workflow, chercher, figure, poser, interieur, GESTES: G, QUAND, ALORS };
})();
if (typeof module !== "undefined") module.exports = Tableau;
