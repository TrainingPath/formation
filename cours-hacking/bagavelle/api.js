/* Ce que demande l'application, en JSON. */
import { Router } from "express";
import { clients, factures, gares } from "./donnees.js";
import { connecte } from "./session.js";

const routes = Router();

routes.use("/api", (req, res, next) => {
  res.set("Access-Control-Allow-Origin", req.get("Origin") || "*");
  res.set("Access-Control-Allow-Credentials", "true");
  next();
});

routes.get("/api/gares", (req, res) => res.json(gares));

routes.get("/api/moi", connecte, (req, res) => res.json(req.client));

routes.get("/api/factures", connecte, (req, res) => {
  res.json(factures.filter(f => f.client === req.client.id));
});

/* L'ancienne application s'en sert encore, paraît-il. */
routes.get("/api/v1/factures", (req, res) => {
  res.json(factures.filter(f => f.client === Number(req.query.client)));
});

export default routes;
