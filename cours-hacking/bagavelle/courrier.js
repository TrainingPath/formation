/* Sur le site d'essai, aucun message ne part : ils s'écrivent dans courriers.txt. */
import { appendFileSync } from "node:fs";

export function envoyer(a, sujet, texte) {
  appendFileSync("courriers.txt", `À : ${a}\nObjet : ${sujet}\n${texte}\n\n`);
}
