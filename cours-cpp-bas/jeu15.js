/* Leçon 15 — « Escarbille et Escarbille », épisode 15 : .h et .cpp, Classe::methode, compiler plusieurs fichiers.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "Plus bas que tout en bas",
  decor: "forge",
  avant: "Maître Décalque se souvient d'un livre, tout en bas, où l'on expliquait comment séparer deux choses.",
  debut: "Il existe un étage sous la Forge-Basse. Tenaille ne l'avait jamais dit. Une trappe, une échelle, une table, et un livre coupé en deux : d'un côté, ce qu'on annonce, dans un <code>.h</code> ; de l'autre, comment on le fait, dans un <code>.cpp</code>. « Je n'y suis pas descendu depuis vingt ans », dit-il.",
  but: "Rassemble les deux moitiés du livre.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La première moitié annonce la méthode <code>pouls</code>. La seconde doit la définir, dehors, loin de sa classe. Il faut donc dire à qui elle appartient. Sinon, c'est la méthode de personne.",
      demande: "Comment commence la définition, dans le <code>.cpp</code> ?",
      montre: ["// --- coeur.h ---", "#ifndef COEUR_H", "#define COEUR_H", "class Coeur {", "    int pouls_ = 72;", "public:", "    int pouls() const;", "};", "#endif", "// --- coeur.cpp ---", "#include \"coeur.h\"", "@ { return pouls_; }"],
      choix: [
        { t: "int pouls() const", non: "La méthode de qui ? Une fonction toute seule ne peut même pas faire cette promesse." },
        { t: "int Coeur::pouls() const", oui: true },
        { t: "int Coeur::pouls()", non: "Il manque la promesse. Le <code>.h</code> en annonçait une : ce n'est donc pas la même." },
        { t: "Coeur::int pouls() const", non: "Le type d'abord, puis la famille, puis le nom." }
      ],
      preuve: { lang: "cpp", sortie: "72", dans: ["@", "// --- main.cpp ---", "#include <iostream>", "#include \"coeur.h\"", "int main() {", "    Coeur c;", "    std::cout << c.pouls() << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "Elle rend un entier : cela vient en premier.",
        "Puis à qui elle appartient, avec deux fois deux points.",
        "Et la même signature que dans l'annonce, promesse comprise."
      ],
      reussite: "Les deux moitiés se rapprochent d'un doigt. L'écriture de la seconde est fine, pressée, presque transparente. Tenaille la connaît. Il ne dit pas d'où.",
      trouve: "Dans le <code>.cpp</code> : <code>Classe::methode</code>, avec la même signature."
    },
    {
      type: "toucher", code: true,
      recit: "« On présente toutes les feuilles qui <em>font</em>, dit-il. Celles qui annoncent se recopient toutes seules. » Tison présente ce qu'il a sous la patte.",
      demande: "Quels fichiers donner à <code>g++</code> ?",
      montre: ["g++ -std=c++17 -Wall @ -o livre"],
      choix: [
        { t: "main.cpp", non: "« <em>undefined reference</em> ». On a annoncé la méthode, et personne ne l'a apportée." },
        { t: "main.cpp coeur.h", non: "Le <code>.h</code> est déjà recopié par <code>#include</code>. Il manque toujours celle qui fait." },
        { t: "coeur.cpp", non: "Il sait faire, mais il n'y a pas de point de départ : où est <code>main</code> ?" },
        { t: "main.cpp coeur.cpp", oui: true }
      ],
      preuve: { lang: "cpp", sortie: "72", dans: ["@", "// --- coeur.h ---", "#ifndef COEUR_H", "#define COEUR_H", "class Coeur { int pouls_ = 72; public: int pouls() const; };", "#endif", "// --- coeur.cpp ---", "#include \"coeur.h\"", "int Coeur::pouls() const { return pouls_; }", "// --- main.cpp ---", "#include <iostream>", "#include \"coeur.h\"", "int main() {", "    std::cout << Coeur().pouls() << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "Les <code>.h</code> ne se compilent pas directement.",
        "Il faut celui qui commence, et celui qui définit.",
        "Deux fichiers, tous les deux en <code>.cpp</code>."
      ],
      reussite: "Les deux moitiés se collent. Sur la page de garde apparaît un nom, celui de l'ancien apprenti de la Forge-Basse. <em>Décalque</em>.",
      trouve: "On compile ensemble tous les <code>.cpp</code>, jamais les <code>.h</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Il avait des mains en or, dit Tenaille. Mais il trouvait cela trop <em>long</em>. Un matin, il a posé son marteau. » Dans le livre, le premier chapitre est de sa main.",
      demande: "Qu'affiche ce programme ?",
      montre: ["// --- marteau.h ---", "class Marteau {", "    int coups_ = 0;", "public:", "    void frapper(int n);", "    int coups() const;", "};", "// --- marteau.cpp ---", "#include \"marteau.h\"", "void Marteau::frapper(int n) { coups_ += n; }", "int Marteau::coups() const { return coups_; }", "// --- main.cpp ---", "#include <iostream>", "#include \"marteau.h\"", "int main() {", "    Marteau m;", "    m.frapper(3);", "    m.frapper(4);", "    std::cout << m.coups() << \"\\n\";", "    return 0;", "}"],
      reponses: ["7"],
      faux: [
        { t: "4", non: "<code>+=</code> ajoute : les coups s'additionnent." },
        { t: "3\n4", non: "On n'affiche qu'une fois, à la fin." },
        { t: "0", non: "Les méthodes sont définies ailleurs, mais elles travaillent bien sur ce marteau-là." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Commence par <code>main</code>.",
        "Pour chaque appel, va lire la définition dans <code>marteau.cpp</code>.",
        "Trois, puis quatre de plus."
      ],
      reussite: "Sept coups. Au bas de la page, il a dessiné un petit soleil. On voit qu'il était content, ce jour-là.",
      trouve: "Le <code>.h</code> annonce, le <code>.cpp</code> définit, <code>main</code> s'en sert."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le dernier chapitre s'appelle « Séparer ». L'annonce y est. La définition n'a jamais été écrite : il est parti la veille. Il faut finir à sa place, en commençant par la naissance.",
      demande: "Dans <code>dragonne.cpp</code>, inclus <code>dragonne.h</code>, puis définis le constructeur : il met <code>pouls</code> dans <code>pouls_</code>.",
      montre: ["// --- dragonne.h ---", "#ifndef DRAGONNE_H", "#define DRAGONNE_H", "class Dragonne {", "    int pouls_;", "public:", "    Dragonne(int pouls);", "    int pouls() const { return pouls_; }", "};", "#endif", "// --- dragonne.cpp ---", "@"],
      reponses: [
        "#include \"dragonne.h\"\n\nDragonne::Dragonne(int pouls) : pouls_(pouls) {}",
        "#include \"dragonne.h\"\n\nDragonne::Dragonne(int pouls) : pouls_{pouls} {}",
        "#include \"dragonne.h\"\n\nDragonne::Dragonne(int pouls) {\n    pouls_ = pouls;\n}"
      ],
      faux: [
        { t: "Dragonne::Dragonne(int pouls) : pouls_(pouls) {}", non: "Ce fichier ne sait pas encore ce qu'est une <code>Dragonne</code>. Recopie d'abord l'annonce." },
        { t: "#include \"dragonne.h\"\n\nDragonne(int pouls) : pouls_(pouls) {}", non: "On est hors de la classe : il faut dire à qui appartient ce constructeur." },
        { t: "#include <dragonne.h>\n\nDragonne::Dragonne(int pouls) : pouls_(pouls) {}", non: "Les chevrons, c'est pour la bibliothèque. Nos fichiers à nous se mettent entre guillemets." },
        { t: "#include \"dragonne.h\"\n\nvoid Dragonne::Dragonne(int pouls) : pouls_(pouls) {}", non: "Un constructeur n'annonce rien devant lui, même dehors." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "72 96", dans: ["@", "// --- main.cpp ---", "#include <iostream>", "#include \"dragonne.h\"", "int main() {", "    Dragonne a(72), b(96);", "    std::cout << a.pouls() << \" \" << b.pouls() << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "Première ligne : recopier l'annonce, entre guillemets.",
        "Puis la famille, deux fois deux points, et le nom du constructeur, qui est le même.",
        "Ensuite, comme d'habitude : deux points, l'attribut, sa valeur, des accolades."
      ],
      reussite: "La première ligne du chapitre « Séparer ». Vingt ans après. L'encre sèche tout de suite, comme si la page attendait."
    }
  ],
  fin: "« Pourquoi est-il parti la veille ? » demande une Escarbille. Tenaille referme le livre. « Parce que je lui ai dit que ce n'était pas assez bien. » Il l'a dit très vite. « C'était très bien. J'aurais dû le dire. » L'échelle est longue, pour remonter.",
  acquis: "Tu sais couper un programme en morceaux, et les faire tenir ensemble.",
  suite: "En haut, Maître Décalque attend, un registre serré contre lui. « Mon livre de copies, dit-il. Tout y est. Qui a commandé, et <em>pourquoi</em>. » Les deux Escarbille sont devenues très, très rouges."
};
