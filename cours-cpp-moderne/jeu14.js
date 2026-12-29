/* Leçon 14 — « La Dragonne aux vingt et un fils », épisode 14 : template de fonction, template de classe.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Un patron pour tout",
  decor: "soierie",
  avant: "Les fils d'Organdi tiennent aussi les toits de Tiens-Bon. Avant de les couper, il faut ancrer le village.",
  debut: "Une maison, un moulin, une cloche, un bateau : rien n'a la même forme, et tout doit tenir. « On ne va pas dessiner quatre-vingts ancres, dit Dame Faufile. On en dessine <em>une</em>, avec un trou à la place du genre. » En couture, cela s'appelle un patron. En C++, un <code>template</code>.",
  but: "Dessine une ancre qui aille à tout.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Premier patron : lequel des deux est le plus grand ? Il marche pour des nombres, et pour des mots. Pour les mots, le plus grand, c'est le dernier dans l'ordre alphabétique.",
      demande: "Qu'affiche ce programme ?",
      montre: ["template <typename T>", "T plusGrand(T a, T b) {", "    return a > b ? a : b;", "}", "", "int main() {", "    std::cout << plusGrand(12, 7) << \"\\n\";", "    std::cout << plusGrand(std::string(\"cloche\"), std::string(\"bateau\")) << \"\\n\";", "    return 0;", "}"],
      reponses: ["12\ncloche"],
      faux: [
        { t: "12\nbateau", non: "Dans l'ordre alphabétique, « c » vient après « b » : c'est donc lui le plus grand." },
        { t: "T\nT", non: "<code>T</code> n'est que le trou du patron. Il est remplacé par un vrai genre." },
        { t: "7\nbateau", non: "La question est « le plus <em>grand</em> »." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Pour le premier appel, <code>T</code> devient <code>int</code>.",
        "Pour le second, <code>T</code> devient <code>std::string</code>.",
        "Comparer des mots, c'est comparer leur place dans le dictionnaire."
      ],
      reussite: "Un seul dessin, deux usages. Dame Faufile hoche la tête. « Et je n'ai pas eu à recoudre. »",
      trouve: "Un <code>template</code> s'écrit une fois, et sert pour tous les genres."
    },
    {
      type: "toucher", code: true,
      recit: "Tison a recopié le patron, et oublié la première ligne. Du coup, <code>T</code> ne veut rien dire. Le compilateur cherche un genre nommé <code>T</code> dans tout le village.",
      demande: "Quelle ligne faut-il au-dessus de la fonction ?",
      montre: ["@", "T milieu(T a, T b) {", "    return (a + b) / 2;", "}"],
      choix: [
        { t: "typename T;", non: "Un bout du mot de passe. Il manque l'annonce, et les chevrons." },
        { t: "class T;", non: "Tu annonces une vraie classe, nommée T, qui n'existe nulle part." },
        { t: "template <typename T>", oui: true },
        { t: "using T = int;", non: "Voilà le trou bouché pour de bon : les moitiés de mètre sont perdues." }
      ],
      preuve: { lang: "cpp", sortie: "4 2.5", dans: ["@", "int main() {", "    std::cout << milieu(3, 5) << \" \" << milieu(2.0, 3.0) << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "La ligne annonce qu'on va lire un patron.",
        "Entre chevrons, elle donne un nom au trou.",
        "Deux mots : <code>template</code>, puis <code>&lt;typename …&gt;</code>."
      ],
      reussite: "Quatre, et deux et demi. Le même patron, pour les mètres entiers et pour les autres.",
      trouve: "<code>template &lt;typename T&gt;</code> annonce le trou, juste au-dessus."
    },
    {
      type: "toucher", code: true,
      recit: "Voici enfin l'ancre : une classe, avec un trou. On la coupe à la taille de ce qu'elle doit tenir. Pour la cloche, il faut graver un nom dessus. Un mot, donc.",
      demande: "Comment dire de quel genre est cette ancre ?",
      montre: ["template <typename T>", "class Ancre {", "    T charge_;", "public:", "    Ancre(T c) : charge_(c) {}", "    T charge() const { return charge_; }", "};", "", "int main() {", "    Ancre@ a(\"cloche\");", "    std::cout << a.charge() << \"\\n\";", "    return 0;", "}"],
      choix: [
        { t: "<int>", non: "Une ancre pour des nombres. Le mot « cloche » n'y entre pas." },
        { t: "(std::string)", non: "Le genre se met entre chevrons, pas entre parenthèses." },
        { t: "<std::string>", oui: true },
        { t: "<T>", non: "T, c'est le trou. Il faut dire par quoi on le remplit." }
      ],
      preuve: { lang: "cpp", sortie: "cloche" },
      indices: [
        "C'est la même écriture que pour une liste d'entiers : <code>std::vector&lt;int&gt;</code>.",
        "Entre les chevrons, un vrai genre.",
        "Celui des textes."
      ],
      reussite: "Une ancre de cloche, une ancre de moulin, une ancre de niche. Le chien de Dame Amarre a déjà la sienne. Il en avait quatre.",
      trouve: "<code>Ancre&lt;std::string&gt;</code> : le patron, et ce qui remplit le trou."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier patron. Chaque corde doit être posée en double. Un nombre s'ajoute à lui-même. Un mot aussi : il se répète. Il faut donc un geste qui marche pour les deux.",
      demande: "Écris le patron de fonction <code>doubler</code> : il reçoit <code>x</code>, de genre <code>T</code>, et rend <code>x + x</code>.",
      reponses: [
        "template <typename T>\nT doubler(T x) {\n    return x + x;\n}",
        "template <class T>\nT doubler(T x) {\n    return x + x;\n}",
        "template <typename T>\nT doubler(const T& x) {\n    return x + x;\n}",
        "template <typename T>\nauto doubler(T x) {\n    return x + x;\n}"
      ],
      faux: [
        { t: "T doubler(T x) {\n    return x + x;\n}", non: "Il manque la ligne qui annonce le trou. <code>T</code>, c'est qui ?" },
        { t: "template <typename T>\nT doubler(T x) {\n    return x * 2;\n}", non: "Pour un nombre, oui. Pour un mot, « fois deux » ne veut rien dire." },
        { t: "template <typename T>\nint doubler(int x) {\n    return x + x;\n}", non: "Tu annonces un trou, et tu ne t'en sers pas : il ne marche que pour les entiers." },
        { t: "template <typename T>\nvoid doubler(T x) {\n    x + x;\n}", non: "Le double est calculé, puis perdu. Il faut le rendre." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "42\ntiens tiens ", dans: ["@", "int main() {", "    std::cout << doubler(21) << \"\\n\" << doubler(std::string(\"tiens \")) << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "D'abord, la ligne qui annonce le trou.",
        "Puis une fonction ordinaire, avec <code>T</code> partout où tu écrirais un genre.",
        "Dans le corps, elle rend <code>x</code> plus <code>x</code>."
      ],
      reussite: "Quarante-deux, et « tiens tiens ». Un seul patron. Dame Faufile en accroche un exemplaire au mur, à la place d'honneur."
    }
  ],
  fin: "Quatre-vingt-trois ancres, toutes coupées sur le même patron. La boulangerie, le moulin, la cloche. Dame Faufile en a cousu une minuscule, pour la ficelle de Tison. Il dit qu'il n'en a pas besoin. Il la garde quand même, roulée dans son contrat.",
  acquis: "Tu sais écrire un code une fois, pour des genres que tu ne connais pas encore.",
  suite: "Reste à savoir qui tient quoi. Le registre des fils est au port, chez Dame Amarre. Elle le prête sans un sourire. « Regardez. Ne touchez à <em>rien</em>. » Trop tard : Tison vient de lui poser une question. Avec des crochets."
};
