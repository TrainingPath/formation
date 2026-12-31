#!/usr/bin/env node
/* Ouvre CHAQUE page du site dans un vrai navigateur, et relève ce que les autres contrôles ne
   peuvent pas voir : une erreur JavaScript, un fichier du site réclamé par la page et absent, une
   leçon dont une question se perd dans le parcours ou refuse sa bonne réponse, un jeu ou un atelier qui ne se gagne pas.
   Rien à installer : Chrome (ou Edge), et Node 22 ou plus récent, dont le client WebSocket suffit à
   piloter le navigateur. Internet est coupé : un CDN en panne ne doit pas accuser le site.
   Usage : node _check_navigateur.js [dossier du site]      CHROME=chemin si Chrome est ailleurs. */
"use strict";
const fs = require("fs");
const http = require("http");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const ROOT = path.resolve(process.argv[2] || __dirname);
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css", ".svg": "image/svg+xml" };

const pages = ["", ...fs.readdirSync(ROOT).filter(d => fs.existsSync(path.join(ROOT, d, "index.html")))]
  .flatMap(d => fs.readdirSync(path.join(ROOT, d)).filter(f => f.endsWith(".html")).map(f => (d ? d + "/" : "") + f));
const total = pages.length;
const problemes = [];

const serveur = http.createServer((q, r) => {
  const f = path.join(ROOT, decodeURIComponent(q.url.split("?")[0]));
  fs.readFile(f, (e, contenu) => { r.writeHead(e ? 404 : 200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); r.end(contenu); });
});

/* Dans la page aussi : gagne l'épisode de jeu avec ses vraies commandes, puis le rejoue. À chaque étape, une
   réponse vide, une fausse, les trois indices, la solution, la bonne réponse, et la reprise au même endroit.
   Internet étant coupé, le registre SQL est remplacé ici ; _verify_jeu.js, lui, exécute les requêtes. */
async function jouer(cours, n) {
  const E = Parcours.etapes.find(x => x.id === "jeu"), ko = [], gains = [], memoire = () => Carnet.lire("jeu-" + cours + "-" + n, {});
  if (!E) return ["l'étape « Jeu » manque : l'épisode ne s'ouvre pas"];
  const s = E.ecrans[0], $ = q => s.querySelector(q), tous = q => [...s.querySelectorAll(q)], cliquer = q => $(q) ? $(q).click() : ko.push("jeu : il manque " + q);
  const clair = html => { const d = document.createElement("div"); d.innerHTML = html; return d.textContent.replace(/\u00a0/g, " ").replace(/\u2060/g, ""); };
  Carnet.gagner = pas => gains.push(pas);
  Jeu.executer = async (base, ordres, e) => ordres.map(o => o === e.solution ? Object.assign({ ordre: o, passes: e.ensuite && e.ensuite.ordres.map(() => false) }, e.attendu) : { erreur: 'near "?": syntax error' });
  if (window.Python) Python.reveiller = () => { };                 // ici, pas d'Internet : Python est joué par _verify_jeu.js
  async function repondre(e, juste) {                              // juste : true, false, ou null pour ne rien répondre
    const retour = $(".feedback"), montre = async () => { for (let i = 0; i < 500 && !retour.classList.contains("show"); i++) await new Promise(r => setTimeout(r, i && 10)); };       // une page de web.js met un instant à répondre
    retour.className = "feedback";
    if (window.Python) Python.jouer = async () => ({ sortie: juste ? (e.preuve || {}).sortie || "" : "", arret: "" });
    if (e.type === "taper") {                                      // un ordre après l'autre, dans un terminal remis à neuf
      if ($(".jeu-repartir") && !$(".jeu-repartir").hidden) $(".jeu-repartir").click();
      for (const l of juste === null ? [" "] : (juste ? e.solution : [].concat(e.faux[0].t)).flatMap(o => o.split("\n"))) { retour.className = "feedback"; $(".jeu-champ").value = l; cliquer(".jeu-valider"); await montre(); }
      return;
    }
    if (e.type === "toucher") tous(".toucher, .choix")[e.choix.findIndex(c => !!c.oui === juste)].click();
    else {
      if (e.type === "ordonner") {
        tous(".reponse .etiquette").forEach(b => b.click());
        if (juste !== null) (juste ? e.morceaux : e.morceaux.slice().reverse()).forEach(m => tous(".etiquettes:not(.reponse) .etiquette").find(b => b.value === m.trim()).click());
      } else $(".jeu-champ").value = juste === null ? " " : juste ? Jeu.solution(e) : e.faux[0].t;
      cliquer(".jeu-valider");
    }
    await montre();
  }
  for (const tour of ["jeu", "jeu rejoué"]) {
    cliquer(".jeu-suite");
    for (const [i, e] of JEU.etapes.entries()) {
      const non = (faux, quoi) => { if (faux) ko.push(tour + ", étape " + (i + 1) + " : " + quoi); };
      non($(".jeu-solution"), "la solution s'offre avant le premier essai");
      if (e.type !== "toucher") { await repondre(e, null); non(!$(".feedback.ko") || $(".jeu-solution"), "une réponse vide n'est pas refusée, ou compte pour un essai"); }
      await repondre(e, false);
      non(!$(".feedback.ko") || !$(".jeu-solution"), "une réponse fausse passe, ou la solution reste cachée");
      e.indices.forEach(() => cliquer(".jeu-indice"));
      non(tous(".conseil").map(c => clair(c.innerHTML)).join("|") !== e.indices.map(x => "💡 " + clair(x)).join("|") || !$(".jeu-indice").disabled, "les trois indices ne viennent pas dans l'ordre");
      cliquer(".jeu-solution");
      await repondre(e, true);
      if (!$(".feedback.ok")) return ko.concat(tour + ", étape " + (i + 1) + " : la bonne réponse est refusée");
      cliquer(".jeu-suite");
      const reprise = Jeu.poser(JEU, cours, n, () => {});
      non(reprise.querySelector(".jeu-recit").textContent !== $(".jeu-recit").textContent, "la partie ne reprend pas à l'étape suivante");
    }
    if (s.dataset.humeur !== "fin" || !s.dataset.fait || memoire().e !== JEU.etapes.length) ko.push(tour + " : l'épisode ne se termine pas");
    cliquer(".jeu-rejouer");
    if (memoire().e || !memoire().gagne) ko.push(tour + " : rejouer ne repart pas de zéro, ou oublie la victoire");
  }
  if (gains.join() !== "10") ko.push("jeu : les pas gagnés sont [" + gains + "] au lieu de [10], une seule fois");
  return ko;
}

