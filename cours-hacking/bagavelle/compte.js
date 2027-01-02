/* La page de chacun : son nom, sa ville, son adresse. */
import { Router } from "express";
import { clients } from "./donnees.js";
import { connecte, fermerSession } from "./session.js";
import { echapper, page } from "./pages.js";

const routes = Router();

routes.get("/compte", connecte, (req, res) => {
  const c = req.client;
  res.send(page(req, "Mon compte", `<form method="post" action="/compte">
<label>Nom <input name="nom" value="${echapper(c.nom)}"></label>
<label>Ville <input name="ville" value="${echapper(c.ville)}"></label>
<button>Enregistrer</button>
</form>
<form method="post" action="/compte/courriel">
<label>Adresse <input name="courriel" type="email" value="${echapper(c.courriel)}"></label>
<button>Changer d'adresse</button>
</form>
<p><a href="/deconnexion">Sortir</a> <a href="/compte/supprimer">Supprimer mon compte</a></p>`));
});

routes.post("/compte", connecte, (req, res) => {
  Object.assign(req.client, req.body);           // on garde tout ce que le formulaire envoie
  res.redirect(303, "/compte");
});

routes.post("/compte/courriel", connecte, (req, res) => {
  req.client.courriel = req.body.courriel;
  res.redirect(303, "/compte");
});

routes.get("/compte/supprimer", connecte, (req, res) => {
  clients.splice(clients.indexOf(req.client), 1);
  fermerSession(req, res);
  res.redirect(303, "/");
});

export default routes;
