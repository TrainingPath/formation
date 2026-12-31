/* Leçon 19 — « Où tombe la fièvre », épisode 19 : UNION sans doublon, EXCEPT, les branches de MERGE, et un MERGE entier.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "Tous ceux qu'il a guéris",
  decor: "fievre-lettres",
  decorFin: "fievre-lueurs",
  moteur: "sqlserver",
  avant: "Bouillotte, c'est Lychnos, le fondateur. Il avait choisi que toutes les fièvres tombent sur lui. On a endormi sa mécanique. Mais les 32 792 degrés, il les porte toujours. Pépite a dit : à plusieurs.",
  base: "CREATE TABLE ANCIEN (nom NVARCHAR(40));\nINSERT INTO ANCIEN VALUES (N'Dame Ursule'), (N'Vieux-Sapin'), (N'Margotin');\nCREATE TABLE RECENT (nom NVARCHAR(40));\nINSERT INTO RECENT VALUES (N'Zinzolin'), (N'Vieux-Sapin'), (N'Grêlon');\nCREATE TABLE LETTRE (nom NVARCHAR(40));\nINSERT INTO LETTRE VALUES (N'Dame Ursule'), (N'Vieux-Sapin'), (N'Zinzolin'), (N'Grêlon'), (N'Tante Ortie');\nCREATE TABLE VENU (famille NVARCHAR(40) PRIMARY KEY, combien INT NOT NULL);\nINSERT INTO VENU VALUES (N'Ursule', 1), (N'Sapin', 4);\nCREATE TABLE REPONSE (famille NVARCHAR(40) PRIMARY KEY, combien INT NOT NULL);\nINSERT INTO REPONSE VALUES (N'Ursule', 31), (N'Marmotin', 212), (N'Zinzolin', 9);",
  debut: "« Un demi-degré par personne, pas plus », répète la Doyenne. Elle ouvre les vieux livres, puis les récents. Cent ans de noms. Des bébés dragons devenus arrière-grands-pères. Chacun est entré ici brûlant, et reparti guéri. Et pas un n'a su où sa fièvre était tombée.",
  but: "Retrouve-les, et préviens-les tous.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Deux livres : <code>ANCIEN</code> et <code>RECENT</code>. Vieux-Sapin est dans les deux, il a été malade à six ans, puis à quatre-vingt-dix. « Une lettre par personne, dit la Doyenne. Le papier coûte cher. »",
      demande: "Quel mot réunit les deux listes, sans écrire deux fois à Vieux-Sapin ?",
      montre: ["SELECT nom FROM ANCIEN", "@", "SELECT nom FROM RECENT", "ORDER BY nom;"],
      choix: [
        { t: "UNION ALL", non: "Il garde tout, même les répétitions. Vieux-Sapin croira à une farce." },
        { t: "UNION", oui: true },
        { t: "INTERSECT", non: "Seulement ceux qui sont dans les deux livres : Vieux-Sapin, tout seul dans la neige." },
        { t: "EXCEPT", non: "Ceux du premier livre qui ne sont pas dans le second. On les veut tous." }
      ],
      preuve: { lang: "sqlserver", sortie: "Dame Ursule\nGrêlon\nMargotin\nVieux-Sapin\nZinzolin" },
      indices: [
        "On met ensemble.",
        "Il y a une version qui garde les doublons, et une qui les ôte.",
        "La plus courte des deux."
      ],
      reussite: "Cinq noms pour commencer. Puis cinquante. Puis onze mille cinq. On écrit à la lampe, en se relayant. Bouillotte passe avec du thé : « Vous préparez une surprise ? » Tout le monde devient rouge.",
      trouve: "<code>UNION</code> réunit sans doublon. <code>UNION ALL</code> garde tout."
    },
    {
      type: "requete",
      recit: "Les lettres s'envolent, par corbeau, par luge, et par un éternuement de Zinzolin. À l'aube, il en reste une sur la table. L'encre a coulé. À qui a-t-on oublié d'écrire ?",
      demande: "Montre les <code>nom</code> d'<code>ANCIEN</code> qui ne sont <em>pas</em> dans <code>LETTRE</code>.",
      tables: "ANCIEN (nom) · LETTRE (nom)",
      solution: "SELECT nom FROM ANCIEN\nEXCEPT\nSELECT nom FROM LETTRE;",
      faux: [
        { t: "SELECT nom FROM LETTRE\nEXCEPT\nSELECT nom FROM ANCIEN;", non: "Voilà des gens à qui l'on a écrit, et qui ne sont pas dans le vieux livre. L'ordre des deux listes compte." },
        { t: "SELECT nom FROM ANCIEN\nINTERSECT\nSELECT nom FROM LETTRE;", non: "Ceux-là ont eu leur lettre. On cherche celui qui n'en a pas." },
        { t: "SELECT nom FROM ANCIEN\nUNION\nSELECT nom FROM LETTRE;", non: "Tout le monde réuni. On veut le premier livre, <em>moins</em> les lettres parties." }
      ],
      indices: [
        "La première liste, moins la seconde.",
        "Le mot veut dire « sauf ».",
        "Le vieux livre d'abord."
      ],
      reussite: "Margotin. Le marchand de bois. Il avait six ans, et une fièvre de cheval. « Malade ? Ici ? Moi ? » Il s'assoit sur ses bûches. « Alors, dit-il au bout d'un moment, je vous dois du feu. »",
      trouve: "<code>A EXCEPT B</code> : ce qui est dans A, et pas dans B. L'ordre compte."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Les réponses reviennent. « Nous serons 31, chez les Ursule. » Certaines familles sont déjà sur la page <code>VENU</code> : on corrige leur nombre. Les autres, il faut les ajouter. Un seul ordre fait les deux.",
      demande: "Quelle ligne annonce ce qu'on fait des familles qui n'y sont pas encore ?",
      montre: ["MERGE INTO VENU AS cible", "USING REPONSE AS source", "ON cible.famille = source.famille", "WHEN MATCHED THEN", "  UPDATE SET combien = source.combien", "@", "  INSERT (famille, combien)", "  VALUES (source.famille, source.combien);"],
      reponses: ["WHEN NOT MATCHED THEN", "WHEN NOT MATCHED BY TARGET THEN"],
      faux: [
        { t: "ELSE", non: "Ce serait plus court. Mais ici, chaque cas s'annonce en entier, comme celui d'au-dessus." },
        { t: "WHEN MATCHED THEN", non: "Celui-là est déjà pris, pour les familles qu'on a trouvées. Il faut le contraire." },
        { t: "WHEN NOT MATCHED BY SOURCE THEN", non: "Voilà les familles de la page qui n'ont pas répondu. On ne peut rien y ajouter : on n'a rien reçu d'elles." }
      ],
      preuve: { lang: "sqlserver", voir: "SELECT famille, combien FROM VENU ORDER BY famille;" },
      indices: [
        "La même ligne que trois lignes plus haut, avec un mot de plus.",
        "Ce mot dit le contraire.",
        "« Quand on n'a <em>pas</em> trouvé »."
      ],
      reussite: "Ursule : 31. Zinzolin : 9, et ils s'excusent d'avance. Marmotin : 212. « On a de la famille », disent les trois frères. Tison compte les chandails. Il en faudra vingt et un.",
      trouve: "<code>MERGE</code> : <code>WHEN MATCHED</code> met à jour, <code>WHEN NOT MATCHED</code> ajoute."
    },
    {
      type: "requete",
      base: "INSERT INTO VENU VALUES (N'Marmotin', 212), (N'Grêlon', 40);\nDELETE FROM REPONSE;\nINSERT INTO REPONSE VALUES (N'Sapin', 304), (N'Grêlon', 77), (N'Margotin', 6), (N'Brisquard', 1);",
      recit: "Deuxième courrier, plus gros que le premier. Les Sapin seront trois cent quatre, « avec les petits ». Brisquard s'est inscrit lui-même, en tout petit, au bas de la page. La Doyenne te laisse la plume.",
      demande: "Fusionne <code>REPONSE</code> dans <code>VENU</code>, par <code>famille</code> : si elle y est, son <code>combien</code> est remplacé ; sinon, on l'ajoute.",
      tables: "VENU (famille, combien) · REPONSE (famille, combien)",
      solution: "MERGE INTO VENU AS cible\nUSING REPONSE AS source\nON cible.famille = source.famille\nWHEN MATCHED THEN\n  UPDATE SET combien = source.combien\nWHEN NOT MATCHED THEN\n  INSERT (famille, combien) VALUES (source.famille, source.combien);",
      voir: "SELECT famille, combien FROM VENU;",
      faux: [
        { t: "MERGE INTO VENU AS cible\nUSING REPONSE AS source\nON cible.famille = source.famille\nWHEN MATCHED THEN\n  UPDATE SET combien = source.combien\nWHEN NOT MATCHED THEN\n  INSERT (famille, combien) VALUES (source.famille, source.combien)", non: "Tout y est, sauf le tout dernier signe. Partout ailleurs, on peut l'oublier. Ici, non." },
        { t: "MERGE INTO VENU AS cible\nUSING REPONSE AS source\nON cible.famille = source.famille\nWHEN MATCHED THEN\n  UPDATE SET combien = cible.combien + source.combien\nWHEN NOT MATCHED THEN\n  INSERT (famille, combien) VALUES (source.famille, source.combien);", non: "Tu as additionné. Les Grêlon ne sont pas 117 : ils étaient 40, ils se sont recomptés, ils sont 77." },
        { t: "MERGE INTO VENU AS cible\nUSING REPONSE AS source\nON cible.famille = source.famille\nWHEN NOT MATCHED THEN\n  INSERT (famille, combien) VALUES (source.famille, source.combien);", non: "Les nouveaux sont là, mais les anciens nombres n'ont pas bougé. Il manque un des deux cas." }
      ],
      indices: [
        "La cible, la source, et ce qui les relie.",
        "Deux cas : trouvée, ou pas trouvée.",
        "Et un point-virgule. C'est le seul ordre qui l'exige."
      ],
      reussite: "La page déborde. On en colle une autre, puis une autre. « Brisquard : 1. » Il voulait être sûr qu'on ne l'oublie pas. À côté de son chiffre, Pépite a dessiné une petite étoile."
    }
  ],
  fin: "La lettre disait : « Vous avez été malade ici. Quelqu'un a gardé votre fièvre. Venez. » Une nuit passe. La plaine est vide. Une autre, et rien. La troisième nuit, Tison grimpe sur le toit. « Une lumière ! » Puis dix. Puis toute la plaine, comme si le ciel s'était couché par terre.",
  acquis: "Tu sais réunir deux listes, en retrancher une, et fusionner sans rien écraser.",
  suite: "Ils arrivent à pied, à dos de dragon, avec leurs enfants, et les enfants de leurs enfants. Il faut deux personnes par degré. Tison compte les lanternes. Et Bouillotte, à la fenêtre, demande pour qui sont toutes ces tasses."
};
