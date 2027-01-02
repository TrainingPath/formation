/* Ce que les gens pensent de nous. */
import { Router } from "express";
import { avis } from "./donnees.js";
import { connecte } from "./session.js";
import { page } from "./pages.js";

const routes = Router();

routes.get("/avis", (req, res) => {
  res.send(page(req, "Vos avis", `${avis.map(a => `<article>
<p>${a.texte}</p>
<p class="signature">${"★".repeat(a.note)} ${a.par}${a.site ? ` <a href="${a.site}">son site</a>` : ""}</p>
</article>`).join("\n")}
<form method="post" action="/avis">
<label>Ton avis <textarea name="texte"></textarea></label>
<label>Ton site <input name="site"></label>
<button>Publier</button>
</form>`));
});

routes.post("/avis", connecte, (req, res) => {
  avis.unshift({ par: req.client.nom, note: 5, texte: req.body.texte, site: req.body.site });
  res.redirect(303, "/avis");
});

export default routes;
