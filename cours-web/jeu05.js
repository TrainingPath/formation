var JEU = {
  livre: "La Fenêtre de fil",
  titre: "L'emploi du temps",
  decor: "ronde",
  decorFin: "clairevoie1",
  avant: "Tison est coincé dans la fenêtre 404, et quelqu'un habite dans la marge. Loquet, la gargouille de Maître Volet, vient de perdre son emploi du temps.",
  debut: "La feuille est froissée, pleine de craie. « Fermetures, par Loquet, assistant. » Vingt et un jours, vingt fenêtres par jour, et tout en bas, souligné deux fois : retraite. Quand passe-t-il chez nous ? Tout est là-dedans. Mais Loquet compte bien mieux qu'il n'écrit.",
  but: "Remets le tableau d'aplomb, et cherche le jour de la fenêtre 404.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Au milieu de la feuille, les colonnes se mettent à pencher. Quelque part, une case manque, et toute la ligne a glissé.",
      demande: "Quelle ligne n'a pas autant de cases que les autres ?",
      choix: [
        { t: "<tr><th>Jour</th><th>Fenêtres</th><th>État</th></tr>", non: "Les titres des colonnes. Compte : trois." },
        { t: "<tr><td>4</td><td>61 à 80</td><td>fermées</td></tr>", non: "Un jour, des fenêtres, un état : celle-là est complète." },
        { t: "<tr><td>81 à 100</td><td>à fermer</td></tr>", oui: true },
        { t: "<tr><td>6</td><td>101 à 120</td><td>à fermer</td></tr>", non: "Trois cases. C'est au-dessus que ça s'est gâté." }
      ],
      preuve: { lang: "web", dans: ["<table>", "@", "</table>"], essai: ["console.log(\"Cases par ligne : \" + $$(\"tr\").map(l => l.cells.length).join(\", \"))"], sortie: "Cases par ligne : 3, 3, 2, 3" },
      indices: ["Compte les <code>td</code> de chaque ligne.", "Il faut un jour, des fenêtres et un état.", "Quel jour ferme-t-on les fenêtres 81 à 100 ? La ligne ne le dit pas."],
      reussite: "Loquet a sauté un jour, et « 81 à 100 » a pris sa place. « Le jour 81 à 100 ! lit Tison, épouvanté. On va rester tout l'été ! »",
      trouve: "Dans un tableau, toutes les lignes ont le même nombre de cases."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Une ligne, trois cases, dit la Fileuse. Et ce sont des données, pas des titres : ne te trompe pas d'aiguille. »",
      demande: "Recouds la ligne : jour <strong>5</strong>, fenêtres <strong>81 à 100</strong>, <strong>à fermer</strong>.",
      montre: ["<table>", "  <tr><th>Jour</th><th>Fenêtres</th><th>État</th></tr>", "  @", "</table>"],
      reponses: ["<tr><td>5</td><td>81 à 100</td><td>à fermer</td></tr>"],
      faux: [
        { t: "<tr><th>5</th><th>81 à 100</th><th>à fermer</th></tr>", non: "Trois titres de colonnes au milieu des données. Pour une case ordinaire, c'est une autre lettre." },
        { t: "<td>5</td><td>81 à 100</td><td>à fermer</td>" },
        { t: "<tr><td>5</td><td>81 à 100</td></tr>", non: "Deux cases sous trois colonnes : ça penche encore." },
        { t: "<tr>5, 81 à 100, à fermer</tr>" }
      ],
      preuve: { lang: "web", essai: ["const ligne = $$(\"tr\")[1]; console.log(ligne ? [...ligne.cells].map(c => (c.tagName === \"TD\" ? \"\" : \"titre \") + c.textContent.trim()).join(\" | \") : \"aucune ligne\")"], sortie: "5 | 81 à 100 | à fermer" },
      indices: ["Une balise pour la ligne, et trois à l'intérieur.", "La ligne s'appelle <code>tr</code>, comme <em>table row</em>.", "Chaque donnée va dans un <code>td</code>, qui s'ouvre et se ferme."],
      reussite: "Les colonnes se redressent d'un coup, avec un bruit de store. Vingt et un jours, bien alignés.",
      trouve: "<code>tr</code> pour une ligne, <code>th</code> pour un titre, <code>td</code> pour une donnée."
    },
    {
      type: "toucher", code: true,
      recit: "La toute dernière ligne dit : « Retraite de Maître Volet, 71 ans ». Loquet l'a voulue aussi large que le tableau.",
      demande: "Quelle case s'étale sur les trois colonnes ?",
      montre: ["<table>", "  <tr><td>21</td><td>401 à 420</td><td>à fermer</td></tr>", "  <tr>@</tr>", "</table>"],
      choix: [
        { t: "<td rowspan=\"3\">Retraite</td>", non: "Elle s'étire vers le bas, sur trois lignes, et reste maigre comme un clou." },
        { t: "<td colspan=\"3\">Retraite</td>", oui: true },
        { t: "<td colspan=\"2\">Retraite</td>", non: "Il reste un trou au bout de la ligne." },
        { t: "<td>Retraite, retraite, retraite</td>", non: "Beaucoup de retraites, mais dans une seule case." }
      ],
      preuve: { lang: "web", essai: ["const c = $$(\"tr\")[1].cells[0]; console.log(\"Colonnes couvertes : \" + c.colSpan + \", lignes couvertes : \" + c.rowSpan)"], sortie: "Colonnes couvertes : 3, lignes couvertes : 1" },
      indices: ["Un attribut étire une case en largeur, un autre en hauteur.", "<em>Column</em>, la colonne ; <em>row</em>, la ligne.", "Il y a trois colonnes à couvrir."],
      reussite: "« Soixante et onze ans, dit la Fileuse. Je l'ai connu haut comme ça. » Elle montre une de ses pattes. La plus petite.",
      trouve: "<code>colspan</code> étire vers la droite, <code>rowspan</code> vers le bas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Au dos, Loquet a préparé son dernier jour, en vrac : « 403 ouverte, 405 ouverte ». « Mets-moi ça au propre, dit Tison. Qu'on sache à quelle heure il arrive ! »",
      demande: "Un tableau : les titres <strong>Fenêtre</strong> et <strong>État</strong>, puis une ligne pour chaque fenêtre de Loquet.",
      reponses: ["<table>\n  <tr><th>Fenêtre</th><th>État</th></tr>\n  <tr><td>403</td><td>ouverte</td></tr>\n  <tr><td>405</td><td>ouverte</td></tr>\n</table>"],
      faux: [
        { t: "<table>\n  <tr><td>Fenêtre</td><td>État</td></tr>\n  <tr><td>403</td><td>ouverte</td></tr>\n  <tr><td>405</td><td>ouverte</td></tr>\n</table>", non: "Les titres des colonnes sont cousus comme de simples données : on ne les distingue plus." },
        { t: "<table>\n  <tr><th>Fenêtre</th><th>État</th></tr>\n  <tr><td>403</td><td>ouverte</td></tr>\n  <tr><td>404</td><td>ouverte</td></tr>\n  <tr><td>405</td><td>ouverte</td></tr>\n</table>", non: "Tu as ajouté la 404 ! Recopie ce que Loquet a écrit, lui. Regarde mieux." },
        { t: "<table>\n  <tr><th>Fenêtre</th><th>État</th></tr>\n  <tr><td>403</td><td>ouverte</td><td>405</td><td>ouverte</td></tr>\n</table>", non: "Deux fenêtres sur la même ligne : il en faut une chacune." }
      ],
      preuve: { lang: "web", essai: ["$$(\"tr\").forEach(l => console.log([...l.cells].map(c => c.tagName.toLowerCase() + \" \" + c.textContent.trim()).join(\" | \")))"], sortie: "th Fenêtre | th État\ntd 403 | td ouverte\ntd 405 | td ouverte" },
      indices: ["La première ligne porte les titres, les deux suivantes les données.", "Tout vit dans <code>table</code>, ligne par ligne.", "Deux cases par ligne : <code>th</code> en haut, <code>td</code> dessous."],
      reussite: "403. 405. Tison recompte sur ses griffes. Il recommence. « Il en manque une, dit-il lentement. C'est… nous ! »"
    }
  ],
  fin: "La fenêtre 404 n'est nulle part dans la liste. Maître Volet ne sait pas qu'elle existe. « On est sauvés ! » crie Tison. La Fileuse secoue la tête. « Le dernier soir, il comptera ses volets. Quatre cent dix-neuf. Alors il cherchera le dernier. Et il est très, très têtu. »",
  acquis: "Tu sais présenter des données dans un tableau, ligne par ligne.",
  suite: "Cette nuit-là, Tison pose exprès une brioche dans la marge. Au matin, plus rien, sauf une trace de farine en forme de griffe. Une très grande griffe. « On pourrait lui poser des questions, dit-il d'une petite voix. Il faudrait juste un endroit où répondre. »"
};
