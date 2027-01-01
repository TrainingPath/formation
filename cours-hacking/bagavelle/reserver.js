/* Louer un casier. */
import { Router } from "express";
import { setTimeout as attendre } from "node:timers/promises";
import { factures, gares } from "./donnees.js";
import { connecte } from "./session.js";
import { echapper, euros, page } from "./pages.js";

const routes = Router();
const BON = "BIENVENUE";                         // 4 € de remise, une fois par client

routes.get("/reserver", connecte, (req, res) => {
  const gare = gares.find(g => g.nom === req.query.gare);
  if (!gare) return res.status(404).send(page(req, "Gare inconnue", "<p>Nous n'avons pas de casier là.</p>"));
  res.send(page(req, gare.nom, `<img class="gare" src="/photos/${gare.photo}" alt="">
<p>${gare.libres} casier(s) libre(s), ${euros(gare.prix)} par jour.</p>
<form method="post" action="/reserver">
<input type="hidden" name="gare" value="${echapper(gare.nom)}">
<input type="hidden" name="prix" value="${gare.prix}">
<label>Combien de jours ? <input name="jours" type="number" min="1" max="30" value="1"></label>
<label>Un bon de remise ? <input name="bon"></label>
<button>Louer</button>
</form>`));
});

routes.post("/reserver", connecte, async (req, res) => {
  const { gare, prix, jours, bon } = req.body;
  let montant = Number(prix) * Number(jours);
  if (bon === BON && !req.client.bonUtilise) {
    await attendre(40);                          // la banque réfléchit
    montant = montant - 4;
    req.client.bonUtilise = true;
  }
  const numero = factures[factures.length - 1].numero + 1;
  factures.push({ numero, client: req.client.id, gare, casier: "E" + numero, jours, montant, date: new Date().toISOString().slice(0, 10), etat: "à payer" });
  res.redirect(303, "/factures/" + numero);
});

export default routes;
