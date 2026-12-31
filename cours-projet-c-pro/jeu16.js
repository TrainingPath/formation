/* Leçon 16 — « Le client d'en bas », épisode 16 : les quatre gardes, un aiguillage sans garde, l'essai qui laisserait passer, la ligne du menu.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Il fait jour",
  decor: "bas-mains",
  decorFin: "bas-lueur",
  avant: "« Ça tombe, jour et nuit », disent les lettres. Et Gontran s'est ouvert, tourné vers le fond.",
  debut: "1 600 brasses. Cresson se réveille, et il voit ses mains. Pas la lampe : elle est éteinte. Ses mains. Une lueur bleue descend du hublot. « Il fait jour », dit-il. Tout le monde se lève. Au fond de la mer, il fait jour. « 7 h 44, écrit le capitaine. Il fait jour. » Il souligne. Deux fois.",
  but: "Empiler les gardes, pour que l'une tienne quand l'autre cède.",
  etapes: [
    {
      type: "ordonner",
      recit: "S'il fait jour, on voudra ouvrir le couvercle. Et si l'on se trompe, on se noie. Alors, pour ouvrir, on met quatre gardes, l'une derrière l'autre. Celui qui demande les rencontre dans cet ordre.",
      demande: "Range-les, du plus près de l'écran au plus près de la chose.",
      morceaux: ["Le menu ne montre pas la ligne à tout le monde", "L'aiguillage vérifie le rôle avant d'agir", "Le service refuse, si le rôle ne suffit pas", "La chose demandée doit appartenir à celui qui la demande"],
      indices: [
        "D'abord ce qu'on voit.",
        "Ensuite ce qui se passe quand on tape un numéro.",
        "Et tout au bout, la question la plus précise : est-ce à toi ?"
      ],
      reussite: "La première n'arrête personne : elle évite d'encombrer. Les trois autres sont de vraies portes. Comme un château : la douve, le mur, le garde. On ne mise jamais tout sur la douve.",
      trouve: "Défense en profondeur : plusieurs gardes, dont aucune ne compte sur les autres."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Cette nuit, quelqu'un a retouché l'aiguillage, et la garde du numéro 7 a sauté. Cresson, simple client, tape 7. L'écran affiche ce que le service lui répond.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["const char *service_ouvrir(const Utilisateur *u) {", "    if (u->role != ADMIN) return \"Acces refuse\";", "    return \"On ouvre\";", "}", "", "void aiguillage(const Utilisateur *u, int choix) {", "    switch (choix) {", "    case 7:  puts(service_ouvrir(u));   break;", "    default: puts(\"Pas dans le menu\");  break;", "    }", "}"],
      reponses: ["Acces refuse"],
      faux: [
        { t: "On ouvre", non: "L'aiguillage le laisse passer. Mais il y a encore quelqu'un derrière." },
        { t: "Pas dans le menu", non: "Il l'a tapé quand même. Et l'aiguillage connaît le numéro 7." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef enum { CLIENT, VENDEUR, ADMIN } Role;", "typedef struct { int id; Role role; } Utilisateur;", "@", "int main(void) { const Utilisateur cresson = { 7, CLIENT }; aiguillage(&cresson, 7); }"] },
      indices: [
        "L'aiguillage n'a rien demandé. Il appelle le service.",
        "Le service, lui, pose une question.",
        "Cresson est-il <code>ADMIN</code> ?"
      ],
      reussite: "Une porte a cédé, la suivante a tenu. On l'aurait trouvée inutile, celle-là, hier encore. « Je voulais juste voir », dit Cresson. Le couvercle n'a pas bougé d'un millimètre.",
      trouve: "Quand une garde cède, la suivante tient. C'est pour ce jour-là qu'on en met plusieurs."
    },
    {
      type: "toucher", code: true,
      recit: "On écrit un essai pour chaque frontière. Tison est vendeur. Il range, il compte, il réassortit. Mais les comptes des gens, cela ne regarde que la patronne. Tous les essais passent. C'est justement ce qui m'ennuie.",
      demande: "Touche l'essai qui trouve normal ce qui ne l'est pas.",
      choix: [
        { t: "CHECK(service_statistiques(&cresson) == ERR_DROIT);", non: "Un client ne lit pas les comptes de la boutique. C'est bien ainsi." },
        { t: "CHECK(service_reappro(&tison) == OK);", non: "Réassortir, c'est son métier. Il a même une casquette." },
        { t: "CHECK(service_supprimer_compte(&tison) == OK);", oui: true },
        { t: "CHECK(service_supprimer_compte(&embellie) == OK);", non: "Elle est chez elle." }
      ],
      preuve: { lang: "c", corrige: "CHECK(service_supprimer_compte(&tison) == ERR_DROIT);", dans: ["#include <stdio.h>", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "typedef enum { CLIENT, VENDEUR, ADMIN } Role;", "typedef struct { int id; Role role; } Utilisateur;", "static Code service_statistiques(const Utilisateur *u) { return u->role == ADMIN ? OK : ERR_DROIT; }", "static Code service_reappro(const Utilisateur *u) { return u->role != CLIENT ? OK : ERR_DROIT; }", "static Code service_supprimer_compte(const Utilisateur *u) { return u->role == ADMIN ? OK : ERR_DROIT; }", "int main(void) {", "int ok = 0, ko = 0;", "#define CHECK(cond) do { if (cond) ok++; else ko++; } while (0)", "const Utilisateur cresson = { 7, CLIENT }, tison = { 4, VENDEUR }, embellie = { 1, ADMIN };", "@", "printf(\"%d réussis, %d raté\\n\", ok, ko);", "}"], sortie: "4 réussis, 0 raté" },
      indices: [
        "Qui a le droit de supprimer un compte ?",
        "Deux essais en parlent. Deux personnes différentes.",
        "L'une est la patronne. L'autre a une casquette."
      ],
      reussite: "Il exigeait que la porte soit ouverte. Et comme elle l'était, tout était vert. Un essai peut très bien protéger une erreur. On exige le refus, et la garde revient.",
      trouve: "Un essai de refus pour chaque frontière. Et on relit aussi les essais."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste la politesse : ne montrer cette ligne-là qu'à ceux qui peuvent s'en servir. <code>peut_administrer</code> reçoit <code>u</code>, et répond par oui ou par non.",
      demande: "En une ligne : si <code>u</code> peut administrer, affiche 7) Ouvrir le couvercle, et va à la ligne.",
      montre: ["void afficher_menu(const Utilisateur *u) {", "    printf(\"1) Catalogue\\n2) Louer\\n\");", "    @", "}"],
      reponses: ["if (peut_administrer(u)) printf(\"7) Ouvrir le couvercle\\n\");", "if (peut_administrer(u)) { printf(\"7) Ouvrir le couvercle\\n\"); }", "if (peut_administrer(u)) puts(\"7) Ouvrir le couvercle\");"],
      faux: [
        { t: "printf(\"7) Ouvrir le couvercle\\n\");", non: "Tout le monde la voit. Cresson a déjà le doigt dessus." },
        { t: "if (!peut_administrer(u)) printf(\"7) Ouvrir le couvercle\\n\");", non: "Tu la montres à tous ceux qui n'ont pas le droit." },
        { t: "if (peut_administrer(u)) printf(\"7) Ouvrir le couvercle\");", non: "Il manque le passage à la ligne. La suite se collera au couvercle." },
        { t: "if (u->peut_administrer) printf(\"7) Ouvrir le couvercle\\n\");", non: "Ce n'est pas un champ de la fiche. C'est une fonction : on lui donne <code>u</code>." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef enum { CLIENT, VENDEUR, ADMIN } Role;", "typedef struct { int id; Role role; } Utilisateur;", "static int peut_administrer(const Utilisateur *u) { return u->role == ADMIN; }", "@", "int main(void) { const Utilisateur cresson = { 7, CLIENT }, embellie = { 1, ADMIN }; afficher_menu(&cresson); puts(\"---\"); afficher_menu(&embellie); puts(\"fin\"); }"], sortie: "1) Catalogue\n2) Louer\n---\n1) Catalogue\n2) Louer\n7) Ouvrir le couvercle\nfin" },
      indices: [
        "Une question, puis un affichage.",
        "La fonction reçoit <code>u</code>, tel quel.",
        "Et <code>\\n</code>, tout au bout du texte."
      ],
      reussite: "Un seul programme, et chacun son menu. Cresson n'a plus que deux lignes. Mme Embellie en a trois, et une main sur le volant du couvercle. Elle ne tourne pas. Pas encore."
    }
  ],
  fin: "La lueur grandit d'heure en heure. Bleue, puis verte, puis presque blanche. On éteint les lampes. Un banc de sardines passe, tout en argent. « La lumière, dit lentement le capitaine, cela vient d'en haut. Toujours. — Et nous descendons », dit Mme Embellie. « C'est la p… », dit Maître Beaufixe. Il ne finit pas.",
  acquis: "Tu sais empiler les gardes, et essayer chacune de tes frontières.",
  suite: "« Midi. La Cocotte ralentit », écrit le capitaine. Elle est trop lourde. Elle avance comme un gros monsieur dans un escalier. « Un escalier qui monte », précise Tison. « On descend », dit Maître Beaufixe. « Alors, dit Tison, pourquoi est-ce qu'on souffle ? »"
};
