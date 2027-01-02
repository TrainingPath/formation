/* Les factures : la liste, une facture, son texte, et l'annulation. */
import { Router } from "express";
import { factures } from "./donnees.js";
import { connecte } from "./session.js";
import { echapper, euros, page } from "./pages.js";

const routes = Router();

routes.get("/factures", connecte, (req, res) => {
  const miennes = factures.filter(f => f.client === req.client.id);
  res.send(page(req, "Mes factures", `<ul class="plaques">
${miennes.map(f => `<li><a href="/factures/${f.numero}"><b>${f.numero}</b> ${echapper(f.gare)}, ${euros(f.montant)}</a></li>`).join("\n")}
</ul>`));
});

routes.get("/factures/:numero", connecte, (req, res) => {
  const f = factures.find(f => f.numero === Number(req.params.numero));
  if (!f) return res.status(404).send(page(req, "Facture introuvable", "<p>Aucune facture ne porte ce numéro.</p>"));
  res.send(page(req, "Facture " + f.numero, `<p>Gare : ${echapper(f.gare)}</p>
<p>Casier ${f.casier}, ${f.jours} jour(s)</p>
<p>Montant : ${euros(f.montant)}, ${f.etat}</p>
<p><a href="/factures/${f.numero}/texte">Version à imprimer</a></p>
<form method="post" action="/factures/${f.numero}/annuler"><button>Annuler la location</button></form>`));
});

routes.get("/factures/:numero/texte", connecte, (req, res) => {
  const f = factures.find(f => f.numero === Number(req.params.numero));
  if (!f) return res.status(404).send("Aucune facture ne porte ce numéro.\n");
  res.type("text/plain").send(`BAGAVELLE, facture ${f.numero} du ${f.date}\n${f.gare}, casier ${f.casier}\n${f.jours} jour(s) : ${euros(f.montant)}\n`);
});

routes.post("/factures/:numero/annuler", connecte, (req, res) => {
  const f = factures.find(f => f.numero === Number(req.params.numero));
  if (!f) return res.status(404).send(page(req, "Facture introuvable", "<p>Aucune facture ne porte ce numéro.</p>"));
  f.etat = "annulée";
  res.redirect(303, "/factures/" + f.numero);
});

export default routes;