/* Dans la page encore : les ateliers de code (atelier.js). Le départ perd, chaque faute de « faux » perd, la solution gagne sans
   une erreur, et chaque écran dessiné d'avance dans la théorie dit la même chose que l'application qui tourne. */
async function ateliers(figer) {
  const ko = [], boite = html => { const d = document.createElement("div"); d.innerHTML = html; return d; }, net = s => s.replace(/\s+/g, " ").trim();
  for (const x of (window.ECRITURE || { items: [] }).items.filter(x => x.atelier)) {
    const a = x.atelier, nombre = a.tests ? 1 + a.pannes.length : a.buts.length, juste = { ...a.depart, ...x.solution }, rates = r => r.points.length < nombre ? ["l'application ne va pas au bout"] : r.points.filter(p => !p[1]).map(p => p[0]);
    if (!rates(await Atelier.eprouver(a, {})).length) ko.push("atelier « " + x.title + " » : gagné sans rien écrire");
    const r = await Atelier.eprouver(a, juste), manque = rates(r).concat(r.erreurs); if (manque.length) ko.push("atelier « " + x.title + " » : la solution rate " + manque.join(" ; "));
    if (!a.faux || !a.faux.length || (x.hints || []).length !== 3) ko.push("atelier « " + x.title + " » : il faut des fautes à refuser, et trois indices");
    for (const [f, avant, apres] of a.faux || []) {
      if (juste[f].split(avant).length !== 2) ko.push("atelier « " + x.title + " » : « " + avant + " » n'est pas une fois dans " + f);
      else if (!rates(await Atelier.eprouver(a, { ...juste, [f]: juste[f].replace(avant, () => apres) })).length) ko.push("atelier « " + x.title + " » : la faute « " + apres + " » passe");
    }
  }
  for (const ex of boite(DAY.theory).querySelectorAll(".exemple")) {
    const fichiers = Object.fromEntries([...ex.querySelectorAll("pre[data-f]")].map(p => [p.dataset.f, p.textContent])), regle = JSON.parse(ex.dataset.regle || "{}");
    for (const vu of ex.querySelectorAll(".at-vu")) {
      let html = ""; const panne = vu.querySelector(".at-console"), sortie = vu.nextElementSibling; if (panne) panne.remove();
      const r = await Atelier.eprouver({ depart: {}, ...regle, gestes: JSON.parse(vu.dataset.gestes || "[]"), apres: W => { html = figer(W, regle.adresse ? W.NG.adresse() : ""); } }, fichiers);
      if (net(boite(html).textContent) !== net(vu.textContent)) ko.push("l'écran « " + vu.dataset.dit + " » de " + Object.keys(fichiers)[0] + " dit « " + net(vu.textContent).slice(0, 80) + " », le vrai « " + net(boite(html).textContent).slice(0, 80) + " »");
      if (!!panne !== !!r.erreurs.length) ko.push("l'écran « " + vu.dataset.dit + " » : " + (panne ? "la panne annoncée n'arrive pas" : r.erreurs[0]));
      if (sortie && sortie.matches(".at-sortie") && net(sortie.textContent) !== net(r.lignes.map(l => l.texte).join("\n"))) ko.push("la console de " + Object.keys(fichiers)[0] + " dit autre chose");
    }
  }
  return ko;
}

