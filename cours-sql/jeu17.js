/* Leçon 17 — « Le Registre », épisode 17 : donner un nom à une requête, et la relire toujours à jour.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "La fenêtre qui ne ment pas",
  decor: "ciel",
  avant: "La table des mages a une place libre pour la grande sœur d'Isaure. Il ne manque que son nom. Mais les phalènes attaquent la tour de tous les côtés à la fois.",
  debut: "Fulgence pousse une trappe, tout en haut de la tour. « Mon observatoire. » Au milieu de la pièce, un cadre de fenêtre, sans vitre, sans mur, planté devant le vide. « Elle montre tout ce qu'on lui demande. Mais il faut bien demander. » En bas, des cris, des cloches, et ce bruit d'ailes, partout.",
  but: "Ouvre une fenêtre sur la bataille, et devine ce que cherchent les phalènes.",
  base: `
    CREATE TABLE SALLE (idSalle INT PRIMARY KEY, nom TEXT, etage INT);
    INSERT INTO SALLE VALUES (1, 'Cuisines', 1), (2, 'Serres', 5), (3, 'Nids', 3), (4, 'Serments', 8), (5, 'Archives', 0);
    CREATE TABLE ATTAQUE (idAttaque INT PRIMARY KEY, idSalle INT, phalenes INT);
    INSERT INTO ATTAQUE VALUES (1, 2, 300), (2, 1, 40), (3, 3, 120), (4, 4, 20);`,
  etapes: [
    {
      type: "requete",
      recit: "Eudoxie arrive, hors d'haleine. « Les serres ! Non, les nids ! Non… » Le temps de compter, tout a déjà changé. Il lui faut une fenêtre qui recompte toute seule, chaque fois qu'on la regarde.",
      demande: "Crée la vue <code>ALERTE</code> : le nom de chaque salle attaquée par plus de 100 phalènes, puis leur nombre.",
      tables: "SALLE (idSalle, nom, etage), ATTAQUE (idAttaque, idSalle, phalenes)",
      solution: "CREATE VIEW ALERTE AS\nSELECT s.nom, a.phalenes FROM ATTAQUE a\nJOIN SALLE s ON a.idSalle = s.idSalle\nWHERE a.phalenes > 100;",
      ensuite: {
        titre: "Dix minutes plus tard",
        ordres: [
          { nom: "les serres sont sauvées", t: "UPDATE ATTAQUE SET phalenes = 0 WHERE idSalle = 2;" },
          { nom: "500 phalènes fondent sur les archives", t: "INSERT INTO ATTAQUE VALUES (5, 5, 500);" }
        ]
      },
      voir: "SELECT * FROM ALERTE;",
      attendu: { colonnes: ["nom", "phalenes"], lignes: [["Nids", 120], ["Archives", 500]] },
      faux: [
        { t: "CREATE TABLE ALERTE AS SELECT s.nom, a.phalenes FROM ATTAQUE a JOIN SALLE s ON a.idSalle = s.idSalle WHERE a.phalenes > 100;", non: "Ta table est une photo. Dix minutes après, elle montre encore les serres, déjà sauvées, et rate les archives. Une vue, elle, regarde à chaque fois." },
        { t: "CREATE VIEW ALERTE AS SELECT s.nom, a.phalenes FROM ATTAQUE a JOIN SALLE s ON a.idSalle = s.idSalle;", non: "Toutes les attaques y sont, même les minuscules. Eudoxie ne sait plus où regarder : garde celles de plus de 100." },
        { t: "CREATE VIEW ALERTE AS SELECT a.idSalle, a.phalenes FROM ATTAQUE a WHERE a.phalenes > 100;", non: "« Salle 5 ? C'est laquelle, la 5 ? » hurle Eudoxie. Elle a besoin du nom de la salle, pas de son numéro." },
        { t: "SELECT s.nom, a.phalenes FROM ATTAQUE a JOIN SALLE s ON a.idSalle = s.idSalle WHERE a.phalenes > 100;" }
      ],
      indices: [
        "Écris d'abord la requête, comme d'habitude : deux tables à relier, une condition.",
        "Pour lui donner un nom, on met deux mots devant, puis ce nom, puis <code>AS</code>.",
        "<code>CREATE VIEW ALERTE AS</code>, et ta requête juste après."
      ],
      reussite: "La vitre se forme d'un coup. Dix minutes plus tard, sans que personne n'y touche, les serres s'effacent de la fenêtre, et les archives apparaissent. Eudoxie l'embrasse. La fenêtre.",
      trouve: "Une vue est une requête qui porte un nom : elle montre toujours ce qui est vrai maintenant."
    },
    {
      type: "requete",
      recit: "Dorégueule piaffe sur le toit, les narines fumantes. « Où ça chauffe le plus ? » Inutile de réécrire la jointure. Tu as une fenêtre, maintenant, et elle s'interroge comme une table.",
      demande: "Interroge <code>ALERTE</code> : affiche la salle la plus attaquée, avec son nombre de phalènes.",
      tables: "ALERTE (nom, phalenes)",
      base: `UPDATE ATTAQUE SET phalenes = 0 WHERE idSalle = 2; INSERT INTO ATTAQUE VALUES (5, 5, 500);
        CREATE VIEW ALERTE AS SELECT s.nom, a.phalenes FROM ATTAQUE a JOIN SALLE s ON a.idSalle = s.idSalle WHERE a.phalenes > 100;`,
      solution: "SELECT * FROM ALERTE\nORDER BY phalenes DESC\nLIMIT 1;",
      attendu: { colonnes: ["nom", "phalenes"], lignes: [["Archives", 500]] },
      faux: [
        { t: "SELECT * FROM ALERTE ORDER BY phalenes LIMIT 1;", non: "La moins attaquée des deux. Dorégueule y va, bâille, et revient vexé." },
        { t: "SELECT MAX(phalenes) FROM ALERTE;" },
        { t: "SELECT nom FROM ALERTE ORDER BY phalenes DESC LIMIT 1;" }
      ],
      indices: [
        "Une vue se place après <code>FROM</code>, exactement comme une table.",
        "Range la fenêtre, de la salle la plus attaquée à la moins attaquée, puis ne garde que le haut.",
        "<code>ORDER BY … DESC</code>, puis <code>LIMIT</code>."
      ],
      reussite: "« Les archives ? grogne Dorégueule. Il n'y a rien à manger, aux archives. » Il plonge quand même. Une minute plus tard, un rugissement, et une odeur de papier roussi.",
      trouve: "La salle la plus attaquée : les archives."
    },
    {
      type: "requete",
      recit: "Le coquillage grésille. « Ici les dragons. Il nous faut les gardes de chaque salle, et les mots de passe. Vite. » La voix est un peu trop douce. Un peu trop blanche.",
      demande: "Crée la vue <code>RONDE</code> : la salle et le garde de chaque poste, mais <strong>jamais</strong> le mot de passe.",
      tables: "POSTE (idPoste, salle, garde, mot)",
      base: `CREATE TABLE POSTE (idPoste INT PRIMARY KEY, salle TEXT, garde TEXT, mot TEXT);
        INSERT INTO POSTE VALUES (1, 'Cuisines', 'Philomène', 'bouillon'), (2, 'Serres', 'Sidoine', 'chlorophylle'), (3, 'Archives', 'Anselme', 'poussière');`,
      solution: "CREATE VIEW RONDE AS\nSELECT salle, garde FROM POSTE;",
      voir: "SELECT * FROM RONDE;",
      attendu: { colonnes: ["salle", "garde"], lignes: [["Cuisines", "Philomène"], ["Serres", "Sidoine"], ["Archives", "Anselme"]] },
      faux: [
        { t: "CREATE VIEW RONDE AS SELECT * FROM POSTE;", non: "Tout y est, même les mots de passe ! Au fond du coquillage, quelque chose se met à rire. Choisis tes colonnes." },
        { t: "CREATE VIEW RONDE AS SELECT salle, mot FROM POSTE;", non: "C'est le mot de passe que tu montres, et le garde que tu caches ! C'est l'inverse." },
        { t: "CREATE VIEW RONDE SELECT salle, garde FROM POSTE;" }
      ],
      indices: [
        "Une fenêtre ne montre que les colonnes que sa requête a choisies.",
        "Même début que pour <code>ALERTE</code>, avec un autre nom.",
        "Après <code>AS</code>, un simple <code>SELECT</code> de deux colonnes."
      ],
      reussite: "La voix hésite, grésille, puis se défait en un long froissement d'ailes. Ce n'étaient pas les dragons. Elles parlent, maintenant. Et elles ont failli avoir tous les mots de passe de la tour.",
      trouve: "Les phalènes savent imiter une voix. Elles préparent quelque chose."
    },
    {
      type: "requete",
      recit: "« Elles ne frappent plus au hasard, dit Eudoxie. Vague après vague, je sens qu'elles glissent quelque part. Montre-moi la nuit entière, salle par salle. » Fulgence retient son souffle, ce qui est rare.",
      demande: "Crée la vue <code>BILAN</code> : le nom de chaque salle et le total de ses phalènes, seulement quand ce total dépasse 500.",
      tables: "SALLE (idSalle, nom, etage), VAGUE (idVague, idSalle, phalenes)",
      base: `CREATE TABLE VAGUE (idVague INT PRIMARY KEY, idSalle INT, phalenes INT);
        INSERT INTO VAGUE VALUES (1, 2, 300), (2, 3, 120), (3, 5, 100), (4, 1, 40), (5, 5, 250), (6, 3, 80), (7, 5, 400), (8, 2, 90);`,
      solution: "CREATE VIEW BILAN AS\nSELECT s.nom, SUM(v.phalenes) FROM VAGUE v\nJOIN SALLE s ON v.idSalle = s.idSalle\nGROUP BY s.nom\nHAVING SUM(v.phalenes) > 500;",
      ensuite: { titre: "À trois heures du matin", ordres: [{ nom: "une vague de 900 phalènes sur les archives", t: "INSERT INTO VAGUE VALUES (9, 5, 900);" }] },
      voir: "SELECT * FROM BILAN;",
      attendu: { colonnes: ["nom", "SUM(v.phalenes)"], lignes: [["Archives", 1650]] },
      faux: [
        { t: "CREATE VIEW BILAN AS SELECT s.nom, SUM(v.phalenes) FROM VAGUE v JOIN SALLE s ON v.idSalle = s.idSalle GROUP BY s.nom;", non: "Toutes les salles y sont. Eudoxie veut seulement celles dont le total dépasse 500." },
        { t: "CREATE VIEW BILAN AS SELECT s.nom, SUM(v.phalenes) FROM VAGUE v JOIN SALLE s ON v.idSalle = s.idSalle WHERE v.phalenes > 500 GROUP BY s.nom;", non: "Tu as filtré les vagues une par une, avant d'additionner. C'est le total de la salle qui doit dépasser 500." },
        { t: "CREATE TABLE BILAN AS SELECT s.nom, SUM(v.phalenes) FROM VAGUE v JOIN SALLE s ON v.idSalle = s.idSalle GROUP BY s.nom HAVING SUM(v.phalenes) > 500;", non: "Encore une photo ! La vague de trois heures n'y est pas. Il faut une vue." }
      ],
      indices: [
        "Écris d'abord la requête : relier, faire un tas par salle, additionner, filtrer les totaux.",
        "Un total se filtre avec <code>HAVING</code>, pas avec <code>WHERE</code>.",
        "Quand elle est prête, mets <code>CREATE VIEW BILAN AS</code> devant."
      ],
      reussite: "Une seule ligne : les archives. Toutes les vagues de la nuit descendent vers le même endroit, tout au fond de la tour. « Mais il n'y a rien, là-bas, dit Fulgence. Que du vieux papier. »"
    }
  ],
  fin: "Anselme devient gris. « Il y a la première page, dit-il. Celle où chacun a écrit son nom de sa main, le jour de son arrivée. Personne ne l'a ouverte depuis vingt ans. » La grande sœur s'agrippe au cadre. Son nom est là-bas. Son vrai nom. Et les phalènes le savent.",
  acquis: "Tu sais créer une vue, l'interroger, et ne montrer que ce que tu veux bien montrer.",
  suite: "« Quelle page ? » cries-tu déjà dans l'escalier. Anselme rit, du rire de quelqu'un qui va pleurer. « Cinq mille pages, et rangées par personne. Pour la trouver, il faudrait les lire toutes, l'une après l'autre. » Vous avez jusqu'à l'aube. Elles aussi."
};
