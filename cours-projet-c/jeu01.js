/* Leçon 1 — « Le vingt et unième don », épisode 1 : ce qui n'a rien à faire dans ui.c, à qui parle services.c, l'affichage qui donne son avis, un prototype dans services.h.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Hélas",
  decor: "don-baquet",
  decorFin: "don-tableau",
  debut: "Lundi 1er novembre. On arrive à Coupe-Court en baquet : le pont-levis est loué. À la grille : INTERDIT AUX DRAGONS. « C'est un chien », dis-tu. Le capitaine regarde Tison. « Il a des ailes. — De race. » Dedans, plus rien. Ni trône, ni fourchette, ni escalier. Le roi loue, ou vend, tout ce qui pourrait blesser sa fille.",
  but: "Couper en trois un programme qui fait tout.",
  etapes: [
    {
      type: "toucher",
      recit: "Pour tenir la boutique, une vieille machine, et un seul fichier, long comme un couloir : il affiche, il décide, il range. Tu le coupes en morceaux. Premier morceau, <code>ui.c</code>. Il parle aux gens, et rien d'autre.",
      demande: "Quelle ligne n'a rien à faire dans <code>ui.c</code> ?",
      choix: [
        { t: "<code>printf(\"Quel meuble ? \");</code>", non: "Poser la question, c'est exactement son métier." },
        { t: "<code>scanf(\"%d\", &amp;id);</code>", non: "Écouter la réponse aussi. Il la transmet, sans rien en penser." },
        { t: "<code>if (stock == 0) refuser();</code>", oui: true },
        { t: "<code>printf(\"%s\\n\", message);</code>", non: "Il répète ce qu'on lui a dit de dire. Il n'a rien décidé." }
      ],
      indices: [
        "Trois de ces lignes parlent à quelqu'un, ou l'écoutent.",
        "La quatrième tranche.",
        "Celle qui dit non a sa place un étage plus bas."
      ],
      reussite: "Refuser, c'est décider. Cette ligne déménage dans <code>services.c</code>, et n'existera qu'une fois : deux copies d'une règle finissent toujours par se contredire.",
      trouve: "<code>ui.c</code> montre et écoute. <code>services.c</code> décide."
    },
    {
      type: "ecrire",
      recit: "Reste-t-il un trône ? Il y en avait trois. La base le sait, tout en bas. Mais chaque étage ne parle qu'à celui d'en dessous, comme dans un immeuble bien élevé.",
      demande: "<code>ui.c → services.c → ? → MySQL</code>. Quel fichier manque ?",
      reponses: ["dao.c", "dao", "dao.h", "le dao"],
      faux: [
        { t: "db.c", non: "Lui tient la porte ouverte : la connexion. Il ne pose pas les questions." },
        { t: "main.c", non: "Il est tout en haut : c'est lui qui a allumé la lumière." },
        { t: "modele.h", non: "C'est le vocabulaire. Tout le monde s'en sert, à tous les étages." }
      ],
      indices: [
        "C'est le seul à parler SQL.",
        "Son nom tient en trois lettres, venues de l'anglais.",
        "Data Access Object."
      ],
      reussite: "Un trône. Les deux autres sont loués, dit la base, jusqu'à la Saint-Glinglin. Le service écoute, et ne sait même pas qu'il existe une base.",
      trouve: "<code>ui.c</code> → <code>services.c</code> → <code>dao.c</code> → MySQL. On ne saute pas d'étage."
    },
    {
      type: "toucher", code: true,
      recit: "Dans la grande salle, un Tableau : vingt lignes de petits volets. Clac, clac, clac. La première dit HELAS, ELLE GRANDIRA. Dans la base, il est écrit : <em>Elle grandira.</em> C'est tout.",
      demande: "Touche la ligne qui donne son avis.",
      choix: [
        { t: "const char *texte = lire_page(1);", non: "Elle va chercher la phrase dans la base. Elle la rapporte telle quelle." },
        { t: "char ligne[80];", non: "De la place, et rien dedans." },
        { t: "majuscules(ligne, texte);", non: "Elle parle plus fort. Elle ne dit rien de plus." },
        { t: "printf(\"HELAS, %s\\n\", ligne);", oui: true }
      ],
      preuve: { lang: "c", corrige: "printf(\"%s\\n\", ligne);", dans: ["#include <stdio.h>", "#include <ctype.h>", "const char *lire_page(int jour) { return jour == 1 ? \"Elle grandira.\" : \"\"; }", "void majuscules(char *ou, const char *quoi) { while ((*ou++ = (char)toupper((unsigned char)*quoi++))) { } }", "int main(void) {", "@", "}"], sortie: "ELLE GRANDIRA." },
      indices: [
        "Un mot, sur le Tableau, n'est pas dans la base.",
        "Quelqu'un l'a ajouté en route.",
        "Il est écrit en toutes lettres, entre guillemets."
      ],
      reussite: "« Hélas » n'a jamais été dans la base. C'est l'affichage qui soupirait. Un écran montre ce qu'on lui donne : il n'a pas à être triste.",
      trouve: "« Hélas » n'était pas dans la base. C'est l'écran qui l'ajoutait."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste à annoncer ce que sait faire <code>services.c</code>. Cela s'écrit dans <code>services.h</code> : le sommaire, sans les chapitres. Une seule fonction, ce soir. Elle regarde un meuble, et promet de ne pas y toucher.",
      demande: "Déclare service_peut_louer : elle reçoit m, l'adresse d'un Meuble en lecture seule, et rend un entier.",
      montre: ["/* services.h */", "#include \"modele.h\"", "", "@"],
      reponses: ["int service_peut_louer(const Meuble *m);"],
      faux: [
        { t: "int service_peut_louer(Meuble *m);", non: "Elle pourrait changer le meuble. Il manque la promesse : un mot, devant le type." },
        { t: "int service_peut_louer(const Meuble m);", non: "Sans étoile, tu lui donnes une copie du meuble entier. Elle attend son adresse." },
        { t: "service_peut_louer(const Meuble *m);", non: "Et que rend-elle ? Le type de la réponse vient tout devant." },
        { t: "int service_peut_louer(const Meuble *m) {", non: "Tu commences le chapitre. Dans un sommaire, la ligne finit par un point-virgule." }
      ],
      preuve: { lang: "c", options: { averti: true }, dans: ["// --- modele.h ---", "#ifndef MODELE_H", "#define MODELE_H", "typedef struct { int stock_location; } Meuble;", "#endif", "// --- services.h ---", "@", "// --- services.c ---", "#include \"modele.h\"", "#include \"services.h\"", "int service_peut_louer(const Meuble *m) { return m->stock_location > 0; }", "// --- main.c ---", "#include <stdio.h>", "#include \"modele.h\"", "#include \"services.h\"", "int main(void) { Meuble trone = { 1 }, epee = { 0 }; printf(\"trone : %d, epee : %d\\n\", service_peut_louer(&trone), service_peut_louer(&epee)); }"], sortie: "trone : 1, epee : 0" },
      indices: [
        "D'abord ce qu'elle rend, puis son nom, puis ce qu'elle reçoit.",
        "Lecture seule : <code>const</code>. L'adresse d'un Meuble : une étoile.",
        "Et l'on finit par un point-virgule, pas par une accolade."
      ],
      reussite: "Une ligne, et tout le monde sait à qui demander. La boutique pourra changer d'écran sans rien réapprendre. « C'est propre », dit le roi Prudent IV, avec inquiétude."
    }
  ],
  fin: "Clac, clac, clac. Un mot disparaît du Tableau. Un seul. Au pied du mur, une jeune femme est assise par terre : les chaises ont des coins, on les a louées. « Je m'appelle Mal, dit-elle. — Vous avez mal ? — Non. C'est mon nom. » Elle regarde la ligne. « C'est mieux, sans. »",
  acquis: "Tu sais couper un programme en étages : montrer, décider, ranger.",
  suite: "« Il y a vingt lignes, dis-tu. — Le vingt et unième don, on ne l'affiche pas. On le connaît. Dimanche 21, j'aurai vingt et un ans. Et je mourrai. » Elle le dit comme on donne l'heure. Elle sort un papier aux bords brûlés. « En attendant, on m'écrit des blagues. »"
};
