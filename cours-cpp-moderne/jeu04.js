/* Leçon 4 — « La Dragonne aux vingt et un fils », épisode 4 : std::cin, getline, ignore, vérifier la lecture.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Ce que le vent laisse passer",
  decor: "fils-18",
  avant: "Un fil de moins chaque nuit. Trois témoins ont vu le Coupe-fil, mais le vent mange les phrases.",
  debut: "Trois témoins, une table dehors, un carnet qui veut partir. « Parlez dans le tuyau », dit Dame Faufile. Au bout du tuyau, c'est toi qui écoutes. Tu notes ce qui arrive. Il n'arrive pas toujours ce qu'on a dit.",
  but: "Recueille les trois témoignages sans en perdre un mot.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "La boulangère a tout dit d'une traite. Mais <code>std::cin &gt;&gt;</code> écoute comme le vent : au premier blanc, il considère que c'est fini.",
      demande: "On tape : <code>Quelqu'un de très léger</code>. Qu'affiche ce programme ?",
      montre: ["std::string mot;", "std::cin >> mot;", "std::cout << mot << \" ?\\n\";"],
      reponses: ["Quelqu'un ?"],
      faux: [
        { t: "Quelqu'un de très léger ?", non: "Les flèches <code>&gt;&gt;</code> s'arrêtent à la première espace." },
        { t: "léger ?", non: "Il garde le premier mot, pas le dernier." },
        { t: "Q ?", non: "Un texte, ce n'est pas qu'une lettre. Il lit un mot entier." }
      ],
      preuve: { lang: "cpp", entree: "Quelqu'un de très léger" },
      indices: [
        "Que fait <code>&gt;&gt;</code> quand il rencontre une espace ?",
        "Il s'arrête.",
        "Il ne reste donc que le premier mot, puis le point d'interrogation."
      ],
      reussite: "« Quelqu'un ? » Cela n'avance pas beaucoup l'enquête. La boulangère est repartie, elle a du pain au four.",
      trouve: "<code>std::cin &gt;&gt;</code> lit un mot, et s'arrête au premier blanc."
    },
    {
      type: "toucher", code: true,
      recit: "Le facteur, maintenant. Il parle lentement, avec des blancs partout. Cette fois, on veut la phrase entière, jusqu'au bout de la ligne.",
      demande: "Que mets-tu à la place du trou ?",
      montre: ["std::string phrase;", "@", "std::cout << phrase << \"\\n\";"],
      choix: [
        { t: "std::cin >> phrase;", non: "« Il ». C'est tout ce que tu as noté. Le reste est au-dessus de la mer." },
        { t: "std::getline(phrase);", non: "Prendre une ligne, oui, mais où ? Il faut dire d'où elle vient." },
        { t: "std::getline(std::cin, phrase);", oui: true },
        { t: "std::cout >> phrase;", non: "Tu écoutes l'écran. L'écran parle, il n'écoute pas." }
      ],
      preuve: { lang: "cpp", entree: "Il marchait sur le fil.", sortie: "Il marchait sur le fil." },
      indices: [
        "Il existe une fonction dont le nom veut dire « prendre la ligne ».",
        "On lui donne deux choses : d'où elle vient, et où la ranger.",
        "Elle vient du clavier : <code>std::cin</code>."
      ],
      reussite: "« Il marchait sur le fil. » Tison écrit : <em>acrobate</em>. Puis il ajoute, plus petit : <em>ou araignée</em>.",
      trouve: "<code>std::getline(std::cin, s)</code> lit toute la ligne."
    },
    {
      type: "toucher", code: true,
      recit: "La capitaine du port, Dame Amarre. Elle donne l'heure, trois, puis claque la porte. Ce claquement est resté dans le tuyau. Et pour <code>getline</code>, c'est déjà une ligne : une ligne vide.",
      demande: "Quelle ligne jette ce qui traîne dans le tuyau ?",
      montre: ["int heure;", "std::string phrase;", "std::cin >> heure;", "@", "std::getline(std::cin, phrase);", "std::cout << heure << \" h : \" << phrase << \"\\n\";"],
      choix: [
        { t: "std::cin >> phrase;", non: "Tu attrapes le premier mot, puis la suite l'écrase : la phrase est décapitée." },
        { t: "std::cin.ignore();", oui: true },
        { t: "std::cout << \"\\n\";", non: "Tu vas à la ligne à l'<em>écran</em>. Le tuyau, lui, est toujours bouché." },
        { t: "phrase.clear();", non: "La phrase était déjà vide. C'est le tuyau qu'il faut vider." }
      ],
      preuve: { lang: "cpp", entree: "3\nIl ne tombait pas.", sortie: "3 h : Il ne tombait pas." },
      indices: [
        "Après un nombre, le retour à la ligne reste dans le tuyau.",
        "Il faut l'ignorer.",
        "C'est une méthode de <code>std::cin</code>, avec un point."
      ],
      reussite: "« Trois heures. Il ne tombait pas. » Dame Amarre a dit cela d'une voix bizarre. Puis elle a resserré le nœud de son chapeau.",
      trouve: "Après un <code>&gt;&gt;</code>, un <code>std::cin.ignore();</code> avant <code>getline</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier témoin : une mouette. On lui demande combien ils étaient. Elle répond, mais pas forcément un nombre. Il faut savoir si l'on a compris.",
      demande: "Lis un entier dans <code>n</code>. Si la lecture échoue, affiche <code>Rien compris</code> et passe à la ligne.",
      montre: ["int n = 0;", "@", "std::cout << \"n vaut \" << n << \"\\n\";"],
      reponses: [
        "if (!(std::cin >> n)) {\n    std::cout << \"Rien compris\\n\";\n}",
        "if (!(std::cin >> n)) std::cout << \"Rien compris\\n\";",
        "std::cin >> n;\nif (!std::cin) {\n    std::cout << \"Rien compris\\n\";\n}",
        "std::cin >> n;\nif (!std::cin) std::cout << \"Rien compris\\n\";"
      ],
      faux: [
        { t: "if (std::cin >> n) {\n    std::cout << \"Rien compris\\n\";\n}", non: "À l'envers : la lecture vaut vrai quand elle a <em>réussi</em>." },
        { t: "if (!std::cin >> n) {\n    std::cout << \"Rien compris\\n\";\n}", non: "Il manque des parenthèses : on lit d'abord, on dit « non » ensuite." },
        { t: "std::cin >> n;\nif (n == 0) {\n    std::cout << \"Rien compris\\n\";\n}", marche: true, non: "Et si la mouette répond vraiment zéro ? Demande au tuyau, pas au nombre." },
        { t: "std::cin >> n;", non: "S'il n'a rien compris, personne ne le saura." }
      ],
      preuve: { lang: "cpp", affiche: true, entree: "1 kriii", sortie: "n vaut 1\nRien compris\nn vaut 0", dans: ["for (int tour = 0; tour < 2; ++tour) {", "@", "}"] },
      indices: [
        "Une lecture se teste comme un vrai ou faux.",
        "Mets la lecture entière entre parenthèses, dans un <code>if</code>.",
        "Devant ces parenthèses, le signe « non »."
      ],
      reussite: "« Un », puis « Kriii ». Un seul homme, donc, et une mouette contrariée."
    }
  ],
  fin: "Un seul. Très léger. Il marchait, il ne tombait pas. Dame Amarre vérifie le nœud de son chapeau, puis celui de son chien, puis celui de la porte. « S'il touche encore à elle, dit-elle, je l'attache à mon quai. » Elle regarde le ciel. « Ce qu'on aime, on l'attache. »",
  acquis: "Tu sais écouter : un mot, une ligne, et savoir quand tu n'as rien compris.",
  suite: "Cette nuit, on monte la garde. Dix-sept fils, dix-sept nœuds à vérifier, l'un après l'autre, dans le noir. Tison s'est porté volontaire pour le premier tour. Il a apporté un oreiller."
};
