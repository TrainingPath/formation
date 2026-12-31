/* Leçon 21 — « Le Casse à l'envers », épisode 21, le dernier : tout le C, de strcmp à return 0.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "Rendre",
  decor: "tas-bille",
  avant: "Au fond du Tas, devant le dragon réveillé, Maraude a enlevé ses gants, et ouvert la main.",
  debut: "Une bille bleue, un peu fendue, dans une patte toute nue. Le dragon ne bouge plus. « Il y a une procédure », souffle Flèche, qui a l'œil humide. On la suivra jusqu'au bout. C'est tout ce que tu as appris, de la première porte à la dernière. « Les mains vides, dit Maraude. À l'aller, je trichais. »",
  but: "Rends la bille.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "D'abord, la place. Pas la plus grande, pas la première venue : <em>la sienne</em>. Celle dont l'étiquette dit « bille ». On passe devant toutes, et l'on compare les lettres.",
      demande: "Quelle condition reconnaît la bonne étiquette ?",
      montre: ["typedef struct { char nom[20]; int porte; } Place;", "", "int chercher(const Place t[], int n) {", "    for (int i = 0; i < n; i++) {", "        if (@) return t[i].porte;", "    }", "    return -1;", "}"],
      choix: [
        { t: "t[i].nom == \"bille\"", non: "Tu compares deux adresses. Deux papiers différents, même s'ils disent la même chose." },
        { t: "strcmp(t[i].nom, \"bille\") == 0", oui: true },
        { t: "strcmp(t[i].nom, \"bille\")", non: "Zéro veut dire « pareil », et zéro, dans un <code>if</code>, c'est non. Tu t'arrêtes à la première qui n'est <em>pas</em> la bonne." },
        { t: "strcmp(t->nom, \"bille\") == 0", non: "Sans <code>[i]</code>, tu relis toujours la première étiquette." }
      ],
      preuve: { lang: "c", sortie: "4100", dans: ["@", "int main(void) {", "    Place tas[3] = {{\"bouton\", 4092}, {\"bille\", 4100}, {\"dessin\", 4108}};", "    printf(\"%d\\n\", chercher(tas, 3));", "    return 0;", "}"] },
      indices: [
        "Deux textes se comparent avec une fonction, pas avec deux signes égal.",
        "Elle rend zéro quand rien ne diffère.",
        "Et il faut la fiche numéro <code>i</code>, pas toujours la même."
      ],
      reussite: "4100. Le numéro qu'elle connaissait par cœur, depuis le tout premier soir. « C'est là qu'on tourne », murmures-tu. « C'est là qu'on <em>pose</em> », dit-elle.",
      trouve: "<code>strcmp(…) == 0</code> : les deux textes sont pareils."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Maintenant, le geste. On ne change pas une copie de la place : on change la vraie. Donc on reçoit son adresse. Flèche te tend un papier. Il a écrit le numéro très, très droit.",
      demande: "Écris la fonction <code>rendre</code> : elle reçoit <code>p</code>, l'adresse d'une <code>Place</code>, et met son champ <code>etat</code> à <code>RENDU</code>.",
      montre: ["typedef enum { ICI, PRETE, RENDU, PERDU } Etat;", "typedef struct { char nom[20]; Etat etat; } Place;", "", "@"],
      reponses: [
        "void rendre(Place *p) {\n    p->etat = RENDU;\n}",
        "void rendre(Place *p) {\n    (*p).etat = RENDU;\n}"
      ],
      faux: [
        { t: "void rendre(Place p) {\n    p.etat = RENDU;\n}", non: "Tu rends la bille à une <em>copie</em>. La vraie place est toujours vide." },
        { t: "void rendre(Place *p) {\n    p.etat = RENDU;\n}", non: "Tu n'as qu'une adresse : pas de point. Prends le signe de Flèche." },
        { t: "void rendre(Place *p) {\n    p->etat == RENDU;\n}", non: "Deux signes égal : tu <em>demandes</em> si c'est rendu. Vas-y. Fais-le." },
        { t: "void rendre(Place *p) {\n    p->etat = \"RENDU\";\n}", non: "Pas de guillemets : <code>RENDU</code> est un nom de la liste." },
        { t: "void rendre(Place *p) {\n    p->etat = PRETE;\n}", non: "Ça, c'est ce qui est écrit depuis soixante ans." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "avant : 1\naprès : 2", dans: ["@", "int main(void) {", "    Place place = {\"bille\", PRETE};", "    printf(\"avant : %d\\n\", place.etat);", "    rendre(&place);", "    printf(\"après : %d\\n\", place.etat);", "    return 0;", "}"], options: { averti: true } },
      indices: [
        "Elle ne rend aucune valeur, ce qui est un comble : comment l'annonce-t-on ?",
        "Elle reçoit une adresse : une étoile après le nom du type.",
        "Dans le corps, une seule ligne : la flèche, le champ, un signe égal."
      ],
      reussite: "La bille touche le rond propre. Elle ne roule pas. « … neuf mille neuf cent quatre-vingt-dix-neuf », dit la voix, tout bas. Un blanc. Et puis : « <em>Dix mille.</em> »",
      trouve: "Par une adresse, avec la flèche, on change la vraie place."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "L'œil s'agrandit. Quelque chose remonte de très loin. « Maraude, dit Monceau. Sept ans. Tu avais dit <em>demain</em>. » Elle ne peut plus parler du tout. Alors tu fais le calcul pour elle.",
      demande: "Qu'affiche ce programme ?",
      montre: ["typedef struct { char nom[20]; int age; } Visiteur;", "", "void grandir(Visiteur *v, int ans) {", "    v->age += ans;", "}", "", "int main(void) {", "    Visiteur m = {\"Maraude\", 7};", "    grandir(&m, 60);", "    printf(\"%s, %d ans\\n\", m.nom, m.age);", "    return 0;", "}"],
      reponses: ["Maraude, 67 ans"],
      faux: [
        { t: "Maraude, 7 ans", non: "La fonction a reçu son adresse, pas une copie. Le temps a bien passé." },
        { t: "Maraude, 60 ans", non: "<code>+=</code> ajoute aux années qu'elle avait déjà." }
      ],
      preuve: { lang: "c" },
      indices: [
        "La fonction reçoit l'adresse de <code>m</code>.",
        "Elle change donc la vraie fiche.",
        "Sept ans, et soixante de plus."
      ],
      reussite: "Il la regarde, des moustaches grises aux pattes nues. « Tu as grandi », dit-il. C'est tout. C'est assez. On n'y voit plus grand-chose, tout à coup. Toujours cette poussière.",
      trouve: "Passer l'adresse d'une fiche, c'est la laisser changer pour de vrai."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On ne ressort de l'Enfilade que les mains vides. Il reste la petite boîte : elle occupe une place, rends-la, puis oublie son adresse. Et la dernière ligne, tu la connais. C'est la première que Maraude t'ait apprise.",
      demande: "Écris les trois dernières lignes : rends la place de <code>boite</code>, mets son adresse à <code>NULL</code>, et quitte <code>main</code> : tout s'est bien passé.",
      montre: ["int main(void) {", "    int *boite = malloc(sizeof(int));", "    if (boite == NULL) return 1;", "    *boite = 0;", "    printf(\"Rien vu, rien pris.\\n\");", "    @", "}"],
      reponses: ["free(boite);\nboite = NULL;\nreturn 0;"],
      faux: [
        { t: "free(boite);\nboite = NULL;", marche: true, non: "Tu t'en vas sans rien rendre au château. Il manque la toute dernière ligne." },
        { t: "boite = NULL;\nfree(boite);\nreturn 0;", non: "L'adresse d'abord oubliée, et la place reste prise. Pas ici. Pas ce soir." },
        { t: "free(boite);\nboite = NULL;\nreturn 1;", non: "Un, c'est quand quelque chose a mal tourné. Regarde autour de toi." },
        { t: "return 0;\nfree(boite);\nboite = NULL;", non: "<code>return</code> quitte tout de suite. Le reste ne se fera jamais." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "Rien vu, rien pris.\n0", dans: ["#include <stdio.h>", "#include <stdlib.h>", "#define main visite", "@", "#undef main", "int main(void) {", "    printf(\"%d\\n\", visite());", "    return 0;", "}"] },
      indices: [
        "Trois lignes : la place, l'adresse, la sortie.",
        "Les deux premières sont les gestes que le dragon t'a demandé de lui montrer.",
        "La dernière rend un nombre. Celui de « tout va bien »."
      ],
      reussite: "<code>return 0;</code> On rend, et tout s'est bien passé. « C'était le mot le plus difficile du métier, dit Maraude. Finalement, il est court. »"
    }
  ],
  fin: "À la loge, le balai se met en travers. « Que rapportes-tu ? » demande Segmonde. Maraude montre ses mains, nues, ouvertes. « Rien. » C'est la première fois que c'est vrai. La trolle la regarde longtemps. « Dehors », dit-elle. Puis, plus bas : « À demain, la petite. »",
  acquis: "Tu as traversé tout le C, de la première porte au fond du Tas, et tu as tout rendu.",
  suite: "Flèche a glissé un papier dans la poche de Maraude. Dessus, un numéro. « Ce n'est pas la chambre, dit-il. C'est <em>où</em> elle est. Pour revenir, il ne faut rien d'autre. » Sous la montagne, la voix compte. Elle va jusqu'à dix mille. Et elle s'endort."
};
