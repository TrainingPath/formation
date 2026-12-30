/* Joue les requêtes des jeux d'API deux fois : avec le petit serveur de la page (http.js), puis pour de vrai, avec le serveur HTTP de Node au bout d'une vraie
   connexion. Une lettre part telle qu'elle est écrite (Content-Length en plus, comme le fait tout outil) ; une commande curl est lancée par bash, avec le vrai curl.
   Les deux réponses doivent être les mêmes, et ce que la page trouve mal écrit doit valoir un 400. Reçoit [[texte, entrée, preuve], …], rend [{ sortie, arret, dit }, …]. */
"use strict";
const fs = require("fs"), http = require("http"), net = require("net"), { execFile } = require("child_process"), Http = require("../../http.js");

let s;                                                                                                // le serveur du programme en cours
const EN_TROP = /^(connection|keep-alive|date|content-length|transfer-encoding):/i;                   // ce que Node ajoute de lui-même
const vrai = http.createServer((req, rep) => {
  let corps = "";
  req.setEncoding("utf8").on("data", x => corps += x).on("end", () => {
    const r = Http.repondre(s, { methode: req.method, cible: req.url, entetes: req.headers, corps: corps.trim() });
    rep.sendDate = false; rep.statusCode = r.code; rep.statusMessage = Http.ecrire(r).split("\n")[0].slice(13);
    for (const [k, v] of Object.entries(r.entetes)) rep.setHeader(k, v);
    rep.end(r.texte);
  });
});
const net_ = t => { const [tete, ...reste] = t.replace(/\r/g, "").split("\n\n"); return [tete.split("\n").filter(l => !EN_TROP.test(l)).join("\n"), ...reste].join("\n\n").trimEnd(); };
const envoyer = brut => new Promise(fin => { const p = net.connect(vrai.address().port, "127.0.0.1", () => p.end(brut)); let t = ""; p.setEncoding("utf8").on("data", x => t += x).on("error", () => fin(t)).on("close", () => fin(t)); });
const lancer = commande => new Promise(fin => execFile("bash", ["-c", commande], { encoding: "utf8" }, (e, sortie) => fin(sortie)));

async function comparer(texte, preuve) {
  s = Http.neuf(preuve.serveur);
  const ecarts = [];
  for (const bloc of texte.split(/^###.*$/m).map(t => t.replace(/^(?:#|\/\/).*\n?/gm, "")).filter(t => t.trim())) {
    let q; try { q = Http.lire(bloc, s); } catch (x) { q = null; }
    const parCurl = /^\s*curl\b/.test(bloc);
    if (!q) {                                                                                         // mal écrite : un vrai serveur dit 400, et l'on s'arrête là. Sans version, Node croit à du HTTP/0.9, le tout premier : on passe
      const t = parCurl || /^\s*\S+ \S+\s*(\n|$)/.test(bloc) ? "HTTP/1.1 400" : await envoyer(bloc.trim().replace(/\r?\n/g, "\r\n") + "\r\nConnection: close\r\n\r\n");
      if (!/^HTTP\/1\.1 400/.test(t)) ecarts.push(bloc + "\n  ici : mal écrite\n  le vrai : " + t.split("\n")[0]);
      break;
    }
    if (q.entetes.host.replace(/:\d+$/, "") !== s.hote) break;
    const avant = JSON.stringify(s), attendu = Http.repondre(s, q); s = JSON.parse(avant);
    const { host, ...autres } = q.entetes, ligne = bloc.trim().split("\n")[0];
    const t = parCurl ? await lancer(bloc.replace(/https?:\/\/[\w.-]+(:\d+)?/, "http://127.0.0.1:" + vrai.address().port).replace(/^\s*curl/, "curl -s -H 'Host: " + host + "'"))
      : await envoyer([/^\S+ \/\S* HTTP\/1\.1$/.test(ligne) ? ligne : q.methode + " " + q.cible + " HTTP/1.1", "Host: " + host, ...Object.entries(autres).map(([k, v]) => k + ": " + v), ...(q.corps ? ["Content-Length: " + Buffer.byteLength(q.corps)] : []), "Connection: close", "", q.corps].join("\r\n"));
    const lu = parCurl && !q.tout ? t.trimEnd() : net_(t), voulu = parCurl && !q.tout ? attendu.texte || "" : Http.ecrire(attendu);
    if (lu !== voulu) ecarts.push(bloc + "\n  ici : " + voulu + "\n  le vrai : " + lu);
  }
  return ecarts;
}

vrai.listen(0, "127.0.0.1", async () => {
  const rendus = [], ecarts = [];
  for (const [texte, , preuve] of JSON.parse(fs.readFileSync(0, "utf8"))) {
    rendus.push(Http.jouer(texte, "", preuve));
    if (preuve.voir !== "forme" && !preuve.serveur.navigateur && !/^### depuis/m.test(texte)) ecarts.push(...await comparer(texte, preuve));
  }
  vrai.close(); vrai.closeAllConnections();
  if (ecarts.length) { console.error("http.js ne répond pas comme un vrai serveur :\n" + ecarts.slice(0, 5).join("\n\n")); process.exit(1); }
  process.stdout.write(JSON.stringify(rendus));
});
