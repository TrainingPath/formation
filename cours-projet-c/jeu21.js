/* Leçon 21 — « Le vingt et unième don », épisode 21 : la valeur du stock, une transaction qu'on laisse ouverte, le bout de la ligne, le bout du texte.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "La chute",
  decor: "don-defense",
  decorFin: "don-rire",
  avant: "Elle est tombée de la tour, sur ses pieds. Le vingt et unième parrain, c'est celui qui écrivait les blagues.",
  debut: "« Pétard-Mouillé », dit-il. C'est son nom. « J'avais dit : <em>elle mourra de rire</em>. Pour faire joli. Et la nuit, j'ai compris : un don se réalise toujours. À la lettre. Alors je t'ai envoyé des blagues. Mauvaises, exprès. Une par semaine. Pour t'habituer. » On est dimanche. Il est dix heures.",
  but: "Tenir jusqu'à dix-huit heures sans la faire rire. Et lire la dernière page.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Défense de rire. Mme Garde-Fou lui lit le règlement des douves. Tison parle du temps. Toi, tu fais les comptes, c'est ce qu'il y a de plus triste : ce que valent les meubles qui restent à vendre.",
      demande: "Qu'affiche ce programme ?",
      montre: ["double service_valeur_stock(const Meuble *tab, int n) {", "    double total = 0.0;", "    for (int i = 0; i < n; i++)", "        total += tab[i].prix_achat * tab[i].stock_vente;", "    return total;", "}", "", "int main(void) {", "    Meuble tab[] = { { 12.0, 2 }, { 4.5, 4 }, { 90.0, 0 } };", "    printf(\"%.2f\\n\", service_valeur_stock(tab, 3));", "}"],
      reponses: ["42.00"],
      faux: [
        { t: "106.50", non: "Tu comptes un exemplaire de chaque. Regarde le second nombre de chaque fiche." },
        { t: "132.00", non: "Le dernier vaut quatre-vingt-dix. Mais il n'en reste aucun." },
        { t: "42", non: "<code>%.2f</code> : toujours deux chiffres après la virgule." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef struct { double prix_achat; int stock_vente; } Meuble;", "@"] },
      indices: [
        "Chaque fiche : un prix, puis un nombre d'exemplaires.",
        "Deux fois douze, d'abord.",
        "Puis quatre fois quatre et demi. Et rien, pour le troisième."
      ],
      reussite: "Quarante-deux écus. Voilà tout ce qui reste à vendre. Et le reste ? Il n'est pas perdu : il est loué. Et ce matin, les charrettes reviennent. Un lustre. Des chaises. Des gens dessus.",
      trouve: "Une fonction pure additionne, et ne touche à rien."
    },
    {
      type: "toucher", code: true,
      recit: "Les parrains arrivent. Dix magiciens, dix dragons, vingt manteaux à noter. Une écriture rate. Et depuis, tout ce qu'on enregistre disparaît : la machine attend, la porte ouverte, une décision que personne n'a prise.",
      demande: "Touche la ligne qui s'en va sans décider.",
      choix: [
        { t: "mysql_query(c, \"START TRANSACTION\");", non: "Elle ouvre. Il faudra que quelqu'un ferme." },
        { t: "if (dao_inserer(c, id) != 0) return ERR_DB;", oui: true },
        { t: "if (dao_retirer(c, id) != 0) { mysql_query(c, \"ROLLBACK\"); return ERR_DB; }", non: "Celle-là efface, puis s'en va. C'est ainsi qu'on part." },
        { t: "mysql_query(c, \"COMMIT\");", non: "Elle valide. Encore faut-il arriver jusqu'à elle." }
      ],
      preuve: { lang: "c", corrige: "if (dao_inserer(c, id) != 0) { mysql_query(c, \"ROLLBACK\"); return ERR_DB; }", dans: ["#include \"base.h\"", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "static int dao_inserer(MYSQL *c, int id) { (void)id; return mysql_query(c, \"INSERT INTO table_absente VALUES (1)\"); }", "static int dao_retirer(MYSQL *c, int id) { (void)id; return mysql_query(c, \"UPDATE vestiaire SET libres = libres - 1\"); }", "static Code service_ranger(MYSQL *c, int id) {", "@", "return OK;", "}", "int main(void) {", "    MYSQL *c = ouvrir();", "    service_ranger(c, 7);", "    mysql_query(c, \"UPDATE vestiaire SET libres = 20\");", "    mysql_close(c);", "    c = ouvrir(); mysql_query(c, \"SELECT libres FROM vestiaire\");", "    MYSQL_RES *res = mysql_store_result(c); printf(\"%s places notées\\n\", mysql_fetch_row(res)[0]);", "    mysql_free_result(res); mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE vestiaire (libres INT);", "INSERT INTO vestiaire VALUES (0);"], sortie: "20 places notées" },
      indices: [
        "Une transaction ouverte doit finir. Il n'y a que deux façons.",
        "Deux lignes peuvent quitter la fonction. Compare-les.",
        "L'une des deux n'a pas pris le temps d'effacer."
      ],
      reussite: "Elle partait en laissant la porte ouverte, et tout ce qui venait ensuite s'envolait. Les vingt manteaux sont rangés. Il est dix-sept heures cinquante.",
      trouve: "Une transaction finit toujours : COMMIT, ou ROLLBACK."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dix-huit heures. La page s'ouvre. Clac, clac, clac : ELLE MOURRA DE RIRE. Il avait dit vrai. Malice se mord les lèvres. Tison, lui, regarde ton programme. « Il s'arrête où ? » Tu essaies, sur autre chose.",
      demande: "Qu'affiche ce programme ?",
      montre: ["char texte[] = \"Un peu.\\nBeaucoup.\";", "for (int i = 0; texte[i] != '\\n'; i++)", "    printf(\"%c\", texte[i]);"],
      reponses: ["Un peu."],
      faux: [
        { t: "Un peu.\nBeaucoup.", non: "Il s'arrête au premier <code>'\\n'</code> qu'il rencontre. Où est-il ?" },
        { t: "Beaucoup.", non: "Il commence au début, comme tout le monde." }
      ],
      preuve: { lang: "c" },
      indices: [
        "Il avance signe par signe. Qu'est-ce qui le fait s'arrêter ?",
        "Un retour à la ligne.",
        "Il y en a un, au milieu."
      ],
      reussite: "Il s'arrête au bout de la ligne. Mais le bout de la ligne, ce n'est pas la fin. Tu soulèves la dernière page. Il y a quelque chose d'écrit, au dos.",
      trouve: "<code>'\\n'</code> : la ligne est finie. <code>'\\0'</code> : le texte est fini."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Au dos ? dit Pétard-Mouillé. Je ne sais plus. C'était il y a vingt et un ans. J'étais ému. » Malice a les joues gonflées, et les yeux qui brillent. Elle ne tiendra plus très longtemps.",
      demande: "Écris la boucle for qui affiche don, signe par signe, jusqu'au bout du texte. Le compteur s'appelle i.",
      reponses: ["for (int i = 0; don[i] != '\\0'; i++) printf(\"%c\", don[i]);", "for (int i = 0; don[i] != '\\0'; i++) { printf(\"%c\", don[i]); }", "for (int i = 0; don[i] != '\\0'; i++) putchar(don[i]);", "for (int i = 0; don[i] != '\\0'; i++) { putchar(don[i]); }", "for (int i = 0; don[i]; i++) printf(\"%c\", don[i]);", "for (int i = 0; don[i] != 0; i++) printf(\"%c\", don[i]);", "for (int i = 0; i < (int)strlen(don); i++) printf(\"%c\", don[i]);"],
      faux: [
        { t: "for (int i = 0; don[i] != '\\n'; i++) printf(\"%c\", don[i]);", non: "C'est de nouveau le bout de la ligne. Va jusqu'au signe que l'on ne voit pas." },
        { t: "for (int i = 0; don[i] != '0'; i++) printf(\"%c\", don[i]);", non: "Le chiffre zéro ? Il n'y est pas. Tu sors du texte, et tu continues dans le noir." },
        { t: "for (int i = 0; i < 40; i++) printf(\"%c\", don[i]);", non: "Quarante, cette fois ? Compter d'avance, c'est exactement ce qui a commencé toute l'histoire." },
        { t: "printf(\"%s\", don);", non: "Cela irait aussi. Mais ce soir, c'est toi qui dois savoir où cela s'arrête. Signe par signe.", marche: true }
      ],
      preuve: { lang: "c", affiche: true, dans: ["#include <stdio.h>", "#include <string.h>", "int main(void) {", "char don[] = \"Le jour de ses vingt et un ans, elle mourra de rire.\\nEt elle en redemandera.\";", "(void)strlen(don);", "@", "}"], sortie: "Le jour de ses vingt et un ans, elle mourra de rire.\nEt elle en redemandera." },
      indices: [
        "La même boucle que tout à l'heure. Un seul signe change.",
        "Pas la fin de la ligne : la fin du texte.",
        "Une barre, un zéro, entre deux apostrophes."
      ],
      reussite: "<em>Et elle en redemandera.</em> On ne redemande rien, quand on est mort. « C'est moi qui ai écrit ça ? » dit Pétard-Mouillé. Il relit. Il s'assied. Le château penche un peu."
    }
  ],
  fin: "Alors il déplie sa feuille. Vingt et un ans qu'il la prépare, la bonne. « C'est l'histoire d'un dragon… » Il s'arrête. Il devient tout pâle. « J'ai oublié la chute. — Ce n'est rien, dit Tison. Elle tombera toujours sur ses pieds. » D'abord, il n'y a qu'un petit bruit, par le nez. Puis Malice éclate.",
  acquis: "Tu sais construire une application en C, étage par étage, et la lire jusqu'au bout.",
  suite: "Elle rit, elle glisse, elle est par terre. Elle ne bouge plus. Autour d'elle, des chaises, des lustres, mille amis, vingt et un parrains. Ce qui se loue revient. Ce qui se vend s'en va. Ce qui se donne reste. Et Malice, morte de rire, ouvre un œil. « Encore. »"
};
