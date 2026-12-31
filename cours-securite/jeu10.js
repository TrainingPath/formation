/* Leçon 10 — « Dragon méchant », épisode 10 : hacher, chiffrer ou ne pas garder ; la clé collée sur la boîte ; purger ; une sauvegarde chiffrée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "On ne sait jamais",
  decor: "frousse-archives",
  decorFin: "frousse-plage",
  avant: "Le roi Hubert d'À-Côté collectionne les petits pays. Il les colle dans un album. Il lui en manque deux.",
  debut: "Vendredi. Les archives, au fond de la cave. Cent ans de papiers. Les mots de passe de 1950. Le carnet de santé de Tison. Les factures des clous. Et des caisses, des caisses entières de vieilles feuilles, avec cinq fils et des petites boules dessus. La régente garde tout. « On ne sait jamais », dit-elle.",
  but: "Décider, pour chaque papier, s'il faut le hacher, le chiffrer, ou s'en passer.",
  base: `
    CREATE TABLE factures (numero INTEGER, le TEXT, quoi TEXT);
    INSERT INTO factures VALUES (1, '1928-04-05', 'un porte-voix, très grand'), (2, '1950-11-02', 'peinture verte, six pots'), (3, '2019-06-14', 'toile, quarante mètres'), (4, '2027-12-31', 'clous, douze kilos'), (5, '2028-01-01', 'un gâteau'), (6, '2028-03-20', 'un tuyau neuf');`,
  etapes: [
    {
      type: "ordonner",
      recit: "« Tout au coffre ! » dit la régente. Non. Un papier qu'on ne relit jamais, un papier qu'on relit, et un papier qu'on n'aurait jamais dû prendre, cela ne se range pas au même endroit.",
      demande: "Range : d'abord ce qu'on hache, puis ce qu'on chiffre, puis ce qu'on ne garde pas du tout.",
      morceaux: ["Les mots de passe", "Le carnet de santé de Tison, que le docteur doit relire", "Les numéros de carte des visiteurs, notés « au cas où »"],
      indices: [
        "Ce qu'on vérifie sans le relire : une empreinte suffit.",
        "Ce qu'on doit relire : un coffre, et une clé.",
        "Une carte, c'est l'affaire de celui qui encaisse. Pas la nôtre."
      ],
      reussite: "« Il a eu la rougeole ? » dit Fumiste, en passant. On chiffre le carnet. Et l'on brûle les cartes. La régente se cache les yeux. Elle regarde quand même entre ses doigts.",
      trouve: "Hacher ce qu'on vérifie, chiffrer ce qu'on relit. Le reste, le plus sûr est de ne pas l'avoir."
    },
    {
      type: "toucher",
      recit: "Il y a aussi les sauvegardes : une copie de tout, chaque dimanche. Maître Fumiste les a chiffrées, tout seul. Il en est très fier. Et pour ne jamais perdre la clé, il l'a collée sur la boîte.",
      demande: "Que vaut cette sauvegarde ?",
      choix: [
        { t: "Autant qu'une sauvegarde pas chiffrée du tout", oui: true },
        { t: "Beaucoup : il faut déjà avoir la clé", non: "On l'a. Elle est là, avec un joli ruban." },
        { t: "La moitié : on perd un peu de temps à l'ouvrir", non: "Le temps de tourner une clé. Compte trois secondes." },
        { t: "Rien : il aurait fallu la hacher", non: "Alors on n'aurait jamais pu la relire. C'est embêtant, pour une sauvegarde." }
      ],
      indices: [
        "Que trouve celui qui emporte la boîte ?",
        "Chiffrer déplace le secret : ce n'est plus la boîte qu'on garde, c'est la clé.",
        "Une clé posée à côté du coffre, c'est un coffre ouvert."
      ],
      reussite: "On décolle la clé. Elle ira dormir ailleurs, loin des boîtes. « Mais comment je me souviendrai où ? » dit Fumiste. C'est exactement la question que se poserait un voleur.",
      trouve: "Une sauvegarde chiffrée, avec sa clé à côté, est une sauvegarde en clair."
    },
    {
      type: "requete",
      recit: "Les factures, à présent. La toile, les clous, la peinture verte. Elles nous ont fait assez de mal, mardi. La régente en tient une à deux mains. On la lui prend, un doigt après l'autre.",
      demande: "Efface de <code>factures</code> tout ce qui date d'avant le 1er janvier 2028.",
      tables: "factures (numero, le, quoi)",
      solution: "DELETE FROM factures WHERE le < '2028-01-01'",
      voir: "SELECT le, quoi FROM factures ORDER BY le",
      attendu: { colonnes: ["le", "quoi"], lignes: [["2028-01-01", "un gâteau"], ["2028-03-20", "un tuyau neuf"]] },
      faux: [
        { t: "DELETE FROM factures", non: "Tout ? Même le gâteau ? On t'a demandé celles d'avant." },
        { t: "DELETE FROM factures WHERE le <= '2028-01-01'", non: "Le gâteau est du 1er janvier. Avant, c'est <em>avant</em>." },
        { t: "DELETE FROM factures WHERE le > '2028-01-01'", non: "Il reste les clous, et la toile. Et il n'y a plus de tuyau." }
      ],
      indices: [
        "Pour effacer des lignes : <code>DELETE FROM</code>, puis une condition.",
        "Écrites ainsi, l'année d'abord, les dates se comparent comme des mots.",
        "Avant : le signe « plus petit que ». Et la date entre apostrophes."
      ],
      reussite: "Il reste un gâteau, et un tuyau. Cent ans de clous s'en vont en fumée. En belle fumée, d'ailleurs : Maître Fumiste s'en charge. En face, les tambours jouent un peu plus vite.",
      trouve: "Purger : une donnée qu'on n'a plus ne fuit pas, et ne se vole pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dimanche, il faudra refaire une sauvegarde. Une bonne. On exporte la base <code>tour</code> avec <code>mysqldump</code>, et l'on passe le tout à <code>gpg</code>, sans jamais rien poser en clair sur la table. La clé qui ouvre est chez <code>fumiste</code>. Loin.",
      demande: "Écris la commande : exporter, chiffrer pour <code>fumiste</code>, et ranger dans <code>tour.sql.gpg</code>.",
      montre: ["@"],
      reponses: ["mysqldump tour | gpg --encrypt --recipient fumiste > tour.sql.gpg"],
      faux: [
        { t: "mysqldump tour > tour.sql.gpg", non: "Il s'appelle <code>.gpg</code>, mais c'est un nom. Dedans, tout est en clair." },
        { t: "gpg --encrypt --recipient fumiste > tour.sql.gpg", non: "Chiffrer quoi ? Personne ne lui a rien donné. Il attend." },
        { t: "mysqldump tour > tour.sql | gpg --encrypt --recipient fumiste > tour.sql.gpg", non: "La base entière est restée sur la table, en clair, dans <code>tour.sql</code>. Et l'autre fichier est vide." }
      ],
      preuve: { lang: "atelier", dans: ["# terminal", "export GNUPGHOME=$PWD/cles; mkdir -m 700 cles; gpg --batch --quiet --passphrase \"\" --quick-generate-key fumiste rsa2048 encrypt never 2> /dev/null; echo always-trust > cles/gpg.conf", "base=tour_$$; mysql -e \"CREATE DATABASE $base; CREATE TABLE $base.factures (quoi VARCHAR(40)); INSERT INTO $base.factures VALUES ('un tuyau neuf')\"", "mysqldump() { command mysqldump \"$base\"; }", "{", "@", "} < /dev/null", "mysql -e \"DROP DATABASE $base\"", "grep -q \"tuyau neuf\" tour.sql.gpg && echo \"on lit tout\" || echo \"on ne lit rien\"", "gpg --quiet --decrypt tour.sql.gpg 2> /dev/null | grep -c \"tuyau neuf\""], sortie: "on ne lit rien\n1" },
      indices: [
        "Deux outils, reliés par un tube : <code>|</code>.",
        "Le second reçoit <code>--encrypt</code>, puis pour qui : <code>--recipient</code>.",
        "Et le résultat part dans un fichier : <code>></code>."
      ],
      reussite: "Dans la boîte, il n'y a plus que du charabia. Fumiste lit la première ligne à voix haute, avec beaucoup d'expression. « On dirait le mode d'emploi du rugissement », dit Tison."
    }
  ],
  fin: "Il reste les cartes postales. Une par an, depuis cent ans. Toujours la même plage, avec un parasol. Et derrière : <em>« Il reste des places au premier rang. »</em> Pas de signature. « De la réclame, dit la régente. On jette. » Tison en garde une. Il aime bien la plage.",
  acquis: "Tu sais choisir entre hacher, chiffrer et jeter, et sauvegarder sans rien laisser traîner.",
  suite: "La chiffonnière est passée prendre les vieux papiers. Elle a emporté les feuilles à cinq fils. Toutes les caisses. Elle avait l'air émue. Et à la place, le lendemain matin, devant la porte, il y a une autre caisse. Très grande. Avec un ruban, et une étiquette : FROMAGE."
};
