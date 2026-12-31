var JEU = {
  livre: "La Fenêtre de fil",
  titre: "À contre-jour",
  decor: "metier",
  decorFin: "ronde",
  avant: "Tison et un certain Filigrane, que personne n'a vu, vivent dans la fenêtre 404. Ce soir, Maître Volet passe juste derrière la toile, avec sa lanterne.",
  debut: "Si la toile s'écroule, il l'entendra. La Fileuse sort une liste de contrôle, si longue qu'elle s'en sert d'écharpe. « Une page qui tient debout, dit-elle, c'est une page dont on peut cocher chaque ligne. » Dans l'escalier, une marche grince. Puis une autre.",
  but: "Finis la structure de la fenêtre avant le passage de la lanterne.",
  etapes: [
    {
      type: "ordonner",
      recit: "Tison veut accrocher ses rideaux tout de suite. « À quoi ? demande la Fileuse. Il n'y a pas encore de mur. » Elle déplie sa méthode. Les cinq bandes se mélangent.",
      demande: "Dans quel ordre construit-on une page ?",
      morceaux: ["Poser le squelette : doctype, en-tête, corps", "Dessiner les grandes zones, encore vides", "Remplir le contenu, zone par zone", "Essayer chaque lien et chaque image", "Passer toute la liste de contrôle"],
      indices: ["Du plus grand au plus petit : la charpente avant les meubles.", "On ne remplit pas une zone qui n'est pas dessinée.", "On essaie ce qui est posé, et on contrôle tout à la fin."],
      reussite: "Tison range ses rideaux. « Zone par zone, soupire-t-il. C'est long, une fenêtre. »",
      trouve: "Squelette, zones, contenu, essais, contrôle."
    },
    {
      type: "toucher", code: true,
      recit: "« Premier point de la liste : les titres descendent sans sauter de marche. » Elle passe une patte sur la page, et trébuche.",
      demande: "Touche la ligne qui la fait trébucher.",
      choix: [
        { t: "<h1>Fenêtre 404</h1>", non: "Un seul titre principal, tout en haut : parfait." },
        { t: "<p>Ici vivent <strong>deux</strong> dragons.</p>", non: "Un paragraphe, et un mot qui compte. Rien à redire." },
        { t: "<h3>Leurs affaires</h3>", oui: true },
        { t: "<ul><li>une couverture</li></ul>", non: "Une liste, un élément dedans. Elle tient." }
      ],
      preuve: { lang: "web", refuse: true },
      indices: ["Regarde seulement les titres.", "Après la marche 1, quelle marche vient ?", "On est passé du premier rang au troisième."],
      reussite: "La marche 2 manquait. Elle la recoud d'un point. En dessous, une marche grince encore, plus près.",
      trouve: "Après <code>h1</code> vient <code>h2</code> : on ne saute pas de rang."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Deuxième point : la dernière balise ouverte se ferme la première. » Elle tire sur un fil. Deux boucles se sont croisées, et tout le paragraphe se met à se défaire.",
      demande: "Recouds cette ligne sans croiser les fils.",
      montre: ["<!-- à recoudre : <p>Ne fermez <strong>pas</p></strong> -->", "@"],
      reponses: ["<p>Ne fermez <strong>pas</strong></p>"],
      faux: [
        { t: "<p>Ne fermez <strong>pas</p></strong>" },
        { t: "<p>Ne fermez pas</p>", non: "Plus rien ne se croise, mais « pas » a perdu son importance. C'est le mot qui compte !" },
        { t: "<strong><p>Ne fermez pas</p></strong>", non: "Là, tout est crié, du début à la fin. Il ne fallait appuyer que sur un mot." }
      ],
      preuve: { lang: "web", essai: ["console.log(\"Phrase : \" + $(\"p\").textContent.trim())", "console.log(\"Mot important : \" + ($(\"p strong\").textContent.trim() || \"aucun\"))"], sortie: "Phrase : Ne fermez pas\nMot important : pas" },
      indices: ["Le paragraphe s'ouvre en premier : il se ferme en dernier.", "Une boucle dans l'autre, comme deux poupées.", "Juste après « pas », il y a deux balises qui se ferment. Lesquelles, dans quel ordre ?"],
      reussite: "Les deux boucles s'emboîtent. Au bout du couloir, une lueur jaune tourne le coin.",
      trouve: "La dernière balise ouverte se ferme la première."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Il est là, souffle Tison. Vite, le milieu ! » Il reste un grand trou, au centre de la toile, à l'endroit exact où la lanterne va passer.",
      demande: "Couds le contenu principal : le titre du plus haut rang, <strong>Habitants</strong>, puis une liste à puces, <strong>Tison</strong> et <strong>Filigrane</strong>.",
      reponses: ["<main>\n  <h1>Habitants</h1>\n  <ul>\n    <li>Tison</li>\n    <li>Filigrane</li>\n  </ul>\n</main>"],
      faux: [
        { t: "<main>\n  <h1>Habitants</h1>\n  <li>Tison</li>\n  <li>Filigrane</li>\n</main>" },
        { t: "<div>\n  <h1>Habitants</h1>\n  <ul>\n    <li>Tison</li>\n    <li>Filigrane</li>\n  </ul>\n</div>", non: "Encore un carton anonyme ! Le contenu principal a sa balise à lui." },
        { t: "<main>\n  <h1>Habitants</h1>\n  <ol>\n    <li>Tison</li>\n    <li>Filigrane</li>\n  </ol>\n</main>", non: "« Je suis premier ! » dit Tison. Personne n'est classé, ici : des puces suffisent." },
        { t: "<main>\n  <p>Habitants</p>\n  <ul>\n    <li>Tison</li>\n    <li>Filigrane</li>\n  </ul>\n</main>", non: "« Habitants » est un titre, et le plus important de la page." }
      ],
      preuve: { lang: "web", essai: ["console.log(\"Titre principal : \" + ($(\"main > h1\").textContent.trim() || \"aucun\"))", "console.log(\"Dans la liste : \" + ($$(\"main > ul > li\").map(x => x.textContent.trim()).sort().join(\", \") || \"personne\"))"], sortie: "Titre principal : Habitants\nDans la liste : Filigrane, Tison" },
      indices: ["Une zone entoure tout le reste : la principale.", "Dedans, un titre de premier rang, puis une liste sans numéros.", "Sept ou huit lignes : zone, titre, liste, deux éléments, et tout se referme dans l'ordre inverse."],
      reussite: "Le dernier point est noué. La lueur glisse derrière la toile. Personne ne respire. Même Tison ne fume plus."
    }
  ],
  fin: "La lanterne passe, toute proche. À contre-jour, le blanc devient transparent, et l'on voit deux ombres. Celle de Tison, minuscule, avec sa couronne. Et, penchée sur lui, une autre. Immense. Avec des ailes. Elle lui remonte sa couverture. Puis la lumière s'en va, et il n'y a plus rien.",
  acquis: "Tu sais monter une page entière, et vérifier qu'elle tient debout.",
  suite: "« Vous l'avez vu ? souffle Tison. Je l'avais dit ! » « Vu, non, dit la Fileuse. Je travaille à l'envers. Mais du blanc sur du blanc, ça peut s'arranger. » Elle pose sur la table sa deuxième bobine. Elle est pleine de couleurs."
};
