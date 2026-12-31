/* Leçon 8 — « Personne au numéro 47 », épisode 8 : COUNT(*) et COUNT(colonne), SUM, AVG et ROUND, COUNT(DISTINCT), GROUP_CONCAT.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Une tasse sans personne",
  decor: "veilleuse-bar",
  moteur: "mysql",
  avant: "Vesprée, la dragonne qui tire le train, a acheté un billet il y a vingt et une nuits, pour un voyageur sans nom. Il est valable jusqu'à l'aube. Agrafe a pâli en le voyant. Oncle Praline a écrasé un caramel.",
  base: "CREATE TABLE TASSE (idTasse INT PRIMARY KEY, qui VARCHAR(40), sucres INT NOT NULL, wagon INT NOT NULL, lettre CHAR(1) NOT NULL);\nINSERT INTO TASSE VALUES (1, 'Oncle Praline', 9, 3, 'A'), (2, 'Hector Sourdine', 2, 2, 'U'), (3, 'Zéphirine', 1, 5, 'F'), (4, 'Docteur Ouate', 0, 5, 'O'), (5, 'Mademoiselle Virgule', 2, 1, 'U'), (6, 'Capitaine Ficelle', 3, 5, 'R'), (7, 'Madame Tiède', 0, 5, 'G'), (8, NULL, 0, 6, 'O'), (9, 'Tison', 2, 3, 'N');",
  debut: "Une heure et demie. « Il y a un moyen très simple de savoir combien on est, dit Flâne : c'est de compter les tasses. » Elle a servi du thé dans tout le train, sur son dernier plateau, et noté chaque tasse, comme elle note tout. Sans rien vérifier, comme toujours.",
  but: "Fais parler les tasses.",
  etapes: [
    {
      type: "requete",
      recit: "Le plateau revient, tout tintant. À côté de chaque tasse, un nom. Enfin, presque. « Il y en a peut-être une où j'ai oublié », dit Flâne en regardant ses ongles.",
      demande: "En une seule ligne : combien de tasses en tout, puis combien ont un nom dans <code>qui</code> ?",
      tables: "TASSE (idTasse, qui, sucres, wagon, lettre)",
      solution: "SELECT COUNT(*) AS tasses, COUNT(qui) AS noms FROM TASSE;",
      faux: [
        { t: "SELECT COUNT(*) AS tasses, COUNT(*) AS noms FROM TASSE;", non: "L'étoile compte toutes les lignes, même sans nom. Pour ne compter que les cases remplies, nomme la colonne." },
        { t: "SELECT COUNT(qui) AS tasses, COUNT(qui) AS noms FROM TASSE;", non: "Une tasse sans nom reste une tasse. La première colonne doit compter les lignes." },
        { t: "SELECT COUNT (*) AS tasses, COUNT (qui) AS noms FROM TASSE;", non: "Pas d'espace entre le nom de la fonction et sa parenthèse : MySQL y tient." }
      ],
      indices: [
        "La même fonction, deux fois.",
        "Avec une étoile, elle compte les lignes.",
        "Avec le nom d'une colonne, elle saute les cases vides."
      ],
      reussite: "Neuf tasses, huit noms. Tison compte aussi, sur ses griffes, et trouve treize. Quelqu'un a donc bu un thé sans dire son nom. Ou bien on lui en a porté un.",
      trouve: "<code>COUNT(*)</code> compte les lignes ; <code>COUNT(colonne)</code> saute les <code>NULL</code>."
    },
    {
      type: "requete",
      recit: "« Et mon sucre ? » dit soudain Flâne. Le sucrier est vide. Tout le monde regarde Tison. « Pourquoi moi ? » dit Tison, la bouche pleine.",
      demande: "Donne le total des <code>sucres</code>, puis leur moyenne par tasse, arrondie à un chiffre après la virgule.",
      tables: "TASSE (idTasse, qui, sucres, wagon, lettre)",
      solution: "SELECT SUM(sucres) AS total, ROUND(AVG(sucres), 1) AS moyenne FROM TASSE;",
      faux: [
        { t: "SELECT SUM(sucres) AS total, AVG(sucres) AS moyenne FROM TASSE;", non: "2.1111 sucres : personne ne coupe un sucre en dix mille. Arrondis." },
        { t: "SELECT COUNT(sucres) AS total, ROUND(AVG(sucres), 1) AS moyenne FROM TASSE;", non: "Neuf, ce sont les tasses. On veut additionner ce qu'il y a dedans." },
        { t: "SELECT SUM(sucres) AS total, ROUND(AVG(sucres)) AS moyenne FROM TASSE;", non: "Deux, tout rond : il manque un chiffre après la virgule. Dis combien tu en gardes." }
      ],
      indices: [
        "Additionner, puis faire la moyenne : deux fonctions différentes.",
        "L'arrondi se met autour de la moyenne.",
        "Il prend deux choses : le nombre, et combien de chiffres on garde."
      ],
      reussite: "Dix-neuf sucres, dont neuf pour une seule tasse. « Je suis démasqué », dit Oncle Praline, qui vient de rentrer, tout sourire. Tison respire. Il repose le sucrier.",
      trouve: "<code>SUM</code> additionne, <code>AVG</code> fait la moyenne, <code>ROUND(x, 1)</code> arrondit."
    },
    {
      type: "toucher", code: true,
      recit: "Une tasse sans nom, mais elle est bien allée quelque part. Tout à l'heure, en allumant les lampes, tu avais trouvé quatre wagons occupés : le 1, le 2, le 3 et le 5.",
      demande: "Dans combien de wagons différents a-t-on porté du thé ?",
      montre: ["SELECT @ AS wagons", "FROM TASSE;"],
      choix: [
        { t: "COUNT(wagon)", non: "Neuf : le wagon 5 est compté quatre fois." },
        { t: "COUNT(DISTINCT wagon)", oui: true },
        { t: "SUM(wagon)", non: "Tu additionnes des numéros de wagon. Cela donne un très beau nombre, et rien d'autre." },
        { t: "MAX(wagon)", non: "C'est le plus grand numéro. Rien ne dit qu'on est passé par tous les autres." }
      ],
      preuve: { lang: "mysql" },
      indices: [
        "On compte des valeurs, pas des lignes.",
        "Chacune une seule fois.",
        "Le mot des lampes peut se glisser dans la parenthèse."
      ],
      reussite: "Cinq. Un de plus que tes lampes. Quelqu'un a porté du thé dans un wagon où il n'y a personne. Le fourgon.",
      trouve: "<code>COUNT(DISTINCT colonne)</code> compte les valeurs différentes."
    },
    {
      type: "requete",
      recit: "Madame Tiède rapporte sa tasse elle-même. Elle la retourne sur la table, lentement, te regarde, et repart. Dessous, on a gratté une lettre. Tu retournes les autres. Il y en a une sous chacune.",
      demande: "Colle toutes les <code>lettre</code> en un seul texte.",
      tables: "TASSE (idTasse, qui, sucres, wagon, lettre)",
      solution: "SELECT GROUP_CONCAT(lettre) FROM TASSE;",
      faux: [
        { t: "SELECT CONCAT(lettre) FROM TASSE;", non: "Neuf lignes d'une lettre : le message y est, mais en miettes. <code>CONCAT</code> colle les morceaux d'une même ligne ; il faut coller les lignes entre elles." },
        { t: "SELECT SUM(lettre) FROM TASSE;", non: "Additionner des lettres ? Zéro. On les colle." },
        { t: "SELECT GROUP_CONCAT(DISTINCT lettre) FROM TASSE;", non: "Il manque des lettres : ce mot-là en a qui reviennent. Garde les répétitions." }
      ],
      indices: [
        "Ce n'est pas la fonction qui colle deux colonnes, mais sa grande sœur.",
        "Elle résume toutes les lignes en une seule valeur, comme les autres de cette leçon.",
        "Son nom commence par « groupe »."
      ],
      reussite: "A, U, F, O, U, R, G, O, N. Au fourgon. Tu lèves la tête : Oncle Praline lisait par-dessus ton épaule. « Quelle jolie écriture », dit-il."
    }
  ],
  fin: "Une dame qui ne veut pas te parler devant les autres, et qui t'écrit sous les tasses. Un thé servi à personne, dans un wagon fermé à clé. Tu remets les tasses à l'endroit, une par une. La huitième est encore pleine. Elle est brûlante, et il y a deux heures qu'elle est là.",
  acquis: "Tu sais compter, additionner, faire une moyenne, et coller tout un groupe en un texte.",
  suite: "« Brûlante ? » dit Tison en trempant la langue. « Aïe. Oui. » Dehors, la première neige tombe. Elle tient sur les toits des wagons. Sur cinq d'entre eux, en tout cas."
};
