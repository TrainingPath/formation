/* Leçon 4 — « Le Registre », épisode 4 : choisir des colonnes, chasser les doublons, calculer, renommer.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "Le piège aux miroirs",
  decor: "tour",
  avant: "Une main grise efface les jeux du registre et emporte leurs dragons. Tison est le prochain nom sur sa liste.",
  debut: "Isaure, magicienne et gardienne du registre, étale les cartes de ronde sur la table. « La Main grise passe chaque nuit, dit-elle, et elle revient toujours sur ses pas. Trouve où elle viendra, et tends-lui un piège. » Elle baisse les yeux vers Tison. « Il nous faut un appât. » Tison avale sa salive. De la fumée lui sort des oreilles.",
  but: "Trouve où la Main grise viendra à minuit, et referme le piège.",
  base: `
    CREATE TABLE TRACE (idTrace INT, heure TEXT, salle TEXT, indice TEXT, ronde TEXT);
    INSERT INTO TRACE VALUES (1, '21:05', 'Cartes', 'bougie soufflée', 'ouest'), (2, '21:30', 'Miroirs', 'bougie soufflée', 'ouest'), (3, '22:10', 'Braises', 'bougie soufflée', 'est'), (4, '22:15', 'Miroirs', 'encre grise', 'ouest'),
      (5, '22:40', 'Cartes', 'bougie soufflée', 'ouest'), (6, '23:00', 'Miroirs', 'bougie soufflée', 'est'), (7, '23:20', 'Braises', 'encre grise', 'est'), (8, '23:45', 'Miroirs', 'bougie soufflée', 'ouest');
    CREATE TABLE BOUGIE (salle TEXT, hauteur INT);
    INSERT INTO BOUGIE VALUES ('Cartes', 14), ('Miroirs', 6), ('Braises', 11);
    CREATE TABLE MIROIR (idMiroir INT, nom TEXT, eclat INT);
    INSERT INTO MIROIR VALUES (1, 'Nacre', 7), (2, 'Obsidienne', 9), (3, 'Mercure', 8);`,
  etapes: [
    {
      type: "requete",
      recit: "Les gardes ont noté chaque trace laissée par la Main grise. Beaucoup de colonnes, beaucoup de bruit : l'œil s'y perd. Isaure tapote la page. « Deux colonnes suffisent. »",
      demande: "Affiche seulement la salle et l'indice de chaque trace, dans cet ordre.",
      tables: "TRACE (idTrace, heure, salle, indice, ronde)",
      solution: "SELECT salle, indice FROM TRACE;",
      attendu: { colonnes: ["salle", "indice"], lignes: [["Cartes", "bougie soufflée"], ["Miroirs", "bougie soufflée"], ["Braises", "bougie soufflée"], ["Miroirs", "encre grise"], ["Cartes", "bougie soufflée"], ["Miroirs", "bougie soufflée"], ["Braises", "encre grise"], ["Miroirs", "bougie soufflée"]] },
      faux: [{ t: "SELECT * FROM TRACE;" }, { t: "SELECT indice, salle FROM TRACE;" }, { t: "SELECT salle, heure FROM TRACE;" }],
      indices: [
        "Garder quelques colonnes et laisser les autres : c'est la projection.",
        "Nomme les deux colonnes, séparées par une virgule, à la place de l'étoile.",
        "Après les colonnes, <code>FROM</code> dit dans quelle table les prendre."
      ],
      reussite: "Des bougies soufflées, partout où elle passe. La Main grise fuit la lumière : elle attend le noir. Voilà pourquoi personne n'a jamais vu son visage.",
      trouve: "Elle souffle les bougies : elle ne vient que dans le noir."
    },
    {
      type: "requete",
      recit: "Huit traces, et tellement de répétitions que Tison s'emmêle les griffes. « Et si chaque salle ne parlait qu'une fois ? »",
      demande: "Affiche les salles de la table <code>TRACE</code>, chacune <strong>une seule fois</strong>.",
      tables: "TRACE (idTrace, heure, salle, indice, ronde)",
      solution: "SELECT DISTINCT salle FROM TRACE;",
      attendu: { colonnes: ["salle"], lignes: [["Cartes"], ["Miroirs"], ["Braises"]] },
      faux: [{ t: "SELECT salle FROM TRACE;" }, { t: "SELECT DISTINCT indice FROM TRACE;" }],
      indices: [
        "Une seule colonne, cette fois.",
        "Un mot-clé supprime les lignes en double. Il se place juste après <code>SELECT</code>.",
        "Ce mot-clé veut dire « différent » : <code>DISTINCT</code>."
      ],
      reussite: "Cartes, Miroirs, Braises. Il y a cent portes dans cette tour, et la Main grise n'en pousse que trois.",
      trouve: "Elle ne visite que trois salles : Cartes, Miroirs et Braises."
    },
    {
      type: "requete",
      recit: "Dans chacune des trois, une bougie brûle encore. D'ici minuit, elles auront toutes perdu 6 centimètres. Isaure a noté leur hauteur dans la table <code>BOUGIE</code>.",
      demande: "Affiche chaque salle, puis la hauteur qui restera à minuit. Nomme cette deuxième colonne <code>reste</code>.",
      tables: "BOUGIE (salle, hauteur)",
      solution: "SELECT salle, hauteur - 6 AS reste FROM BOUGIE;",
      attendu: { colonnes: ["salle", "reste"], lignes: [["Cartes", 8], ["Miroirs", 0], ["Braises", 5]] },
      nomme: true,
      faux: [{ t: "SELECT salle, hauteur FROM BOUGIE;" }, { t: "SELECT salle, hauteur - 6 FROM BOUGIE;" }, { t: "SELECT salle, hauteur + 6 AS reste FROM BOUGIE;" }],
      indices: [
        "Un <code>SELECT</code> sait calculer : on écrit le calcul à la place d'une colonne.",
        "La hauteur, puis <code>- 6</code>. La table ne change pas, seul l'affichage est calculé.",
        "Juste après le calcul, <code>AS</code> lui donne un nom."
      ],
      reussite: "Trois nombres s'affichent. L'un d'eux te glace le sang. Tison l'a vu aussi : il a cessé de fumer.",
      trouve: "Bougies à minuit : Cartes 8 cm, Miroirs 0 cm, Braises 5 cm."
    },
    {
      type: "toucher",
      recit: "Minuit moins dix. Le piège ne servira qu'une fois : il faut choisir la bonne salle, et tout de suite.",
      demande: "Relis ton carnet. Dans quelle salle la Main grise viendra-t-elle à minuit ?",
      choix: [
        { t: "La salle des Cartes", non: "Il y restera 8 centimètres de bougie, donc de la lumière. Elle n'ira pas là." },
        { t: "La salle des Miroirs", oui: true },
        { t: "La salle des Braises", non: "Avec 5 centimètres, la bougie y brûlera encore. Cherche la salle où il fera noir." }
      ],
      indices: [
        "Deux notes de ton carnet se répondent.",
        "Qu'est-ce qu'elle attend toujours avant d'entrer ?",
        "Une bougie de 0 centimètre n'éclaire plus rien."
      ],
      reussite: "La salle des Miroirs. Zéro centimètre, zéro lumière. Tison s'assoit au milieu de la pièce, l'air de rien, et se met à siffler. Faux.",
      trouve: "Le piège sera dans la salle des Miroirs, à minuit."
    },
    {
      type: "requete",
      recit: "Trois miroirs enchantés entourent Tison. Quand un ordre double leur éclat, ils retiennent ce qu'ils voient. Mais l'ordre doit être parfait. Un pas dans le couloir. Elle arrive.",
      demande: "Affiche le nom de chaque miroir sous le titre <code>piege</code>, puis le double de son éclat sous le titre <code>puissance</code>.",
      tables: "MIROIR (idMiroir, nom, eclat)",
      solution: "SELECT nom AS piege, eclat * 2 AS puissance FROM MIROIR;",
      attendu: { colonnes: ["piege", "puissance"], lignes: [["Nacre", 14], ["Obsidienne", 18], ["Mercure", 16]] },
      nomme: true,
      faux: [{ t: "SELECT nom, eclat * 2 FROM MIROIR;" }, { t: "SELECT nom AS piege, eclat AS puissance FROM MIROIR;" }, { t: "SELECT eclat * 2 AS puissance, nom AS piege FROM MIROIR;" }],
      indices: [
        "Deux colonnes à afficher, et chacune change de titre.",
        "Un titre se donne avec <code>AS</code>, juste après la colonne ou le calcul.",
        "Pour doubler, on multiplie par 2 avec <code>*</code>. Une virgule sépare les deux colonnes."
      ],
      reussite: "Les trois miroirs s'allument d'un coup. Lis leurs initiales, de haut en bas : N, O, M. Un nom ! C'est un nom que la Main grise cherche."
    }
  ],
  fin: "Douze coups. La bougie meurt, et elle est là, prise dans la lumière des miroirs. La Main grise se retourne. Sous le capuchon, pas de visage : rien qu'une page blanche. Elle pose un doigt sur la glace et trace, à l'envers : « RENDS-MOI CE QU'ON M'A PRIS. »",
  acquis: "Tu sais choisir des colonnes, les renommer, calculer à la volée et chasser les doublons.",
  suite: "Puis la glace vole en éclats, et il n'y a plus personne. À tes pieds, une page arrachée au registre : cent lignes, cent noms, et un seul écrit à l'encre grise. Pour le trouver, il te faudra un nouveau pouvoir : ne garder que les lignes qui comptent."
};
