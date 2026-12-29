/* Leçon 8 — « Escarbille et Escarbille », épisode 8 : struct et class, méthodes, private, la flèche.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "Le plan d'une dragonne",
  decor: "forge-coeur",
  avant: "Maître Décalque a tout avoué, sans le savoir : une dragonne, une copie, et un seul cœur pour les deux.",
  debut: "Sur le plan, Tenaille suit les lignes du bout du doigt. Le nom, les écailles, les étincelles : tout est là, dessiné deux fois. Et au milieu de la poitrine, une flèche. « Le cœur n'est pas <em>dedans</em>, dit-il. Il est ailleurs. Chacune en a l'adresse. La même. »",
  but: "Lis le plan d'une dragonne, jusqu'au cœur.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une fiche regroupe ce qui va ensemble. Et en C++, elle sait aussi <em>faire</em> des choses : une fonction, rangée dedans, qui travaille sur ses propres données.",
      demande: "Qu'affiche ce programme ?",
      montre: ["struct Dragonne {", "    std::string nom;", "    int braises;", "    void eternuer() { braises -= 3; }", "    bool allumee() const { return braises > 0; }", "};", "", "int main() {", "    Dragonne d{\"Escarbille\", 5};", "    d.eternuer();", "    std::cout << d.braises << \" \" << (d.allumee() ? \"allumee\" : \"eteinte\") << \"\\n\";", "    return 0;", "}"],
      reponses: ["2 allumee"],
      faux: [
        { t: "5 allumee", non: "Elle vient d'éternuer : trois braises de moins." },
        { t: "2 eteinte", non: "Il en reste deux : c'est plus que zéro." },
        { t: "Escarbille 2", non: "On affiche ses braises, puis son état." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Les accolades remplissent les champs dans l'ordre.",
        "<code>eternuer</code> change le champ <code>braises</code> de cette dragonne.",
        "Ensuite, la question : est-ce plus que zéro ?"
      ],
      reussite: "« Atchoum », font-elles. Deux nuages d'étincelles. Tison éternue aussi, pour ne pas être en reste. Un seul nuage, de fumée.",
      trouve: "Une <code>struct</code> du C++ a des champs, et des méthodes."
    },
    {
      type: "toucher", code: true,
      recit: "« Ne touchez pas au cœur avec vos doigts », gronde Tenaille. Avec <code>class</code>, tout est privé tant qu'on n'a pas dit le contraire. Tison a compris de travers, et il tend la patte.",
      demande: "Quelle ligne le compilateur refuse-t-il ?",
      choix: [
        { t: "struct Seau { int eau = 4; };", non: "Une <code>struct</code> : tout est public, sauf avis contraire." },
        { t: "class Coeur { int pouls_ = 72; public: int pouls() const { return pouls_; } };", non: "Une <code>class</code> : tout est privé jusqu'à <code>public</code>." },
        { t: "Seau s; Coeur c;", non: "Un seau, un cœur. Rien d'interdit." },
        { t: "s.eau = 0;", non: "Le seau est public. On peut le vider." },
        { t: "c.pouls_ = 0;", oui: true }
      ],
      preuve: { lang: "cpp", refuse: true },
      indices: [
        "L'un des deux types cache ses champs par défaut.",
        "Le petit trait au bout du nom prévient.",
        "On a le droit de <em>demander</em> le pouls, pas de le régler."
      ],
      reussite: "« <em>Private</em> », dit le compilateur. Tout le monde respire, surtout elles deux. On peut écouter. On ne tourne pas les boutons.",
      trouve: "<code>struct</code> : public par défaut. <code>class</code> : privé par défaut."
    },
    {
      type: "toucher", code: true,
      recit: "Tenaille n'a pas la dragonne sous la main. Il a son <em>doigt</em> dessus. Pour lire un champ au bout d'un doigt, le point ne suffit plus.",
      demande: "Comment lire le nom, au bout du doigt ?",
      montre: ["Dragonne d{\"Escarbille\", 5};", "Dragonne* p = &d;", "std::cout << @ << \"\\n\";"],
      choix: [
        { t: "p.nom", non: "Le point, c'est quand on tient la fiche. Ici, on n'a qu'un doigt posé dessus." },
        { t: "*p.nom", non: "Le point passe avant l'étoile. Il faudrait des parenthèses, ou mieux." },
        { t: "p->nom", oui: true },
        { t: "p::nom", non: "Les quatre points servent aux familles, comme <code>std::</code>." }
      ],
      preuve: { lang: "cpp", sortie: "Escarbille", dans: ["struct Dragonne { std::string nom; int braises; };", "int main() {", "    @", "    return 0;", "}"] },
      indices: [
        "Il faut suivre l'adresse, puis prendre le champ.",
        "Un signe fait les deux d'un coup.",
        "C'est celui qui est dessiné sur le plan, à la place du cœur."
      ],
      reussite: "La même flèche que sur le plan. Deux dragonnes, deux flèches, et au bout, un seul cœur. Il bat, quelque part, entre les deux.",
      trouve: "<code>p-&gt;nom</code> : on suit le doigt, puis on lit le champ."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Il nous faut un second cœur, dit Tenaille. Pas une copie d'adresse. Un vrai. » Il commence par une question toute simple, à ajouter au plan : est-ce qu'il bat encore ?",
      demande: "Écris la méthode <code>bat</code> : elle rend vrai si <code>pouls_</code> est plus grand que 0, et promet de ne rien changer.",
      montre: ["class Coeur {", "    int pouls_;", "public:", "    Coeur(int pouls) : pouls_(pouls) {}", "    @", "};"],
      reponses: [
        "bool bat() const { return pouls_ > 0; }",
        "bool bat() const {\n    return pouls_ > 0;\n}",
        "bool bat() const { return 0 < pouls_; }"
      ],
      faux: [
        { t: "bool bat() { return pouls_ > 0; }", non: "Il manque la promesse, après les parenthèses. Et l'on ne la laissera pas approcher." },
        { t: "int bat() const { return pouls_; }", marche: true, non: "Cela passe, parce que zéro veut dire non. Mais on ne demande pas combien : on demande oui ou non." },
        { t: "bool bat() const { return pouls_ = 0; }", non: "Un seul signe égal : tu l'arrêtes ! La promesse t'en empêche, heureusement." },
        { t: "bool bat(int pouls_) const { return pouls_ > 0; }", non: "Elle est déjà dedans : elle n'a pas besoin qu'on lui donne son propre pouls." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "il bat\nil ne bat pas", dans: ["@", "void ecouter(const Coeur& c) { std::cout << (c.bat() ? \"il bat\" : \"il ne bat pas\") << \"\\n\"; }", "int main() {", "    ecouter(Coeur(72));", "    ecouter(Coeur(0));", "    return 0;", "}"] },
      indices: [
        "Oui ou non : c'est un <code>bool</code>.",
        "Le nom, des parenthèses vides, la promesse.",
        "Dans les accolades, on rend le résultat d'une comparaison."
      ],
      reussite: "Il bat. Celui de l'autre, celui qu'il faut forger, n'existe encore que sur le papier."
    }
  ],
  fin: "Elles se sont assises dos à dos, pour ne pas voir le plan. « Si l'une s'endort, dit Escarbille… — … l'autre s'endort aussi, dit Escarbille. — Si l'une a peur… » Elles ne finissent pas. Tison s'assoit entre les deux, et ne dit rien du tout. C'est la première fois.",
  acquis: "Tu sais lire et écrire une classe, et suivre une flèche.",
  suite: "Tenaille retrousse ses manches. « On va en forger un second, dit-il. Mais attention : ici, le métal est <em>prêté</em>. La montagne compte. Tout ce qu'on forge, il faudra le refondre un jour. Jusqu'au dernier gramme. »"
};
