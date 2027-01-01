/* Les pages du personnel. */
import { Router } from "express";
import { clients, gares } from "./donnees.js";
import { agent, connecte } from "./session.js";
import { echapper, page } from "./pages.js";

const routes = Router();

routes.get("/agents", connecte, agent, (req, res) => {
  res.send(page(req, "Le personnel", `<ul>
<li><a href="/agents/clients">Les clients</a></li>
<li><a href="/agents/export">Tout exporter</a></li>
</ul>
<form method="post" action="/agents/ouvrir"><label>Casier <input name="casier"></label><button>Ouvrir à distance</button></form>`));
});

routes.get("/agents/clients", connecte, agent, (req, res) => {
  res.send(page(req, "Les clients", `<ul>
${clients.map(c => `<li>${echapper(c.nom)}, ${echapper(c.courriel)}</li>`).join("\n")}
</ul>`));
});

routes.get("/agents/export", connecte, (req, res) => {
  res.type("text/csv").send("nom;adresse;ville\n" + clients.map(c => `${c.nom};${c.courriel};${c.ville}`).join("\n") + "\n");
});

routes.post("/agents/ouvrir", (req, res) => {
  res.send(`Le casier ${echapper(req.body.casier)} est ouvert.\n`);
});

export default routes;
