/* Leçon 12 — « Le vingt et unième don », épisode 12 : une moitié de don, ROLLBACK, FOR UPDATE, tout ou rien.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Patatras",
  decor: "don-ficelles",
  decorFin: "don-canons",
  avant: "Les gens gentils et les gens drôles entrent chez elle, maintenant. Et, une nuit, un très grand œil à la fenêtre.",
  debut: "ELLE PERDRA TOUT. Chez elle, tout est donc attaché. Les gants, par une ficelle. Les livres, par une chaîne. Le lit, au mur. On a fait trois listes, au cas où l'on perdrait les deux premières. « J'ai quand même perdu une chaussette, dit Malice. — On a vidé la douve ! — J'avais les deux au même pied. »",
  but: "Écrire deux choses à la fois : les deux, ou aucune.",
  etapes: [
    {
      type: "ecrire",
      recit: "Page 12 : <em>Elle perdra tout.</em> Puis un blanc. Le don tenait en deux lignes. L'ancien programme a écrit la première. La bougie s'est éteinte. Maître Paraphe est allé se coucher.",
      demande: "Combien de lignes trouve-t-on dans la base, au matin ? En chiffres.",
      montre: ["mysql_query(c, \"INSERT INTO don VALUES\"", "               \" (12, 'Elle perdra tout')\");", "/* ici, la bougie s'éteint : la suite ne part pas */", "mysql_close(c);"],
      reponses: ["1"],
      faux: [
        { t: "0", non: "Envoyé tout seul, un ordre est définitif aussitôt. Il n'a pas attendu la suite." },
        { t: "2", non: "La seconde n'est jamais partie. Il faisait noir." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "int main(void) {", "MYSQL *c = ouvrir();", "@", "c = ouvrir();", "mysql_query(c, \"SELECT COUNT(*) FROM don\");", "MYSQL_RES *res = mysql_store_result(c);", "printf(\"%s\\n\", mysql_fetch_row(res)[0]);", "mysql_free_result(res);", "mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE don (parrain INT, texte VARCHAR(200));"], sortie: "1" },
      indices: [
        "Un ordre est parti. Quelqu'un a-t-il dit d'attendre la fin ?",
        "Sans rien préciser, chaque ordre compte dès qu'il arrive.",
        "La base a donc gardé ce qu'elle a reçu."
      ],
      reussite: "La moitié d'un don. Et rien, dans la base, ne dit qu'il en manque une. C'est le pire : une moitié a toujours l'air entière.",
      trouve: "Envoyé seul, un ordre est définitif tout de suite. On peut se retrouver avec une moitié."
    },
    {
      type: "ecrire",
      recit: "On apprend donc à la machine à faire les choses d'un seul coup. Si l'une des deux écritures rate, ROLLBACK : tout s'efface, comme si l'on n'avait rien dit. Tison a tapé la seconde. Avec ses pattes.",
      demande: "Combien de locations trouve-t-on dans la base ? En chiffres.",
      montre: ["mysql_query(c, \"START TRANSACTION\");", "mysql_query(c, \"INSERT INTO location VALUES (7)\");", "if (mysql_query(c, \"UPDATE meublle SET stock = 2\"))", "    mysql_query(c, \"ROLLBACK\");", "else", "    mysql_query(c, \"COMMIT\");"],
      reponses: ["0", "zéro", "aucune"],
      faux: [
        { t: "1", non: "Elle a été écrite, oui. Mais lis bien le nom de la seconde table. Que se passe-t-il ensuite ?" },
        { t: "2", non: "Le 2, c'est le stock. On te demande les locations." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "int main(void) {", "MYSQL *c = ouvrir();", "@", "mysql_query(c, \"SELECT COUNT(*) FROM location\");", "MYSQL_RES *res = mysql_store_result(c);", "printf(\"%s\\n\", mysql_fetch_row(res)[0]);", "mysql_free_result(res);", "mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE meuble (id INT, stock INT);", "CREATE TABLE location (meuble_id INT);", "INSERT INTO meuble VALUES (7, 3);"], sortie: "0" },
      indices: [
        "Relis le nom de la table, dans la troisième ligne.",
        "La base refuse, et <code>mysql_query</code> le dit.",
        "Et alors, on efface tout ce qui s'est passé depuis le début."
      ],
      reussite: "La table « meublle » n'existe pas. La seconde écriture rate, et la première s'efface avec elle. Tout, ou rien. On dit : <em>atomique</em>, qui ne se coupe pas.",
      trouve: "START TRANSACTION, puis COMMIT ou ROLLBACK : tout, ou rien."
    },
    {
      type: "toucher", code: true,
      recit: "Il reste un carrosse. Deux clients le demandent, à la même seconde. Chacun regarde le stock, chacun lit 1, chacun repart content. Il faudrait que le premier qui regarde tienne la ligne, jusqu'à ce qu'il ait fini.",
      demande: "Que coller au bout de la requête ?",
      montre: ["const char *lire =", "    \"SELECT stock FROM meuble WHERE id = 7\"", "    @;"],
      choix: [
        { t: "\" LIMIT 1\"", non: "Une seule ligne ? Il n'y en avait déjà qu'une. Le second la lit aussi." },
        { t: "\" ORDER BY stock\"", non: "Trier un seul carrosse n'a jamais arrêté personne." },
        { t: "\" FOR UPDATE\"", oui: true },
        { t: "\" AND stock > 0\"", non: "Il en reste un, pour tous les deux. Ils le voient, tous les deux." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "int main(void) {", "MYSQL *un = ouvrir(), *deux = ouvrir();", "@", "mysql_query(deux, \"SET innodb_lock_wait_timeout = 1\");", "mysql_query(un, \"START TRANSACTION\");", "mysql_query(un, lire);", "mysql_free_result(mysql_store_result(un));", "mysql_query(deux, \"START TRANSACTION\");", "if (mysql_query(deux, lire)) printf(\"le second attend\\n\");", "else { mysql_free_result(mysql_store_result(deux)); printf(\"le second lit 1, lui aussi\\n\"); }", "mysql_close(un);", "mysql_close(deux);", "}", "// --- base.sql ---", "CREATE TABLE meuble (id INT PRIMARY KEY, stock INT);", "INSERT INTO meuble VALUES (7, 1);"], sortie: "le second attend" },
      indices: [
        "Le premier ne lit pas pour le plaisir. Il lit pour changer.",
        "Il faut le dire à la base, en deux mots.",
        "« Pour », et « mettre à jour », en anglais."
      ],
      reussite: "Le second attend derrière la ligne, une seconde à peine. Quand vient son tour, il lit 0. Il repart avec une brouette. « Elle roule mieux », dit-il.",
      trouve: "<code>SELECT … FOR UPDATE</code>, dans la transaction : celui qui lit tient la ligne."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le cirque Patatras veut louer les douze canons, dix jours, pour une parade. « Un canon, c'est dangereux, dit le roi. Louons. » Les douze, ou aucun : un cirque avec sept canons, c'est triste.",
      demande: "Si dao_inserer(c, uid, id, jours) ou dao_retirer(c, id, n) ne rend pas 0 : annule tout, puis rends ERR_DB.",
      montre: ["Code service_louer_lot(MYSQL *c, int uid, int id,", "                       int jours, int n) {", "    mysql_query(c, \"START TRANSACTION\");", "    @", "    mysql_query(c, \"COMMIT\");", "    return OK;", "}"],
      reponses: ["if (dao_inserer(c, uid, id, jours) != 0 || dao_retirer(c, id, n) != 0) {\n    mysql_query(c, \"ROLLBACK\");\n    return ERR_DB;\n}", "if (dao_inserer(c, uid, id, jours) || dao_retirer(c, id, n)) {\n    mysql_query(c, \"ROLLBACK\");\n    return ERR_DB;\n}", "if (dao_inserer(c, uid, id, jours) != 0) {\n    mysql_query(c, \"ROLLBACK\");\n    return ERR_DB;\n}\nif (dao_retirer(c, id, n) != 0) {\n    mysql_query(c, \"ROLLBACK\");\n    return ERR_DB;\n}"],
      faux: [
        { t: "if (dao_inserer(c, uid, id, jours) != 0 && dao_retirer(c, id, n) != 0) {\n    mysql_query(c, \"ROLLBACK\");\n    return ERR_DB;\n}", non: "Il faudrait que les deux ratent. Une seule suffit pour tout annuler." },
        { t: "if (dao_inserer(c, uid, id, jours) != 0 || dao_retirer(c, id, n) != 0) return ERR_DB;", non: "Tu pars en laissant la transaction ouverte. La location, elle, attend toujours qu'on décide. Efface d'abord." },
        { t: "if (dao_inserer(c, uid, id, jours) != 0 || dao_retirer(c, id, n) != 0) {\n    mysql_query(c, \"COMMIT\");\n    return ERR_DB;\n}", non: "Tu valides une moitié. C'est exactement ce qui est arrivé au douzième don." },
        { t: "if (dao_inserer(c, uid, id, jours) != 0 || dao_retirer(c, id, n) != 0) {\n    return ERR_DB;\n    mysql_query(c, \"ROLLBACK\");\n}", non: "Après <code>return</code>, on est déjà parti. La ligne suivante ne sert plus à rien." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "static int dao_inserer(MYSQL *c, int uid, int id, int jours) { char s[120]; snprintf(s, sizeof(s), \"INSERT INTO location VALUES (%d, %d, %d)\", uid, id, jours); return mysql_query(c, s); }", "static int dao_retirer(MYSQL *c, int id, int n) { char s[120]; snprintf(s, sizeof(s), \"UPDATE meuble SET stock = stock - %d WHERE id = %d AND stock >= %d\", n, id, n); return mysql_query(c, s) || mysql_affected_rows(c) != 1; }", "@", "static void compter(MYSQL *c) {", "    mysql_query(c, \"START TRANSACTION\");", "    mysql_query(c, \"SELECT stock, (SELECT COUNT(*) FROM location) FROM meuble\");", "    MYSQL_RES *res = mysql_store_result(c); MYSQL_ROW r = mysql_fetch_row(res);", "    printf(\"stock %s, locations %s\\n\", r[0], r[1]);", "    mysql_free_result(res); mysql_query(c, \"COMMIT\");", "}", "int main(void) {", "    MYSQL *c = ouvrir();", "    printf(\"%d\\n\", service_louer_lot(c, 3, 7, 10, 12)); compter(c);", "    printf(\"%d\\n\", service_louer_lot(c, 4, 7, 10, 12)); compter(c);", "    mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE meuble (id INT PRIMARY KEY, stock INT);", "CREATE TABLE location (utilisateur_id INT, meuble_id INT, jours INT);", "INSERT INTO meuble VALUES (7, 12);"], sortie: "0\nstock 0, locations 1\n4\nstock 0, locations 1" },
      indices: [
        "Un seul <code>if</code>, deux appels, et entre les deux : « ou ».",
        "Dans les accolades, deux gestes. L'ordre compte.",
        "Effacer d'abord, avec <code>mysql_query</code>. Partir ensuite."
      ],
      reussite: "Douze sur douze. Le contrat est signé, la caisse est pleine, et le stock dit zéro. « Il faudra prévenir le capitaine, dit le roi. Demain. »"
    }
  ],
  fin: "À minuit, les canons s'en vont sur leurs roulettes. On leur a mis des chaussettes. Pour ne pas faire de trous dans le mur, le cirque laisse les siens. Ils sont rouges, avec des étoiles. « La nuit, on ne voit pas la différence », dit le roi. Le capitaine Qui-Vive dort, un boulet sous l'oreiller.",
  acquis: "Tu sais écrire tout ou rien, et tenir une ligne jusqu'au bout.",
  suite: "Au fond des neuf cent douze lettres, il y en a une du douzième parrain. <em>Chère petite, j'espère qu'on te rapporte bien tout. C'était tout l'intérêt.</em> Malice détache son gant, et le laisse tomber. Dans le couloir, quelqu'un le ramasse, et court le lui rendre. « On recommence ? » dit Malice."
};
