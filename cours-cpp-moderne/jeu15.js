/* Leçon 15 — « La Dragonne aux vingt et un fils », épisode 15 : std::map, le piège de [], std::set, count.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Le registre trop obligeant",
  decor: "fils-7",
  avant: "Dame Amarre a prêté le registre des fils, à une condition : n'y toucher à rien.",
  debut: "Un numéro, une famille : chaque fil a sa ligne, bien à sa place. C'est une <code>std::map</code>. On lui donne un numéro, elle rend un nom. Elle est très obligeante. Un peu trop, même : quand elle ne connaît pas la réponse, elle l'<em>invente</em>, et l'écrit.",
  but: "Trouve qui a noué le tout premier fil.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Les familles se sont inscrites dans le désordre, le jour où cela les arrangeait. Le registre, lui, a horreur du désordre.",
      demande: "Qu'affiche ce programme ?",
      montre: ["std::map<int, std::string> registre;", "registre[7] = \"moulin\";", "registre[2] = \"four\";", "registre[5] = \"poste\";", "for (const auto& [numero, famille] : registre) {", "    std::cout << numero << \" \" << famille << \"\\n\";", "}"],
      reponses: ["2 four\n5 poste\n7 moulin"],
      faux: [
        { t: "7 moulin\n2 four\n5 poste", non: "Une <code>map</code> ne garde pas l'ordre d'arrivée : elle range par numéro." },
        { t: "2 four\n7 moulin\n5 poste", non: "Range les trois numéros, du plus petit au plus grand." },
        { t: "four\nposte\nmoulin", non: "Chaque ligne affiche le numéro, puis la famille." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Chaque entrée associe un numéro et un nom.",
        "Le registre est toujours trié par numéro.",
        "Deux, cinq, sept."
      ],
      reussite: "Le four, la poste, le moulin. On sait maintenant qui tient quoi. Et qui il faudra convaincre.",
      trouve: "Une <code>std::map</code> range ses entrées par clé, toute seule."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« À qui est le fil 22 ? » a demandé Tison, avec des crochets. Il n'y a jamais eu de fil 22. Le registre a réfléchi, puis il a dit : « Oui, bien sûr. »",
      demande: "Qu'affiche ce programme ?",
      montre: ["std::map<int, std::string> registre = {{1, \"port\"}, {2, \"four\"}};", "if (registre[22] == \"\") std::cout << \"personne\\n\";", "std::cout << registre.size() << \" lignes\\n\";"],
      reponses: ["personne\n3 lignes"],
      faux: [
        { t: "personne\n2 lignes", non: "Demander avec des crochets une clé qui n'existe pas la <em>crée</em>." },
        { t: "2 lignes", non: "La famille du fil 22 est un texte vide : la condition est vraie." },
        { t: "personne\n22 lignes", non: "Il a ajouté une ligne, pas toutes celles d'avant." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Combien de lignes au départ ?",
        "Que fait <code>[22]</code> quand le 22 n'existe pas ?",
        "Il l'ajoute, avec un nom vide."
      ],
      reussite: "Trois lignes. Tison vient d'inventer un fil, au nom de personne. « Elle avait dit de ne toucher à <em>rien</em> », gémit Dame Faufile. Il gratte. Cela ne part pas.",
      trouve: "<code>registre[x]</code> crée la ligne si elle n'existe pas."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Sur une autre page, les noms de ceux qui ont touché au Nœud. Un <code>std::set</code> : chacun n'y figure qu'une fois, même s'il est revenu cent fois.",
      demande: "Qu'affiche ce programme ?",
      montre: ["std::set<std::string> noms = {\"Faufile\", \"Amarre\"};", "noms.insert(\"Delest\");", "noms.insert(\"Amarre\");", "noms.insert(\"Delest\");", "std::cout << noms.size() << \"\\n\";"],
      reponses: ["3"],
      faux: [
        { t: "5", non: "Un nom déjà présent n'est pas ajouté une seconde fois." },
        { t: "4", non: "Compte les noms <em>différents</em>." },
        { t: "2", non: "Un nouveau nom est bien entré." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Un <code>set</code> refuse les doublons, sans se plaindre.",
        "Deux noms au départ.",
        "Combien sont vraiment nouveaux, parmi les trois ?"
      ],
      reussite: "Trois personnes seulement. Dame Faufile l'a recousu. Monsieur Delest l'a coupé. Et Dame Amarre ? « Je l'ai <em>fait</em> », dit une voix, à la porte.",
      trouve: "Un <code>std::set</code> garde chaque valeur une seule fois."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Elle vient reprendre son registre. Avant de le rendre, une dernière question, mais sans rien y ajouter, cette fois : ce numéro existe-t-il, oui ou non ?",
      demande: "Écris la condition qui dit si la clé <code>numero</code> existe dans <code>registre</code>, sans rien y ajouter.",
      montre: ["if (@) {", "    std::cout << \"fil \" << numero << \" : connu\\n\";", "} else {", "    std::cout << \"fil \" << numero << \" : inconnu\\n\";", "}"],
      reponses: [
        "registre.count(numero)", "registre.count(numero) > 0", "registre.count(numero) == 1", "registre.count(numero) != 0",
        "registre.find(numero) != registre.end()"
      ],
      faux: [
        { t: "registre[numero] != \"\"", non: "Encore des crochets ! Tu viens d'inventer un fil de plus." },
        { t: "registre.contains(numero)", non: "Cette méthode existe, mais dans un C++ plus récent que le tien. En C++17, on compte." },
        { t: "registre.find(numero)", non: "<code>find</code> rend un endroit, pas un oui ou un non. Compare-le à la fin du registre." },
        { t: "registre.size(numero)", non: "<code>size</code> compte toutes les lignes. On ne lui demande rien d'autre." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "fil 1 : connu\nfil 22 : inconnu\n2 lignes", dans: ["std::map<int, std::string> registre = {{1, \"port\"}, {2, \"four\"}};", "for (int numero : {1, 22}) {", "@", "}", "std::cout << registre.size() << \" lignes\\n\";"] },
      indices: [
        "Pas de crochets : ils ajoutent.",
        "Une méthode compte combien de fois une clé est présente : zéro, ou une.",
        "Elle s'appelle « compter », en anglais, et prend le numéro entre parenthèses."
      ],
      reussite: "Le fil 1 existe. Il est même le seul à ne pas être coupé, ni usé, ni déplacé. En face, une lettre : A."
    }
  ],
  fin: "Fil numéro 1 : <em>le port</em>. Le tout premier nœud, celui du petit collier, c'est elle. La date est en marge : il y a trente ans, le lendemain de la grande tempête. Monsieur Delest, qui lisait par-dessus ton épaule, a pâli. Une pierre est tombée de sa poche.",
  acquis: "Tu sais ranger par clé, éviter les doublons, et demander sans rien inventer.",
  suite: "Dame Amarre referme le registre. « Le lendemain de la tempête », répète Dame Faufile, une fois dehors. « Cette nuit-là, le vent a pris quelqu'un. » Tout le village le sait. Personne n'en parle jamais devant la capitaine."
};
