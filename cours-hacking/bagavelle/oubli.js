/* « Mot de passe oublié ? » */
import { Router } from "express";
import { clients } from "./donnees.js";
import { envoyer } from "./courrier.js";
import { accepter, ranger } from "./motdepasse.js";
import { page } from "./pages.js";

const routes = Router();
export const demandes = new Map();               // jeton → client
let suivant = 5000;

routes.get("/oubli", (req, res) => {
  res.send(page(req, "Mot de passe oublié", `<form method="post" action="/oubli">
<label>Ton adresse <input name="courriel" type="email"></label>
<button>Recevoir un lien</button>
</form>`));
});

routes.post("/oubli", (req, res) => {
  const client = clients.find(c => c.courriel === req.body.courriel);
  if (!client) return res.status(404).send(page(req, "Mot de passe oublié", "<p>Cette adresse nous est inconnue.</p>"));
  const jeton = String(++suivant);
  demandes.set(jeton, client.id);
  envoyer(client.courriel, "Ton nouveau mot de passe", `Choisis-le ici : http://${req.get("Host")}/nouveau?jeton=${jeton}`);
  res.send(page(req, "Regarde ta boîte", "<p>Un lien vient de partir.</p>"));
});

routes.get("/nouveau", (req, res) => {
  res.send(page(req, "Nouveau mot de passe", `<form method="post" action="/nouveau">
<input type="hidden" name="jeton" value="${req.query.jeton}">
<label>Nouveau mot de passe <input name="mdp" type="password"></label>
<button>Enregistrer</button>
</form>`));
});

routes.post("/nouveau", (req, res) => {
  const client = clients.find(c => c.id === demandes.get(req.body.jeton));
  if (!client) return res.status(400).send(page(req, "Lien inconnu", "<p>Ce lien ne marche pas.</p>"));
  const refus = accepter(req.body.mdp);
  if (refus) return res.status(400).send(page(req, "Nouveau mot de passe", `<p class="alerte">${refus}</p>`));
  client.mdp = ranger(req.body.mdp);
  res.redirect(303, "/connexion");
});

export default routes;
