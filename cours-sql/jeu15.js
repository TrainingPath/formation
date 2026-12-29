/* Leçon 15 — « Le Registre », épisode 15 : des règles qui protègent les liens entre les tables.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "Les chaînes qui chantent",
  decor: "tour",
  avant: "La Main grise est la sœur d'Isaure, effacée par erreur il y a vingt ans. Cette nuit, la dernière, les phalènes vont attaquer la table des mages.",
  debut: "La dernière nuit. Au centre de la grande salle, la table des mages : sept noms, sept lueurs. Les dragons ont pris place en cercle. « Si elles arrachent un seul nom, dit Anselme, son dragon tombe dans l'oubli avec lui. » Fulgence retrousse ses manches, des éclairs plein les doigts. « Alors, enchaînons-les. Solidement. »",
  but: "Attache chaque mage à son dragon, pour que rien ne puisse les séparer.",
  base: `
    PRAGMA foreign_keys = ON;
    CREATE TABLE MAGE (idMage INT PRIMARY KEY, nom VARCHAR(40) NOT NULL);
    INSERT INTO MAGE VALUES (1, 'Isaure'), (2, 'Fulgence'), (3, 'Eudoxie'), (4, 'Anselme'), (5, 'Philomène'), (6, 'Barnabé'), (7, 'Sidoine');
    CREATE TABLE DRAGON (idDragon INT PRIMARY KEY, nom VARCHAR(40) NOT NULL);
    INSERT INTO DRAGON VALUES (11, 'Vieux-Givre'), (12, 'Brumaille'), (13, 'Cendrelune'), (14, 'Dorégueule'), (15, 'Brise-Lame'), (17, 'Embrun'), (18, 'Épine');`,
  etapes: [
    {
      type: "toucher",
      recit: "Trois rouleaux de chaîne attendent sur l'établi. Elles ont l'air pareilles. « Pas du tout, dit la forgeronne. Tout dépend de ce qui arrive le jour où l'on tire sur le mage. »",
      demande: "Touche la règle qui <strong>interdit</strong> d'arracher un mage tant qu'un dragon lui est attaché.",
      code: true,
      choix: [
        { t: "ON DELETE CASCADE", non: "Avec celle-là, la chute d'un mage entraîne tous ses dragons : tout est supprimé en chaîne. Une avalanche." },
        { t: "ON DELETE SET NULL", non: "Le mage part quand même, et le dragon reste avec une case vide au bout du fil. C'est le rêve des phalènes." },
        { t: "ON DELETE RESTRICT", oui: true }
      ],
      preuve: {
        lang: "sql",
        dans: ["CREATE TABLE GARDE (idDragon INT, idMage INT, FOREIGN KEY (idMage) REFERENCES MAGE(idMage) @);", "INSERT INTO GARDE VALUES (13, 1);"],
        ensuite: { titre: "", ordres: [{ nom: "", t: "DELETE FROM MAGE WHERE idMage = 1;" }] },
        voir: "SELECT m.nom, g.idDragon FROM GARDE g JOIN MAGE m ON g.idMage = m.idMage;",
        attendu: { colonnes: ["nom", "idDragon"], lignes: [["Isaure", 13]] }
      },
      indices: [
        "Les trois règles répondent à la même question : que faire quand on supprime une ligne dont d'autres dépendent ?",
        "Une cascade, ça tombe. Une case <code>NULL</code>, c'est vide. Il reste une règle.",
        "Son nom ressemble au mot « restreindre »."
      ],
      reussite: "La forgeronne tire de toutes ses forces. La chaîne chante, une note claire, et ne bouge pas d'un maillon.",
      trouve: "<code>ON DELETE RESTRICT</code> refuse de supprimer une ligne dont d'autres dépendent."
    },
    {
      type: "requete",
      recit: "Première chaîne : l'essai. Anselme y accrochera Isaure, volontaire, un peu pâle. Puis quelques phalènes prisonnières seront lâchées dessus. « Pour voir », dit la forgeronne.",
      demande: "Fabrique <code>CHAINE</code> : <code>idChaine</code>, clé primaire ; <code>idMage</code>, obligatoire, clé étrangère vers <code>MAGE</code>, avec la règle de ton carnet.",
      tables: "MAGE (idMage, nom)",
      solution: "CREATE TABLE CHAINE (\n  idChaine INT PRIMARY KEY,\n  idMage INT NOT NULL,\n  FOREIGN KEY (idMage) REFERENCES MAGE(idMage)\n    ON DELETE RESTRICT\n);",
      ensuite: {
        titre: "L'essai",
        ordres: [
          { nom: "Anselme accroche la chaîne 1 à Isaure", t: "INSERT INTO CHAINE (idChaine, idMage) VALUES (1, 1);" },
          { nom: "une chaîne vers le mage 12, qui n'existe pas", t: "INSERT INTO CHAINE (idChaine, idMage) VALUES (2, 12);" },
          { nom: "une chaîne sans personne au bout", t: "INSERT INTO CHAINE (idChaine) VALUES (3);" },
          { nom: "les phalènes arrachent Isaure", t: "DELETE FROM MAGE WHERE idMage = 1;" }
        ]
      },
      voir: "SELECT c.idChaine, c.idMage, m.nom FROM CHAINE c LEFT JOIN MAGE m ON m.idMage = c.idMage;",
      attendu: { colonnes: ["idChaine", "idMage", "nom"], lignes: [[1, 1, "Isaure"]] },
      faux: [
        { t: "CREATE TABLE CHAINE (idChaine INT PRIMARY KEY, idMage INT NOT NULL);", non: "Regarde l'essai : Isaure a été arrachée, et une chaîne pend dans le vide. Rien ne relie vraiment les deux tables." },
        { t: "CREATE TABLE CHAINE (idChaine INT PRIMARY KEY, idMage INT NOT NULL, FOREIGN KEY (idMage) REFERENCES MAGE(idMage) ON DELETE CASCADE);", non: "Isaure a été arrachée, et sa chaîne avec elle. Tout est tombé d'un coup : ce n'est pas la règle de ton carnet." },
        { t: "CREATE TABLE CHAINE (idChaine INT PRIMARY KEY, idMage INT, FOREIGN KEY (idMage) REFERENCES MAGE(idMage) ON DELETE RESTRICT);", non: "Regarde l'essai : une chaîne sans personne au bout s'est glissée dans la table. <code>idMage</code> doit être obligatoire." }
      ],
      indices: [
        "Deux colonnes d'abord. La clé étrangère s'écrit après elles, sur sa propre ligne.",
        "Une clé étrangère dit : cette colonne-ci pointe vers cette table-là, et cette colonne-là.",
        "<code>FOREIGN KEY (…) REFERENCES …(…)</code>, puis la règle de ton carnet."
      ],
      reussite: "Refusé, refusé, refusé. Une phalène s'accroche, tire, bat des ailes comme une folle, et lâche prise. Isaure touche son nom du bout des doigts. Toujours là.",
      trouve: "Une clé étrangère refuse tout ce qui pointerait dans le vide."
    },
    {
      type: "requete",
      recit: "Dorégueule boude : il veut être attaché à Fulgence, et aussi à Philomène, à cause des biscuits. Et Fulgence veut bien d'un deuxième dragon. Permis ! Mais jamais deux fois le même couple.",
      demande: "Fabrique <code>LIEN</code> : <code>idMage</code>, <code>idDragon</code>, et <code>eclat</code>, toujours plus grand que 0. La clé primaire est le couple (idMage, idDragon).",
      solution: "CREATE TABLE LIEN (\n  idMage INT,\n  idDragon INT,\n  eclat INT CHECK (eclat > 0),\n  PRIMARY KEY (idMage, idDragon)\n);",
      ensuite: {
        titre: "L'essai",
        ordres: [
          { nom: "Fulgence (2) et Dorégueule (14)", t: "INSERT INTO LIEN VALUES (2, 14, 80);" },
          { nom: "Philomène (5) et Dorégueule (14)", t: "INSERT INTO LIEN VALUES (5, 14, 60);" },
          { nom: "Fulgence (2) et Embrun (17)", t: "INSERT INTO LIEN VALUES (2, 17, 50);" },
          { nom: "encore Fulgence (2) et Dorégueule (14)", t: "INSERT INTO LIEN VALUES (2, 14, 90);" },
          { nom: "un lien éteint, d'éclat 0", t: "INSERT INTO LIEN VALUES (7, 18, 0);" }
        ]
      },
      voir: "SELECT idMage, idDragon, eclat FROM LIEN;",
      attendu: { colonnes: ["idMage", "idDragon", "eclat"], lignes: [[2, 14, 80], [5, 14, 60], [2, 17, 50]] },
      faux: [
        { t: "CREATE TABLE LIEN (idMage INT PRIMARY KEY, idDragon INT, eclat INT CHECK (eclat > 0));", non: "Fulgence n'a plus droit qu'à un seul dragon, et il le prend très mal. C'est le <strong>couple</strong> qui doit être unique, pas le mage." },
        { t: "CREATE TABLE LIEN (idMage INT, idDragon INT PRIMARY KEY, eclat INT CHECK (eclat > 0));", non: "Dorégueule n'a plus droit à Philomène, ni aux biscuits. C'est le <strong>couple</strong> qui doit être unique, pas le dragon." },
        { t: "CREATE TABLE LIEN (idMage INT PRIMARY KEY, idDragon INT PRIMARY KEY, eclat INT CHECK (eclat > 0));" },
        { t: "CREATE TABLE LIEN (idMage INT, idDragon INT, eclat INT CHECK (eclat > 0));", non: "Regarde l'essai : le même couple est là deux fois. Il manque la clé primaire." },
        { t: "CREATE TABLE LIEN (idMage INT, idDragon INT, eclat INT, PRIMARY KEY (idMage, idDragon));", non: "Regarde l'essai : un lien éteint est passé. Il manque la règle sur l'éclat." }
      ],
      indices: [
        "Quand la clé porte sur deux colonnes, elle ne s'écrit pas à côté d'une colonne, mais après toutes.",
        "Entre ses parenthèses, il y a les deux colonnes, séparées par une virgule.",
        "La règle de l'éclat suit son type : <code>CHECK</code>, puis la condition entre parenthèses."
      ],
      reussite: "Trois liens s'allument, dorés. Dorégueule ronronne entre Fulgence et Philomène, la gueule pleine de miettes.",
      trouve: "Une clé primaire peut être un couple : elle s'écrit après les colonnes."
    },
    {
      type: "requete",
      recit: "Un choc fait trembler les vitres. Puis un autre. Elles sont là. « Maintenant, la vraie ! » crie la forgeronne. Un serment entre un mage et un dragon, qui tienne des deux côtés.",
      demande: "Fabrique <code>SERMENT</code> : <code>idMage</code> et <code>idDragon</code>, clés étrangères vers <code>MAGE</code> et <code>DRAGON</code>. Leur couple est la clé primaire.",
      tables: "MAGE (idMage, nom), DRAGON (idDragon, nom)",
      solution: "CREATE TABLE SERMENT (\n  idMage INT,\n  idDragon INT,\n  PRIMARY KEY (idMage, idDragon),\n  FOREIGN KEY (idMage) REFERENCES MAGE(idMage),\n  FOREIGN KEY (idDragon) REFERENCES DRAGON(idDragon)\n);",
      ensuite: {
        titre: "L'assaut des phalènes",
        ordres: [
          { nom: "Isaure et Cendrelune prêtent serment", t: "INSERT INTO SERMENT (idMage, idDragon) VALUES (1, 13);" },
          { nom: "Fulgence et Dorégueule prêtent serment", t: "INSERT INTO SERMENT (idMage, idDragon) VALUES (2, 14);" },
          { nom: "le même serment, une deuxième fois", t: "INSERT INTO SERMENT (idMage, idDragon) VALUES (2, 14);" },
          { nom: "un dragon fantôme, le 99", t: "INSERT INTO SERMENT (idMage, idDragon) VALUES (3, 99);" },
          { nom: "un mage fantôme, le 12", t: "INSERT INTO SERMENT (idMage, idDragon) VALUES (12, 17);" },
          { nom: "elles arrachent Isaure", t: "DELETE FROM MAGE WHERE idMage = 1;" },
          { nom: "elles arrachent Dorégueule", t: "DELETE FROM DRAGON WHERE idDragon = 14;" }
        ]
      },
      voir: "SELECT m.nom AS mage, d.nom AS dragon FROM SERMENT s LEFT JOIN MAGE m ON m.idMage = s.idMage LEFT JOIN DRAGON d ON d.idDragon = s.idDragon;",
      attendu: { colonnes: ["mage", "dragon"], lignes: [["Isaure", "Cendrelune"], ["Fulgence", "Dorégueule"]] },
      faux: [
        { t: "CREATE TABLE SERMENT (idMage INT, idDragon INT, PRIMARY KEY (idMage, idDragon), FOREIGN KEY (idMage) REFERENCES MAGE(idMage));", non: "Regarde l'assaut : un dragon fantôme a prêté serment, et Dorégueule a été emporté. Il manque le lien vers <code>DRAGON</code>." },
        { t: "CREATE TABLE SERMENT (idMage INT, idDragon INT, PRIMARY KEY (idMage, idDragon), FOREIGN KEY (idDragon) REFERENCES DRAGON(idDragon));", non: "Regarde l'assaut : un mage fantôme a prêté serment, et Isaure a été emportée. Il manque le lien vers <code>MAGE</code>." },
        { t: "CREATE TABLE SERMENT (idMage INT, idDragon INT, FOREIGN KEY (idMage) REFERENCES MAGE(idMage), FOREIGN KEY (idDragon) REFERENCES DRAGON(idDragon));", non: "Tout tient, sauf un détail : le même serment est là deux fois. Il manque la clé primaire." },
        { t: "CREATE TABLE SERMENT (idMage INT, idDragon INT, PRIMARY KEY (idMage, idDragon));", non: "Regarde l'assaut : des fantômes sont entrés, et des noms ont été arrachés. Aucune des deux colonnes n'est reliée à sa table." }
      ],
      indices: [
        "Deux colonnes, puis trois lignes de règles : la clé du couple, et un lien par table.",
        "Chaque clé étrangère a son propre <code>FOREIGN KEY … REFERENCES …</code>.",
        "Une virgule après chaque ligne, sauf la dernière avant la parenthèse qui ferme."
      ],
      reussite: "Elles s'abattent par vagues. À chaque choc, les chaînes chantent, toutes ensemble, de plus en plus fort. Et pas une ne cède."
    }
  ],
  fin: "Fulgence éclate de rire, les cheveux dressés sur la tête. Sept noms brillent, chacun tenu par son dragon. Mais toi, tu regardes la grande sœur. Elle est debout au milieu d'eux, et aucune chaîne ne la touche. On n'attache pas quelqu'un qui n'est pas dans la table.",
  acquis: "Tu sais relier des tables avec des règles que personne ne peut contourner.",
  suite: "Il lui faut sa place, la huitième. Mais cette table, Isaure l'a refaite pour sept, une nuit, à la hâte. Et sept noms y dorment, enchaînés à leurs dragons : impossible de la détruire pour en fabriquer une autre. Il faudra la changer pendant qu'ils dorment. Sans un bruit."
};
