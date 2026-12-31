/* Où est Chrome (ou Edge) sur ce poste ? CHROME=chemin s'il est ailleurs. Et de quoi le piloter sans rien installer : Node 22, dont le client WebSocket suffit. */
"use strict";
module.exports = () => {
  const f = [process.env.CHROME, "/usr/bin/google-chrome",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find(x => x && require("fs").existsSync(x));
  if (!f) throw new Error("Chrome introuvable : indique son chemin dans la variable CHROME");
  return f;
};

/* Lance Chrome sans fenêtre, et parle son protocole : des messages JSON, numérotés quand on attend une réponse. */
module.exports.piloter = async (...options) => {
  if (typeof WebSocket === "undefined") throw new Error("Node 22 ou plus récent est nécessaire (ici " + process.version + ")");
  const fs = require("fs"), profil = fs.mkdtempSync(require("path").join(require("os").tmpdir(), "chrome-"));
  const chrome = require("child_process").spawn(module.exports(), ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + profil, "--no-first-run", "--no-proxy-server", ...options, ...(process.env.CI || (process.getuid && !process.getuid()) ? ["--no-sandbox"] : []), "about:blank"],
    { stdio: ["ignore", "ignore", "pipe"] });
  const adresse = await new Promise((ok, non) => {
    let sortie = "";
    chrome.stderr.on("data", d => { sortie += d; const m = sortie.match(/ws:\/\/\S+/); if (m) ok(m[0]); });
    chrome.on("exit", () => non(new Error("Chrome s'est arrêté : " + sortie.slice(-300))));
  });
  let numero = 0; const reponses = new Map(), evenements = new Map(), ws = new WebSocket(adresse);          // evenements : une fonction (nom, détails) par onglet
  const demander = (method, params, sessionId) => new Promise((ok, non) => {
    reponses.set(++numero, m => m.error ? non(new Error(method + " : " + m.error.message)) : ok(m.result));
    ws.send(JSON.stringify({ id: numero, method, params, sessionId }));
  });
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (m.id) { reponses.get(m.id)(m); reponses.delete(m.id); }
    else if (evenements.has(m.sessionId)) evenements.get(m.sessionId)(m.method, m.params);
  };
  await new Promise(ok => { ws.onopen = ok; });
  const fermer = async () => { const fini = new Promise(ok => { chrome.removeAllListeners("exit"); chrome.on("exit", ok); }); demander("Browser.close"); await fini; fs.rmSync(profil, { recursive: true, force: true, maxRetries: 5 }); };
  return { demander, evenements, fermer };
};
