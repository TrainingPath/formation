/* Leçon 21 — « Personne au numéro 47 », épisode 21, le dernier : tout le cours, une heure avant l'aube.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Aube-Haute",
  decor: "veilleuse-aube",
  decorFin: "veilleuse-eclosion",
  moteur: "mysql",
  avant: "Tout le train couve. Douze œufs volés dorment sur douze paires de genoux. Il en reste un, celui de Vesprée, qui doit éclore à l'aube, dans le souffle de sa mère. Elle est dehors, à l'avant, derrière la dernière porte.",
  base: "CREATE TABLE PASSAGER (idPassager INT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(40) NOT NULL, wagon INT) ENGINE=InnoDB;\nINSERT INTO PASSAGER VALUES (3, 'Zéphirine', 5), (21, 'Capitaine Ficelle', 5), (45, 'Docteur Ouate', 5), (46, 'Mademoiselle Virgule', 1), (48, 'Madame Tiède', 1);\nCREATE TABLE OEUF (idOeuf INT PRIMARY KEY, couleur VARCHAR(20) NOT NULL) ENGINE=InnoDB;\nINSERT INTO OEUF VALUES (1, 'rose'), (2, 'doré'), (3, 'vert'), (4, 'gris perle'), (47, 'cuivre');\nCREATE TABLE COUVEE (idOeuf INT PRIMARY KEY, idPassager INT NOT NULL UNIQUE) ENGINE=InnoDB;\nINSERT INTO COUVEE VALUES (1, 3), (2, 45), (3, 46), (4, 21);",
  debut: "Six heures dix. Le ciel pâlit. La dernière porte a quatre verrous, et Agrafe a perdu la clé dans la neige. « Elle s'ouvre aussi à qui connaît le registre, dit Flâne. J'avais trouvé cela plus pratique. » Dans la boîte, on n'entend plus gratter. On entend frapper.",
  but: "Ouvre les quatre verrous avant le soleil.",
  etapes: [
    {
      type: "requete",
      recit: "Premier verrou. La porte demande : <em>qui n'a personne ?</em> Tison répond « moi », très vite, puis il rougit, puis il fait semblant d'avoir toussé. Mais elle parle des œufs.",
      demande: "Montre <code>idOeuf</code> et <code>couleur</code> des œufs qui n'ont pas de ligne dans <code>COUVEE</code>.",
      tables: "OEUF (idOeuf, couleur), COUVEE (idOeuf, idPassager)",
      solution: "SELECT o.idOeuf, o.couleur FROM OEUF AS o LEFT JOIN COUVEE AS c ON c.idOeuf = o.idOeuf WHERE c.idOeuf IS NULL;",
      faux: [
        { t: "SELECT o.idOeuf, o.couleur FROM OEUF AS o INNER JOIN COUVEE AS c ON c.idOeuf = o.idOeuf;", non: "Ceux-là ont des genoux. On cherche celui qui n'en a pas." },
        { t: "SELECT o.idOeuf, o.couleur FROM OEUF AS o LEFT JOIN COUVEE AS c ON c.idOeuf = o.idOeuf;", non: "Tous les œufs. Il manque la dernière phrase, celle qui ne garde que le vide." },
        { t: "SELECT idOeuf, couleur FROM OEUF WHERE idOeuf NOT IN (SELECT idPassager FROM COUVEE);", non: "Tu compares un numéro d'œuf à un numéro de passager." }
      ],
      indices: [
        "Tous les œufs à gauche, les couveurs à droite.",
        "On garde ceux qui n'ont rien en face.",
        "Plusieurs chemins marchent : un lien qui garde la gauche, ou « n'est pas dans la liste »."
      ],
      reussite: "47, cuivre. Le verrou tourne. C'est la première fois de la nuit que le registre répond ce numéro-là sans que personne ne l'ait demandé.",
      trouve: "Ce qui n'a rien en face : <code>LEFT JOIN … IS NULL</code>, <code>NOT EXISTS</code> ou <code>NOT IN</code>."
    },
    {
      type: "requete",
      recit: "Deuxième verrou : <em>où fait-il le plus chaud ?</em> Là où l'on couve le plus, forcément. Le wagon 5 a les pieds gelés et les genoux brûlants. Mais la porte veut un nombre.",
      demande: "Montre le <code>wagon</code> où il y a le plus de couveurs, et combien ils sont.",
      tables: "PASSAGER (idPassager, nom, wagon), COUVEE (idOeuf, idPassager)",
      solution: "SELECT p.wagon, COUNT(*) AS nb FROM COUVEE AS c INNER JOIN PASSAGER AS p ON p.idPassager = c.idPassager GROUP BY p.wagon ORDER BY nb DESC LIMIT 1;",
      faux: [
        { t: "SELECT p.wagon, COUNT(*) AS nb FROM COUVEE AS c INNER JOIN PASSAGER AS p ON p.idPassager = c.idPassager GROUP BY p.wagon;", non: "Un nombre par wagon. Garde seulement le plus grand." },
        { t: "SELECT p.wagon, COUNT(*) AS nb FROM COUVEE AS c INNER JOIN PASSAGER AS p ON p.idPassager = c.idPassager GROUP BY p.wagon ORDER BY nb LIMIT 1;", non: "Ça, c'est le moins chaud. Fais descendre le tri." },
        { t: "SELECT wagon, COUNT(*) AS nb FROM PASSAGER GROUP BY wagon ORDER BY nb LIMIT 1;", non: "Ici tu comptes les passagers, pas ceux qui couvent. Passe par la table des couvées." }
      ],
      indices: [
        "On relie les couvées aux passagers, pour connaître leur wagon.",
        "On regroupe par wagon, on compte.",
        "On range du plus grand au plus petit, et on ne garde qu'une ligne."
      ],
      reussite: "Le 5 : trois couveurs. Le verrou tourne. Derrière la porte, le vent s'engouffre déjà. Il ne neige plus. Le ciel est devenu rose, tout en bas.",
      trouve: "Relier, regrouper, ranger, couper : <code>JOIN</code>, <code>GROUP BY</code>, <code>ORDER BY … LIMIT 1</code>."
    },
    {
      type: "toucher",
      recit: "Troisième verrou. Depuis minuit, Agrafe garde une transaction ouverte : tout ce qui s'est écrit cette nuit peut encore s'effacer. Elle a toujours aimé pouvoir revenir en arrière. Elle regarde sa sœur, puis la boîte.",
      demande: "Que lui fait-elle écrire ?",
      choix: [
        { t: "<code>ROLLBACK;</code>", non: "Tout redeviendrait comme à minuit : l'œuf perdu, les douze autres dans la glace, et deux jumelles dos à dos." },
        { t: "<code>SAVEPOINT aube;</code>", non: "Un jalon de plus, au cas où. C'est tout elle. Mais, ce matin, elle ne veut plus de « au cas où »." },
        { t: "<code>COMMIT;</code>", oui: true },
        { t: "<code>TRUNCATE TABLE PASSAGER;</code>", non: "Plus personne à bord ? Relis ce mot à voix haute, puis repose cette plume." }
      ],
      indices: [
        "Un mot qui annule, un mot qui garde.",
        "Elle veut que cette nuit ait eu lieu.",
        "C'est définitif."
      ],
      reussite: "« Pour une fois, dit Agrafe, je ne veux pas pouvoir revenir en arrière. » La porte s'ouvre. Dehors, il n'y a plus de wagon : trois mètres de vide, et le grand cou de cuivre.",
      trouve: "<code>COMMIT</code> : c'est écrit, et cela reste écrit."
    },
    {
      type: "requete",
      recit: "Trois mètres. « Je ne regarde pas en bas », dit Tison. Il prend la boîte dans ses pattes, il ferme les yeux, il se rappelle qu'il a des ailes. Et la coquille craque. Reste une chose à faire.",
      demande: "Inscris <code>Aubade</code> dans <code>PASSAGER</code>, avec le numéro qui l'attend depuis minuit.",
      tables: "PASSAGER (idPassager, nom, wagon)",
      solution: "INSERT INTO PASSAGER (idPassager, nom) VALUES (47, 'Aubade');",
      voir: "SELECT idPassager, nom FROM PASSAGER ORDER BY idPassager;",
      faux: [
        { t: "INSERT INTO PASSAGER (nom) VALUES ('Aubade');", non: "49 ? Non. Le sien existe déjà : on l'a gardé toute la nuit. Pour une fois, n'attends pas que le registre le donne. Écris-le." },
        { t: "INSERT INTO PASSAGER (idPassager, nom) VALUES (48, 'Aubade');", non: "Celui-là est à Madame Tiède. Il y a un trou, juste avant." },
        { t: "UPDATE PASSAGER SET nom = 'Aubade' WHERE idPassager = 47;", non: "Il n'y a encore aucune ligne à changer. Personne, au numéro 47. Il faut quelqu'un." }
      ],
      indices: [
        "Un <code>INSERT</code>, comme le premier de la nuit.",
        "On n'écrit jamais le numéro soi-même… sauf une fois.",
        "Quarante-six, et puis ?"
      ],
      reussite: "Quarante-cinq. Quarante-six. Quarante-sept. Quarante-huit. Agrafe relit la liste, du doigt, une fois, deux fois. Elle vérifie tout. Il ne manque personne."
    }
  ],
  fin: "Aube-Haute, six heures cinquante-huit. Le soleil sort. Une petite tête couleur d'abricot sort aussi. Elle regarde sa mère, énorme, qui n'ose plus respirer. Elle regarde Tison, posé sur la grande tête de cuivre, les ailes encore ouvertes. Et elle éternue. Une étincelle. Tison a une moustache. « Elle est parfaite », dit-il.",
  acquis: "Tu sais bâtir une base, l'interroger, la défendre, et lui faire tenir parole. C'est la fin du livre.",
  suite: "Il y a maintenant un seul bureau, dans la Veilleuse, et deux chaises face à face. Sur le quai de Trois-Soupirs, un gros monsieur vend des pralines tièdes. Quand le train passe, il lève son chapeau. Et, au wagon 5, une plaque de cuivre porte un nom."
};
