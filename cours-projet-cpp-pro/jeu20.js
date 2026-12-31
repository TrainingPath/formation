/* Leçon 20 — « Un mont et une merveille », épisode 20 : une sauvegarde jamais relue, l'heure du planificateur, le vieux registre rechargé, copier puis relire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Le vieux registre",
  decor: "mont-couvertures",
  decorFin: "mont-aube",
  avant: "La montagne attend un petit. M. Mont l'avait presque dit.",
  debut: "Samedi. Quatre-vingt-quinze centimètres. « C'est pour cette nuit », dit M. Mont, une main sur la Marche. On a apporté toutes les couvertures du village. Il faudrait savoir comment cela se passe. « Mon arrière-grand-mère tenait un registre, dit Mme Merveille. On en fait une copie chaque nuit. Enfin… il paraît. »",
  but: "Relire une sauvegarde avant d'en avoir besoin, et savoir revenir en arrière.",
  moteur: "mysql",
  base: "CREATE TABLE contrat (id INT PRIMARY KEY, annee INT NOT NULL, lieu VARCHAR(50) NOT NULL, mont VARCHAR(50) NOT NULL, merveille VARCHAR(50) NOT NULL);\nINSERT INTO contrat VALUES (1, 1902, 'Les Trois-Bosses', 'trois, rendus', 'trois collines'), (2, 1891, 'Côte-Douce', 'un, rendu', 'une colline'), (3, 1913, 'Haut-Perché', 'un, rendu', 'une colline'), (4, 1897, 'Bellevue-d''en-Haut', 'un, rendu', 'une colline'), (5, 1908, 'Montagnette', 'un, rendu', 'une petite colline');",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une copie par nuit, depuis dix ans, bien rangées par date. Tu ouvres celle d'hier. Un jour, le mot de passe a changé. Depuis, <code>mysqldump</code> proteste, chaque nuit, dans le vide, et n'écrit rien. Mais un fichier naît quand même.",
      demande: "Combien de lignes contient-il ? Qu'affiche la dernière commande ?",
      montre: ["# chaque nuit, sans témoin", "mysqldump --user=caisse --password=perime monts > nuit.sql 2> /dev/null || true", "", "# ce soir, pour la première fois", "wc -l < nuit.sql"],
      reponses: ["0"],
      faux: [
        { t: "1", non: "Même pas la plainte : on l'a jetée, avec <code>2&gt; /dev/null</code>. Il ne reste vraiment rien." },
        { t: "3650", non: "Il y a bien dix ans de fichiers. Regarde ce qu'il y a dans un seul." }
      ],
      preuve: { lang: "bash" },
      indices: [
        "La flèche crée le fichier, avant même que la commande commence.",
        "Puis la commande échoue. Qu'a-t-elle eu le temps d'écrire ?",
        "<code>wc -l</code> compte les lignes. Il n'y en a pas."
      ],
      reussite: "Zéro. Dix ans de copies, bien alignées, et pas un mot dedans. Mme Merveille s'assied. Il reste le vrai registre, en papier, sous l'armoire. Tison souffle la poussière. Et éternue.",
      trouve: "Une sauvegarde qu'on n'a jamais relue n'existe pas."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Désormais, on fera bien les choses. Le planificateur lit cinq cases, avant la commande : la minute, l'heure, le jour du mois, le mois, le jour de la semaine. Une étoile veut dire : « n'importe lequel ».",
      demande: "À quelle heure part la copie ? Écris-la comme ceci : <code>14 h 05</code>.",
      montre: ["30 3 * * *  /opt/monts/copier.sh"],
      reponses: ["3 h 30"],
      faux: [
        { t: "30 h 3", non: "Trente heures ? La minute est dans la première case, l'heure dans la seconde." },
        { t: "0 h 30", non: "Le 30, c'est la minute. Le 3 aussi dit quelque chose." },
        { t: "3 h 00", non: "L'heure est bonne. Regarde la première case." }
      ],
      preuve: { lang: "bash", dans: ["cat > planning <<'FIN'", "@", "FIN", "read -r minute heure reste < planning", "printf '%s h %02d\\n' \"$heure\" \"$minute\""] },
      indices: [
        "Première case, les minutes. Deuxième case, les heures.",
        "Les trois étoiles : tous les jours, tous les mois.",
        "Trois heures, et une demie."
      ],
      reussite: "Trois heures et demie, quand tout le monde dort. Et le lundi, on recharge la copie ailleurs, pour voir. On ne la croira plus jamais sur parole.",
      trouve: "Cinq cases : minute, heure, jour, mois, jour de la semaine."
    },
    {
      type: "requete",
      recit: "On a recopié le vieux registre, à quatre mains, dans une base d'essai. Une ligne par contrat : l'année, le lieu, le mont. Et une dernière colonne, à l'encre passée : <code>merveille</code>. « Elle y croyait vraiment », soupire Mme Merveille.",
      demande: "Affiche <code>lieu</code> et <code>merveille</code> pour chaque contrat, du plus ancien au plus récent (<code>annee</code>).",
      tables: "contrat (id, annee, lieu, mont, merveille)",
      solution: "SELECT lieu, merveille FROM contrat ORDER BY annee;",
      trie: true,
      faux: [
        { t: "SELECT lieu, merveille FROM contrat;", non: "Tout y est, mais dans le désordre où on l'a recopié. Range par année." },
        { t: "SELECT lieu, merveille FROM contrat ORDER BY annee DESC;", non: "Tu commences par la fin. On veut le plus ancien d'abord." },
        { t: "SELECT lieu, mont FROM contrat ORDER BY annee;", non: "Les monts, on sait : ils sont tous rendus. C'est l'autre colonne qu'on regarde." }
      ],
      indices: [
        "Deux colonnes, une seule table, toutes les lignes.",
        "« Du plus ancien au plus récent » : on range, dans l'ordre naturel.",
        "<code>ORDER BY</code>, et la colonne de l'année."
      ],
      reussite: "« <em>Une colline</em>, lit Mme Merveille. <em>Une colline. Trois</em> collines. » Un mont, rendu. Une merveille, restée. Ce n'était pas une formule. C'était un bon de livraison. « Toutes les collines du monde… » dit-elle.",
      trouve: "« Un mont et une merveille » : le mont repart, la merveille reste."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« C'est quoi, une colline ? » demande Colline. Les grands se regardent. Personne ne sait. « Attends demain », dit M. Mont. Toi, tu refais la copie de cette nuit. Et cette fois, tu la relis aussitôt.",
      demande: "En deux lignes : copie la base <code>monts</code> dans <code>monts.sql</code> ; puis recharge ce fichier dans la base <code>essai</code>.",
      montre: ["@", "mysql essai -e \"SELECT COUNT(*) FROM contrat\""],
      reponses: ["mysqldump monts > monts.sql\nmysql essai < monts.sql"],
      faux: [
        { t: "mysqldump monts > monts.sql\nmysql essai > monts.sql", non: "La seconde flèche va dans le mauvais sens. Tu viens d'effacer la copie que tu venais de faire." },
        { t: "mysqldump monts > monts.sql", non: "La copie est faite. Et c'est exactement ce qu'on croyait hier." },
        { t: "mysqldump monts > monts.sql\nmysqldump essai < monts.sql", non: "<code>mysqldump</code> fait sortir. Pour faire rentrer, c'est l'autre." }
      ],
      preuve: { lang: "bash", options: { seul: true }, dans: ["# copie.txt", "rien", "# terminal", "mysql -e \"DROP DATABASE IF EXISTS monts; DROP DATABASE IF EXISTS essai; CREATE DATABASE monts; CREATE DATABASE essai\"", "mysql monts -e \"CREATE TABLE contrat (id INT PRIMARY KEY, lieu VARCHAR(50)); INSERT INTO contrat VALUES (1, 'Côte-Douce'), (2, 'Montagnette'), (3, 'Plate-Couture')\"", "relire() {", "@", "}", "relire > sortie 2>&1 < /dev/null || true", "tail -1 sortie | grep -qx 3 && echo \"3 contrats, relus\" || echo \"rien à relire\"", "mysql -e \"DROP DATABASE monts; DROP DATABASE essai\""], sortie: "3 contrats, relus" },
      indices: [
        "Deux outils : l'un fait sortir, l'autre fait rentrer.",
        "Vers un fichier, la flèche part à droite. Depuis un fichier, elle revient à gauche.",
        "<code>mysqldump</code>, la base, la flèche, le fichier. Puis <code>mysql</code>, l'autre base, l'autre flèche."
      ],
      reussite: "Copié, et relu : le compte y est. Il est cinq heures du matin. Personne ne dort. Sous les couvertures, quelque chose pousse un petit soupir."
    }
  ],
  fin: "Six heures. La Marche se soulève, sans un bruit, comme une pâte qui lève. La mairie recule, poliment. Le pavé s'ouvre, l'herbe passe, et cela monte, rond, vert, tout fumant dans le froid. Vingt et un mètres. Tout en haut, sur la Marche, il y a Mme Niveau, en chemise de nuit.",
  acquis: "Tu sais qu'une copie se relit, qu'un vieux registre se recharge, et qu'il dit parfois la vérité.",
  suite: "« C'est plat, dit-elle, la bulle au milieu. Tout en haut, c'est plat. » Le soleil se lève. Et, sous leurs pieds : « …jour ? — Oui, dit Colline, qui pleure et qui rit. C'est ça, jour. » Elle touche l'herbe. « Monsieur Mont, c'est quoi ? — Ça, dit le géant, c'est une colline. »"
};
