/* Leçon 2 — « Escarbille et Escarbille », épisode 2 : types, cin, setprecision, const.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "Au centième près",
  decor: "forge",
  avant: "À la Forge-Basse, tout se fait à la main. Escarbille, la petite dragonne qui allume le feu, a l'air d'être partout à la fois.",
  debut: "« Je n'y vois rien, dit Tenaille, alors je mesure. » Il te tend une fiche vierge. Une lettre, un poids, un pouls. « Chaque chose dans sa case, et chaque case à sa taille. À la main, on ne rattrape pas une erreur de case. » Escarbille grimpe sur la balance. Elle ne tient pas en place.",
  but: "Remplis la fiche d'Escarbille.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Première case : l'initiale. Une seule lettre. À la Forge-Basse, une lettre et un texte ne se rangent pas dans le même tiroir.",
      demande: "Que mets-tu dans cette case ?",
      montre: ["char initiale = @;", "std::cout << initiale << \"\\n\";"],
      choix: [
        { t: "\"E\"", non: "Avec des guillemets doubles, c'est un texte. Trop large pour cette case." },
        { t: "E", non: "Sans rien autour, c'est une variable nommée E. Il n'y en a pas." },
        { t: "'E'", oui: true },
        { t: "'e'", non: "Le bon tiroir, mais c'est un nom propre." }
      ],
      preuve: { lang: "cpp", sortie: "E" },
      indices: [
        "<code>char</code> : un seul caractère.",
        "Un caractère se met entre apostrophes.",
        "Et l'initiale d'un nom est une majuscule."
      ],
      reussite: "E. Escarbille demande s'il y a une case pour les étincelles. Tenaille dit non. Elle en ajoute une, au crayon.",
      trouve: "<code>char</code> : des apostrophes. Texte : des guillemets doubles."
    },
    {
      type: "toucher", code: true,
      recit: "« Âge ? » Elle répond en tapant du pied : sept coups. En C, il aurait fallu dire <em>où</em> ranger la réponse, avec un signe. Les flèches, elles, trouvent toutes seules.",
      demande: "Comment ranger la réponse dans <code>age</code> ?",
      montre: ["int age;", "std::cin >> @;", "std::cout << age << \" ans\\n\";"],
      choix: [
        { t: "&age", non: "C'est l'habitude du C. Les flèches n'ont pas besoin de l'adresse." },
        { t: "age", oui: true },
        { t: "\"age\"", non: "Tu ranges la réponse dans le mot « age » lui-même. Il n'aime pas ça." },
        { t: "*age", non: "L'étoile suit une adresse. <code>age</code> n'en est pas une." }
      ],
      preuve: { lang: "cpp", entree: "7", sortie: "7 ans" },
      indices: [
        "Pas de signe spécial, ici.",
        "On met simplement la variable.",
        "Trois lettres."
      ],
      reussite: "Sept ans. L'âge où l'on ne tient pas en place. Tison en a déjà eu, il s'en souvient très bien, dit-il, c'était l'année dernière.",
      trouve: "<code>std::cin &gt;&gt; age</code> : pas de <code>&</code>, contrairement à <code>scanf</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le poids, maintenant. L'aiguille danse, puis s'arrête sur un nombre à rallonge. Tenaille n'en veut que deux chiffres, après la virgule. Et ils doivent être <em>justes</em> : on arrondit.",
      demande: "Qu'affiche ce programme ?",
      montre: ["double poids = 4.2567;", "std::cout << std::fixed << std::setprecision(2) << poids << \"\\n\";"],
      reponses: ["4.26"],
      faux: [
        { t: "4.25", non: "On ne coupe pas, on arrondit : après le 5 vient un 6." },
        { t: "4.2567", non: "Deux chiffres après la virgule, pas quatre." },
        { t: "4.3", non: "Le nombre entre parenthèses dit combien de chiffres garder." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "<code>setprecision(2)</code>, avec <code>fixed</code> : deux chiffres après la virgule.",
        "Regarde le troisième chiffre pour arrondir.",
        "Il vaut 6 : on monte."
      ],
      reussite: "Quatre kilos vingt-six. Tison note. Il relève la tête vers la porte, et son crayon s'arrête.",
      trouve: "<code>std::fixed</code> et <code>std::setprecision(2)</code> : deux décimales."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Recommencez, dit Tenaille. Une mesure, ce n'est rien. Deux, c'est une <em>preuve</em>. » Cette fois, c'est toi qui affiches le nombre, comme il l'aime.",
      demande: "Affiche <code>poids</code> avec deux chiffres après la virgule, puis passe à la ligne.",
      montre: ["double poids = 4.2567;", "@"],
      reponses: [
        "std::cout << std::fixed << std::setprecision(2) << poids << \"\\n\";",
        "std::cout << std::setprecision(2) << std::fixed << poids << \"\\n\";",
        "std::cout << std::fixed;\nstd::cout << std::setprecision(2) << poids << \"\\n\";"
      ],
      faux: [
        { t: "std::cout << std::setprecision(2) << poids << \"\\n\";", non: "Sans <code>fixed</code>, il compte tous les chiffres, même ceux d'avant la virgule." },
        { t: "std::cout << poids << std::fixed << std::setprecision(2) << \"\\n\";", non: "Les réglages d'abord, le nombre ensuite. Il est déjà parti." },
        { t: "std::cout << std::fixed << std::setprecision(2) << \"poids\" << \"\\n\";", non: "Entre guillemets, c'est le mot qui s'affiche." },
        { t: "printf(\"%d\\n\", poids);", non: "<code>%d</code> est un trou pour les entiers." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "4.26" },
      indices: [
        "Deux réglages, puis le nombre, puis le passage à la ligne.",
        "Le premier réglage fixe la virgule, le second dit combien de chiffres.",
        "<code>std::fixed</code>, <code>std::setprecision(…)</code>, dans la même ligne, avec des flèches."
      ],
      reussite: "4.26. Exactement pareil. Seulement, cette fois, la balance était à la porte. Et la première Escarbille n'était pas encore descendue de l'autre."
    }
  ],
  fin: "Tu regardes la balance. Escarbille est dessus, une pomme à la main. Tu regardes la porte. Escarbille est devant, une pomme à la main. Elles mordent dedans. <em>Crac.</em> Un seul bruit. « Quoi ? » dit Escarbille. « Quoi ? » dit Escarbille.",
  acquis: "Tu sais choisir la bonne case, lire une réponse, et afficher un nombre comme il faut.",
  suite: "Tison compte sur ses griffes. Une, deux. Il recompte. « Il y en a <em>deux</em>, dit-il. — Chut ! » font-elles, ensemble. Trop tard. Tenaille a tourné la tête. Il n'y voit rien. Mais il tend le doigt."
};
