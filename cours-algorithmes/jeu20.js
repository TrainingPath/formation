/* Jour 20 — « Le Vol des étoiles », épisode 20 : FONCTION et RETOURNER, PROCÉDURE, l'appel, paramètre et argument.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Des mots qu'on appelle",
  decor: "observatoire10",
  avant: "Sous la glace du lac, au milieu des trous, un mot est gravé pour être lu d'en haut : ICI. Nadir demande qu'on rallume ses lampes.",
  debut: "Zénith a sorti le rouleau de son coffre, et a posé une loupe sur chaque trou de brûlure. Sous la suie, des petits algorithmes, chacun avec son nom. « Je croyais que c'était un désordre, dit-elle. C'est une boîte à outils. » Elle souffle. Mille ans de cendre s'envolent dans le nez de Tison.",
  but: "Répare les outils du rouleau, un par un, et lis leurs noms.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le premier outil est intact. On l'appelle par son nom, on lui donne un nombre, il rend un nombre. Dernière l'essaie, puis lui redonne ce qu'il vient de rendre. Pour voir.",
      demande: "Qu'écrivent les lucioles ?",
      montre: ["FONCTION double(x : ENTIER) : ENTIER", "DEBUT", "    RETOURNER x * 2", "FIN", "", "a ← double(4)", "b ← double(a) + 1", "Écrire(a)", "Écrire(b)"],
      reponses: ["8\n17"],
      faux: [
        { t: "8\n9", non: "On lui donne <code>a</code>, qui vaut 8. Il rend le double de 8, puis on ajoute 1." },
        { t: "8\n18", non: "Le <code>+ 1</code> est après la parenthèse : il s'ajoute au résultat, pas à ce qu'on donne." },
        { t: "4\n9", non: "Un appel vaut ce que la fonction renvoie, pas ce qu'on lui a donné." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "Remplace chaque appel par ce que la fonction renvoie.",
        "<code>a</code> reçoit le double de 4.",
        "Pour <code>b</code> : le double de <code>a</code>, et seulement après, 1 de plus."
      ],
      reussite: "Huit, puis dix-sept. « On donne, il rend, dit Tison. J'aimerais que les cuisiniers fonctionnent comme ça. »",
      trouve: "Une fonction renvoie un résultat, qu'on utilise dans un calcul."
    },
    {
      type: "toucher", code: true,
      recit: "Le deuxième outil calcule l'huile qu'il faut pour des lampes. Une braise est tombée pile sur sa seule ligne. Or, dessous, on se sert de son résultat.",
      demande: "Choisis la ligne brûlée.",
      montre: ["FONCTION huile(lampes : ENTIER) : ENTIER", "DEBUT", "    @", "FIN", "", "total ← huile(29) + huile(30)", "Écrire(\"Il faut \", total, \" gouttes.\")"],
      choix: [
        { t: "Écrire(lampes * 5)", non: "Il l'annonce à tout le monde, mais ne rend rien. L'addition n'a rien à additionner." },
        { t: "lampes ← lampes * 5", non: "Il calcule, le garde pour lui, et repart les mains vides." },
        { t: "RETOURNER lampes * 5", oui: true },
        { t: "RETOURNER 5", non: "Cinq gouttes, quel que soit le nombre de lampes ? Ça ne tiendra pas la nuit." }
      ],
      preuve: { lang: "pseudo", sortie: "Il faut 295 gouttes." },
      indices: [
        "On additionne deux appels : chacun doit donc valoir un nombre.",
        "Afficher et renvoyer, ce n'est pas la même chose.",
        "Un seul mot rend le résultat à celui qui a appelé."
      ],
      reussite: "Deux cent quatre-vingt-quinze gouttes. De l'huile, des lampes… « Drôle d'équipement, pour un voleur », dit Zénith. Elle a mis du temps avant de dire « voleur ».",
      trouve: "<code>RETOURNER</code> rend le résultat. <code>Écrire</code> ne fait que l'afficher."
    },
    {
      type: "ordonner", code: true,
      recit: "Le troisième ne rend rien : il fait. On lui dit un nombre, il pose une rangée de marques, et s'en va. Ses sept lignes sont tombées en miettes.",
      demande: "Remets la procédure <code>rangee</code> dans l'ordre.",
      morceaux: ["PROCÉDURE rangee(n : ENTIER)", "DEBUT", "    POUR i DE 1 A n FAIRE", "        Écrire(\"*\") sans saut de ligne", "    FINPOUR", "    Aller à la ligne", "FIN"],
      preuve: { lang: "pseudo", dans: ["@", "rangee(1)", "rangee(2)", "rangee(3)"], sortie: "*\n**\n***" },
      indices: [
        "Son nom et ce qu'elle reçoit, tout en haut.",
        "Entre <code>DEBUT</code> et <code>FIN</code> : une boucle, puis un saut de ligne.",
        "Dans la boucle, une seule marque à la fois."
      ],
      reussite: "Une, deux, trois. On l'appelle trois fois, et le triangle recommence. « Rangée, lit Zénith. Une rangée de quoi ? »",
      trouve: "Une procédure agit, et ne renvoie rien. On l'appelle seule sur sa ligne."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Du quatrième, il ne reste qu'une note dans la marge : « meches : une de plus que de lampes, toujours, au cas où ». Mille ans plus tard, on sent encore quelqu'un de prévoyant.",
      demande: "Écris la fonction <code>meches</code> : elle reçoit <code>n</code>, un entier, et renvoie <code>n</code> plus 1. Quatre lignes.",
      reponses: ["FONCTION meches(n : ENTIER) : ENTIER\nDEBUT\n    RETOURNER n + 1\nFIN"],
      faux: [
        { t: "FONCTION meches(n : ENTIER) : ENTIER\nDEBUT\n    Écrire(n + 1)\nFIN", non: "Elle le dit, mais ne le rend pas. Celui qui appelle repart sans rien." },
        { t: "FONCTION meches(n : ENTIER) : ENTIER\nDEBUT\n    n ← n + 1\nFIN", non: "Elle calcule, et ne renvoie rien. Il manque un mot." },
        { t: "PROCÉDURE meches(n : ENTIER)\nDEBUT\n    n + 1\nFIN", non: "On a besoin de son résultat pour continuer : c'est une fonction, et elle doit le renvoyer." },
        { t: "FONCTION meches(n : ENTIER) : ENTIER\n    RETOURNER n + 1", non: "Il manque ce qui ouvre et ce qui referme ses instructions." }
      ],
      preuve: { lang: "pseudo", dans: ["@", "Écrire(\"Pour 1 lampe : \", meches(1), \" mèches\")", "Écrire(\"Pour 464 lampes : \", meches(464), \" mèches\")"], sortie: "Pour 1 lampe : 2 mèches\nPour 464 lampes : 465 mèches" },
      indices: [
        "Première ligne : <code>FONCTION</code>, le nom, ce qu'elle reçoit, ce qu'elle rend.",
        "Ce qu'elle reçoit se met entre parenthèses, avec son type.",
        "Entre <code>DEBUT</code> et <code>FIN</code>, une seule ligne, qui commence par <code>RETOURNER</code>."
      ],
      reussite: "Quatre cent soixante-cinq mèches pour quatre cent soixante-quatre lampes. Au cas où. Zénith s'arrête sur ces deux mots, et fronce les sourcils."
    }
  ],
  fin: "Le dernier outil est trop brûlé. On n'en lit que le nom : <code>allumer</code>. Zénith le relit. Puis encore. « Un voleur éteint, dit-elle. Un voleur n'allume pas. » Elle s'assied, très lentement. « Trente ans, dit-elle. Et si c'était moi qui lisais mal ? »",
  acquis: "Tu sais écrire et appeler une fonction qui renvoie un résultat, et une procédure qui agit.",
  suite: "Des pas dans l'escalier, et mille clés qui tintent. Le capitaine Verrou vient saisir le registre des étoiles : « pièce à conviction ». Il va gribouiller dessus. À moins de lui donner… autre chose."
};
