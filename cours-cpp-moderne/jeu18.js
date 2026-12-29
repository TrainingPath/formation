/* Leçon 18 — « La Dragonne aux vingt et un fils », épisode 18 : throw, try, catch, exceptions et RAII.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Lancer, attraper",
  decor: "fils-4-orage",
  avant: "Le village commence à comprendre. Mais la tempête arrive en avance, et la ficelle de Tison vient de casser.",
  debut: "Ce n'est que l'avant-garde du Grand Souffle, et déjà les tuiles volent. Tison monte, tourne, rapetisse. « Il est <em>lancé</em> ! » hurle Monsieur Delest dans le vacarme. « Alors il faut quelqu'un pour l'<em>attraper</em> ! » En C++, ces deux mots vont ensemble : <code>throw</code>, et <code>catch</code>.",
  but: "Rattrape Tison.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Quand une chose est lancée, tout ce qui suivait est abandonné. On saute, d'un coup, jusqu'à celui qui attrape. Et l'histoire reprend juste après lui.",
      demande: "Qu'affiche ce programme ?",
      montre: ["try {", "    std::cout << \"il tient\\n\";", "    throw std::runtime_error(\"ficelle cassee\");", "    std::cout << \"il salue\\n\";", "} catch (const std::exception& e) {", "    std::cout << e.what() << \"\\n\";", "}", "std::cout << \"on court\\n\";"],
      reponses: ["il tient\nficelle cassee\non court"],
      faux: [
        { t: "il tient\nil salue\nficelle cassee\non court", non: "Après <code>throw</code>, la suite du bloc n'est jamais exécutée." },
        { t: "il tient\nficelle cassee", non: "L'exception a été attrapée : le programme continue après le <code>catch</code>." },
        { t: "ficelle cassee\non court", non: "Tout ce qui précède le <code>throw</code> a bien eu lieu." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Avance normalement jusqu'au <code>throw</code>.",
        "De là, saute dans le <code>catch</code>. <code>what()</code> rend le message.",
        "Puis continue après l'accolade."
      ],
      reussite: "Il tenait. Il n'a pas eu le temps de saluer. Vous courez, à quatre, le long de la falaise, le nez en l'air.",
      trouve: "<code>throw</code> saute au <code>catch</code> ; ce qui suivait est abandonné."
    },
    {
      type: "toucher", code: true,
      recit: "Pour attraper, il faut le bon filet. Monsieur Delest en a de toutes les formes. Un filet à chiffres laisse passer un dragon. Il en existe un, très large, qui prend toute la famille des ennuis.",
      demande: "Quel filet attrape cette erreur ?",
      montre: ["try {", "    throw std::runtime_error(\"trop haut\");", "} catch (@ e) {", "    std::cout << \"attrape\\n\";", "}"],
      choix: [
        { t: "int", non: "Un filet à entiers. Il est passé au travers." },
        { t: "const std::string&", non: "Le message est un texte. Mais ce qu'on a lancé, c'est une erreur." },
        { t: "const std::invalid_argument&", non: "Une cousine. Ce filet-là est trop étroit : il ne prend que son espèce." },
        { t: "const std::exception&", oui: true }
      ],
      preuve: { lang: "cpp", sortie: "attrape" },
      indices: [
        "Toutes les erreurs de la bibliothèque ont une même parente.",
        "Attraper la parente, c'est attraper toute la famille.",
        "Son nom veut simplement dire « exception »."
      ],
      reussite: "Le grand filet. Vous l'étalez au bout de la jetée, à quatre, un coin chacun. Il ne manque plus que Tison.",
      trouve: "<code>const std::exception&</code> attrape toute la famille."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il a ouvert le parapluie de Dame Amarre. Bonne idée, une seconde. Un objet bien fait, même quand tout casse, se range <em>avant</em> de laisser passer la catastrophe.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Parapluie {", "public:", "    ~Parapluie() { std::cout << \"clac\\n\"; }", "};", "void tomber() {", "    Parapluie p;", "    throw std::runtime_error(\"rafale\");", "}", "", "int main() {", "    try {", "        tomber();", "    } catch (const std::exception& e) {", "        std::cout << e.what() << \"\\n\";", "    }", "    return 0;", "}"],
      reponses: ["clac\nrafale"],
      faux: [
        { t: "rafale\nclac", non: "En quittant <code>tomber</code>, l'objet est détruit <em>avant</em> que l'erreur soit attrapée." },
        { t: "rafale", non: "Même en cas d'erreur, les objets du bloc sont détruits." },
        { t: "clac", non: "Le <code>catch</code> affiche bien le message." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "L'erreur remonte, et quitte <code>tomber</code>.",
        "Quitter une fonction, c'est détruire ce qu'elle a créé.",
        "Ensuite seulement, on arrive dans le <code>catch</code>."
      ],
      reussite: "Clac : le parapluie s'est refermé, bien proprement, avec Tison en dehors. Il ne monte plus. Il ne vole pas non plus. Il a une idée très nette de ce qui reste.",
      trouve: "Quand une erreur remonte, les objets locaux sont détruits proprement."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dame Amarre arrive sur la jetée, sa corde à l'épaule. Elle la lui lancerait bien. Encore faut-il qu'elle soit assez longue. Sinon, mieux vaut le crier tout de suite que le découvrir trop tard.",
      demande: "Si <code>metres</code> est plus petit que 20, lance une <code>std::invalid_argument</code> avec le message <code>trop court</code>.",
      montre: ["void lancerCorde(int metres) {", "    @", "    std::cout << metres << \" m : lancee\\n\";", "}"],
      reponses: [
        "if (metres < 20) {\n    throw std::invalid_argument(\"trop court\");\n}",
        "if (metres < 20) throw std::invalid_argument(\"trop court\");",
        "if (metres < 20) {\n    throw std::invalid_argument{\"trop court\"};\n}"
      ],
      faux: [
        { t: "if (metres < 20) {\n    return std::invalid_argument(\"trop court\");\n}", non: "Une erreur ne se rend pas. Elle se <em>lance</em>." },
        { t: "if (metres < 20) {\n    throw \"trop court\";\n}", non: "Tu lances un simple texte : le grand filet ne l'attrapera pas." },
        { t: "if (metres < 20) {\n    std::cout << \"trop court\\n\";\n}", non: "Tu préviens, et tu lances la corde quand même. Il faut s'arrêter là." },
        { t: "if (metres > 20) {\n    throw std::invalid_argument(\"trop court\");\n}", non: "À l'envers : ce sont les cordes trop <em>petites</em> qu'on refuse." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "erreur : trop court\n30 m : lancee", dans: ["@", "int main() {", "    try { lancerCorde(12); } catch (const std::exception& e) { std::cout << \"erreur : \" << e.what() << \"\\n\"; }", "    lancerCorde(30);", "    return 0;", "}"] },
      indices: [
        "Une condition, puis un seul geste.",
        "Le geste, c'est <code>throw</code>, suivi d'un objet d'erreur.",
        "L'objet : <code>std::invalid_argument</code>, avec le message entre parenthèses."
      ],
      reussite: "Trente mètres. La corde siffle, monte, monte, et retombe. Il est trop loin. Pour la première fois de sa vie, Dame Amarre ne peut rien attacher."
    }
  ],
  fin: "Alors Organdi penche une aile. Une seule, tout doucement. Tison roule dessus, rebondit, glisse, et s'arrête au creux de son cou. « J'ai <em>volé</em> ? demande-t-il sans ouvrir les yeux. — Tu as été lancé, dit Dame Faufile. — C'est pareil », dit Tison.",
  acquis: "Tu sais lancer une erreur, et l'attraper là où l'on peut agir.",
  suite: "Elle l'a gardé toute la nuit contre elle. Au matin, une main de plus s'est ouverte. Trois fils. Dans la tempête, la cabane du port s'est renversée. Un gros cahier est tombé, ouvert, à la page que Dame Amarre ne montre <em>jamais</em>."
};
