/* Leçon 16 — « La Dragonne aux vingt et un fils », épisode 16 : lambda, capture, find_if, count_if, std::sort.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Un fils",
  decor: "fils-6-amarre",
  avant: "C'est Dame Amarre qui a noué le premier fil, il y a trente ans, au lendemain d'une tempête.",
  debut: "Vous la trouvez sur le quai. Elle trie ses cordages. Elle ne vous chasse pas. « J'avais un fils », dit-elle. « Un <em>fil</em> ? » demande Tison. « Un <em>fils</em>. » Ses mains continuent toutes seules. « Il était léger, si léger. Le vent me l'a pris. » Vous vous asseyez, et vous l'aidez à trier.",
  but: "Aide Dame Amarre, et écoute-la.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Elle a une règle à elle, une toute petite fonction, sans même un nom : « trop courte, oui ou non ? » On la glisse à l'algorithme, et il fait le tour des cordes.",
      demande: "Qu'affiche ce programme ?",
      montre: ["std::vector<int> cordes = {30, 8, 12, 5};", "auto courte = [](int m) { return m < 10; };", "std::cout << std::count_if(cordes.begin(), cordes.end(), courte) << \"\\n\";", "std::cout << *std::find_if(cordes.begin(), cordes.end(), courte) << \"\\n\";"],
      reponses: ["2\n8"],
      faux: [
        { t: "2\n5", non: "<code>find_if</code> s'arrête à la <em>première</em> qui convient." },
        { t: "8\n8", non: "<code>count_if</code> compte combien il y en a." },
        { t: "2\n1", non: "L'étoile montre la valeur trouvée, pas sa place." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "La règle dit oui pour les cordes de moins de dix mètres.",
        "La première ligne compte les oui.",
        "La seconde montre le premier oui rencontré."
      ],
      reussite: "Deux trop courtes. Elle les met de côté sans les jeter. « On ne sait jamais, dit-elle. Je ne jette rien. Je ne <em>lâche</em> rien. »",
      trouve: "Une lambda : <code>[](int m) { return …; }</code>, une règle écrite sur place."
    },
    {
      type: "toucher", code: true,
      recit: "« La longueur qu'il faut change selon le vent. » Elle la note sur sa main. Mais une petite règle sans nom ne voit pas ce qu'il y a autour d'elle. Il faut lui dire ce qu'elle a le droit d'emporter.",
      demande: "Que mets-tu entre les crochets ?",
      montre: ["int seuil = 10;", "std::vector<int> cordes = {30, 8, 12, 5};", "auto n = std::count_if(cordes.begin(), cordes.end(), [@](int m) { return m > seuil; });", "std::cout << n << \"\\n\";"],
      choix: [
        { t: "m", non: "<code>m</code> est déjà son paramètre. C'est autre chose qui lui manque." },
        { t: "int seuil", non: "On capture la variable qui existe. Son nom suffit." },
        { t: "seuil", oui: true },
        { t: "10", non: "On ne capture pas une valeur, mais une variable, par son nom." }
      ],
      preuve: { lang: "cpp", sortie: "2" },
      indices: [
        "Quelle variable du dehors la règle utilise-t-elle ?",
        "Les crochets sont la liste de ce qu'elle emporte.",
        "Un seul nom, sans genre."
      ],
      reussite: "« Le lendemain, dit-elle, j'ai trouvé cette bête sur les rochers. Elle tenait dans un mouchoir. Elle tremblait. Et le vent revenait. »",
      trouve: "<code>[seuil]</code> : la lambda emporte une copie de <code>seuil</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Alors j'ai fait un nœud. Celle-là, il ne l'aurait pas. » Elle ajoute un mètre à chaque corde, du bout des doigts, comme on borde quelqu'un.",
      demande: "Qu'affiche ce programme ?",
      montre: ["std::vector<int> cordes = {3, 5, 4};", "std::for_each(cordes.begin(), cordes.end(), [](int& m) { m += 1; });", "std::cout << std::accumulate(cordes.begin(), cordes.end(), 0) << \"\\n\";"],
      reponses: ["15"],
      faux: [
        { t: "12", non: "Le <code>&</code> du paramètre fait changer les vraies cordes : chacune a gagné un mètre." },
        { t: "13", non: "Un mètre pour <em>chaque</em> corde, pas un en tout." },
        { t: "4 6 5", non: "<code>accumulate</code> les ajoute toutes, et rend un seul nombre." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "D'abord, chaque corde gagne un.",
        "Quatre, six et cinq.",
        "Puis on les ajoute, en partant de zéro."
      ],
      reussite: "« Les voisins ont fait un nœud, eux aussi, pour m'aider. Et les voisins des voisins. Personne n'a jamais demandé quand on <em>arrêterait</em>. »",
      trouve: "<code>for_each</code> agit sur chacun, <code>accumulate</code> fait la somme."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il ne reste qu'à les ranger, de la plus longue à la plus courte. C'est un geste qu'elle fait depuis trente ans, tous les soirs. Ce soir, elle te regarde le faire.",
      demande: "Trie <code>cordes</code> du plus grand au plus petit, avec <code>std::sort</code> et une lambda qui reçoit deux entiers <code>a</code> et <code>b</code>.",
      montre: ["std::vector<int> cordes = {8, 30, 5, 12};", "@"],
      reponses: [
        "std::sort(cordes.begin(), cordes.end(), [](int a, int b) { return a > b; });",
        "std::sort(cordes.begin(), cordes.end(), [](int a, int b) { return b < a; });",
        "std::sort(cordes.begin(), cordes.end(), [](const int& a, const int& b) { return a > b; });",
        "std::sort(cordes.begin(), cordes.end(), [](auto a, auto b) { return a > b; });"
      ],
      faux: [
        { t: "std::sort(cordes.begin(), cordes.end());", non: "Sans règle, il trie du plus petit au plus grand." },
        { t: "std::sort(cordes.begin(), cordes.end(), [](int a, int b) { return a < b; });", non: "Cette règle dit : le plus petit passe devant." },
        { t: "std::sort(cordes, [](int a, int b) { return a > b; });", non: "Il faut lui donner le début et la fin, pas la liste entière." },
        { t: "std::sort(cordes.begin(), cordes.end(), [](int a, int b) { a > b; });", non: "La comparaison est faite, mais rien n'est rendu." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "30 12 8 5", dans: ["@", "std::cout << cordes[0] << \" \" << cordes[1] << \" \" << cordes[2] << \" \" << cordes[3] << \"\\n\";"] },
      indices: [
        "Trois choses : le début, la fin, la règle.",
        "La règle est une lambda : des crochets vides, deux entiers, un <code>return</code>.",
        "Elle dit vrai quand <code>a</code> doit passer devant : ici, quand il est le plus grand."
      ],
      reussite: "Trente, douze, huit, cinq. Tout est en ordre sur le quai. Elle ne se lève pas. Elle a encore la dernière corde dans la main."
    }
  ],
  fin: "« Vous croyez que je ne le vois pas, dit-elle, qu'elle <em>étouffe</em> ? » Elle regarde ses doigts, serrés autour de la corde. « Je sais faire deux cents nœuds. On ne m'a jamais appris à en défaire un. »",
  acquis: "Tu sais écrire une règle sur place, et la confier à un algorithme.",
  suite: "Monsieur Delest était là. Dehors, derrière la cabane, sous la pluie, la main levée pour frapper à la porte. Il n'a pas frappé. « Il faudra que quelqu'un lui explique, dit-il, ce que veut dire <em>tenir</em>. » Il reste cinq fils."
};
