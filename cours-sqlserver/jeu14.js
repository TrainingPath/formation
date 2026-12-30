/* Leçon 14 — « Où tombe la fièvre », épisode 14 : une fonction et son dbo., le CATCH qui se tait, ERROR_MESSAGE(), et THROW.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "Bonne nuit",
  decor: "fievre-rouleau",
  decorFin: "fievre-assiettes",
  moteur: "sqlserver",
  avant: "La formule de la Doyenne souhaite bonne nuit, et ne soigne personne. Depuis seize nuits, elle échoue sans le dire. Bouillotte savait.",
  base: "CREATE TABLE PATIENT (idPatient INT PRIMARY KEY, nom NVARCHAR(40), lit INT, fievre SMALLINT NOT NULL);\nINSERT INTO PATIENT VALUES (1, NULL, 0, 32767), (10961, N'Brisquard', 1, 0), (10970, N'Anisette', 2, 1), (10971, N'Galipot', 4, 1), (10972, N'Cornebique', 6, 1), (10994, N'Pépite', 7, 6), (10997, N'Grêlon', 9, 5), (10998, N'Radis', 11, 1), (10999, N'Nénuphar', 13, 1), (11000, N'Potiron', 14, 1), (11001, N'Mirliton', 15, 1), (11002, N'Tubercule', 12, 2), (11003, N'Zinzolin', 3, 4), (11004, N'Bergamote', 5, 3), (11005, N'Marmotin', 10, 3), (11006, N'Μέλι', 8, 1);\nGO\nCREATE TRIGGER trg_Fievre ON PATIENT AFTER UPDATE AS\nBEGIN\n  SET NOCOUNT ON;\n  UPDATE PATIENT SET fievre = fievre + (SELECT SUM(d.fievre - i.fievre) FROM deleted AS d INNER JOIN inserted AS i ON i.idPatient = d.idPatient) WHERE nom IS NULL;\nEND;\nGO\nCREATE PROCEDURE Soigner @lit INT, @degres INT AS\nBEGIN\n  SET NOCOUNT ON;\n  BEGIN TRY\n    UPDATE PATIENT SET fievre = fievre - @degres WHERE lit = @lit;\n    PRINT N'Soigné.';\n  END TRY\n  BEGIN CATCH\n    PRINT N'Bonne nuit.';\n  END CATCH;\nEND;\nGO",
  debut: "La formule est un vieux rouleau, fermé par un ruban. La Doyenne n'avait jamais osé tirer dessus. Pépite l'a fait, à quatre heures du matin, parce que c'était un ruban. « Voilà, dit-elle. C'est ouvert. » Elle a six degrés de trop, et beaucoup d'idées.",
  but: "Fais avouer la formule.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "En haut du rouleau, il y a un petit calcul à part : une fonction. Elle dit combien il restera de fièvre, une fois le soin passé. « On l'appelle par son adresse complète, dit la Doyenne. Elle y tient. »",
      demande: "Appelle la fonction, avec ce qu'il faut devant.",
      montre: ["CREATE FUNCTION ApresSoin (@fievre INT, @degres INT)", "RETURNS INT AS", "BEGIN", "  RETURN @fievre - @degres;", "END;", "GO", "SELECT @(6, 4) AS reste;"],
      reponses: ["dbo.ApresSoin"],
      faux: [
        { t: "ApresSoin", non: "Le registre la cherche parmi les siennes, à côté de <code>LEN</code>, et ne la trouve pas. Donne-lui l'adresse." },
        { t: "EXEC ApresSoin", non: "Ça, c'est pour une procédure. Une fonction rend une valeur : elle se glisse au milieu d'un <code>SELECT</code>." },
        { t: "ApresSoin.dbo", non: "L'adresse d'abord, le nom ensuite. Comme sur une enveloppe, mais dans l'autre sens." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "Une fonction faite maison a besoin de son schéma.",
        "Trois lettres, puis un point.",
        "Les trois lettres sont <code>dbo</code>."
      ],
      reussite: "Deux. Le calcul est juste : ce n'est pas lui, le menteur. « Et six moins six ? » demande Pépite. Zéro. Elle regarde ce zéro comme on regarde la vitrine d'un pâtissier.",
      trouve: "<code>CREATE FUNCTION</code> : elle rend une valeur. On l'appelle avec <code>dbo.</code> devant."
    },
    {
      type: "toucher",
      recit: "Plus bas, une zone protégée. On <em>essaie</em> quelque chose ; si cela rate, on <em>rattrape</em>. C'est une bonne idée. À condition de dire ce qu'on a rattrapé.",
      demande: "Touche la ligne qui cache l'erreur.",
      montre: ["BEGIN TRY", "  UPDATE PATIENT SET fievre = fievre - 6 WHERE lit = 7;", "  PRINT N'Soigné.';", "END TRY", "BEGIN CATCH", "  PRINT N'Bonne nuit.';", "END CATCH;"],
      choix: [
        { t: "  UPDATE PATIENT SET fievre = fievre - 6 WHERE lit = 7;", non: "Celle-là rate, mais elle ne cache rien. Elle voudrait bien qu'on l'écoute." },
        { t: "  PRINT N'Soigné.';", non: "On ne la dit que si tout a réussi. Voilà seize nuits qu'on ne l'entend plus." },
        { t: "  PRINT N'Bonne nuit.';", oui: true },
        { t: "BEGIN CATCH", non: "C'est la trappe. Elle est faite pour rattraper, et elle rattrape. Regarde plutôt ce qu'on dit, une fois dedans." }
      ],
      preuve: { lang: "sqlserver", corrige: "  PRINT ERROR_MESSAGE();", sortie: "Arithmetic overflow error for data type smallint, value = 32773." },
      indices: [
        "Quand cela rate, on saute tout droit dans le <code>CATCH</code>.",
        "Là, on devrait dire ce qui n'a pas marché.",
        "Au lieu de cela, on dit quelque chose de gentil."
      ],
      reussite: "L'erreur tombe dans la trappe, et quelqu'un, assis dessus, souhaite bonne nuit. Celui qui a écrit cela ne voulait pas mentir. Il voulait qu'on dorme tranquille. C'est tout lui.",
      trouve: "Un <code>CATCH</code> qui ne dit rien ne soigne pas l'erreur : il la cache."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu barres « Bonne nuit ». À la place, la trappe va répéter mot pour mot ce qui vient de tomber dedans. Pépite se met les pattes sur les oreilles, par précaution.",
      demande: "Écris la fonction qui rend la phrase de l'erreur.",
      montre: ["BEGIN TRY", "  UPDATE PATIENT SET fievre = fievre - 6 WHERE lit = 7;", "  PRINT N'Soigné.';", "END TRY", "BEGIN CATCH", "  PRINT @;", "END CATCH;"],
      reponses: ["ERROR_MESSAGE()"],
      faux: [
        { t: "ERROR_NUMBER()", non: "« 220 ». C'est son numéro, et il ne raconte pas grand-chose. On veut la phrase." },
        { t: "ERROR_MESSAGE", non: "Le bon mot, sans ses parenthèses. Le registre le prend pour une colonne." },
        { t: "ERROR_SEVERITY()", non: "« 16 ». C'est sa gravité. On veut savoir ce qu'elle dit, pas sur quel ton." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "Deux mots, reliés par un trait bas.",
        "Le premier : l'erreur. Le second : ce qu'elle a à dire.",
        "Et des parenthèses vides."
      ],
      reussite: "« <em>Overflow… smallint… value = 32773.</em> » Dépassement. Le registre a voulu écrire 32 773 dans une petite case. Et 32 767, c'est le plus grand nombre qu'un <code>SMALLINT</code> sache porter.",
      trouve: "Dans un <code>CATCH</code> : <code>ERROR_MESSAGE()</code>, <code>ERROR_NUMBER()</code>, <code>ERROR_LINE()</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Personne ne porte tout », murmure la Doyenne. Elle prend ta plume. « Plus de trappe muette. S'il ne peut plus rien prendre, la formule le dira <em>avant</em>. Et avec nos mots. »",
      demande: "<em>Essaie</em> : si <code>@charge</code> est d'au moins 32767, lève l'erreur 50001, <code>N'Il est plein'</code>, état 1. <em>Rattrape</em> : affiche sa phrase.",
      montre: ["DECLARE @charge INT = 32767;", "@"],
      reponses: ["BEGIN TRY\n  IF @charge >= 32767\n    THROW 50001, N'Il est plein', 1;\nEND TRY\nBEGIN CATCH\n  PRINT ERROR_MESSAGE();\nEND CATCH;"],
      faux: [
        { t: "IF @charge >= 32767\n  THROW 50001, N'Il est plein', 1;", non: "L'erreur est bien lancée, mais personne ne l'attrape. Il manque l'essai, et le rattrapage." },
        { t: "BEGIN TRY\n  IF @charge > 32767\n    THROW 50001, N'Il est plein', 1;\nEND TRY\nBEGIN CATCH\n  PRINT ERROR_MESSAGE();\nEND CATCH;", non: "Il a exactement 32 767 degrés, et la formule ne dit rien. « Au moins » : la limite est dedans." },
        { t: "BEGIN TRY\n  IF @charge >= 32767\n    THROW 1, N'Il est plein', 1;\nEND TRY\nBEGIN CATCH\n  PRINT ERROR_MESSAGE();\nEND CATCH;", non: "Ce numéro est au registre. Les nôtres commencent à 50 000." }
      ],
      exige: { motif: "[tT][hH][rR][oO][wW]", non: "La phrase est bonne, mais aucune erreur n'a été levée. La formule irait tout droit au soin, comme si de rien n'était." },
      preuve: { lang: "sqlserver" },
      indices: [
        "Deux blocs : <code>BEGIN TRY … END TRY</code>, puis <code>BEGIN CATCH … END CATCH</code>.",
        "Dans le premier : une condition, et <code>THROW numéro, texte, état;</code>",
        "Dans le second : la fonction de tout à l'heure."
      ],
      reussite: "« Il est plein. » Trois mots, et tout devient simple. Bouillotte n'est pas fatigué. Il n'est pas fragile. Il est <em>plein</em>. Cent ans de fièvres, et plus de place pour un seul degré."
    }
  ],
  fin: "Il est resté à la porte, une pile d'assiettes contre lui. « C'est ma faute, dit-il. J'aurais dû faire un peu de place. » Les assiettes du dessous commencent à rougir. Personne ne sait quoi répondre. La Doyenne lui prend la pile des mains. Elle se brûle, et elle ne la lâche pas.",
  acquis: "Tu sais écrire une fonction, lire une erreur au lieu de la cacher, et en lever une à toi.",
  suite: "On ne peut pas lui prendre sa fièvre. Pas encore. Mais la nuit, il marche tout seul dans la neige. Ça, on peut le lui prendre. La Doyenne sort une page neuve. Elle veut un tour de garde, avec des règles. Des vraies."
};
