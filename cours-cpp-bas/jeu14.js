/* Leçon 14 — « Escarbille et Escarbille », épisode 14 : virtual par pointeur, slicing, destructeur virtuel.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "Tison sans Tison",
  decor: "double-exact",
  avant: "La recette aurait éteint les deux dragonnes. Il reste sept jours, et Tenaille n'a plus de plan.",
  debut: "« Il faut parler à Maître Décalque », dit Tison. Il y va seul, très courageux, avec toi derrière. « Un dragon ! s'écrie le copiste. J'ai justement un <em>moule</em> à dragon. » Avant que tu aies pu dire non, il a posé Tison dedans, et tiré le levier.",
  but: "Récupère Tison en entier.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Voici comment on aurait dû faire : désigner Tison du doigt. Le doigt dit « un dragon ». Mais au bout, c'est Tison, et c'est lui qui répond.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Dragon {", "public:", "    virtual std::string dit() const { return \"Bonjour.\"; }", "    virtual ~Dragon() = default;", "};", "class Tison : public Dragon {", "public:", "    std::string dit() const override { return \"J'etais IMMENSE !\"; }", "};", "", "int main() {", "    Dragon* d = new Tison();", "    std::cout << d->dit() << \"\\n\";", "    delete d;", "    return 0;", "}"],
      reponses: ["J'etais IMMENSE !"],
      faux: [
        { t: "Bonjour.", non: "La méthode est <code>virtual</code> : c'est le vrai type, au bout du doigt, qui répond." },
        { t: "Bonjour.\nJ'etais IMMENSE !", non: "Un seul appel, une seule réponse." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Quel objet <code>new</code> a-t-il forgé ?",
        "Le doigt est du type <code>Dragon*</code>, mais ce n'est qu'un doigt.",
        "<code>virtual</code> laisse répondre l'objet lui-même."
      ],
      reussite: "Au bout du doigt, c'est bien lui. Le vrai. Il fait peur à un vase. Mais le levier est déjà tiré, et le moule s'ouvre.",
      trouve: "Par pointeur ou référence, <code>virtual</code> fait répondre le vrai type."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il en sort un dragon. Même taille, même couleur. Pas de couronne. « Le moule est un moule à <em>Dragon</em>, dit Maître Décalque. Ce qui dépasse, je le coupe. »",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Dragon {", "public:", "    virtual std::string dit() const { return \"Bonjour.\"; }", "    virtual ~Dragon() = default;", "};", "class Tison : public Dragon {", "public:", "    std::string dit() const override { return \"J'etais IMMENSE !\"; }", "};", "", "int main() {", "    Tison t;", "    Dragon copie = t;", "    std::cout << copie.dit() << \"\\n\";", "    return 0;", "}"],
      reponses: ["Bonjour."],
      faux: [
        { t: "J'etais IMMENSE !", non: "<code>copie</code> n'est pas un doigt : c'est un <code>Dragon</code>, tout neuf. La partie Tison est restée dans le moule." },
        { t: "Bonjour.\nJ'etais IMMENSE !", non: "On n'a parlé qu'à la copie." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "<code>Dragon copie</code> : pas d'étoile, pas de <code>&</code>. C'est un nouvel objet.",
        "Il n'a que la place d'un <code>Dragon</code>.",
        "Tout ce qui faisait Tison a été tranché."
      ],
      reussite: "« Bonjour », dit le dragon. Il salue, il s'efface pour laisser passer une cliente, il ramasse son gant. Tison le regarde, horrifié. « Il n'a <em>rien</em> de moi ! »",
      trouve: "Copier dans le type de base, par valeur, coupe tout ce qui dépasse."
    },
    {
      type: "toucher", code: true,
      recit: "Il y a un autre danger, quand on désigne quelqu'un par sa famille. Le jour où il se range, il faut qu'il se range <em>en entier</em>. Un seul mot, dans la classe de base, y veille.",
      demande: "Quel mot faut-il devant le destructeur ?",
      montre: ["class Dragon {", "public:", "    @ ~Dragon() { std::cout << \"le dragon se range\\n\"; }", "};", "class Tison : public Dragon {", "    int* couronne_ = new int(1);", "public:", "    ~Tison() { delete couronne_; std::cout << \"la couronne aussi\\n\"; }", "};"],
      choix: [
        { t: "inline", non: "Rien ne change : on ne range que la partie <code>Dragon</code>. La couronne traîne." },
        { t: "virtual", oui: true },
        { t: "static", non: "Un destructeur appartient à un objet. Il ne peut pas être à tout le monde." },
        { t: "override", non: "Celui-là se met chez l'enfant, et derrière. Ici, c'est la base." }
      ],
      preuve: { lang: "cpp", sortie: "la couronne aussi\nle dragon se range", dans: ["@", "int main() {", "    Dragon* d = new Tison();", "    delete d;", "    return 0;", "}"] },
      indices: [
        "On détruit l'objet par un doigt du type de base.",
        "Il faut que ce soit le destructeur du vrai type qui réponde.",
        "C'est le même mot que pour les autres méthodes."
      ],
      reussite: "« La couronne <em>aussi</em> », répète Tison en la tenant à deux pattes. Il ne la lâchera plus de la journée.",
      trouve: "Une classe de base a un destructeur <code>virtual</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Plus jamais de moule. Quand on présente un dragon, on le <em>prête</em>, entier, derrière une vitre. On n'en fait pas une copie à la taille de la boîte.",
      demande: "Écris la fonction <code>presenter</code> : elle reçoit un <code>Dragon</code> nommé <code>d</code>, ni coupé ni changé, affiche <code>dit()</code>, et passe à la ligne.",
      reponses: [
        "void presenter(const Dragon& d) {\n    std::cout << d.dit() << \"\\n\";\n}",
        "void presenter(Dragon const& d) {\n    std::cout << d.dit() << \"\\n\";\n}"
      ],
      faux: [
        { t: "void presenter(Dragon d) {\n    std::cout << d.dit() << \"\\n\";\n}", non: "Par valeur ! Tu viens de remettre Tison dans le moule. « Bonjour. »" },
        { t: "void presenter(Dragon& d) {\n    std::cout << d.dit() << \"\\n\";\n}", non: "Entier, oui. Mais rien ne promet de ne pas le changer." },
        { t: "void presenter(const Dragon& d) {\n    std::cout << d->dit() << \"\\n\";\n}", non: "La flèche, c'est pour un doigt. Avec un surnom, un simple point." },
        { t: "void presenter(const Dragon& d) {\n    d.dit();\n}", non: "Il a parlé, et tu n'as rien affiché. Il est vexé." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "Bonjour.\nJ'etais IMMENSE !", dans: ["class Dragon {", "public:", "    virtual std::string dit() const { return \"Bonjour.\"; }", "    virtual ~Dragon() = default;", "};", "class Tison : public Dragon {", "public:", "    std::string dit() const override { return \"J'etais IMMENSE !\"; }", "};", "@", "int main() {", "    const Dragon poli;", "    const Tison t{};", "    presenter(poli);", "    presenter(t);", "    return 0;", "}"] },
      indices: [
        "Elle ne rend rien.",
        "Dans les parenthèses : la vitre, le type de base, le signe du surnom, le nom.",
        "Dans le corps, <code>d.dit()</code>, et un passage à la ligne."
      ],
      reussite: "« Bonjour. — J'ÉTAIS <em>IMMENSE</em> ! » Tout est rentré dans l'ordre. Sauf qu'ils sont deux, maintenant. Le Dragon poli demande s'il peut aider."
    }
  ],
  fin: "Toute la boutique adore le Dragon poli. « Il est charmant », disent les clientes. « Il est modeste. » Tison boude derrière un vase. Le Dragon poli lui apporte un biscuit. Il en a gardé la plus petite moitié pour lui. C'est insupportable.",
  acquis: "Tu sais laisser un objet entier, et le ranger en entier.",
  suite: "Maître Décalque, lui, ne rit plus. Il regarde le fond de son moule : la couronne, les fanfaronnades, tout ce qui a été coupé. « Je n'avais jamais regardé ce qu'il <em>restait</em> », dit-il. Et d'une voix toute mince : « Il y avait un livre. Tout en bas. »"
};
