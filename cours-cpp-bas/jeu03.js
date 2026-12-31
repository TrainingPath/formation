/* Leçon 3 — « Escarbille et Escarbille », épisode 3 : pointeurs bruts, *p, &x, nullptr.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "Le doigt de Tenaille",
  decor: "forge-double",
  avant: "Il n'y a pas une Escarbille, mais deux. Même poids, même voix, même pomme, au même instant.",
  debut: "« Bonjour, dit Escarbille. — Bonjour », dit Escarbille. Elles se cachent derrière toi, du même côté, ce qui ne marche pas. « Ne lui dites rien ! » Tenaille n'y voit presque rien, c'est vrai. Mais il <em>désigne</em> très bien. Et quand il pose le doigt quelque part, il sent ce qu'il y a dessous.",
  but: "Suis le doigt de Tenaille.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Il pose l'index sur un poignet. Il ne dit pas « le pouls ». Il dit « là ». Une étoile devant le doigt, et l'on sent ce qu'il y a <em>là</em>. On peut même le changer.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int pouls = 72;", "int* doigt = &pouls;", "*doigt = 96;", "std::cout << pouls << \"\\n\";"],
      reponses: ["96"],
      faux: [
        { t: "72", non: "<code>*doigt = 96</code> écrit à l'endroit désigné. À cet endroit, il y a <code>pouls</code>." },
        { t: "&pouls", non: "On affiche la variable, pas son adresse." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "<code>doigt</code> contient l'adresse de <code>pouls</code>.",
        "L'étoile va jusqu'à cette adresse.",
        "Écrire là, c'est changer <code>pouls</code>."
      ],
      reussite: "Quatre-vingt-seize : elle a couru sur place. Tenaille tend l'autre main, vers l'autre poignet. Celle-là n'a pas bougé. Quatre-vingt-seize.",
      trouve: "<code>*p</code> : ce qu'il y a à l'endroit désigné par <code>p</code>."
    },
    {
      type: "toucher", code: true,
      recit: "« Montrez-moi le vôtre », dit-il à Tison. Il faut placer son doigt au bon endroit. Pas lui donner le <em>nombre</em> : lui donner la <em>place</em>.",
      demande: "Que mets-tu à la place du trou ?",
      montre: ["int pouls = 140;", "int* doigt = @;", "std::cout << *doigt << \"\\n\";"],
      choix: [
        { t: "pouls", non: "Cent quarante n'est pas un endroit. Le compilateur refuse de te suivre." },
        { t: "*pouls", non: "L'étoile suit une adresse. <code>pouls</code> est un nombre." },
        { t: "&pouls", oui: true },
        { t: "nullptr", non: "Un doigt qui ne montre rien. Et à la ligne suivante, on appuie." }
      ],
      preuve: { lang: "cpp", sortie: "140" },
      indices: [
        "On veut l'adresse de la variable.",
        "Il existe un signe pour la demander.",
        "Il se colle devant le nom."
      ],
      reussite: "Cent quarante. « Vous avez peur, dit Tenaille. — Pas du tout », dit Tison. Cent cinquante.",
      trouve: "<code>&x</code> : l'endroit où se trouve <code>x</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Quand il ne désigne rien, il replie le doigt : <code>nullptr</code>. C'est honnête. Le danger, c'est d'<em>appuyer</em> quand même.",
      demande: "À quelle ligne le programme tombe-t-il ?",
      choix: [
        { t: "int pouls = 72;", non: "Un pouls tranquille." },
        { t: "int* doigt = &pouls;", non: "Le doigt se pose au bon endroit." },
        { t: "std::cout << *doigt << \"\\n\";", non: "Il appuie, et il sent soixante-douze." },
        { t: "doigt = nullptr;", non: "Il replie le doigt. Ce n'est pas dangereux." },
        { t: "std::cout << *doigt << \" ?\\n\";", oui: true }
      ],
      preuve: { lang: "cpp", sortie: "72", exception: "null pointer" },
      indices: [
        "Un doigt replié ne fait de mal à personne.",
        "Le danger vient de l'étoile.",
        "Cherche la première étoile après <code>nullptr</code>."
      ],
      reussite: "« On n'appuie pas sur rien, dit Tenaille. J'ai connu un collègue. On cherche encore le bout de son doigt. » Tison cache ses pattes.",
      trouve: "<code>nullptr</code> : ne désigne rien. Et l'on ne met pas d'étoile devant."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Donc, avant d'appuyer, on vérifie. Toujours. Même quand on est sûr. « Surtout quand on est sûr », dit Tenaille.",
      demande: "Si <code>doigt</code> désigne quelque chose, affiche la valeur désignée, puis passe à la ligne. Sinon, rien.",
      montre: ["void toucher(int* doigt) {", "    @", "}"],
      reponses: [
        "if (doigt != nullptr) {\n    std::cout << *doigt << \"\\n\";\n}",
        "if (doigt != nullptr) std::cout << *doigt << \"\\n\";",
        "if (doigt) {\n    std::cout << *doigt << \"\\n\";\n}",
        "if (doigt) std::cout << *doigt << \"\\n\";"
      ],
      faux: [
        { t: "std::cout << *doigt << \"\\n\";", non: "Et s'il est replié ?" },
        { t: "if (*doigt != nullptr) {\n    std::cout << *doigt << \"\\n\";\n}", non: "Tu appuies pour savoir si tu peux appuyer. Compare le doigt, pas ce qu'il touche." },
        { t: "if (doigt == nullptr) {\n    std::cout << *doigt << \"\\n\";\n}", non: "Tu appuies seulement quand il n'y a rien. Tenaille est très inquiet." },
        { t: "if (doigt != nullptr) {\n    std::cout << doigt << \"\\n\";\n}", non: "Sans l'étoile, tu affiches un endroit. On veut ce qu'il y a dessous." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "72\nfini", dans: ["@", "int main() {", "    int pouls = 72;", "    toucher(&pouls);", "    toucher(nullptr);", "    std::cout << \"fini\\n\";", "    return 0;", "}"] },
      indices: [
        "Une condition : le doigt est-il différent de « rien » ?",
        "« Rien » s'écrit <code>nullptr</code>.",
        "Dedans, une étoile devant le doigt, et un passage à la ligne."
      ],
      reussite: "Il touche, il sent, il s'arrête. Deux poignets, un seul nombre. Il ne dit rien. Il refait la mesure trois fois."
    }
  ],
  fin: "« Depuis une semaine, dit-il enfin, j'ai deux apprenties qui n'ont qu'un seul pas. Vous me prenez pour une <em>taupe</em> ? » Un silence gêné. Il en est une. « Pardon », disent les deux Escarbille. Un seul « pardon », en fait, mais avec deux bouches.",
  acquis: "Tu sais désigner un endroit, y lire, y écrire, et ne pas appuyer sur rien.",
  suite: "« Alors, demande Tenaille, êtes-vous une dragonne qui a deux <em>noms</em> ? Ou deux dragonnes qui n'en ont qu'un ? » Elles se regardent, la tête penchée du même côté. Elles ne s'étaient jamais posé la question."
};
