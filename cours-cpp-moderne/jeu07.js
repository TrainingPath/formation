/* Leçon 7 — « La Dragonne aux vingt et un fils », épisode 7 : std::vector, push_back, size, back, at, parcourir.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Le train du ciel",
  decor: "fils-15",
  avant: "« Elle est trop grande pour nous », a écrit le Coupe-fil. Il est temps d'aller voir Organdi de près.",
  debut: "Cela s'appelle un train : des cerfs-volants, l'un derrière l'autre, sur la même corde. Un seul soulève un chat. Quinze soulèvent un panier à linge, avec toi dedans, et Tison, qui a les yeux fermés depuis la cour. « On en ajoute au bout, tant que ça ne décolle pas », dit Dame Faufile.",
  but: "Monte jusqu'au ventre d'Organdi.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Le panier racle le sol. Il en faut un de plus. Un train, en C++, c'est un <code>std::vector</code> : il n'a pas de longueur fixe, il grandit quand on le lui demande.",
      demande: "Comment accrocher un cerf-volant de force 8 au bout du train ?",
      montre: ["std::vector<int> train = {3, 5, 4};", "@", "std::cout << train.size() << \"\\n\";"],
      choix: [
        { t: "train[3] = 8;", non: "Les places vont de 0 à 2. Tu accroches ton cerf-volant à du vide." },
        { t: "train.push_back(8);", oui: true },
        { t: "train.add(8);", non: "Ce mot-là n'existe pas ici. Il vient d'un autre village." },
        { t: "train.size(8);", non: "<code>size</code> mesure. Elle n'allonge rien." }
      ],
      preuve: { lang: "cpp", sortie: "4" },
      indices: [
        "Il faut une méthode qui pousse à la fin.",
        "En anglais : <em>push</em>, et <em>back</em>.",
        "On lui donne la force du cerf-volant entre parenthèses."
      ],
      reussite: "Le panier quitte le sol d'une main. Tison ouvre un œil. Il le referme.",
      trouve: "<code>push_back(x)</code> ajoute à la fin ; <code>size()</code> compte."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Trop d'un coup : le dernier cerf-volant tire de travers. On l'enlève. Qui est au bout, maintenant ?",
      demande: "Qu'affiche ce programme ?",
      montre: ["std::vector<int> train = {3, 5};", "train.push_back(4);", "train.push_back(8);", "train.pop_back();", "std::cout << train.size() << \" \" << train.back() << \"\\n\";"],
      reponses: ["3 4"],
      faux: [
        { t: "4 8", non: "<code>pop_back</code> a retiré le dernier." },
        { t: "3 8", non: "Le 8 vient justement d'être décroché." },
        { t: "3 3", non: "<code>back()</code>, c'est le dernier, pas le premier." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Suis la liste, ligne après ligne.",
        "Deux de plus, puis le dernier en moins.",
        "Trois éléments : quel est le dernier ?"
      ],
      reussite: "Le train se redresse. Les toits rapetissent. En bas, le maire vous suit des yeux, une main sur son chapeau, l'autre sur ses poches.",
      trouve: "<code>pop_back()</code> retire le dernier ; <code>back()</code> le montre."
    },
    {
      type: "toucher", code: true,
      recit: "À cette hauteur, on ne pose pas la patte sans regarder. Avec des crochets, personne ne vérifie rien. Avec <code>at</code>, si la place n'existe pas, tout s'arrête, et l'on sait pourquoi.",
      demande: "À quelle ligne le programme s'arrête-t-il ?",
      choix: [
        { t: "std::vector<int> train = {3, 5, 4};", non: "Trois cerfs-volants : les places 0, 1 et 2." },
        { t: "std::cout << train[0] << \"\\n\";", non: "La première place. Elle existe." },
        { t: "std::cout << train.at(2) << \"\\n\";", non: "La troisième place : c'est la dernière." },
        { t: "std::cout << train.at(3) << \"\\n\";", oui: true },
        { t: "std::cout << train.size() << \"\\n\";", non: "Trois. Demander la taille n'a jamais fait tomber personne." }
      ],
      preuve: { lang: "cpp", sortie: "3\n4", exception: "out_of_range" },
      indices: [
        "Trois éléments : quels sont leurs numéros ?",
        "Zéro, un, deux.",
        "Quelle ligne demande une place de plus ?"
      ],
      reussite: "« Hors des bornes ! » crie le train, et il se fige. Tison retire sa patte du vide. Il préfère quand on crie.",
      trouve: "<code>at(i)</code> vérifie la place, <code>[i]</code> ne vérifie rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Encore dix mètres. Le vent sera-t-il assez fort ? Il faut ajouter les forces, une à une, sans s'occuper des numéros.",
      demande: "Écris la boucle qui ajoute à <code>total</code> chaque élément de <code>train</code>. Appelle-le <code>f</code>.",
      montre: ["std::vector<int> train = {3, 5, 4, 8};", "int total = 0;", "@", "std::cout << \"force \" << total << \"\\n\";"],
      reponses: [
        "for (int f : train) {\n    total += f;\n}", "for (int f : train) total += f;",
        "for (auto f : train) {\n    total += f;\n}", "for (auto f : train) total += f;",
        "for (const auto& f : train) {\n    total += f;\n}", "for (const auto& f : train) total += f;",
        "for (const int& f : train) {\n    total += f;\n}", "for (int f : train) {\n    total = total + f;\n}"
      ],
      faux: [
        { t: "for (int f : train) {\n    total = f;\n}", non: "Tu remplaces le total à chaque tour. Il ne reste que la dernière force." },
        { t: "for (int f : train) {\n    f += total;\n}", non: "C'est à <code>total</code> de grandir, pas à la copie du cerf-volant." },
        { t: "for (int f : total) {\n    train += f;\n}", non: "On parcourt le train, et l'on remplit le total. Tu as échangé les deux." },
        { t: "total += train;", non: "On n'ajoute pas un train entier d'un coup. Wagon par wagon." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "force 20" },
      indices: [
        "Pour chaque <code>f</code>, deux points, le train.",
        "Dans le corps, une seule ligne.",
        "Le total gagne la valeur de <code>f</code>."
      ],
      reussite: "Vingt. Le panier s'arrache à l'air lourd, traverse un nuage, et ressort au soleil. Au-dessus de vous, il n'y a plus de ciel. Il y a Organdi."
    }
  ],
  fin: "Son ventre est tendu comme un plafond, rose, cousu à petits points. Tu lèves la main. La soie est <em>tiède</em>. Tison y colle son oreille, et fronce les sourcils. « Il y a du bruit, là-dedans, dit-il. Ça fait poum. Et puis ça refait poum. »",
  acquis: "Tu sais faire grandir une liste, la parcourir, et ne pas en sortir.",
  suite: "« C'est le <em>vent</em> ! » crie Dame Faufile d'en bas, beaucoup trop vite. La nuit vous rattrape là-haut. <em>Snip.</em> Quatorze. Juste au-dessus du panier, les fils se rejoignent dans un nœud rouge, gros comme un tonneau. Il se balance encore : quelqu'un vient d'y passer."
};
