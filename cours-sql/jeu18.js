/* Leçon 18 — « Le Registre », épisode 18 : poser un index là où il sert.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "Une page par seconde",
  decor: "phalenes",
  avant: "Le vrai nom de la grande sœur est écrit sur une page des archives, parmi cinq mille autres. Les phalènes la cherchent aussi.",
  debut: "Les archives s'enfoncent sous la tour comme un puits. Des rayons jusqu'au noir, des échelles, vingt ans de poussière. Et tout en haut, déjà, un plafond d'ailes blanches qui descend. « Une page par seconde, calcule Anselme. Cinq mille pages. » Il ferme les yeux. « Une heure et demie. L'aube est dans une heure. »",
  but: "Trouve la bonne page avant les phalènes, sans les lire toutes.",
  base: `
    CREATE TABLE ARCHIVE (idPage INT PRIMARY KEY, sceau TEXT, abimee TEXT, remarque TEXT);
    INSERT INTO ARCHIVE
      WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 5000)
      SELECT i, CASE i WHEN 3417 THEN 'braise' ELSE 'sceau ' || i END, CASE i % 3 WHEN 0 THEN 'oui' ELSE 'non' END, NULL FROM n;
    CREATE TABLE RAYON (idRayon INT PRIMARY KEY, siecle INT, allee INT, echelle TEXT);
    INSERT INTO RAYON VALUES (1, 12, 3, 'oui'), (2, 11, 7, 'non'), (3, 12, 9, 'non'), (4, 13, 1, 'oui');
    CREATE TABLE TROUVAILLE (idPage INT PRIMARY KEY, sceau TEXT);
    INSERT INTO TROUVAILLE VALUES (3417, 'braise'), (12, 'lune'), (408, 'corbeau');`,
  etapes: [
    {
      type: "toucher",
      recit: "« Elle porte un sceau de cire, dit Anselme : une braise. Je ne sais rien d'autre. » Il secoue son encrier. De quoi tracer un index, un seul : un chemin qui mène tout droit aux bonnes pages.",
      demande: "Sur quelle colonne d'<code>ARCHIVE</code> faut-il poser l'index ?",
      titre: "Les colonnes d'ARCHIVE", colonnes: ["colonne", "ce qu'on y trouve"],
      choix: [
        { t: ["idPage", "le numéro de la page, clé primaire"], non: "C'est la clé primaire : le registre a déjà tracé un index dessus. Tu gâcherais ton encre." },
        { t: ["abimee", "oui, ou non"], non: "Deux valeurs seulement. Le chemin te mènerait à la moitié des archives d'un coup." },
        { t: ["sceau", "un dessin différent sur chaque page"], oui: true },
        { t: ["remarque", "presque toujours vide"], non: "Personne ne cherche jamais une page par là. Un chemin que nul ne prend ne sert à rien." }
      ],
      indices: [
        "Un index sert quand on cherche souvent par une colonne. Par quoi vas-tu chercher ?",
        "Il aide d'autant plus que les valeurs sont différentes d'une ligne à l'autre.",
        "Anselme ne connaît qu'une chose de cette page : son dessin de cire."
      ],
      reussite: "Le sceau. Cinq mille dessins, tous différents, et un seul qui compte. Anselme te tend l'encrier à deux mains, comme on confie un œuf.",
      trouve: "On cherche la page par son sceau : une braise."
    },
    {
      type: "requete",
      recit: "Au-dessus de vous, les premiers rayons blanchissent. Une page par seconde. Elles, elles les lisent toutes, dans l'ordre, sans en sauter une seule. C'est leur force. Et leur faiblesse.",
      demande: "Crée l'index <code>idx_sceau</code> sur la colonne <code>sceau</code> de la table <code>ARCHIVE</code>.",
      tables: "ARCHIVE (idPage, sceau, abimee, remarque)",
      solution: "CREATE INDEX idx_sceau ON ARCHIVE(sceau);",
      voir: "SELECT l.name AS \"index\", c.name AS colonne FROM pragma_index_list('ARCHIVE') l JOIN pragma_index_info(l.name) c WHERE l.origin = 'c';",
      attendu: { colonnes: ["index", "colonne"], lignes: [["idx_sceau", "sceau"]] },
      faux: [
        { t: "CREATE INDEX idx_sceau ON ARCHIVE(idPage);", non: "Tu viens de tracer un chemin qui existait déjà. C'est la colonne du sceau qu'il faut suivre." },
        { t: "CREATE INDEX idx_sceau ON sceau;" },
        { t: "CREATE INDEX ON ARCHIVE(sceau);" },
        { t: "CREATE INDEX sceau ON ARCHIVE(idx_sceau);" }
      ],
      indices: [
        "On crée un index comme on crée une table, avec le même premier mot.",
        "Il faut lui donner un nom, puis dire sur quelle table et sur quelle colonne.",
        "<code>CREATE INDEX</code>, son nom, <code>ON</code>, la table, et la colonne entre parenthèses."
      ],
      reussite: "Un fil de lumière jaillit de l'encre, court le long des rayons, plonge, tourne, et s'arrête net : page 3 417. Tu n'as pas lu une page. Tu as suivi le fil.",
      trouve: "L'index mène droit à la page 3 417."
    },
    {
      type: "requete",
      recit: "Mais où est-elle rangée, cette page ? Ici, tout est classé par siècle, et dans chaque siècle, par allée. Toujours dans cet ordre. Tison court devant, la flamme au museau, et lit les plaques.",
      demande: "Crée sur <code>RAYON</code> l'index <code>idx_chemin</code>, qui suit d'abord <code>siecle</code>, puis <code>allee</code>.",
      tables: "RAYON (idRayon, siecle, allee, echelle)",
      solution: "CREATE INDEX idx_chemin ON RAYON(siecle, allee);",
      voir: "SELECT l.name AS \"index\", c.seqno + 1 AS rang, c.name AS colonne FROM pragma_index_list('RAYON') l JOIN pragma_index_info(l.name) c WHERE l.origin = 'c' ORDER BY c.seqno;",
      attendu: { colonnes: ["index", "rang", "colonne"], lignes: [["idx_chemin", 1, "siecle"], ["idx_chemin", 2, "allee"]] },
      faux: [
        { t: "CREATE INDEX idx_chemin ON RAYON(allee, siecle);", non: "Par allée d'abord ? Te voilà à traverser tous les siècles à chaque virage. L'ordre des colonnes compte." },
        { t: "CREATE INDEX idx_chemin ON RAYON(siecle);", non: "Le bon siècle ! Il y a cent allées dedans. Ajoute la deuxième colonne." },
        { t: "CREATE INDEX idx_chemin ON RAYON(siecle), RAYON(allee);" }
      ],
      indices: [
        "Un seul index peut suivre deux colonnes.",
        "Les deux se mettent dans la même paire de parenthèses, avec une virgule.",
        "La première colonne est celle qui guide : ici, le siècle."
      ],
      reussite: "Douzième siècle, neuvième allée. Une échelle, vingt barreaux, et au bout de tes doigts, un registre mince, scellé d'une braise de cire rouge. Encore tiède.",
      trouve: "Un index peut suivre deux colonnes, et leur ordre compte."
    },
    {
      type: "requete",
      recit: "Au moment où tu la tires du rayon, d'autres pages tombent autour de toi. Toutes pareilles, toutes scellées d'une braise. Des fausses ! Les phalènes les fabriquent à mesure, pour noyer la vraie.",
      demande: "Crée sur <code>TROUVAILLE</code> l'index <code>idx_vraie</code>, qui interdit que deux pages aient le même <code>sceau</code>.",
      tables: "TROUVAILLE (idPage, sceau)",
      solution: "CREATE UNIQUE INDEX idx_vraie ON TROUVAILLE(sceau);",
      ensuite: {
        titre: "Ce qui tombe des rayons",
        ordres: [
          { nom: "une fausse page, sceau « braise »", t: "INSERT INTO TROUVAILLE VALUES (9001, 'braise');" },
          { nom: "une autre fausse page, sceau « braise »", t: "INSERT INTO TROUVAILLE VALUES (9002, 'braise');" },
          { nom: "une vraie vieille page, sceau « hibou »", t: "INSERT INTO TROUVAILLE VALUES (77, 'hibou');" }
        ]
      },
      voir: "SELECT idPage, sceau FROM TROUVAILLE;",
      attendu: { colonnes: ["idPage", "sceau"], lignes: [[3417, "braise"], [12, "lune"], [408, "corbeau"], [77, "hibou"]] },
      faux: [
        { t: "CREATE INDEX idx_vraie ON TROUVAILLE(sceau);", non: "Les fausses pages sont entrées ! Rien n'interdit encore à deux pages d'avoir le même sceau. Il manque un mot, ou tu surveilles la mauvaise colonne." },
        { t: "CREATE INDEX UNIQUE idx_vraie ON TROUVAILLE(sceau);" }
      ],
      indices: [
        "Un index ordinaire accélère. Celui-ci doit aussi refuser les doublons.",
        "Tu connais ce mot depuis le coffre de Tison : jamais deux fois la même valeur.",
        "Il se glisse entre <code>CREATE</code> et <code>INDEX</code>."
      ],
      reussite: "Les copies tombent en cendres avant de toucher le sol. Il n'en reste qu'une, la vraie. Anselme approche la lampe. « Ici, de ma main, j'écris mon nom », lit-il. Et juste en dessous…"
    }
  ],
  fin: "Huit petits trous. Huit lettres, bues l'une après l'autre. Elles étaient passées avant vous. La grande sœur caresse le papier du bout du doigt, là où fut son nom. Elle ne tremble pas. On dirait qu'elle le savait déjà. C'est Anselme qui pleure, sans bruit, dans sa barbe.",
  acquis: "Tu sais poser un index là où il sert, sur une ou deux colonnes, et interdire les doublons.",
  suite: "Un nom de huit lettres, et plus aucune trace écrite. Restent les mémoires. Pour les fouiller, il faut du temps. Et pour gagner du temps, de la fumée : celle des cent dragons du refuge. Il faut les ramener, tous, cette nuit. Mais si les phalènes frappent au milieu du voyage ?"
};
