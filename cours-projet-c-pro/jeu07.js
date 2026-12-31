/* Leçon 7 — « Le client d'en bas », épisode 7 : ce que la relecture voit et que la CI ne voit pas, un MYSQL_BIND par trou, la longueur oubliée, lier un texte.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Vous, là en bas",
  decor: "bas-relecture",
  decorFin: "bas-veillee",
  avant: "Il loue le parapluie « jusqu'à ce que ça s'arrête ». On ne sait pas quoi. Et la baleine tinte.",
  debut: "Sept cents brasses. Cresson lit les lettres à Gontran, pour l'occuper. À la dix-neuvième, il s'arrête. <em>J'espère que tout va bien pour vous, là en bas.</em> « C'est lui qui est en bas, dit Cresson. — Il s'est trompé, dit Maître Beaufixe. — Il a pourtant une très belle écriture. »",
  but: "Écrire dans la base ce que les gens disent, et relire ce que la machine laisse passer.",
  etapes: [
    {
      type: "toucher",
      recit: "Cresson veut aider. Il a écrit quatre lignes, pour inscrire le client dans le registre. Tourteau lève la pince verte : ça compile, et les essais passent. Il reste la relecture. C'est ton tour.",
      demande: "Laquelle lui renvoies-tu, avec un petit mot ?",
      choix: [
        { t: "<code>const char *sql = \"INSERT INTO client (nom) VALUES (?)\";</code>", non: "Un trou, et la valeur voyagera à part. Rien à redire." },
        { t: "<code>if (mysql_stmt_prepare(st, sql, strlen(sql))) return -1;</code>", non: "Il prépare, et il écoute la réponse. Beaucoup de grands ne le font pas." },
        { t: "<code>sprintf(sql, \"INSERT INTO client (nom) VALUES ('%s')\", nom);</code>", oui: true },
        { t: "<code>mysql_stmt_close(st);</code>", non: "Il referme derrière lui. À huit ans." }
      ],
      indices: [
        "Trois de ces lignes laissent la phrase tranquille.",
        "La quatrième y colle ce que quelqu'un a tapé.",
        "Cherche les apostrophes, autour d'un <code>%s</code>."
      ],
      reussite: "Elle compile. Elle marche. Et le jour où quelqu'un tapera autre chose qu'un nom, elle obéira. La machine vérifie que ça marche. Toi, tu regardes si c'est une bonne idée.",
      trouve: "La CI ne voit pas une injection. La relecture, si : une valeur ne se colle jamais dans une requête."
    },
    {
      type: "ecrire",
      recit: "On inscrit d'abord la location. La phrase est à trous. Chaque trou attend une enveloppe, un <code>MYSQL_BIND</code>. Mme Embellie sort son paquet, et demande combien.",
      demande: "Combien d'enveloppes ? En chiffres.",
      montre: ["const char *sql =", "    \"INSERT INTO location (client_id, parapluie_id, prix, rendu)\"", "    \" VALUES (?, ?, ?, 0)\";"],
      reponses: ["3"],
      faux: [
        { t: "4", non: "Quatre colonnes, oui. Mais l'une a déjà sa valeur, écrite dans la phrase." },
        { t: "1", non: "Une enveloppe par trou. Pas une pour tout le monde." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "int main(void) {", "MYSQL *c = ouvrir();", "@", "MYSQL_STMT *st = mysql_stmt_init(c);", "if (mysql_stmt_prepare(st, sql, strlen(sql))) puts(mysql_stmt_error(st));", "printf(\"%lu\\n\", mysql_stmt_param_count(st));", "mysql_stmt_close(st); mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE location (client_id INT, parapluie_id INT, prix DECIMAL(6,2), rendu TINYINT);"], sortie: "3" },
      indices: [
        "Compte les points d'interrogation.",
        "Pas les colonnes : les trous.",
        "Le dernier, <code>rendu</code>, vaut déjà 0."
      ],
      reussite: "Trois. Le parapluie n'est pas rendu, bien sûr : zéro. « On ne l'a pas encore livré », dit Tison. Mme Embellie range la quatrième enveloppe, un peu déçue.",
      trouve: "Un <code>?</code>, un <code>MYSQL_BIND</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Et son nom ? Il ne l'a jamais dit. On écrira donc : <em>le client d'en bas</em>. Avec une apostrophe, exprès. L'enveloppe est prête. Au départ, on l'avait remplie de zéros, comme il faut.",
      demande: "Que relit-on dans la base, entre les crochets ?",
      montre: ["const char *nom = \"le client d'en bas\";", "", "MYSQL_BIND b[1];", "memset(b, 0, sizeof(b));", "b[0].buffer_type = MYSQL_TYPE_STRING;", "b[0].buffer = (char *)nom;", "/* on lie, on exécute, puis on relit : printf(\"[%s]\\n\", …) */"],
      reponses: ["[]"],
      faux: [
        { t: "[le client d'en bas]", non: "Combien de signes faut-il prendre dans l'enveloppe ? Personne ne l'a dit. Il reste donc un zéro." },
        { t: "[le client d]", non: "L'apostrophe n'y est pour rien : dans une enveloppe, ce n'est plus que de l'encre." },
        { t: "[NULL]", non: "Il y a bien un texte. Il est seulement très, très court." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "int main(void) {", "MYSQL *c = ouvrir();", "MYSQL_STMT *st = mysql_stmt_init(c);", "const char *q = \"INSERT INTO client (nom) VALUES (?)\";", "mysql_stmt_prepare(st, q, strlen(q));", "@", "mysql_stmt_bind_param(st, b); mysql_stmt_execute(st); mysql_stmt_close(st);", "mysql_query(c, \"SELECT nom FROM client\"); MYSQL_RES *res = mysql_store_result(c); MYSQL_ROW row = mysql_fetch_row(res);", "printf(\"[%s]\\n\", row && row[0] ? row[0] : \"NULL\");", "mysql_free_result(res); mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE client (nom VARCHAR(50));"] },
      indices: [
        "Le type y est. L'adresse y est. Il manque un renseignement.",
        "La base ne cherche pas la fin du texte : elle attend qu'on lui dise combien de signes.",
        "<code>memset</code> a mis zéro partout. Même là."
      ],
      reussite: "Un client sans nom. Encore un ! Pas d'erreur, pas de plainte : la base a pris zéro signe, puisqu'on ne lui en promettait pas davantage. Mme Embellie rouvre l'enveloppe.",
      trouve: "Un texte lié sans sa longueur entre vide, et personne ne se plaint."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On recommence. Une enveloppe complète, cette fois : ce qu'il y a dedans, où le trouver, et jusqu'où lire. <code>strlen</code> sait compter les signes.",
      demande: "En trois lignes, remplis <code>b[0]</code> pour le texte <code>nom</code> : <code>buffer_type</code>, <code>buffer</code>, puis <code>buffer_length</code>.",
      montre: ["const char *nom = \"le client d'en bas\";", "MYSQL_BIND b[1];", "memset(b, 0, sizeof(b));", "@"],
      reponses: ["b[0].buffer_type = MYSQL_TYPE_STRING;\nb[0].buffer = (char *)nom;\nb[0].buffer_length = strlen(nom);", "b[0].buffer_type = MYSQL_TYPE_STRING;\nb[0].buffer = (void *)nom;\nb[0].buffer_length = strlen(nom);", "b[0].buffer_type = MYSQL_TYPE_STRING;\nb[0].buffer = nom;\nb[0].buffer_length = strlen(nom);"],
      faux: [
        { t: "b[0].buffer_type = MYSQL_TYPE_STRING;\nb[0].buffer = (char *)nom;\nb[0].buffer_length = sizeof(nom);", non: "<code>sizeof</code> mesure l'adresse : huit. La base lira « le clien », et c'est tout." },
        { t: "b[0].buffer_type = MYSQL_TYPE_STRING;\nb[0].buffer = (char *)nom;", non: "Il manque jusqu'où lire. On vient de voir ce que cela donne." },
        { t: "b[0].buffer_type = MYSQL_TYPE_LONG;\nb[0].buffer = (char *)nom;\nb[0].buffer_length = strlen(nom);", non: "<code>LONG</code>, c'est un entier. Elle lira quatre lettres, et y verra un nombre." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "int main(void) {", "MYSQL *c = ouvrir();", "MYSQL_STMT *st = mysql_stmt_init(c);", "const char *q = \"INSERT INTO client (nom) VALUES (?)\";", "mysql_stmt_prepare(st, q, strlen(q));", "@", "mysql_stmt_bind_param(st, b); mysql_stmt_execute(st); mysql_stmt_close(st);", "mysql_query(c, \"SELECT nom FROM client\"); MYSQL_RES *res = mysql_store_result(c); MYSQL_ROW row = mysql_fetch_row(res);", "printf(\"[%s]\\n\", row && row[0] ? row[0] : \"NULL\");", "mysql_free_result(res); mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE client (nom VARCHAR(50));"], sortie: "[le client d'en bas]" },
      indices: [
        "Le type d'un texte : <code>MYSQL_TYPE_STRING</code>.",
        "Son adresse : <code>nom</code>, avec la conversion en <code>(char *)</code>.",
        "Sa longueur : le nombre de signes, sans la marque de la fin."
      ],
      reussite: "<em>Le client d'en bas</em>, apostrophe comprise. Il est dans le registre, noir sur blanc. Et la phrase, elle, n'a jamais vu passer son nom."
    }
  ],
  fin: "Le soir, on veille. Tison fait griller du pain sur son propre dos. « Et nous, demande Cresson, on est en bas de quoi ? — De rien, dit le capitaine. Nous sommes en route. — Mais ceux d'en haut, ils disent que <em>nous</em>, on est en bas ? — Bien sûr, dit Mme Embellie. — Ah », dit Cresson. Il mâche longtemps.",
  acquis: "Tu sais lier un texte à une requête préparée, et relire ce qu'aucun essai ne voit.",
  suite: "Il fait humide. Les allumettes ramollissent. La carte se décolle du mur, coin après coin. Tison se mouche, et une étincelle roule par terre, minuscule. Il la ramasse vite, et la remet en place. « Ça va, dit-il. Ça va très bien. » La lampe a baissé, un tout petit peu."
};
