/* La tablette du guichet : ouvrir un casier à quelqu'un qui a perdu son code. */
import { Router } from "express";
import { createHash } from "node:crypto";
import { page } from "./pages.js";

const routes = Router();
const empreinte = texte => createHash("sha256").update(texte).digest("hex");
const EQUIPE = new Map([
  ["ines", empreinte("casier-du-fond-7")],
  ["admin", empreinte("admin")],                 // pour les essais. À retirer !
]);
const ouverts = new Map();                       // numéro → nom
let dernier = 300;
const numero = req => ((req.get("Cookie") || "").match(/guichet=(\d+)/) || [])[1];

routes.get("/guichet", (req, res) => {
  res.send(page(req, "Le guichet", ouverts.has(numero(req)) ? `<form method="post" action="/guichet/ouvrir">
<label>Casier <input name="casier"></label>
<button>Ouvrir</button>
</form>
<p><a href="/guichet/sortir">Sortir</a></p>` : `<form method="post" action="/guichet">
<label>Nom <input name="nom"></label>
<label>Code <input name="code" type="password"></label>
<button>Entrer</button>
</form>`));
});

routes.post("/guichet", (req, res) => {
  const { nom, code } = req.body;
  if (!EQUIPE.has(nom)) return res.status(404).send("Ce nom n'est pas dans l'équipe.\n");
  if (EQUIPE.get(nom) !== empreinte(code)) return res.status(401).send("Ce n'est pas le bon code.\n");
  ouverts.set(String(++dernier), nom);
  res.cookie("guichet", dernier);
  res.redirect(303, "/guichet");
});

routes.post("/guichet/ouvrir", (req, res) => {
  if (!ouverts.has(numero(req))) return res.redirect(303, "/guichet");
  res.send(page(req, "C'est ouvert", `<p>Casier ${req.body.casier}</p>`));
});

routes.get("/guichet/sortir", (req, res) => {
  res.clearCookie("guichet");
  res.redirect(303, "/guichet");
});

export default routes;
