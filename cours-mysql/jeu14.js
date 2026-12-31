/* Leçon 14 — « Personne au numéro 47 », épisode 14 : UPDATE, DELETE, le WHERE oublié, TRUNCATE et le compteur.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Quatre minutes de noir",
  decor: "veilleuse-tunnel",
  decorFin: "veilleuse-lanternes",
  moteur: "mysql",
  avant: "La poinçonneuse a deux noms de trop : Oncle Praline et Tison sont entrés au fourgon, et n'en sont jamais ressortis. Puis le train est passé dans un tunnel. Quand la lumière est revenue, la page des visites était blanche.",
  base: "CREATE TABLE PASSAGER (idPassager INT PRIMARY KEY, nom VARCHAR(40), wagon INT, descente VARCHAR(40));\nINSERT INTO PASSAGER VALUES (1, 'Oncle Praline', 3, 'Aube-Haute'), (2, 'Hector Sourdine', 2, 'Val-Muet'), (3, 'Zéphirine', 5, 'Trois-Soupirs'), (45, 'Docteur Ouate', 5, 'Col-Blanc'), (48, 'Madame Tiède', 5, NULL);\nCREATE TABLE VISITE (idVisite INT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(40));\nINSERT INTO VISITE (nom) VALUES ('Agrafe'), ('Madame Tiède'), ('Hector Sourdine'), ('Madame Tiède'), ('Agrafe'), ('Hector Sourdine'), ('Agrafe'), ('Madame Tiède'), ('Tison');\nCREATE TABLE BAGAGE (idBagage INT PRIMARY KEY, dit VARCHAR(40), idPassager INT);\nINSERT INTO BAGAGE VALUES (2, 'contrebasse', 2), (3, 'carton à chapeaux', 3), (4, 'malle du docteur', 45), (7, 'valise rouge', 47);",
  debut: "« Je peux tout réparer ! » dit Flâne. Agrafe a fermé les yeux. Dans le noir, Flâne a voulu rendre service : noter que Hector descend à Val-Muet. Elle a écrit très vite. Elle a oublié la fin de la phrase. Dans les couloirs, des portes claquent. Tout le monde met son chapeau.",
  but: "Répare le registre, et trouve ce qui a blanchi la page.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "La phrase de Flâne est encore sur le ruban de la machine. Dehors, les lanternes de Val-Muet approchent. Agrafe a rouvert un œil. « Dis-moi que ce n'est pas ce que je crois. »",
      demande: "Combien de passagers vont descendre à Val-Muet ?",
      montre: ["UPDATE PASSAGER", "SET descente = 'Val-Muet';", "SELECT COUNT(*) FROM PASSAGER", "WHERE descente = 'Val-Muet';"],
      reponses: ["5"],
      faux: [
        { t: "1", non: "C'est ce qu'elle voulait. Relis la phrase : à qui s'adresse-t-elle ?" },
        { t: "0", non: "Oh si, elle a marché. Trop bien." },
        { t: "4", non: "Hector y descendait déjà : il compte aussi." }
      ],
      preuve: { lang: "mysql" },
      indices: [
        "Que dit cette phrase, et à quelles lignes ?",
        "Rien n'y limite les lignes touchées.",
        "La table a cinq passagers."
      ],
      reussite: "Tous. Sans <code>WHERE</code>, un ordre s'adresse à tout le monde. « Voilà pourquoi on ne se parle plus, dit Agrafe. Il y a onze ans, c'était un <code>DELETE</code>. »",
      trouve: "Sans <code>WHERE</code>, <code>UPDATE</code> et <code>DELETE</code> touchent <strong>toutes</strong> les lignes."
    },
    {
      type: "requete",
      recit: "Agrafe refait les lignes une à une, de mémoire. Elle les connaît toutes par cœur. Il n'en reste qu'une. « Celle-là, fais-la, toi. » Elle hésite. « Et change-la de couchette. Mets-la près de la porte. »",
      demande: "Pour <code>Madame Tiède</code> seulement : <code>descente</code> devient <code>Aube-Haute</code>, et <code>wagon</code> devient 1.",
      tables: "PASSAGER (idPassager, nom, wagon, descente)",
      solution: "UPDATE PASSAGER SET descente = 'Aube-Haute', wagon = 1 WHERE nom = 'Madame Tiède';",
      voir: "SELECT nom, wagon, descente FROM PASSAGER;",
      faux: [
        { t: "UPDATE PASSAGER SET descente = 'Aube-Haute', wagon = 1;", non: "Tout le train au wagon 1 ! C'est exactement ce qu'on vient de réparer." },
        { t: "UPDATE PASSAGER SET descente = 'Aube-Haute' AND wagon = 1 WHERE nom = 'Madame Tiède';", non: "Avec <code>AND</code>, ce n'est plus qu'une seule longue question, et MySQL s'y perd. Deux changements se séparent par une virgule." },
        { t: "UPDATE PASSAGER SET descente = 'Aube-Haute' WHERE nom = 'Madame Tiède';", non: "Sa gare y est. Il manque son wagon : on peut changer deux colonnes d'un coup." }
      ],
      indices: [
        "La table, puis ce qu'on change, puis pour qui.",
        "Deux colonnes changent : une virgule entre elles.",
        "Et surtout, la fin de la phrase."
      ],
      reussite: "Aube-Haute. Agrafe connaissait donc sa gare d'arrivée. Elle voit que tu as compris. « Oui, dit-elle tout bas. C'est moi qui l'ai fait venir. Ne le dis à personne. À <em>personne</em>. »",
      trouve: "<code>UPDATE t SET a = …, b = … WHERE …</code> : plusieurs colonnes, une seule ligne visée."
    },
    {
      type: "toucher", code: true,
      recit: "Reste la page blanche. Il y avait neuf visites. Flâne en note une dixième, pour voir. Le registre lui donne le numéro… 1. Comme si rien n'avait jamais existé.",
      demande: "Quel ordre a pu vider la page <em>et</em> remettre le compteur à zéro ?",
      montre: ["@", "INSERT INTO VISITE (nom) VALUES ('Flâne');", "SELECT idVisite, nom FROM VISITE;"],
      choix: [
        { t: "DELETE FROM VISITE;", non: "Il aurait effacé les lignes, une par une. Mais le compteur aurait continué : la suivante aurait eu le numéro 10." },
        { t: "TRUNCATE TABLE VISITE;", oui: true },
        { t: "DROP TABLE VISITE;", non: "Il n'y aurait plus de page du tout. Flâne n'aurait rien pu y noter." },
        { t: "DELETE FROM VISITE WHERE idVisite = 1;", non: "Il n'en manquerait qu'une. Elles ont toutes disparu." }
      ],
      preuve: { lang: "mysql", sortie: "1 | Flâne" },
      indices: [
        "Un effacement ordinaire laisse une trace : le compteur se souvient.",
        "Cet ordre-là repart de zéro, comme une table neuve.",
        "Son nom ressemble à « tronquer »."
      ],
      reussite: "« <code>TRUNCATE</code>, dit Agrafe. On ne le fait pas par erreur. On le fait quand on sait que rien ne peut le défaire. » Ce n'était donc pas une étourderie. C'était quelqu'un.",
      trouve: "<code>TRUNCATE</code> vide tout, remet le compteur à 1, et ne s'annule pas. <code>DELETE</code> garde le compteur."
    },
    {
      type: "requete",
      recit: "Agrafe te prend à part. « Une ligne parle encore de lui, dans les bagages. Efface-la. Celle-là, et aucune autre. » Pour la première fois, elle te donne le registre sans regarder ce que tu fais.",
      demande: "Efface de <code>BAGAGE</code> la ligne dont <code>idPassager</code> vaut 47.",
      tables: "BAGAGE (idBagage, dit, idPassager)",
      solution: "DELETE FROM BAGAGE WHERE idPassager = 47;",
      voir: "SELECT * FROM BAGAGE;",
      faux: [
        { t: "DELETE FROM BAGAGE;", non: "Plus un seul bagage ! Et plus une seule excuse, onze ans après." },
        { t: "DELETE idPassager FROM BAGAGE WHERE idPassager = 47;", non: "On n'efface pas une case, mais une ligne entière : on ne nomme pas de colonne." },
        { t: "DELETE FROM BAGAGE WHERE idBagage = 47;", non: "Aucun bagage ne porte ce numéro : rien n'a bougé. C'est le numéro du propriétaire qu'on te donne." }
      ],
      indices: [
        "On efface <em>de</em> cette table…",
        "… là où une colonne vaut quelque chose.",
        "Relis la fin de la phrase avant de la lancer. Deux fois."
      ],
      reussite: "Une ligne, une seule. La contrebasse est là, la malle est là. Agrafe reprend le registre, le serre contre elle. « Bien », dit-elle. Cette fois, elle le pense."
    }
  ],
  fin: "Val-Muet, trois heures dix. Les portes s'ouvrent, et seul Hector descend. Sur le quai, un homme en pyjama fait de grands signes à la fenêtre de Madame Tiède. Il pleure, il rit. Sur son épaule, il y a un tout petit dragon, de trois semaines à peine. Le train repart.",
  acquis: "Tu sais changer une ligne, en effacer une, et tu n'oublieras plus la fin de la phrase.",
  suite: "« Il y avait un œuf, à Val-Muet », répètes-tu lentement. « Et après son passage, il n'y en avait plus. » Tison se tortille sur son coussin. « Ben, dit-il. Forcément. »"
};
