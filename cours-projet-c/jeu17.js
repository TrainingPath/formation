/* Leçon 17 — « Le vingt et unième don », épisode 17 : une place rendue trop tôt, une fuite sur le chemin de l'erreur, qui rend le tableau, réserver et vérifier.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Purée",
  decor: "don-puree",
  decorFin: "don-etoiles",
  avant: "Elle quittera son père le lundi, et reviendra le dimanche, avec son linge. Le roi a rouvert la grille.",
  debut: "ELLE ÉPOUSERA UNE PURÉE DE CAROTTES. Celle-là, on ne l'a jamais comprise. Dans le doute, Maître Lisse, le cuisinier, en prépare une chaque soir, avec une petite couronne de persil. « Elle est très bien élevée, dit-il. Elle ne coule pas. » Malice l'a toujours trouvée un peu froide.",
  but: "Réserver de la mémoire, et la rendre au bon moment.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Page 17 : <em>Elle épousera qui elle voudra, ou personne.</em> L'ancien programme avait noté la phrase dans un bout de mémoire. Puis il l'a rendu. Et la mémoire, c'est comme une chambre d'hôtel : une fois rendue, quelqu'un d'autre s'y installe.",
      demande: "Touche la ligne qui rend la chambre trop tôt.",
      choix: [
        { t: "char *mari = noter(\"qui elle voudra\");", non: "Elle réserve, et elle écrit. Tout va bien, à ce moment-là." },
        { t: "free(mari);", oui: true },
        { t: "char *menu = noter(\"une puree de carottes\");", non: "Le menu prend la première chambre libre. Il ne pouvait pas savoir." },
        { t: "printf(\"ELLE EPOUSERA %s\\n\", mari);", non: "Elle pousse la porte de la bonne chambre. Ce n'est pas sa faute si le client a changé." }
      ],
      preuve: { lang: "c", corrige: "/* pas tout de suite */", dans: ["#include <stdio.h>", "#include <stdlib.h>", "#include <string.h>", "static char *noter(const char *quoi) { char *ou = malloc(64); if (ou) strcpy(ou, quoi); return ou; }", "int main(void) {", "@", "free(menu);", "free(mari);", "}"], sortie: "ELLE EPOUSERA qui elle voudra" },
      indices: [
        "On lit <code>mari</code> à la dernière ligne. Il doit être là jusqu'au bout.",
        "Une ligne le rend, alors qu'on n'a pas fini de s'en servir.",
        "Rendre : <code>free</code>."
      ],
      reussite: "Le client suivant, ce soir-là, c'était le menu du cuisinier. Quand le Tableau est venu lire, il y avait une purée dans le lit.",
      trouve: "Après <code>free</code>, la place est à un autre. Elle épousera qui elle voudra, ou personne."
    },
    {
      type: "toucher", code: true,
      recit: "Combien de meubles reviendront dimanche ? On ne sait pas. Alors on compte les lignes, puis on demande juste la place qu'il faut. Un jour, la machine répond : complet. C'est son droit. Mais on s'en va en oubliant quelque chose.",
      demande: "Touche la ligne qui part sans rien rendre.",
      choix: [
        { t: "MYSQL_RES *res = mysql_store_result(c);", non: "Elle emprunte. Il faudra rendre, mais plus tard." },
        { t: "int total = (int)mysql_num_rows(res);", non: "Elle compte. Compter ne coûte rien." },
        { t: "Meuble *tab = malloc(total * sizeof(Meuble));", non: "Elle demande une chambre, et on lui dit non. Elle n'a rien pris." },
        { t: "if (!tab) return NULL;", oui: true }
      ],
      preuve: { lang: "c", corrige: "if (!tab) { mysql_free_result(res); return NULL; }", dans: ["#include \"base.h\"", "typedef struct { int id; } Meuble;", "#define malloc(n) ((void)(n), NULL)", "static Meuble *meuble_charger(MYSQL *c, int *n) {", "mysql_query(c, \"SELECT id FROM meuble\");", "@", "mysql_free_result(res);", "*n = total;", "return tab;", "}", "int main(void) { MYSQL *c = ouvrir(); int n = 0; if (!meuble_charger(c, &n)) printf(\"complet, et rien ne traîne\\n\"); mysql_close(c); }", "// --- base.sql ---", "CREATE TABLE meuble (id INT);", "INSERT INTO meuble VALUES (7), (8);"], sortie: "complet, et rien ne traîne" },
      indices: [
        "Qu'est-ce qu'on avait déjà en main, à ce moment-là ?",
        "Le résultat de la base. Il attend qu'on le rende.",
        "Une ligne quitte la fonction, tout droit, sans y penser."
      ],
      reussite: "Elle claque la porte, et laisse le résultat de la base sur le lit. Une fuite, dans un couloir où l'on passe une fois par an. Cela reste une fuite.",
      trouve: "On rend tout, même quand on part à cause d'une erreur."
    },
    {
      type: "toucher", code: true,
      recit: "Qui rend ? Celui qui a réservé, ou celui qui s'en sert ? On le décide, et on l'écrit au-dessus de la fonction. Ici, c'est écrit. Tu as affiché tes meubles. Il est minuit.",
      demande: "Que reste-t-il à faire ?",
      montre: ["/* le tableau est à celui qui appelle : à lui de le rendre */", "Meuble *meuble_charger(MYSQL *c, int *n);", "", "Meuble *tab = meuble_charger(c, &n);", "printf(\"%d meubles\\n\", n);", "@"],
      choix: [
        { t: "free(tab);", oui: true },
        { t: "mysql_free_result((MYSQL_RES *)tab);", non: "Celle-là rend les résultats de la base. Ton tableau vient de <code>malloc</code>." },
        { t: "tab = NULL;", non: "Tu perds la clé. La chambre, elle, reste prise." },
        { t: "free(&tab);", non: "Tu rends l'étiquette, pas la chambre." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "typedef struct { int id; } Meuble;", "int main(void) {", "MYSQL *c = NULL;", "int n = 0;", "@", "}", "Meuble *meuble_charger(MYSQL *c, int *n) { (void)c; *n = 2; return calloc(2, sizeof(Meuble)); }"], sortie: "2 meubles" },
      indices: [
        "Le tableau est à toi : on te l'a donné.",
        "Il a été réservé avec <code>malloc</code>.",
        "À un <code>malloc</code> répond toujours le même mot, en quatre lettres."
      ],
      reussite: "Un <code>malloc</code>, un <code>free</code>. Le contrat tient en une ligne au-dessus de la fonction. Personne n'a besoin d'aller voir dedans.",
      trouve: "Celui à qui l'on donne la mémoire la rend. On l'écrit au-dessus de la fonction."
    },
    {
      type: "ecrire", comme: "code",
      recit: "À toi. Le nombre de lignes est dans <code>total</code>. Le résultat de la base est dans <code>res</code>, et il est à rendre, quoi qu'il arrive.",
      demande: "En deux lignes : réserve dans tab la place de total Meuble. Si c'est complet, libère res, puis rends NULL.",
      montre: ["MYSQL_RES *res = mysql_store_result(c);", "int total = (int)mysql_num_rows(res);", "@", "for (int i = 0; i < total; i++)", "    tab[i].id = atoi(mysql_fetch_row(res)[0]);", "mysql_free_result(res);"],
      reponses: ["Meuble *tab = malloc(total * sizeof(Meuble));\nif (!tab) { mysql_free_result(res); return NULL; }", "Meuble *tab = malloc(total * sizeof(Meuble));\nif (tab == NULL) { mysql_free_result(res); return NULL; }", "Meuble *tab = malloc(sizeof(Meuble) * total);\nif (!tab) { mysql_free_result(res); return NULL; }", "Meuble *tab = malloc(sizeof(Meuble) * total);\nif (tab == NULL) { mysql_free_result(res); return NULL; }"],
      faux: [
        { t: "Meuble *tab = malloc(total);\nif (!tab) { mysql_free_result(res); return NULL; }", non: "Deux meubles, dans deux octets ? Il faut la taille d'une fiche, autant de fois." },
        { t: "Meuble *tab = malloc(total * sizeof(Meuble));\nif (!tab) return NULL;", non: "Tu t'en vas, et le résultat reste sur le lit." },
        { t: "Meuble *tab = malloc(total * sizeof(Meuble));", non: "Et si l'on te répond que c'est complet ? La boucle écrira dans le vide." },
        { t: "Meuble *tab = malloc(total * sizeof(Meuble *));\nif (!tab) { mysql_free_result(res); return NULL; }", non: "Tu réserves pour des adresses, pas pour des fiches. Une étoile de trop." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "typedef struct { int id; char nom[101]; } Meuble;", "static int complet;", "static void *reserver(size_t n) { return complet ? NULL : malloc(n); }", "#define malloc reserver", "static Meuble *meuble_charger(MYSQL *c, int *n) {", "mysql_query(c, \"SELECT id FROM meuble ORDER BY id\");", "@", "*n = total;", "return tab;", "}", "int main(void) {", "    MYSQL *c = ouvrir(); int n = 0;", "    Meuble *tab = meuble_charger(c, &n);", "    printf(\"%d meubles, du %d au %d\\n\", n, tab[0].id, tab[n - 1].id);", "    free(tab);", "    complet = 1;", "    printf(\"%s\\n\", meuble_charger(c, &n) ? \"?\" : \"complet\");", "    mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE meuble (id INT);", "INSERT INTO meuble VALUES (7), (8), (9);"], sortie: "3 meubles, du 7 au 9\ncomplet" },
      indices: [
        "La place d'une fiche, <code>sizeof</code>, fois le nombre de fiches.",
        "Si <code>tab</code> ne mène nulle part, il faut partir.",
        "Mais avant de partir, entre les accolades, on rend ce qu'on avait à la base."
      ],
      reussite: "Trois meubles ou trois mille, la place est juste. Et quand il n'y en a pas, on s'en va proprement, en refermant derrière soi."
    }
  ],
  fin: "Maître Lisse retire la couronne de persil. Il la regarde, au creux de sa main. « Vingt ans de fiançailles », dit-il. Malice prend une cuillère. « Je l'aimais bien, dit-elle. Avec des croûtons, je ne dis pas. » Ce soir-là, pour la première fois depuis vingt ans, on sert quelque chose qui croque.",
  acquis: "Tu sais réserver la mémoire qu'il faut, et la rendre par tous les chemins.",
  suite: "Dehors, il manque des étoiles. Elles s'éteignent, puis se rallument, l'une après l'autre : quelque chose de très grand passe devant. Cela fait trois nuits. « Un nuage, dit le roi. — Un nuage n'a pas de queue », dit Malice. Sur le rempart, le capitaine caresse un canon rouge."
};
