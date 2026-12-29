/* Leçon 8 — « Le Registre », épisode 8 : compter, additionner, chercher le plus petit, le plus grand, la moyenne.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "La huitième tasse",
  decor: "tour",
  avant: "Des phalènes boivent l'encre du registre. La Main grise, qui a vécu au treizième étage, a protégé Tison. Mais le Conseil des magiciens n'en croit pas un mot.",
  debut: "Sept fauteuils, sept capes, sept paires de sourcils froncés. Fulgence, maître des orages, frappe la table. « Une magicienne que tout le monde aurait oubliée ? Balivernes ! C'est ce dragon qui attire les phalènes. À minuit, on l'enferme dans une boîte de plomb. » Tison devient tout pâle. « Donne-leur des nombres, te souffle Isaure. Ils ne croient que ça. »",
  but: "Prouve au Conseil, par les nombres, qu'il manque quelqu'un.",
  base: `
    CREATE TABLE TASSE (idTasse INT, couleur TEXT, maitre TEXT);
    INSERT INTO TASSE VALUES (1, 'bleue', 'Isaure'), (2, 'dorée', 'Fulgence'), (3, 'verte', 'Eudoxie'), (4, 'brune', 'Anselme'), (5, 'grise', NULL), (6, 'blanche', 'Philomène'), (7, 'noire', 'Barnabé'), (8, 'rose', 'Sidoine');
    CREATE TABLE BOIS (jour INT, mois TEXT, buches INT);
    INSERT INTO BOIS VALUES (3, 'décembre', 60), (11, 'décembre', 70), (24, 'décembre', 90), (30, 'décembre', 30), (2, 'janvier', 45), (8, 'janvier', 60), (15, 'janvier', 35), (21, 'janvier', 50), (29, 'janvier', 50), (4, 'février', 80), (13, 'février', 75), (22, 'février', 75);
    CREATE TABLE SIGNATURE (annee INT, encre TEXT, salle TEXT);
    INSERT INTO SIGNATURE VALUES (1174, 'noire', 'Cartes'), (1181, 'grise', 'Nids'), (1188, 'noire', 'Miroirs'), (1190, 'grise', 'Cartes'), (1197, 'brune', 'Nids'), (1203, 'grise', 'Nids'), (1204, 'noire', 'Braises'), (1211, 'brune', 'Cartes'), (1223, 'noire', 'Nids');
    CREATE TABLE DINER (idDiner INT, annee INT, assiettes INT);
    INSERT INTO DINER VALUES (1, 1188, 8), (2, 1192, 9), (3, 1197, 8), (4, 1200, 10), (5, 1203, 8), (6, 1203, 8), (7, 1205, 7), (8, 1209, 7), (9, 1216, 9), (10, 1223, 7);`,
  etapes: [
    {
      type: "requete",
      recit: "Fulgence ricane. « Une tasse de trop ? Quelqu'un l'aura achetée. » Eudoxie, elle, tend la main vers sa plume. Compte devant eux les tasses du placard, puis celles qui ont un maître.",
      demande: "En une seule ligne, affiche le nombre de tasses sous le titre <code>tasses</code>, puis le nombre de maîtres connus sous le titre <code>maitres</code>.",
      tables: "TASSE (idTasse, couleur, maitre)",
      solution: "SELECT COUNT(*) AS tasses, COUNT(maitre) AS maitres\nFROM TASSE;",
      nomme: true,
      attendu: { colonnes: ["tasses", "maitres"], lignes: [[8, 7]] },
      faux: [
        { t: "SELECT COUNT(*) AS tasses, COUNT(*) AS maitres FROM TASSE;", non: "Huit et huit ? <code>COUNT(*)</code> compte toutes les lignes, même celle dont le maître est vide." },
        { t: "SELECT COUNT(maitre) AS tasses, COUNT(maitre) AS maitres FROM TASSE;", non: "Sept et sept ? Compter une colonne saute les cases vides. Pour les tasses, compte les lignes." },
        { t: "SELECT COUNT(*), COUNT(maitre) FROM TASSE;" },
        { t: "SELECT idTasse, maitre FROM TASSE;" }
      ],
      indices: [
        "Une même fonction sait compter les lignes, ou seulement les cases remplies d'une colonne.",
        "Avec une étoile entre les parenthèses, elle compte tout. Avec une colonne, elle saute les cases vides.",
        "<code>COUNT(…)</code> deux fois, chacun suivi de <code>AS</code> et de son titre."
      ],
      reussite: "Huit tasses, sept maîtres. « Une erreur d'inventaire », dit Fulgence. Mais il a cessé de sourire.",
      trouve: "Huit tasses, mais sept maîtres seulement."
    },
    {
      type: "requete",
      recit: "Eudoxie tient les comptes de la tour, à la bûche près. « Une chambre habitée en brûle trente en janvier. Ni plus, ni moins. » Elle ouvre le livre du bois, celui de cet hiver.",
      demande: "En un seul ordre, calcule le nombre de chambres chauffées en janvier : le total des bûches du mois, divisé par 30.",
      tables: "BOIS (jour, mois, buches)",
      solution: "SELECT SUM(buches) / 30 FROM BOIS\nWHERE mois = 'janvier';",
      attendu: { colonnes: ["SUM(buches) / 30"], lignes: [[8]] },
      faux: [
        { t: "SELECT SUM(buches) FROM BOIS WHERE mois = 'janvier';", non: "Deux cent quarante bûches : c'est le total. Il reste à le diviser par 30, dans le même ordre." },
        { t: "SELECT SUM(buches) / 30 FROM BOIS;", non: "Vingt-quatre chambres ? Tu as additionné tout l'hiver. Ne garde que janvier." },
        { t: "SELECT COUNT(buches) / 30 FROM BOIS WHERE mois = 'janvier';", non: "Zéro : tu as compté les livraisons, pas les bûches. Pour additionner, il y a une autre fonction." },
        { t: "SELECT buches / 30 FROM BOIS WHERE mois = 'janvier';", non: "Tu as divisé chaque livraison, une par une. Il faut d'abord les additionner." }
      ],
      indices: [
        "Trois idées : ne garder que janvier, additionner, puis diviser.",
        "La fonction qui additionne une colonne porte un nom de trois lettres.",
        "Un calcul peut suivre la parenthèse fermée : <code>SUM(…) / …</code>"
      ],
      reussite: "Huit. Huit feux pour sept magiciens, et c'était cet hiver. Eudoxie recompte sur ses doigts, toute blanche. « Quelqu'un nous prend du bois. Quelqu'un est encore là. »",
      trouve: "Cet hiver encore, on a chauffé huit chambres."
    },
    {
      type: "requete",
      recit: "« Et il serait parti quand, votre fantôme ? » gronde Fulgence. Anselme souffle sur le livre des signatures. À certaines lignes, il n'y a pas de nom : juste une tache d'encre grise.",
      demande: "Affiche la première et la dernière année où quelqu'un a signé à l'encre grise.",
      tables: "SIGNATURE (annee, encre, salle)",
      solution: "SELECT MIN(annee), MAX(annee) FROM SIGNATURE\nWHERE encre = 'grise';",
      attendu: { colonnes: ["MIN(annee)", "MAX(annee)"], lignes: [[1181, 1203]] },
      faux: [
        { t: "SELECT MIN(annee), MAX(annee) FROM SIGNATURE;", non: "Ce sont les dates de tout le livre. On ne cherche que l'encre grise." },
        { t: "SELECT MAX(annee), MIN(annee) FROM SIGNATURE WHERE encre = 'grise';" },
        { t: "SELECT annee FROM SIGNATURE WHERE encre = 'grise';" },
        { t: "SELECT MIN(annee) FROM SIGNATURE WHERE encre = 'grise';" }
      ],
      indices: [
        "La première année, c'est la plus petite. La dernière, c'est la plus grande.",
        "Deux fonctions, trois lettres chacune, une pour chaque bout.",
        "<code>MIN(…)</code>, une virgule, <code>MAX(…)</code>, sans oublier la condition sur l'encre."
      ],
      reussite: "La dernière signature a vingt ans. Isaure relève la tête. « L'année où je suis devenue magicienne. » Un silence. Elle n'en dit pas plus.",
      trouve: "L'encre grise signe de 1181 à 1203. Puis plus rien, depuis vingt ans."
    },
    {
      type: "requete",
      recit: "« Assez ! tonne Fulgence. Trois nombres, et je me tais. » Philomène, qui règne sur la cuisine, pose alors son cahier de dîners sur la table. Les vieilles pages sentent encore la soupe.",
      demande: "Pour les dîners de 1203 et d'avant : affiche leur nombre, le plus petit nombre d'assiettes, puis la moyenne des assiettes.",
      tables: "DINER (idDiner, annee, assiettes)",
      solution: "SELECT COUNT(*), MIN(assiettes), AVG(assiettes) FROM DINER\nWHERE annee <= 1203;",
      attendu: { colonnes: ["COUNT(*)", "MIN(assiettes)", "AVG(assiettes)"], lignes: [[6, 8, 8.5]] },
      faux: [
        { t: "SELECT COUNT(*), MIN(assiettes), AVG(assiettes) FROM DINER;", non: "Tu as mélangé avant et après. Garde seulement les dîners jusqu'à 1203, l'année de la dernière tache grise." },
        { t: "SELECT COUNT(*), MIN(assiettes), AVG(assiettes) FROM DINER WHERE annee < 1203;", non: "« De 1203 et d'avant » : l'année 1203 compte aussi." },
        { t: "SELECT COUNT(*), MAX(assiettes), AVG(assiettes) FROM DINER WHERE annee <= 1203;", non: "C'est le plus grand nombre d'assiettes. Fulgence veut le plus petit : combien ils étaient, au moins, chaque soir." },
        { t: "SELECT COUNT(*), MIN(assiettes), SUM(assiettes) FROM DINER WHERE annee <= 1203;", non: "C'est le total des assiettes. Pour la moyenne, il y a une fonction." }
      ],
      indices: [
        "Trois calculs séparés par des virgules, et une seule condition pour les trois.",
        "Combien de lignes, la plus petite valeur, la valeur moyenne : tu connais les trois fonctions.",
        "La moyenne, c'est <code>AVG</code>. Et « 1203 et avant » s'écrit avec <code>&lt;=</code>."
      ],
      reussite: "Six dîners, et jamais moins de huit assiettes. Philomène repose sa louche. « Je me souviens d'un rire, dit-elle. Là, au bout de la table. » Fulgence ôte son chapeau."
    }
  ],
  fin: "Sept mains se lèvent. Tison est libre, et la huitième magicienne a existé : c'est voté. « Alors, on l'a vraiment oubliée », murmure le vieux Barnabé. Personne n'ose regarder la chaise du bout. Une aile blanche frôle la vitre. Puis dix. Puis cent.",
  acquis: "Tu sais compter, additionner, et trouver le plus petit, le plus grand et la moyenne.",
  suite: "À l'aube, Eudoxie pose son crayon : cent cinquante-cinq lignes mangées. Un seul nombre, énorme, et qui n'aide personne. À quel étage frappent-elles ? Et quelle nuit ? Il te faudrait un total pour chacun, pas un seul pour tous."
};
