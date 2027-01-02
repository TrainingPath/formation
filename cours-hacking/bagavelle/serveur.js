/* Bagavelle : des casiers dans six gares. Le site d'essai. */
import express from "express";
import { session } from "./session.js";
import { page } from "./pages.js";
import connexion from "./connexion.js";
import oubli from "./oubli.js";
import compte from "./compte.js";
import factures from "./factures.js";
import gares from "./gares.js";
import reserver from "./reserver.js";
import avis from "./avis.js";
import photos from "./photos.js";
import apercu from "./apercu.js";
import api from "./api.js";
import agents from "./agents.js";
import guichet from "./guichet.js";

const app = express();
app.use(express.static("public"));
app.use(express.static("."));                    // pour conditions.txt
app.use(express.urlencoded());
app.use(express.json());
app.use(session);

app.get("/", (req, res) => {
  res.send(page(req, "Pose ta valise, garde tes mains", `<p>Des casiers dans six gares, dès 3,50 € par jour.</p>
<!-- TODO Karim : retirer /etat avant la mise en ligne -->
<p><a class="bouton" href="/gares">Choisir une gare</a></p>
<p id="libres"></p>`));
});

app.get("/.well-known/security.txt", (req, res) => res.sendFile("security.txt", { root: "public" }));

app.get("/etat", (req, res) => {
  res.json({ version: "2.3.0", node: process.version, base: "essai", casiers: 214 });
});

for (const routes of [connexion, oubli, compte, factures, gares, reserver, avis, photos, apercu, api, agents, guichet]) {
  app.use(routes);
}

// Le site d'essai ne répond qu'à cet ordinateur
app.listen(3000, "127.0.0.1", () => console.log("Bagavelle écoute sur http://localhost:3000"));
