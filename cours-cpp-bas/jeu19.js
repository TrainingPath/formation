/* Leçon 19 — « Escarbille et Escarbille », épisode 19 : macros, priorités, constexpr, inline.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "La formule",
  decor: "forge",
  avant: "Les deux Escarbille ont commencé à être différentes. Il reste deux jours. Et Maître Décalque sort sa vieille formule de chauffe.",
  debut: "Une feuille brune, pliée en quatre, brûlée sur un bord. « Avec elle, dit Maître Décalque, mes cœurs éclataient tous. Tous. J'ai cru que c'était moi. Alors j'ai arrêté d'en faire, et j'ai copié des <em>flèches</em>. » Tenaille demande qu'on la lui lise. Lentement. Signe par signe.",
  but: "Trouve ce qui clochait dans la formule.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« La moitié de six plus quatre », avait-il noté. Cinq, donc. Il l'avait écrit avec <code>#define</code>, qui ne calcule pas : il recopie, au caractère près, et s'en va.",
      demande: "Qu'affiche ce programme ?",
      montre: ["#define MOITIE(x) x / 2", "", "int main() {", "    std::cout << MOITIE(6 + 4) << \"\\n\";", "    return 0;", "}"],
      reponses: ["8"],
      faux: [
        { t: "5", non: "C'est ce qu'il voulait. Écris ce qui est <em>recopié</em>, mot pour mot, et refais le calcul." },
        { t: "10", non: "Il y a bien une division, mais elle ne porte pas sur tout." },
        { t: "6 + 4 / 2", non: "C'est exactement ce qui est recopié. Maintenant, calcule." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Remplace <code>x</code> par <code>6 + 4</code>, sans rien ajouter.",
        "Tu obtiens une addition et une division.",
        "La division se fait en premier."
      ],
      reussite: "Huit. Huit cents degrés, au lieu de cinq cents. Le silence dure longtemps. « Vingt ans, dit Maître Décalque. Vingt ans, pour une paire de <em>parenthèses</em>. »",
      trouve: "<code>#define</code> recopie du texte. Il ignore les priorités."
    },
    {
      type: "toucher", code: true,
      recit: "« Il existe mieux, maintenant », dit Tenaille. Un mot qui demande le calcul <em>d'avance</em>, à la compilation, avec de vraies règles. Mais pour calculer d'avance, il faut tout savoir d'avance.",
      demande: "Quelle ligne le compilateur refuse-t-il ?",
      choix: [
        { t: "constexpr int carre(int x) { return x * x; }", non: "Une vraie fonction, qu'on peut calculer à la compilation." },
        { t: "constexpr int a = carre(5);", non: "Cinq est connu d'avance. Vingt-cinq aussi, donc." },
        { t: "int feu = 5;", non: "Une variable ordinaire. Elle peut changer." },
        { t: "int b = carre(feu);", non: "On calculera au moment venu. Personne n'a rien promis." },
        { t: "constexpr int c = carre(feu);", oui: true }
      ],
      preuve: { lang: "cpp", refuse: true, dans: ["@", "int main() { return a + b; }"] },
      indices: [
        "Deux variables promettent d'être connues à la compilation.",
        "Pour l'une d'elles, le calcul dépend d'une valeur qui peut changer.",
        "Regarde ce qu'on donne à <code>carre</code>."
      ],
      reussite: "« Elle ne peut pas le savoir d'avance, traduit Tenaille. Elle préfère le dire. » Maître Décalque caresse la feuille. « Elle, elle ne m'avait rien dit. »",
      trouve: "<code>constexpr</code> : une valeur connue dès la compilation."
    },
    {
      type: "toucher", code: true,
      recit: "On refait la fiche, dans les règles : une fonction, typée, qui se calcule une fois, juste. Et que le compilateur vérifie sous nos yeux, avant même d'allumer le feu.",
      demande: "Quel début permet au compilateur de faire ce calcul ?",
      montre: ["@ carre(int x) { return x * x; }", "", "static_assert(carre(2 + 3) == 25);"],
      choix: [
        { t: "#define", non: "Encore un copieur ! Et la vérification n'y comprend rien." },
        { t: "int", non: "Une bonne fonction, mais on ne la calcule qu'à l'exécution. La vérification, elle, a lieu avant." },
        { t: "const", non: "Il manque le type. Et une promesse n'est pas un calcul." },
        { t: "constexpr int", oui: true }
      ],
      preuve: { lang: "cpp", sortie: "25", dans: ["@", "int main() {", "    std::cout << carre(2 + 3) << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "Il faut un type de retour.",
        "Et, devant, un mot qui dit : calculable à la compilation.",
        "Le même mot que pour la constante <code>MAX</code> de la leçon."
      ],
      reussite: "Vingt-cinq. Pas onze, pas huit. Vérifié avant même que le fourneau soit chaud. Le Dragon poli applaudit, mais sans faire de bruit.",
      trouve: "<code>constexpr int f(int x)</code> remplace une macro, sans ses pièges."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La dernière ligne de la fiche, c'est la moitié. La sienne. Maître Décalque tend la plume à Tenaille. Tenaille la pousse vers lui. Il la pousse vers toi. Vous l'écrivez à trois.",
      demande: "Écris la fonction <code>moitie</code>, calculable à la compilation : elle reçoit un entier <code>x</code>, et rend <code>x</code> divisé par 2.",
      montre: ["@", "", "static_assert(moitie(6 + 4) == 5);"],
      reponses: [
        "constexpr int moitie(int x) { return x / 2; }",
        "constexpr int moitie(int x) {\n    return x / 2;\n}"
      ],
      faux: [
        { t: "#define moitie(x) x / 2", non: "Vingt ans, et tu recommences ? Pas de copieur." },
        { t: "int moitie(int x) { return x / 2; }", non: "Juste, mais trop tard : la vérification a lieu à la compilation." },
        { t: "constexpr moitie(int x) { return x / 2; }", non: "Et que rend-elle ? Il manque le type." },
        { t: "constexpr int moitie(int x) { x / 2; }", non: "Le calcul est fait, puis perdu. Il faut le rendre." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "5", dans: ["@", "int main() {", "    std::cout << moitie(6 + 4) << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "Le mot, le type, le nom, le paramètre.",
        "Entre accolades, une seule ligne.",
        "Elle rend <code>x</code> sur 2."
      ],
      reussite: "Cinq. Tenaille pose sa grosse patte sur l'épaule de papier. « Ce n'étaient pas tes mains », dit-il."
    }
  ],
  fin: "Maître Décalque enlève sa blouse. Dessous, il a gardé son vieux tablier de cuir, tout ce temps. Il prend un marteau, il le soupèse. Il se souvient. « Il va falloir être plusieurs, dit-il. Vous avez vu la file ? »",
  acquis: "Tu sais pourquoi une vraie fonction vaut mieux qu'une macro.",
  suite: "Quatre cent douze personnes, un vase ou un chat sous le bras. Chacun veut un dedans. « On commence par eux, dit Tenaille aux deux Escarbille. C'est ainsi qu'on s'exerce. Vous passerez en <em>dernier</em>, quand on sera sûrs. » C'est demain soir."
};
