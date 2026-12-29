/* Leçon 11 — « Escarbille et Escarbille », épisode 11 : une classe qui possède sa mémoire, constructeur, destructeur, copie par défaut.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "La clause en petites lettres",
  decor: "forge-double",
  avant: "Le second cœur bat, tout seul, sur l'enclume. Et le contrat dit : « Copie garantie vingt et un jours. »",
  debut: "« Et après ? » demande Tison. Tenaille cherche la suite du bout du doigt. Dernière ligne. « <em>Au terme, la copie se range toute seule.</em> » Personne ne respire. Se ranger, à la Forge-Basse, cela a un sens précis : on refond ce qu'on avait forgé. Tout. Le cœur aussi. Le <em>seul</em>.",
  but: "Comprends ce qui arrivera dans dix jours.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une chose bien faite se forge en naissant, et se refond en finissant. On n'a rien à lui dire : l'accolade qui ferme suffit. D'habitude, c'est une bonne nouvelle.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Coeur {", "    int* cordes_;", "public:", "    Coeur(int n) : cordes_(new int[n]) { std::cout << \"forge\\n\"; }", "    ~Coeur() { delete[] cordes_; std::cout << \"refondu\\n\"; }", "};", "", "int main() {", "    {", "        Coeur c(21);", "        std::cout << \"il bat\\n\";", "    }", "    std::cout << \"silence\\n\";", "    return 0;", "}"],
      reponses: ["forge\nil bat\nrefondu\nsilence"],
      faux: [
        { t: "forge\nil bat\nsilence\nrefondu", non: "Il se refond à la fin de <em>son</em> bloc, avant la suite." },
        { t: "il bat\nsilence", non: "Naître et finir s'exécutent tout seuls, et ils le disent." },
        { t: "forge\nil bat\nsilence", non: "Personne n'appelle le destructeur. Il vient quand même." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Le constructeur parle quand <code>c</code> naît.",
        "Le destructeur parle à l'accolade qui ferme son bloc.",
        "La dernière ligne vient après."
      ],
      reussite: "Forgé, il bat, refondu, silence. Tison relit la liste. Il aimait bien les trois premiers mots.",
      trouve: "Le destructeur s'exécute tout seul, à la fin du bloc."
    },
    {
      type: "toucher", code: true,
      recit: "Le plan d'une dragonne finit par la même promesse : on rend ce qu'on a pris. Il faut bien que la montagne retrouve son métal, un jour lointain.",
      demande: "Que fait le destructeur, si le rang vient de <code>new int[n]</code> ?",
      montre: ["class Coeur {", "    int* cordes_;", "public:", "    Coeur(int n) : cordes_(new int[n]) { cordes_[0] = 72; }", "    int pouls() const { return cordes_[0]; }", "    ~Coeur() { @ }", "};"],
      choix: [
        { t: "delete cordes_;", non: "Un rang se refond en rang. Il manque les crochets." },
        { t: "cordes_ = nullptr;", non: "Il oublie, il ne rend rien. La montagne, elle, n'oublie pas." },
        { t: "delete[] cordes_;", oui: true },
        { t: "delete[] pouls();", non: "Le pouls est un nombre. C'est le rang qu'il faut rendre." }
      ],
      preuve: { lang: "cpp", sortie: "72", dans: ["@", "int main() {", "    Coeur c(21);", "    std::cout << c.pouls() << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "Regarde ce que fait le constructeur.",
        "Le destructeur fait exactement le contraire.",
        "Forgé avec des crochets, refondu avec des crochets."
      ],
      reussite: "Pris, rendu. C'est honnête. C'est même toute la fierté de Tenaille. Ce soir, il aimerait autant ne pas l'avoir inventé.",
      trouve: "Le constructeur acquiert, le destructeur rend."
    },
    {
      type: "toucher", code: true,
      recit: "« Montrez-moi, dit-il. Avec des dragonnes en papier. » Une originale. Une copie, faite à la façon de Maître Décalque. Un petit bloc, qui se ferme. Et ensuite, on regarde l'originale.",
      demande: "À quelle ligne le programme tombe-t-il ?",
      choix: [
        { t: "struct Dragonne { int* coeur; Dragonne(int p) : coeur(new int(p)) {} ~Dragonne() { delete coeur; } };", non: "Le plan : elle forge son cœur, et le rend à la fin." },
        { t: "Dragonne a(72);", non: "L'originale. Son cœur est tout neuf." },
        { t: "{ Dragonne b = a; }", non: "La copie recopie la <em>flèche</em>, puis se range à l'accolade. C'est ici que tout se joue, mais personne ne crie encore." },
        { t: "std::cout << *a.coeur << \"\\n\";", oui: true }
      ],
      preuve: { lang: "cpp", sortie: "", exception: "use-after-free" },
      indices: [
        "La copie a la même flèche que l'originale.",
        "Quand la copie se range, elle refond ce qu'il y a au bout.",
        "Qui s'en sert encore, juste après ?"
      ],
      reussite: "La dragonne en papier est toujours là, entière, bien dessinée. Au bout de sa flèche, il n'y a plus rien. Les deux Escarbille ont fermé les yeux.",
      trouve: "La copie par défaut recopie la flèche : deux objets, un seul cœur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Dix jours, dit Tenaille. On va reprendre le plan depuis la première ligne. » La première ligne, c'est la naissance : chacune doit forger un cœur, un vrai, rien qu'à elle.",
      demande: "Écris le constructeur de <code>Dragonne</code> : il reçoit un entier <code>pouls</code>, et forge pour <code>coeur_</code> un entier de cette valeur.",
      montre: ["class Dragonne {", "    int* coeur_;", "public:", "    @", "    ~Dragonne() { delete coeur_; }", "    int pouls() const { return *coeur_; }", "};"],
      reponses: [
        "Dragonne(int pouls) : coeur_(new int(pouls)) {}",
        "Dragonne(int pouls) : coeur_(new int{pouls}) {}",
        "Dragonne(int pouls) : coeur_{new int(pouls)} {}",
        "Dragonne(int pouls) {\n    coeur_ = new int(pouls);\n}",
        "Dragonne(int pouls) { coeur_ = new int(pouls); }"
      ],
      faux: [
        { t: "Dragonne(int pouls) : coeur_(&pouls) {}", non: "L'adresse du paramètre : il aura disparu avant même qu'elle ouvre les yeux." },
        { t: "Dragonne(int pouls) : coeur_(pouls) {}", non: "Un nombre n'est pas un endroit. Il faut forger." },
        { t: "Dragonne(int pouls) : coeur_(new int[pouls]) {}", non: "Tu as forgé soixante-douze cœurs vides, et le destructeur n'en rendra qu'un." },
        { t: "void Dragonne(int pouls) { coeur_ = new int(pouls); }", non: "Un constructeur n'annonce rien devant son nom." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "72 96", dans: ["@", "int main() {", "    Dragonne a(72), b(96);", "    std::cout << a.pouls() << \" \" << b.pouls() << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "Le nom de la classe, et un paramètre entier.",
        "Puis deux points, l'attribut, et entre parenthèses ce qu'on y met.",
        "On y met un entier tout juste forgé, avec sa valeur."
      ],
      reussite: "Soixante-douze. Quatre-vingt-seize. Deux nombres <em>différents</em>. Sur le papier, au moins, c'est possible."
    }
  ],
  fin: "« Donc, dit Escarbille, dans dix jours, l'une de nous se range. — Et l'autre s'éteint », dit Escarbille. Elles l'ont dit chacune la moitié, sans se tromper de moitié. Tison a renversé un seau de charbon. C'est la seule chose qu'il ait trouvée à faire.",
  acquis: "Tu sais écrire une classe qui possède sa mémoire, et la rend.",
  suite: "« Maître Décalque a copié la flèche, dit Tenaille. Il fallait copier le <em>cœur</em>. » Il y a un geste pour cela, long, pénible, tout à la main. Pour l'essayer, il cherche quelque chose sans danger. Il choisit la pomme."
};
