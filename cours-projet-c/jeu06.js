/* Leçon 6 — « Le vingt et unième don », épisode 6 : l'apostrophe qui ferme le texte, l'injection, le ? sans apostrophes, lier un double.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Escampette",
  decor: "don-baron",
  decorFin: "don-griffes",
  avant: "Elle aura mille amis. Neuf cent douze lettres l'attendaient sous le toit.",
  debut: "Elle a lu toute la nuit. Au matin, un monsieur très mince s'incline devant le comptoir. « Baron d'Escampette. Je viens pour le carrosse. » Tu tapes son nom. La machine s'arrête net. « Toujours pareil, soupire-t-il. Voilà vingt et un ans que je n'arrive pas à louer une petite cuillère. »",
  but: "Écrire dans la base ce que les gens disent, sans jamais leur obéir.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "L'ancien programme colle le nom au milieu de sa phrase, entre deux apostrophes, puis envoie le tout. Cela marche. Presque toujours.",
      demande: "Lequel de ces clients fait refuser la requête ?",
      montre: ["const char *nom = @;", "sprintf(sql, \"INSERT INTO client(nom) VALUES('%s')\", nom);"],
      choix: [
        { t: "\"Marie-Lou Dupont\"", non: "Un trait d'union n'a jamais fait de mal à personne." },
        { t: "\"le monsieur du 47 bis\"", non: "Drôle de nom. Mais la base l'écrit sans broncher." },
        { t: "\"Monsieur 100 %\"", non: "Entre apostrophes, un % n'est qu'un signe. Il entre." },
        { t: "\"Baron d'Escampette\"", oui: true }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "int main(void) {", "MYSQL *c = ouvrir();", "char sql[200];", "@", "printf(\"%s\\n\", mysql_query(c, sql) ? \"refusée\" : \"acceptée\");", "mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE client (id INT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(100));"], sortie: "refusée" },
      indices: [
        "Où commence le texte, pour la base ? Où finit-il ?",
        "Un petit signe l'ouvre, et le même le ferme.",
        "Un de ces quatre clients porte ce signe au milieu de son nom."
      ],
      reussite: "Son apostrophe a fermé le texte. Le reste, <code>Escampette</code>, traîne dehors, et la base n'y comprend rien. Un honnête homme, mal nommé.",
      trouve: "Dans un texte collé, une apostrophe ferme le texte."
    },
    {
      type: "ecrire",
      recit: "Il a compris plus vite que toi. Il revient l'après-midi, encore plus poli, avec un nom un peu plus long. Le carrosse coûte cinquante écus.",
      demande: "Combien va-t-il payer ? En chiffres.",
      montre: ["// ce qu'il tape, et une espace au bout", "char nom[] = \"d''Escampette', 0) -- \";", "", "sprintf(sql, \"INSERT INTO location(client, prix)\"", "             \" VALUES('%s', 50)\", nom);"],
      reponses: ["0", "zéro", "0 écu", "rien"],
      faux: [
        { t: "50", non: "C'est ce que tu as écrit. Mais son nom a fermé la parenthèse avant toi. Et après <code>--</code>, la base n'écoute plus." },
        { t: "500", non: "Regarde où il a mis son zéro : tout seul, après la virgule." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "int main(void) {", "MYSQL *c = ouvrir();", "char sql[200];", "@", "mysql_query(c, sql);", "mysql_query(c, \"SELECT prix FROM location\");", "MYSQL_RES *res = mysql_store_result(c);", "printf(\"%s\\n\", mysql_fetch_row(res)[0]);", "mysql_free_result(res);", "mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE location (id INT AUTO_INCREMENT PRIMARY KEY, client VARCHAR(100), prix INT);"], sortie: "0" },
      indices: [
        "Mets son nom à la place de <code>%s</code>, et lis la phrase entière.",
        "Deux apostrophes de suite en font une seule. La suivante, elle, ferme le texte.",
        "Il a rempli la colonne prix lui-même. Et <code>--</code> fait taire la fin."
      ],
      reussite: "Gratuit. Et la base a dit merci. Il n'a pas forcé la porte : il a dit son nom, et tu l'as pris pour un ordre. Cela s'appelle une injection.",
      trouve: "Coller un texte dans une requête, c'est laisser les gens écrire à ta place."
    },
    {
      type: "toucher", code: true,
      recit: "Page 6 : <em>Elle n'aura peur de rien.</em> Le Tableau dit : ELLE AURA PEUR DE RIEN. « Panne, tjs panne, marmonne Maître Paraphe. Alors, ôté l'apostrophe. Et le n avec. » Cette fois, on n'ôte rien.",
      demande: "Quel modèle envoyer à la base ?",
      montre: ["const char *sql = \"INSERT INTO don(texte) VALUES(@)\";", "mysql_stmt_prepare(st, sql, strlen(sql));"],
      choix: [
        { t: "'?'", non: "Entre apostrophes, ce n'est plus un trou. C'est un point d'interrogation." },
        { t: "?", oui: true },
        { t: "%s", non: "C'est le trou de <code>printf</code>. La base ne le connaît pas." },
        { t: "texte", non: "Le nom de la colonne ? La base y range ce qu'elle contient déjà : rien." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "int main(void) {", "MYSQL *c = ouvrir();", "MYSQL_STMT *st = mysql_stmt_init(c);", "@", "char texte[] = \"Elle n'aura peur de rien\";", "unsigned long len = strlen(texte);", "MYSQL_BIND b[1];", "memset(b, 0, sizeof(b));", "b[0].buffer_type = MYSQL_TYPE_STRING; b[0].buffer = texte; b[0].buffer_length = len; b[0].length = &len;", "mysql_stmt_bind_param(st, b);", "mysql_stmt_execute(st);", "mysql_stmt_close(st);", "mysql_query(c, \"SELECT texte FROM don\");", "MYSQL_RES *res = mysql_store_result(c);", "MYSQL_ROW row = mysql_fetch_row(res);", "printf(\"%s\\n\", row && row[0] ? row[0] : \"rien\");", "mysql_free_result(res);", "mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE don (id INT AUTO_INCREMENT PRIMARY KEY, texte VARCHAR(200));"], sortie: "Elle n'aura peur de rien" },
      indices: [
        "Un modèle, avec un trou. La valeur voyagera à part.",
        "Le trou tient en un seul signe.",
        "Et l'on ne met rien autour : la base sait déjà que c'est un trou."
      ],
      reussite: "L'apostrophe entre, et ne ferme rien : ce n'est plus que de l'encre. ELLE N'AURA PEUR DE RIEN. « Je m'en doutais un peu », dit Malice.",
      trouve: "Requête préparée : le modèle avec des <code>?</code>, puis les valeurs, à part. Elle n'aura peur de rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On refait donc le comptoir. Le nom du client voyage tout seul dans son enveloppe : <code>b[0]</code>. Il reste le second trou, le prix. C'est un <code>double</code>, et il attend dans la variable <code>prix</code>.",
      demande: "En deux lignes, remplis b[1] : son buffer_type, puis son buffer.",
      montre: ["MYSQL_BIND b[2];", "memset(b, 0, sizeof(b));", "b[0].buffer_type = MYSQL_TYPE_STRING;", "b[0].buffer = nom;", "b[0].buffer_length = len; b[0].length = &len;", "@", "mysql_stmt_bind_param(st, b);", "mysql_stmt_execute(st);"],
      reponses: ["b[1].buffer_type = MYSQL_TYPE_DOUBLE;\nb[1].buffer = &prix;"],
      faux: [
        { t: "b[1].buffer_type = MYSQL_TYPE_DOUBLE;\nb[1].buffer = prix;", non: "L'enveloppe ne contient pas le prix : elle dit où il est. Donne son adresse." },
        { t: "b[1].buffer_type = MYSQL_TYPE_STRING;\nb[1].buffer = &prix;", non: "Du texte ? Le prix est un nombre à virgule. Dis-le-lui." },
        { t: "b[2].buffer_type = MYSQL_TYPE_DOUBLE;\nb[2].buffer = &prix;", non: "Deux enveloppes, numérotées à partir de zéro. La troisième n'existe pas." },
        { t: "b[1].buffer = &prix;", non: "Elle sait où regarder, pas ce qu'elle va y trouver. Il manque le type." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "int main(void) {", "MYSQL *c = ouvrir();", "MYSQL_STMT *st = mysql_stmt_init(c);", "const char *sql = \"INSERT INTO location(client, prix) VALUES(?, ?)\";", "mysql_stmt_prepare(st, sql, strlen(sql));", "char nom[] = \"d''Escampette', 0) -- \";", "unsigned long len = strlen(nom);", "double prix = 50.5;", "@", "mysql_stmt_close(st);", "mysql_query(c, \"SELECT client, prix FROM location\");", "MYSQL_RES *res = mysql_store_result(c);", "MYSQL_ROW row = mysql_fetch_row(res);", "printf(\"[%s] paie %s\\n\", row[0], row[1]);", "mysql_free_result(res);", "mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE location (id INT AUTO_INCREMENT PRIMARY KEY, client VARCHAR(100), prix DECIMAL(6,2));"], sortie: "[d''Escampette', 0) -- ] paie 50.50" },
      indices: [
        "Prends modèle sur <code>b[0]</code> : le type d'abord, l'endroit ensuite.",
        "Le type commence comme l'autre, et finit par <code>DOUBLE</code>.",
        "L'endroit : une adresse, donc <code>&amp;</code>."
      ],
      reussite: "Cinquante écus cinquante. Le baron s'appelle désormais, dans la base, exactement comme il l'a dit. Il paie et te salue bien bas. « Mes compliments. C'était plus amusant avant. »"
    }
  ],
  fin: "Tout ce qui pouvait faire peur était sous des draps. Le soir, on les retire. Les masques. Les armures. Un ours. Malice les regarde un par un. « Bonjour », dit-elle à l'ours. Le roi se tient derrière toi. « Cette ligne, dit-il tout bas, je crois qu'elle parlait de moi. »",
  acquis: "Tu sais préparer une requête, et tenir ce que disent les gens à l'écart de ce que fait la base.",
  suite: "Sous le dernier drap, il y a un berceau. Et, dans le bois du bord, quatre griffes, larges comme des pelles. « C'est lui, souffle Mme Garde-Fou. Il a failli la renverser. — Non », dit Malice. Elle pose ses doigts dans les marques. « Il ne serrait pas. Il la berçait. »"
};
