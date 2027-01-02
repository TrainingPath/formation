/* Les photos : celles des gares, et celles que les clients envoient. */
import { Router, raw } from "express";
import { readFileSync, writeFileSync } from "node:fs";
import { extname } from "node:path";
import { connecte } from "./session.js";

const routes = Router();

routes.get("/photos/:nom", (req, res) => {
  const nom = req.params.nom;
  try {
    res.type(extname(nom)).send(readFileSync("photos/" + nom));
  } catch {
    res.status(404).send("Pas de photo à ce nom.\n");
  }
});

/* L'application envoie la photo telle quelle : PUT /photos/valise.png */
routes.put("/photos/:nom", connecte, raw({ type: "*/*", limit: "50mb" }), (req, res) => {
  writeFileSync("photos/" + req.params.nom, req.body);
  res.status(201).send("/photos/" + req.params.nom + "\n");
});

export default routes;
