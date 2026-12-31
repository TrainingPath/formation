/* Leçon 5 — « Le vingt et unième don », épisode 5 : atoi sans chiffre, une colonne NULL, mysql_free_result, recopier une ligne dans une fiche.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Mille",
  decor: "don-sablier",
  decorFin: "don-fenetre",
  avant: "Elle s'appelle Malice, depuis toujours : le Tableau coupait son prénom au bout de trois lettres.",
  debut: "Vendredi. Le Tableau dit : ELLE AURA 0 AMI. Alors, depuis vingt ans, on la laisse tranquille. Cinq minutes de conversation, pas une de plus : Mme Garde-Fou a un sablier. « On ne voulait pas qu'elle s'attache », dit le roi. Malice a eu le temps de lire. Surtout le catalogue des meubles. Elle le sait par cœur.",
  but: "Faire remonter les lignes de la base, sans en abîmer une seule.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tout ce qui remonte de la base est du texte, même les nombres. C'est <code>atoi</code> qui en refait des entiers. Avant de lui confier quoi que ce soit, tu l'essaies sur deux étiquettes du garde-meuble.",
      demande: "Qu'affiche ce programme ?",
      montre: ["printf(\"%d\\n\", atoi(\"12 chaises\"));", "printf(\"%d\\n\", atoi(\"douze chaises\"));"],
      reponses: ["12\n0"],
      faux: [
        { t: "12\n12", non: "Il ne lit pas les mots. Il lit des chiffres, et s'arrête au premier qui n'en est pas un." },
        { t: "0\n0", non: "La première commence par des chiffres : il les prend, et laisse les chaises." },
        { t: "12\ndouze", non: "Un entier, il a promis un entier. Même quand il ne trouve rien." }
      ],
      preuve: { lang: "c" },
      indices: [
        "Il lit de gauche à droite, tant que ce sont des chiffres.",
        "Et s'il n'y en a aucun ?",
        "Il ne se plaint pas. Il rend le plus petit nombre qui ne veuille rien dire."
      ],
      reussite: "Pas de chiffre, pas de plainte : il rend 0, et l'on n'en sait rien. Tu ouvres la page 5. <em>Elle aura mille amis.</em> En toutes lettres.",
      trouve: "<code>atoi</code> : sans chiffre, il rend 0, et se tait. Elle aura mille amis."
    },
    {
      type: "toucher", code: true,
      recit: "Le garde-meuble remonte, ligne après ligne. Au paravent, le programme tombe. On n'a jamais su où ranger ce paravent. Dans la base, sa catégorie n'est pas vide : elle est <code>NULL</code>.",
      demande: "À quelle ligne tombe-t-il ?",
      choix: [
        { t: "m.id = atoi(row[0]);", non: "Il a un numéro, comme tout le monde. Celle-là passe." },
        { t: "snprintf(m.nom, sizeof(m.nom), \"%s\", row[1]);", non: "Son nom, on le connaît : Paravent." },
        { t: "m.categorie_id = atoi(row[2]);", oui: true },
        { t: "printf(\"%d %s\\n\", m.id, m.nom);", non: "On n'arrive jamais jusque-là." }
      ],
      preuve: { lang: "c", corrige: "m.categorie_id = row[2] ? atoi(row[2]) : 0;", dans: ["#include \"base.h\"", "typedef struct { int id; char nom[101]; int categorie_id; } Meuble;", "int main(void) {", "MYSQL *c = ouvrir();", "mysql_query(c, \"SELECT id, nom, categorie_id FROM meuble\");", "MYSQL_RES *res = mysql_store_result(c);", "MYSQL_ROW row = mysql_fetch_row(res);", "Meuble m;", "@", "mysql_free_result(res);", "mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE meuble (id INT PRIMARY KEY, nom VARCHAR(100) NOT NULL, categorie_id INT);", "INSERT INTO meuble VALUES (7, 'Paravent', NULL);"], sortie: "7 Paravent" },
      indices: [
        "Trois colonnes : le numéro, le nom, la catégorie.",
        "L'une des trois n'a pas de texte du tout.",
        "Et une fonction essaie quand même de la lire."
      ],
      reussite: "<code>NULL</code>, ce n'est pas un texte vide. C'est : pas de texte. On demande avant de lire : <code>row[2] ? atoi(row[2]) : 0</code>. « Sans catégorie, dit Malice. On s'entendra bien. »",
      trouve: "Une case NULL donne un pointeur NULL : on le teste avant de s'en servir."
    },
    {
      type: "toucher", code: true,
      recit: "Cela marche. Une fois, dix fois, mille fois : Tison s'est endormi sur la touche. Et la machine gonfle, gonfle. Elle garde quelque chose qu'elle devrait rendre.",
      demande: "Quelle ligne manque ?",
      montre: ["int meuble_lister(MYSQL *c, Meuble tab[], int max) {", "    if (mysql_query(c, \"SELECT id FROM meuble\")) return -1;", "    MYSQL_RES *res = mysql_store_result(c);", "    MYSQL_ROW row;", "    int n = 0;", "    while ((row = mysql_fetch_row(res)) && n < max)", "        tab[n++].id = atoi(row[0]);", "    @", "    return n;", "}"],
      choix: [
        { t: "mysql_close(c);", non: "Tu fermes la porte derrière toi. Le suivant restera dehors." },
        { t: "mysql_free_result(res);", oui: true },
        { t: "free(tab);", non: "Ce tableau n'est pas à toi. C'est celui qui t'appelle qui l'a prêté." },
        { t: "res = NULL;", non: "Tu oublies où elle est. Elle est toujours là." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "typedef struct { int id; } Meuble;", "@", "int main(void) {", "MYSQL *c = ouvrir();", "Meuble tab[2];", "for (int i = 0; i < 3; i++) printf(\"%d \", meuble_lister(c, tab, 2));", "printf(\"%d %d\\n\", tab[0].id, tab[1].id);", "mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE meuble (id INT PRIMARY KEY);", "INSERT INTO meuble VALUES (7), (8), (9);"], sortie: "2 2 2 7 8" },
      indices: [
        "Qu'as-tu emprunté à la base, dans cette fonction ?",
        "Une fois recopié dans les fiches, tu n'en as plus besoin.",
        "En anglais, rendre, libérer : <em>free</em>. Et ce n'est pas le tableau."
      ],
      reussite: "La base prête ses résultats. On les recopie, et on les rend. Chaque fois. Même quand on est pressé, même quand cela finit mal. Tison se réveille. « Quoi ? »",
      trouve: "Un <code>mysql_store_result</code>, un <code>mysql_free_result</code>. Toujours."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dans le catalogue, tout le monde a un numéro. Mais certains meubles ont perdu leur étiquette : leur nom est NULL. Il faut les faire remonter quand même, sans tomber, et sans déborder.",
      demande: "En deux lignes : la colonne 0 va dans tab[n].id ; la colonne 1, dans tab[n].nom, avec snprintf. NULL donne un texte vide.",
      montre: ["while ((row = mysql_fetch_row(res)) && n < max) {", "    @", "    n++;", "}"],
      reponses: ["tab[n].id = atoi(row[0]);\nsnprintf(tab[n].nom, sizeof(tab[n].nom), \"%s\", row[1] ? row[1] : \"\");"],
      faux: [
        { t: "tab[n].id = atoi(row[0]);\ntab[n].nom = row[1];", non: "Un tableau de signes ne se remplit pas avec un égal. Il faut recopier, signe après signe : c'est le métier de <code>snprintf</code>." },
        { t: "tab[n].id = atoi(row[0]);\nsnprintf(tab[n].nom, sizeof(tab[n].nom), \"%s\", row[1]);", non: "Et quand il n'y a pas d'étiquette ? Demande d'abord si <code>row[1]</code> existe." },
        { t: "tab[n].id = row[0];\nsnprintf(tab[n].nom, sizeof(tab[n].nom), \"%s\", row[1] ? row[1] : \"\");", non: "<code>row[0]</code> est du texte. Quelqu'un sait en faire un entier." },
        { t: "tab[n].id = atoi(row[0]);\nstrcpy(tab[n].nom, row[1]);", non: "Elle recopie sans regarder la place, et tombe quand il n'y a rien à recopier." }
      ],
      preuve: { lang: "c", options: { averti: true }, dans: ["#include \"base.h\"", "typedef struct { int id; char nom[101]; } Meuble;", "int main(void) {", "MYSQL *c = ouvrir();", "mysql_query(c, \"SELECT id, nom FROM meuble ORDER BY id\");", "MYSQL_RES *res = mysql_store_result(c);", "MYSQL_ROW row;", "Meuble tab[5];", "int n = 0, max = 5;", "@", "mysql_free_result(res);", "for (int i = 0; i < n; i++) printf(\"%d [%s]\\n\", tab[i].id, tab[i].nom);", "mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE meuble (id INT PRIMARY KEY, nom VARCHAR(100));", "INSERT INTO meuble VALUES (7, 'Trône'), (8, NULL);"], sortie: "7 [Trône]\n8 []" },
      indices: [
        "La première est un nombre : tu connais celui qui les refait.",
        "<code>snprintf</code> veut : où, combien de place, le modèle, et le texte.",
        "Le texte : s'il existe, lui ; sinon, deux guillemets sans rien dedans. Un point d'interrogation, deux points."
      ],
      reussite: "Tout remonte, avec ou sans étiquette. Le service recevra de belles fiches, et ne saura jamais qu'il y a eu du SQL."
    }
  ],
  fin: "Clac, clac, clac. MILLE. « On les mettrait où ? » demande le roi. Malice est déjà à la fenêtre. Dehors, deux cents clients font la queue pour louer une fourchette. Elle ouvre. Elle n'avait jamais ouvert. « Bonjour ! » crie-t-elle. Deux cents personnes lèvent la tête. Et deux cents mains.",
  acquis: "Tu sais recopier les lignes de la base dans des fiches, et rendre ce que tu empruntes.",
  suite: "Ils la connaissent tous. Quand on vient louer une chaise, on demande de ses nouvelles. « On nous a dit de ne pas vous parler, crie une dame. Alors on vous a écrit ! » Malice se retourne. Mme Garde-Fou devient très rouge. « Sous le toit. Neuf cent douze lettres. Par prudence. »"
};
