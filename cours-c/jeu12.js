/* Leçon 12 — « Le Casse à l'envers », épisode 12 : malloc, vérifier, free, NULL, calloc.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "Rien que des petites choses",
  decor: "tas",
  avant: "Au bout de l'Enfilade, au bas de l'escalier, l'équipe de Maraude a trouvé le Tas. Le trésor du dragon.",
  debut: "Des cuillères. Des boutons. Un chausson, un seul. Des dessins d'enfants, une clé de sol, un parapluie. Pas une pièce d'or. Par-dessus, une montagne d'écailles, qui dort et qui compte. « On ne pose rien sans demander, souffle Flèche, au garde-à-vous. C'est le Tas. Ici, une place, ça se demande. Et ça se rend. »",
  but: "Apprends les règles du Tas avant d'y poser quoi que ce soit.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "Là-haut, les chambres se vident toutes seules quand on s'en va. Ici, non. Ce qu'on a demandé, on le garde jusqu'à ce qu'on le rende. Et quand on l'a rendu, on oublie l'adresse.",
      demande: "Remets ces quatre gestes dans l'ordre.",
      morceaux: [
        "int *place = malloc(sizeof(int));",
        "*place = 7; printf(\"%d\\n\", *place);",
        "free(place);",
        "place = NULL;"
      ],
      preuve: { lang: "c", sortie: "7" },
      indices: [
        "On commence par demander.",
        "On oublie l'adresse en tout dernier : sans elle, plus moyen de rendre la place.",
        "Entre les deux : on s'en sert, puis on rend."
      ],
      reussite: "Demander, s'en servir, rendre, oublier. Les lèvres de Maraude remuent en même temps que toi. Au troisième mot, elles s'arrêtent.",
      trouve: "Chaque <code>malloc</code> a son <code>free</code>. Puis on remet l'adresse à <code>NULL</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Tison a demandé deux places, pour voir. Il les a rendues, très poliment. Puis il se penche, pour un dernier coup d'œil.",
      demande: "À quelle ligne le programme tombe-t-il ?",
      choix: [
        { t: "int *place = malloc(2 * sizeof(int));", non: "Deux places, demandées dans les règles." },
        { t: "place[0] = 20;", non: "La première des deux. On s'en sert comme d'un tableau." },
        { t: "printf(\"pose : %d\\n\", place[0]);", non: "Elle est encore à lui, à ce moment-là." },
        { t: "free(place);", non: "Rendre ce qu'on a demandé : c'est la règle." },
        { t: "printf(\"encore : %d\\n\", place[0]);", oui: true }
      ],
      preuve: { lang: "c", sortie: "pose : 20", exception: "use-after-free" },
      indices: [
        "Lis dans l'ordre, et demande-toi à qui est la place.",
        "À partir d'une certaine ligne, elle n'est plus à lui.",
        "Cherche la première ligne qui s'en sert encore après."
      ],
      reussite: "Une griffe grande comme une porte se replie, lentement. « Ce qui est rendu, dit Flèche d'une voix blanche, on ne le regarde <em>plus</em>. »",
      trouve: "Après <code>free</code>, on ne touche plus à la place."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il y a deux façons de demander. Avec <code>malloc</code>, la place arrive comme le précédent l'a laissée. Avec <code>calloc</code>, quelqu'un est passé avant toi, avec un chiffon.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int *places = calloc(4, sizeof(int));", "places[2] = 5;", "printf(\"%d %d %d %d\\n\", places[0], places[1], places[2], places[3]);", "free(places);"],
      reponses: ["0 0 5 0"],
      faux: [
        { t: "0 5 0 0", non: "La case 2 est la troisième : on compte à partir de zéro." },
        { t: "5 5 5 5", non: "Une seule place reçoit 5." },
        { t: "0 0 5", non: "Quatre places demandées, quatre places affichées." }
      ],
      preuve: { lang: "c" },
      indices: [
        "<code>calloc</code> met toutes les places à zéro.",
        "Ensuite, une seule change.",
        "Laquelle ? Celle qui porte le numéro 2."
      ],
      reussite: "« Et qui fait le ménage, sous un dragon qui dort ? » demande Tison. Flèche montre la griffe. Entre deux ongles énormes, elle tient un tout petit plumeau.",
      trouve: "<code>calloc</code> réserve et met tout à zéro."
    },
    {
      type: "ecrire", comme: "code",
      recit: "À toi de demander, pour de bon. Combien de places ? On ne le saura qu'au dernier moment : ce sera <code>n</code>. Et une place se mesure en octets, pas en intentions.",
      demande: "Écris la ligne qui réserve la place de <code>n</code> entiers, et garde son adresse dans un pointeur nommé <code>place</code>.",
      montre: ["int n = 5;", "@", "if (place == NULL) {", "    printf(\"Plus de place\\n\");", "    return 1;", "}", "for (int i = 0; i < n; i++) place[i] = i * 10;"],
      reponses: [
        "int *place = malloc(n * sizeof(int));",
        "int *place = malloc(sizeof(int) * n);",
        "int *place = (int *) malloc(n * sizeof(int));",
        "int *place = (int *) malloc(sizeof(int) * n);",
        "int *place = malloc(n * sizeof(*place));",
        "int *place = malloc(n * sizeof *place);",
        "int *place = calloc(n, sizeof(int));",
        "int *place = calloc(n, sizeof(*place));"
      ],
      faux: [
        { t: "int *place = malloc(n);", non: "Cinq <em>octets</em> ! Un entier en prend quatre à lui tout seul. Multiplie par la taille d'un entier." },
        { t: "int place = malloc(n * sizeof(int));", non: "<code>malloc</code> rend une adresse : il faut un pointeur pour la garder." },
        { t: "int *place = malloc(sizeof(int));", non: "Une seule place. Il en faut <code>n</code>." },
        { t: "int *place = n * sizeof(int);", non: "Tu as calculé la taille, mais tu n'as rien demandé." },
        { t: "int place[n];", non: "Ça, c'est une chambre d'en haut : elle disparaît toute seule. Ici, on demande." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "0 10 20 30 40", dans: ["@", "printf(\"%d %d %d %d %d\\n\", place[0], place[1], place[2], place[3], place[4]);", "free(place);"] },
      indices: [
        "Un pointeur vers des entiers reçoit ce que rend <code>malloc</code>.",
        "Entre les parenthèses : un nombre d'octets.",
        "Combien d'entiers, multiplié par la taille d'un entier : <code>sizeof</code> la connaît."
      ],
      reussite: "Cinq places, côte à côte, rien qu'à vous. La montagne n'a pas bougé. Elle en est à deux mille quatre cent douze."
    }
  ],
  fin: "Alors Maraude ouvre la petite boîte bleue, pour de bon. Dedans, une bille. Bleue, un peu fendue, même pas tout à fait ronde. Tison attend la suite. Il n'y a pas de suite. « C'est ça ? — Oui, dit Maraude. C'est <em>ça</em>. »",
  acquis: "Tu sais demander une place, vérifier qu'on te l'a donnée, et la rendre.",
  suite: "Elle la pose sur une des places, tout doucement. La bille roule, et revient. Elle recommence. La bille revient encore. « Ce n'est pas <em>sa</em> place », dit Flèche. Et il baisse la lampe : sous chaque objet, il y a une étiquette."
};
