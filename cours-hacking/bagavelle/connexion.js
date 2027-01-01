/* Entrer, et sortir. */
import { Router } from "express";
import { clients } from "./donnees.js";
import { verifier } from "./motdepasse.js";
import { fermerSession, ouvrirSession } from "./session.js";
import { page } from "./pages.js";

const routes = Router();

const formulaire = (req, message = "") => page(req, "Connexion", `<p class="alerte">${message}</p>
<form method="post" action="/connexion">
<label>Adresse <input name="courriel" type="email"></label>
<label>Mot de passe <input name="mdp" type="password"></label>
<button>Entrer</button>
</form>
<p><a href="/oubli">Mot de passe oublié ?</a></p>`);

routes.get("/connexion", (req, res) => res.send(formulaire(req)));

routes.post("/connexion", (req, res) => {
  const { courriel, mdp } = req.body;
  const client = clients.find(c => c.courriel === courriel.trim().toLowerCase());
  if (!client) return res.status(404).send(formulaire(req, "Aucun compte avec cette adresse."));
  if (!verifier(mdp, client.mdp)) return res.status(401).send(formulaire(req, "Mot de passe incorrect."));
  ouvrirSession(req, res, client);
  res.redirect(303, "/compte");
});

routes.get("/deconnexion", (req, res) => {
  fermerSession(req, res);
  res.redirect(303, "/");
});

export default routes;
