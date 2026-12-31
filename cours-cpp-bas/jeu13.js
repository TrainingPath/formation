/* Leçon 13 — « Escarbille et Escarbille », épisode 13 : operator=, copie ou affectation, auto-affectation, règle de trois.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "Le troisième geste",
  decor: "forge-double",
  decorFin: "forge-coeur",
  avant: "Le constructeur de copie sert à la naissance. Les deux Escarbille sont déjà nées. Il reste huit jours.",
  debut: "« Le troisième geste s'appelle l'<em>affectation</em>, dit Tenaille. Un signe égal, entre deux êtres qui existent déjà. L'un prend tout de l'autre. Mais il avait déjà quelque chose, à l'intérieur. Alors on commence par… » Il s'arrête. « On commence par refondre l'ancien. »",
  but: "Apprends à donner un cœur neuf à quelqu'un qui existe déjà.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le même signe égal, deux gestes. Si la seconde n'existe pas encore, on la fait naître. Si elle existe, on la remplace. Le compilateur ne les confond jamais.",
      demande: "Qu'affiche ce programme ?",
      montre: ["struct Vase {", "    Vase() {}", "    Vase(const Vase&) { std::cout << \"naissance\\n\"; }", "    Vase& operator=(const Vase&) { std::cout << \"remplacement\\n\"; return *this; }", "};", "", "int main() {", "    Vase a;", "    Vase b = a;", "    b = a;", "    return 0;", "}"],
      reponses: ["naissance\nremplacement"],
      faux: [
        { t: "remplacement\nremplacement", non: "Sur la ligne qui commence par <code>Vase b</code>, <code>b</code> n'existe pas encore." },
        { t: "naissance\nnaissance", non: "À la dernière ligne, <code>b</code> existe déjà." },
        { t: "naissance", non: "Le second signe égal compte aussi." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Pour chaque signe égal, demande-toi si <code>b</code> existe déjà.",
        "La première fois, on la déclare : elle naît.",
        "La seconde fois, elle est remplacée."
      ],
      reussite: "Naissance, puis remplacement. « Deux gestes, dit Tenaille. Il faut écrire les deux. Sinon, celui qui manque sera fait par Maître Décalque. »",
      trouve: "<code>T b = a;</code> fait naître. <code>b = a;</code> remplace."
    },
    {
      type: "toucher", code: true,
      recit: "Un piège, d'abord : et si quelqu'un se remplace par <em>lui-même</em> ? Il refondrait son cœur, puis irait le copier. Trop tard. Il faut donc se reconnaître soi-même. Soi, en C++, c'est <code>this</code>.",
      demande: "Comment savoir que <code>o</code>, c'est moi ?",
      montre: ["Dragonne& operator=(const Dragonne& o) {", "    if (@) return *this;", "    delete coeur_;", "    coeur_ = new int(*o.coeur_);", "    return *this;", "}"],
      choix: [
        { t: "this == o", non: "<code>this</code> est une adresse, <code>o</code> est quelqu'un. On ne peut pas les comparer." },
        { t: "this == &o", oui: true },
        { t: "*this == o", non: "Deux êtres qui se ressemblent ne sont pas le même. Et personne n'a dit comment les comparer." },
        { t: "coeur_ == nullptr", non: "Avoir un cœur ou non, ce n'est pas la question. La question est : est-ce <em>moi</em> ?" }
      ],
      preuve: { lang: "cpp", sortie: "72 72", dans: ["class Dragonne {", "    int* coeur_;", "public:", "    Dragonne(int p) : coeur_(new int(p)) {}", "    ~Dragonne() { delete coeur_; }", "    int pouls() const { return *coeur_; }", "    @", "};", "int main() {", "    Dragonne a(72), b(40);", "    Dragonne& moi = a;", "    a = moi;", "    b = a;", "    std::cout << a.pouls() << \" \" << b.pouls() << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "<code>this</code> contient ma propre adresse.",
        "Il faut donc la comparer à une adresse.",
        "Celle de <code>o</code> se demande avec un petit signe."
      ],
      reussite: "Tison s'exerce devant un miroir. « C'est moi. C'est encore moi. » Les Escarbille le regardent faire. Elles, quand elles se regardent, elles hésitent.",
      trouve: "<code>if (this == &o) return *this;</code> : se remplacer par soi-même, ne rien faire."
    },
    {
      type: "ordonner", code: true,
      recit: "Le reste tient en quatre lignes, et leur ordre compte. Tenaille les a notées sur quatre bouts de tôle. Tison vient de les faire tomber.",
      demande: "Remets les quatre lignes de l'affectation dans l'ordre.",
      montre: ["Dragonne& operator=(const Dragonne& o) {", "    @", "}"],
      morceaux: [
        "if (this == &o) return *this;",
        "delete coeur_;",
        "coeur_ = new int(*o.coeur_);",
        "return *this;"
      ],
      preuve: { lang: "cpp", sortie: "72 72", dans: ["class Dragonne {", "    int* coeur_;", "public:", "    Dragonne(int p) : coeur_(new int(p)) {}", "    ~Dragonne() { delete coeur_; }", "    int pouls() const { return *coeur_; }", "    @", "};", "int main() {", "    Dragonne a(72), b(40);", "    Dragonne& moi = a;", "    a = moi;", "    b = a;", "    std::cout << a.pouls() << \" \" << b.pouls() << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "On vérifie d'abord que ce n'est pas soi-même.",
        "On rend l'ancien métal avant d'oublier où il est.",
        "Puis on forge le neuf. Et l'on se rend soi-même, à la fin."
      ],
      reussite: "Se reconnaître, rendre l'ancien, forger le neuf, se tenir debout. Quatre lignes. Tenaille les vérifie du bout du doigt, trois fois.",
      trouve: "Se reconnaître, rendre l'ancien, forger le neuf, rendre <code>*this</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il faut le savoir par cœur, si l'on peut dire. Le jour venu, il n'y aura pas le temps de chercher la feuille.",
      demande: "Écris l'opérateur d'affectation de <code>Dragonne</code>, avec ses quatre lignes. Appelle <code>o</code> celle qu'on recopie.",
      montre: ["class Dragonne {", "    int* coeur_;", "public:", "    Dragonne(int p) : coeur_(new int(p)) {}", "    ~Dragonne() { delete coeur_; }", "    int pouls() const { return *coeur_; }", "    @", "};"],
      reponses: [
        "Dragonne& operator=(const Dragonne& o) {\n    if (this == &o) return *this;\n    delete coeur_;\n    coeur_ = new int(*o.coeur_);\n    return *this;\n}",
        "Dragonne& operator=(const Dragonne& o) {\n    if (this == &o) {\n        return *this;\n    }\n    delete coeur_;\n    coeur_ = new int(*o.coeur_);\n    return *this;\n}",
        "Dragonne& operator=(const Dragonne& o) {\n    if (&o == this) return *this;\n    delete coeur_;\n    coeur_ = new int(*o.coeur_);\n    return *this;\n}",
        "Dragonne& operator=(const Dragonne& o) {\n    if (this != &o) {\n        delete coeur_;\n        coeur_ = new int(*o.coeur_);\n    }\n    return *this;\n}"
      ],
      faux: [
        { t: "Dragonne& operator=(const Dragonne& o) {\n    delete coeur_;\n    coeur_ = new int(*o.coeur_);\n    return *this;\n}", non: "Et si <code>o</code>, c'est elle-même ? Tu refonds son cœur, puis tu vas le copier." },
        { t: "Dragonne& operator=(const Dragonne& o) {\n    if (this == &o) return *this;\n    coeur_ = new int(*o.coeur_);\n    return *this;\n}", non: "L'ancien cœur est resté dehors, et plus personne ne sait où. La montagne va compter." },
        { t: "Dragonne& operator=(const Dragonne& o) {\n    if (this == &o) return *this;\n    delete coeur_;\n    coeur_ = o.coeur_;\n    return *this;\n}", non: "La flèche ! Tu recopies encore la flèche." },
        { t: "void operator=(const Dragonne& o) {\n    if (this == &o) return;\n    delete coeur_;\n    coeur_ = new int(*o.coeur_);\n}", marche: true, non: "Elle change bien de cœur. Mais on doit la rendre à la fin, pour pouvoir enchaîner : <code>a = b = c</code>." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "72 72", dans: ["@", "int main() {", "    Dragonne a(72), b(40);", "    Dragonne& moi = a;", "    a = moi;", "    b = a;", "    std::cout << a.pouls() << \" \" << b.pouls() << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "Elle rend une référence vers elle-même : <code>Dragonne&</code>, puis <code>operator=</code>.",
        "Première ligne : est-ce moi ? Alors je me rends, et c'est fini.",
        "Ensuite : rendre l'ancien métal, forger une copie de celui de <code>o</code>, se rendre soi-même."
      ],
      reussite: "Destructeur, copie, affectation : la <em>règle de trois</em>. On écrit les trois, ou l'on n'en écrit aucun. Tenaille lève son marteau."
    }
  ],
  fin: "« Allongez-vous », dit-il à une Escarbille. L'autre s'allonge aussi. Le marteau monte. Première ligne : ce n'est pas elle-même. Deuxième ligne : refondre l'ancien cœur. « <em>ARRÊTEZ !</em> » hurle Tison. Il s'est jeté sur l'enclume, les bras écartés.",
  acquis: "Tu sais remplacer un objet par un autre, sans fuite et sans accident.",
  suite: "« L'ancien cœur, il n'est pas <em>qu'à elle</em> ! » Le marteau reste en l'air. Il tremble. Tenaille le repose, tout doucement. La recette suppose que chacune a le sien. Il a failli les éteindre toutes les deux."
};
