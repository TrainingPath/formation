/* Qui est là ? Un numéro dans un cookie, et la liste des numéros côté site. */
import { clients } from "./donnees.js";

export const sessions = new Map();               // numéro → { client }
let dernier = 1000;

export function session(req, res, next) {
  const morceau = (req.get("Cookie") || "").split("; ").find(m => m.startsWith("sid="));
  req.sid = morceau ? morceau.slice(4) : "";
  req.session = sessions.get(req.sid);
  req.client = req.session && clients.find(c => c.id === req.session.client);
  next();
}

export function ouvrirSession(req, res, client) {
  const sid = req.sid || String(++dernier);      // 1001, 1002, 1003…
  sessions.set(sid, { client: client.id });
  res.cookie("sid", sid);
}

export function fermerSession(req, res) {
  res.clearCookie("sid");
}

/* Deux gardiens, à poser devant une page. */
export function connecte(req, res, next) {
  if (!req.client) return res.redirect(303, "/connexion");
  next();
}

export function agent(req, res, next) {
  if (!req.client || req.client.role !== "agent") return res.status(403).send("Réservé au personnel.");
  next();
}
