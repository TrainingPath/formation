/* Leçon 7 — « La Ville qui mue », épisode 7 : l'indice, l'indice négatif, append, remove et pop, le découpage, le tri.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "Compter par la queue",
  decor: "clou",
  avant: "Depuis cent ans, la ronde de nuit oublie le dernier quartier de Lovée, celui du Clou. Il n'a pas de porte.",
  debut: "Le plan de la ville est une longue liste de quartiers. Au bout, quelqu'un a collé un papier blanc sur le dernier nom, et compté les cases de travers, exprès. « Impossible de savoir combien il y en a, dit le bourgmestre, soulagé. » Ficelle sourit. Il lui manque deux dents.",
  but: "Interroge la liste, et entre dans le quartier interdit.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Pas besoin de savoir combien il y en a, dit Ficelle. On demande le dernier, c'est tout. » Vipérine lit sa question, l'air inquiet.",
      demande: "Que répond la liste ?",
      montre: ["rues = [\"Porte\", \"Fours\", \"Puits\", \"Clou\"]", "print(rues[1])", "print(rues[-1])", "print(len(rues))"],
      reponses: ["Fours\nClou\n4"],
      faux: [
        { t: "Porte\nClou\n4", non: "La première case porte le numéro 0. La case 1 est donc la deuxième." },
        { t: "Fours\nPorte\n4", non: "-1 compte depuis la fin : c'est la toute dernière case." },
        { t: "Fours\nClou\n3", non: "<code>len</code> compte les cases. Le dernier numéro est 3, mais il y en a une de plus." },
        { t: "Porte\nPorte\n4", non: "On compte à partir de 0, et les nombres négatifs partent de la fin." }
      ],
      preuve: { lang: "python" },
      indices: [
        "La première case porte le numéro 0.",
        "Un numéro négatif part de l'autre bout de la liste.",
        "<code>len</code> compte les cases, toutes."
      ],
      reussite: "« Clou. » Le papier blanc se décolle, vexé. Personne n'avait pensé à demander par la queue. Vipérine non plus : elle a un petit sursaut.",
      trouve: "<code>[-1]</code> donne le dernier, même sans savoir combien il y en a."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le mur du quartier est une liste, lui aussi. Hallebarde ajoute, Tison retire, Ficelle dirige. Vipérine lit le résultat.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["mur = [\"pierre\", \"papier\", \"porte\"]", "mur.append(\"clé\")", "mur.remove(\"papier\")", "main = mur.pop()", "print(len(mur))", "print(mur[-1])", "print(main)"],
      reponses: ["2\nporte\nclé"],
      faux: [
        { t: "3\nclé\nclé", non: "<code>pop</code> retire vraiment le dernier. Il n'est plus dans le mur : il est dans <code>main</code>." },
        { t: "2\nporte\nporte", non: "<code>pop</code> enlève le dernier, et le rend. Quel était le dernier, à ce moment-là ?" },
        { t: "2\npierre\nclé", non: "Il reste deux cases. -1 désigne la dernière des deux." },
        { t: "3\nporte\nclé", non: "Trois cases, plus une, moins une, et encore moins une." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Écris la liste après chaque ligne.",
        "<code>append</code> ajoute au bout, <code>remove</code> enlève une valeur, <code>pop</code> prend la dernière.",
        "Après <code>pop</code>, il reste pierre et porte."
      ],
      reussite: "Plus de papier. Une porte, et une clé dans ta main. « Vous l'avez rangée dans le mur ? » demande Hallebarde au bourgmestre. Il regarde ailleurs. Très loin ailleurs.",
      trouve: "<code>append</code> ajoute au bout. <code>pop</code> retire le dernier, et le rend."
    },
    {
      type: "toucher", code: true,
      recit: "Sur la clé, une gravure : « les trois dernières ». Trois dernières marches, trois derniers verrous ? Ça change d'un escalier à l'autre, et aucun n'a la même longueur.",
      demande: "Laquelle prend toujours les trois dernières cases ?",
      montre: ["fin = marches@", "print(fin)"],
      choix: [
        { t: "[:3]", non: "Celle-là prend les trois premières." },
        { t: "[3:]", non: "Elle saute les trois premières, et garde tout le reste. Sur un long escalier, ça fait trop." },
        { t: "[-3:]", oui: true },
        { t: "[-3]", non: "Sans les deux points, on n'obtient qu'une seule case." }
      ],
      preuve: { lang: "python", dans: ["for marches in [[1, 2, 3, 4, 5], [1, 2, 3, 4, 5, 6, 7, 8]]:", "    @"], sortie: "[3, 4, 5]\n[6, 7, 8]" },
      indices: [
        "Quand on ne connaît pas la longueur, mieux vaut compter depuis la fin.",
        "Pour prendre plusieurs cases, il faut les deux points.",
        "On part de la troisième en partant de la fin, et on va jusqu'au bout."
      ],
      reussite: "Trois déclics, tout au fond du mur. L'air qui sort par la serrure est tiède, et sent la pierre chaude. Tison y colle le ventre. « On dirait quelqu'un », dit-il.",
      trouve: "<code>[-3:]</code> : les trois derniers, quelle que soit la longueur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le dernier verrou, ce sont des pierres de toutes les tailles. Il veut la tienne en plus, puis toutes dans l'ordre, puis le nom de la plus grande.",
      demande: "Ajoute 7 à la fin de <code>pierres</code>, trie la liste sur place, puis affiche sa dernière case.",
      reponses: ["pierres.append(7)\npierres.sort()\nprint(pierres[-1])"],
      faux: [
        { t: "pierres.append(7)\nprint(pierres[-1])", non: "Sans le tri, la dernière case, c'est simplement ta pierre." },
        { t: "pierres.sort()\npierres.append(7)\nprint(pierres[-1])", non: "Si on trie d'abord, ta pierre arrive après la bataille. Elle se pose au bout, n'importe où." },
        { t: "pierres.append(7)\npierres.sort()\nprint(pierres[4])", non: "Il n'y a pas toujours cinq pierres. Demande la dernière, tout simplement." },
        { t: "pierres.append(7)\npierres = pierres.sort()\nprint(pierres[-1])", non: "<code>sort</code> range la liste sur place, et ne rend rien. Ne la remplace pas par ce rien." }
      ],
      preuve: { lang: "python", dans: ["for pierres in [[12, 3, 21, 9], [4, 1]]:", "    @"], sortie: "21\n7" },
      indices: [
        "Trois lignes, dans l'ordre de la phrase.",
        "Les deux premières s'accrochent à la liste, avec un point.",
        "La dernière case se demande avec un nombre négatif."
      ],
      reussite: "La dernière pierre s'enfonce, et le mur pivote. Un escalier. Du vent. Et tout en haut, plantée dans le sommet de la colline, une chose immense, rouillée, droite."
    }
  ],
  fin: "Un clou. Haut comme un clocher, enfoncé jusqu'à mi-corps dans le sol blanc. « Le Clou de la fondatrice, souffle le bourgmestre. Il tient la ville. On n'y touche pas. » Tison s'y adosse pour reprendre son souffle. Vingt quartiers plus bas, dans sa loge, Vipérine pousse un cri.",
  acquis: "Tu sais lire, modifier, découper et trier une liste, par les deux bouts.",
  suite: "« J'ai rêvé, dit-elle, toute pâle. Ça m'arrive. Il paraît même que je parle. » Vous vous regardez. Cette nuit, personne ne dormira. Sauf elle."
};
