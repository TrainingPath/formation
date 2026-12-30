/* Leçon 2 — « Le vingt et unième don », épisode 2 : mysql_config --libs, mysql_query qui rend 0, row[1], une fonction qui rend -1 quand la requête est refusée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Deux quoi ?",
  decor: "don-copie",
  decorFin: "don-berceau",
  avant: "Un mot de trop a quitté le Tableau. Le 21, à cause d'un don reçu au berceau, c'est la princesse qui doit partir.",
  debut: "« Que fait un dragon qui a perdu la flamme ? Il demande du feu. » Dessous, au crayon rouge : <em>4/20, la chute est molle</em>. Il en arrive une chaque lundi, sous sa fenêtre, sans signature. Mal corrige, et remet la copie dehors. Le lendemain, elle n'y est plus. Tison renifle. « Ça sent la poudre mouillée. » Pour un chien, il parle bien.",
  but: "Ouvrir la porte de la base, et lui poser une question.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La base est à la cave. Pour lui parler, il te faut la bibliothèque de MySQL. Tu as inclus <code>mysql.h</code> : gcc connaît les mots. Mais au moment de lier, il bute : <code>undefined reference to `mysql_init'</code>.",
      demande: "Que lui manque-t-il ?",
      montre: ["gcc app.c $(mysql_config @) -o app"],
      choix: [
        { t: "--cflags", non: "Cela dit où sont les mots. Il les a déjà lus. C'est celui qui fait le travail qu'il ne trouve pas." },
        { t: "--libs", oui: true },
        { t: "--version", non: "Cela donne un numéro. gcc va chercher un fichier de ce nom-là." },
        { t: "--socket", non: "Cela dit où le serveur écoute. gcc, lui, n'écoute personne." }
      ],
      preuve: { lang: "bash", dans: ["# app.c", "#include <mysql/mysql.h>", "#include <stdio.h>", "int main(void) { MYSQL *c = mysql_init(NULL); printf(\"%s\\n\", c ? \"la poignée est prête\" : \"rien\"); mysql_close(c); return 0; }", "# terminal", "@", "./app"], sortie: "la poignée est prête" },
      indices: [
        "Les mots, il les comprend. Il cherche ceux qui savent les faire.",
        "En anglais, une bibliothèque se dit <em>library</em>.",
        "On l'abrège, et on la met au pluriel."
      ],
      reussite: "La poignée tourne. Compiler, c'est comprendre les mots. Lier, c'est trouver ceux qui savent les faire : ils sont dans la bibliothèque.",
      trouve: "<code>mysql_config --libs</code> : où gcc trouve le travail déjà fait."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Ta première question à la base : combien de dons ? La phrase est juste, la table existe, et la base répond toujours très poliment.",
      demande: "Qu'affiche ce programme ?",
      montre: ["if (mysql_query(c, \"SELECT COUNT(*) FROM don\"))", "    printf(\"Elle refuse.\\n\");", "else", "    printf(\"Elle veut bien.\\n\");"],
      reponses: ["Elle veut bien."],
      faux: [
        { t: "Elle refuse.", non: "<code>mysql_query</code> rend 0 quand tout va bien. Et 0, pour un <code>if</code>, c'est non." },
        { t: "Elle refuse.\nElle veut bien.", non: "C'est l'un ou l'autre. Jamais les deux." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "int main(void) {", "MYSQL *c = ouvrir();", "@", "mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE don (id INT PRIMARY KEY);"] },
      indices: [
        "Que rend cette fonction, quand il n'y a pas d'erreur ?",
        "Le numéro de l'erreur. Et quand il n'y en a pas…",
        "Zéro. Reste à savoir ce qu'un <code>if</code> pense de zéro."
      ],
      reussite: "Zéro erreur : voilà ce que dit ce 0. En C, beaucoup de fonctions répondent ainsi. La base, elle, répond : 21 dons. Le Tableau n'a que vingt lignes.",
      trouve: "<code>mysql_query</code> rend 0 quand tout va bien. Dans la base, il y a 21 dons."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On ne lit qu'une page par jour : la reliure est ensorcelée, pour qu'on ne regarde pas les cadeaux d'avance. Page 2 : <em>Elle aura le dernier mot.</em> Le Tableau, lui, dit ELLE AURA 2. L'ancien programme écrivait <code>row[0]</code>.",
      demande: "Qu'écrire à la place, pour lire le texte ?",
      montre: ["mysql_query(c, \"SELECT id, texte FROM page_du_jour\");", "MYSQL_RES *res = mysql_store_result(c);", "MYSQL_ROW row = mysql_fetch_row(res);", "printf(\"ELLE AURA %s\\n\", @);"],
      reponses: ["row[1]"],
      faux: [
        { t: "row[0]", non: "C'est ce qu'il y avait. La première colonne, c'est le numéro de la page." },
        { t: "row[2]", non: "Il n'y a que deux colonnes, et l'on compte à partir de zéro." },
        { t: "res[1]", non: "<code>res</code>, c'est tout le tableau de résultats. La ligne que tu as prise en main s'appelle <code>row</code>." },
        { t: "row[\"texte\"]", non: "En C, une ligne est un tableau : on y entre par un numéro, pas par un nom." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "int main(void) {", "MYSQL *c = ouvrir();", "@", "mysql_free_result(res);", "mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE page_du_jour (id INT PRIMARY KEY, texte VARCHAR(100));", "INSERT INTO page_du_jour VALUES (2, 'le dernier mot');"], sortie: "ELLE AURA le dernier mot" },
      indices: [
        "Les colonnes arrivent dans l'ordre du <code>SELECT</code>.",
        "Le numéro d'abord, le texte ensuite.",
        "La première porte le numéro 0."
      ],
      reussite: "Vingt et un ans qu'on se demande : deux quoi ? Le roi avait prévu deux chapeaux. C'était le numéro de la page. « Le dernier mot, répète Mal. Enfin. » Et personne n'ajoute rien.",
      trouve: "<code>row[0]</code>, <code>row[1]</code>… : les colonnes, dans l'ordre du <code>SELECT</code>. Elle aura le dernier mot."
    },
    {
      type: "ecrire", comme: "code",
      recit: "À toi. Une fonction compte les meubles qui restent. Si la base refuse, elle doit pouvoir le dire. Il suffit d'un nombre impossible : on n'a jamais vu un château avec −1 meuble.",
      demande: "En une ligne : envoie SELECT COUNT(*) FROM meuble par c. Si c'est refusé, rends -1.",
      montre: ["int nb_meubles(MYSQL *c) {", "    @", "    MYSQL_RES *res = mysql_store_result(c);", "    MYSQL_ROW row = mysql_fetch_row(res);", "    int n = atoi(row[0]);", "    mysql_free_result(res);", "    return n;", "}"],
      reponses: ["if (mysql_query(c, \"SELECT COUNT(*) FROM meuble\")) return -1;", "if (mysql_query(c, \"SELECT COUNT(*) FROM meuble\")) { return -1; }", "if (mysql_query(c, \"SELECT COUNT(*) FROM meuble\") != 0) return -1;", "if (mysql_query(c, \"SELECT COUNT(*) FROM meuble\") != 0) { return -1; }"],
      faux: [
        { t: "mysql_query(c, \"SELECT COUNT(*) FROM meuble\");", non: "Tu demandes, et tu n'écoutes pas la réponse. Si c'est non, la suite tombe dans le vide." },
        { t: "if (!mysql_query(c, \"SELECT COUNT(*) FROM meuble\")) return -1;", non: "Tu abandonnes quand tout va bien. 0, c'est le succès." },
        { t: "if (mysql_query(\"SELECT COUNT(*) FROM meuble\")) return -1;", non: "Par quelle connexion ? Elle passe avant la question." },
        { t: "if (mysql_query(c, \"SELECT * FROM meuble\")) return -1;", non: "Tu fais remonter tous les meubles, et tu lis le numéro du premier. Demande plutôt qu'on les compte." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "@", "int main(void) {", "MYSQL *c = ouvrir();", "printf(\"il en reste %d\\n\", nb_meubles(c));", "mysql_query(c, \"RENAME TABLE meuble TO brouette\");", "printf(\"sans la table : %d\\n\", nb_meubles(c));", "mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE meuble (id INT PRIMARY KEY);", "INSERT INTO meuble VALUES (7), (8), (9);"], sortie: "il en reste 3\nsans la table : -1" },
      indices: [
        "Un seul <code>if</code>, et l'appel est dans ses parenthèses.",
        "Elle rend 0 si c'est accepté, autre chose sinon : pas besoin de comparer.",
        "La connexion d'abord, la question entre guillemets, et <code>return -1;</code> au bout."
      ],
      reussite: "Quarante et un meubles, dans un château qui en avait neuf mille. « On a beaucoup loué, dit le roi. Par prudence. »"
    }
  ],
  fin: "Le soir, à la cuisine, Mme Garde-Fou raconte. Elle garde son casque. « Vingt parrains, au baptême. Dix magiciens, dix dragons. Chacun son don. Et puis un vingt et unième, énorme, que personne n'avait invité. Il se penche sur le berceau. <em>Le jour de ses vingt et un ans, elle mourra…</em> Et là, le tonnerre. »",
  acquis: "Tu sais ouvrir la base, lui poser une question, et entendre quand elle dit non.",
  suite: "« Et ensuite ? — Il a dit : <em>Je reviendrai ce jour-là. Je ne raterais ça pour rien au monde.</em> » Dans la cour, douze canons regardent le ciel. Depuis ce soir-là, plus un dragon n'entre à Coupe-Court. Tison, sous la table, fait très bien le chien."
};
