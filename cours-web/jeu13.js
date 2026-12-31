var JEU = {
  livre: "La Fenêtre de fil",
  titre: "Rétrécis-toi",
  decor: "chambre",
  avant: "La fenêtre 404 est celle d'une chambre d'enfant. Filigrane y attend quelqu'un, qui doit revenir « ce soir ». La Fileuse ne le voit pas. Tison, si.",
  debut: "La porte s'entrouvre. C'est Loquet, haut comme trois pommes, qui s'est trompé de couloir. Il lève le nez vers la toile. « Bonsoir, vous deux », dit-il poliment. Et il s'en va. Vous <strong>deux</strong> ? La Fileuse pose son aiguille. « Tison le voit. Cette gargouille le voit. Qu'ont-ils de pareil, ces deux-là ? »",
  but: "Trouve pourquoi certains voient Filigrane, et pas les autres.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Une fenêtre prend la largeur du regard qui s'y pose, dit la Fileuse. Large pour les uns, étroite pour les autres. À condition qu'elle ne fasse pas semblant. »",
      demande: "Quelle ligne de l'en-tête lui fait prendre la vraie largeur ?",
      montre: ["<head>", "  @", "</head>"],
      choix: [
        { t: "<meta charset=\"UTF-8\">", non: "Les accents, encore ? Ils vont très bien, merci." },
        { t: "<title>Large ou étroite</title>", non: "Un joli titre d'onglet. La page se croit toujours large de 980 pixels." },
        { t: "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">", oui: true },
        { t: "<link rel=\"stylesheet\" href=\"etroite.css\">", non: "Une feuille de plus. Mais la page se croit toujours large de 980 pixels." }
      ],
      preuve: { lang: "web", essai: ["const m = $$(\"meta[name=viewport]\")[0]; console.log(\"Largeur prise par la page : \" + (m && m.content.includes(\"width=device-width\") ? \"celle de l'écran\" : \"aucune indication\"))"], sortie: "Largeur prise par la page : celle de l'écran" },
      indices: ["C'est une balise <code>meta</code>, comme celle des accents.", "Elle parle de <em>viewport</em>, la partie qu'on voit.", "Son contenu veut dire « largeur = largeur de l'appareil »."],
      reussite: "La toile frémit. Elle se resserre pour Tison, s'élargit pour toi, se resserre encore. « Bien, dit la Fileuse. Elle regarde qui la regarde. »",
      trouve: "Une fenêtre prend la largeur du regard qui s'y pose."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Avant de découdre quoi que ce soit, elle te montre sur un chiffon. Deux regards sur la même page : un petit, de 360 pixels, puis un grand, de 1024.",
      demande: "De quelle couleur chacun voit-il le mot ? Une réponse par ligne.",
      montre: ["<style>", "  .mot { color: blue; }", "", "  @media (min-width: 768px) {", "    .mot { color: white; }", "  }", "</style>", "<p class=\"mot\">coucou</p>"],
      reponses: ["blue\nwhite", "bleu\nblanc"],
      faux: [
        { t: "white\nblue", non: "C'est l'inverse. La condition commence à 768 et monte : elle est pour les grands." },
        { t: "blue\nblue", non: "Pour 1024, la condition est remplie : la seconde règle passe après, et gagne." },
        { t: "white\nwhite", non: "À 360, la condition n'est pas remplie : ce qui est dedans n'existe pas." }
      ],
      preuve: { lang: "web", entree: "360\n1024", essai: ["console.log(getComputedStyle($(\".mot\")).color === \"rgb(0, 0, 255)\" ? \"blue\" : \"white\")"], sortie: "blue\nwhite" },
      indices: ["<code>min-width: 768px</code> : à partir de 768, et au-dessus.", "360 est en dessous. 1024 est au-dessus.", "Quand la condition est remplie, sa règle est la dernière lue : elle l'emporte."],
      reussite: "Bleu pour les petits. Blanc pour les grands. Du blanc… sur du blanc. La Fileuse s'arrête, l'aiguille en l'air. « Oh. »",
      trouve: "<code>min-width</code> : à partir de cette largeur, et au-dessus."
    },
    {
      type: "toucher", code: true,
      recit: "Elle court à la vieille couture, et la défait point par point. La règle de Filigrane n'était pas seule. Il y avait autre chose autour, si serré qu'on ne le sentait pas.",
      demande: "Touche la ligne qui décide <strong>qui</strong> ne le verra pas.",
      choix: [
        { t: "#lui { color: midnightblue; }", non: "Au départ, il est bleu nuit. Bien visible, pour tout le monde." },
        { t: "/* Que les grands ne le voient pas. */", non: "Ça, c'est le souhait. Un commentaire raconte, il n'agit pas. Quelle ligne obéit ?" },
        { t: "@media (min-width: 768px) {", oui: true },
        { t: "  #lui { color: white; } }", non: "Celle-là dit <strong>comment</strong> on le cache. Pas à qui." }
      ],
      preuve: { lang: "web", dans: ["<style>", "@", "</style>", "<p id=\"lui\">Filigrane</p>"], entree: "360\n1024", essai: ["console.log(\"Un regard de \" + innerWidth + \" : \" + (getComputedStyle($(\"#lui\")).color === \"rgb(255, 255, 255)\" ? \"blanc sur blanc\" : \"bleu nuit\"))"], sortie: "Un regard de 360 : bleu nuit\nUn regard de 1024 : blanc sur blanc" },
      indices: ["Une ligne fait le tri entre les regards.", "Elle pose une condition.", "Elle commence par une arobase."],
      reussite: "À partir de 768 pixels : les grands. Pour les petits, il n'a jamais été caché. Loquet l'a vu. Tison l'a vu. « Je l'avais DIT », dit Tison.",
      trouve: "Filigrane n'est invisible que pour les grands regards."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Couds-moi la même condition, demande la Fileuse. Sur n'importe quoi. Je veux être sûre d'avoir compris ce que j'ai fait. » Sa voix n'est pas tout à fait comme d'habitude.",
      demande: "À partir de 768 pixels, donne à <code>.galerie</code> trois colonnes égales.",
      montre: [".galerie {", "  display: grid;", "  grid-template-columns: 1fr;", "}", "@"],
      reponses: ["@media (min-width: 768px) {\n  .galerie {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}"],
      faux: [
        { t: "@media (max-width: 768px) {\n  .galerie {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}", non: "À l'envers : trois colonnes pour les petits regards, et une seule pour les grands." },
        { t: ".galerie {\n  grid-template-columns: repeat(3, 1fr);\n}", non: "Trois colonnes pour tout le monde. Même à 360 pixels, où l'on ne lit plus rien." },
        { t: "@media (min-width: 768px) {\n  grid-template-columns: repeat(3, 1fr);\n}", non: "Trois colonnes, mais pour qui ? Dans la condition, il faut encore un sélecteur." },
        { t: "@media (min-width: 768px) {\n  .galerie {\n    grid-template-columns: repeat(3, 1fr);\n  }" }
      ],
      preuve: { lang: "web", dans: ["<style>", ".galerie p { background-color: gold; }", "@", "</style>", "<div class=\"galerie\"><p>le phare</p><p>le désert</p><p>la cuisine</p></div>"], entree: "360\n1024", essai: ["const n = new Set($$(\".galerie p\").map(x => x.getBoundingClientRect().left)).size; console.log(\"Un regard de \" + innerWidth + \" : \" + n + (n > 1 ? \" colonnes\" : \" colonne\"))"], sortie: "Un regard de 360 : 1 colonne\nUn regard de 1024 : 3 colonnes" },
      indices: ["Une règle ordinaire, à l'intérieur d'une condition : deux paires d'accolades.", "La condition commence par <code>@media</code>, et sa largeur est un minimum.", "Dedans, <code>.galerie</code> reçoit de nouvelles colonnes : trois parts égales."],
      reussite: "Une colonne pour les petits, trois pour les grands. Elle repose l'aiguille. « C'est bien ça, dit-elle. J'ai cousu exactement ce qu'on m'a dicté. »"
    }
  ],
  fin: "« Que les grands ne le voient pas. » C'est l'enfant qui l'avait voulu : un dragon rien qu'à lui. Et puis il a grandi, d'un trait de crayon à l'autre. Un soir, il a passé la marque. Il s'est penché à sa fenêtre, comme tous les soirs. Il n'y avait plus personne.",
  acquis: "Tu sais écrire une page qui s'adapte à la largeur de l'écran.",
  suite: "Et toi ? Ta fenêtre aussi a une largeur. Si elle est étroite, tu le vois depuis le premier jour, là-haut, et tu dois nous trouver bien lents. Si elle est large, rétrécis-la, tout doucement, sans quitter la chambre des yeux. Encore un peu. Là. Il te fait signe."
};
