/* Leçon 7 — « Le vingt et unième don », épisode 7 : multiplier avant de diviser, la remise dès trois jours, deux stocks, une fonction pure du service.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Pile",
  decor: "don-piece",
  decorFin: "don-jeux",
  avant: "Elle n'aura peur de rien. Et le dragon du dernier soir n'avait pas renversé son berceau : il la berçait.",
  debut: "Dimanche. À table : purée, à la cuillère en bois. Au Tableau : CHANCE : 0 %. Depuis vingt ans, pas un jeu au château. Ni dés, ni cartes. « Elle perdrait, dit le roi. — Tu as essayé ? » demande Malice. Elle sort une pièce. « Pile. » C'est pile. « Pile. » C'est pile. Le roi pose une main sur le mur.",
  but: "Mettre les règles de la boutique là où elles doivent vivre, et une seule fois.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Page 7 : <em>Elle gagnera neuf fois sur dix.</em> L'ancien programme a voulu en faire un pourcentage. Il n'avait que des entiers sous la main.",
      demande: "Que ranger dans <code>chance</code>, pour lire 90 ?",
      montre: ["int gagnes = 9;", "int joues = 10;", "int chance = @;", "printf(\"CHANCE : %d %%\\n\", chance);"],
      choix: [
        { t: "gagnes / joues * 100", non: "C'est ce qu'il y avait. Neuf divisé par dix, en entiers, cela fait zéro. Et cent fois zéro…" },
        { t: "gagnes * 100 / joues", oui: true },
        { t: "gagnes % joues * 100", non: "Le reste de la division, cent fois. Neuf cents pour cent de chance : elle gagnerait même quand elle ne joue pas." },
        { t: "gagnes / (joues * 100)", non: "Neuf divisé par mille. En entiers, c'est encore zéro." }
      ],
      preuve: { lang: "c", sortie: "CHANCE : 90 %" },
      indices: [
        "Deux entiers divisés donnent un entier. La virgule tombe, et tout ce qui la suit.",
        "Il faut donc grossir le nombre avant de le couper.",
        "Cent fois neuf d'abord."
      ],
      reussite: "On multiplie d'abord, on divise ensuite, et rien ne se perd. « Pile », dit Malice. Tison retourne la pièce. Elle a bien deux côtés.",
      trouve: "En entiers : multiplier d'abord, diviser ensuite. Neuf chances sur dix."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La boutique ne ferme jamais. Le tapis se loue dix écus par jour. Le tarif vit dans <code>services.c</code>, et nulle part ailleurs : une fonction qui ne regarde ni l'écran, ni la base.",
      demande: "Qu'affiche ce programme ?",
      montre: ["double service_tarif(const Meuble *m, int jours) {", "    double total = m->prix_location * jours;", "    if (jours >= 3) total *= 0.9;", "    return total;", "}", "", "int main(void) {", "    Meuble tapis = { .prix_location = 10.0 };", "    printf(\"%.2f\\n\", service_tarif(&tapis, 2));", "    printf(\"%.2f\\n\", service_tarif(&tapis, 3));", "}"],
      reponses: ["20.00\n27.00"],
      faux: [
        { t: "20.00\n30.00", non: "Trois jours : est-ce que cela ne donne droit à rien ? Relis le <code>if</code>." },
        { t: "18.00\n27.00", non: "Deux jours, c'est encore trop peu pour la remise." },
        { t: "20\n27", non: "<code>%.2f</code> écrit toujours deux chiffres après la virgule, même quand ce sont des zéros." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef struct { double prix_location; } Meuble;", "@"] },
      indices: [
        "Dix écus fois le nombre de jours, pour commencer.",
        "<code>&gt;=</code> : trois jours comptent déjà.",
        "Multiplier par 0.9, c'est enlever un dixième."
      ],
      reussite: "Le troisième jour ne coûte que sept écus. La règle est écrite une fois. Le jour où le roi changera d'avis, on ne la changera qu'une fois.",
      trouve: "Une fonction pure : mêmes données, même réponse, et ni écran ni base."
    },
    {
      type: "toucher", code: true,
      recit: "Des miroirs, il y en a à vendre et il y en a à louer. Ce ne sont pas les mêmes. Ce matin, le dernier à vendre est parti. Quelqu'un voudrait en louer un.",
      demande: "Quelle condition lui répond comme il faut ?",
      montre: ["int service_peut_louer(const Meuble *m) {", "    return @;", "}"],
      choix: [
        { t: "m->stock_vente > 0", non: "Celui-là est vide : tu renvoies quelqu'un qui pouvait repartir avec un miroir." },
        { t: "m->stock_location > 0", oui: true },
        { t: "m->stock_vente + m->stock_location > 0", non: "S'il n'en reste qu'à vendre, tu loueras un miroir qui n'est pas à louer." },
        { t: "m.stock_location > 0", non: "<code>m</code> est une adresse. Pour entrer dans la fiche, il faut une flèche." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef struct { int stock_vente; int stock_location; } Meuble;", "@", "int main(void) {", "    Meuble miroir = { 0, 2 }, horloge = { 5, 0 };", "    printf(\"miroir : %s\\n\", service_peut_louer(&miroir) ? \"oui\" : \"non\");", "    printf(\"horloge : %s\\n\", service_peut_louer(&horloge) ? \"oui\" : \"non\");", "}"], sortie: "miroir : oui\nhorloge : non" },
      indices: [
        "Deux tas, deux compteurs.",
        "Vendre le dernier de l'un ne vide pas l'autre.",
        "On veut louer : regarde le tas des choses à louer."
      ],
      reussite: "Il repart avec un miroir sous le bras, pour sept jours. Deux tas, deux règles. On ne les mélange jamais.",
      trouve: "Louer regarde <code>stock_location</code>. Vendre regarde <code>stock_vente</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "À toi, maintenant, sans regarder. Un théâtre veut acheter des fauteuils. Douze, d'un coup. S'il y en a exactement douze, c'est oui.",
      demande: "Écris service_peut_vendre : elle reçoit m, un const Meuble *, et n, un entier. Elle rend vrai s'il reste au moins n exemplaires à vendre.",
      reponses: ["int service_peut_vendre(const Meuble *m, int n) {\n    return m->stock_vente >= n;\n}", "int service_peut_vendre(const Meuble *m, int n) {\n    return n <= m->stock_vente;\n}", "int service_peut_vendre(const Meuble *m, int n) {\n    if (m->stock_vente >= n) return 1;\n    return 0;\n}"],
      faux: [
        { t: "int service_peut_vendre(const Meuble *m, int n) {\n    return m->stock_vente > n;\n}", non: "Il y a douze fauteuils, il en veut douze, et tu refuses. Au moins, c'est aussi « autant »." },
        { t: "int service_peut_vendre(const Meuble *m, int n) {\n    return m->stock_location >= n;\n}", non: "Il veut acheter. Regarde l'autre tas." },
        { t: "int service_peut_vendre(const Meuble *m, int n) {\n    return m->stock_vente - n;\n}", non: "Quand il en reste juste assez, cela fait zéro. Et zéro, c'est faux." },
        { t: "int service_peut_vendre(Meuble *m, int n) {\n    return m->stock_vente >= n;\n}", non: "Elle répond juste. Mais elle n'a pas promis de ne rien toucher : il manque <code>const</code>.", marche: true }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef struct { int stock_vente; int stock_location; } Meuble;", "@", "int main(void) {", "    const Meuble fauteuil = { 12, 40 };", "    printf(\"12 : %d, 13 : %d\\n\", !!service_peut_vendre(&fauteuil, 12), !!service_peut_vendre(&fauteuil, 13));", "}"], sortie: "12 : 1, 13 : 0" },
      indices: [
        "Ce qu'elle rend, son nom, ses deux paramètres. Puis une seule ligne.",
        "<code>return</code>, et une comparaison : elle vaut déjà vrai ou faux.",
        "Le bon tas, et « supérieur ou égal »."
      ],
      reussite: "Les douze partent, par la fenêtre, un par un. Le théâtre leur trouve des coins magnifiques. « Vous voyez, dit Malice au roi. Personne n'est mort. »"
    }
  ],
  fin: "Le soir, on joue. À l'oie, aux dés, à la courte paille. Malice gagne neuf parties. La dixième, elle la perd, et elle applaudit. Le capitaine Qui-Vive y laisse ses boutons, sa ceinture et une moitié de moustache. « C'est très gai, les jeux », dit le roi. Il a l'air surpris.",
  acquis: "Tu sais écrire une règle dans le service, là où elle ne sera écrite qu'une fois.",
  suite: "Une seule personne ne joue pas. Maître Paraphe regarde le Tableau, et remue les lèvres. Il compte des lettres. « Vous saviez ? » demande Malice. Il ouvre la bouche. Il la referme. « Dem. », dit-il. « Demain », traduit Malice. Voilà vingt et un ans qu'il dit demain."
};
