/* Leçon 21 — « Escarbille et Escarbille », épisode 21, le dernier : séparer, forger sur le tas, nullptr, virtual.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "Deux",
  decor: "forge-coeur",
  decorFin: "forge-soeurs",
  avant: "C'est le vingt et unième jour. Ce soir, la copie se rangera, et refondra le seul cœur des deux dragonnes.",
  debut: "Personne n'a dormi. Le feu est réglé au degré près : cinq cents. Les deux Escarbille sont assises sur l'enclume, dos à dos. « On ne peut pas suivre la recette, dit Tenaille. Elle commence par refondre l'ancien. Il faut faire l'<em>inverse</em> : d'abord séparer. » Maître Décalque tient la lampe.",
  but: "Donne à chacune son cœur, avant la fin du bloc.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Une seule des deux, n'importe laquelle. On forge un cœur neuf, avec la valeur de celui qu'elle partage. Et l'ancien, on n'y touche <em>pas</em> : il reste à l'autre.",
      demande: "Écris la méthode <code>separer</code> : elle forge pour <code>coeur_</code> un entier neuf, de la même valeur que l'ancien, sans refondre l'ancien.",
      montre: ["struct Dragonne {", "    int* coeur_;", "    @", "};"],
      reponses: [
        "void separer() { coeur_ = new int(*coeur_); }",
        "void separer() {\n    coeur_ = new int(*coeur_);\n}",
        "void separer() { coeur_ = new int{*coeur_}; }"
      ],
      faux: [
        { t: "void separer() { delete coeur_; coeur_ = new int(72); }", non: "<em>ARRÊTE !</em> L'ancien est aussi à sa sœur." },
        { t: "void separer() { coeur_ = new int(coeur_); }", non: "Il manque l'étoile : on recopie la valeur, pas l'adresse." },
        { t: "void separer() { *coeur_ = 72; }", non: "Tu règles leur cœur commun. Il est toujours commun." },
        { t: "void separer() const { coeur_ = new int(*coeur_); }", non: "Tu promets de ne rien changer, et tu lui changes le cœur." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "72 96", dans: ["@", "int main() {", "    Dragonne une{new int(72)};", "    Dragonne autre = une;", "    autre.separer();", "    *autre.coeur_ += 24;", "    std::cout << *une.coeur_ << \" \" << *autre.coeur_ << \"\\n\";", "    delete une.coeur_;", "    delete autre.coeur_;", "    return 0;", "}"] },
      indices: [
        "Elle ne rend rien, et change l'objet : pas de promesse.",
        "Une seule ligne : <code>coeur_</code> reçoit du métal neuf.",
        "Dans ce métal, la valeur qu'il y a au bout de l'ancienne flèche."
      ],
      reussite: "Un coup de marteau, un seul, pas trop fort. La flèche se détache, hésite, et se plante dans le cœur neuf. Poum. <em>Et</em> poum. Pas ensemble.",
      trouve: "<code>coeur_ = new int(*coeur_)</code> : du métal neuf, l'ancien intact."
    },
    {
      type: "toucher", code: true,
      recit: "« Le bloc ! » crie Tison. L'une des deux est née à la boutique, entre deux accolades. À la dernière, elle se rangera quand même. Ce qui naît dans un bloc y reste. Ce qui se <em>forge</em> vit aussi longtemps qu'on veut.",
      demande: "Comment la faire sortir du bloc, bien vivante ?",
      montre: ["Escarbille* elle = nullptr;", "{", "    Escarbille copie(96);", "    elle = @;", "}", "std::cout << elle->pouls() << \"\\n\";", "delete elle;"],
      choix: [
        { t: "&copie", non: "Son adresse dans le bloc. Le bloc se ferme, et il n'y a plus personne à l'adresse." },
        { t: "copie", non: "Une dragonne n'est pas un endroit. Il faut la forger quelque part." },
        { t: "nullptr", non: "Non. Surtout pas." },
        { t: "new Escarbille(copie)", oui: true }
      ],
      preuve: { lang: "cpp", sortie: "96", dans: ["class Escarbille {", "    int* coeur_;", "public:", "    Escarbille(int p) : coeur_(new int(p)) {}", "    Escarbille(const Escarbille& o) : coeur_(new int(*o.coeur_)) {}", "    Escarbille& operator=(const Escarbille&) = delete;", "    ~Escarbille() { delete coeur_; }", "    int pouls() const { return *coeur_; }", "};", "int main() {", "    @", "    return 0;", "}"] },
      indices: [
        "Il faut qu'elle vive en dehors du bloc : sur le tas.",
        "Le mot qui forge, puis le nom de sa classe.",
        "Et entre parenthèses, celle dont elle naît, par une vraie copie."
      ],
      reussite: "L'accolade se ferme. À la boutique, une étiquette tombe toute seule d'un cou où il n'y a plus de cou. Et sur l'enclume, elles sont deux. Elles se touchent le bout du nez.",
      trouve: "<code>new T(objet)</code> : une vraie copie, qui survit à son bloc."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste du métal, et quelqu'un près de la lampe, qui ne demande rien. Tenaille lui prend la main, et la pose sur sa poitrine de papier. Vide. « Assieds-toi », dit-il.",
      demande: "Si <code>coeur_</code> ne désigne rien, forge-lui un entier qui vaut 60.",
      montre: ["void reparer() {", "    @", "}"],
      reponses: [
        "if (coeur_ == nullptr) {\n    coeur_ = new int(60);\n}",
        "if (coeur_ == nullptr) coeur_ = new int(60);",
        "if (!coeur_) {\n    coeur_ = new int(60);\n}",
        "if (!coeur_) coeur_ = new int(60);"
      ],
      faux: [
        { t: "coeur_ = new int(60);", non: "Et s'il en avait déjà un ? L'ancien serait perdu dans la montagne." },
        { t: "if (coeur_ = nullptr) {\n    coeur_ = new int(60);\n}", non: "Un seul signe égal : tu lui <em>enlèves</em> tout, et tu t'en vas." },
        { t: "if (*coeur_ == 0) {\n    coeur_ = new int(60);\n}", non: "Tu appuies sur rien. Demande d'abord s'il y a un endroit." },
        { t: "if (coeur_ != nullptr) {\n    coeur_ = new int(60);\n}", non: "Tu ne soignes que ceux qui vont bien." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "60 72", dans: ["class Copiste {", "    int* coeur_;", "public:", "    Copiste(int* c) : coeur_(c) {}", "    Copiste(const Copiste&) = delete;", "    Copiste& operator=(const Copiste&) = delete;", "    ~Copiste() { delete coeur_; }", "    int pouls() const { return *coeur_; }", "    @", "};", "int main() {", "    Copiste a(nullptr), b(new int(72));", "    a.reparer();", "    b.reparer();", "    std::cout << a.pouls() << \" \" << b.pouls() << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "Une condition d'abord : la flèche ne mène-t-elle nulle part ?",
        "« Nulle part » s'écrit <code>nullptr</code>. Et l'on compare avec deux signes égal.",
        "Alors seulement, du métal neuf, avec la valeur entre parenthèses."
      ],
      reussite: "Soixante. Un peu lent, un peu ému. Maître Décalque regarde sa main : on ne voit plus au travers. « C'est lourd, dit-il. — Oui, dit Tenaille. On s'y fait. »",
      trouve: "<code>nullptr</code> d'abord, le marteau ensuite."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il reste une pomme sur l'enclume. Une seule. Deux mains se posent dessus, au même instant. Les deux Escarbille se regardent. Elles ouvrent la bouche ensemble. Tout le monde attend le même mot.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Escarbille {", "public:", "    virtual std::string dit() const = 0;", "    virtual ~Escarbille() = default;", "};", "class Une : public Escarbille {", "public:", "    std::string dit() const override { return \"C'est ma pomme !\"; }", "};", "class Autre : public Escarbille {", "public:", "    std::string dit() const override { return \"Non, la mienne !\"; }", "};", "", "int main() {", "    Escarbille* soeurs[2] = {new Une(), new Autre()};", "    for (int i = 0; i < 2; i++) std::cout << soeurs[i]->dit() << \"\\n\";", "    for (int i = 0; i < 2; i++) delete soeurs[i];", "    return 0;", "}"],
      reponses: ["C'est ma pomme !\nNon, la mienne !"],
      faux: [
        { t: "C'est ma pomme !\nC'est ma pomme !", non: "C'était vrai il y a vingt et un jours. Au bout de chaque doigt, quelqu'un d'<em>autre</em> répond." },
        { t: "Non, la mienne !\nC'est ma pomme !", non: "La boucle commence par la case 0." },
        { t: "C'est ma pomme !", non: "Elles parlent toutes les deux. Et comment !" }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Deux doigts du même type, sur deux objets différents.",
        "<code>dit</code> est virtuelle : chacune répond pour elle-même.",
        "Case 0, puis case 1."
      ],
      reussite: "Plus un bruit dans la Forge-Basse. Elles ont parlé en même temps. Et elles ont dit <em>exactement</em> le contraire l'une de l'autre."
    }
  ],
  fin: "« C'est leur première dispute », souffle Tison. Tenaille a retiré ses lunettes. « Écoutez, dit-il. Écoutez comme c'est <em>beau</em>. » Elles se disputent pendant une heure, de tout leur cœur. De leurs deux cœurs. Le Dragon poli coupe la pomme en deux. Elles veulent la même moitié.",
  acquis: "Tu as traversé tout le C++ bas niveau, à la main, et tu as tout rendu à la montagne.",
  suite: "« Mais alors, demande Tison, laquelle est l'<em>originale</em> ? » Elles s'arrêtent net. Chacune tend le doigt vers l'autre. « Elle ! » Puis elles se regardent. « Mais non, c'est <em>toi</em> ! » Et cela recommence. Au fourneau, un apprenti en tablier de cuir siffle, un peu faux."
};
