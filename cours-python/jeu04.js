/* Leçon 4 — « La Ville qui mue », épisode 4 : input() rend du texte, int(input()), isdigit, invite-lecture-calcul-affichage.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "L'oreille dans le mur",
  decor: "tuyaux",
  avant: "Chaque nuit, Lovée s'allonge d'un pas par quartier. Avant la fin du mois, elle fera craquer son mur d'enceinte. Quelque chose pousse là-dessous.",
  debut: "Les tuyaux de Lovée courent sous toutes les rues. Vipérine y passe la tête, et ferme les yeux. « Quartier 12, quelqu'un court. Quartier 7, un chat. » « Comment tu fais ? » demande Tison. « Ça me chatouille », dit-elle. Puis, très vite : « Dans le tuyau, je veux dire. »",
  but: "Pose tes questions à ce qui vit en bas, et comprends ses réponses.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Combien êtes-vous ? » cries-tu dans le tuyau. En bas, quelqu'un tape lentement deux coups. Vipérine recopie sa réponse : <strong>2</strong>. Puis elle la double, pour être sûre.",
      demande: "En bas, on a répondu 2. Qu'affiche la deuxième ligne ?",
      montre: ["nombre = input(\"Combien ? \")", "print(nombre + nombre)"],
      reponses: ["22"],
      faux: [
        { t: "4", non: "<code>input()</code> rend toujours du texte. On ne calcule pas avec deux textes : on les colle." },
        { t: "2", non: "Il y a bien deux <code>nombre</code> dans la parenthèse, et un + entre les deux." },
        { t: "2 2", non: "Le + colle deux textes sans rien mettre entre eux." }
      ],
      preuve: { lang: "python", entree: "2" },
      indices: [
        "De quel type est ce que rend <code>input()</code> ? Toujours le même.",
        "Entre deux textes, le + ne calcule pas : il colle.",
        "Colle le texte « 2 » au texte « 2 »."
      ],
      reussite: "« Vingt-deux ! » s'étrangle Tison, et il fume. « Mais non, dit Ficelle. Il a répondu deux. C'est nous qui lisons mal. »",
      trouve: "<code>input()</code> rend du texte, même quand on tape un nombre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu demandes à quelle profondeur il se trouve. On tape sept coups. Un coup vaut dix pas : il ne reste qu'à multiplier, pour de vrai, cette fois.",
      demande: "Lis la réponse au clavier, et range-la comme un nombre entier.",
      montre: ["coups = @", "print(coups * 10)"],
      reponses: ["int(input(\"Combien de coups ? \"))", "int(input())"],
      faux: [
        { t: "input(\"Combien de coups ? \")", non: "Dix fois le texte « 7 », ça fait une longue file de 7." },
        { t: "input(int(\"Combien de coups ? \"))", non: "C'est la réponse qu'il faut convertir, pas la question. Échange les deux outils." },
        { t: "7", marche: true, non: "La réponse vient d'en bas : il faut la lire, pas l'écrire à sa place." },
        { t: "int(\"Combien de coups ? \")", non: "Personne n'a posé la question : il manque <code>input</code>." }
      ],
      preuve: { lang: "python", entree: "7", sortie: "70" },
      exige: { motif: "input", non: "La réponse vient d'en bas : il faut la lire, pas l'écrire à sa place." },
      indices: [
        "Deux outils, l'un dans l'autre.",
        "Celui de l'intérieur pose la question et lit la réponse.",
        "Celui de l'extérieur fait un nombre entier : <code>int(…)</code>."
      ],
      reussite: "70 pas. « Alors il est juste sous la loge », calcule Ficelle. Vipérine soulève son rideau, regarde dessous, et le repose. « Il n'y a que moi. »",
      trouve: "<code>int(…)</code> autour de <code>input(…)</code> donne un vrai nombre."
    },
    {
      type: "toucher", code: true,
      recit: "« Quel âge ? » La première réponse est un nombre. À la deuxième fois, quelqu'un gratte un mot : <strong>serré</strong>. Il faut trier avant de convertir, sinon tout s'arrête.",
      demande: "Quelle question poser au texte, avant de le convertir ?",
      montre: ["r = input(\"Quel âge ? \")", "if @:", "    print(\"L'an prochain :\", int(r) + 1)", "else:", "    print(\"Ce n'est pas un nombre :\", r)"],
      choix: [
        { t: "r == int", non: "<code>int</code> est un outil. Aucun texte ne lui est égal, même un beau nombre." },
        { t: "r.isdigit()", oui: true },
        { t: "int(r)", non: "Convertir pour savoir si on peut convertir… Si ce n'est pas un nombre, tout s'arrête là." },
        { t: "isdigit(r)", non: "Cet outil-là est accroché au texte : il s'écrit après lui, avec un point." }
      ],
      preuve: { lang: "python", entree: "100\nserré", dans: ["for essai in range(2):", "    @"], sortie: "L'an prochain : 101\nCe n'est pas un nombre : serré" },
      indices: [
        "Il faut demander au texte s'il ne contient que des chiffres.",
        "L'outil s'accroche au texte par un point.",
        "« Is digit » : est-ce un chiffre ?"
      ],
      reussite: "« Cent ans, dit Ficelle. Et il se sent serré. » Elle desserre la corde autour de son doigt. Le monstre a l'âge de la ville. Et d'une autre personne, mais qui ?",
      trouve: "<code>texte.isdigit()</code> : on vérifie avant de convertir."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière question. Dans le tuyau, un long soupir tiède, puis des coups, des coups, des coups. Ficelle les compte : <strong>2537</strong>. Le chiffre exact de son calcul.",
      demande: "Lis un nombre entier dans <code>besoin</code>, avec la question de ton choix. Puis affiche <code>besoin</code> moins 2121.",
      reponses: ["besoin = int(input(\"Combien de pas te faut-il ? \"))\nprint(besoin - 2121)"],
      faux: [
        { t: "besoin = input(\"Combien ? \")\nprint(besoin - 2121)", non: "Un texte moins un nombre, ça ne veut rien dire. Il manque une conversion." },
        { t: "besoin = int(input(\"Combien ? \"))\nprint(\"besoin - 2121\")", non: "Entre guillemets, le calcul n'est qu'une phrase." },
        { t: "besoin = int(input(\"Combien ? \"))\nprint(besoin)", non: "C'est ce qu'il lui faut en tout. Combien en a-t-il de trop peu ?" }
      ],
      preuve: { lang: "python", entree: "2537", sortie: "416" },
      exige: { motif: "input[\\s\\S]*besoin\\s*-", non: "Le nombre vient d'en bas : lis-le dans <code>besoin</code>, puis fais la soustraction." },
      indices: [
        "Deux lignes : lire et convertir, puis calculer et afficher.",
        "La première ressemble à celle des coups, tout à l'heure.",
        "La seconde affiche une soustraction, sans guillemets."
      ],
      reussite: "Il lui manque 416 pas. Dans le tuyau, une voix immense chuchote : « J'en ai besoin. Pardon. » Un monstre qui s'excuse. Tison trouve ça louche."
    }
  ],
  fin: "« Il est poli », dit Ficelle. « C'est une ruse », dit le bourgmestre. Il a déjà écrit une lettre, collé le timbre et lâché le pigeon. « J'ai fait venir quelqu'un. » Très loin, sur la route, on entend marcher du métal. Vipérine frissonne. Toutes les vitres de la ville aussi.",
  acquis: "Tu sais poser une question, convertir la réponse, et calculer avec.",
  suite: "À la porte Zéro, une femme en armure attend, avec une lance plus haute que le mur. Elle n'a qu'une question : « Où est le monstre ? » Encore faudrait-il savoir ce que c'est, un monstre."
};
