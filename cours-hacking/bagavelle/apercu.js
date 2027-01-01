/* « Colle l'adresse d'une photo, on va la chercher. » */
import { Router } from "express";
import { connecte } from "./session.js";

const routes = Router();

routes.get("/apercu", connecte, async (req, res) => {
  try {
    const r = await fetch(req.query.adresse);
    res.type(r.headers.get("content-type")).send(await r.text());
  } catch {
    res.status(502).send("Cette adresse ne répond pas.\n");
  }
});

export default routes;
