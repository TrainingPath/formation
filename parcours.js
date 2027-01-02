/* Transforme une leçon en parcours : échauffement, découverte écran par écran, vérification, gammes,
   défi, pratique, jeu quand la leçon en a un, bilan. Les 84 moteurs ne changent pas : ils construisent la page et comptent les
   points comme avant ; ce fichier range leurs blocs en étapes et y ajoute ce qui manque.
   « Voir la leçon sur une seule page » rend la présentation d'origine. */
Carnet.pret(function () {
  "use strict";
  const { el, bouton, texte, net, mots } = Exercices;
  const [, cours, numero] = Carnet.LECON, n = +numero;
  const [icone, nomCours, , total] = CATALOGUE[cours];
  const CLE = cours + "-" + n, fichier = k => Carnet.fichier(cours, k);
  const etat = Object.assign({ q: {} }, Carnet.lire(CLE, {}));             // q : 1 juste du premier coup, 2 juste ensuite, 0 raté
  const garder = () => Carnet.ecrire(CLE, etat);

  const wrap = document.querySelector(".wrap");
  const theorie = wrap.querySelector("section.theory"), exos = theorie.nextElementSibling, defi = wrap.querySelector("section.final");
  const questions = new Map();                                             // boîte du moteur → { id, q }
  const reperer = (section, liste, lettre) => section && [...section.querySelectorAll(".exo")].forEach((b, i) => { const champ = b.querySelector("input[type=text]"); if (champ) Exercices.aide(champ, (liste[i] || {}).ph); questions.set(b, { id: lettre + i, q: liste[i] }); b.querySelector(".feedback").setAttribute("role", "status"); });
  reperer(exos, DAY.exercises, "e"); reperer(defi, DAY.final ? DAY.final.questions : [], "f");
  const carteDe = (id, q, lecon = n) => [cours + "/" + lecon + "/" + id, { q }];

  /* ---------- suivre les réponses, sans toucher au moteur ---------- */
  let silence = false, repondu = () => {};
  wrap.addEventListener("click", e => {
    const b = e.target.closest("button.check") && e.target.closest(".exo"), quoi = questions.get(b);
    if (!quoi || silence || !/done-/.test(b.className) || b.querySelector(".feedback").textContent.startsWith("⚠️")) return;
    const ok = b.classList.contains("done-ok"), avant = etat.q[quoi.id];
    if (ok && !avant) Carnet.gagner(avant === undefined ? 2 : 1);
    if (!ok && avant === undefined) Carnet.ajouterCartes([carteDe(quoi.id, quoi.q)]);
    if (ok || avant === undefined) etat.q[quoi.id] = ok ? (avant === undefined ? 1 : avant || 2) : 0;
    garder(); repondu(b, ok);
  });

  wrap.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.type === "radio") e.target.closest(".exo").querySelector("button.check").click(); });

  /* Les réponses justes d'une visite précédente sont remises en place, par le moteur lui-même. */
  function remettre(toutes) {
    silence = true;
    questions.forEach(({ id, q }, b) => {
      if (!etat.q[id] && !toutes) return;
      const champ = b.querySelector("input[type=text]"), choix = [...b.querySelectorAll("label.opt")];
      if (champ) champ.value = [].concat(q.a)[0];
      else {
        const brut = l => { const c = l.cloneNode(true); c.querySelector("input").remove(); return c.innerHTML.trim(); };
        const bonne = q.type === "vf" ? choix[q.a === true ? 0 : 1] : choix.find(l => brut(l) === el("p", "", q.opts[q.a]).innerHTML.trim());
        if (bonne) bonne.querySelector("input").checked = true;
      }
      b.querySelector("button.check").click();
    });
    silence = false;
  }

  /* ---------- la théorie, écran par écran ---------- */
  const taille = blocs => mots(blocs.map(x => x.textContent).join(" ")).length;
  function decouper() {
    const groupes = [[]];
    [...theorie.childNodes].filter(x => x.tagName !== "H2").forEach(x => {
      if (x.tagName === "H3" && groupes[groupes.length - 1].length) groupes.push([]);
      groupes[groupes.length - 1].push(x);
    });
    const court = g => taille(g) < 60 && !g.some(x => x.tagName === "PRE");
    for (let i = groupes.length - 1; i > 0; i--) if (court(groupes[i]) || (i === 1 && court(groupes[0]))) groupes[i - 1].push(...groupes.splice(i, 1)[0]);
    while (groupes.length > 10) {
      let i = 1; groupes.forEach((g, k) => { if (k && taille(g) + taille(groupes[k - 1]) < taille(groupes[i]) + taille(groupes[i - 1])) i = k; });
      groupes[i - 1].push(...groupes.splice(i, 1)[0]);
    }
    return groupes;
  }

  /* Chaque écran reçoit la question qui lui ressemble le plus, jamais une question sur la suite. */
  function assortir(groupes) {
    const sacs = groupes.map(g => new Set(mots(g.map(x => x.textContent).join(" ")).filter(m => m.length > 2)));
    const poids = m => { const k = sacs.filter(s => s.has(m)).length; return k ? Math.log(1 + sacs.length / k) : 0; };
    const Q = [...questions].filter(([, { id }]) => id[0] === "e").map(([b, { q }]) => {
      const M = [...new Set(mots(texte([q.q, (q.opts || []).join(" "), [].concat(q.type === "input" ? q.a : []).join(" "), q.exp].join(" "))))].filter(m => m.length > 2);
      const tout = M.reduce((s, m) => s + poids(m), 0) || 1, parts = sacs.map(s => M.reduce((t, m) => t + (s.has(m) ? poids(m) : 0), 0) / tout);
      return { b, parts, chez: parts.indexOf(Math.max(...parts)) };
    });
    const max = Math.max(0, Q.length - 4); let pris = 0;
    return groupes.map((g, k) => {
      const c = Q.filter(x => !x.pris && x.chez <= k).sort((a, b) => (b.chez === k) - (a.chez === k) || b.parts[k] - a.parts[k])[0];
      if (!c || pris >= max || c.parts[k] < .2) return null;
      c.pris = true; pris++;
      return c.b;
    });
  }

  /* ---------- les étapes ---------- */
  const etapes = [];
  const ecran = (...contenu) => { const s = el("section", "card ecran"); s.append(...contenu); return s; };
  const faireEtape = (id, picto, nom, ecrans) => { if (ecrans.length) etapes.push({ id, picto, nom, ecrans }); };
  const reussi = (s, ok) => { s.dataset.fait = "1"; boutons(); if (ok) feter(); pied.lastChild.focus({ preventScroll: true }); };

  function echauffement() {
    const deja = Carnet.dues(cours).concat(Object.entries(Carnet.cartes()).filter(([id]) => id.startsWith(cours + "/"))).filter(([id]) => +id.split("/")[1] < n);
    const vues = new Set(), choisies = deja.filter(([id]) => !vues.has(id) && vues.add(id)).slice(0, 3);
    if (choisies.length || n === 1) return Promise.resolve(choisies);
    const avant = Exercices.lire(fichier(n - 1))                                // pas encore de carte : trois questions de la leçon d'avant
      .then(jour => Exercices.melange(jour.exercises.map((q, i) => carteDe("e" + i, q, n - 1)), Math.random).slice(0, 3))
      .catch(() => []);                                                         // page ouverte sans serveur : on commence par la découverte
    return Promise.race([avant, new Promise(ok => setTimeout(ok, 1000, []))]);  // connexion lente : pareil, on n'attend pas
  }

  const GAMMES = { relier: "Relier", completer: "Compléter", ordre: "Reconstruire", memoire: "De mémoire" };
  let gammes;
  function monter(rappels, jeu) {
    faireEtape("echauffement", "⚡", "Échauffement", rappels.map(([id, c]) => {
      const s = ecran(el("h3", "", "Tu t'en souviens ?"));
      s.append(Exercices.carte(c, ok => { Carnet.repondreCarte(id, ok); if (!ok) Carnet.ajouterCartes([[id, c]]); if (ok) Carnet.gagner(1); reussi(s, ok); }));
      return s;
    }));

    const groupes = decouper(), assorties = assortir(groupes);
    faireEtape("decouverte", "📘", "Découverte", groupes.map((g, k) => {
      const s = el("section", "card theory ecran"); s.append(...g);
      if (assorties[k]) { s.append(el("p", "a-toi", "À toi, tout de suite :"), assorties[k]); s.question = assorties[k]; }
      return s;
    }));

    faireEtape("verification", "✅", "Vérification", [...questions].filter(([b, { id }]) => id[0] === "e" && !assorties.includes(b)).map(([b]) => { const s = ecran(b); s.question = b; return s; }));

    gammes = Exercices.gammes(DAY);
    const G = [];
    const gamme = (sorte, boite) => { const s = ecran(el("h3", "", GAMMES[sorte])); s.append(boite(ok => { if (ok) Carnet.gagner(sorte === "memoire" ? 3 : 1, sorte === "memoire" ? "memoire" : undefined); reussi(s, ok); })); G.push(s); };
    if (gammes.relier.length > 2) gamme("relier", f => Exercices.relier(gammes.relier, f));
    gammes.completer.forEach(t => gamme("completer", f => Exercices.completer(t, f)));
    gammes.ordre.forEach(o => gamme("ordre", f => Exercices.ordre(o, f)));
    gammes.memoire.forEach(p => gamme("memoire", f => Exercices.memoire(p, f)));
    faireEtape("gammes", "🎵", "Gammes", G);

    if (defi) { defi.classList.add("ecran"); defi.questions = [...defi.querySelectorAll(".exo")]; faireEtape("defi", "🏆", "Défi", [defi]); }
    faireEtape("pratique", "✍️", "Pratique", [...wrap.querySelectorAll("section.ecriture, section.entr, section.filrouge")].map((s, i) => { s.classList.add("ecran"); reussite(s, "p" + i); return s; }));
    faireEtape("jeu", "🐉", "Jeu", jeu);
    etapes.push({ id: "bilan", picto: "🎯", nom: "Bilan", ecrans: [el("section", "card ecran bilan")] });
  }

  /* Pratique : on cherche avant de regarder, puis on dit si on a réussi. */
  function reussite(s, id) {
    const fin = el("div", "reussite");
    const dire = () => { fin.innerHTML = "<p>💪 Réussi, bravo.</p>"; };
    if (etat[id]) dire();
    else fin.append(el("p", "", "Alors, réussi ?"), bouton("etiquette", "Oui, ça marche", () => { etat[id] = 1; garder(); Carnet.gagner(10, "pratiques"); dire(); reussi(s, true); }));
    s.append(fin);
  }
  wrap.addEventListener("click", e => {
    const b = e.target.closest("button.reveal, .ex-btn.sol"), bloc = b && b.closest(".ecriture, .ex, .filrouge"), zone = bloc && bloc.querySelector("textarea");
    if (!zone || zone.value.trim() || zone.dataset.prevenu || zone.matches(".at-code")) return;       // un atelier a plusieurs fichiers, dont un peut être vide : pratique.js s'en occupe
    zone.dataset.prevenu = "1"; e.stopPropagation();
    b.insertAdjacentElement("afterend", el("p", "conseil", "Essaie d'abord, même deux lignes : c'est en cherchant qu'on retient. Tu peux aussi appuyer encore une fois pour la voir."));
  }, true);

  /* ---------- la ligne du parcours ---------- */
  let ici = { e: 0, k: 0 }, ligne, pied;
  const courant = () => etapes[ici.e].ecrans[ici.k];
  function dessinerLigne() {
    const barre = wrap.querySelector(".scorebar");
    ligne = Carnet.ligne(etapes.map((E, i) => [E.picto, E.nom, () => aller(i, 0)]), icone, "Les étapes de la leçon");
    etapes.forEach((E, i) => { E.station = ligne.li[i]; });
    barre.prepend(ligne.l);
    barre.querySelector("#resetday").textContent = "↺"; barre.querySelector("#resetday").setAttribute("aria-label", "Recommencer la leçon");
    pied = el("div", "pied-etape");
    pied.append(bouton("retour", "Retour", () => ici.k ? aller(ici.e, ici.k - 1) : aller(ici.e - 1, etapes[ici.e - 1].ecrans.length - 1)), el("span", "ou"), bouton("suite", "", suite));
  }

  const posees = s => s.question ? [s.question] : s.questions || [];         // les questions du moteur montrées sur cet écran
  const fait = s => s.dataset.fait || (posees(s).length && posees(s).every(b => /done-/.test(b.className)));
  function boutons() {
    const E = etapes[ici.e], s = courant(), dernier = ici.k === E.ecrans.length - 1, [retour, ou, suivant] = pied.children;
    const attend = !fait(s) && (posees(s).length || s.querySelector(".gamme, .reussite button, .jeu-corps"));
    retour.disabled = !ici.e && !ici.k;
    ou.textContent = E.ecrans.length > 1 ? (ici.k + 1) + " sur " + E.ecrans.length : "";
    suivant.classList.toggle("passer", !!attend);
    suivant.textContent = E.id === "bilan" ? (n < total ? "Leçon suivante" : "Retour au sommaire") : attend ? (/^(pratique|jeu)$/.test(E.id) ? "Plus tard" : "Passer") : dernier ? "Étape suivante : " + etapes[ici.e + 1].nom : "Continuer";
  }

  function aller(e, k, garde = true) {
    if (!etapes[e]) return;
    ici = { e, k: Math.min(k, etapes[e].ecrans.length - 1) };
    const E = etapes[e], s = courant();
    if (E.id === "bilan") bilan(s);
    if (s.question && s.revoir) { s.revoir = false; vider(s.question); s.prepend(el("p", "conseil", "On y revient : celle-ci t'avait échappé.")); }
    etapes.forEach((X, i) => {
      const b = X.station.firstChild;
      X.ecrans.forEach(x => x.classList.toggle("ici", x === s));
      X.station.className = i === e ? "ici" : i < e || X.ecrans.every(fait) ? "passee" : "";
      if (i === e) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
    });
    ligne.avancer((e + ici.k / E.ecrans.length) / (etapes.length - 1));
    boutons();
    if (!garde) return;
    etat.e = E.id; etat.k = ici.k; garder();
    wrap.querySelector(".scorebar").scrollIntoView({ block: "start" });
    const titre = s.querySelector("h2, h3") || s;
    titre.setAttribute("tabindex", "-1"); titre.focus({ preventScroll: true });
  }
  function suite() {
    const E = etapes[ici.e];
    if (E.id === "bilan") { location.href = n < total ? fichier(n + 1) : "index.html"; return; }
    if (ici.k + 1 < E.ecrans.length) return aller(ici.e, ici.k + 1);
    const ratees = E.id === "verification" && !E.reprise ? reprendre(E) : 0;
    if (ratees) aller(ici.e, E.ecrans.length - ratees); else aller(ici.e + 1, 0);
  }

  /* Les questions ratées reviennent une fois, à la fin de la vérification. */
  function reprendre(E) {
    const ratees = [...questions].filter(([b, { id }]) => id[0] === "e" && b.classList.contains("done-ko"));
    ratees.forEach(([b]) => {
      const avant = b.closest(".ecran"), s = ecran(b);
      avant.question = null; avant.querySelectorAll(".a-toi").forEach(x => x.remove());
      s.question = b; s.revoir = true; wrap.insertBefore(s, pied);
      E.ecrans = E.ecrans.filter(x => x !== avant).concat(s);
      if (!avant.textContent.trim()) avant.remove();
    });
    E.reprise = true;
    return ratees.length;
  }
  function vider(b) {
    b.className = "exo"; b.querySelector(".feedback").className = "feedback";
    b.querySelectorAll("input").forEach(i => { if (i.type === "text") i.value = ""; else i.checked = false; });
  }
  function feter() { const { compagnon } = ligne; compagnon.classList.remove("saut"); void compagnon.offsetWidth; compagnon.classList.add("saut"); }

  /* ---------- le bilan ---------- */
  function bilan(s) {
    const N = questions.size, notes = Object.values(etat.q), justes = notes.filter(v => v > 0).length, premieres = notes.filter(v => v === 1).length;
    const assez = justes >= .6 * N, etoiles = !assez ? 0 : premieres >= .9 * N ? 3 : premieres >= .7 * N ? 2 : 1;
    let gagnees = 0;
    if (assez) {
      const nouvelle = !etat.fini, mieux = etoiles > (etat.etoiles || 0);
      if (nouvelle) gagnees = Carnet.ajouterCartes(gammes.memoire.slice(0, 3).map((p, i) => [cours + "/" + n + "/g" + i, { p: { genre: p.genre, g: p.g, d: p.d } }]));
      etat.etoiles = Math.max(etoiles, etat.etoiles || 0); etat.fini = etat.fini || Carnet.jour(); garder();
      if (nouvelle) Carnet.gagner(10, "lecons");
      if (mieux && etoiles === 3) Carnet.gagner(5, "parfaites");
      if (nouvelle && Carnet.bilanCours(cours).finies === total) Carnet.gagner(50, "cours");
    }
    const retenir = [...wrap.querySelectorAll(".theory .tip, .theory .warn")].slice(0, 5).map(x => "<li>" + x.innerHTML + "</li>").join("");
    const memo = gammes.relier.concat(gammes.memoire).filter((p, i, t) => p.genre !== "question" && t.indexOf(p) === i).slice(0, 8);
    s.innerHTML = '<h2 tabindex="-1">' + (assez ? "Leçon terminée !" : "Presque au bout") + "</h2>" +
      (assez ? '<p class="etoiles" role="img" aria-label="' + etoiles + ' étoile' + (etoiles > 1 ? "s" : "") + ' sur 3">' + [1, 2, 3].map(i => '<span class="' + (i <= etoiles ? "gagnee" : "") + '">★</span>').join("") + "</p>" : "") +
      "<p>" + (assez ? justes + " réponses justes sur " + N + ", dont " + premieres + " du premier coup." + (etoiles < 3 ? " La troisième étoile demande 90 % du premier coup : recommence la leçon quand tu veux." : "")
                     : "Tu as " + justes + " réponse" + (justes > 1 ? "s justes" : " juste") + " sur " + N + ". Il en faut " + Math.ceil(.6 * N) + " pour terminer la leçon : reprends les questions passées.") + "</p>" +
      (gagnees ? "<p>🔁 " + gagnees + " élément" + (gagnees > 1 ? "s" : "") + " de cette leçon reviendr" + (gagnees > 1 ? "ont" : "a") + " demain dans ta révision du jour.</p>" : "") +
      '<div class="fiche"><h3>À retenir</h3><p class="fiche-titre">' + net(nomCours) + " · leçon " + n + " · " + DAY.title + "</p>" + (retenir ? "<ul>" + retenir + "</ul>" : "") +
      (memo.length ? "<table>" + memo.map(p => "<tr><th>" + (p.genre === "code" ? "<code>" + net(p.g) + "</code>" : net(p.g)) + "</th><td>" + net(p.d) + "</td></tr>").join("") + "</table>" : "") + "</div>";
    const actions = el("div", "etiquettes");
    if (!assez) actions.append(bouton("etiquette", "Reprendre les questions passées", () => {
      const reste = x => posees(x).some(b => !b.classList.contains("done-ok")), i = etapes.findIndex(X => X.ecrans.some(reste));
      aller(i, etapes[i].ecrans.findIndex(reste));
    }));
    actions.append(bouton("etiquette", "🖨️ Imprimer la fiche", () => print()));
    const lien = el("a", "etiquette", "Sommaire du cours"); lien.href = "index.html"; actions.append(lien);
    s.append(actions);
    if (assez && !s.dataset.fait) feter();
    s.dataset.fait = "1";
  }

  /* ---------- la mise en place ---------- */
  function annoncerLecon() {
    const lignes = wrap.querySelectorAll(".theory pre").length * 6;
    const minutes = Math.max(10, Math.round((taille([theorie]) / 150 + lignes * .1 + questions.size * .7 + 4) / 5) * 5);
    const points = [...theorie.querySelectorAll("h3")].map(h => h.textContent.replace(/^\s*\d+[.)]\s*/, ""));
    const p = el("details", "programme", "<summary>Environ " + minutes + " minutes et " + questions.size + " questions, plus la pratique. Au programme…</summary><ul>" + points.map(t => "<li>" + net(t) + "</li>").join("") + "</ul>");
    wrap.querySelector(".day-header").append(p);
  }
  const changerVue = (texteLien, vue) => { const p = el("p", "vue"); p.append(bouton("lien", texteLien, () => { Carnet.ecrire("vue", vue); location.reload(); })); wrap.append(p); };

  /* L'épisode de jeu, si catalogue.js dit que la leçon en a un. Ailleurs, rien de plus n'est chargé. */
  const lireJeu = gagne => (CATALOGUE[cours][4] || []).includes(n) ? Carnet.charger("jeu.js", cours + "/jeu" + String(n).padStart(2, "0") + ".js")
    .then(() => Carnet.charger(...["pseudo", "python", "web", "http", "mysql", "sqlserver", "merise", "uml", "terminal"].filter(l => JEU.moteur === l || l === "terminal" && JEU.monde || l === "mysql" && JEU.moteur === "sqlserver" || JEU.etapes.some(({ preuve: p = {} }) => p.lang === l || l === "web" && p.page || l === "mysql" && p.lang === "merise")).map(l => l + ".js"), ...Jeu.DECORS[JEU.decor] ? [] : [cours + "/decors.js"]))
    .then(() => [Jeu.poser(JEU, cours, n, gagne)]).catch(e => { console.error("Le jeu ne s'ouvre pas :", e); return []; }) : Promise.resolve([]);

  function demarrer() {
    addEventListener("click", e => {                                            // recommencer : le moteur recharge la page, le carnet oublie où on en était
      if (!e.target.closest || !e.target.closest("#resetday")) return;
      e.stopImmediatePropagation();
      if (confirm("Recommencer cette leçon depuis le début ? Ton meilleur score et tes étoiles sont gardés.")) { delete etat.e; delete etat.k; etat.q = {}; garder(); location.reload(); }
    }, true);
    Carnet.ecrire("derniere", [cours, n]);
    annoncerLecon();
    theorie.querySelectorAll("pre").forEach(Exercices.annoter);
    remettre();
    if (Carnet.lire("vue") === "classique") {
      changerVue("Revenir au parcours par étapes", "parcours"); document.documentElement.classList.remove("prepare");
      return lireJeu(() => {}).then(jeu => wrap.querySelector(".pagefoot").before(...jeu));
    }
    Promise.all([echauffement(), lireJeu(s => { s.dataset.fait = "1"; boutons(); feter(); })]).then(([rappels, jeu]) => {
      monter(rappels, jeu);
      wrap.classList.add("parcours");
      dessinerLigne();
      etapes.forEach(E => E.ecrans.forEach(s => wrap.append(s)));
      theorie.remove(); exos.remove();
      wrap.append(pied, wrap.querySelector(".pagefoot"));
      changerVue("Voir la leçon sur une seule page", "classique");
      repondu = (b, ok) => { boutons(); b.querySelector(".feedback").scrollIntoView({ block: "nearest" }); if (ok) feter(); if (fait(courant())) pied.lastChild.focus({ preventScroll: true }); };
      if (!Carnet.etat().pas) etapes[0].ecrans[0].prepend(el("p", "conseil", "La leçon avance étape par étape : réponds, puis appuie sur « Continuer » en bas. Tu peux aussi toucher une étape du chemin pour y aller tout de suite."));
      const e = etapes.findIndex(E => E.id === etat.e);
      aller(Math.max(0, e), e < 0 ? 0 : etat.k || 0, false);
      document.documentElement.classList.remove("prepare");
      window.Parcours.pret = true;
    });
  }

  window.Parcours = { etapes, questions, aller, remettre };                  // pour _check_navigateur.js
  demarrer();
});
