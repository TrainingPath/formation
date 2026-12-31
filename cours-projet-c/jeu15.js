/* Leçon 15 — « Le vingt et unième don », épisode 15 : compter les pages, le décalage, LIMIT et OFFSET sur la page 3, une recherche préparée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Page trois",
  decor: "don-liste",
  decorFin: "don-bougie",
  moteur: "mysql",
  avant: "Bête de scène : elle a joué ses blagues debout sur la table, et tout le château a ri.",
  base: "CREATE TABLE trait (id INT AUTO_INCREMENT PRIMARY KEY, genre VARCHAR(10) NOT NULL, texte VARCHAR(40) NOT NULL);\nINSERT INTO trait (genre, texte) VALUES ('défaut', 'têtue'), ('défaut', 'bavarde'), ('qualité', 'franche'), ('défaut', 'distraite'), ('défaut', 'gourmande'), ('qualité', 'fidèle'), ('qualité', 'généreuse'), ('défaut', 'curieuse'), ('défaut', 'moqueuse'), ('qualité', 'courageuse'), ('défaut', 'impatiente'), ('qualité', 'attentive'), ('défaut', 'désordonnée'), ('qualité', 'juste'), ('défaut', 'insolente'), ('qualité', 'patiente avec les gens'), ('défaut', 'lève-tard'), ('qualité', 'vive'), ('qualité', 'tendre'), ('qualité', 'libre'), ('qualité', 'drôle');",
  debut: "Lundi. Un papier, sous la fenêtre. « Un fantôme entre dans un château. On ne l'a pas vu venir. » Malice souffle par le nez. Elle écrit : 14/20, <em>j'ai ri, un peu</em>. C'est la première fois. Au Tableau : ELLE A DIX DÉFAUTS. On les lui lit chaque année, à son anniversaire, avant le gâteau. De purée.",
  but: "Montrer une longue liste, page par page, jusqu'à la dernière.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La quinzième marraine n'a pas fait une phrase : elle a fait une liste. Vingt et une lignes. L'ancien programme en montrait dix par page, et trouvait deux pages. Fais le compte avec 21, puis avec 20.",
      demande: "Quel calcul donne le bon nombre de pages, les deux fois ?",
      montre: ["int pages = @;", "printf(\"%d lignes, %d pages\\n\", total, pages);"],
      choix: [
        { t: "total / taille", non: "C'est ce qu'il y avait. Vingt et un divisé par dix, en entiers : deux. La vingt et unième reste sur le carreau." },
        { t: "total / taille + 1", non: "Pour 21, oui. Mais pour 20, tu annonces une troisième page, toute blanche." },
        { t: "(total + taille - 1) / taille", oui: true },
        { t: "total % taille", non: "Cela dit combien de lignes dépassent. Pas combien de pages." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "int main(void) {", "int totaux[] = { 21, 20 }, taille = 10;", "for (int i = 0; i < 2; i++) {", "int total = totaux[i];", "@", "}", "}"], sortie: "21 lignes, 3 pages\n20 lignes, 2 pages" },
      indices: [
        "La division entière arrondit toujours vers le bas.",
        "On voudrait que la moindre ligne en trop ouvre une page.",
        "Il suffit d'ajouter presque une page avant de diviser."
      ],
      reussite: "Trois pages, et non deux. Une seule ligne en trop, et il faut une page de plus. Celle-là, personne ne l'a jamais tournée.",
      trouve: "<code>(total + taille - 1) / taille</code> : la division, arrondie vers le haut."
    },
    {
      type: "ecrire",
      recit: "Pour lire une page, on dit à la base combien de lignes on veut, et combien elle doit en sauter. Dix par page. Tu veux la page 3.",
      demande: "Combien de lignes faut-il sauter ? En chiffres.",
      montre: ["int taille = 10;", "int page = 3;", "int offset = (page - 1) * taille;", "printf(\"%d\\n\", offset);"],
      reponses: ["20"],
      faux: [
        { t: "30", non: "Tu sautes aussi la page que tu veux lire." },
        { t: "3", non: "Ce sont des lignes que l'on saute, pas des pages." },
        { t: "21", non: "Tu passes par-dessus la dernière. Il n'y a plus rien derrière." }
      ],
      preuve: { lang: "c", sortie: "20" },
      indices: [
        "Combien de pages y a-t-il avant la troisième ?",
        "Et combien de lignes dans chacune ?",
        "Deux pages de dix."
      ],
      reussite: "Deux pages pleines derrière toi. La première page, elle, ne saute rien : <code>(1 - 1) * 10</code>. Le roi s'est approché. Il lit sur tes lèvres.",
      trouve: "<code>offset = (page - 1) * taille</code>"
    },
    {
      type: "requete",
      recit: "Dix défauts, dit le Tableau. Ce n'était que la première page. La liste est rangée par genre, puis par numéro. Il reste à tourner la dernière feuille.",
      demande: "Affiche <code>genre</code> et <code>texte</code>, triés par <code>genre</code>, puis par <code>id</code> : dix lignes au plus, après en avoir sauté vingt.",
      tables: "trait (id, genre, texte)",
      solution: "SELECT genre, texte FROM trait ORDER BY genre, id LIMIT 10 OFFSET 20;",
      trie: true,
      faux: [
        { t: "SELECT genre, texte FROM trait ORDER BY genre, id LIMIT 10;", non: "La première page. Dix défauts. On les connaît par cœur." },
        { t: "SELECT genre, texte FROM trait ORDER BY genre, id LIMIT 20 OFFSET 10;", non: "Tu as échangé les deux nombres : tu en sautes dix, et tu en montres jusqu'à vingt." },
        { t: "SELECT genre, texte FROM trait ORDER BY genre, id LIMIT 10 OFFSET 10;", non: "La deuxième page. Rien que des qualités ! Mais il en reste une derrière." }
      ],
      indices: [
        "Deux colonnes, une table, et le tri.",
        "Le tri se fait sur deux colonnes, séparées par une virgule.",
        "Combien on en veut : <code>LIMIT</code>. Combien on en saute : <code>OFFSET</code>. Dans cet ordre."
      ],
      reussite: "Dix défauts, et onze qualités. Une de plus. Toute seule au bout, sur une page que personne n'avait tournée. « Drôle », lit le roi. « Tu l'as dit », dit Malice.",
      trouve: "<code>ORDER BY … LIMIT 10 OFFSET 20</code> : la page 3. Dix défauts, onze qualités. La dernière : drôle."
    },
    {
      type: "ecrire", comme: "sql",
      recit: "À la boutique, on cherche « lustre », « chaise », « quelque chose de rond ». Ce mot vient du client : il voyage à part. Et l'on ne montre qu'une page à la fois.",
      demande: "Écris la requête préparée : id et nom des meubles dont le nom contient le premier trou, triés par nom. LIMIT et OFFSET sont des trous.",
      montre: ["/* le modèle */", "@"],
      reponses: ["SELECT id, nom FROM meuble WHERE nom LIKE CONCAT('%', ?, '%') ORDER BY nom LIMIT ? OFFSET ?;"],
      faux: [
        { t: "SELECT id, nom FROM meuble WHERE nom LIKE '%?%' ORDER BY nom LIMIT ? OFFSET ?;", non: "Entre apostrophes, le trou n'est plus un trou. <code>CONCAT</code> colle les % autour de lui." },
        { t: "SELECT id, nom FROM meuble WHERE nom LIKE ? ORDER BY nom LIMIT ? OFFSET ?;", non: "Tu ne trouveras que ce qui s'appelle « lustre », tout court. Il manque ce qu'il y a avant, et après." },
        { t: "SELECT id, nom FROM meuble WHERE nom LIKE CONCAT('%', ?, '%') LIMIT ? OFFSET ?;", non: "Sans tri, la base range comme elle veut. D'une page à l'autre, un lustre peut disparaître, ou revenir." },
        { t: "SELECT id, nom FROM meuble WHERE nom = CONCAT('%', ?, '%') ORDER BY nom LIMIT ? OFFSET ?;", non: "Avec un égal, % est un signe comme un autre. Pour « ressemble à », il y a un mot." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "#define TEXTE(...) #__VA_ARGS__", "int main(void) {", "MYSQL *c = ouvrir();", "const char *sql = TEXTE(@);", "MYSQL_STMT *st = mysql_stmt_init(c);", "char terme[] = \"lustre\", nom[101]; unsigned long len = strlen(terme), lu; int taille = 2, offset = 2, id;", "MYSQL_BIND b[3], r[2];", "memset(b, 0, sizeof(b)); memset(r, 0, sizeof(r));", "b[0].buffer_type = MYSQL_TYPE_STRING; b[0].buffer = terme; b[0].buffer_length = len; b[0].length = &len;", "b[1].buffer_type = MYSQL_TYPE_LONG; b[1].buffer = &taille;", "b[2].buffer_type = MYSQL_TYPE_LONG; b[2].buffer = &offset;", "r[0].buffer_type = MYSQL_TYPE_LONG; r[0].buffer = &id;", "r[1].buffer_type = MYSQL_TYPE_STRING; r[1].buffer = nom; r[1].buffer_length = sizeof(nom); r[1].length = &lu;", "if (mysql_stmt_prepare(st, sql, strlen(sql)) || mysql_stmt_param_count(st) != 3 || mysql_stmt_bind_param(st, b) || mysql_stmt_execute(st)) printf(\"refusé\\n\");", "else { mysql_stmt_bind_result(st, r); while (!mysql_stmt_fetch(st)) printf(\"%d %s\\n\", id, nom); }", "mysql_stmt_close(st); mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE meuble (id INT PRIMARY KEY, nom VARCHAR(100));", "INSERT INTO meuble VALUES (1, 'Petit lustre'), (2, 'Chaise'), (3, 'Grand lustre'), (4, 'Lustre'), (5, 'Lustre cassé');"], sortie: "5 Lustre cassé\n1 Petit lustre" },
      indices: [
        "Quatre morceaux : quoi, où ça ressemble, dans quel ordre, quelle page.",
        "« Contient » : <code>LIKE</code>, et un % de chaque côté du trou, collés par <code>CONCAT</code>.",
        "Le tri vient avant la page. Et la page, c'est <code>LIMIT ? OFFSET ?</code>."
      ],
      reussite: "Cherche « lustre » : deux par page, et rien ne se perd entre les pages. Cherche « quelque chose de rond » : zéro résultat. « Il y a la baleine », dit Tison."
    }
  ],
  fin: "On relit la liste. Toute la liste. Franche. Têtue. Fidèle. Bavarde. « C'est moi », dit Malice, à chaque ligne. Au bout, elle s'arrête. « Et l'autre page ? La vingt et unième. Même fermée, on peut la regarder à la lumière. » Vous levez le registre devant une bougie, à deux, sans respirer.",
  acquis: "Tu sais montrer une longue liste par pages, et ne pas oublier la dernière.",
  suite: "Illisible. Les lettres se marchent dessus, comme s'il y en avait des deux côtés. On devine <em>elle mourra</em>. Le reste se brouille. « Dimanche, dit Malice. Dix-huit heures. » Elle souffle la bougie. Cette nuit-là, au château, personne ne dort. Sauf le capitaine : il croit qu'il a des canons."
};
