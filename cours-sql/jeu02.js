/* Leçon 2 — « Le Registre », épisode 2 : créer une table, choisir ses types et ses règles.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "Le coffre qui dit non",
  decor: "tour",
  avant: "Une main grise efface les dragons du registre et les cache dans une table secrète. Cette nuit, le nom de Tison s'y écrit tout seul, lettre après lettre.",
  debut: "T, I, S, O… La plume invisible se lève pour la dernière lettre. « Fais quelque chose ! » couine Tison. Une femme dévale l'escalier, des clés plein les manches : Isaure, magicienne et gardienne du registre. « Dans une table sans règles, n'importe qui écrit n'importe quoi. Il nous faut un coffre. Un coffre qui sache dire non. »",
  but: "Fabrique une table que la Main grise ne pourra pas forcer.",
  etapes: [
    {
      type: "ordonner",
      recit: "Isaure sort de sa manche le plan d'un très vieux coffre. Tison souffle dessus pour chasser la poussière. Le plan prend feu, et se déchire en quatre. « Pardon », dit Tison.",
      demande: "Remets les quatre morceaux du plan dans l'ordre.",
      code: true,
      morceaux: ["CREATE TABLE MALLE (", "  numero INT,", "  dragon VARCHAR(40)", ");"],
      intrus: [{ t: "SELECT * FROM MALLE;", non: "SELECT lit une table qui existe déjà. Ici, le coffre reste à fabriquer." }],
      preuve: { lang: "sql", voir: "SELECT name AS colonne, type FROM pragma_table_info('MALLE');", attendu: { colonnes: ["colonne", "type"], lignes: [["numero", "INT"], ["dragon", "VARCHAR(40)"]] } },
      indices: [
        "On annonce d'abord ce qu'on fabrique, et son nom.",
        "Entre les parenthèses, chaque colonne a un nom, puis un type.",
        "Une virgule sépare deux colonnes. Après la dernière, il n'y en a pas."
      ],
      reussite: "Le plan se recolle. Un coffre, au fond, c'est une rangée de compartiments. Chacun a son nom, et n'accepte qu'une seule sorte de chose.",
      trouve: "Fabriquer une table : son nom, puis ses colonnes entre parenthèses, chacune avec un type."
    },
    {
      type: "requete",
      recit: "À toi de forger le vrai. « Deux règles, dit Isaure. Un numéro ne sert qu'une fois. Et personne n'entre sans nom. » Dehors, une plume gratte le bois de la porte.",
      demande: "Fabrique <code>COFFRE</code> : <code>numero</code>, un entier, sa clé primaire ; <code>dragon</code>, un texte de 40 signes au plus, obligatoire.",
      solution: "CREATE TABLE COFFRE (\n  numero INT PRIMARY KEY,\n  dragon VARCHAR(40) NOT NULL\n);",
      voir: "SELECT 1 FROM COFFRE; SELECT name AS colonne, CASE WHEN type LIKE '%INT%' THEN 'nombre entier' WHEN upper(replace(type, ' ', '')) = 'VARCHAR(40)' THEN 'texte, 40 signes' ELSE type END AS type, CASE WHEN pk THEN 'clé primaire' WHEN \"notnull\" THEN 'obligatoire' ELSE 'aucune' END AS \"règle\" FROM pragma_table_info('COFFRE');",
      attendu: { colonnes: ["colonne", "type", "règle"], lignes: [["numero", "nombre entier", "clé primaire"], ["dragon", "texte, 40 signes", "obligatoire"]] },
      faux: [
        { t: "CREATE TABLE COFFRE (numero INT, dragon VARCHAR(40));", non: "Le coffre est là, mais sans aucune règle : un numéro peut servir deux fois, et un nom peut manquer." },
        { t: "CREATE TABLE COFFRE (numero INT PRIMARY KEY, dragon VARCHAR(40));", non: "Le numéro est bien gardé. Mais rien n'oblige encore une ligne à porter un nom de dragon." },
        { t: "CREATE TABLE COFFRE (numero INT, dragon VARCHAR(40) NOT NULL);", non: "Le nom est obligatoire, très bien. Mais un même numéro peut encore servir deux fois." },
        { t: "CREATE TABLE COFFRE (numero INT PRIMARY KEY, dragon TEXT NOT NULL);", non: "Les deux règles y sont. Reste la taille du nom : c'est son type qui la dit, entre parenthèses." },
        { t: "SELECT numero, dragon FROM COFFRE;" }
      ],
      indices: [
        "Même forme que le plan : le nom de la table, puis ses colonnes entre parenthèses.",
        "Une règle s'écrit juste après le type de sa colonne.",
        "L'identifiant : <code>PRIMARY KEY</code>. Jamais vide : <code>NOT NULL</code>."
      ],
      reussite: "Le couvercle claque. Isaure y écrit le nom de Tison, et le fait entrer. Une lettre grise s'abat dessus… et rebondit ! Tison se met à danser. Un peu tôt.",
      trouve: "<code>COFFRE</code> refuse un numéro déjà pris ou vide, et une ligne sans nom."
    },
    {
      type: "toucher",
      recit: "Minuit. La Main grise essaie quatre lignes, l'une après l'autre. Le coffre grogne. Une fois, deux fois, trois fois. Puis un petit rire, à l'intérieur : quelqu'un est entré.",
      demande: "Relis ton carnet, et touche la ligne que le coffre a laissée passer.",
      compare: { titre: "Déjà dans COFFRE", colonnes: ["numero", "dragon"], lignes: [[1, "Tison"]] },
      titre: "Les quatre essais de la Main grise", colonnes: ["essai", "numero", "dragon"],
      choix: [
        { t: ["A", 1, "Cendrelune"], non: "Le numéro 1 est déjà celui de Tison : la clé primaire refuse." },
        { t: ["B", 2, null], non: "Il manque le nom du dragon : cette colonne est obligatoire, le coffre refuse." },
        { t: ["C", 2, "Tison"], oui: true },
        { t: ["D", null, "Brumaille"], non: "Une clé primaire n'est jamais vide : le coffre refuse." }
      ],
      indices: [
        "Fais comme le registre : prends les essais un par un, et cherche une règle qui dit non.",
        "Trois essais cassent une règle : un numéro déjà pris, un numéro vide, un nom vide.",
        "Aucune règle n'interdit encore à deux dragons de porter le même nom."
      ],
      reussite: "L'essai C ! Numéro neuf, nom rempli : rien ne l'arrête. Un deuxième Tison te regarde, gris des griffes à la couronne. « Il est moins beau », souffle le vrai.",
      trouve: "Il manquait une règle : un même nom ne doit servir qu'une fois."
    },
    {
      type: "requete",
      recit: "Le faux Tison gonfle les joues. Il va mettre le feu à la tour ! Il faut un coffre plus fort, et vite. Pour l'essayer, Isaure y glissera un dragon de paille.",
      demande: "Fabrique <code>FORTERESSE</code> : <code>numero</code>, clé primaire ; <code>dragon</code>, 40 signes, obligatoire et unique ; <code>braises</code>, un entier, 100 par défaut.",
      solution: "CREATE TABLE FORTERESSE (\n  numero INT PRIMARY KEY,\n  dragon VARCHAR(40) NOT NULL UNIQUE,\n  braises INT DEFAULT 100\n);",
      ensuite: {
        titre: "L'assaut de la Main grise",
        ordres: [
          { nom: "Isaure pose le dragon de paille, numéro 1", t: "INSERT INTO FORTERESSE (numero, dragon) VALUES (1, 'Paille');" },
          { nom: "une ombre prend le numéro 1", t: "INSERT INTO FORTERESSE (numero, dragon) VALUES (1, 'Ombre');" },
          { nom: "un intrus sans nom", t: "INSERT INTO FORTERESSE (numero) VALUES (2);" },
          { nom: "un faux dragon de paille", t: "INSERT INTO FORTERESSE (numero, dragon) VALUES (3, 'Paille');" }
        ]
      },
      voir: "SELECT numero, dragon, braises FROM FORTERESSE;",
      attendu: { colonnes: ["numero", "dragon", "braises"], lignes: [[1, "Paille", 100]] },
      faux: [
        { t: "CREATE TABLE FORTERESSE (numero INT PRIMARY KEY, dragon VARCHAR(40) NOT NULL, braises INT DEFAULT 100);", non: "Regarde l'assaut : le faux dragon de paille est entré. Rien n'empêche encore un nom de servir deux fois." },
        { t: "CREATE TABLE FORTERESSE (numero INT PRIMARY KEY, dragon VARCHAR(40) NOT NULL UNIQUE, braises INT);", non: "Le coffre tient bon ! Mais le dragon de paille a froid : ses braises n'ont pas de valeur par défaut." },
        { t: "CREATE TABLE FORTERESSE (numero INT PRIMARY KEY, dragon VARCHAR(40) UNIQUE, braises INT DEFAULT 100);", non: "Regarde l'assaut : un intrus sans nom s'est glissé à l'intérieur. Quelle règle l'aurait refusé ?" },
        { t: "CREATE TABLE FORTERESSE (numero INT, dragon VARCHAR(40) NOT NULL UNIQUE, braises INT DEFAULT 100);", non: "Regarde l'assaut : une ombre a pris le numéro 1, déjà occupé. Quelle règle garde les numéros ?" }
      ],
      indices: [
        "Trois colonnes, et une ou deux règles après chaque type.",
        "Deux règles peuvent se suivre sur la même colonne, séparées par une simple espace.",
        "Jamais deux fois : <code>UNIQUE</code>. La valeur quand on n'en donne pas : <code>DEFAULT</code>, puis le nombre."
      ],
      reussite: "Refusé. Refusé. Refusé ! La plume grise se tord, et casse net. Le faux Tison tousse un rond de fumée, puis disparaît avec elle."
    }
  ],
  fin: "Dans la table secrète, les quatre lettres s'effacent une à une. Tison serre le coffre dans ses pattes, puis se redresse, gêné. « Je n'ai pas eu peur. Autrefois, tu sais, j'étais plus grand que cette tour. » Isaure sourit gentiment. Personne ne croit jamais Tison.",
  acquis: "Tu sais fabriquer une table : ses colonnes, leurs types, et les règles qui la protègent.",
  suite: "Elle soulève le couvercle, et son sourire s'en va. Le dragon de paille est tombé en poussière. <code>FORTERESSE</code> est solide, mais vide : une table neuve n'a pas une seule ligne, et ne protège personne. Derrière la porte, quelqu'un taille déjà une nouvelle plume."
};
