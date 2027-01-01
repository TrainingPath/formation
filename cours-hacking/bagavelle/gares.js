/* Les gares, et la recherche. */
import { Router } from "express";
import { gares } from "./donnees.js";
import { echapper, euros, page } from "./pages.js";

const routes = Router();

routes.get("/gares", (req, res) => {
  const q = (req.query.q || "").trim();
  const trouvees = gares.filter(g => g.nom.toLowerCase().includes(q.toLowerCase()));
  res.send(page(req, "Nos gares", `<form action="/gares">
<label>Chercher <input name="q" value="${echapper(q)}"></label>
<button>Chercher</button>
</form>
<ul class="plaques">
${trouvees.map(g => `<li><a href="/reserver?gare=${encodeURIComponent(g.nom)}"><b>${g.libres}</b> ${echapper(g.nom)}, ${euros(g.prix)} par jour</a></li>`).join("\n")}
</ul>
<p>${trouvees.length} gare(s)</p>`));
});

export default routes;
