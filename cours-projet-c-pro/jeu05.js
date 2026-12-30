/* Leçon 5 — « Le client d'en bas », épisode 5 : une ligne sans nom devient une fiche, i++ et ++i, tab[n++], l'essai du cas vide.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Le sixième",
  decor: "bas-balance",
  decorFin: "bas-soupiere",
  avant: "La première lettre a trois ans. Une goutte tombe chaque soir, à la même heure. Et quelqu'un mange les biscuits.",
  debut: "Cinq cents brasses. Vous êtes cinq à bord : Mme Embellie, Maître Beaufixe, le capitaine, Tison et toi. La balance du sas a pesé tout le monde, au départ. Tu lis ses mesures dans la base. Il y a six lignes. La sixième a un numéro, un poids, vingt et un kilos. Et pas de nom.",
  but: "Traduire les lignes de la base en fiches, même quand une case est vide.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une petite fonction fait la traduction : trois textes entrent, une fiche sort. Ni base, ni écran. Tu lui donnes la sixième ligne, telle qu'elle est. À la place du nom, la base dit <code>NULL</code>.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["Passager passager_from_fields(const char *id, const char *nom,", "                              const char *kilos) {", "    Passager p = {0};", "    p.id = atoi(id);", "    snprintf(p.nom, sizeof(p.nom), \"%s\", nom ? nom : \"\");", "    p.kilos = atoi(kilos);", "    return p;", "}", "", "int main(void) {", "    Passager p = passager_from_fields(\"6\", NULL, \"21\");", "    printf(\"%d [%s] %d kg\\n\", p.id, p.nom, p.kilos);", "}"],
      reponses: ["6 [] 21 kg"],
      faux: [
        { t: "6 [NULL] 21 kg", non: "<code>nom ? nom : \"\"</code> : s'il n'y a pas de nom, qu'écrit-on à la place ?" },
        { t: "6 [(null)] 21 kg", non: "Ce serait ainsi, sans la petite question au milieu de la ligne. Elle est là exprès." },
        { t: "0 [] 21 kg", non: "Le numéro, on l'a : c'est le premier texte. <code>atoi</code> en fait un nombre." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "#include <stdlib.h>", "typedef struct { int id; char nom[21]; int kilos; } Passager;", "@"] },
      indices: [
        "Deux textes deviennent des nombres. Le troisième reste un texte.",
        "Le point d'interrogation demande : y a-t-il un nom ?",
        "Non. On écrit donc un texte vide, entre les crochets."
      ],
      reussite: "« Personne, vingt et un kilos », résume le capitaine. Il recompte tout le monde, à voix haute, en touchant les épaules. Cinq. Il recommence. Cinq.",
      trouve: "Le mapping est une fonction pure : des textes entrent, une fiche sort. <code>NULL</code> devient un texte vide."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le compteur du sas a deux boutons. L'un dit le nombre, puis avance. L'autre avance, puis dit le nombre. Le capitaine a appuyé sur les deux, et il ne sait plus dans quel ordre.",
      demande: "Qu'est-ce qui s'affiche, sur une seule ligne ?",
      montre: ["int n = 5;", "printf(\"%d \", n++);", "printf(\"%d \", n);", "printf(\"%d\\n\", ++n);"],
      reponses: ["5 6 7"],
      faux: [
        { t: "6 6 7", non: "Le <code>++</code> est derrière : il donne d'abord sa valeur. Il grandira juste après." },
        { t: "5 6 6", non: "À la dernière ligne, le <code>++</code> est devant : il grandit avant de parler." },
        { t: "5 5 6", non: "Entre la première ligne et la deuxième, il a grandi. Il ne l'a pas crié, c'est tout." }
      ],
      preuve: { lang: "c" },
      indices: [
        "<code>n++</code> : il donne sa valeur, puis il grandit.",
        "<code>++n</code> : il grandit, puis il donne sa valeur.",
        "Suis <code>n</code>, ligne après ligne : 5, puis…"
      ],
      reussite: "Cinq, six, sept. « Alors, on est combien ? » demande Tison. Le capitaine referme la balance, tout doucement. « Six. J'ai peur que ce soit six. »",
      trouve: "<code>n++</code> donne, puis grandit. <code>++n</code> grandit, puis donne."
    },
    {
      type: "toucher", code: true,
      recit: "On range tout ce monde dans un tableau de six cases, de 0 à 5. Une ligne arrive, elle devient une fiche, on la pose dans sa case, et l'on passe à la suivante.",
      demande: "Quelle ligne le fait ?",
      montre: ["int n = 0;", "while ((row = mysql_fetch_row(res)))", "    @"],
      choix: [
        { t: "tab[++n] = passager_from_fields(row[0], row[1], row[2]);", non: "Il grandit avant de ranger. La case 0 reste vide, et le sixième passager tombe hors du tableau." },
        { t: "tab[n] = passager_from_fields(row[0], row[1], row[2]);", non: "Tout le monde dans la même case. Le dernier s'assied sur les genoux des autres." },
        { t: "tab[n++] = passager_from_fields(row[0], row[1], row[2]);", oui: true },
        { t: "tab[0] = passager_from_fields(row[n++], row[1], row[2]);", non: "Tu avances dans la ligne, pas dans le tableau." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "typedef struct { int id; char nom[21]; int kilos; } Passager;", "static Passager passager_from_fields(const char *id, const char *nom, const char *kilos) { Passager p = {0}; p.id = atoi(id ? id : \"0\"); snprintf(p.nom, sizeof(p.nom), \"%s\", nom ? nom : \"\"); p.kilos = atoi(kilos ? kilos : \"0\"); return p; }", "int main(void) {", "MYSQL *c = ouvrir(); MYSQL_ROW row;", "Passager *tab = calloc(6, sizeof(Passager));", "mysql_query(c, \"SELECT id, nom, kilos FROM passager ORDER BY id\");", "MYSQL_RES *res = mysql_store_result(c);", "@", "printf(\"%d fiches, de %s à [%s]\\n\", n, tab[0].nom, tab[5].nom);", "mysql_free_result(res); free(tab); mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE passager (id INT, nom VARCHAR(20), kilos INT);", "INSERT INTO passager VALUES (1, 'Embellie', 54), (2, 'Beaufixe', 71), (3, 'Tirandeau', 68), (4, 'Tison', 4), (5, 'toi', 60), (6, NULL, 21);"], sortie: "6 fiches, de Embellie à []" },
      indices: [
        "La première fiche va dans la case 0. Et <code>n</code> vaut 0, au départ.",
        "Il faut donc se servir de <code>n</code>, et seulement ensuite le faire grandir.",
        "Le <code>++</code> se met du côté où l'on finit."
      ],
      reussite: "Six fiches, de la case 0 à la case 5. La dernière n'a pas de nom, mais elle a une place. « Vingt et un kilos, dit Tison. Où ça ? » Il regarde sous sa chaise.",
      trouve: "<code>tab[n++]</code> : on range, puis on passe à la case suivante."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un jour, quelqu'un trouvera cette petite question inutile, et l'enlèvera. Ce jour-là, il faut qu'un essai crie. Le premier vérifie le numéro. À toi d'écrire celui du sixième passager.",
      demande: "Exige que pour \"6\", <code>NULL</code> et \"21\", le nom de la fiche soit vide.",
      montre: ["CHECK(passager_from_fields(\"1\", \"Embellie\", \"54\").id == 1);", "@"],
      reponses: ["CHECK(passager_from_fields(\"6\", NULL, \"21\").nom[0] == '\\0');", "CHECK(strcmp(passager_from_fields(\"6\", NULL, \"21\").nom, \"\") == 0);", "CHECK(passager_from_fields(\"6\", NULL, \"21\").nom[0] == 0);", "CHECK(strlen(passager_from_fields(\"6\", NULL, \"21\").nom) == 0);", "CHECK(!passager_from_fields(\"6\", NULL, \"21\").nom[0]);"],
      faux: [
        { t: "CHECK(passager_from_fields(\"6\", NULL, \"21\").nom == \"\");", non: "Deux textes comparés avec <code>==</code> : ce sont deux adresses. Regarde plutôt le premier signe." },
        { t: "CHECK(passager_from_fields(\"6\", \"\", \"21\").nom[0] == '\\0');", non: "Un nom vide, ce n'est pas un nom absent. C'est l'absence qu'il faut essayer." },
        { t: "CHECK(passager_from_fields(\"6\", NULL, \"21\").nom[0] == '0');", non: "Le chiffre zéro ? Il manque une barre devant : la marque de la fin." },
        { t: "CHECK(passager_from_fields(\"6\", NULL, \"21\").id == 6);", non: "C'est vrai. Mais on parlait de son nom." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "#include <stdlib.h>", "#include <string.h>", "typedef struct { int id; char nom[21]; int kilos; } Passager;", "static int garde = 1, ok, ko;", "static Passager passager_from_fields(const char *id, const char *nom, const char *kilos) { Passager p = {0}; p.id = atoi(id); const char *n = garde && !nom ? \"\" : nom; snprintf(p.nom, sizeof(p.nom), \"%s\", n ? n : \"(null)\"); p.kilos = atoi(kilos); return p; }", "#define CHECK(cond) do { if (cond) ok++; else ko++; } while (0)", "static void essais(void) {", "ok = ko = 0;", "@", "printf(\"%d réussi(s), %d raté(s)\\n\", ok, ko);", "}", "int main(void) { essais(); garde = 0; printf(\"sans la garde : \"); essais(); (void)strlen; (void)strcmp; }"], sortie: "2 réussi(s), 0 raté(s)\nsans la garde : 1 réussi(s), 1 raté(s)" },
      indices: [
        "Le même appel que dans l'essai du dessus, avec les trois textes du sixième.",
        "Un texte vide commence tout de suite par la marque de la fin.",
        "Regarde donc son premier signe : <code>.nom[0]</code>."
      ],
      reussite: "Deux réussis. Tu enlèves la garde, pour voir : le second crie aussitôt. Un essai vaut par ce qu'il attrape. Au-dessus de vos têtes, quelque chose éternue."
    }
  ],
  fin: "On soulève le couvercle de la grande soupière, juste au-dessus de la chaudière. Dedans : un garçon de huit ans, terreux jusqu'aux genoux, des miettes, et un pot. « Je m'appelle Cresson. Lui, c'est Gontran. C'est un tournesol. Il a soif. » Tous les soirs, à 20 h 12, il l'arrose. « Plic, dit Tison. C'était toi. »",
  acquis: "Tu sais traduire une ligne de la base en fiche, et l'essayer jusque dans ses trous.",
  suite: "À Port-au-Sec, il ne pleut plus, et Gontran penche. Alors Cresson a écrit, lui aussi. <em>Bonjour, le fond de la mer. Vous qui avez tant d'eau, pourriez-vous me louer un arrosoir ?</em> Il a jeté la bouteille. « On t'a répondu ? — Pas encore. C'est pour ça que je viens. »"
};
