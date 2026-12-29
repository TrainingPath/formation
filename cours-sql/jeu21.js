/* Leçon 21 — « Le Registre », épisode 21, le dernier : tout le langage, pour rendre un nom.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "Son nom",
  decor: "phalenes",
  decorFin: "aube",
  avant: "Huit dragons ont gardé chacun une lettre du nom effacé. Plus un dragon a passé de nuits auprès d'elle, plus sa lettre vient tôt. Il ne reste que quelques minutes.",
  debut: "La fumée se déchire. Par les trous, elles entrent, silencieuses, innombrables, et la grande salle blanchit comme un champ de neige. Les dragons se serrent autour de la table des mages. Isaure a pris la main de sa sœur. Elle te regarde. « Fais-le, dit-elle. Comme tu sais le faire. Tranquillement. »",
  but: "Retrouve son nom, écris-le dans le registre, et referme-le pour toujours.",
  base: `
    CREATE TABLE MAGE (idMage INT PRIMARY KEY, nom VARCHAR(40) NOT NULL);
    INSERT INTO MAGE VALUES (1, 'Isaure'), (2, 'Fulgence'), (3, 'Eudoxie'), (4, 'Anselme'), (5, 'Philomène'), (6, 'Barnabé'), (7, 'Sidoine');
    CREATE TABLE DRAGON (idDragon INT PRIMARY KEY, nom TEXT, idMage INT, FOREIGN KEY (idMage) REFERENCES MAGE(idMage) ON DELETE RESTRICT);
    INSERT INTO DRAGON VALUES (11, 'Vieux-Givre', 6), (12, 'Brumaille', 4), (13, 'Cendrelune', 1), (14, 'Dorégueule', 2), (15, 'Brise-Lame', 5), (16, 'Tison', 8), (17, 'Embrun', 3), (18, 'Épine', 7);
    CREATE TABLE NUIT (idDragon INT, annee INT, nombre INT);
    INSERT INTO NUIT VALUES (14, 1202, 25), (16, 1200, 300), (13, 1201, 200), (21, 1202, 3), (11, 1200, 165), (17, 1200, 120), (16, 1201, 290), (22, 1201, 4), (18, 1201, 70), (15, 1201, 140), (12, 1200, 40), (23, 1202, 5), (13, 1202, 210), (16, 1202, 310), (11, 1201, 200), (14, 1203, 35), (22, 1202, 3), (15, 1202, 160), (12, 1202, 50), (17, 1202, 100), (18, 1202, 80), (24, 1203, 2);
    CREATE TABLE MEMOIRE (idDragon INT, lettre TEXT);
    INSERT INTO MEMOIRE VALUES (21, 'A'), (15, 'E'), (12, 'N'), (13, 'M'), (22, 'S'), (14, 'E'), (17, 'L'), (16, 'O'), (23, 'R'), (11, 'B'), (18, 'I'), (24, 'U');
    PRAGMA foreign_keys = ON;`,
  etapes: [
    {
      type: "requete",
      recit: "Elles se sont posées sur les souvenirs. À leur place, dans la table, il n'y a pas une tache, pas un signe : du vide. Isaure ne dit rien. Elle te laisse relire ton ordre.",
      demande: "Supprime de <code>MEMOIRE</code> toutes les lignes dont la lettre est vide, et rien d'autre.",
      tables: "MEMOIRE (idDragon, lettre)",
      base: "INSERT INTO MEMOIRE VALUES (90, NULL), (91, NULL), (92, NULL);",
      solution: "DELETE FROM MEMOIRE\nWHERE lettre IS NULL;",
      voir: "SELECT idDragon, lettre FROM MEMOIRE;",
      attendu: { colonnes: ["idDragon", "lettre"], lignes: [[21, "A"], [15, "E"], [12, "N"], [13, "M"], [22, "S"], [14, "E"], [17, "L"], [16, "O"], [23, "R"], [11, "B"], [18, "I"], [24, "U"]] },
      faux: [
        { t: "DELETE FROM MEMOIRE;", non: "Tout a disparu. Les phalènes, et les lettres avec. Le mot oublié, encore lui. Respire, et recommence : ici, c'est permis." },
        { t: "DELETE FROM MEMOIRE WHERE lettre = NULL;", non: "Elles n'ont pas bougé. Une case vide n'est égale à rien : elle se teste autrement, tu le sais depuis le treizième étage." },
        { t: "DELETE FROM MEMOIRE WHERE lettre IS NOT NULL;", non: "Tu as gardé les phalènes, et supprimé les lettres ! La condition désigne ce qu'on efface." }
      ],
      indices: [
        "Supprimer des lignes, et une condition. Surtout, une condition.",
        "« Vide » ne se teste pas avec le signe égal.",
        "<code>DELETE FROM … WHERE … IS NULL</code>"
      ],
      reussite: "Elles s'envolent. Les douze lettres sont toujours là. Isaure ferme les yeux une seconde. « Merci », dit-elle. Et on entend tout ce que ce mot contient.",
      trouve: "Les souvenirs sont propres. Reste à les lire dans le bon ordre."
    },
    {
      type: "requete",
      recit: "Voilà la question que la grande sœur se pose depuis vingt ans. Personne ne parle. Même les ailes semblent attendre. Tison s'est assis sur la page, tout près de ta main.",
      demande: "Pour chaque dragon à plus de 10 nuits, affiche sa lettre et son total de nuits, du plus grand total au plus petit.",
      tables: "MEMOIRE (idDragon, lettre), NUIT (idDragon, annee, nombre)",
      solution: "SELECT m.lettre, SUM(n.nombre) AS total FROM MEMOIRE m\nJOIN NUIT n ON n.idDragon = m.idDragon\nGROUP BY m.idDragon, m.lettre\nHAVING SUM(n.nombre) > 10\nORDER BY total DESC;",
      trie: true,
      attendu: { colonnes: ["lettre", "total"], lignes: [["O", 900], ["M", 410], ["B", 365], ["E", 300], ["L", 220], ["I", 150], ["N", 90], ["E", 60]] },
      faux: [
        { t: "SELECT m.lettre, SUM(n.nombre) AS total FROM MEMOIRE m JOIN NUIT n ON n.idDragon = m.idDragon GROUP BY m.lettre HAVING SUM(n.nombre) > 10 ORDER BY total DESC;", non: "Sept lettres seulement ! Deux dragons ont gardé la même, un E, et tu les as mélangés. Fais un groupe par dragon." },
        { t: "SELECT m.lettre, SUM(n.nombre) AS total FROM MEMOIRE m JOIN NUIT n ON n.idDragon = m.idDragon GROUP BY m.idDragon, m.lettre HAVING SUM(n.nombre) > 10;", non: "Les huit lettres sont là, dans le désordre. C'est l'ordre qui lui manque, depuis vingt ans." },
        { t: "SELECT m.lettre, SUM(n.nombre) AS total FROM MEMOIRE m JOIN NUIT n ON n.idDragon = m.idDragon GROUP BY m.idDragon, m.lettre HAVING SUM(n.nombre) > 10 ORDER BY total;", non: "Tu commences par ceux qui l'ont le moins connue. Son nom est là, mais il se lit à l'envers." },
        { t: "SELECT m.lettre, SUM(n.nombre) AS total FROM MEMOIRE m JOIN NUIT n ON n.idDragon = m.idDragon GROUP BY m.idDragon, m.lettre ORDER BY total DESC;", non: "Quatre lettres de trop, tout en bas : ces dragons-là n'ont dormi là-haut que quelques nuits." }
      ],
      indices: [
        "Relier, grouper, additionner, filtrer les totaux, trier. Dans cet ordre.",
        "Un groupe par dragon : <code>GROUP BY</code> porte sur <code>idDragon</code>, et sur la lettre que tu affiches.",
        "<code>JOIN</code>, <code>GROUP BY</code>, <code>HAVING</code>, puis <code>ORDER BY</code> sur la somme, en descendant."
      ],
      reussite: "Lis. De haut en bas. C'est Tison qui le dit le premier, tout doucement, comme s'il l'avait toujours eu sur la langue. « Ombeline. »",
      trouve: "Elle s'appelle Ombeline."
    },
    {
      type: "requete",
      recit: "Les phalènes l'ont entendu. Elles lâchent les murs, les livres, les lampes, et se jettent toutes ensemble sur la table des mages. La huitième place est là, vide, voilée de fumée. Écris.",
      demande: "Ajoute-la dans <code>MAGE</code>, avec le numéro que porte le fil de Tison.",
      tables: "MAGE (idMage, nom), DRAGON (idDragon, nom, idMage)",
      solution: "INSERT INTO MAGE (idMage, nom)\nVALUES (8, 'Ombeline');",
      ensuite: {
        titre: "Le dernier assaut",
        ordres: [
          { nom: "elles arrachent le numéro 8", t: "DELETE FROM MAGE WHERE idMage = 8;" },
          { nom: "elles effacent toute la table", t: "DELETE FROM MAGE;" }
        ]
      },
      voir: "SELECT d.nom AS dragon, m.nom AS mage FROM DRAGON d LEFT JOIN MAGE m ON m.idMage = d.idMage;",
      attendu: { colonnes: ["dragon", "mage"], lignes: [["Vieux-Givre", "Barnabé"], ["Brumaille", "Anselme"], ["Cendrelune", "Isaure"], ["Dorégueule", "Fulgence"], ["Brise-Lame", "Philomène"], ["Tison", "Ombeline"], ["Embrun", "Eudoxie"], ["Épine", "Sidoine"]] },
      faux: [
        { t: "INSERT INTO MAGE (idMage, nom) VALUES (8, 'ombeline');", non: "Sans majuscule ? C'est son nom. Elle l'a attendu vingt ans." },
        { t: "INSERT INTO MAGE (idMage, nom) VALUES (9, 'Ombeline');", non: "Elle est dans la table, mais Tison ne la trouve pas : son fil mène au numéro 8, et à aucun autre." },
        { t: "UPDATE MAGE SET nom = 'Ombeline';", non: "Sept Ombeline ! Isaure, Fulgence, Barnabé, tous ! Il manquait la condition… et surtout, ce n'est pas modifier qu'il faut, c'est ajouter." }
      ],
      indices: [
        "Elle n'est pas encore dans la table : il faut une nouvelle ligne.",
        "Le numéro de Tison, tu l'as trouvé chez la Fileuse. C'est aussi celui de la tasse.",
        "<code>INSERT INTO</code>, la table, ses deux colonnes, <code>VALUES</code>, le 8, et son nom entre apostrophes."
      ],
      reussite: "Refusé. Refusé ! Le fil de Tison se tend, s'allume, et tient. Au bout, il y a quelqu'un. L'encre brille encore. Il ne reste qu'un geste, le tout dernier.",
      trouve: "Ombeline est dans la table, au numéro 8, et Tison la retient."
    },
    {
      type: "requete",
      recit: "Tout ce que tu as écrit cette nuit tient dans une transaction, encore ouverte. Rien n'est définitif. Il y a vingt ans, un seul mot manquait, et tout a disparu. Cette nuit, un seul mot va tout rendre.",
      demande: "Écris ce mot.",
      tables: "MAGE (idMage, nom)",
      base: "BEGIN; INSERT INTO MAGE (idMage, nom) VALUES (8, 'Ombeline');",
      solution: "COMMIT;",
      ensuite: { titre: "La toute dernière rafale", ordres: [{ nom: "les phalènes défont tout ce qui n'est pas validé", t: "ROLLBACK;" }] },
      voir: "SELECT idMage, nom FROM MAGE;",
      attendu: { colonnes: ["idMage", "nom"], lignes: [[1, "Isaure"], [2, "Fulgence"], [3, "Eudoxie"], [4, "Anselme"], [5, "Philomène"], [6, "Barnabé"], [7, "Sidoine"], [8, "Ombeline"]] },
      faux: [
        { t: "ROLLBACK;", non: "Non ! Le numéro 8 s'efface, son nom avec, et les ailes se referment… C'est l'autre mot. Celui qui valide." },
        { t: "DELETE FROM MAGE WHERE idMage = 8;" }
      ],
      indices: [
        "Une transaction se termine par l'un de deux mots.",
        "Celui-ci n'annule pas : il valide, pour toujours.",
        "Six lettres, et il commence par <code>COM</code>."
      ],
      reussite: "<code>COMMIT</code>. Le registre se referme tout seul, avec un grand soupir de vieux papier. Et le silence, enfin, est un vrai silence."
    }
  ],
  fin: "La couleur lui revient par les doigts. La cape, les cheveux, puis un visage : celui du portrait, avec vingt ans de plus et le même rire. « Isaure », dit-elle. C'est son premier mot. Les phalènes s'arrêtent en plein vol. Il n'y a plus de trou où nicher. Elles tombent, comme une dernière neige.",
  acquis: "Tu connais tout le langage : créer, remplir, interroger, relier, protéger. Et ne jamais oublier <code>WHERE</code>.",
  suite: "Un grondement. Tison grandit. Grandit encore. Le toit s'ouvre comme une fleur, et Brasier déplie ses ailes dans l'aube. « Immense, tonne-t-il. Je vous l'avais dit. » En bas, Isaure pose huit tasses sur la table. Et pour la première fois, elle sait pour qui est la dernière."
};
