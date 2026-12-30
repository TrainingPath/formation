/* Leçon 11 — « Le client d'en bas », épisode 11 : ce que change une vraie location, un essai qui ne vaut qu'une fois, le travail d'intégration, avant et après.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Croisé quelqu'un",
  decor: "bas-retourne",
  decorFin: "bas-marmite",
  avant: "Tison s'est éteint, et Cresson l'a rallumé, avec la dernière allumette. On a bouché le trou avec du pain.",
  debut: "Minuit. 1 050 brasses. Un instant, plus rien ne bouge. Et puis tout tombe. Sur le plafond. Les assiettes, la soupe, le capitaine. La table, non : elle est vissée. Elle pend maintenant au-dessus de vos têtes. « 0 h 01, écrit le capitaine, étalé. Tout est par terre. Par terre est en haut. »",
  but: "Vérifier ce qui change pour de vrai, dans une vraie base.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le Grand-Pépin n'est pas cassé. Il n'y en a qu'un. Dans la base aussi : <code>stock_location</code> vaut 1. Le service refuse quand il n'y en a plus. On l'appelle deux fois, avec une vraie base derrière.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["int avant = dao_stock_loc(c, PEPIN);", "service_louer(c, CRESSON, PEPIN, 2);", "service_louer(c, TISON, PEPIN, 2);", "int apres = dao_stock_loc(c, PEPIN);", "printf(\"%d\\n\", apres - avant);"],
      reponses: ["-1"],
      faux: [
        { t: "-2", non: "Le second demande un parapluie qui n'est plus là. On lui dit non, et le stock ne bouge pas." },
        { t: "0", non: "Le premier l'a eu, lui. Il manque donc quelque chose sur l'étagère." },
        { t: "1", non: "Après, moins avant. Est-ce qu'il y en a plus qu'au début ?" }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "enum { TISON = 4, CRESSON = 7, PEPIN = 1 };", "static int dao_stock_loc(MYSQL *c, int id) { char q[99]; snprintf(q, sizeof q, \"SELECT stock_location FROM parapluie WHERE id = %d\", id); mysql_query(c, q); MYSQL_RES *r = mysql_store_result(c); int n = atoi(mysql_fetch_row(r)[0]); mysql_free_result(r); return n; }", "static Code service_louer(MYSQL *c, int qui, int quoi, int jours) { if (dao_stock_loc(c, quoi) <= 0) return ERR_STOCK; char q[199]; mysql_query(c, \"START TRANSACTION\"); snprintf(q, sizeof q, \"INSERT INTO location VALUES (%d, %d, %d)\", qui, quoi, jours); mysql_query(c, q); snprintf(q, sizeof q, \"UPDATE parapluie SET stock_location = stock_location - 1 WHERE id = %d\", quoi); mysql_query(c, q); mysql_query(c, \"COMMIT\"); return OK; }", "int main(void) {", "MYSQL *c = ouvrir();", "@", "mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE parapluie (id INT PRIMARY KEY, stock_location INT);", "CREATE TABLE location (utilisateur_id INT, parapluie_id INT, jours INT);", "INSERT INTO parapluie VALUES (1, 1);"] },
      indices: [
        "Le premier appel réussit. Il en restait un.",
        "Le second arrive, et l'étagère est vide.",
        "Un de moins, donc. Après, moins avant."
      ],
      reussite: "Un seul est parti. Chaque morceau marchait déjà, essayé tout seul. Ici, on vérifie qu'ils marchent ensemble, avec la vraie base. C'est plus lent, et c'est plus vrai.",
      trouve: "Un essai d'intégration regarde l'effet réel : ce qui a changé dans la base."
    },
    {
      type: "toucher", code: true,
      recit: "On relance l'essai pour être sûr. Vert. On le relance encore : rouge. Personne n'a touché à rien. « Lui aussi, il s'est retourné », dit Tison. Au premier essai, il y avait trois ombrelles.",
      demande: "Touche la ligne qui ne sera vraie qu'une seule fois.",
      choix: [
        { t: "int avant = dao_stock_loc(c, OMBRELLE);", non: "Elle demande combien il y en a, maintenant. Elle le demandera encore demain." },
        { t: "Code r = service_louer(c, CRESSON, OMBRELLE, 2);", non: "Il en reste encore : elle réussit, cette fois-ci aussi." },
        { t: "CHECK(r == OK);", non: "Et c'est bien ce qui arrive. Deux fois de suite." },
        { t: "CHECK(avant == 3 && dao_stock_loc(c, OMBRELLE) == 2);", oui: true }
      ],
      preuve: { lang: "c", corrige: "CHECK(dao_stock_loc(c, OMBRELLE) == avant - 1);", dans: ["#include \"base.h\"", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "enum { CRESSON = 7, OMBRELLE = 2 };", "static int dao_stock_loc(MYSQL *c, int id) { char q[99]; snprintf(q, sizeof q, \"SELECT stock_location FROM parapluie WHERE id = %d\", id); mysql_query(c, q); MYSQL_RES *r = mysql_store_result(c); int n = atoi(mysql_fetch_row(r)[0]); mysql_free_result(r); return n; }", "static Code service_louer(MYSQL *c, int qui, int quoi, int jours) { (void)qui; (void)jours; if (dao_stock_loc(c, quoi) <= 0) return ERR_STOCK; char q[99]; snprintf(q, sizeof q, \"UPDATE parapluie SET stock_location = stock_location - 1 WHERE id = %d\", quoi); return mysql_query(c, q) ? ERR_DB : OK; }", "static int ko;", "#define CHECK(cond) do { if (!(cond)) ko++; } while (0)", "static void essai(MYSQL *c) {", "ko = 0;", "@", "(void)avant;", "printf(\"%s\\n\", ko ? \"rouge\" : \"vert\");", "}", "int main(void) { MYSQL *c = ouvrir(); essai(c); essai(c); mysql_close(c); }", "// --- base.sql ---", "CREATE TABLE parapluie (id INT PRIMARY KEY, stock_location INT);", "INSERT INTO parapluie VALUES (2, 3);"], sortie: "vert\nvert" },
      indices: [
        "Qu'est-ce qui n'est plus pareil, la deuxième fois ?",
        "Le stock : trois, puis deux.",
        "Une ligne parie sur un nombre précis."
      ],
      reussite: "Elle récitait des nombres par cœur. On compare plutôt avec ce qu'il y avait juste avant : un de moins, quel que soit le départ. L'essai repasse au vert, et il y reste.",
      trouve: "On compare avant et après, jamais avec un nombre appris par cœur."
    },
    {
      type: "ordonner",
      recit: "Et pour repartir d'une base propre à chaque fois ? On en prend une neuve, on s'en sert, et on la jette. Tourteau a renversé sa liste, lui aussi. Il a les pinces en l'air et les papiers au plafond.",
      demande: "Range le travail d'intégration, du premier geste au dernier.",
      morceaux: ["Démarrer une base neuve, à côté", "Attendre qu'elle réponde", "Y charger le plan : <code>schema.sql</code>", "Lancer <code>make integration</code>", "Jeter la base"],
      indices: [
        "On ne charge rien dans une base qui ne répond pas encore.",
        "Les essais ont besoin des tables, et les tables viennent du plan.",
        "Et on ne la jette qu'à la toute fin."
      ],
      reussite: "Une base neuve à chaque passage : personne n'hérite du désordre d'un autre. « Je voudrais un plafond neuf à chaque passage », dit le capitaine. Il est assis dans la soupe.",
      trouve: "En CI, une base jetable : on la démarre, on attend, on charge le plan, on essaie, on jette."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Avant de dormir, au plafond, on écrit l'essai qui restera. Le stock d'avant est déjà dans <code>avant</code>. La location est faite.",
      demande: "En deux lignes : relis le stock de <code>PEPIN</code> dans <code>apres</code> ; exige qu'il y en ait un de moins qu'avant.",
      montre: ["int avant = dao_stock_loc(c, PEPIN);", "Code r = service_louer(c, CRESSON, PEPIN, 2);", "CHECK(r == OK);", "@"],
      reponses: ["int apres = dao_stock_loc(c, PEPIN);\nCHECK(apres == avant - 1);", "int apres = dao_stock_loc(c, PEPIN);\nCHECK(avant - apres == 1);", "int apres = dao_stock_loc(c, PEPIN);\nCHECK(apres + 1 == avant);", "int apres = dao_stock_loc(c, PEPIN);\nCHECK(avant == apres + 1);"],
      faux: [
        { t: "int apres = dao_stock_loc(c, PEPIN);\nCHECK(apres < avant);", non: "Moins qu'avant, oui. Mais s'il en partait douze d'un coup, tu applaudirais aussi." },
        { t: "int apres = dao_stock_loc(c, PEPIN);\nCHECK(apres == 0);", non: "Un nombre appris par cœur. Il sera faux dès qu'on en aura deux." },
        { t: "int apres = avant - 1;\nCHECK(apres == avant - 1);", non: "Tu n'as rien relu. Tu as écrit la réponse à la place de la base." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "enum { CRESSON = 7, PEPIN = 1 };", "static int ko, emporte;", "static int dao_stock_loc(MYSQL *c, int id) { char q[99]; snprintf(q, sizeof q, \"SELECT stock_location FROM parapluie WHERE id = %d\", id); mysql_query(c, q); MYSQL_RES *r = mysql_store_result(c); int n = atoi(mysql_fetch_row(r)[0]); mysql_free_result(r); return n; }", "static Code service_louer(MYSQL *c, int qui, int quoi, int jours) { (void)qui; (void)jours; char q[99]; snprintf(q, sizeof q, \"UPDATE parapluie SET stock_location = stock_location - %d WHERE id = %d\", emporte, quoi); return mysql_query(c, q) ? ERR_DB : OK; }", "#define CHECK(cond) do { if (!(cond)) ko++; } while (0)", "static void essai(MYSQL *c, int combien) {", "ko = 0; emporte = combien;", "@", "(void)apres;", "printf(\"%s\\n\", ko ? \"rouge\" : \"vert\");", "}", "int main(void) { MYSQL *c = ouvrir(); essai(c, 1); essai(c, 12); essai(c, 0); essai(c, 1); mysql_close(c); }", "// --- base.sql ---", "CREATE TABLE parapluie (id INT PRIMARY KEY, stock_location INT);", "INSERT INTO parapluie VALUES (1, 40);"], sortie: "vert\nrouge\nrouge\nvert" },
      indices: [
        "La première ligne ressemble beaucoup à celle d'<code>avant</code>.",
        "Un de moins, exactement.",
        "« Exactement », c'est deux signes égal."
      ],
      reussite: "Vert quand il en part un. Rouge quand il en part douze, rouge quand il n'en part aucun. Tu te couches sur la lampe. Et c'est là que quelque chose éclaire le hublot."
    }
  ],
  fin: "Une lumière. Un sous-marin ! Une marmite d'étain, toute ronde, la tête en bas. Elle passe si près qu'on pourrait se serrer la main. Au hublot, une dame, à l'envers, un arrosoir à la main. Elle vous voit. Elle salue. Tout le monde salue. Et puis plus rien, que le noir.",
  acquis: "Tu sais vérifier l'effet réel d'une location, dans une base neuve à chaque fois.",
  suite: "« 0 h 17, écrit le capitaine. Croisé quelqu'un. » Sa main tremble. « C'était notre reflet, dit Maître Beaufixe. La pression. — Un reflet, dit Tison, ça ne salue pas en premier. » Cresson a le nez collé à la vitre. « Elle avait un arrosoir », dit-il. Il sourit. « C'est pour moi. »"
};
