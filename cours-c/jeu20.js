/* Leçon 20 — « Le Casse à l'envers », épisode 20 : le gestionnaire de tâches, lister, terminer, le menu, ajouter.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "La première ligne",
  decor: "tas-oeil",
  avant: "Le dragon Monceau est réveillé, et il a perdu un souvenir. Maraude n'arrive pas à lui parler. Elle t'a donné sa vieille liste.",
  debut: "Soixante ans de choses à faire, une par ligne, avec une case devant. Ouvrir le coffre du roi : fait. Traverser la mer : fait. Prendre sa retraite : fait. Et tout en haut, au crayon, d'une écriture d'enfant : « Retourner voir Monceau. » La case est vide.",
  but: "Aide Maraude à finir sa liste.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une tâche, c'est un titre, et une case : zéro ou un. Pour l'afficher, on choisit un signe selon la case. Tison lit à voix haute. Il lit mal exprès, pour gagner du temps.",
      demande: "Qu'affiche ce programme ?",
      montre: ["typedef struct { char titre[80]; int faite; } Tache;", "", "int main(void) {", "    Tache t[2] = {{\"Revenir\", 0}, {\"Voler\", 1}};", "    for (int i = 0; i < 2; i++) {", "        printf(\"%d. %c %s\\n\", i + 1, t[i].faite ? 'X' : '-', t[i].titre);", "    }", "    return 0;", "}"],
      reponses: ["1. - Revenir\n2. X Voler"],
      faux: [
        { t: "0. - Revenir\n1. X Voler", non: "On affiche <code>i + 1</code> : les gens comptent à partir de un." },
        { t: "1. X Revenir\n2. - Voler", non: "Le point d'interrogation choisit le premier signe quand la case vaut un." },
        { t: "1. 0 Revenir\n2. 1 Voler", non: "On n'affiche pas la case, mais le signe choisi d'après elle." }
      ],
      preuve: { lang: "c" },
      indices: [
        "Trois choses par ligne : un numéro, un signe, un titre.",
        "Le signe dépend de <code>faite</code> : <code>'X'</code> si c'est vrai, <code>'-'</code> sinon.",
        "Le numéro affiché, c'est l'indice plus un."
      ],
      reussite: "« Revenir », répète le dragon. Il goûte le mot. « C'est joli. Qui a écrit ça ? »",
      trouve: "On affiche <code>i + 1</code>, mais la case du tableau reste <code>i</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Il y a déjà eu une erreur, sur cette liste : « Voler la lune » est cochée. Dans la marge, une petite note : « C'était un miroir. » Alors cette fois, on coche la bonne ligne, dans la bonne case.",
      demande: "Que mettre entre les crochets pour cocher la tâche affichée avec ce <code>numero</code> ?",
      montre: ["void terminer(Tache t[], int nb, int numero) {", "    if (numero >= 1 && numero <= nb) {", "        t[@].faite = 1;", "    }", "}"],
      choix: [
        { t: "numero", non: "Tu coches la ligne d'en dessous. Et pour la dernière, tu sors du papier." },
        { t: "numero - 1", oui: true },
        { t: "numero + 1", non: "Encore plus loin ! On cherche dans l'autre sens." },
        { t: "nb", non: "<code>nb</code>, c'est combien il y en a. Cette case-là n'existe pas." }
      ],
      preuve: { lang: "c", sortie: "010001", dans: ["typedef struct { char titre[80]; int faite; } Tache;", "@", "int main(void) {", "    Tache t[6] = {{\"a\", 0}, {\"b\", 0}, {\"c\", 0}, {\"d\", 0}, {\"e\", 0}, {\"f\", 0}};", "    terminer(t, 6, 2);", "    terminer(t, 6, 6);", "    for (int i = 0; i < 6; i++) printf(\"%d\", t[i].faite);", "    printf(\"\\n\");", "    return 0;", "}"] },
      indices: [
        "On a affiché <code>i + 1</code>.",
        "Pour retrouver <code>i</code>, il faut défaire ce qu'on a fait.",
        "La tâche numéro 1 est dans la case 0."
      ],
      reussite: "Te voilà prêt à cocher. Mais Maraude a posé sa main sur le papier. Pas encore.",
      trouve: "Du numéro affiché à la case du tableau : on retire un."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le reste, c'est un menu : on demande, on fait, on redemande, jusqu'à zéro. Tison appuie sur les touches. Un, pour ajouter. Deux, pour lister. Zéro, pour s'en aller. Il hésite longtemps devant le zéro.",
      demande: "On tape : <code>2 1 0</code>. Qu'affiche ce programme ?",
      montre: ["int choix;", "do {", "    if (scanf(\"%d\", &choix) != 1) break;", "    if (choix == 1) {", "        printf(\"Ajouter\\n\");", "    } else if (choix == 2) {", "        printf(\"Lister\\n\");", "    }", "} while (choix != 0);", "printf(\"Adieu\\n\");"],
      reponses: ["Lister\nAjouter\nAdieu"],
      faux: [
        { t: "Ajouter\nLister\nAdieu", non: "Les choix arrivent dans l'ordre où on les tape." },
        { t: "Lister\nAjouter", non: "Après la boucle, il reste une ligne." },
        { t: "Lister\nAdieu", non: "Après « Lister », la boucle recommence : il reste des choix à lire." }
      ],
      preuve: { lang: "c", entree: "2 1 0" },
      indices: [
        "La boucle lit un choix, agit, puis regarde s'il vaut zéro.",
        "Trois nombres : trois tours. Le dernier n'affiche rien dedans.",
        "En sortant, on lit la toute dernière ligne."
      ],
      reussite: "« Adieu », dit la machine. « <em>Non</em> », dit Maraude. C'est le premier mot qu'elle prononce depuis l'œil. Tout le monde la regarde. Même l'œil.",
      trouve: "<code>do … while</code> : on fait un tour, puis on demande si l'on continue."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Elle reprend le crayon. Il manque quelque chose à cette liste, une ligne qu'elle n'a jamais osé écrire. Elle te dicte l'endroit : juste après la dernière.",
      demande: "Écris les trois lignes : copie <code>titre</code> dans la tâche numéro <code>nb</code>, mets sa case <code>faite</code> à 0, puis augmente <code>nb</code>.",
      montre: ["void ajouter(const char *titre) {", "    if (nb >= MAX) return;", "    @", "}"],
      reponses: [
        "strcpy(taches[nb].titre, titre);\ntaches[nb].faite = 0;\nnb++;",
        "strcpy(taches[nb].titre, titre);\ntaches[nb].faite = 0;\nnb = nb + 1;",
        "strcpy(taches[nb].titre, titre);\ntaches[nb].faite = 0;\nnb += 1;",
        "strcpy(taches[nb].titre, titre);\ntaches[nb].faite = 0;\n++nb;"
      ],
      faux: [
        { t: "taches[nb].titre = titre;\ntaches[nb].faite = 0;\nnb++;", non: "Un texte ne se range pas avec un signe égal : il faut le recopier, lettre par lettre." },
        { t: "strcpy(titre, taches[nb].titre);\ntaches[nb].faite = 0;\nnb++;", non: "À l'envers : la destination d'abord, ce qu'on copie ensuite." },
        { t: "nb++;\nstrcpy(taches[nb].titre, titre);\ntaches[nb].faite = 0;", non: "Tu avances avant d'écrire : une ligne reste blanche au milieu." },
        { t: "strcpy(taches[nb].titre, titre);\ntaches[nb].faite = 0;", non: "La ligne est écrite, mais pas comptée. La suivante l'effacera." },
        { t: "strcpy(taches[nb - 1].titre, titre);\ntaches[nb - 1].faite = 0;\nnb++;", non: "Tu écris par-dessus la dernière tâche. Pour ajouter, c'est la case d'après." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "0 Revenir\n0 Lui dire", dans: ["#include <stdio.h>", "#include <string.h>", "#define MAX 100", "typedef struct { char titre[80]; int faite; } Tache;", "Tache taches[MAX];", "int nb = 0;", "@", "int main(void) {", "    ajouter(\"Revenir\");", "    ajouter(\"Lui dire\");", "    for (int i = 0; i < nb; i++) printf(\"%d %s\\n\", taches[i].faite, taches[i].titre);", "    return 0;", "}"] },
      indices: [
        "La première case libre porte le numéro <code>nb</code>.",
        "Pour copier un texte : une fonction de <code>string.h</code>, la destination d'abord.",
        "Puis la case <code>faite</code>, puis <code>nb</code> qui gagne un."
      ],
      reussite: "Une ligne de plus, en bas du papier. Deux mots seulement : « <em>Lui dire.</em> »"
    }
  ],
  fin: "Maraude se lève. Elle enlève ses gants, l'un après l'autre. Personne ne l'a jamais vue sans. « Monceau, dit-elle. C'est moi. » Le dragon cligne de l'œil. Il cherche. Il cherche si fort que tout le Tas tremble. « Pardon, dit-il. Je ne retrouve pas. »",
  acquis: "Tu sais assembler un vrai programme : des données, des fonctions, un menu.",
  suite: "« Ce n'est pas ta faute, dit Maraude. Tu l'as cherché partout, et tu ne pouvais pas le trouver. » Sa voix ne tremble plus du tout. « C'est moi qui l'ai. » Et elle ouvre la main."
};
