/* Leçon 14 — « Le vingt et unième don », épisode 14 : lire une ligne entière, l'Entrée restée dans le tampon, sortir d'une boucle affolée, l'écran qui délègue.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Bête",
  decor: "don-ecoute",
  decorFin: "don-scene",
  avant: "Elle vaut son pesant d'or. Et elle a invité tout le monde, même celui qu'on n'avait pas invité.",
  debut: "ELLE SERA BÊTE. Alors, on ne lui a rien appris : à quoi bon ? Elle s'est débrouillée. Lire, dans le catalogue. Compter, avec les prix. Le reste, en écoutant aux portes, du temps où il y avait des portes. « Je parle quatre langues, dit Malice. Mais seulement pour louer des chaises. »",
  but: "Écouter les gens au clavier, sans rien inventer et sans rien perdre.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Page 14. La quatorzième marraine avait tenu à taper son don elle-même, sur le clavier de la machine. Elle a tapé : <em>bête de scène</em>. La machine n'a gardé que le premier mot.",
      demande: "Comment lire toute la ligne, espaces comprises ?",
      montre: ["char don[50] = \"\";", "scanf(@, don);", "printf(\"ELLE SERA %s\\n\", don);"],
      choix: [
        { t: "\"%49s\"", non: "C'est ce qu'il y avait. <code>%s</code> s'arrête à la première espace, et trouve cela normal." },
        { t: "\" %49[^\\n]\"", oui: true },
        { t: "\"%49[^ ]\"", non: "« Tout, sauf une espace. » Il s'arrête donc exactement au même endroit." },
        { t: "\"%49d\"", non: "Un nombre ? Elle a tapé des mots. Il ne prend rien." }
      ],
      preuve: { lang: "c", entree: "bête de scène", dans: ["#include <stdio.h>", "int main(void) {", "@", "}"], sortie: "ELLE SERA bête de scène" },
      indices: [
        "Où finit la ligne ? Quand on appuie sur Entrée.",
        "Entre crochets, on dit ce que l'on accepte. Avec un accent circonflexe, ce que l'on refuse.",
        "Tout, sauf un retour à la ligne."
      ],
      reussite: "<em>Bête de scène.</em> La marraine était une grande tragédienne. On a gardé un mot sur trois, et ce n'était pas le bon. « Je le savais, dit Malice. Enfin, je l'espérais. »",
      trouve: "<code>%s</code> s'arrête à l'espace. <code>%49[^\\n]</code> lit toute la ligne. Elle sera bête de scène."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Au comptoir, la machine est hantée. On tape un numéro. Elle demande : « on le loue ? », et elle répond toute seule. Tu essaies. Tu tapes 7, Entrée. Puis o, Entrée.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int id;", "char reponse;", "scanf(\"%d\", &id);", "scanf(\"%c\", &reponse);", "if (reponse == 'o') printf(\"C'est fait.\\n\");", "else printf(\"Tant pis.\\n\");"],
      reponses: ["Tant pis."],
      faux: [
        { t: "C'est fait.", non: "Tu as bien tapé o. Mais elle n'est pas allée jusque-là. Qu'y avait-il juste derrière le 7 ?" }
      ],
      preuve: { lang: "c", entree: "7\no" },
      indices: [
        "Tu as appuyé sur quatre touches. Compte-les.",
        "<code>%d</code> prend le 7, et s'arrête. Que reste-t-il dans le tampon ?",
        "Le signe suivant est une Entrée. Et <code>%c</code> prend le signe suivant."
      ],
      reussite: "Pas de fantôme : une Entrée oubliée. Elle attendait dans le tampon, et c'est elle qu'on a lue. Entre deux questions, on le vide : <code>vider_entree()</code>.",
      trouve: "Après <code>%d</code>, un <code>'\\n'</code> reste dans le tampon. On le vide avant la suite."
    },
    {
      type: "toucher", code: true,
      recit: "Un vieux monsieur n'a pas compris qu'il fallait un numéro. Il tape « trône ». La machine s'affole : Choix ? Choix ? Choix ? Elle ne sait pas lire ce mot, elle le laisse là, et elle le retrouve à chaque tour.",
      demande: "Quelle ligne l'arrête à temps ?",
      montre: ["int choix = -1;", "do {", "    printf(\"Choix ?\\n\");", "    @", "    if (choix == 1) printf(\"Catalogue\\n\");", "} while (choix != 0);", "printf(\"Au revoir.\\n\");"],
      choix: [
        { t: "scanf(\"%d\", &choix);", non: "C'est celle qui s'affole. Elle n'a rien lu, et ne le dit à personne." },
        { t: "if (scanf(\"%d\", &choix) == 1) break;", non: "Tu sors dès que quelqu'un répond correctement. C'est vexant." },
        { t: "if (scanf(\"%d\", &choix) != 1) break;", oui: true },
        { t: "if (choix != 1) break;", non: "Tu n'as rien lu du tout. Elle dit au revoir avant qu'on ait dit bonjour." }
      ],
      preuve: { lang: "c", entree: "1\ntrône", dans: ["#include <stdio.h>", "int main(void) {", "@", "}"], sortie: "Choix ?\nCatalogue\nChoix ?\nAu revoir." },
      indices: [
        "<code>scanf</code> rend quelque chose. Personne ne l'écoute.",
        "Il dit combien de valeurs il a réussi à lire.",
        "On en voulait une. Si ce n'est pas une, on sort."
      ],
      reussite: "Il n'a rien pu lire : on s'arrête, poliment. « Je voulais juste m'asseoir », dit le vieux monsieur. On lui apporte un banc.",
      trouve: "<code>scanf</code> rend le nombre de valeurs lues. On l'écoute, lui aussi."
    },
    {
      type: "ecrire", comme: "code",
      recit: "L'écran est comme un garçon de café : il note la commande, il la porte en cuisine, il rapporte l'assiette. Il ne goûte pas. Il ne discute pas le prix.",
      demande: "En deux lignes : range dans r la réponse de service_louer. Puis affiche sa phrase, avec code_message, et va à la ligne.",
      montre: ["/* Code service_louer(MYSQL *c, int uid,", "                      int id, int jours); */", "void ui_louer(MYSQL *c, const Utilisateur *u) {", "    int id, jours;", "    printf(\"Meuble ? \");", "    scanf(\"%d\", &id);", "    printf(\"Jours ? \");", "    scanf(\"%d\", &jours);", "    @", "}"],
      reponses: ["Code r = service_louer(c, u->id, id, jours);\nprintf(\"%s\\n\", code_message(r));", "Code r = service_louer(c, u->id, id, jours);\nputs(code_message(r));"],
      faux: [
        { t: "Code r = service_louer(c, u.id, id, jours);\nprintf(\"%s\\n\", code_message(r));", non: "<code>u</code> est une adresse : une flèche, pour entrer." },
        { t: "Code r = service_louer(c, u->id, id, jours);\nprintf(\"%d\\n\", r);", non: "Il lira « 1 ». Un quoi ? Quelqu'un sait en faire une phrase." },
        { t: "service_louer(c, u->id, id, jours);\nprintf(\"C'est fait.\\n\");", non: "Et si c'était non ? Tu n'as pas attendu la réponse de la cuisine." }
      ],
      preuve: { lang: "c", entree: "7\n3", dans: ["#include <stdio.h>", "typedef int MYSQL;", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "typedef struct { int id; } Utilisateur;", "static Code service_louer(MYSQL *c, int uid, int id, int jours) { (void)c; return uid == 5 && id == 7 && jours == 3 ? ERR_STOCK : ERR_DB; }", "static const char *code_message(Code r) { return r == ERR_STOCK ? \"Plus en stock.\" : r == OK ? \"C'est à vous.\" : \"?\"; }", "@", "int main(void) { MYSQL c = 0; Utilisateur u = { 5 }; ui_louer(&c, &u); }"], sortie: "Meuble ? Jours ? Plus en stock." },
      indices: [
        "Deux gestes : demander, puis dire.",
        "Le service veut quatre choses, dans l'ordre. La deuxième est dans la fiche de <code>u</code>.",
        "Pour dire : <code>%s</code>, et la fonction qui fait une phrase d'un code."
      ],
      reussite: "Elle demande, elle transmet, elle répète. Demain, on remplacera la console par un perroquet, et le service n'en saura rien. « Un perroquet, dit Tison. Tu peux préciser ? »"
    }
  ],
  fin: "On pousse la table contre le mur : cela fait une scène. Malice y monte en chaussettes, sa boîte de papiers brûlés sous le bras. Et elle joue les blagues. Les molles. Les nulles. Celle du ramoneur. Le valet s'accroche au rideau. Le capitaine se tape la cuisse. Même le roi fait un drôle de bruit.",
  acquis: "Tu sais lire au clavier sans te laisser hanter, et laisser l'écran ne faire que son métier.",
  suite: "Dans le noir, quelque chose d'énorme s'est posé sur le toit. Personne ne l'entend. Il écoute. À chaque rire, une ardoise tremble. Et puis Malice, sur sa table, rit à son tour. Un tout petit peu. Là-haut, il s'arrête net de respirer."
};