/* Dans la page, une fois construite : rend la liste de ce qui ne va pas. */
const CONTROLE = `(async () => {
  if (typeof Carnet === "undefined") return ["sans la barre du haut : lance node _dates.js"];
  for (let i = 0; Carnet.LECON && !(window.Parcours && Parcours.pret) && i < 300; i++) await new Promise(r => setTimeout(r, 30));
  if (Carnet.SOMMAIRE && !document.querySelector(".suivi")) return ["le sommaire n'est pas mis en forme"];
  if (!Carnet.LECON) return [];
  if (!window.Parcours || !Parcours.pret) return ["le parcours ne se construit pas"];
  const ko = [], ecrans = Parcours.etapes.flatMap(e => e.ecrans), rangees = ecrans.flatMap(s => s.question ? [s.question] : s.questions || []);
  if (rangees.length !== Parcours.questions.size || new Set(rangees).size !== rangees.length) ko.push("une question manque dans le parcours, ou s'y trouve deux fois");
  if (ecrans.some(s => !s.textContent.trim() && !s.classList.contains("bilan"))) ko.push("un écran vide dans le parcours");
  const lettres = s => s.replace(/[^\\p{L}\\d]/gu, ""), avant = document.createElement("div");
  avant.innerHTML = DAY.theory;
  if (window.Tableau) avant.querySelectorAll(".tb-texte").forEach(Tableau.figure);        // un tableau, un graphique se lisent une fois dessinés
  if (window.JQL) avant.querySelectorAll(".graphe-texte").forEach(JQL.graphe);
  const apres = Parcours.etapes.find(e => e.id === "decouverte").ecrans.map(s => { const c = s.cloneNode(true); c.querySelectorAll(".exo, .a-toi, .conseil, .lien, .mb").forEach(x => x.remove()); return c.textContent; }).join("");
  if (lettres(avant.textContent) !== lettres(apres)) ko.push("un morceau de la théorie se perd en route");
  Parcours.remettre(true);
  const refusees = [...Parcours.questions].filter(([b]) => !b.classList.contains("done-ok")).map(([, { id }]) => id);
  if (refusees.length) ko.push("bonne réponse refusée, " + refusees.join(", "));
  const [, cours, numero] = Carnet.LECON, jeu = (CATALOGUE[cours][4] || []).includes(+numero);
  if (jeu) ko.push(...await (${jouer})(cours, +numero));
  else if (window.Jeu || Parcours.etapes.some(e => e.id === "jeu")) ko.push("un jeu se charge alors que la leçon n'en a pas");
  if (window.Atelier) ko.push(...await (${ateliers})(${require("./_outils/angular/figer.js")}));
  return ko;
})()`;

/* Le protocole de Chrome : des messages JSON, numérotés quand on attend une réponse. */
let ws, numero = 0;
const reponses = new Map(), evenements = new Map();
const demander = (method, params, sessionId) => new Promise((ok, non) => {
  reponses.set(++numero, m => m.error ? non(new Error(method + " : " + m.error.message)) : ok(m.result));
  ws.send(JSON.stringify({ id: numero, method, params, sessionId }));
});
function recevoir({ data }) {
  const m = JSON.parse(data);
  if (m.id) { reponses.get(m.id)(m); reponses.delete(m.id); }
  else if (evenements.has(m.sessionId)) evenements.get(m.sessionId)(m.method, m.params);
}

