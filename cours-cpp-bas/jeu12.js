/* Leçon 12 — « Escarbille et Escarbille », épisode 12 : copie superficielle, constructeur de copie, copie profonde.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "La deuxième pomme",
  decor: "forge-double",
  avant: "Dans neuf jours, la copie se rangera toute seule, et refondra le cœur des deux dragonnes.",
  debut: "Une pomme sur l'enclume. À côté, sa copie, faite à la façon de Maître Décalque : très ressemblante, avec dedans une petite flèche vers la première. Tison croque dans la copie. Il y a une trace de dents dans l'originale. « Voilà le problème, dit Tenaille. On va faire l'<em>autre</em> copie. La vraie. »",
  but: "Copie la pomme jusqu'au trognon.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "D'abord, la mauvaise copie, pour bien la regarder. Le C++ la fait tout seul, gratuitement, si on ne lui dit rien. Il recopie chaque champ. La flèche est un champ.",
      demande: "Qu'affiche ce programme ?",
      montre: ["struct Pomme { int* chair; };", "", "int main() {", "    Pomme a{new int(100)};", "    Pomme b = a;", "    *b.chair -= 30;", "    std::cout << *a.chair << \"\\n\";", "    delete a.chair;", "    return 0;", "}"],
      reponses: ["70"],
      faux: [
        { t: "100", non: "Les deux pommes ont la même flèche : croquer l'une, c'est croquer l'autre." },
        { t: "30", non: "On retire trente à cent." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Combien de <code>new</code> ? Combien de chairs ?",
        "<code>b = a</code> recopie l'adresse.",
        "Croquer <code>b</code>, c'est donc croquer <code>a</code>."
      ],
      reussite: "Soixante-dix. « Copie <em>superficielle</em> », dit Tenaille. Il prononce le mot comme on parle d'une maladie.",
      trouve: "Copie superficielle : la flèche est copiée, pas ce qu'elle montre."
    },
    {
      type: "toucher", code: true,
      recit: "La vraie copie commence pareil : elle reçoit l'originale, derrière une vitre, sans y toucher. Mais au lieu de recopier la flèche, elle va voir au bout, et elle <em>forge</em>.",
      demande: "Que mets-tu à la place du trou ?",
      montre: ["class Pomme {", "    int* chair_;", "public:", "    Pomme(int c) : chair_(new int(c)) {}", "    Pomme(const Pomme& o) : chair_(@) {}", "    ~Pomme() { delete chair_; }", "    void croquer() { *chair_ -= 30; }", "    int chair() const { return *chair_; }", "};"],
      choix: [
        { t: "o.chair_", non: "C'est la copie de Maître Décalque. À la fin, on refond deux fois la même chair." },
        { t: "new int(*o.chair_)", oui: true },
        { t: "*o.chair_", non: "C'est la valeur, pas un endroit. Il manque le marteau." },
        { t: "new int(o.chair_)", non: "Tu forges une adresse, au lieu de la chair. Il manque l'étoile." }
      ],
      preuve: { lang: "cpp", sortie: "100 70", dans: ["@", "int main() {", "    Pomme a(100);", "    Pomme b = a;", "    b.croquer();", "    std::cout << a.chair() << \" \" << b.chair() << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "Il faut un morceau de métal neuf : donc <code>new</code>.",
        "Avec dedans la même valeur que l'originale.",
        "Et pour lire cette valeur, une étoile devant la flèche de <code>o</code>."
      ],
      reussite: "Cent, et soixante-dix. Tison a croqué la copie, et l'originale est <em>intacte</em>. Il vérifie en croquant l'originale.",
      trouve: "Copie profonde : <code>new int(*o.chair_)</code>, un métal neuf, la même valeur."
    },
    {
      type: "toucher", code: true,
      recit: "« Ce geste a un nom : constructeur de copie. Et il ne sert qu'à un moment : à la <em>naissance</em>. » Le compilateur le reconnaît à sa première ligne, et pas à une autre.",
      demande: "Quelle première ligne est celle d'un constructeur de copie ?",
      montre: ["struct Pomme {", "    Pomme() {}", "    @ { std::cout << \"copie\\n\"; }", "};"],
      choix: [
        { t: "Pomme(Pomme o)", non: "Pour recevoir <code>o</code> par valeur, il faudrait déjà savoir copier une pomme. On n'en sort pas." },
        { t: "void Pomme(const Pomme& o)", non: "Un constructeur n'annonce rien devant son nom." },
        { t: "Pomme(const Pomme& o)", oui: true },
        { t: "Pomme(int o)", non: "Celui-là fait une pomme à partir d'un nombre, pas d'une pomme." }
      ],
      preuve: { lang: "cpp", sortie: "copie", dans: ["@", "int main() {", "    Pomme a;", "    Pomme b = a;", "    (void)b;", "    return 0;", "}"] },
      indices: [
        "Il porte le nom de la classe, sans rien devant.",
        "Il reçoit un objet de la même classe.",
        "Sans le copier, et sans y toucher : tu connais les deux signes."
      ],
      reussite: "« Copie. » Une seule première ligne, et le bon geste vient tout seul, à chaque naissance.",
      trouve: "<code>T(const T& o)</code> : appelé quand un objet naît d'un autre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La pomme, c'était pour s'exercer. Le vrai plan, maintenant, celui d'une dragonne. Les deux Escarbille tiennent la feuille, chacune par un coin, pour qu'elle ne tremble pas. Elle tremble.",
      demande: "Écris le constructeur de copie de <code>Dragonne</code> : il forge pour <code>coeur_</code> un entier neuf, de la même valeur que celui de <code>o</code>.",
      montre: ["class Dragonne {", "    int* coeur_;", "public:", "    Dragonne(int pouls) : coeur_(new int(pouls)) {}", "    ~Dragonne() { delete coeur_; }", "    @", "    void courir() { *coeur_ += 24; }", "    int pouls() const { return *coeur_; }", "};"],
      reponses: [
        "Dragonne(const Dragonne& o) : coeur_(new int(*o.coeur_)) {}",
        "Dragonne(const Dragonne& o) : coeur_(new int{*o.coeur_}) {}",
        "Dragonne(const Dragonne& o) { coeur_ = new int(*o.coeur_); }",
        "Dragonne(const Dragonne& o) {\n    coeur_ = new int(*o.coeur_);\n}",
        "Dragonne(const Dragonne& o) : coeur_(new int(o.pouls())) {}"
      ],
      faux: [
        { t: "Dragonne(const Dragonne& o) : coeur_(o.coeur_) {}", non: "La flèche, encore. C'est exactement ce que nous essayons de réparer." },
        { t: "Dragonne(const Dragonne& o) : coeur_(new int(o.coeur_)) {}", non: "Il manque l'étoile : on forge la valeur, pas l'adresse." },
        { t: "Dragonne(Dragonne o) : coeur_(new int(*o.coeur_)) {}", non: "Pour recevoir <code>o</code>, il faudrait déjà savoir la copier. Prête-la, derrière une vitre." },
        { t: "Dragonne(const Dragonne& o) : coeur_(*o.coeur_) {}", non: "Une valeur dans une flèche ? Il manque le marteau." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "72 96", dans: ["@", "int main() {", "    Dragonne a(72);", "    Dragonne b = a;", "    b.courir();", "    std::cout << a.pouls() << \" \" << b.pouls() << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "Le nom de la classe, et une <code>Dragonne</code> prêtée derrière une vitre.",
        "Deux points, puis <code>coeur_</code>, puis du métal neuf.",
        "Dans ce métal, la valeur qu'il y a au bout de la flèche de <code>o</code>."
      ],
      reussite: "L'une court, et l'autre garde son calme. Soixante-douze, quatre-vingt-seize. Sur le papier, c'est réussi. Tenaille ne sourit pas."
    }
  ],
  fin: "« Trop tard », dit-il. Il a posé le doigt sur la première ligne. « C'est un geste de <em>naissance</em>. Il faut le faire au moment où la copie arrive au monde. Vous êtes déjà nées, toutes les deux. » Les Escarbille hochent la tête. Elles l'avaient compris avant lui.",
  acquis: "Tu sais faire une copie profonde, quand un objet naît d'un autre.",
  suite: "« Et pour quelqu'un qui existe <em>déjà</em> ? » demande Tison. Le doigt de Tenaille s'arrête en l'air. Il y a un troisième geste. Il ne l'a fait qu'une fois, il y a longtemps. Cela commence par quelque chose qu'il n'aime pas dire."
};
