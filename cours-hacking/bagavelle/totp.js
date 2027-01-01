/* Le code à six chiffres d'un téléphone (RFC 6238). Le site et le téléphone partagent un secret, et font le même calcul avec l'heure. */
import { createHmac } from "node:crypto";

const LETTRES = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const octets = secret => Buffer.from([...secret].map(l => LETTRES.indexOf(l).toString(2).padStart(5, "0")).join("").match(/.{8}/g).map(b => parseInt(b, 2)));

/* Le numéro du moment : il augmente de 1 toutes les 30 secondes. */
export const moment = () => Math.floor(Date.now() / 30000);

export function code(secret, n = moment()) {
  const compteur = Buffer.alloc(8);
  compteur.writeUInt32BE(n, 4);
  const h = createHmac("sha1", octets(secret)).update(compteur).digest();
  return String((h.readUInt32BE(h[19] & 15) & 0x7fffffff) % 1000000).padStart(6, "0");
}