async function onglet(base) {
  const { browserContextId } = await demander("Target.createBrowserContext");              // sa mémoire à lui : un onglet n'efface pas ce que l'autre retient
  const { targetId } = await demander("Target.createTarget", { url: "about:blank", browserContextId });
  const { sessionId } = await demander("Target.attachToTarget", { targetId, flatten: true });
  const cdp = (method, params) => demander(method, params, sessionId);
  let page, chargee;
  const ko = quoi => problemes.push(page + " : " + quoi);
  evenements.set(sessionId, (method, p) => {
    if (method === "Page.loadEventFired") chargee();
    else if (method === "Page.javascriptDialogOpening") { ko("ouvre une boîte de dialogue, « " + p.message + " »"); cdp("Page.handleJavaScriptDialog", { accept: false }); }
    else if (method === "Runtime.exceptionThrown") {
      const e = p.exceptionDetails;
      ko(((e.exception && e.exception.description) || e.text).split("\n")[0] + " (" + (e.url || page).replace(base, "") + ":" + (e.lineNumber + 1) + ")");
    } else if (method === "Network.responseReceived" && p.response.status >= 400 && p.response.url.startsWith(base) && !p.response.url.endsWith("/favicon.ico")) {
      ko("fichier absent, " + p.response.url.replace(base, ""));
    }
  });
  await Promise.all(["Page.enable", "Runtime.enable", "Network.enable"].map(m => cdp(m)));
  while ((page = pages.pop())) {
    const chargement = new Promise(ok => { chargee = ok; });
    const visite = cdp("Page.navigate", { url: base + page }).then(() => chargement)
      // Un tour de plus, pour les erreurs qui partent juste après le chargement.
      .then(() => cdp("Runtime.evaluate", { expression: "new Promise(r => setTimeout(r, 30))", awaitPromise: true }))
      .then(() => cdp("Runtime.evaluate", { expression: CONTROLE, awaitPromise: true, returnByValue: true }))
      .then(({ result, exceptionDetails: e }) => { if (e) ko("le contrôle s'arrête, " + ((e.exception && e.exception.description) || e.text).split("\n").slice(0, 2).join(" ")); else result.value.forEach(ko); });
    if (await Promise.race([visite, new Promise(ok => setTimeout(ok, 120000, "bloquée"))]) === "bloquée") {
      ko("ne finit pas de charger");
      demander("Target.closeTarget", { targetId });
      return onglet(base);
    }
  }
}

(async () => {
  const CHROME = require("./_chrome.js")();
  if (typeof WebSocket === "undefined") throw new Error("Node 22 ou plus récent est nécessaire (ici " + process.version + ")");
  await new Promise(ok => serveur.listen(0, "127.0.0.1", ok));
  const profil = fs.mkdtempSync(path.join(os.tmpdir(), "chrome-"));
  const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + profil, "--no-first-run",
    "--no-proxy-server", "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1", "--disable-background-timer-throttling", ...(process.env.CI || (process.getuid && !process.getuid()) ? ["--no-sandbox"] : []), "about:blank"],
    { stdio: ["ignore", "ignore", "pipe"] });
  const adresse = await new Promise((ok, non) => {
    let sortie = "";
    chrome.stderr.on("data", d => { sortie += d; const m = sortie.match(/ws:\/\/\S+/); if (m) ok(m[0]); });
    chrome.on("exit", () => non(new Error("Chrome s'est arrêté : " + sortie.slice(-300))));
  });
  ws = new WebSocket(adresse);
  ws.onmessage = recevoir;
  await new Promise(ok => { ws.onopen = ok; });
  await Promise.all([...os.cpus(), ...os.cpus()].map(() => onglet("http://127.0.0.1:" + serveur.address().port + "/")));
  const fermeture = new Promise(ok => { chrome.removeAllListeners("exit"); chrome.on("exit", ok); });
  demander("Browser.close");
  await fermeture;
  fs.rmSync(profil, { recursive: true, force: true, maxRetries: 5 });

  console.log("Pages ouvertes : " + total);
  if (problemes.length) {
    console.log("❌ " + problemes.length + " problème(s), les 60 premiers :");
    problemes.slice(0, 60).forEach(p => console.log("   - " + p));
  } else console.log("✅ Aucune erreur JavaScript, aucun fichier absent, chaque leçon se parcourt en entier, chaque jeu et chaque atelier se gagnent.");
  process.exit(problemes.length ? 1 : 0);
})().catch(e => { console.error("❌ " + e.message); process.exit(1); });
