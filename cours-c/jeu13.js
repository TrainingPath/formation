/* Leçon 13 — « Le Casse à l'envers », épisode 13 : struct, le point, la flèche, typedef, tableau de structures.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "Ce que disent les étiquettes",
  decor: "tas",
  avant: "Le trésor du dragon : des cuillères, des boutons, un chausson. Et la bille de Maraude, qui refuse de rester en place.",
  debut: "Une cuillère : « La soupe d'Ode, un soir de neige. » Un bouton : « Le facteur. Il riait avant la fin de ses histoires. » Un chausson : « Perdu en courant. On avait gagné. » Flèche lit de plus en plus bas. Il connaissait toutes les adresses. Il n'avait jamais su <em>quoi</em>.",
  but: "Apprends à lire les étiquettes, puis écris celle de la bille.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Sur chaque étiquette, plusieurs choses de genres différents, qui vont ensemble : un nom, un poids, un jour. Une seule fiche, trois champs. On demande celui qu'on veut avec un point.",
      demande: "Qu'affiche ce programme ?",
      montre: ["struct Etiquette {", "    char nom[20];", "    double poids;", "    int jour;", "};", "", "int main(void) {", "    struct Etiquette e = {\"bouton\", 3.5, 12};", "    e.jour = e.jour + 1;", "    printf(\"%s, jour %d\\n\", e.nom, e.jour);", "    return 0;", "}"],
      reponses: ["bouton, jour 13"],
      faux: [
        { t: "bouton, jour 12", non: "Le champ <code>jour</code> a gagné un, juste avant l'affichage." },
        { t: "bouton, jour 4", non: "Les valeurs suivent l'ordre des champs : le poids d'abord, le jour ensuite." },
        { t: "bouton, 3.5, 13", non: "On n'affiche que deux champs : le nom et le jour." }
      ],
      preuve: { lang: "c" },
      indices: [
        "Range les trois valeurs dans les trois champs, dans l'ordre.",
        "Un seul champ change ensuite.",
        "La phrase affiche le nom, puis le jour."
      ],
      reussite: "Tison prend un bouton, puis le repose exactement où il était. Il ne sait pas pourquoi il chuchote.",
      trouve: "Une <code>struct</code> range ensemble des choses de types différents."
    },
    {
      type: "toucher", code: true,
      recit: "Avec l'étiquette dans la main, on met un point. Mais si l'on n'a que son <em>adresse</em> ? Il existe un signe pour ça. Flèche devient tout rouge. Enfin, tout vert. « C'est mon signe à moi », dit-il.",
      demande: "<code>e</code> est une adresse. Comment atteindre le champ <code>jour</code> ?",
      montre: ["void dater(struct Etiquette *e) {", "    @ = 5;", "}"],
      choix: [
        { t: "e.jour", non: "Le point, c'est quand on tient l'étiquette. Ici, on n'a qu'un papier avec son numéro de porte." },
        { t: "e->jour", oui: true },
        { t: "&e.jour", non: "Ce signe-là demande une adresse. On en a déjà une." },
        { t: "*e.jour", non: "Sans parenthèses, le point passe avant l'étoile. Et <code>e</code> n'est pas une fiche, c'est son adresse." }
      ],
      preuve: { lang: "c", sortie: "jour 5", dans: ["struct Etiquette { char nom[20]; int jour; };", "@", "int main(void) {", "    struct Etiquette b = {\"bouton\", 1};", "    dater(&b);", "    printf(\"jour %d\\n\", b.jour);", "    return 0;", "}"] },
      indices: [
        "Il faut aller à l'adresse, puis au champ.",
        "Le signe s'écrit avec deux caractères : un tiret, et un chevron.",
        "Il a la forme de son nom, et du nom du groom."
      ],
      reussite: "Une flèche. On suit l'adresse, et l'on arrive au bon endroit. Flèche se redresse de deux centimètres.",
      trouve: "On tient la fiche : un point. On n'a que son adresse : une flèche."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Toute l'étagère, maintenant : une rangée de fiches. Tison cherche les plus anciennes. Il lit une étiquette, renifle, passe à la suivante. Il dit qu'il est enrhumé.",
      demande: "Qu'affiche ce programme ?",
      montre: ["typedef struct { char nom[20]; int ans; } Etiquette;", "", "int main(void) {", "    Etiquette tas[3] = {{\"bouton\", 40}, {\"dessin\", 8}, {\"chausson\", 55}};", "    for (int i = 0; i < 3; i++) {", "        if (tas[i].ans > 30) printf(\"%s\\n\", tas[i].nom);", "    }", "    return 0;", "}"],
      reponses: ["bouton\nchausson"],
      faux: [
        { t: "bouton\ndessin\nchausson", non: "Le <code>if</code> ne laisse passer que ceux qui ont plus de trente ans." },
        { t: "40\n55", non: "On compare les âges, mais on affiche les noms." },
        { t: "dessin", non: "Huit ans : c'est justement celui qu'on n'affiche pas." }
      ],
      preuve: { lang: "c" },
      indices: [
        "<code>tas[i]</code> est une fiche entière. Le point choisit un champ.",
        "Pour chaque fiche, le test regarde l'âge.",
        "On affiche le nom de celles qui passent le test."
      ],
      reussite: "Un bouton de quarante ans, un chausson de cinquante-cinq. Soigneusement cirés, tous les deux. Même le chausson.",
      trouve: "<code>tas[i].nom</code> : le nom de la fiche numéro <code>i</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La bille n'a pas d'étiquette. C'est peut-être pour cela qu'elle roule. Maraude te tend un crayon. Sa main à elle n'est pas très sûre, ce soir.",
      demande: "Avec <code>typedef</code>, définis le type <code>Etiquette</code> : d'abord <code>nom</code>, 30 caractères, puis <code>jour</code>, un entier.",
      reponses: [
        "typedef struct {\n    char nom[30];\n    int jour;\n} Etiquette;",
        "typedef struct Etiquette {\n    char nom[30];\n    int jour;\n} Etiquette;"
      ],
      faux: [
        { t: "typedef struct {\n    char nom[30];\n    int jour;\n} Etiquette", non: "Il manque le petit signe après le nom. Il manque toujours là." },
        { t: "typedef struct {\n    char nom;\n    int jour;\n} Etiquette;", non: "Une seule lettre pour un nom ? Il en faut trente, entre crochets." },
        { t: "struct Etiquette {\n    char nom[30];\n    int jour;\n};", non: "Il faudrait écrire <code>struct Etiquette</code> à chaque fois. Le mot demandé donne un nom court." },
        { t: "typedef struct {\n    char nom[30],\n    int jour,\n} Etiquette;", non: "Chaque champ se termine par un point-virgule, comme une vraie déclaration." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "bille, jour 1", dans: ["@", "int main(void) {", "    Etiquette e = {\"bille\", 1};", "    printf(\"%s, jour %d\\n\", e.nom, e.jour);", "    return 0;", "}"] },
      indices: [
        "Deux mots pour commencer, puis une accolade.",
        "Dedans, les deux champs, comme deux déclarations ordinaires.",
        "Après l'accolade qui ferme : le nom court, et un point-virgule."
      ],
      reussite: "Une étiquette toute neuve. Tu écris « bille ». Et pour le jour, Maraude dit, sans chercher : « Un mardi. »"
    }
  ],
  fin: "« Il n'amasse pas, murmure Tison. Il se <em>souvient</em>. » Chaque chose est quelqu'un, écrit d'une griffe appliquée. Vous écoutez la voix, là-haut, et ce n'est plus du tout la même. Elle ne compte pas un trésor. Elle vérifie que tout le monde est là.",
  acquis: "Tu sais regrouper ce qui va ensemble, et le retrouver par son nom.",
  suite: "« Neuf mille neuf cent quatre-vingt-dix-neuf », dit la voix. Le soupir. Maraude serre la bille dans son gant. « Il lui manque quelqu'un, dit-elle. Il ne sait même plus qui. » Elle, elle a l'air de le savoir."
};
