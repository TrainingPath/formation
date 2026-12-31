/* Leçon 2 — « Où tombe la fièvre », épisode 2 : NVARCHAR ou VARCHAR, IDENTITY, et une contrainte qui porte un nom.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "Six points d'interrogation",
  decor: "fievre-porte",
  decorFin: "fievre-plaque",
  moteur: "sqlserver",
  avant: "Aux Six-Points, plus personne ne guérit. En tête du registre, il y a une ligne sans nom, avec 32 767 degrés de trop. « On ne la compte pas. » Et Tison a posé une question qui n'a pas eu de réponse : quand la fièvre tombe, elle tombe où ?",
  debut: "Ils arrivent de toute la plaine, de la neige jusqu'aux oreilles. Une sorcière sur une luge. Trois marmottes dans un seul chandail. La Doyenne retrousse ses manches. « Le registre déborde. Tu vas lui coudre une page neuve, pour les arrivées. Et choisis bien le tissu : celui de la dernière était trop court. »",
  but: "Fabrique une page qui garde les noms, et qui refuse les bêtises.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La première à entrer est une petite dragonne du Sud, emmitouflée jusqu'aux cornes. Elle écrit son nom elle-même, avec les lettres de chez elle : Μέλι. Le registre l'écrit, puis on le relit.",
      demande: "Quel type donner à la colonne, pour retrouver ce nom intact ?",
      montre: ["CREATE TABLE ARRIVEE (nom @);"],
      choix: [
        { t: "VARCHAR(40)", non: "On relit : « ???? ». Cette case-là ne connaît que l'alphabet d'ici. Le reste, elle le remplace." },
        { t: "DECIMAL(6,2)", non: "Six chiffres, dont deux après la virgule. C'est un prix, pas une dragonne." },
        { t: "NVARCHAR(40)", oui: true },
        { t: "BIT", non: "Oui ou non, et rien d'autre. Elle mérite mieux." }
      ],
      preuve: { lang: "sqlserver", dans: ["@", "INSERT INTO ARRIVEE VALUES (N'Μέλι');", "SELECT nom FROM ARRIVEE;"], sortie: "Μέλι" },
      indices: [
        "Un nom, c'est du texte. Il reste deux tissus.",
        "L'un des deux garde les accents et <em>tous</em> les alphabets.",
        "Il commence par un <code>N</code>, comme « National »."
      ],
      reussite: "Μέλι. Ça se lit « Méli ». Elle hoche la tête, contente. Puis elle lève les yeux vers la plaque, au-dessus de la porte. Et elle fronce le museau.",
      trouve: "<code>NVARCHAR</code> garde tous les alphabets. Dans un <code>VARCHAR</code>, une lettre inconnue devient <code>?</code>."
    },
    {
      type: "toucher",
      recit: "ON NE DEMANDE RIEN. Et dessous, à la place de la signature : ??????. Voilà d'où vient le nom de la maison, les Six-Points. Tu retrouves la vieille page où cette signature est rangée.",
      demande: "Qui a signé ?",
      montre: ["CREATE TABLE PLAQUE (", "  signature VARCHAR(6)", ");"],
      choix: [
        { t: "Personne : ce sont six questions sans réponse", non: "C'est ce que tout le monde croit. Regarde plutôt le tissu de la page. Que fait-il des lettres qu'il ne connaît pas ?" },
        { t: "Quelqu'un, dont le nom a six lettres, d'un autre alphabet", oui: true },
        { t: "Quelqu'un, dont le nom a trois lettres, écrit deux fois", non: "Une lettre inconnue laisse un point, et un seul. Compte-les." },
        { t: "Quelqu'un qui a oublié son nom", non: "Un oubli laisserait la case vide. Celle-ci est pleine : on y a écrit quelque chose." }
      ],
      preuve: { lang: "sqlserver", dans: ["@", "INSERT INTO PLAQUE VALUES (N'λιλιλι');", "SELECT signature FROM PLAQUE;"], sortie: "??????" },
      indices: [
        "Souviens-toi de ce que serait devenue Μέλι, dans l'autre tissu.",
        "Un <code>?</code> remplace une lettre.",
        "Il y a six <code>?</code>."
      ],
      reussite: "Quelqu'un a fondé cette maison, et l'a signée. Le registre n'a pas su lire, et le peintre a recopié ce qu'il voyait. Depuis cent ans, on habite chez un nom, et personne ne le sait.",
      trouve: "Une lettre perdue dans un <code>VARCHAR</code> ne revient pas : il ne reste qu'un <code>?</code>."
    },
    {
      type: "requete",
      recit: "Dans l'entrée, on se bouscule. « Je ne compte pas à la main, dit la Doyenne. Que le registre numérote. Et cette fois, personne n'entre sans donner de nom. »",
      demande: "Crée <code>ARRIVEE</code> : <code>idArrivee</code>, entier numéroté tout seul (1, 2, 3…), clé primaire ; <code>nom</code>, 40 signes de n'importe quel alphabet, obligatoire.",
      solution: "CREATE TABLE ARRIVEE (\n  idArrivee INT IDENTITY(1,1) PRIMARY KEY,\n  nom NVARCHAR(40) NOT NULL\n);",
      ensuite: {
        titre: "On essaie la page",
        ordres: [
          { nom: "Μέλι entre", t: "INSERT INTO ARRIVEE (nom) VALUES (N'Μέλι');" },
          { nom: "quelqu'un entre sans donner de nom", t: "INSERT INTO ARRIVEE (nom) VALUES (NULL);" }
        ]
      },
      voir: "SELECT * FROM ARRIVEE;",
      faux: [
        { t: "CREATE TABLE ARRIVEE (\n  idArrivee INT AUTO_INCREMENT PRIMARY KEY,\n  nom NVARCHAR(40) NOT NULL\n);", non: "<code>AUTO_INCREMENT</code>, c'est le mot de MySQL. Le registre d'ici en a un autre, qui dit d'où l'on part, et de combien on avance." },
        { t: "CREATE TABLE ARRIVEE (\n  idArrivee INT IDENTITY(1,1) PRIMARY KEY,\n  nom VARCHAR(40) NOT NULL\n);", non: "Regarde la page : Méli s'appelle « ???? ». Encore ce tissu-là !" },
        { t: "CREATE TABLE ARRIVEE (\n  idArrivee INT IDENTITY(1,1) PRIMARY KEY,\n  nom NVARCHAR(40)\n);", non: "Quelqu'un est entré sans nom, et la page l'a laissé faire. Des lignes comme ça, on en a déjà une." },
        { t: "CREATE TABLE ARRIVEE (\n  idArrivee INT PRIMARY KEY,\n  nom NVARCHAR(40) NOT NULL\n);", non: "Personne ne peut entrer : la page attend un numéro, et personne ne le lui donne. Elle doit le faire elle-même." }
      ],
      indices: [
        "Deux colonnes, séparées par une virgule, entre parenthèses.",
        "<code>IDENTITY(…,…)</code> : le premier numéro, puis de combien on avance.",
        "« Obligatoire » se dit en deux mots, à la fin de la ligne."
      ],
      reussite: "Numéro 1 : Μέλι. Et la page refuse les gens sans nom. « Des lignes sans nom, on en a déjà une », dis-tu. La Doyenne se met à plier une serviette. Elle était déjà pliée.",
      trouve: "<code>IDENTITY(1,1)</code> numérote tout seul : on part de 1, on avance de 1."
    },
    {
      type: "requete",
      recit: "Reste la feuille de température. Hier, quelqu'un a noté « moins trois degrés de trop », et l'on a cherché ce patient toute la nuit. « Que la feuille refuse les bêtises. Et que la règle porte un nom, pour qu'on la retrouve. »",
      demande: "Crée <code>FEUILLE</code> : <code>nom</code> (comme avant), <code>fievre</code> (<code>SMALLINT</code>, obligatoire), et la règle <code>chk_fievre</code> : jamais en dessous de zéro.",
      solution: "CREATE TABLE FEUILLE (\n  nom NVARCHAR(40) NOT NULL,\n  fievre SMALLINT NOT NULL,\n  CONSTRAINT chk_fievre CHECK (fievre >= 0)\n);",
      ensuite: {
        titre: "On essaie la feuille",
        ordres: [
          { nom: "noter 5", t: "INSERT INTO FEUILLE (nom, fievre) VALUES (N'Grêlon', 5);" },
          { nom: "noter 0", t: "INSERT INTO FEUILLE (nom, fievre) VALUES (N'Brisquard', 0);" },
          { nom: "noter −3", t: "INSERT INTO FEUILLE (nom, fievre) VALUES (N'Personne', -3);" },
          { nom: "noter 40 000", t: "INSERT INTO FEUILLE (nom, fievre) VALUES (N'Tison', 40000);" }
        ]
      },
      voir: "SELECT * FROM FEUILLE;",
      faux: [
        { t: "CREATE TABLE FEUILLE (\n  nom NVARCHAR(40) NOT NULL,\n  fievre SMALLINT NOT NULL,\n  CONSTRAINT chk_fievre CHECK (fievre > 0)\n);", non: "La feuille refuse le zéro. Zéro, c'est quelqu'un de guéri. On ne va quand même pas l'interdire." },
        { t: "CREATE TABLE FEUILLE (\n  nom NVARCHAR(40) NOT NULL,\n  fievre SMALLINT NOT NULL\n);", non: "Elle avale les −3 sans un bruit. Il manque la règle." },
        { t: "CREATE TABLE FEUILLE (\n  nom NVARCHAR(40) NOT NULL,\n  fievre INT NOT NULL,\n  CONSTRAINT chk_fievre CHECK (fievre >= 0)\n);", non: "On t'a demandé un <em>petit</em> entier. Celui-ci a laissé passer les 40 000 degrés de Tison, qui n'a rien." }
      ],
      exige: { motif: "constraint\\s+\\[?chk_fievre\\b", non: "La règle marche, mais elle ne porte pas le nom demandé. Le jour où l'on voudra la retrouver, personne ne saura l'appeler." },
      indices: [
        "Les deux colonnes d'abord. La règle vient après, comme une troisième ligne.",
        "<code>CONSTRAINT</code>, son nom, puis ce qu'elle vérifie.",
        "Zéro est permis : la comparaison doit l'accepter."
      ],
      reussite: "Refusés aussi, les 40 000 degrés de Tison, qui voulait un gâteau. « Un petit entier ne porte pas tout », dis-tu. La Doyenne range la feuille. « Personne ne porte tout », dit-elle."
    }
  ],
  fin: "Trois heures du matin. L'entrée est enfin vide. Bouillotte passe le balai, mais il n'y a rien à balayer : devant lui, la neige a déjà fondu. Il lève le nez vers la plaque, avec toi. « Six lettres, dit-il doucement. C'est bien, six lettres. » Et il repart, en manches de chemise.",
  acquis: "Tu sais créer une table, choisir ses types, la faire numéroter, et donner un nom à ses règles.",
  suite: "La page est prête. La porte s'ouvre, et ils entrent tous à la fois. Il faut les inscrire, un par un, et nouer le bon numéro au bon poignet. L'un d'eux éternue. Attention à tes manches."
};
