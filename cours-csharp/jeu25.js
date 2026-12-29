/* Leçon 25 — « La Fausse Note », épisode 25 : déclarer un record, l'égalité, un motif de propriété, une copie avec with.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Juste un peu plus haut",
  decor: "coulisses",
  avant: "La glace vous a rendu, le temps d'une seconde, la note disparue : le do dièse. Plus aucun instrument ne sait la jouer. Il faut la refabriquer.",
  debut: "Une note, c'est très peu de chose : un nom, une hauteur. Le Souffleur en pose une sur la table, comme une perle : un do. Elle brille un peu. Tison veut la goûter. « On va en faire une autre, dit Soupir. Presque pareille. C'est dans le presque que tout se joue. »",
  but: "Fabrique le do dièse, à partir d'un do ordinaire.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "D'abord, il faut dire ce qu'est une note. Deux renseignements, pas un de plus, et qu'on ne rature jamais. Le Souffleur aime que ça tienne sur une seule ligne.",
      demande: "Déclare le record <code>Note</code>, avec deux propriétés : <code>Nom</code>, un texte, puis <code>Hauteur</code>, un entier.",
      montre: ["// servira pour new Note(\"do\", 60)", "@"],
      reponses: ["record Note(string Nom, int Hauteur);", "public record Note(string Nom, int Hauteur);", "record Note(string Nom, int Hauteur) { }"],
      faux: [
        { t: "class Note(string Nom, int Hauteur);", non: "Une classe se fabrique ainsi, mais elle ne sait pas se présenter, ni se comparer toute seule. Il y a un mot pour ça." },
        { t: "record Note { string Nom; int Hauteur; }", non: "Les propriétés d'un record vont entre parenthèses, juste après son nom." },
        { t: "record Note(Nom, Hauteur);", non: "Un texte ? Un entier ? Chacun annonce son type." },
        { t: "record Note(string Nom, int Hauteur)", non: "Il manque la fin de l'instruction." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "Note { Nom = do, Hauteur = 60 }", dans: ["Console.WriteLine(new Note(\"do\", 60));", "@"] },
      indices: [
        "Un mot, un nom, des parenthèses, un point-virgule.",
        "Entre les parenthèses, comme les paramètres d'une méthode : un type, un nom, une virgule…",
        "<code>record Note(</code>, les deux propriétés, <code>);</code>"
      ],
      reussite: "Une seule ligne, et la note sait déjà dire qui elle est. « Do, soixante », récite-t-elle. Tison la remercie. Il est poli avec tout ce qui pourrait être mangé.",
      trouve: "Un <code>record</code> : une donnée figée, en une seule ligne."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Soupir en a fait une deuxième, identique, pour comparer. Il les pose côte à côte, ferme un œil, puis l'autre. Est-ce la même note, ou une autre toute pareille ?",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["Note a = new Note(\"do\", 60);", "Note b = new Note(\"do\", 60);", "Console.WriteLine(a == b);", "Console.WriteLine(b.Hauteur + 1);", "Console.WriteLine(b.Hauteur);", "", "record Note(string Nom, int Hauteur);"],
      reponses: ["True\n61\n60"],
      faux: [
        { t: "False\n61\n60", non: "Deux records se comparent par ce qu'ils contiennent. Mêmes valeurs, donc égaux." },
        { t: "True\n61\n61", non: "On a affiché un calcul, sans rien ranger. La note n'a pas changé." },
        { t: "True\n601\n60", non: "<code>Hauteur</code> est un entier : <code>+ 1</code> additionne." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Pour un record, <code>==</code> regarde les valeurs.",
        "Lire une propriété et ajouter un, ça ne modifie rien.",
        "Égales. Soixante et un. Et la note, toujours à soixante."
      ],
      reussite: "Pour un record, mêmes valeurs, même note. « C'est reposant », dit Soupir. Puis il regarde le soixante et un, qui n'a existé que le temps d'une ligne. « C'était elle. Là. »",
      trouve: "Deux records de mêmes valeurs sont égaux."
    },
    {
      type: "toucher", code: true,
      recit: "Comment la reconnaître, quand elle sera là ? Le Souffleur prépare un petit trieur. Il ne regarde pas le nom, il regarde la hauteur. Il manque une ligne.",
      demande: "Quel motif reconnaît une note de hauteur 61 ?",
      montre: ["string Decrire(Note n) => n switch", "{", "    { Hauteur: 60 } => \"un do\",", "    @ => \"juste à côté\",", "    _ => \"autre chose\"", "};"],
      choix: [
        { t: "Hauteur == 61", non: "Dans ce <code>switch</code>, on ne pose pas une question. On dessine la forme attendue, entre accolades." },
        { t: "{ Hauteur = 61 }", non: "Avec <code>=</code>, on range. Pour décrire une forme, c'est deux-points." },
        { t: "{ Hauteur: 61 }", oui: true },
        { t: "case 61", non: "C'est l'ancien <code>switch</code>. Et 61 tout seul, c'est un nombre, pas une note." }
      ],
      preuve: { lang: "csharp", sortie: "un do, juste à côté, autre chose", dans: ["Console.WriteLine(Decrire(new Note(\"do\", 60)) + \", \" + Decrire(new Note(\"?\", 61)) + \", \" + Decrire(new Note(\"ré\", 62)));", "@", "record Note(string Nom, int Hauteur);"] },
      indices: [
        "Regarde la ligne du dessus, et fais pareil.",
        "Des accolades, le nom de la propriété, deux-points, une valeur.",
        "Soixante et un, à la place de soixante."
      ],
      reussite: "« Un do. Juste à côté. Autre chose. » Le trieur marche. « Juste à côté, répète Soupir. C'est exactement ça. Pas fausse : juste, à côté. »",
      trouve: "<code>{ Hauteur: 61 }</code> reconnaît un objet à sa forme."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On ne change pas un record : on en tire une copie, en modifiant ce qu'on veut. Tout le monde s'est penché sur la table. Même la trappe s'est ouverte un peu plus.",
      demande: "Avec <code>with</code>, crée <code>diese</code>, une copie de <code>unDo</code> où <code>Nom</code> vaut \"do dièse\" et <code>Hauteur</code> vaut 61.",
      montre: ["Note unDo = new Note(\"do\", 60);", "@", "Console.WriteLine(diese);", "Console.WriteLine(unDo);"],
      reponses: ["Note diese = unDo with { Nom = \"do dièse\", Hauteur = 61 };", "var diese = unDo with { Nom = \"do dièse\", Hauteur = 61 };", "Note diese = unDo with { Hauteur = 61, Nom = \"do dièse\" };"],
      faux: [
        { t: "unDo.Hauteur = 61;\nNote diese = unDo;", non: "Un record ne se rature pas, et tu perdrais le do. Fais une copie modifiée." },
        { t: "Note diese = unDo with (Nom = \"do dièse\", Hauteur = 61);", non: "Presque : ce qu'on change se met entre accolades." },
        { t: "Note diese = unDo with { Nom: \"do dièse\", Hauteur: 61 };", non: "Deux-points, c'est pour reconnaître une forme. Ici, on donne une valeur : <code>=</code>." },
        { t: "Note diese = new Note(\"do dièse\", 61);", marche: true, non: "C'est bien elle. Mais tu l'as faite de rien. Pars du do, et ne change que ce qui change." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "Note { Nom = do dièse, Hauteur = 61 }\nNote { Nom = do, Hauteur = 60 }", dans: ["@", "record Note(string Nom, int Hauteur);"] },
      indices: [
        "Le type, <code>diese</code>, <code>=</code>, la note de départ, puis le mot qui veut dire « avec ».",
        "Ensuite, des accolades, et seulement ce qui change.",
        "<code>unDo with { Nom = …, Hauteur = … };</code>"
      ],
      reussite: "Un do, juste un peu plus haut. Soupir pose l'archet. Cette fois, la corde ne se tait pas. Et trois étages au-dessus, dans une chambre fermée à clé, un couvercle de verre se fend."
    }
  ],
  fin: "Quelqu'un crie, là-haut. Pas de colère : de peur. Puis plus rien. Et puis un autre bruit, minuscule, du côté de la scène, là où une automate toute brillante s'exerce, seule, dans le noir. Soupir se fige, l'archet en l'air. « Vous avez entendu ? » dit-il. « Couic », dit Tison.",
  acquis: "Tu sais décrire une donnée en une ligne, la reconnaître à sa forme, et en tirer une copie changée.",
  suite: "La note casse les boîtes, et réveille Croche. Mais elle terrifie le Maestro. « Il croit qu'on se moquait de lui, dit Soupir. — Et si on vérifiait ? » souffle le noir. Il pousse vers vous un énorme livre, tout rongé par le gel. « Le livre d'or. Du premier soir. »"
};
