/* Leçon 13 — « Le Registre », épisode 13 : empiler deux résultats, garder ce qui est commun ou ce qui manque.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "Une page sur deux",
  decor: "refuge",
  avant: "Dans une grotte, la Main grise protège des dragons oubliés. Elle n'a plus de voix. Elle te tend un journal dont une page sur deux a été arrachée.",
  debut: "La neige bouche l'entrée. Dehors, le vent. Dedans, le feu. Isaure sort de la poche de sa cape une liasse de vieilles pages, toutes molles d'avoir été relues. « Je les ai depuis vingt ans. Je ne connais pas cette écriture. » La Main grise, elle, la reconnaît. Elle se met à trembler.",
  but: "Réunis les deux moitiés du journal, et découvre ce qui s'est passé cette nuit-là.",
  base: `
    CREATE TABLE PAGE_GRISE (jour INT, texte TEXT);
    INSERT INTO PAGE_GRISE VALUES (5, 'Au printemps, elle sera magicienne. Je lui brode une cape.'), (1, 'Mon dragon ne laisse approcher personne.'), (3, 'Elle écrit déjà mieux que moi. Je ne le lui dirai pas.');
    CREATE TABLE PAGE_ISAURE (jour INT, texte TEXT);
    INSERT INTO PAGE_ISAURE VALUES (6, 'Demain, ma petite sœur touchera le registre.'), (2, 'Sauf elle. Elle dort entre ses pattes, de l''encre sur le nez.'), (4, 'Chaque soir, le thé, toutes les deux.');
    CREATE TABLE REVE (nom TEXT);
    INSERT INTO REVE VALUES ('Philomène'), ('Isaure'), ('Barnabé'), ('Tison');
    CREATE TABLE OBJET (nom TEXT);
    INSERT INTO OBJET VALUES ('Tison'), ('Cendrelune'), ('Isaure');
    CREATE TABLE THE_GRIS (soir TEXT);
    INSERT INTO THE_GRIS VALUES ('1203-03-17'), ('1203-03-18'), ('1203-03-19'), ('1203-03-20'), ('1203-03-21');
    CREATE TABLE THE_ISAURE (soir TEXT);
    INSERT INTO THE_ISAURE VALUES ('1203-03-20'), ('1203-03-19'), ('1203-03-18'), ('1203-03-17');
    CREATE TABLE RECIT (heure TEXT, texte TEXT, auteur TEXT);
    INSERT INTO RECIT VALUES ('23:36', 'Un grand froid. Ma plume tombe.', NULL), ('23:20', 'Une ligne est tachée. Elle veut l''effacer, toute seule.', NULL), ('23:59', 'Elle monte me voir. Elle me demande qui je suis.', NULL);
    CREATE TABLE COMMANDE (heure TEXT, ordre TEXT, auteur TEXT);
    INSERT INTO COMMANDE VALUES ('23:48', 'INSERT : sept noms, écrits de mémoire', 'Isaure'), ('23:31', 'SELECT * FROM MAGE;', 'Isaure'), ('23:35', 'DELETE FROM MAGE;', 'Isaure');`,
  etapes: [
    {
      type: "requete",
      recit: "Deux tas de pages, étalés devant le feu. Isolées, elles ne veulent rien dire. La Main grise pose un doigt sur la première, puis sur une page de l'autre tas. L'une après l'autre.",
      demande: "Empile toutes les pages des deux tables (le jour, puis le texte), et range le tout par jour.",
      tables: "PAGE_GRISE (jour, texte), PAGE_ISAURE (jour, texte)",
      solution: "SELECT jour, texte FROM PAGE_GRISE\nUNION ALL\nSELECT jour, texte FROM PAGE_ISAURE\nORDER BY jour;",
      trie: true,
      attendu: { colonnes: ["jour", "texte"], lignes: [[1, "Mon dragon ne laisse approcher personne."], [2, "Sauf elle. Elle dort entre ses pattes, de l'encre sur le nez."], [3, "Elle écrit déjà mieux que moi. Je ne le lui dirai pas."], [4, "Chaque soir, le thé, toutes les deux."], [5, "Au printemps, elle sera magicienne. Je lui brode une cape."], [6, "Demain, ma petite sœur touchera le registre."]] },
      faux: [
        { t: "SELECT jour, texte FROM PAGE_GRISE UNION ALL SELECT jour, texte FROM PAGE_ISAURE;", non: "Toutes les pages y sont, mais en deux paquets. Range-les par jour, et l'histoire se lira." },
        { t: "SELECT jour, texte FROM PAGE_GRISE ORDER BY jour UNION ALL SELECT jour, texte FROM PAGE_ISAURE;" },
        { t: "SELECT texte FROM PAGE_GRISE UNION ALL SELECT jour, texte FROM PAGE_ISAURE;" },
        { t: "SELECT jour, texte FROM PAGE_GRISE ORDER BY jour;" }
      ],
      indices: [
        "Deux ordres complets, l'un sous l'autre, et un mot entre les deux pour les empiler.",
        "Ce mot, c'est <code>UNION</code>. Avec <code>ALL</code>, il garde absolument tout.",
        "Le tri ne s'écrit qu'une fois, tout à la fin, et vaut pour la pile entière."
      ],
      reussite: "« Ma petite sœur. » Isaure relit la ligne, puis regarde sa cape, les points minuscules le long du col. Elle n'a jamais su qui l'avait brodée.",
      trouve: "La Main grise est la grande sœur d'Isaure."
    },
    {
      type: "requete",
      recit: "La Main grise montre son visage, puis l'horizon. « Elle demande si quelqu'un se souvient d'elle », traduit Tison. Certains en rêvent encore. D'autres ont gardé un objet, sans savoir pourquoi.",
      demande: "Affiche ceux qui en rêvent ou qui ont gardé un objet, chacun <strong>une seule fois</strong>.",
      tables: "REVE (nom), OBJET (nom)",
      solution: "SELECT nom FROM REVE\nUNION\nSELECT nom FROM OBJET;",
      attendu: { colonnes: ["nom"], lignes: [["Barnabé"], ["Cendrelune"], ["Isaure"], ["Philomène"], ["Tison"]] },
      faux: [
        { t: "SELECT nom FROM REVE UNION ALL SELECT nom FROM OBJET;", non: "Isaure et Tison y sont deux fois : une pour le rêve, une pour l'objet. Sans <code>ALL</code>, les doublons disparaissent." },
        { t: "SELECT nom FROM REVE INTERSECT SELECT nom FROM OBJET;", non: "Ceux-là sont dans les deux listes à la fois. On veut aussi ceux d'une seule." },
        { t: "SELECT nom FROM REVE;", non: "Et ceux qui ont gardé un objet ? Il faut les deux listes." }
      ],
      indices: [
        "Encore une pile de deux listes, mais sans répétition.",
        "Le mot qui empile sait aussi retirer les doublons. Il suffit d'en écrire moins.",
        "<code>UNION</code> tout court garde chaque ligne une seule fois."
      ],
      reussite: "Cinq noms. Cinq qui ne l'ont pas tout à fait perdue. Elle les lit en suivant du doigt, lentement. Puis elle recommence.",
      trouve: "Cinq personnes gardent encore quelque chose d'elle, sans le savoir."
    },
    {
      type: "requete",
      recit: "« Chaque soir, le thé, toutes les deux. » Elles le notaient chacune de leur côté. Isaure tourne les pages de son carnet, et compare. Un soir manque dans le sien. Un seul.",
      demande: "Affiche le soir qui est dans <code>THE_GRIS</code>, mais pas dans <code>THE_ISAURE</code>.",
      tables: "THE_GRIS (soir), THE_ISAURE (soir)",
      solution: "SELECT soir FROM THE_GRIS\nEXCEPT\nSELECT soir FROM THE_ISAURE;",
      attendu: { colonnes: ["soir"], lignes: [["1203-03-21"]] },
      faux: [
        { t: "SELECT soir FROM THE_ISAURE EXCEPT SELECT soir FROM THE_GRIS;", non: "Rien. Isaure n'a noté aucun soir de plus que sa sœur. Inverse les deux listes." },
        { t: "SELECT soir FROM THE_GRIS INTERSECT SELECT soir FROM THE_ISAURE;", non: "Ce sont les soirs notés par les deux. On cherche celui qui manque." },
        { t: "SELECT soir FROM THE_GRIS UNION SELECT soir FROM THE_ISAURE;", non: "Tous les soirs, empilés. Il faut retirer de la première liste ceux de la deuxième." }
      ],
      indices: [
        "Il faut prendre une liste, et en retirer tout ce qui est dans l'autre.",
        "Un mot veut dire « sauf », en anglais. Il se place entre les deux ordres.",
        "<code>EXCEPT</code>. La première liste est celle où il y a un soir de trop."
      ],
      reussite: "Le 21 mars 1203. Le premier soir du printemps. Isaure ferme les yeux. « C'est le jour où je suis devenue magicienne. Je ne me souviens de rien d'autre. »",
      trouve: "Le soir oublié : le 21 mars 1203."
    },
    {
      type: "requete",
      recit: "De ce soir-là, il reste deux traces : le récit de la grande sœur, et les commandes que le registre a notées, minute par minute. Le feu craque. Personne n'ose respirer.",
      demande: "Empile les deux tables, trois colonnes chacune : l'heure, ce qui s'est passé, l'auteur. Range par heure.",
      tables: "RECIT (heure, texte, auteur), COMMANDE (heure, ordre, auteur)",
      solution: "SELECT heure, texte, auteur FROM RECIT\nUNION ALL\nSELECT heure, ordre, auteur FROM COMMANDE\nORDER BY heure;",
      trie: true,
      attendu: { colonnes: ["heure", "texte", "auteur"], lignes: [["23:20", "Une ligne est tachée. Elle veut l'effacer, toute seule.", null], ["23:31", "SELECT * FROM MAGE;", "Isaure"], ["23:35", "DELETE FROM MAGE;", "Isaure"], ["23:36", "Un grand froid. Ma plume tombe.", null], ["23:48", "INSERT : sept noms, écrits de mémoire", "Isaure"], ["23:59", "Elle monte me voir. Elle me demande qui je suis.", null]] },
      faux: [
        { t: "SELECT heure, texte, auteur FROM RECIT UNION ALL SELECT heure, ordre, auteur FROM COMMANDE;", non: "Tout est là, mais les heures sont mélangées. Range la pile, et lis de haut en bas." },
        { t: "SELECT heure, texte, auteur FROM RECIT UNION ALL SELECT heure, texte, auteur FROM COMMANDE;" },
        { t: "SELECT heure, texte FROM RECIT UNION ALL SELECT heure, ordre FROM COMMANDE ORDER BY heure;", non: "Il manque l'auteur. C'est lui que tout le monde attend." },
        { t: "SELECT heure, texte, auteur FROM RECIT UNION ALL SELECT heure, auteur, ordre FROM COMMANDE ORDER BY heure;", non: "Les colonnes s'empilent par leur place : ici, un nom tombe au milieu des événements. Remets-les dans le même ordre." }
      ],
      indices: [
        "La même pile que pour le journal, avec trois colonnes de chaque côté.",
        "Dans la deuxième table, ce qui s'est passé s'appelle <code>ordre</code>. Seule la place des colonnes compte.",
        "Deux <code>SELECT</code> de trois colonnes, <code>UNION ALL</code> au milieu, un seul tri à la fin."
      ],
      reussite: "23 h 35. <code>DELETE FROM MAGE;</code> Isaure lit l'ordre. Puis l'auteur. Elle relit l'auteur. La feuille lui glisse des mains."
    }
  ],
  fin: "« Ce n'était pas un voleur, dit-elle. Ni un sort, ni les phalènes. C'était moi. » Sa voix n'est plus qu'un souffle. « Je t'ai effacée, je suis montée te voir, et je t'ai demandé qui tu étais. » La Main grise fait un pas vers elle. Dehors, la neige bruisse. Ce n'est pas la neige.",
  acquis: "Tu sais empiler deux résultats, retirer les doublons, et trouver ce qui manque à une liste.",
  suite: "Trois mots dans cet ordre, trois mots seulement, et huit magiciens rayés d'un coup. Isaure ne voulait effacer qu'une ligne tachée. Il manquait un mot. Lequel ? Il va falloir le trouver vite : les phalènes entrent, et c'est à toi, maintenant, d'écrire le même ordre."
};
