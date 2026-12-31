/* Leçon 7 — « Escarbille et Escarbille », épisode 7 : passage par valeur, par pointeur, par référence, par const&.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "La façon la moins chère",
  decor: "double-exact",
  avant: "Les doubles de Maître Décalque sont conformes « à l'extérieur ». Il va montrer comment il s'y prend.",
  debut: "L'arrière-boutique sent la colle et l'encre. Des pots, des pinceaux, une horloge ouverte en deux. « Quand on confie une chose à quelqu'un, dit Maître Décalque, on peut lui en faire un double, lui dire où elle est, ou lui prêter la vraie. Regardez bien. C'est toute mon affaire. »",
  but: "Comprends comment Maître Décalque fait ses copies.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Premier apprenti, je lui donne un double : il peut le peindre en vert, l'original s'en moque. Deuxième apprenti, je lui prête le vrai. Là, je surveille. »",
      demande: "Qu'affiche ce programme ?",
      montre: ["void parValeur(int x) { x = 0; }", "void parReference(int& x) { x = 0; }", "", "int main() {", "    int a = 5, b = 5;", "    parValeur(a);", "    parReference(b);", "    std::cout << a << \" \" << b << \"\\n\";", "    return 0;", "}"],
      reponses: ["5 0"],
      faux: [
        { t: "0 0", non: "La première fonction n'a touché qu'à un double." },
        { t: "5 5", non: "La seconde a reçu la vraie variable, sous un autre nom." },
        { t: "0 5", non: "Le petit signe <code>&</code> est dans la seconde, pas dans la première." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Cherche le <code>&</code> dans les paramètres.",
        "Sans lui, la fonction travaille sur une copie.",
        "Avec lui, elle change l'original."
      ],
      reussite: "« Un double complet, c'est long, dit-il. Il faut <em>tout</em> refaire. Alors j'ai cherché autre chose. »",
      trouve: "Par valeur : une copie. Par référence : l'original."
    },
    {
      type: "toucher", code: true,
      recit: "« Troisième façon : je note l'endroit sur un papier. C'est minuscule, c'est immédiat. Il suffit de suivre l'adresse. » Son apprenti, lui, a oublié de la suivre.",
      demande: "Quelle ligne remplit le vrai stock ?",
      montre: ["void remplir(int* stock, int n) {", "    @", "}"],
      choix: [
        { t: "stock += n;", non: "Tu pousses le doigt <code>n</code> places plus loin. L'étagère est toujours vide." },
        { t: "*stock += n;", oui: true },
        { t: "&stock += n;", non: "L'adresse du papier ? On ne peut rien y ajouter." },
        { t: "stock = &n;", non: "Tu montres un autre endroit. Le vrai stock n'a rien reçu." }
      ],
      preuve: { lang: "cpp", sortie: "8", dans: ["@", "int main() {", "    int vases = 3;", "    remplir(&vases, 5);", "    std::cout << vases << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "On a reçu une adresse, pas un stock.",
        "Pour toucher à ce qu'il y a là-bas, il faut une étoile.",
        "Devant <code>stock</code>, puis on ajoute."
      ],
      reussite: "« Voilà ! Une adresse. Quelques traits de plume, et l'affaire est faite. Le client croit qu'il a la chose. Il a l'<em>endroit</em> où elle est. »",
      trouve: "Par pointeur : l'adresse. Il faut l'étoile pour toucher à la chose."
    },
    {
      type: "toucher", code: true,
      recit: "Quatrième façon, pour les curieux : on prête le vrai, mais derrière une vitre. On regarde. On ne touche pas. Tison a déjà laissé une trace de museau sur la vitre.",
      demande: "Quelle ligne le compilateur refuse-t-il ?",
      choix: [
        { t: "void voir(const std::string& s) { std::cout << s; }", non: "Elle regarde à travers la vitre. C'est fait pour." },
        { t: "void graver(std::string& s) { s += \"!\"; }", non: "Pas de vitre, ici : on a prêté le vrai, sans condition." },
        { t: "void gratter(const std::string& s) { s += \"!\"; }", oui: true },
        { t: "void emporter(std::string s) { s += \"!\"; }", non: "Elle abîme son double à elle. L'original est sauf." }
      ],
      preuve: { lang: "cpp", refuse: true, dans: ["@", "int main() { return 0; }"] },
      indices: [
        "La vitre s'appelle <code>const</code>.",
        "Deux fonctions sont derrière la vitre.",
        "L'une d'elles essaie d'écrire dessus."
      ],
      reussite: "La vitre a tenu. Derrière, il y a l'horloge ouverte. Et sa jumelle, ouverte aussi. L'une est pleine de rouages. L'autre est <em>vide</em>. Un petit papier, à la place.",
      trouve: "<code>const T&</code> : l'original, derrière une vitre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Sur le papier, il y a un numéro : celui des rouages de la première. « Un seul mécanisme pour deux horloges, dit-il. Économique ! » Tenaille demande une chandelle. Il faut la recharger, la vraie.",
      demande: "Écris la fonction <code>recharger</code> : elle reçoit <code>huile</code>, une référence vers un entier, et <code>n</code>, un entier. Elle ajoute <code>n</code> à <code>huile</code>.",
      reponses: [
        "void recharger(int& huile, int n) {\n    huile += n;\n}",
        "void recharger(int& huile, int n) {\n    huile = huile + n;\n}"
      ],
      faux: [
        { t: "void recharger(int huile, int n) {\n    huile += n;\n}", non: "Tu remplis un double de la chandelle. On n'y voit toujours rien." },
        { t: "void recharger(int& huile, n) {\n    huile += n;\n}", non: "Le second paramètre a besoin d'un genre, lui aussi." },
        { t: "void recharger(const int& huile, int n) {\n    huile += n;\n}", non: "Derrière la vitre, on ne verse rien." },
        { t: "void recharger(int& huile, int n) {\n    huile = n;\n}", non: "Tu vides ce qui restait. On <em>ajoute</em>." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "huile : 12", dans: ["@", "int main() {", "    int chandelle = 2;", "    recharger(chandelle, 10);", "    std::cout << \"huile : \" << chandelle << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "Deux paramètres : l'un change, l'autre non.",
        "Celui qui change est un surnom de la vraie variable.",
        "Dans le corps, une seule ligne : on ajoute."
      ],
      reussite: "La chandelle monte. Sur le mur du fond, le carnet de commandes. Tout le monde lit la même ligne en même temps."
    }
  ],
  fin: "« <em>Une dragonne, une copie. Un seul cœur. Économique !</em> » Maître Décalque suit vos regards, et rosit de fierté, ce qui le rend moins transparent. « Belle pièce, n'est-ce pas ? » Les deux Escarbille ont porté la main à leur poitrine. « Un seul <em>quoi</em> ? » disent-elles.",
  acquis: "Tu connais les quatre façons de confier une chose à une fonction.",
  suite: "Personne ne parle dans l'ascenseur. Tenaille a pris le plan de la dragonne, roulé sous son bras. En bas, il l'étale sur l'enclume, et pose le doigt au milieu. Il n'y a pas de cœur, à cet endroit. Il y a une <em>flèche</em>."
};
