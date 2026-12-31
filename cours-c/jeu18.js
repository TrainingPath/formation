/* Leçon 18 — « Le Casse à l'envers », épisode 18 : pointeurs de fonctions, fonction de comparaison, qsort.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "Par ordre d'attente",
  decor: "tas",
  avant: "Dans le registre du dragon, une liste recopiée chaque soir. Elle est triée, mais personne ne sait selon quelle règle.",
  debut: "« La même liste, on peut la trier de dix façons, dit Flèche. Il suffit de dire ce qui passe <em>avant</em>. » À côté du registre, il y a une vieille boîte à manivelle : <code>qsort</code>. Elle sait tout trier, sans savoir quoi. On y glisse une règle, on tourne, et voilà.",
  but: "Découvre la règle de la liste.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une fonction aussi habite quelque part. Elle a donc une adresse. Flèche en est tout retourné. « On peut noter une <em>façon de faire</em> sur un de mes papiers ? »",
      demande: "Qu'affiche ce programme ?",
      montre: ["int plus(int a, int b) { return a + b; }", "int moins(int a, int b) { return a - b; }", "", "int main(void) {", "    int (*regle)(int, int) = plus;", "    printf(\"%d\\n\", regle(8, 3));", "    regle = moins;", "    printf(\"%d\\n\", regle(8, 3));", "    return 0;", "}"],
      reponses: ["11\n5"],
      faux: [
        { t: "11\n11", non: "Entre les deux appels, le papier a changé d'adresse." },
        { t: "5\n11", non: "C'est l'inverse : quelle règle porte-t-il en premier ?" },
        { t: "plus\nmoins", non: "On n'affiche pas la fonction : on l'appelle, et l'on affiche ce qu'elle rend." }
      ],
      preuve: { lang: "c" },
      indices: [
        "<code>regle</code> est un papier qui porte l'adresse d'une fonction.",
        "L'appeler, c'est appeler la fonction notée dessus.",
        "D'abord l'addition, ensuite la soustraction."
      ],
      reussite: "Même papier, deux façons de faire. Flèche en écrit une dizaine, et les range dans sa poche de poitrine, avec les précieux.",
      trouve: "Un pointeur peut porter l'adresse d'une fonction."
    },
    {
      type: "toucher", code: true,
      recit: "La boîte montre deux éléments à la règle, et attend un nombre. Négatif : le premier passe devant. Positif : c'est le second. Commençons simple, du plus petit au plus grand.",
      demande: "Que doit rendre la règle ?",
      montre: ["int comparer(const void *a, const void *b) {", "    int x = *(const int *)a;", "    int y = *(const int *)b;", "    return @;", "}"],
      choix: [
        { t: "x - y", oui: true },
        { t: "y - x", non: "Dans ce sens-là, c'est le plus grand qui passe devant." },
        { t: "0", non: "« Ils se valent », réponds-tu à chaque fois. La boîte ne bouge plus rien." },
        { t: "a - b", non: "Tu compares les adresses, pas ce qu'il y a derrière les portes." }
      ],
      preuve: { lang: "c", sortie: "1 2 5 8", dans: ["@", "int main(void) {", "    int t[4] = {5, 2, 8, 1};", "    qsort(t, 4, sizeof(int), comparer);", "    printf(\"%d %d %d %d\\n\", t[0], t[1], t[2], t[3]);", "    return 0;", "}"] },
      indices: [
        "Imagine 2 et 5 : le 2 doit passer devant, donc il faut un nombre négatif.",
        "Une simple soustraction y suffit.",
        "Dans quel ordre, pour que 2 et 5 donnent −3 ?"
      ],
      reussite: "La boîte ronronne. Un, deux, cinq, huit. « Et si l'on retourne la soustraction, dit Flèche, elle trie à l'envers. »",
      trouve: "Négatif : le premier passe devant. Positif : le second."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans la boîte, coincée sous la manivelle, il reste une règle. La sienne. Celle qu'il glisse chaque soir. Elle ne regarde qu'un seul champ de l'étiquette.",
      demande: "Qu'affiche ce programme ?",
      montre: ["typedef struct { char nom[20]; int ans; } Fiche;", "", "int comparer(const void *a, const void *b) {", "    const Fiche *x = a, *y = b;", "    return y->ans - x->ans;", "}", "", "int main(void) {", "    Fiche liste[3] = {{\"parapluie\", 12}, {\"bille\", 60}, {\"bouton\", 40}};", "    qsort(liste, 3, sizeof(Fiche), comparer);", "    for (int i = 0; i < 3; i++) printf(\"%s\\n\", liste[i].nom);", "    return 0;", "}"],
      reponses: ["bille\nbouton\nparapluie"],
      faux: [
        { t: "parapluie\nbouton\nbille", non: "Regarde le sens de la soustraction : le plus grand nombre passe devant." },
        { t: "parapluie\nbille\nbouton", non: "La liste a été triée avant d'être affichée." },
        { t: "60\n40\n12", non: "On trie sur les années, mais on affiche les noms." }
      ],
      preuve: { lang: "c" },
      indices: [
        "La règle compare les années.",
        "Elle fait <code>y</code> moins <code>x</code> : le sens est retourné.",
        "La plus longue attente passe donc en premier."
      ],
      reussite: "Ni par nom, ni par poids. Par <em>attente</em>. Tout en haut, chaque soir, la personne qu'il attend depuis le plus longtemps.",
      trouve: "Pour trier des fiches, la règle compare un de leurs champs."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tison éternue. Cette fois, il y avait vraiment de la poussière. Les pages du registre s'envolent, tournoient, retombent n'importe où. « <em>Vite</em> », articule Flèche, sans un son.",
      demande: "Écris l'appel à <code>qsort</code> qui trie les <code>n</code> entiers du tableau <code>pages</code> avec la règle <code>comparer</code>.",
      reponses: [
        "qsort(pages, n, sizeof(int), comparer);",
        "qsort(pages, n, sizeof(pages[0]), comparer);",
        "qsort(pages, n, sizeof(*pages), comparer);",
        "qsort(pages, n, sizeof(int), &comparer);"
      ],
      faux: [
        { t: "qsort(pages, n, comparer);", non: "La boîte ne sait pas ce qu'elle trie : il faut lui dire la taille d'un élément." },
        { t: "qsort(pages, sizeof(int), n, comparer);", non: "Combien d'éléments d'abord, leur taille ensuite." },
        { t: "qsort(pages, n, sizeof(int), comparer());", non: "Tu <em>appelles</em> la règle. Il faut seulement lui en donner l'adresse : son nom, sans parenthèses." },
        { t: "qsort(pages, n, sizeof(pages), comparer);", non: "Ça, c'est la taille de toute la rangée. On veut celle d'une seule page." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "1 2 3 4 5 6", dans: ["int comparer(const void *a, const void *b) {", "    int x = *(const int *)a, y = *(const int *)b;", "    return x - y;", "}", "int main(void) {", "    int pages[6] = {4, 1, 6, 2, 5, 3}, n = 6;", "    @", "    printf(\"%d %d %d %d %d %d\\n\", pages[0], pages[1], pages[2], pages[3], pages[4], pages[5]);", "    return 0;", "}"] },
      indices: [
        "Quatre choses entre les parenthèses.",
        "Quoi trier, combien, de quelle taille chacun, et avec quelle règle.",
        "La règle se donne par son nom tout seul. Pour la taille, <code>sizeof</code>."
      ],
      reussite: "Un tour de manivelle. Les pages se remettent en rang, de la première à la dernière. Dans un silence… dans un silence <em>complet</em>."
    }
  ],
  fin: "Complet. La voix s'est tue. Très lentement, au-dessus de vous, un rideau d'écailles se lève. Derrière, il y a un œil. Il est doré. Il est plus grand que toi. Et il regarde la petite boîte bleue. Flèche tourne l'ardoise. « Deux », murmure-t-il.",
  acquis: "Tu sais donner une règle à une fonction, et trier ce que tu veux avec.",
  suite: "« Qui êtes-vous ? » demande le dragon. Ce n'est pas une menace. C'est une vraie question. Il attend la réponse comme quelqu'un qui l'a cherchée longtemps, et qui a un peu honte de ne pas la trouver."
};
