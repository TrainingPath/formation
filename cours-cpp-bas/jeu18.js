/* Leçon 18 — « Escarbille et Escarbille », épisode 18 : pointeur de fonction, foncteur, std::function.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "Deux réponses",
  decor: "forge-coeur",
  avant: "Remonter prendre l'air, ou descendre dormir ? Tison a posé la question aux deux Escarbille.",
  debut: "« On remonte », dit Escarbille. « On descend », dit Escarbille. Le marteau de Tenaille s'arrête en l'air. Même la montagne se tait. Elles se regardent, stupéfaites. Elles ont parlé en même temps. Et elles n'ont pas dit <em>la même chose</em>. C'est la toute première fois.",
  but: "Découvre ce qui n'est plus pareil.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Même cœur, mais deux façons de l'écouter ? Une façon de faire, cela se confie, comme un outil. On donne une fonction à une fonction, par son nom, sans l'appeler.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int courir(int p) { return p + 24; }", "int rever(int p) { return p / 2; }", "int vivre(int pouls, int (*facon)(int)) { return facon(pouls); }", "", "int main() {", "    std::cout << vivre(72, courir) << \"\\n\";", "    std::cout << vivre(72, rever) << \"\\n\";", "    return 0;", "}"],
      reponses: ["96\n36"],
      faux: [
        { t: "36\n96", non: "L'ordre est celui des appels, dans <code>main</code>." },
        { t: "72\n72", non: "<code>vivre</code> appelle bien la fonction qu'on lui a confiée." },
        { t: "courir\nrever", non: "On affiche ce que la fonction rend, pas son nom." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "<code>facon</code> est un doigt posé sur une fonction.",
        "Au premier appel, c'est <code>courir</code>.",
        "Au second, <code>rever</code> : la moitié."
      ],
      reussite: "Le même soixante-douze, et deux vies. « Moi, j'aime courir, dit l'une. — Moi, dit l'autre, j'aime quand c'est calme. » Elles découvrent la phrase en la disant.",
      trouve: "<code>int (*f)(int)</code> : un pointeur vers une fonction."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Une fonction ne se souvient de rien. Un objet, si. Et en C++, un objet peut s'<em>appeler</em>, comme une fonction, avec de vraies parenthèses. Chacun garde ce qui le rend différent.",
      demande: "Qu'affiche ce programme ?",
      montre: ["struct Humeur {", "    int ecart;", "    int operator()(int pouls) const { return pouls + ecart; }", "};", "", "int main() {", "    Humeur vive{24}, calme{-12};", "    std::cout << vive(72) << \" \" << calme(72) << \"\\n\";", "    return 0;", "}"],
      reponses: ["96 60"],
      faux: [
        { t: "24 -12", non: "L'écart est ajouté au pouls qu'on lui donne." },
        { t: "96 96", non: "Chaque objet garde son propre écart." },
        { t: "72 72", non: "<code>vive(72)</code> appelle <code>operator()</code> : il y a un calcul." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "<code>vive(72)</code> appelle la méthode aux parenthèses.",
        "Elle ajoute l'écart rangé dans l'objet.",
        "Soixante-douze plus vingt-quatre, puis moins douze."
      ],
      reussite: "Quatre-vingt-seize, soixante. Sur le papier. Dans leur poitrine, c'est toujours le même nombre, coincé au milieu. Elles ont mal au même endroit.",
      trouve: "Un foncteur : un objet avec <code>operator()</code>, qui garde son état."
    },
    {
      type: "toucher", code: true,
      recit: "Une fonction, un objet, une lambda : trois outils différents, et le même usage. Il existe une boîte où l'on peut ranger n'importe lequel, pourvu qu'on dise ce qui entre, et ce qui sort.",
      demande: "Que mets-tu entre les chevrons ?",
      montre: ["std::function<@> facon = [](int p) { return p + 24; };", "std::cout << facon(72) << \"\\n\";"],
      choix: [
        { t: "int, int", non: "Une liste de types ne dit pas ce qui entre et ce qui sort." },
        { t: "int(int)", oui: true },
        { t: "int", non: "Un entier ne s'appelle pas. Il manque les parenthèses." },
        { t: "void(int)", non: "Quelque chose entre, rien ne sort. Et l'on veut l'afficher." }
      ],
      preuve: { lang: "cpp", sortie: "96" },
      indices: [
        "D'abord ce qui sort, puis ce qui entre.",
        "Ce qui entre se met entre parenthèses.",
        "Un entier sort, un entier entre."
      ],
      reussite: "« On peut changer la façon, dit Tenaille, sans changer le cœur. Mais il en faut bien <em>deux</em>, si vous voulez vivre toutes les deux à votre façon. »",
      trouve: "<code>std::function&lt;int(int)&gt;</code> accueille tout ce qui s'appelle ainsi."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Escarbille prend le crayon. L'autre aussi, mais pour dessiner autre chose. « Je veux écrire mon humeur moi-même », dit la première. Il ne lui manque que la ligne qui la rend <em>appelable</em>.",
      demande: "Écris l'opérateur d'appel : il reçoit un entier <code>x</code>, rend <code>x</code> multiplié par <code>facteur</code>, et promet de ne rien changer.",
      montre: ["struct Humeur {", "    int facteur;", "    @", "};"],
      reponses: [
        "int operator()(int x) const { return x * facteur; }",
        "int operator()(int x) const { return facteur * x; }",
        "int operator()(int x) const {\n    return x * facteur;\n}"
      ],
      faux: [
        { t: "int operator(int x) const { return x * facteur; }", non: "Il manque les parenthèses qui font partie du nom : <code>operator()</code>, puis les paramètres." },
        { t: "int operator()(int x) { return x * facteur; }", non: "Et la promesse ? En lecture seule, on ne pourra pas l'appeler." },
        { t: "int Humeur(int x) const { return x * facteur; }", non: "Ce nom-là est réservé à la naissance. Il faut l'opérateur aux parenthèses." },
        { t: "operator()(int x) const { return x * facteur; }", non: "Et que rend-il ? Il manque le type, devant." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "144 216", dans: ["@", "int main() {", "    const Humeur double_{2}, triple{3};", "    std::cout << double_(72) << \" \" << triple(72) << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "Le type rendu, puis le mot <code>operator</code>.",
        "Le nom complet contient des parenthèses vides ; les paramètres viennent après.",
        "Puis la promesse, et le calcul entre accolades."
      ],
      reussite: "Cent quarante-quatre, deux cent seize. « Vous êtes <em>épuisantes</em> », dit Tison, enchanté. Il a maintenant deux personnes à qui raconter la même histoire."
    }
  ],
  fin: "« Je préfère les pommes vertes, essaie l'une. — Moi, les rouges ! » L'autre éclate de rire. Elles recommencent. Le feu : fort, doux. Les escaliers : quatre à quatre, un par un. Chaque différence les fait sauter de joie. Et chaque fois qu'elles sautent, leur cœur, le seul, s'emballe.",
  acquis: "Tu sais confier une façon de faire, et lui donner une mémoire.",
  suite: "« Il faut faire <em>vite</em>, dit Tenaille. Deux personnes, là-dedans, c'est une de trop. » Maître Décalque a sorti une vieille feuille de sa manche. « La formule de chauffe, dit-il. Celle que j'utilisais. Mes cœurs éclataient toujours. Je n'ai jamais su pourquoi. »"
};
