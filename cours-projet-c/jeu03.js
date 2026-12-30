/* Leçon 3 — « Le vingt et unième don », épisode 3 : DECIMAL(8,2), l'ordre des CREATE TABLE, VARCHAR(12) qui coupe, une table liée avec assez de place.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Douze lettres",
  decor: "don-panier",
  decorFin: "don-parrains",
  moteur: "mysql",
  avant: "La base compte vingt et un dons, et ne se lit qu'une page par jour. Le dernier vient d'un dragon : <em>elle mourra</em>.",
  base: "CREATE TABLE parrain (id INT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(100) NOT NULL);\nINSERT INTO parrain (nom) VALUES ('Maître Semis'), ('Dame Réplique'), ('Dame Gouttière');",
  debut: "Sept heures. La page 3 s'ouvre. Tu descends en courant, un bol à la main. Le Tableau dit : ELLE TOMBERA. C'est à cause de cette ligne qu'il n'y a plus d'escaliers. Ni de balcons, ni de talons, ni de bananes. À l'étage, on monte dans un panier. Tu tournes la page. <em>Elle tombera.</em> C'est tout.",
  but: "Comprendre où s'arrêtent les mots, et refaire les tables du château.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "D'abord, la boutique. Le roi vend le grand trône : deux accoudoirs, donc deux coins. Douze mille cinq cents écus, et dix centimes pour le coussin. La base refuse : <code>Out of range value</code>.",
      demande: "Quel type garde ce prix, au centime près ?",
      montre: ["CREATE TABLE meuble (", "  nom VARCHAR(100) NOT NULL,", "  prix_achat @ NOT NULL", ");"],
      choix: [
        { t: "DECIMAL(6,2)", non: "C'est ce qu'il y avait. Six chiffres en tout, dont deux pour les centimes : il en reste quatre." },
        { t: "DECIMAL(8,2)", oui: true },
        { t: "DECIMAL(5,0)", non: "Le trône entre. Le coussin est offert." },
        { t: "FLOAT", non: "Il entre, à peu près. Et « à peu près », dans une caisse, finit toujours par se voir." }
      ],
      preuve: { lang: "mysql", voir: "INSERT INTO meuble VALUES ('Grand trône', 12500.10); SELECT prix_achat FROM meuble;", sortie: "12500.10" },
      indices: [
        "Compte tous les chiffres du prix, centimes compris.",
        "Le premier nombre dit combien en tout. Le second, combien après la virgule.",
        "Il en faut sept. Un peu de marge ne fait pas de mal."
      ],
      reussite: "Huit chiffres, dont deux après la virgule. Le trône part dans une charrette, sous la pluie. Le roi s'assied par terre, à côté de sa fille.",
      trouve: "<code>DECIMAL(8,2)</code> : huit chiffres en tout, dont deux après la virgule."
    },
    {
      type: "ordonner", code: true,
      recit: "Des catégories, des meubles, des locations. Chaque table montre du doigt celle dont elle a besoin. Et la base n'aime pas qu'on montre du doigt quelqu'un qui n'est pas encore né.",
      demande: "Dans quel ordre créer les trois tables ?",
      morceaux: [
        "CREATE TABLE categorie (\n  id INT PRIMARY KEY);",
        "CREATE TABLE meuble (\n  id INT PRIMARY KEY,\n  categorie_id INT,\n  FOREIGN KEY (categorie_id)\n    REFERENCES categorie(id));",
        "CREATE TABLE location (\n  id INT PRIMARY KEY,\n  meuble_id INT,\n  FOREIGN KEY (meuble_id)\n    REFERENCES meuble(id));"
      ],
      preuve: { lang: "mysql", voir: "INSERT INTO categorie VALUES (1); INSERT INTO meuble VALUES (7, 1); INSERT INTO location VALUES (1, 7); SELECT meuble_id FROM location;", sortie: "7" },
      indices: [
        "Cherche celle qui ne montre personne du doigt.",
        "<code>REFERENCES</code> : voilà le doigt.",
        "On loue un meuble, et un meuble est rangé quelque part."
      ],
      reussite: "On ne pointe que vers ce qui existe déjà. C'est la base qui y veille, même la nuit, même le jour où ton programme se trompera.",
      trouve: "D'abord la table que l'on montre. Ensuite celle qui la montre."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu ouvres la vieille table des dons. <code>VARCHAR(12)</code>. Douze signes. En ce temps-là, la base ne refusait pas : elle prenait ce qui entrait, et jetait le reste. Tu fais un essai.",
      demande: "Que reste-t-il dans la case ?",
      montre: ["CREATE TABLE don (texte VARCHAR(12));", "INSERT INTO don VALUES ('Le trône est en or massif');", "SELECT texte FROM don;"],
      reponses: ["Le trône est"],
      faux: [
        { t: "Le trône est en or massif", non: "Il faudrait vingt-cinq places. Il y en a douze." },
        { t: "Le trône est en", non: "Les espaces prennent de la place, elles aussi. Compte-les." },
        { t: "Le trône", non: "Il reste quatre places. Elle remplit la case jusqu'au bord." }
      ],
      preuve: { lang: "bash", dans: ["# ordres.sql", "SET sql_mode = '';", "@", "# terminal", "b=douze_$$; trap 'mysql -e \"DROP DATABASE $b\"' EXIT; mysql -e \"CREATE DATABASE $b\"", "mysql -N --default-character-set=utf8mb4 $b < ordres.sql"] },
      indices: [
        "Douze signes, pas douze lettres.",
        "Une espace, c'est un signe.",
        "Écris la phrase, et arrête-toi au douzième."
      ],
      reussite: "« Elle tombera » : douze signes, tout juste. La case était pleine. La suite n'est pas cachée. Elle n'a jamais été écrite.",
      trouve: "Une case trop petite coupe, ou refuse. La fin du don n° 3 est perdue."
    },
    {
      type: "requete",
      recit: "Que cela n'arrive plus. Tu refais la table, avec de la place. Et chaque don devra dire de qui il vient : un parrain qui existe, pas « un dragon, je crois ».",
      demande: "Crée <code>don</code> : <code>id</code>, clé primaire automatique ; <code>texte</code>, 200 signes au plus, obligatoire ; <code>parrain_id</code>, un entier obligatoire, lié à l'<code>id</code> de <code>parrain</code>.",
      tables: "parrain (id, nom)",
      solution: "CREATE TABLE don (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  texte VARCHAR(200) NOT NULL,\n  parrain_id INT NOT NULL,\n  FOREIGN KEY (parrain_id) REFERENCES parrain(id)\n);",
      ensuite: {
        titre: "On essaie la nouvelle case",
        ordres: [
          { nom: "une phrase de trente-cinq signes", t: "INSERT INTO don (texte, parrain_id) VALUES ('Une phrase longue, et de la place !!', 3);" },
          { nom: "un tout petit don", t: "INSERT INTO don (texte, parrain_id) VALUES ('Oh !', 1);" },
          { nom: "un don du parrain 99", t: "INSERT INTO don (texte, parrain_id) VALUES ('Coucou', 99);" },
          { nom: "un don sans rien d'écrit", t: "INSERT INTO don (parrain_id) VALUES (2);" }
        ]
      },
      voir: "SELECT texte, parrain_id FROM don ORDER BY id;",
      faux: [
        { t: "CREATE TABLE don (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  texte VARCHAR(200) NOT NULL,\n  parrain_id INT NOT NULL\n);", non: "Le parrain 99 a fait un don. Il n'existe pas. Relie cette colonne à la table des parrains." },
        { t: "CREATE TABLE don (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  texte VARCHAR(200),\n  parrain_id INT NOT NULL,\n  FOREIGN KEY (parrain_id) REFERENCES parrain(id)\n);", non: "Un don vide est entré. Rends le texte obligatoire." },
        { t: "CREATE TABLE don (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  texte VARCHAR(12) NOT NULL,\n  parrain_id INT NOT NULL,\n  FOREIGN KEY (parrain_id) REFERENCES parrain(id)\n);", non: "Douze, encore ? La phrase n'entre plus. Aujourd'hui, la base refuse au lieu de couper : c'est déjà mieux." },
        { t: "CREATE TABLE don (\n  id INT PRIMARY KEY,\n  texte VARCHAR(200) NOT NULL,\n  parrain_id INT NOT NULL,\n  FOREIGN KEY (parrain_id) REFERENCES parrain(id)\n);", non: "Rien n'est entré, pas même « Oh ! ». Qui donne les numéros ? Il manque le mot qui les fait compter tout seuls." }
      ],
      indices: [
        "Trois colonnes, puis une quatrième ligne pour le lien.",
        "La première compte toute seule. Les deux autres n'ont pas le droit d'être vides.",
        "Le lien commence par <code>FOREIGN KEY</code>, et finit par le nom de la table et de sa colonne."
      ],
      reussite: "Elle garde les longues phrases, et refuse les fantômes. « Il aurait fallu la faire il y a vingt et un ans, dit Mal. — Maintenant, c'est bien aussi », dit Tison. « Mieux », dit Mal."
    }
  ],
  fin: "« Cette fin, quelqu'un l'a dite, pourtant. » Le roi retrouve la liste des parrains. On ne les a jamais revus : depuis le baptême, on n'a plus invité personne. La troisième s'appelle Dame Gouttière. C'est une dragonne. « Un dragon à moins d'une lieue, et je tire », dit le capitaine Qui-Vive.",
  acquis: "Tu sais donner à chaque chose le bon type, et assez de place.",
  suite: "Cette nuit-là, le chien disparaît. À l'aube, il dort sur le paillasson, des brindilles plein les ailes. « Alors ? — Elle est sourde comme un pot. Elle m'a montré comment on tombe. Quatre fois. Du toit. » Il se rendort à moitié. « Elle avait l'air très contente. »"
};
