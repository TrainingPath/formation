/* Leçon 14 — « Le Registre », épisode 14 : modifier et supprimer des lignes, sans jamais oublier la condition.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "Le mot oublié",
  decor: "phalenes",
  avant: "Il y a vingt ans, Isaure a lancé un ordre trop court, et huit magiciens ont été effacés. Elle en a réécrit sept. La huitième était sa grande sœur.",
  debut: "Elles entrent par toutes les fentes. Des centaines d'ailes blanches, affolées par les lampes. Dans le registre du refuge, des lignes pâlissent, d'autres se couvrent de taches. « Efface les taches ! crie Isaure. Vite ! » Puis elle s'arrête, livide. « Non. Pas vite. Surtout pas vite. »",
  but: "Sauve les dragons endormis, sans refaire l'erreur d'il y a vingt ans.",
  base: `
    CREATE TABLE MAGE (idMage INT, nom TEXT);
    INSERT INTO MAGE VALUES (1, 'Isaure'), (2, 'Fulgence'), (3, 'Eudoxie'), (4, 'Anselme'), (5, 'Philomène'), (6, 'Barnabé'), (7, 'Sidoine'), (8, 'la grande sœur'), (9, 'tache');
    CREATE TABLE DORMEUR (idDormeur INT, nom TEXT, etat TEXT, chaleur INT);
    INSERT INTO DORMEUR VALUES (1, 'Fumerolle', 'endormi', 90), (2, '~~~', 'tache', 0), (3, 'Vieille-Braise', 'endormi', 140), (4, 'Petit-Tonnerre', 'blanchi', 20), (5, '~~', 'tache', 0), (6, 'Sans-Souci', 'blanchi', 35), (7, 'Mordorée', 'endormi', 100);
    CREATE TABLE LAMPE (idLampe INT, salle TEXT, lumiere INT);
    INSERT INTO LAMPE VALUES (1, 'entrée', 30), (2, 'nids', 20), (3, 'entrée', 70), (4, 'nids', 50), (5, 'entrée', 25), (6, 'cuisine', 40);`,
  etapes: [
    {
      type: "toucher",
      recit: "Isaure retrouve l'ordre de cette nuit-là : <code>DELETE FROM MAGE;</code> Elle ne voulait effacer que la ligne 9, tachée d'encre. « Montre-moi, dit-elle. Montre-moi ce que j'aurais dû écrire. »",
      demande: "Touche l'ordre qui n'efface que la ligne 9.",
      tables: "MAGE (idMage, nom)",
      code: true,
      choix: [
        { t: "DELETE FROM MAGE;", non: "C'est l'ordre de cette nuit-là. Sans condition, il vise toutes les lignes, et n'en laisse aucune." },
        { t: "DELETE FROM MAGE WHERE idMage < 9;", non: "Celui-là garde la tache, et efface tous les magiciens." },
        { t: "DELETE FROM MAGE WHERE idMage = 9;", oui: true },
        { t: "DELETE idMage = 9 FROM MAGE;", non: "Le registre ne sait pas lire cet ordre : la condition vient après la table." }
      ],
      preuve: { lang: "sql", voir: "SELECT * FROM MAGE;", attendu: { colonnes: ["idMage", "nom"], lignes: [[1, "Isaure"], [2, "Fulgence"], [3, "Eudoxie"], [4, "Anselme"], [5, "Philomène"], [6, "Barnabé"], [7, "Sidoine"], [8, "la grande sœur"]] } },
      indices: [
        "Il faut dire au registre <strong>quelles</strong> lignes supprimer.",
        "C'est le même mot que pour choisir les lignes à afficher.",
        "Une seule ligne porte le numéro 9. La condition doit la désigner, elle, et personne d'autre."
      ],
      reussite: "Un mot de cinq lettres : <code>WHERE</code>. Isaure regarde ses mains. « J'étais fatiguée. J'étais si fière. Je n'ai pas relu. » Sa sœur pose les siennes dessus.",
      trouve: "Sans <code>WHERE</code>, un ordre qui efface ou qui modifie touche <strong>toutes</strong> les lignes."
    },
    {
      type: "requete",
      recit: "À toi, maintenant. Dans la liste des dormeurs, des taches blanches rampent d'une ligne à l'autre. « Regarde d'abord, murmure Isaure. Tu as le droit de vérifier ta condition avant d'effacer. »",
      demande: "Supprime de <code>DORMEUR</code> les lignes dont l'état est « tache », et rien d'autre.",
      tables: "DORMEUR (idDormeur, nom, etat, chaleur)",
      solution: "DELETE FROM DORMEUR\nWHERE etat = 'tache';",
      voir: "SELECT nom, etat, chaleur FROM DORMEUR;",
      attendu: { colonnes: ["nom", "etat", "chaleur"], lignes: [["Fumerolle", "endormi", 90], ["Vieille-Braise", "endormi", 140], ["Petit-Tonnerre", "blanchi", 20], ["Sans-Souci", "blanchi", 35], ["Mordorée", "endormi", 100]] },
      faux: [
        { t: "DELETE FROM DORMEUR;", non: "Il ne reste rien. Plus un nom, plus un dragon. Isaure pousse un cri : c'est exactement ce qui est arrivé cette nuit-là. Respire. Ici, tu peux recommencer." },
        { t: "DELETE FROM DORMEUR WHERE etat <> 'tache';", non: "Tu as gardé les taches, et effacé les dragons ! La condition désigne ce qu'on <strong>supprime</strong>." },
        { t: "SELECT * FROM DORMEUR WHERE etat = 'tache';", non: "Rien n'a changé dans la table. Si c'était pour vérifier ta condition, c'est sage ! Maintenant, supprime." },
        { t: "DELETE FROM DORMEUR WHERE nom = '~~~';", non: "Une tache est partie, l'autre rampe toujours. Désigne-les par ce qu'elles ont en commun : leur état." }
      ],
      indices: [
        "Deux mots pour supprimer des lignes d'une table, puis la condition.",
        "La condition porte sur la colonne <code>etat</code>.",
        "<code>DELETE FROM</code>, la table, <code>WHERE</code>, puis l'état entre apostrophes."
      ],
      reussite: "Les taches s'effacent. Seulement elles. Cinq noms brillent encore, bien nets. Isaure recommence à respirer.",
      trouve: "On vérifie sa condition avec un <code>SELECT</code>, puis on supprime."
    },
    {
      type: "requete",
      recit: "Deux dragons sont devenus tout blancs. Ils grelottent, et leur nom s'efface. Tison se roule en boule contre eux pour les réchauffer. « Écris-leur qu'ils vont bien ! Écrire, ici, ça marche ! »",
      demande: "Pour les dragons dont l'état est « blanchi », mets l'état à « endormi » et la chaleur à 100.",
      tables: "DORMEUR (idDormeur, nom, etat, chaleur)",
      base: "DELETE FROM DORMEUR WHERE etat = 'tache';",
      solution: "UPDATE DORMEUR\nSET etat = 'endormi', chaleur = 100\nWHERE etat = 'blanchi';",
      voir: "SELECT nom, etat, chaleur FROM DORMEUR;",
      attendu: { colonnes: ["nom", "etat", "chaleur"], lignes: [["Fumerolle", "endormi", 90], ["Vieille-Braise", "endormi", 140], ["Petit-Tonnerre", "endormi", 100], ["Sans-Souci", "endormi", 100], ["Mordorée", "endormi", 100]] },
      faux: [
        { t: "UPDATE DORMEUR SET etat = 'endormi', chaleur = 100;", non: "Tout le monde est passé à 100, même Vieille-Braise, si bien à 140. Elle ouvre un œil furieux. Il manque la condition." },
        { t: "UPDATE DORMEUR SET etat = 'endormi' AND chaleur = 100 WHERE etat = 'blanchi';", non: "Leur état vaut maintenant 0 ! Entre deux changements, il faut une virgule. Avec <code>AND</code>, le registre a fait un calcul." },
        { t: "UPDATE DORMEUR SET etat = 'endormi' WHERE etat = 'blanchi';", non: "Ils dorment, mais ils ont toujours froid. Change aussi leur chaleur, dans le même ordre." },
        { t: "UPDATE DORMEUR SET chaleur = 100 WHERE etat = 'blanchi';", non: "Ils ont chaud, mais leur ligne dit encore qu'ils sont blanchis. Change aussi leur état." }
      ],
      indices: [
        "Modifier n'est ni ajouter, ni supprimer : c'est une autre commande.",
        "<code>UPDATE</code>, la table, puis <code>SET</code> et ce qui change.",
        "Deux changements se séparent par une virgule. Et la condition, tout à la fin."
      ],
      reussite: "Petit-Tonnerre éternue. Sans-Souci se retourne et se rendort. La couleur leur revient, écaille par écaille. Tison n'ose plus bouger.",
      trouve: "<code>SET</code> peut changer plusieurs colonnes, séparées par des virgules."
    },
    {
      type: "requete",
      recit: "Mais elles reviennent, toujours plus. C'est la lumière qui les attire ! La grande sœur montre l'entrée, puis pose un doigt sur ses lèvres. Il faut faire le noir là-bas. Mais pas au-dessus des nids.",
      demande: "En deux ordres : retire 30 à la lumière des lampes de l'entrée, puis supprime toutes les lampes à 0 ou moins.",
      tables: "LAMPE (idLampe, salle, lumiere)",
      solution: "UPDATE LAMPE\nSET lumiere = lumiere - 30\nWHERE salle = 'entrée';\nDELETE FROM LAMPE\nWHERE lumiere <= 0;",
      voir: "SELECT idLampe, salle, lumiere FROM LAMPE;",
      attendu: { colonnes: ["idLampe", "salle", "lumiere"], lignes: [[2, "nids", 20], [3, "entrée", 40], [4, "nids", 50], [6, "cuisine", 40]] },
      faux: [
        { t: "UPDATE LAMPE SET lumiere = lumiere - 30; DELETE FROM LAMPE WHERE lumiere <= 0;", non: "Tu as baissé aussi les lampes des nids et de la cuisine. Dans le noir, un petit dragon se met à pleurer. Il manque une condition." },
        { t: "UPDATE LAMPE SET lumiere = lumiere - 30 WHERE salle = 'entrée';", non: "La lumière a baissé. Reste à supprimer les lampes tombées à 0 ou en dessous : c'est le deuxième ordre." },
        { t: "UPDATE LAMPE SET lumiere = 30 WHERE salle = 'entrée'; DELETE FROM LAMPE WHERE lumiere <= 0;", non: "Les trois lampes de l'entrée valent maintenant 30. Il fallait <strong>retirer</strong> 30 : repars de la valeur actuelle." },
        { t: "UPDATE LAMPE SET lumiere = lumiere - 30 WHERE salle = 'entrée'; DELETE FROM LAMPE;", non: "Plus une seule lampe, nulle part. Le deuxième ordre aussi a besoin de sa condition." },
        { t: "DELETE FROM LAMPE WHERE salle = 'entrée';", non: "Radical ! Mais il en faut une pour ressortir. Baisse la lumière, et ne supprime que les lampes éteintes." }
      ],
      indices: [
        "Deux ordres qui se suivent, chacun avec son point-virgule, et chacun avec sa condition.",
        "Pour retirer 30, la nouvelle valeur part de l'ancienne : <code>lumiere - 30</code>.",
        "D'abord <code>UPDATE … SET … WHERE …</code>, ensuite <code>DELETE FROM … WHERE …</code>."
      ],
      reussite: "Le noir. Un immense bruissement, perdu, qui tourne sur lui-même, puis s'éloigne dans la nuit. Au-dessus des nids, deux petites lampes brûlent encore."
    }
  ],
  fin: "Dans l'obscurité, une seule voix. « Je t'ai effacée, dit Isaure. Et j'ai oublié que je t'avais effacée. Mais chaque soir, je t'ai servi ton thé. » Un froissement de tissu. Quand Tison rallume, les deux sœurs se serrent l'une contre l'autre. Sur la page blanche, sous le capuchon, une goutte d'eau.",
  acquis: "Tu sais modifier et supprimer des lignes, et tu n'oublieras jamais plus <code>WHERE</code>.",
  suite: "« Il faut rentrer, dit Isaure. La nuit prochaine sera la dernière, et elles iront droit à la table des mages. » Cette fois, réparer ne suffira pas. Un ordre de travers, une main fatiguée, et tout recommence. Il faudrait que le registre lui-même refuse de lâcher quelqu'un."
};
