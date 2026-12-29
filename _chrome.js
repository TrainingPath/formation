/* Où est Chrome (ou Edge) sur ce poste ? Pour _check_navigateur.js et _verify_jeu.js. CHROME=chemin s'il est ailleurs. */
"use strict";
module.exports = () => {
  const f = [process.env.CHROME, "/usr/bin/google-chrome",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find(x => x && require("fs").existsSync(x));
  if (!f) throw new Error("Chrome introuvable : indique son chemin dans la variable CHROME");
  return f;
};
