/* Leçon 16 — « Personne au numéro 47 », épisode 16 : CREATE INDEX, EXPLAIN, ALTER TABLE, CREATE VIEW.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Une fenêtre dans le registre",
  decor: "veilleuse-jumelles",
  decorFin: "veilleuse-mallette",
  moteur: "mysql",
  avant: "L'œuf de Vesprée a disparu, et quelqu'un a blanchi la page des visites. Les jumelles se parlent enfin. Flâne avoue : un passager « si gentil » lui a demandé un petit service. Une fenêtre, dans le registre.",
  base: "CREATE TABLE FICHE (idFiche INT PRIMARY KEY, surnom VARCHAR(40), signe VARCHAR(80));\nINSERT INTO FICHE VALUES (1, 'la Chouette', 'Ne dort jamais.'), (2, 'le Gobeur', 'Aimable. Offre des bonbons. Garde les œufs au froid.'), (3, 'Trois-Doigts', 'En a cinq.');\nCREATE TABLE CARNET (idNote INT PRIMARY KEY, note VARCHAR(80) NOT NULL);\nINSERT INTO CARNET VALUES (1, 'La couchette 47 est chaude'), (2, 'Il neige sur cinq wagons'), (3, 'Agrafe attend un œuf'), (4, 'Hector est descendu');",
  debut: "Trois heures et demie. « Une fenêtre, explique Flâne, pour voir ce que tu notes dans ton carnet, à mesure que tu le notes. Il disait que c'était passionnant. » Il fait soudain très froid, dans le bureau. « Qui, <em>il</em> ? » demande Agrafe. Mais elle le sait déjà. Il lui faut une preuve.",
  but: "Trouve qui regarde par la fenêtre, et ferme-la.",
  etapes: [
    {
      type: "requete",
      recit: "Au mur, les fiches de tous les voleurs du royaume : dix mille, en vrac. Pour en trouver une, le registre les lit toutes, une par une. Le prochain arrêt est dans quatre minutes.",
      demande: "Crée un index nommé <code>idx_surnom</code> sur la colonne <code>surnom</code> de <code>FICHE</code>.",
      tables: "FICHE (idFiche, surnom, signe)",
      solution: "CREATE INDEX idx_surnom ON FICHE(surnom);",
      voir: "DESCRIBE FICHE;",
      faux: [
        { t: "CREATE INDEX idx_surnom ON surnom;", non: "<code>ON</code> attend la table, et la colonne entre parenthèses." },
        { t: "CREATE INDEX idx_surnom ON FICHE(signe);", non: "On cherche par surnom : c'est cette colonne-là qu'il faut ranger." },
        { t: "CREATE UNIQUE INDEX idx_surnom ON FICHE(surnom);", non: "Deux voleurs peuvent porter le même surnom. Un index ordinaire suffit." }
      ],
      indices: [
        "On crée, on nomme, on dit où.",
        "Comme l'index à la fin d'un livre : le mot est le même.",
        "La table, puis la colonne entre parenthèses."
      ],
      reussite: "Un frisson court le long du mur : les fiches se sont rangées toutes seules, par surnom. Dans la colonne <code>Key</code>, on lit maintenant <code>MUL</code>.",
      trouve: "<code>CREATE INDEX nom ON table(colonne)</code> : on ne lit plus tout, on va droit à la bonne page."
    },
    {
      type: "toucher",
      recit: "Avant de chercher, Agrafe place <code>EXPLAIN</code> devant sa phrase. Le registre ne cherche pas : il dit comment il <em>va</em> chercher. Quatre réponses étaient collées au mur, d'avant et d'après.",
      demande: "Laquelle prouve qu'il passera par ton index ?",
      choix: [
        { t: "<code>key : NULL</code>, <code>rows : 9870</code>", non: "Aucune clé, et presque toutes les fiches à lire. C'était avant." },
        { t: "<code>key : idx_surnom</code>, <code>rows : 1</code>", oui: true },
        { t: "<code>key : PRIMARY</code>, <code>rows : 1</code>", non: "Ça, c'est quand on cherche par numéro de fiche. Nous, on n'a qu'un surnom." }
      ],
      indices: [
        "La colonne <code>key</code> dit par quelle clé il passe.",
        "La colonne <code>rows</code> dit combien de lignes il pense lire.",
        "Ton index a un nom : cherche-le."
      ],
      reussite: "Une seule fiche à lire. Agrafe tourne la clé, la machine crache un carton. « Le Gobeur. Aimable. Offre des bonbons. Garde les œufs au froid, pour qu'ils n'éclosent jamais. » Une glacière. Trente-huit kilos.",
      trouve: "<code>EXPLAIN</code> montre le plan : <code>key</code>, l'index choisi ; <code>rows</code>, les lignes à lire."
    },
    {
      type: "requete",
      recit: "Oncle Praline. Depuis minuit, il lit par-dessus ton épaule, et tu lui disais tout. Personne n'ose regarder Tison. « On ne ferme pas la fenêtre, dit Agrafe. Il comprendrait. On va choisir ce qu'il voit. »",
      demande: "Ajoute à <code>CARNET</code> une colonne <code>secret</code> : un entier, obligatoire, qui vaut 0 si on ne dit rien.",
      tables: "CARNET (idNote, note)",
      solution: "ALTER TABLE CARNET ADD COLUMN secret INT NOT NULL DEFAULT 0;",
      voir: "SELECT * FROM CARNET;",
      faux: [
        { t: "ALTER TABLE CARNET ADD COLUMN secret INT;", non: "Toutes les notes sont restées vides, dans cette colonne. Donne une valeur par défaut." },
        { t: "UPDATE CARNET SET secret = 0;", non: "<code>UPDATE</code> change ce qu'il y a dans les cases. La case, elle, n'existe pas encore." },
        { t: "ALTER TABLE CARNET MODIFY COLUMN secret INT NOT NULL DEFAULT 0;", non: "On ne modifie pas une colonne qui n'est pas là : on l'ajoute." }
      ],
      indices: [
        "On change la forme de la table, pas son contenu.",
        "Trois mots pour le dire, le nom de la table, puis « ajoute une colonne ».",
        "Et la colonne se décrit comme dans un <code>CREATE TABLE</code>."
      ],
      reussite: "Une colonne de plus, pleine de zéros. Agrafe prend la plume : la couchette, 1. L'œuf, 1. Et elle ajoute une note toute neuve, avec un très beau zéro : « L'œuf est au wagon 1 ».",
      trouve: "<code>ALTER TABLE … ADD COLUMN</code> ajoute une colonne ; <code>MODIFY COLUMN</code> en change le type."
    },
    {
      type: "requete",
      base: "ALTER TABLE CARNET ADD COLUMN secret INT NOT NULL DEFAULT 0; UPDATE CARNET SET secret = 1 WHERE idNote IN (1, 3); INSERT INTO CARNET VALUES (5, 'L''œuf est au wagon 1', 0);",
      recit: "Flâne a retiré l'ancienne fenêtre. Il faut en poser une autre à la même place, avant qu'il ne relève les yeux de son sachet. Même nom, même vue. Presque.",
      demande: "Crée la vue <code>v_carnet</code> : la <code>note</code> des lignes de <code>CARNET</code> dont <code>secret</code> vaut 0.",
      tables: "CARNET (idNote, note, secret)",
      solution: "CREATE VIEW v_carnet AS SELECT note FROM CARNET WHERE secret = 0;",
      ensuite: { titre: "Un peu plus tard", ordres: [{ nom: "Agrafe note autre chose", t: "INSERT INTO CARNET VALUES (6, 'Le wagon 1 n''est pas gardé', 0);" }] },
      voir: "SELECT * FROM v_carnet;",
      faux: [
        { t: "CREATE VIEW v_carnet AS SELECT note FROM CARNET;", non: "Il voit tout, l'œuf compris. Ajoute un tamis." },
        { t: "CREATE VIEW v_carnet AS SELECT note, secret FROM CARNET WHERE secret = 0;", non: "Il verrait une colonne qui s'appelle « secret ». Ce serait dommage." },
        { t: "CREATE TABLE v_carnet AS SELECT note FROM CARNET WHERE secret = 0;", non: "Tu as fait une copie : elle ne bouge plus. Il ne verrait pas la dernière note d'Agrafe. Une vue relit tout, chaque fois." }
      ],
      indices: [
        "On crée, on nomme, puis « en tant que », et une requête entière.",
        "Cette requête ne montre qu'une colonne.",
        "Et elle filtre."
      ],
      reussite: "Dans la vitre, on lit : il neige sur cinq wagons ; Hector est descendu ; l'œuf est au wagon 1 ; le wagon 1 n'est pas gardé. Au bout du couloir, un sachet de bonbons s'est arrêté net."
    }
  ],
  fin: "Des pas s'éloignent, vers le wagon 1. Il n'a pas couru. Il a pris sa glacière. Tison regarde ses pattes. « Il m'a donné des pralines », dit-il, tout petit. « À moi, il m'a toujours donné des pralines. » Puis il regarde son coussin. « Alors j'ai bien fait », murmure-t-il.",
  acquis: "Tu sais accélérer une recherche, ajouter une colonne, et ouvrir une fenêtre qui ne montre que ce que tu veux.",
  suite: "« Bien fait de quoi ? » demandes-tu. Mais Agrafe parle en même temps. « Je vous dois la vérité, dit-elle. À minuit, sur le quai. Ce n'était pas une tache. »"
};
