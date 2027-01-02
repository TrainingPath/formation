/* Les mots de passe : lesquels on accepte, et comment on les garde. */
import { createHash } from "node:crypto";

/* Dit ce qui ne va pas, ou "" si tout va bien. */
export function accepter(mdp) {
  if (!/^(?=.*[A-Z])(?=.*\d).{6,12}$/.test(mdp)) return "Il faut de 6 à 12 signes, avec une majuscule et un chiffre.";
  return "";
}

export function ranger(mdp) {
  return createHash("sha256").update(mdp).digest("hex");
}

export function verifier(mdp, range) {
  return ranger(mdp) === range;
}
