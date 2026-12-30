/* Leçon 21 — « Où tombe la fièvre », épisode 21 et dernier : DROP TRIGGER, une case trop entière, ALTER COLUMN, et un nom rendu.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "Un demi-degré",
  decor: "fievre-question",
  decorFin: "fievre-verte",
  moteur: "sqlserver",
  avant: "Tout est prêt. 65 600 personnes veulent bien prendre un demi-degré chacune. Mais Bouillotte a posé un verrou sur sa propre fièvre : « Moi ? Oh, ça va. » Et il leur a dit de rentrer.",
  base: "CREATE TABLE PORTE (qui NVARCHAR(30) PRIMARY KEY, degres INT NOT NULL);\nINSERT INTO PORTE VALUES (N'Bouillotte', 32792), (N'Pépite', 6), (N'Tison', 1), (N'le bocal', 1);\nCREATE TABLE VENU (famille NVARCHAR(30) PRIMARY KEY, combien INT NOT NULL, chacun INT);\nINSERT INTO VENU VALUES (N'Sapin', 14302, NULL), (N'Grêlon', 9077, NULL), (N'Ursule', 11031, NULL), (N'Zinzolin', 8209, NULL), (N'Marmotin', 12212, NULL), (N'Margotin', 10768, NULL), (N'toi', 1, NULL);\nCREATE TABLE PATIENT (idPatient INT PRIMARY KEY, nom NVARCHAR(40), lit INT, fievre INT NOT NULL);\nINSERT INTO PATIENT VALUES (1, NULL, 0, 0), (10961, N'Brisquard', 1, 0), (10994, N'Pépite', 7, 0), (11007, N'Tison', 0, 0);\nCREATE TABLE SIGNATURE (nom NVARCHAR(6) NOT NULL);\nINSERT INTO SIGNATURE VALUES (N'Λύχνος');",
  debut: "La Doyenne traverse la foule. Elle s'assoit sur la marche, dans la neige fondue, juste en face de lui. Trente ans qu'elle n'a pas fait cela. Elle a un peu oublié comment on s'y prend, et sa voix monte trop, à la fin. « Et vous, Bouillotte… Comment ça va ? » Et elle attend la réponse.",
  but: "Partage ce qu'il porte. Et rends-lui ce qu'il a perdu.",
  etapes: [
    {
      type: "toucher", code: true,
      base: "GO\nCREATE TRIGGER trg_CaVa ON PORTE INSTEAD OF UPDATE AS\nBEGIN\n  THROW 50010, N'Moi ? Oh, ça va.', 1;\nEND;\nGO",
      recit: "« Oh, moi, ça… » Il s'arrête. Elle attend toujours. Toute la plaine attend. On entend la neige. « Pas très bien, dit Bouillotte. Je crois que ça ne va pas très bien. » Et il te tend sa plume.",
      demande: "Quel ordre retire son verrou, <code>trg_CaVa</code>, pour de bon ?",
      montre: ["@", "UPDATE PORTE SET degres = degres;", "PRINT N'ouvert';"],
      choix: [
        { t: "DELETE TRIGGER trg_CaVa;", non: "<code>DELETE</code> ôte des lignes d'une table. Un objet entier se retire avec un autre mot." },
        { t: "DROP TRIGGER trg_CaVa;", oui: true },
        { t: "DROP TABLE PORTE;", non: "Et la fièvre d'un siècle roule par terre, au milieu de la foule. Le verrou, pas la maison !" },
        { t: "ROLLBACK;", non: "Il n'y a rien d'ouvert, donc rien à annuler. Ce verrou-là, il l'a posé pour de vrai." }
      ],
      preuve: { lang: "sqlserver", sortie: "ouvert" },
      indices: [
        "Le mot qui retire une table retire aussi un déclencheur.",
        "Quatre lettres.",
        "Puis ce que c'est, puis son nom."
      ],
      reussite: "Le verrou tombe. Personne n'applaudit. Dans toute la plaine, on retire ses gants. Pépite a pris la main de Bouillotte, sans rien demander. Elle est dragonne : ça ne brûle pas.",
      trouve: "<code>DROP</code> retire pour de bon une table, une vue, une procédure, un déclencheur."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« On répète une fois, dit la Doyenne. À vide. » La case <code>chacun</code> date des vieux registres : c'est un <code>INT</code>. On y pose un demi-degré, et l'on relit.",
      demande: "Que lit-on ?",
      montre: ["CREATE TABLE ESSAI (chacun INT);", "INSERT INTO ESSAI (chacun) VALUES (0.5);", "SELECT chacun FROM ESSAI;"],
      reponses: ["0"],
      faux: [
        { t: "0.5", non: "C'est ce qu'on a voulu y mettre. Mais dans une case pour les nombres <em>entiers</em>, il n'y a pas de place après la virgule." },
        { t: "1", non: "Elle n'arrondit pas : elle coupe tout ce qui dépasse." },
        { t: "NULL", non: "La case n'est pas vide. Il y a bien un nombre dedans, mais pas celui qu'on croyait." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "<code>INT</code> : un nombre entier, sans virgule.",
        "Que reste-t-il d'une moitié, si l'on coupe à la virgule ?",
        "Rien du tout, mais un rien qui s'écrit."
      ],
      reussite: "Zéro. Personne ne porterait rien, et tout retomberait sur lui. Toujours la même histoire de tissu : elle a pris son nom, puis elle l'a rempli, et maintenant, elle cache la part des autres.",
      trouve: "Un <code>INT</code> coupe ce qui suit la virgule. Pour une moitié, il faut un <code>DECIMAL</code>."
    },
    {
      type: "requete",
      recit: "Soixante-cinq mille six cents mains sont tendues. Quelqu'un renifle déjà, à l'avance. « Change la case », dit la Doyenne. Tu sais faire. Tu l'as déjà fait, pour de moins bonnes raisons.",
      demande: "Dans <code>VENU</code>, change le type de la colonne <code>chacun</code> : <code>DECIMAL(4,1)</code>.",
      tables: "VENU (famille, combien, chacun)",
      solution: "ALTER TABLE VENU ALTER COLUMN chacun DECIMAL(4,1);",
      ensuite: {
        titre: "À trois. Un, deux…",
        ordres: [
          { nom: "chacun prend un demi-degré", t: "UPDATE VENU SET chacun = 0.5;" },
          { nom: "il pose tout ce qu'il portait", t: "UPDATE PORTE SET degres = 0;" }
        ]
      },
      voir: "SELECT famille, combien, chacun FROM VENU;",
      faux: [
        { t: "ALTER TABLE VENU MODIFY chacun DECIMAL(4,1);", non: "Encore le mot de MySQL. Ici, on répète <code>ALTER</code>, et l'on dit que c'est une colonne." },
        { t: "ALTER TABLE VENU ALTER COLUMN chacun DECIMAL(4,0);", non: "Quatre chiffres, et zéro après la virgule : un demi-degré ne tient pas mieux qu'avant. Regarde la dernière colonne." },
        { t: "ALTER TABLE VENU ADD chacun DECIMAL(4,1);", non: "Elle existe déjà. On ne l'ajoute pas, on la change." }
      ],
      indices: [
        "La même phrase que la nuit de la fête.",
        "On modifie la table, on modifie la colonne, on donne le type.",
        "Quatre chiffres en tout, dont un après la virgule."
      ],
      reussite: "Un demi-degré chacun. Un silence. Puis soixante-cinq mille six cents personnes éternuent <em>en même temps</em>. Tison en dernier, avec une flamme de dix centimètres. Il jurera toute sa vie qu'elle en faisait cent.",
      trouve: "<code>ALTER COLUMN … DECIMAL(4,1)</code> : quatre chiffres, dont un après la virgule."
    },
    {
      type: "requete",
      recit: "Quand on rouvre les yeux, un petit vieux claque des dents, au milieu de la salle. « J'ai froid », dit-il. Et il éclate de rire : cent ans qu'il attendait ça. Il ne reste qu'une chose à réparer, dans le registre.",
      demande: "Rends son <code>nom</code> à la ligne de <code>PATIENT</code> qui n'en a pas : c'est celui que garde la table <code>SIGNATURE</code>, colonne <code>nom</code>.",
      tables: "PATIENT (idPatient, nom, lit, fievre) · SIGNATURE (nom)",
      solution: "UPDATE PATIENT\nSET nom = (SELECT nom FROM SIGNATURE)\nWHERE nom IS NULL;",
      voir: "SELECT idPatient, nom, fievre FROM PATIENT;",
      faux: [
        { t: "UPDATE PATIENT\nSET nom = (SELECT nom FROM SIGNATURE);", non: "Tout le monde s'appelle Λύχνος. Tison est ravi, Brisquard un peu moins. Une seule ligne a perdu son nom." },
        { t: "UPDATE PATIENT\nSET nom = (SELECT nom FROM SIGNATURE)\nWHERE nom = NULL;", non: "Rien n'a changé. Une absence n'est égale à rien : c'est la première chose que cette ligne t'a apprise." },
        { t: "UPDATE PATIENT\nSET nom = N'Bouillotte'\nWHERE nom IS NULL;", non: "C'est le nom qu'on lui a donné ici, et il l'aime bien. Mais ce n'est pas celui qu'il a perdu." }
      ],
      indices: [
        "On change une ligne : <code>UPDATE … SET … WHERE …</code>",
        "Le nom vient d'une requête, entre parenthèses.",
        "Quelle ligne ? Celle dont le nom est absent."
      ],
      reussite: "Λύχνος, numéro 1. Sous la table, la vieille mécanique se réveille, et cherche la ligne sans nom, pour lui jeter une fièvre. Elle ne la trouve pas. Il n'y a plus personne sans nom, ici."
    }
  ],
  fin: "Dehors, il n'y a plus de neige : soixante-cinq mille éternuements l'ont soufflée jusqu'à la mer. De l'herbe, à perte de vue. Bouillotte grelotte, ravi, sous onze couvertures. La Doyenne tire une chaise. Elle y prend goût. « Alors ? Comment ça va ? » Il réfléchit. Et il commence par le début.",
  acquis: "Tu sais parler à SQL Server, du premier <code>TOP</code> au dernier déclencheur. Et tu sais où tombe la fièvre.",
  suite: "La réponse a duré trois jours. Margotin a vendu sa première bûche. Et la plaque ? ON NE DEMANDE RIEN ? « Ça voulait dire que c'était gratuit », a dit Lychnos."
};
