/* Leçon 19 — « Le vingt et unième don », épisode 19 : stderr pour le journal, ce qui ne s'écrit pas dans un journal, getenv, une configuration qui manque.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Un mot rouge",
  decor: "don-journal",
  decorFin: "don-flamme",
  avant: "Elle sera heureuse, et Maître Oubliette a retrouvé son don. Il reste deux jours.",
  debut: "La ligne 19 n'a qu'un mot : ERREUR. « On en a beaucoup parlé, dit le roi. On en a conclu… » Il ne finit pas. « Que c'était moi, dit Malice. Tu peux le dire. Je l'ai lu à cinq ans, avec le doigt. » Elle hausse une épaule. Une seule. Tison, pour une fois, ne trouve rien à dire.",
  but: "Séparer ce qu'on montre, ce qu'on note, et ce qu'on tait.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Le soir du baptême, le dix-neuvième parrain n'arrivait pas. La machine l'a noté dans son journal. Mais elle tenait son journal au même endroit que les dons. Et le Tableau affiche tout ce qu'on écrit là.",
      demande: "Comment le noter sans que le Tableau l'affiche ?",
      montre: ["@", "printf(\"ELLE ARRIVERA TOUJOURS A TEMPS\\n\");"],
      choix: [
        { t: "printf(\"[ERREUR] parrain 19 en retard\\n\");", non: "C'est ce qu'il y avait. <code>printf</code> parle à tout le monde." },
        { t: "fprintf(stdout, \"[ERREUR] parrain 19 en retard\\n\");", non: "<code>stdout</code>, c'est la même sortie que <code>printf</code>. Un autre nom, la même porte." },
        { t: "fprintf(stderr, \"[ERREUR] parrain 19 en retard\\n\");", oui: true },
        { t: "// [ERREUR] parrain 19 en retard", non: "Le Tableau est propre. Mais demain, personne ne saura ce qui s'est passé." }
      ],
      preuve: { lang: "bash", dans: ["# tableau.c", "#include <stdio.h>", "int main(void) {", "@", "return 0;", "}", "# terminal", "gcc tableau.c -o tableau", "./tableau > affiche.txt 2> journal.txt", "echo \"Tableau : $(cat affiche.txt)\"", "echo \"Journal : $(cat journal.txt)\""], sortie: "Tableau : ELLE ARRIVERA TOUJOURS A TEMPS\nJournal : [ERREUR] parrain 19 en retard" },
      indices: [
        "Un programme a deux sorties. L'une pour les gens.",
        "L'autre pour ceux qui réparent.",
        "Standard error, en abrégé."
      ],
      reussite: "C'est le parrain qui était en retard. Le mot rouge était pour lui. « Pas pour moi », dit Malice. Elle le dit deux fois. La seconde, on l'entend à peine.",
      trouve: "<code>stderr</code> pour le journal, <code>stdout</code> pour les gens. Elle arrivera toujours à temps."
    },
    {
      type: "toucher",
      recit: "Tu relis le vieux journal, roulé sous le registre. Un journal est utile, mais il traîne partout : on l'imprime, on l'envoie, on emballe du poisson dedans.",
      demande: "Laquelle de ces lignes n'aurait jamais dû y entrer ?",
      choix: [
        { t: "<code>[INFO] connecté à la base bapteme</code>", non: "Rien de secret : tout le monde sait qu'il y a une base." },
        { t: "<code>[INFO] don 3 : 35 signes lus, 12 gardés</code>", non: "Précieuse, celle-là. Relis-la donc, lentement." },
        { t: "<code>[INFO] mot de passe : pesant-dor-13</code>", oui: true },
        { t: "<code>[ERREUR] parrain 19 en retard</code>", non: "Un ennui, l'heure, et qui : c'est exactement à cela que sert un journal." }
      ],
      indices: [
        "Trois de ces lignes aident à comprendre ce qui s'est passé.",
        "La quatrième aide quelqu'un d'autre.",
        "Que ferait le baron, avec cette ligne-là ?"
      ],
      reussite: "Jamais un secret dans un journal. Mais tu regardes l'autre ligne. Trente-cinq signes lus, douze gardés. La machine l'avait dit, dès le premier soir. Maître Paraphe s'est levé.",
      trouve: "Un journal se lit : ni mot de passe, ni secret. Il disait, depuis le début, que les dons étaient coupés."
    },
    {
      type: "toucher", code: true,
      recit: "« Je l'ai vu le premier soir, dit-il. J'ai pensé : je le dirai demain. Et le lendemain, tout le monde pleurait déjà. » C'est sa première phrase entière. Il te rend l'ancien programme. Le mot de passe est écrit dedans.",
      demande: "Où le programme devrait-il le prendre ?",
      montre: ["const char *pass = @;"],
      choix: [
        { t: "\"pesant-dor-13\"", non: "Qui lit le programme lit le mot de passe. Et Git n'oublie rien." },
        { t: "\"DB_PASSWORD\"", non: "C'est le nom de la boîte. Il faut regarder dedans." },
        { t: "getenv(\"DB_PASSWORD\")", oui: true },
        { t: "getenv(\"pesant-dor-13\")", non: "Tu cherches une boîte qui porterait le nom du secret. Il n'y en a pas, et c'est heureux." }
      ],
      preuve: { lang: "c", dans: ["#define _POSIX_C_SOURCE 200809L", "#include <stdio.h>", "#include <stdlib.h>", "static void ouvrir(void) {", "@", "printf(\"%s\\n\", pass ? pass : \"rien\");", "}", "int main(void) { setenv(\"DB_PASSWORD\", \"abricot\", 1); ouvrir(); setenv(\"DB_PASSWORD\", \"noisette\", 1); ouvrir(); }"], sortie: "abricot\nnoisette" },
      indices: [
        "Pas dans le programme. On le lui dira au démarrage.",
        "Il y a un endroit pour cela, hors du code : l'environnement.",
        "Une fonction va y chercher la valeur, si on lui donne le nom de la variable."
      ],
      reussite: "Le programme ne sait plus rien : on le lui souffle, quand il démarre. Mais l'ancien mot de passe ouvre toujours la base. Toute la base. Même la page 21. Même ce soir.",
      trouve: "Un secret vit dans l'environnement : <code>getenv(\"DB_PASSWORD\")</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tout le monde regarde la feuille. Toi, tu finis la ligne, pour ne pas la regarder. Si la variable n'est pas là, le programme le dit dans son journal, et il s'arrête. Il ne fait pas semblant.",
      demande: "En deux lignes : range dans pass la variable DB_PASSWORD. Si elle manque, écris DB_PASSWORD manquant\\n dans le journal, et rends NULL.",
      montre: ["MYSQL *db_connect(void) {", "    @", "    return ouvrir_avec(pass);", "}"],
      reponses: ["const char *pass = getenv(\"DB_PASSWORD\");\nif (!pass) { fprintf(stderr, \"DB_PASSWORD manquant\\n\"); return NULL; }", "const char *pass = getenv(\"DB_PASSWORD\");\nif (pass == NULL) { fprintf(stderr, \"DB_PASSWORD manquant\\n\"); return NULL; }", "char *pass = getenv(\"DB_PASSWORD\");\nif (!pass) { fprintf(stderr, \"DB_PASSWORD manquant\\n\"); return NULL; }", "char *pass = getenv(\"DB_PASSWORD\");\nif (pass == NULL) { fprintf(stderr, \"DB_PASSWORD manquant\\n\"); return NULL; }"],
      faux: [
        { t: "const char *pass = getenv(\"DB_PASSWORD\");\nif (!pass) { printf(\"DB_PASSWORD manquant\\n\"); return NULL; }", non: "Les clients vont lire cela, entre deux armoires. Le journal a sa propre sortie." },
        { t: "const char *pass = getenv(\"DB_PASSWORD\");\nif (!pass) fprintf(stderr, \"DB_PASSWORD manquant\\n\");", non: "Tu l'as dit, et tu continues quand même. Il faut s'arrêter là." },
        { t: "const char *pass = getenv(\"DB_PASSWORD\");\nif (pass) { fprintf(stderr, \"DB_PASSWORD manquant\\n\"); return NULL; }", non: "Tu te plains quand elle est là." }
      ],
      preuve: { lang: "c", dans: ["#define _POSIX_C_SOURCE 200809L", "#include <stdio.h>", "#include <stdlib.h>", "typedef char MYSQL;", "static MYSQL *ouvrir_avec(const char *pass) { static char porte = 'o'; printf(\"on essaie avec %s\\n\", pass ? pass : \"rien du tout\"); return &porte; }", "@", "int main(void) {", "    unsetenv(\"DB_PASSWORD\"); printf(\"%s\\n\", db_connect() ? \"ouvert\" : \"on s'arrête\");", "    setenv(\"DB_PASSWORD\", \"abricot\", 1); printf(\"%s\\n\", db_connect() ? \"ouvert\" : \"on s'arrête\");", "}"], sortie: "on s'arrête\non essaie avec abricot\nouvert" },
      indices: [
        "La première ligne, tu viens de la voir.",
        "<code>getenv</code> rend un pointeur. S'il est nul, il n'y avait rien.",
        "Entre les accolades : <code>fprintf</code>, vers la bonne sortie, puis <code>return</code>."
      ],
      reussite: "Mieux vaut s'arrêter en disant pourquoi que continuer en faisant semblant. « C'est valable pour tout le monde », dit Maître Paraphe. Deux phrases entières, le même soir."
    }
  ],
  fin: "« On pourrait lire la page 21, dit le capitaine. Tout de suite. Savoir. » Personne ne bouge. Malice prend la feuille, et la plie en quatre. « Non. On n'ouvre pas un cadeau avant le jour. » Elle la donne à la bougie. « Et si c'est vrai, je préfère avoir eu deux jours de plus sans le savoir. »",
  acquis: "Tu sais tenir un journal, et garder un secret hors du code.",
  suite: "Sous la fenêtre, une feuille blanche. Mouillée, des deux côtés. Elle sent la poudre, et autre chose : le sel. « Quelqu'un a pleuré dessus », dit Tison. À l'horizon, un éclair. Le vent tourne. « Il arrive ! crie le capitaine. Il a un jour d'avance ! » Il court vers ses canons."
};
