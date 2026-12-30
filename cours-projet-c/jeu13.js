/* Leçon 13 — « Le vingt et unième don », épisode 13 : une valeur copiée ne bouge plus, le prix payé, un stock sous zéro, le modèle d'une vente.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Son pesant d'or",
  decor: "don-courbe",
  decorFin: "don-invitations",
  moteur: "mysql",
  avant: "Elle perdra tout, et on lui rapportera tout. Un cirque a loué les douze canons. Le capitaine n'en sait rien.",
  base: "CREATE TABLE meuble (id INT PRIMARY KEY, nom VARCHAR(100) NOT NULL, prix_achat DECIMAL(8,2) NOT NULL);\nCREATE TABLE vente (id INT AUTO_INCREMENT PRIMARY KEY, meuble_id INT NOT NULL, prix_paye DECIMAL(8,2) NOT NULL, FOREIGN KEY (meuble_id) REFERENCES meuble(id));\nINSERT INTO meuble VALUES (7, 'Horloge', 90.00), (8, 'Banc', 12.00);\nINSERT INTO vente (meuble_id, prix_paye) VALUES (8, 12.00), (7, 60.00);",
  debut: "ELLE VAUT 0 ÉCU. Celle-là change tous les matins. « À ma naissance, j'en valais trois mille, dit Malice. À dix ans, douze cents. Je me suis regardée baisser. » Elle en parle comme de la pluie. « L'an dernier, j'ai touché le fond. C'est reposant. On ne peut plus descendre. »",
  but: "Retenir ce qu'une chose valait le jour où on l'a eue.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Page 13 : <em>Elle vaut son pesant d'or.</em> Trois kilos, le jour du baptême, à mille écus le kilo. L'ancien programme refait le calcul chaque matin, au prix du matin. Or l'or, ici, ne vaut plus rien.",
      demande: "Et si l'on ne fait le calcul qu'une fois ? Qu'affiche ce programme ?",
      montre: ["double prix_or = 1000.0;        // le jour du baptême", "double valeur = 3 * prix_or;", "", "prix_or = 0.0;                  // ce matin", "printf(\"%.0f\\n\", valeur);"],
      reponses: ["3000"],
      faux: [
        { t: "0", non: "<code>valeur</code> a été calculée avant. Elle ne sait même pas que le prix a changé." },
        { t: "3000.00", non: "<code>%.0f</code> : aucun chiffre après la virgule." }
      ],
      preuve: { lang: "c" },
      indices: [
        "Lis dans l'ordre. À quel moment <code>valeur</code> est-elle remplie ?",
        "Elle garde un nombre, pas une formule.",
        "Le prix peut bien changer ensuite : personne ne refait le calcul."
      ],
      reussite: "Le nombre a été copié ce jour-là, et ne bouge plus. ELLE VAUT SON PESANT D'OR. Le roi veut la soulever, pour voir. « Papa, dit Malice. Repose-moi. »",
      trouve: "Figer un prix, c'est le copier, le jour même. Elle vaut son pesant d'or."
    },
    {
      type: "requete",
      recit: "L'horloge est partie mercredi. Ce matin, le roi l'a mise à 90 écus : il la regrette. Son nouveau propriétaire a perdu sa facture. Il voudrait savoir combien il a payé, ce jour-là.",
      demande: "Retrouve ce qui a été payé pour le meuble numéro 7.",
      tables: "meuble (id, nom, prix_achat)\nvente (id, meuble_id, prix_paye)",
      solution: "SELECT prix_paye FROM vente WHERE meuble_id = 7;",
      faux: [
        { t: "SELECT prix_achat FROM meuble WHERE id = 7;", non: "Quatre-vingt-dix : c'est le prix de ce matin. Il n'était pas là, ce matin." },
        { t: "SELECT prix_paye FROM vente;", non: "Tout le monde a payé quelque chose. Lui, c'est l'horloge." },
        { t: "SELECT prix_paye FROM vente WHERE id = 7;", non: "La vente numéro 7 n'existe pas. C'est le meuble qui porte ce numéro." }
      ],
      indices: [
        "Deux tables ont un prix. L'une change, l'autre non.",
        "Ce qui s'est passé un jour est écrit dans la table de ce jour-là.",
        "On cherche dans les ventes, celle dont le meuble est le 7."
      ],
      reussite: "Soixante. C'est ce qu'il a payé, et ce sera toujours ce qu'il a payé. Une facture ne change pas d'avis. De loin, le roi entend l'horloge sonner. Il renifle.",
      trouve: "Le prix d'aujourd'hui est dans <code>meuble</code>. Le prix payé, dans <code>vente</code>."
    },
    {
      type: "toucher", code: true,
      recit: "On vend la dernière armure. Dans la base, son stock dit −1. Un jour, quelqu'un a compté de travers. L'ancien programme vérifiait que le stock n'était pas égal à zéro. Moins un, ce n'est pas égal à zéro.",
      demande: "Quand faut-il refuser ?",
      montre: ["if (m.stock_vente @ 0) printf(\"Plus rien.\\n\");", "else printf(\"Vendu.\\n\");"],
      choix: [
        { t: "==", non: "C'est ce qu'il y avait. À −1, il vend une armure qui n'existe pas." },
        { t: "<=", oui: true },
        { t: "<", non: "À zéro tout juste, tu vends. L'acheteur repart avec un cintre." },
        { t: "!=", non: "Il en reste deux, et tu refuses. Il n'y en a plus, et tu vends." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef struct { int stock_vente; } Meuble;", "int main(void) {", "int stocks[] = { -1, 0, 2 };", "for (int i = 0; i < 3; i++) {", "Meuble m = { stocks[i] };", "@", "}", "}"], sortie: "Plus rien.\nPlus rien.\nVendu." },
      indices: [
        "À zéro, on refuse.",
        "En dessous de zéro, à plus forte raison.",
        "Un seul signe dit les deux."
      ],
      reussite: "À zéro, et en dessous. Un stock ne devrait jamais être négatif. Mais « ne devrait jamais », dans ce château, on sait ce que cela vaut.",
      trouve: "On refuse à <code>&lt;= 0</code>, pas à <code>== 0</code>."
    },
    {
      type: "ecrire", comme: "sql",
      recit: "On ouvre le grand livre des ventes. Une ligne par vente : qui, quoi, et combien, ce jour-là. Comme d'habitude, les valeurs voyageront à part.",
      demande: "Écris la requête préparée : dans vente, insère utilisateur_id, meuble_id et prix_paye. Trois trous.",
      montre: ["/* le modèle */", "@"],
      reponses: ["INSERT INTO vente (utilisateur_id, meuble_id, prix_paye) VALUES (?, ?, ?);"],
      faux: [
        { t: "INSERT INTO vente (utilisateur_id, meuble_id, prix_paye) VALUES (?, ?, prix_achat);", non: "La table <code>vente</code> n'a pas de <code>prix_achat</code>. Le prix est une valeur comme les autres : il a droit à son trou." },
        { t: "INSERT INTO vente (utilisateur_id, meuble_id) VALUES (?, ?);", non: "Et le prix ? Demain il aura changé, et plus personne ne saura." },
        { t: "INSERT INTO vente (utilisateur_id, meuble_id, prix_paye) VALUES ('?', '?', '?');", non: "Entre apostrophes, ce ne sont plus des trous." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "#define TEXTE(...) #__VA_ARGS__", "int main(void) {", "MYSQL *c = ouvrir();", "const char *sql = TEXTE(@);", "MYSQL_STMT *st = mysql_stmt_init(c);", "int uid = 3, id = 7; double prix = 60.0;", "MYSQL_BIND b[3];", "memset(b, 0, sizeof(b));", "b[0].buffer_type = MYSQL_TYPE_LONG; b[0].buffer = &uid;", "b[1].buffer_type = MYSQL_TYPE_LONG; b[1].buffer = &id;", "b[2].buffer_type = MYSQL_TYPE_DOUBLE; b[2].buffer = &prix;", "if (mysql_stmt_prepare(st, sql, strlen(sql)) || mysql_stmt_param_count(st) != 3 || mysql_stmt_bind_param(st, b) || mysql_stmt_execute(st)) printf(\"refusé\\n\");", "mysql_stmt_close(st);", "mysql_query(c, \"SELECT utilisateur_id, meuble_id, prix_paye FROM vente\");", "MYSQL_RES *res = mysql_store_result(c); MYSQL_ROW r = mysql_fetch_row(res);", "if (r) printf(\"%s, %s, %s\\n\", r[0], r[1], r[2]);", "mysql_free_result(res); mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE vente (id INT AUTO_INCREMENT PRIMARY KEY, utilisateur_id INT NOT NULL, meuble_id INT NOT NULL, prix_paye DECIMAL(8,2) NOT NULL);"], sortie: "3, 7, 60.00" },
      indices: [
        "On ajoute une ligne : quelle table, quelles colonnes, quelles valeurs.",
        "Trois colonnes entre parenthèses, dans l'ordre où on te les donne.",
        "Puis trois points d'interrogation, sans rien autour."
      ],
      reussite: "Qui, quoi, combien. Le prix passe par le troisième trou, tel qu'il est ce soir. Dans cent ans, la ligne dira la même chose."
    }
  ],
  fin: "Ce soir-là, Malice écrit des invitations. Vingt enveloppes, pour vingt parrains. Dimanche 21, dix-huit heures. « Dix sont des dragons ! dit le roi. — Je vaux trois mille écus, dit Malice. Je fais ce que je veux. » Puis elle prend une vingt et unième enveloppe. Dessus, elle met : <em>À celui qu'on n'avait pas invité.</em>",
  acquis: "Tu sais garder le prix d'un jour, et refuser quand il n'y a plus rien.",
  suite: "Elle n'a pas son adresse. Elle pose l'enveloppe sur le rebord de la fenêtre, à côté de la dernière copie corrigée. Au matin, la copie n'y est plus. L'enveloppe non plus. Tison regarde le rebord, longtemps. Il y a de la suie. « Le vent », dit-il. Il ment très mal."
};
