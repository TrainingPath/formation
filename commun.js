/* Ce que toutes les pages du site partagent : le thème clair ou sombre, la barre du haut, et le
   « carnet de route », qui retient les progrès dans ce navigateur (rien n'est envoyé nulle part).
   Chargé dans le <head>, avant l'affichage : la page ne clignote pas en changeant de thème. */
var Carnet = (function () {
  "use strict";

  const BASE = new URL(".", document.currentScript.src).href;
  const LECON = location.pathname.match(/(cours-[\w-]+)\/(?:lecon|jour)(\d+)\.html$/);
  const SOMMAIRE = location.pathname.match(/(cours-[\w-]+)\/(?:index\.html)?$/);
  const racine = document.documentElement;

  /* ---------- mémoire ---------- */
  function lire(cle, defaut) {
    try { const v = JSON.parse(localStorage.getItem("carnet-" + cle)); return v === null ? defaut : v; } catch (e) { return defaut; }
  }
  let plein = false;
  function ecrire(cle, v) {
    try { localStorage.setItem("carnet-" + cle, JSON.stringify(v)); }
    catch (e) { if (!plein) { plein = true; annoncer("Ce navigateur refuse d'enregistrer : tes progrès d'aujourd'hui seront perdus à la fermeture."); } }
  }

  const jour = (decalage = 0) => { const d = new Date(); d.setDate(d.getDate() + decalage); return d.toLocaleDateString("sv-SE"); };   // 2026-12-28

  /* ---------- thème ---------- */
  const nuit = matchMedia("(prefers-color-scheme: dark)");
  function appliquerTheme() {
    const sombre = lire("theme", nuit.matches ? "sombre" : "clair") === "sombre";
    racine.dataset.mode = sombre ? "sombre" : "clair";
    const b = document.querySelector(".barre-theme");
    if (b) { b.innerHTML = sombre ? "☀️ <span>Thème clair</span>" : "🌙 <span>Thème sombre</span>"; b.setAttribute("aria-label", sombre ? "Passer au thème clair" : "Passer au thème sombre"); }
  }
  appliquerTheme();
  nuit.addEventListener("change", appliquerTheme);

  /* ---------- le carnet : pas, jours, badges ---------- */
  const NIVEAUX = [[0, "Au départ"], [150, "Promenade"], [400, "Sentier"], [800, "Randonnée"], [1500, "Grand chemin"], [2500, "Col"], [4000, "Crête"], [6000, "Haute route"], [9000, "Refuge"], [13000, "Sommet"]];
  const BADGES = [
    ["🥾", "Premier départ", "Terminer une première leçon", s => s.lecons, 1],
    ["🎒", "Bien équipé", "Terminer 10 leçons", s => s.lecons, 10],
    ["🗺️", "Au long cours", "Terminer 50 leçons", s => s.lecons, 50],
    ["🌟", "Trois étoiles", "Terminer une leçon avec 3 étoiles", s => s.parfaites, 1],
    ["🔁", "Mémoire fraîche", "Faire une révision du jour en entier", s => s.revisions, 1],
    ["🧠", "Mémoire d'éléphant", "Finir 20 révisions du jour", s => s.revisions, 20],
    ["🎵", "Par cœur", "Retrouver 25 éléments de mémoire", s => s.memoire, 25],
    ["✍️", "La main à la pâte", "Réussir 10 exercices de pratique", s => s.pratiques, 10],
    ["🏔️", "Premier défi", "Réussir un défi de la semaine à 80 %", s => s.defis, 1],
    ["🧗", "Dix défis", "Réussir 10 défis de la semaine", s => s.defis, 10],
    ["🔥", "Une semaine en route", "Pratiquer 7 jours d'affilée", s => s.serie, 7],
    ["☀️", "Un mois en route", "Pratiquer 30 jours d'affilée", s => s.serie, 30],
    ["🏁", "Bout du chemin", "Terminer un cours entier", s => s.cours, 1]
  ];
  const carnet = () => Object.assign({ pas: 0, jours: {}, badges: {} }, lire("route", {}));
  const niveau = pas => { let n = 0; while (n + 1 < NIVEAUX.length && pas >= NIVEAUX[n + 1][0]) n++; return { numero: n + 1, nom: NIVEAUX[n][1], de: NIVEAUX[n][0], a: (NIVEAUX[n + 1] || [])[0] }; };

  /* Les jours d'affilée. Un jour de repos par semaine ne casse pas la série. */
  function serie(jours) {
    let n = 0, repos = Infinity;                                   // le dernier jour de repos rencontré, en remontant
    for (let i = jours[jour()] ? 0 : -1; ; i--) {
      if (jours[jour(i)]) n++;
      else if (repos - i >= 7 && jours[jour(i - 1)]) repos = i;
      else return n;
    }
  }

  const etat = () => { const c = carnet(); return Object.assign({ lecons: 0, parfaites: 0, revisions: 0, memoire: 0, pratiques: 0, defis: 0, cours: 0 }, c, { serie: serie(c.jours) }); };

  /* Tout effort passe par ici : des pas, et parfois un compteur (« lecons », « memoire »…). */
  function gagner(pas, compteur) {
    const c = carnet(), avant = niveau(c.pas), aujourdhui = jour();
    c.pas += pas;
    c.jours[aujourdhui] = (c.jours[aujourdhui] || 0) + pas;
    if (compteur) c[compteur] = (c[compteur] || 0) + 1;
    ecrire("route", c);
    const s = etat();
    BADGES.forEach(([icone, nom, , mesure, but]) => { if (!c.badges[nom] && mesure(s) >= but) { c.badges[nom] = aujourdhui; annoncer(icone + " Badge gagné : " + nom); } });
    if (niveau(c.pas).numero > avant.numero) annoncer("⛰️ Niveau " + niveau(c.pas).numero + " : " + niveau(c.pas).nom);
    ecrire("route", c);
    majBarre(pas);
  }

  /* ---------- la révision : chaque carte revient 1, 2, 4, 8 puis 16 jours plus tard ---------- */
  const DELAIS = [1, 2, 4, 8, 16];
  const cartes = () => lire("cartes", {});
  const dues = cours => Object.entries(cartes()).filter(([id, c]) => c.quand <= jour() && (!cours || id.startsWith(cours + "/"))).sort((a, b) => a[1].boite - b[1].boite || (a[1].quand < b[1].quand ? -1 : 1));
  function ajouterCartes(liste) {                                  // [[identifiant, contenu]]
    const c = cartes(); let n = 0;
    liste.forEach(([id, contenu]) => { if (!c[id]) { c[id] = Object.assign({ boite: 0, quand: jour(1) }, contenu); n++; } });
    ecrire("cartes", c); majBarre();
    return n;
  }
  function repondreCarte(id, su) {
    const c = cartes(), carte = c[id];
    if (!carte) return;
    if (!su) { carte.boite = 0; carte.quand = jour(1); }
    else if (++carte.boite >= DELAIS.length) { delete c[id]; const r = carnet(); r.sues = (r.sues || 0) + 1; ecrire("route", r); }
    else carte.quand = jour(DELAIS[carte.boite]);
    ecrire("cartes", c); majBarre();
  }

  /* ---------- où en est une leçon, un cours (catalogue.js doit être chargé) ---------- */
  const fichier = (cours, k) => (/l$/.test(CATALOGUE[cours][2]) ? "lecon" : "jour") + String(k).padStart(2, "0") + ".html";
  function lecon(cours, k) {                                       // les scores d'avant le carnet comptent aussi
    const cle = CATALOGUE[cours][2], e = lire(cours + "-" + k, {}), ancien = c => { try { return +localStorage.getItem(c + k) || 0; } catch (x) { return 0; } };
    const fini = !!e.fini || ancien(cle) >= .6 * (ancien(cle.replace(/-(.)$/, "-total-$1")) || 20);
    return { fini, etoiles: e.etoiles || (fini ? 1 : 0), entamee: fini || !!e.e || ancien(cle) > 0, ratees: Object.values(e.q || {}).filter(v => v !== 1).length };
  }
  function bilanCours(cours) {
    const L = Array.from({ length: CATALOGUE[cours][3] }, (x, i) => lecon(cours, i + 1)), finies = L.filter(l => l.fini).length;
    const loin = L.findLastIndex(l => l.fini), apres = L.findIndex((l, i) => i > loin && !l.fini);        // la suite de la plus avancée, puis les oubliées
    return { L, finies, total: L.length, etoiles: L.reduce((n, l) => n + l.etoiles, 0), entame: L.some(l => l.entamee), suivante: (apres < 0 ? L.findIndex(l => !l.fini) : apres) + 1 };
  }

  /* Le chemin : des stations sur une ligne, et l'emblème du cours qui avance. */
  function ligne(stations, icone, nom) {
    const l = document.createElement("nav"), ol = document.createElement("ol"), c = document.createElement("span");
    l.className = "ligne"; l.setAttribute("aria-label", nom); l.style.setProperty("--n", stations.length);
    ol.className = "stations"; c.className = "compagnon"; c.textContent = icone; c.setAttribute("aria-hidden", "true");
    const li = stations.map(([picto, texte, agir]) => {
      const x = document.createElement("li"), b = document.createElement(agir ? "button" : "div");
      b.innerHTML = '<b aria-hidden="true">' + picto + "</b><span>" + texte + "</span>";
      if (agir) { b.type = "button"; b.addEventListener("click", agir); }
      x.append(b); ol.append(x);
      return x;
    });
    l.append(ol, c);
    return { l, li, compagnon: c, avancer: x => l.style.setProperty("--avance", Math.max(0, Math.min(1, x))) };
  }

  /* ---------- la barre du haut et les annonces ---------- */
  let barre, annonces;
  function poserBarre() {
    barre = document.createElement("nav");
    barre.className = "barre"; barre.setAttribute("aria-label", "Le site");
    barre.innerHTML = '<a href="' + BASE + 'index.html">🎓 <span>Mes formations</span></a><i></i>' +
      '<a href="' + BASE + 'revision.html">🔁 <span>Révision du jour</span> <b class="barre-dues"></b></a>' +
      '<a href="' + BASE + 'progres.html" class="barre-pas">👣 <b></b></a>' +
      '<button type="button" class="barre-theme"></button>';
    document.body.prepend(barre);
    barre.querySelector(".barre-theme").addEventListener("click", () => { ecrire("theme", racine.dataset.mode === "sombre" ? "clair" : "sombre"); appliquerTheme(); });
    annonces = document.createElement("div");
    annonces.className = "annonces"; annonces.setAttribute("role", "status");
    document.body.append(annonces);
    appliquerTheme(); majBarre();
  }
  function majBarre(gain) {
    if (!barre) return;
    const n = dues().length, c = carnet(), pas = barre.querySelector(".barre-pas");
    barre.querySelector(".barre-dues").textContent = n || "";
    pas.querySelector("b").textContent = c.pas.toLocaleString("fr") + " pas";
    pas.title = "Mes progrès — niveau " + niveau(c.pas).numero + ", " + niveau(c.pas).nom;
    if (gain) { const g = document.createElement("i"); g.className = "gain"; g.textContent = "+" + gain; pas.append(g); setTimeout(() => g.remove(), 1200); }
  }
  function annoncer(texte) {
    if (!annonces) return;
    const a = document.createElement("p");
    a.textContent = texte; annonces.append(a);
    setTimeout(() => a.remove(), 5000);
  }

  const charger = (...fichiers) => Promise.all(fichiers.map(f => new Promise((ok, non) => { const s = document.createElement("script"); s.async = false; s.src = BASE + f; s.onload = ok; s.onerror = non; document.head.append(s); })));

  /* La barre se pose dès que <body> existe : rien ne bouge sous les yeux. */
  new MutationObserver((liste, veille) => { if (document.body) { veille.disconnect(); poserBarre(); } }).observe(racine, { childList: true });
  document.addEventListener("DOMContentLoaded", () => {              // les pages d'un langage prennent sa couleur
    const langage = document.querySelector(".langbtn.active");
    if (langage) racine.style.setProperty("--accent", langage.style.getPropertyValue("--c"));
  });
  addEventListener("storage", () => { appliquerTheme(); majBarre(); });

  if (LECON || SOMMAIRE) {                                         // la page prend sa forme avant d'être montrée
    racine.classList.add("prepare");
    setTimeout(() => racine.classList.remove("prepare"), 4000);
    charger("catalogue.js", ...(LECON ? ["exercices.js", "parcours.js"] : ["sommaire.js"])).catch(() => racine.classList.remove("prepare"));
  }
  /* Le code d'une page attend que tout soit construit, blocs ajoutés par d'autres scripts compris. */
  const pret = suite => { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(suite)); else setTimeout(suite); };

  return { BASE, LECON, SOMMAIRE, NIVEAUX, BADGES, lire, ecrire, jour, etat, niveau, gagner, cartes, dues, ajouterCartes, repondreCarte, fichier, lecon, bilanCours, ligne, annoncer, charger, pret };
})();
