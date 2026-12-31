/* Leçon 17 — « Où tombe la fièvre », épisode 17 : ouvrir une transaction, regarder avant de valider, ROLLBACK, et n'annuler que s'il le faut.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "Rends-la-moi",
  decor: "fievre-chevet",
  decorFin: "fievre-flamme",
  moteur: "sqlserver",
  avant: "On a donné plus de place à la fièvre de Bouillotte, et toute la salle a guéri en une nuit. Il ne reste que Pépite, huit degrés. Et lui, dont les chaussons fument, et qui n'attend plus les réponses.",
  base: "CREATE TABLE PATIENT (idPatient INT PRIMARY KEY, nom NVARCHAR(40), lit INT, fievre INT NOT NULL);\nINSERT INTO PATIENT VALUES (1, NULL, 0, 32792), (10961, N'Brisquard', 1, 0), (10994, N'Pépite', 7, 8), (11004, N'Bergamote', 5, 0), (11006, N'Μέλι', 8, 0);\nGO\nCREATE TRIGGER trg_Fievre ON PATIENT AFTER UPDATE AS\nBEGIN\n  SET NOCOUNT ON;\n  UPDATE PATIENT SET fievre = fievre + (SELECT SUM(d.fievre - i.fievre) FROM deleted AS d INNER JOIN inserted AS i ON i.idPatient = d.idPatient) WHERE nom IS NULL;\nEND;\nGO",
  debut: "Pépite s'installe sur ton bras, pour mieux voir. Elle sait lire depuis cette semaine : Bergamote lui a appris, avec des recettes. « Et là, ça fait quoi ? Et là ? Et pourquoi ? » La Doyenne la regarde comme on regarde quelqu'un marcher au plafond. Elle ne savait pas qu'on avait le droit.",
  but: "Soigne Pépite. Elle surveille.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« La petite, on ne la soigne pas n'importe comment, dit la Doyenne. On ouvre une transaction. C'est une parenthèse : dedans, on écrit au crayon. À la fin seulement, on repasse à l'encre. »",
      demande: "Que s'affiche-t-il ? (Deux lignes.)",
      montre: ["BEGIN TRANSACTION;", "PRINT @@TRANCOUNT;", "COMMIT;", "PRINT @@TRANCOUNT;"],
      reponses: ["1\n0"],
      faux: [
        { t: "0\n1", non: "À l'envers : elle s'ouvre d'abord, et se referme ensuite." },
        { t: "1\n1", non: "Après <code>COMMIT</code>, la parenthèse est fermée. On ne la compte plus." },
        { t: "0\n0", non: "<code>BEGIN TRANSACTION</code> en a pourtant ouvert une. Compte-la." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "<code>@@TRANCOUNT</code> compte les transactions ouvertes.",
        "Combien, juste après l'avoir ouverte ?",
        "Et combien, une fois validée ?"
      ],
      reussite: "Une ouverte. Puis zéro. « Et si on oublie de la fermer ? » demande Pépite. Tout reste au crayon, et personne d'autre ne peut écrire. « C'est embêtant », dit-elle, et elle le note.",
      trouve: "<code>BEGIN TRANSACTION</code> ouvre, <code>COMMIT</code> valide. <code>@@TRANCOUNT</code> : 0 quand rien n'est ouvert."
    },
    {
      type: "requete",
      recit: "« On écrit, puis on regarde. Et l'on ne valide pas encore. » Pépite, au lit 7. Bouillotte, au lit 0. Elle a insisté pour voir les deux lignes. Elle n'a pas dit pourquoi.",
      demande: "Ouvre une transaction, mets à 0 la <code>fievre</code> du lit 7, puis montre <code>nom</code> et <code>fievre</code> des lits 0 et 7.",
      tables: "PATIENT (idPatient, nom, lit, fievre)",
      solution: "BEGIN TRANSACTION;\nUPDATE PATIENT SET fievre = 0 WHERE lit = 7;\nSELECT nom, fievre FROM PATIENT WHERE lit IN (0, 7);",
      faux: [
        { t: "BEGIN TRANSACTION;\nSELECT nom, fievre FROM PATIENT WHERE lit IN (0, 7);\nUPDATE PATIENT SET fievre = 0 WHERE lit = 7;", non: "Tu montres les nombres d'<em>avant</em>. Pépite veut voir ceux d'après." },
        { t: "BEGIN TRANSACTION;\nUPDATE PATIENT SET fievre = fievre - 1 WHERE lit = 7;\nSELECT nom, fievre FROM PATIENT WHERE lit IN (0, 7);", non: "Un seul degré ? Elle en a huit, et elle ne fait pas les choses à moitié. On la met à zéro." },
        { t: "BEGIN TRANSACTION;\nUPDATE PATIENT SET fievre = 0 WHERE lit = 7;\nSELECT nom, fievre FROM PATIENT WHERE lit = 7;", non: "Pépite tire sur ta manche. Elle a demandé à voir les <em>deux</em> lignes." }
      ],
      exige: { motif: "begin\\s+tran", non: "Tu as écrit directement à l'encre. Ouvre d'abord la parenthèse, pour pouvoir revenir en arrière." },
      indices: [
        "Trois phrases, dans cet ordre.",
        "La première ouvre. La deuxième change une ligne.",
        "La troisième lit deux lits à la fois."
      ],
      reussite: "Pépite : 0. Et juste au-dessus, la ligne sans nom : 32 800. Tout à l'heure, elle disait 32 792. Pépite regarde un nombre, puis l'autre. Elle compte sur ses griffes. Huit.",
      trouve: "Dans une transaction, on voit ses propres changements avant qu'ils ne soient définitifs."
    },
    {
      type: "toucher", code: true,
      recit: "« C'est à <em>lui</em> que je la donne ? » Personne ne répond. Elle descend de ton bras, et va se planter devant Bouillotte. « Rends-la-moi. » Il rit, il dit que ce n'est rien. Elle ne rit pas.",
      demande: "Quel ordre efface tout ce que la parenthèse contient ?",
      montre: ["BEGIN TRANSACTION;", "UPDATE PATIENT SET fievre = 0 WHERE lit = 7;", "@", "SELECT nom, fievre", "FROM PATIENT WHERE lit IN (0, 7) ORDER BY lit;"],
      choix: [
        { t: "COMMIT;", non: "À l'encre, et pour toujours. Elle vient de dire non." },
        { t: "SET XACT_ABORT ON;", non: "Celui-là annule tout <em>si</em> une erreur survient. Il n'y a pas eu d'erreur. Enfin, pas du registre." },
        { t: "ROLLBACK;", oui: true },
        { t: "UNDO;", non: "Ailleurs, peut-être. Ici, on ne défait pas : on <em>revient en arrière</em>." }
      ],
      preuve: { lang: "sqlserver", sortie: "NULL | 32792\nPépite | 8" },
      indices: [
        "Deux façons de fermer la parenthèse : garder, ou jeter.",
        "On jette.",
        "En anglais : « rouler en arrière »."
      ],
      reussite: "Huit degrés. Elle les reprend d'un coup, et serre les dents. Sa flamme penche, tremble, tient. « Voilà. C'est la mienne. » Bouillotte a posé son plateau. Il ne trouve rien à dire. C'est la première fois.",
      trouve: "<code>ROLLBACK</code> : on revient à l'état d'avant la transaction. Comme si de rien n'était."
    },
    {
      type: "requete",
      recit: "La Doyenne reprend la formule, et la corrige d'une main qui tremble. « On pourra essayer tous les remèdes. Mais si un seul degré tombe sur lui, on annule. Que ce soit la formule qui y pense, pas nous. »",
      demande: "Ouvre une transaction et mets à 0 la <code>fievre</code> du lit 7. Si celle du lit 0 dépasse alors 32792, annule ; sinon, valide.",
      tables: "PATIENT (idPatient, nom, lit, fievre)",
      solution: "BEGIN TRANSACTION;\nUPDATE PATIENT SET fievre = 0 WHERE lit = 7;\nIF (SELECT fievre FROM PATIENT WHERE lit = 0) > 32792\n  ROLLBACK;\nELSE\n  COMMIT;",
      voir: "SELECT nom, lit, fievre FROM PATIENT;",
      faux: [
        { t: "BEGIN TRANSACTION;\nUPDATE PATIENT SET fievre = 0 WHERE lit = 7;\nCOMMIT;", non: "Pépite est guérie, et lui a huit degrés de plus. C'est exactement ce qu'elle a refusé. Vérifie <em>après</em> avoir écrit, et <em>avant</em> de valider." },
        { t: "UPDATE PATIENT SET fievre = 0 WHERE lit = 7;\nIF (SELECT fievre FROM PATIENT WHERE lit = 0) > 32792\n  ROLLBACK;\nELSE\n  COMMIT;", non: "Il n'y a aucune parenthèse ouverte : c'était déjà à l'encre, et il n'y a rien à annuler. Commence par ouvrir." },
        { t: "BEGIN TRANSACTION;\nIF (SELECT fievre FROM PATIENT WHERE lit = 0) > 32792\n  ROLLBACK;\nELSE\n  UPDATE PATIENT SET fievre = 0 WHERE lit = 7;", non: "Pépite est guérie, et lui a huit degrés de plus. C'est exactement ce qu'elle a refusé. Vérifie <em>après</em> avoir écrit, et <em>avant</em> de valider." }
      ],
      exige: { motif: "\\bif\\b[\\s\\S]*(rollback[\\s\\S]*commit|commit[\\s\\S]*rollback)", non: "Rien n'a bougé, c'est ce qu'on voulait. Mais la formule doit savoir faire les deux : annuler si c'est sur lui, valider sinon." },
      indices: [
        "Quatre temps : ouvrir, écrire, vérifier, fermer.",
        "Pour vérifier : une condition, avec une lecture entre parenthèses.",
        "Deux façons de fermer, une par branche : <code>IF … ELSE …</code>"
      ],
      reussite: "« Pas sur lui. » C'est écrit, maintenant, et la formule s'en souviendra pour tout le monde. Pépite se recouche toute seule. Elle a huit degrés, et l'air d'avoir grandi d'un seul coup."
    }
  ],
  fin: "Pépite s'endort. La Doyenne reste assise au bord du lit. « Elle a demandé, dit-elle tout bas. C'est aussi simple que cela. Elle a vu deux nombres, et elle a demandé. » Elle regarde la plaque : ON NE DEMANDE RIEN. « Je me demande… », commence-t-elle. Et elle s'arrête, très étonnée.",
  acquis: "Tu sais ouvrir une transaction, regarder avant de valider, et revenir en arrière.",
  suite: "Il y a donc une mécanique, quelque part, qui attrape chaque fièvre et la jette toujours au même endroit. On ne l'appelle pas : elle se déclenche. Elle est bien cachée. Et celui qui l'a posée l'a signée."
};
