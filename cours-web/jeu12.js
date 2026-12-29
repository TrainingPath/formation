var JEU = {
  livre: "La Fenêtre de fil",
  titre: "Le plan à la craie",
  decor: "clairevoie2",
  decorFin: "chambre",
  avant: "Il y a bien quelqu'un dans la fenêtre 404 : Filigrane, blanc sur blanc. Loquet, la gargouille, vient de perdre un vieux plan du palais, dessiné d'une écriture d'enfant.",
  debut: "Des cases, des étages, des noms qui dépassent. Et une croix rouge, avec deux mots : « ma fenêtre ». « On est où, nous ? » demande Tison. La Fileuse tourne le plan dans tous les sens. Elle coud ici depuis cent ans, et n'a jamais demandé. « Dans un débarras, dit-elle. Je crois. »",
  but: "Redessine le plan, et trouve ce que cache la croix.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "La craie s'efface sous les doigts : il faut tout recopier. « Trois colonnes, pareilles, dit Tison. Et les pièces, rangées dedans comme des chocolats. »",
      demande: "Fais de <code>.plan</code> une grille de trois colonnes égales, qui remplissent sa largeur.",
      reponses: [".plan {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n}", ".plan {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n}"],
      faux: [
        { t: ".plan {\n  grid-template-columns: repeat(3, 1fr);\n}", non: "Les colonnes sont prêtes, mais personne n'a dit que c'était une grille." },
        { t: ".plan {\n  display: grid;\n  grid-template-columns: repeat(3, 100px);\n}", non: "Trois colonnes de cent pixels, et la moitié de la page qui reste vide." },
        { t: ".plan {\n  display: grid;\n  grid-template-columns: 3fr;\n}", non: "Une seule colonne, très grosse part. Il en faut trois." },
        { t: ".plan {\n  display: flex;\n}", non: "Sur un fil, tout tient dans une seule rangée. Un palais a des étages." }
      ],
      preuve: { lang: "web", dans: ["<style>", "* { margin: 0; }", ".plan { width: 600px; }", ".plan p { background-color: gold; border: 1px solid brown; }", "@", "</style>", "<div class=\"plan\"><p>tour</p><p>galerie</p><p>phare</p><p>cuisine</p><p>escalier</p><p>grenier</p></div>"], essai: ["const r = $$(\".plan p\").map(x => x.getBoundingClientRect()); console.log(\"Colonnes : \" + new Set(r.map(x => x.left)).size + \", rangées : \" + new Set(r.map(x => x.top)).size)", "console.log(\"Largeur d'une case : \" + r[0].width)"], sortie: "Colonnes : 3, rangées : 2\nLargeur d'une case : 200" },
      indices: ["Deux déclarations : dire que c'est une grille, puis décrire ses colonnes.", "<code>grid-template-columns</code> reçoit une valeur par colonne.", "Une part égale s'écrit <code>1fr</code>. Il en faut trois."],
      reussite: "Les pièces tombent dans leurs cases, avec un bruit de dés. La tour. La galerie. La cuisine.",
      trouve: "<code>fr</code> : une part de la place disponible."
    },
    {
      type: "toucher", code: true,
      recit: "Au dernier étage, une seule pièce prend toute la largeur du plan. Comme si, pour qui l'a dessinée, elle comptait plus que le reste du palais.",
      demande: "Quelle règle l'étale sur toute la rangée ?",
      montre: ["<style>", "  .plan { display: grid; grid-template-columns: repeat(3, 1fr); }", "  .chambre { background-color: gold; @ }", "</style>", "<div class=\"plan\">", "  <p>tour</p><p>galerie</p><p>phare</p>", "  <p class=\"chambre\">ma fenêtre</p>", "</div>"],
      choix: [
        { t: "grid-column: span 2;", non: "Deux colonnes sur trois : il reste un trou au bout." },
        { t: "width: 100%;", non: "Cent pour cent… de sa propre case. Elle n'a pas bougé." },
        { t: "flex: 1;", non: "Ça, c'était sur le fil. Dans une grille, on parle en colonnes." },
        { t: "grid-column: 1 / -1;", oui: true }
      ],
      preuve: { lang: "web", essai: ["const p = $(\".plan\").getBoundingClientRect(), c = $(\".chambre\").getBoundingClientRect(); console.log(\"Elle prend \" + Math.round(c.width / p.width * 100) + \" % de la rangée\")"], sortie: "Elle prend 100 % de la rangée" },
      indices: ["Il faut aller de la première ligne de la grille à la dernière.", "Les lignes se comptent aussi depuis la fin.", "La dernière porte le numéro moins un."],
      reussite: "La pièce s'étire d'un bord à l'autre. La croix est en plein milieu. « C'est grand, pour un débarras », dit Tison.",
      trouve: "<code>1 / -1</code> : de la première ligne de la grille à la dernière."
    },
    {
      type: "ecrire",
      recit: "Au dos, il y a un second plan, plus petit : le dernier étage tout seul, écrit avec des mots. Un mot par case. L'un d'eux a été repassé trois fois.",
      demande: "Quelle zone se trouve juste sous la chambre, aussi large qu'elle ?",
      montre: ["grid-template-columns: 1fr 1fr 1fr;", "grid-template-areas:", "  \"couloir couloir  couloir\"", "  \"linge   chambre  chambre\"", "  \"linge   cachette cachette\";"],
      reponses: ["cachette", "la cachette"],
      faux: [
        { t: "linge", non: "Le linge est à côté : une colonne, sur deux étages." },
        { t: "couloir", non: "Le couloir est au-dessus, et il prend les trois colonnes." }
      ],
      preuve: { lang: "web", dans: ["<style>", "* { margin: 0; }", ".etage {", "display: grid;", "@", "}", "</style>", "<div class=\"etage\">", "<p style=\"grid-area: couloir\">couloir</p><p style=\"grid-area: linge\">linge</p><p style=\"grid-area: chambre\">chambre</p><p style=\"grid-area: cachette\">cachette</p>", "</div>"], essai: ["const zones = $$(\"p\").map(x => [x.textContent, x.getBoundingClientRect()]), c = zones[2][1]; console.log(zones.filter(([, r]) => r.top === c.bottom && r.left === c.left && r.width === c.width).map(([n]) => n).join())"], sortie: "cachette" },
      indices: ["Chaque ligne entre guillemets est une rangée de cases.", "La chambre occupe les deux dernières colonnes de la deuxième rangée.", "Regarde les deux mots qui sont juste en dessous."],
      reussite: "Une cachette, sous la chambre. « Pour cacher quoi ? » dit la Fileuse. Tison regarde le grand carré blanc. « Pour cacher <strong>qui</strong>. »",
      trouve: "Une chambre, et dessous, une cachette aussi large qu'elle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Dessine-moi l'intérieur, demande la Fileuse. Que je sache où je mets les pattes. » Sur le plan, tout est noté : la fenêtre en haut, d'un mur à l'autre. Dessous, le lit à gauche, le coffre à droite.",
      demande: "Fais de <code>.chambre</code> une grille : deux colonnes égales, et le plan des trois zones.",
      montre: [".fenetre { grid-area: fenetre; }", ".lit     { grid-area: lit; }", ".coffre  { grid-area: coffre; }"],
      reponses: [".chambre {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  grid-template-areas:\n    \"fenetre fenetre\"\n    \"lit coffre\";\n}"],
      faux: [
        { t: ".chambre {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  grid-template-areas:\n    \"fenetre\"\n    \"lit coffre\";\n}", non: "Toutes les rangées doivent avoir autant de mots. Pour s'étaler, un nom se répète." },
        { t: ".chambre {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  grid-template-areas:\n    \"fenetre fenetre\"\n    \"coffre lit\";\n}", non: "Le lit et le coffre ont échangé leurs places. La Fileuse s'est cogné quatre genoux." },
        { t: ".chambre {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  grid-template-areas:\n    \"lit coffre\"\n    \"fenetre fenetre\";\n}", non: "La fenêtre est par terre. C'est pratique pour les souris." }
      ],
      preuve: { lang: "web", dans: ["<style>", "* { margin: 0; }", ".chambre { width: 400px; }", ".chambre p { background-color: gold; border: 1px solid brown; }", ".fenetre { grid-area: fenetre; } .lit { grid-area: lit; } .coffre { grid-area: coffre; }", "@", "</style>", "<div class=\"chambre\"><p class=\"lit\">lit</p><p class=\"coffre\">coffre</p><p class=\"fenetre\">fenêtre</p></div>"], essai: ["$$(\"p\").map(x => [x.textContent, x.getBoundingClientRect()]).sort(([, a], [, b]) => a.top - b.top || a.left - b.left).forEach(([nom, r]) => console.log(nom + \" : \" + (r.left ? \"à droite\" : \"à gauche\") + \", large de \" + r.width))"], sortie: "fenêtre : à gauche, large de 400\nlit : à gauche, large de 200\ncoffre : à droite, large de 200" },
      indices: ["Trois propriétés : la grille, ses colonnes, son plan.", "Dans <code>grid-template-areas</code>, chaque rangée est un texte entre guillemets.", "La fenêtre prend les deux colonnes : son nom s'écrit deux fois."],
      reussite: "Elle avance, une patte devant l'autre, et tire sur les draps qui couvrent les meubles de son débarras. Dessous, il y a un lit. Tout petit."
    }
  ],
  fin: "Un lit d'enfant. Un voilier en bois. Des étoiles au papier peint. « Cent ans que je couds dans une chambre », murmure la Fileuse. Et la fenêtre 404 est posée très bas. Trop bas pour quelqu'un de grand. Juste à la bonne hauteur, pour quelqu'un de sept ans.",
  acquis: "Tu sais dessiner une page sur une grille, et nommer ses zones.",
  suite: "Sur le mur, au crayon, des traits : un enfant qu'on mesurait. Six ans. Sept ans. Sept ans et demi. Puis plus rien. « Il a grandi, dit Tison. Ils font tous ça. » Sur la toile, l'écriture arrive très vite, toute penchée : « <em>Non. Il revient ce soir.</em> »"
};
