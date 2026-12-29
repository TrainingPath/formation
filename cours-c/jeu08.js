/* Leçon 8 — « Le Casse à l'envers », épisode 8 : fonctions, prototype, return, passage par valeur.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "Que rapportes-tu ?",
  decor: "enfilade-concierge",
  avant: "Le repérage est fini. Segmonde a reconnu quelqu'un derrière la tenture. Ce soir, c'est le vrai soir.",
  debut: "Quatre uniformes, quatre rôles. Flèche donne les adresses, Maraude ouvre, toi tu calcules, Tison fait diversion. « Un rôle, un nom, une seule chose à faire, dit la vieille voleuse. Si quelqu'un en fait deux, on est perdus. » À la loge, la trappe est ouverte. On vous attend.",
  but: "Donne à chacun son rôle, et passe la loge.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Segmonde vous tend un passe-partout. « C'est une <em>copie</em>, dit-elle. Tordez-la, mordez-la. L'original reste à mon cou. » Tison l'a déjà mordue.",
      demande: "Qu'affiche ce programme ?",
      montre: ["void mordre(int cle) { cle = 0; }", "", "int main(void) {", "    int passe = 4100;", "    mordre(passe);", "    printf(\"%d\\n\", passe);", "    return 0;", "}"],
      reponses: ["4100"],
      faux: [
        { t: "0", non: "<code>mordre</code> a reçu une copie. C'est la copie qui vaut zéro." },
        { t: "4100\n0", non: "On n'affiche qu'une fois, après la morsure." }
      ],
      preuve: { lang: "c" },
      indices: [
        "Quand on appelle une fonction, elle reçoit la valeur, pas la chambre.",
        "Elle peut abîmer ce qu'elle a reçu.",
        "La variable de <code>main</code>, elle, n'a pas bougé."
      ],
      reussite: "L'original brille à son cou, intact. La copie a le goût de cuivre.",
      trouve: "Une fonction reçoit une copie : l'original ne bouge pas."
    },
    {
      type: "toucher", code: true,
      recit: "Le C lit de haut en bas, et ne fait confiance à personne. Si un nom apparaît avant d'avoir été présenté, le Mur se racle la gorge. Il faut l'annoncer, tout en haut.",
      demande: "Quelle ligne présente la fonction avant qu'on l'appelle ?",
      montre: ["@", "", "int main(void) {", "    printf(\"%d\\n\", doubler(21));", "    return 0;", "}", "", "int doubler(int x) { return x * 2; }"],
      choix: [
        { t: "doubler(int x);", non: "Il manque ce qu'elle rend, tout devant." },
        { t: "int doubler(int x);", oui: true },
        { t: "int doubler(int x)", non: "Une annonce est une phrase : elle se termine." },
        { t: "return doubler;", non: "On n'est dans aucune fonction : il n'y a rien à rendre ici." }
      ],
      preuve: { lang: "c", sortie: "42", options: { averti: true } },
      indices: [
        "On annonce la fonction sans dire ce qu'elle fait.",
        "C'est la première ligne de sa définition…",
        "… avec un point-virgule à la place des accolades."
      ],
      reussite: "Une carte de visite, en somme. Segmonde les empile dans une soucoupe.",
      trouve: "Le prototype : la première ligne de la fonction, et un point-virgule."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Toi, tu calcules la durée. La consigne de Maraude tient en trois lignes, et chaque <code>return</code> est une sortie de secours : dès qu'on le touche, on est dehors.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int duree(int couloirs) {", "    if (couloirs <= 0) return -1;", "    if (couloirs > 10) return 99;", "    return couloirs * 4;", "}", "", "int main(void) {", "    printf(\"%d\\n\", duree(0));", "    printf(\"%d\\n\", duree(3));", "    return 0;", "}"],
      reponses: ["-1\n12"],
      faux: [
        { t: "-1\n99", non: "Trois n'est pas plus grand que dix : on passe à la ligne suivante." },
        { t: "0\n12", non: "Zéro couloir : la première sortie de secours s'ouvre tout de suite." },
        { t: "-1\n99\n12", non: "Un <code>return</code> suffit : on ne va pas plus loin." }
      ],
      preuve: { lang: "c" },
      indices: [
        "Suis chaque appel, ligne par ligne.",
        "Au premier <code>return</code> atteint, la fonction est finie.",
        "Pour trois couloirs, aucun des deux <code>if</code> n'est vrai."
      ],
      reussite: "Douze minutes de couloir. À condition que personne ne nous retienne à la loge.",
      trouve: "<code>return</code> rend la valeur, et quitte la fonction."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Flèche en a assez de compter les rangées à la patte. « Huit portes par rangée, c'est toujours pareil. Donnez-lui un nom, et qu'on n'en parle plus. »",
      demande: "Écris la fonction <code>rangee</code> : elle reçoit un entier <code>porte</code>, et rend cet entier divisé par 8.",
      reponses: ["int rangee(int porte) {\n    return porte / 8;\n}"],
      faux: [
        { t: "int rangee(int porte) {\n    porte / 8;\n}", non: "Le calcul est fait, puis oublié. Il faut le rendre." },
        { t: "void rangee(int porte) {\n    return porte / 8;\n}", non: "<code>void</code> promet de ne rien rendre." },
        { t: "rangee(int porte) {\n    return porte / 8;\n}", marche: true, non: "Et que rend-elle ? Le type se met devant le nom. Le Mur a déjà les sourcils froncés." },
        { t: "int rangee(porte) {\n    return porte / 8;\n}", marche: true, non: "Le paramètre aussi a besoin de son type. Sans lui, le C devine, et le Mur grogne." },
        { t: "int rangee(int porte) {\n    printf(\"%d\", porte / 8);\n}", non: "Elle le crie dans le couloir ! On veut qu'elle le <em>rende</em>." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "Porte 4013 : rangee 501", dans: ["@", "int main(void) {", "    printf(\"Porte 4013 : rangee %d\\n\", rangee(4013));", "    return 0;", "}"], options: { averti: false } },
      indices: [
        "Ce qu'elle rend, son nom, puis ce qu'elle reçoit entre parenthèses.",
        "Entre les accolades, une seule ligne suffit.",
        "Elle commence par <code>return</code>."
      ],
      reussite: "Rangée 501. Flèche soupire de bonheur. Un groom qui n'a plus à compter peut enfin marcher la tête haute."
    }
  ],
  fin: "Les uniformes passent, un à un. Au quatrième, le balai se met en travers. « Que rapportes-tu ? » demande Segmonde à Maraude. La vieille voleuse ouvre la bouche. Rien ne vient. « Du linge ! » répond Tison. Un long moment. Le balai se lève.",
  acquis: "Tu sais donner un nom à un calcul, et te faire rendre le résultat.",
  suite: "Passé le tournant, Maraude s'adosse au mur. Elle tremble. « Soixante ans de métier, et je ne sais plus mentir. » Devant vous, l'aile des Échos. Là-dedans, une phrase qu'on ne finit pas continue toute seule. Chez le voisin."
};
