// La billetterie du Festival des Péniches : un petit serveur web, sans rien à installer.
import fs from "node:fs";
import http from "node:http";
import net from "node:net";
import os from "node:os";

const { VERSION = "1.0", PORT = "8080", ACCUEIL = "Bienvenue à bord", DEMARRAGE = "0", MEMOIRE = "0", PRIX, CAISSE, MOT_DE_PASSE } = process.env;

// La version 1.2 a besoin du prix d'une place. Sans lui, elle préfère s'arrêter.
if (VERSION === "1.2" && !PRIX) {
  console.error("Erreur : la variable PRIX manque.");
  process.exit(1);
}

// De quoi occuper de la mémoire, et mettre du temps à démarrer.
const plans = Buffer.alloc(Number(MEMOIRE) * 1024 * 1024, 1);
const ouverture = Date.now() + Number(DEMARRAGE) * 1000;

// L'accueil vient d'un fichier s'il existe, sinon d'une variable.
const FICHIER = "/config/accueil.txt";
const accueil = () => fs.existsSync(FICHIER) ? fs.readFileSync(FICHIER, "utf8").trim() : ACCUEIL;

// La caisse est un Redis : on lui envoie une commande, elle répond une ligne.
const caisse = commande => new Promise((ok, non) => {
  const lien = net.connect(6379, CAISSE), ordres = [...(MOT_DE_PASSE ? ["AUTH " + MOT_DE_PASSE] : []), commande];
  let recu = "";
  lien.setTimeout(1000, () => lien.destroy(new Error("la caisse ne répond pas")));
  lien.on("error", non);
  lien.on("data", d => {
    recu += d;
    const lignes = recu.split("\r\n").filter(l => l && l[0] !== "$");
    const erreur = lignes.find(l => l[0] === "-");
    if (erreur) { lien.destroy(); non(new Error(erreur.slice(1))); }
    else if (lignes.length >= ordres.length) { lien.destroy(); ok(lignes.at(-1).replace(/^[+:]/, "")); }
  });
  lien.write(ordres.join("\r\n") + "\r\n");
});

const pages = {
  "/": async () => [200, accueil() + (PRIX ? " Une place coûte " + PRIX + " euros." : "") + (CAISSE ? " Il reste " + await caisse("GET places") + " places." : "")],
  "/vivante": () => [200, "oui"],
  "/prete": async () => Date.now() < ouverture ? [503, "pas encore"] : [200, CAISSE ? "oui, et la caisse aussi : " + await caisse("PING") : "oui"],
  "/acheter": async () => { const reste = Number(await caisse("DECR places")); return reste < 0 ? [409, "Complet !"] : [200, "Une place pour toi. Il en reste " + reste + "."]; }
};

const serveur = http.createServer(async (demande, reponse) => {
  const chemin = demande.url.split("?")[0];
  let code = 404, texte = "Cette page n'existe pas.";
  if (Date.now() < ouverture && chemin !== "/prete") [code, texte] = [503, "La billetterie ouvre bientôt."];
  else if (pages[chemin]) try { [code, texte] = await pages[chemin](); } catch (e) { [code, texte] = [503, "La caisse est fermée : " + e.message]; }
  reponse.writeHead(code, { "Content-Type": "text/plain; charset=utf-8" });
  reponse.end(texte + "\n" + (chemin === "/" ? "(version " + VERSION + ", servie par " + os.hostname() + ")\n" : ""));
  if (chemin === "/" || chemin === "/acheter") console.log(demande.method + " " + chemin + " " + code);
});
serveur.listen(Number(PORT), () => console.log("Billetterie " + VERSION + " : j'écoute sur le port " + PORT + "."));

// Kubernetes prévient avant d'arrêter : on finit les demandes en cours, puis on part.
process.on("SIGTERM", () => { console.log("Je ferme le guichet."); serveur.close(() => process.exit(0)); });
