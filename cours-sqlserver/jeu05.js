/* Leçon 5 — « Où tombe la fièvre », épisode 5 : IS NULL, les classes [A-D] de LIKE, la casse ignorée, et deux conditions à la fois.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "Celle qui ne se plaint pas",
  decor: "fievre-margotin",
  decorFin: "fievre-carnets",
  moteur: "sqlserver",
  avant: "Un bol de soupe pour le lit 0, qui n'existe pas. Au matin, il était vide, et essuyé avec du pain. La ligne que personne ne compte n'est pas une erreur : c'est quelqu'un.",
  base: "CREATE TABLE PATIENT (idPatient INT PRIMARY KEY, nom NVARCHAR(40), lit INT, fievre SMALLINT NOT NULL, plainte NVARCHAR(60));\nINSERT INTO PATIENT VALUES (1, NULL, 0, 32767, NULL), (10961, N'Brisquard', 1, 0, N'mal partout, surtout ailleurs'), (10994, N'Pépite', 7, 4, N'on ne lui raconte pas assez d''histoires'), (10997, N'Grêlon', 9, 5, N'il fond'), (11002, N'Tubercule', 12, 2, NULL), (11003, N'Zinzolin', 3, 4, N'il s''excuse'), (11004, N'Bergamote', 5, 3, N'trop de sel'), (11005, N'Marmotin', 10, 3, N'le chandail gratte');\nCREATE TABLE GARDE (nom NVARCHAR(30), annee SMALLINT, note NVARCHAR(80));\nINSERT INTO GARDE VALUES (N'Aconit', 1931, N'Mes draps étaient déjà chauds.'), (N'Balsamine', 1958, N'Un petit vieux m''a demandé si ça allait. J''ai pleuré.'), (N'Cumin', 1979, N'CHAUD devant ! La neige a fondu sur le seuil, toute seule.'), (N'Dictame', 2003, N'Une tasse bien chaude sur mon bureau. Personne dans le couloir.'), (N'Églantier', 1944, N'(mangé par les souris)'), (N'Sauge', 2015, N'(mangé par les souris)');",
  debut: "On frappe. C'est Margotin, le marchand de bois, avec sa charrette. « Une bûche ? Un fagot ? — Non merci, dit la Doyenne. — Vingt ans que je passe, et jamais une bûche ! Mais vous vous chauffez à quoi ? » Elle referme la porte. ON NE DEMANDE RIEN. C'est vrai qu'il fait bon, ici.",
  but: "Lis la ligne que personne ne compte.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La Doyenne est couchée. Le registre est à toi. « Facile, dit Tison. On cherche là où le nom égale rien. » Tu l'écris comme il le dit. Le registre ne rend pas une ligne.",
      demande: "Quelle condition trouve la ligne sans nom ?",
      montre: ["SELECT idPatient, lit, fievre", "FROM PATIENT", "WHERE nom @;"],
      choix: [
        { t: "= NULL", non: "C'est la phrase de Tison. Une absence n'est égale à rien, pas même à une autre absence." },
        { t: "LIKE N'%'", non: "N'importe quel texte. Il rend tous les noms… de ceux qui en ont un." },
        { t: "= N''", non: "Un texte vide, c'est encore un texte. Ici, il n'y a pas de texte du tout." },
        { t: "IS NULL", oui: true }
      ],
      preuve: { lang: "sqlserver", sortie: "1 | 0 | 32767" },
      indices: [
        "On ne compare pas une absence : on la constate.",
        "Pas de signe égal.",
        "En anglais : « <em>est</em> », et non « égale »."
      ],
      reussite: "Lit 0, 32 767 degrés, et un numéro : le 1. Onze mille personnes ont suivi, mais celle-là est entrée la première. Avant tout le monde. Tison ne plaisante plus.",
      trouve: "<code>= NULL</code> ne trouve jamais rien. On écrit <code>IS NULL</code>, ou <code>IS NOT NULL</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Quelqu'un l'a forcément croisée, en cent ans. Les gardes de nuit d'avant toi ont laissé leurs carnets, rangés par nom. Hélas, les souris ont mangé tout ce qui vient après la lettre D.",
      demande: "Complète le motif, pour garder les noms qui commencent par une lettre de A à D.",
      montre: ["SELECT nom, annee", "FROM GARDE", "WHERE nom LIKE N'@%';"],
      reponses: ["[A-D]"],
      faux: [
        { t: "A-D", non: "Sans crochets, le registre cherche un nom qui commence par « A-D », avec son tiret. Drôle de prénom." },
        { t: "[AD]", non: "A ou D, et rien entre les deux. Balsamine et Cumin attendent toujours." },
        { t: "[^A-D]", non: "Le chapeau veut dire « hors de ». Voilà les carnets que les souris ont mangés." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "Un seul signe, choisi dans un ensemble.",
        "L'ensemble se met entre crochets.",
        "Un tiret relie la première lettre à la dernière."
      ],
      reussite: "Aconit, 1931. Balsamine, 1958. Cumin, 1979. Dictame, 2003. Quatre carnets en quatre écritures, et quatre personnes qui, comme toi, n'arrivaient pas à dormir.",
      trouve: "<code>[A-D]</code> : une lettre de l'ensemble. <code>[^A-D]</code> : une lettre qui n'y est pas."
    },
    {
      type: "requete",
      recit: "Tu lis d'une traite. Il ne se passe rien dans ces carnets : des tisanes, des rhumes, une chute de neige. Mais il y a un mot qui revient. Tu le vois partout, maintenant.",
      demande: "Montre <code>annee</code> et <code>note</code> des carnets dont la <code>note</code> contient <code>chaud</code>, où que ce soit.",
      tables: "GARDE (nom, annee, note)",
      solution: "SELECT annee, note\nFROM GARDE\nWHERE note LIKE N'%chaud%';",
      faux: [
        { t: "SELECT annee, note\nFROM GARDE\nWHERE note LIKE N'chaud%';", non: "Une seule note <em>commence</em> par là. Et le registre se moque des majuscules : « CHAUD » lui va très bien." },
        { t: "SELECT annee, note\nFROM GARDE\nWHERE note = N'chaud';", non: "Une note qui ne dirait que ce mot-là. Il faut un motif, avec de la place avant, et après." },
        { t: "SELECT annee, note\nFROM GARDE\nWHERE note LIKE %chaud%;", non: "Un motif est un texte comme un autre : il lui faut ses apostrophes." }
      ],
      indices: [
        "Un motif, et non une égalité.",
        "Un joker remplace n'importe quelle suite de signes, même vide.",
        "Il en faut un de chaque côté."
      ],
      reussite: "1931, 1979, 2003. Des draps, un seuil, une tasse. Soixante-douze ans d'écart, toujours la même chaleur, et jamais personne. « Un fantôme, dit Tison. Mais un fantôme <em>gentil</em>. » Il se cache quand même.",
      trouve: "<code>LIKE N'%mot%'</code> : le mot n'importe où. Les majuscules ne comptent pas."
    },
    {
      type: "requete",
      recit: "Dans le registre, il y a une colonne <code>plainte</code>. Chacun y a la sienne : le sel, le chandail, le plafond. Celle de Tubercule est vide, puisqu'il ne sait pas qu'il est malade. Il ne serait pas le seul ?",
      demande: "Trouve qui n'a <em>pas</em> de <code>plainte</code>, avec plus de 2 degrés de <code>fievre</code>. Montre <code>idPatient</code>, <code>lit</code> et <code>fievre</code>.",
      tables: "PATIENT (idPatient, nom, lit, fievre, plainte)",
      solution: "SELECT idPatient, lit, fievre\nFROM PATIENT\nWHERE plainte IS NULL AND fievre > 2;",
      faux: [
        { t: "SELECT idPatient, lit, fievre\nFROM PATIENT\nWHERE plainte IS NULL OR fievre > 2;", non: "Avec <code>OR</code>, une condition suffit : presque toute la salle est là. Il faut les deux à la fois." },
        { t: "SELECT idPatient, lit, fievre\nFROM PATIENT\nWHERE plainte = NULL AND fievre > 2;", non: "Voilà que tu parles comme Tison. Une absence n'est égale à rien." },
        { t: "SELECT idPatient, lit, fievre\nFROM PATIENT\nWHERE plainte IS NULL;", non: "Tubercule est dans la liste, avec ses deux degrés. Il manque la seconde condition." },
        { t: "SELECT idPatient, lit, fievre\nFROM PATIENT\nWHERE fievre > 2;", non: "Tous les fiévreux, et ils se plaignent très bien. Il manque la première condition." }
      ],
      indices: [
        "Deux conditions, et il faut les deux.",
        "La première constate une absence.",
        "La seconde compare un nombre."
      ],
      reussite: "Une ligne. Dans cette maison, tout le monde se plaint de quelque chose. Une seule personne n'a jamais rien dit, et c'est celle qui a le plus de fièvre."
    }
  ],
  fin: "« Qui ne se plaint pas n'a pas mal », dit la Doyenne, au petit déjeuner. Elle n'a pas l'air d'y croire. Elle regarde la plaque. Trente ans qu'elle ne pose pas de questions, parce que c'est écrit au-dessus de la porte. Ce matin, elle a l'air de trouver ça long.",
  acquis: "Tu sais trouver une absence, chercher un mot dans un texte, et exiger deux choses à la fois.",
  suite: "Chaque nuit, quelqu'un fait la ronde, une lanterne à la main, et borde les malades un par un. Ce soir, c'est ton tour. Cinq lits par page. À la dernière page, il ne devrait y avoir personne."
};
