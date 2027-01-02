/* L'habillage commun à toutes les pages. */
const SIGNES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const echapper = texte => String(texte).replace(/[&<>"']/g, signe => SIGNES[signe]);
export const euros = nombre => nombre.toFixed(2).replace(".", ",") + " €";

export function page(req, titre, corps) {
  const moi = req.client;
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titre} | Bagavelle</title>
<link rel="stylesheet" href="/style.css">
<script src="/app.js" defer></script>
</head>
<body>
<header>
<a class="logo" href="/">Bagavelle</a>
<nav>
<a href="/gares">Gares</a>
<a href="/avis">Avis</a>
${moi ? `<a href="/factures">Factures</a>\n<a href="/compte">${echapper(moi.nom)}</a>` : `<a href="/connexion">Connexion</a>`}
</nav>
</header>
<main>
<h1>${titre}</h1>
${corps}
</main>
<footer><a href="/conditions.txt">Conditions</a></footer>
</body>
</html>
`;
}
