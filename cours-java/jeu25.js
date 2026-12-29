/* Leçon 25 — « Le Golem », épisode 25 : ordre naturel, Comparator.comparing, reversed, sorted sans toucher à l'original, thenComparing.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "L'ordre du départ",
  decor: "vallee4",
  avant: "Quatre doigts de la main sont pliés. Il ne reste qu'un passage étroit vers le ciel : un dragon à la fois.",
  debut: "Grès étale ses fiches dans la neige : un nom, un poids, un souffle. Trois cent trente-neuf fiches. Le vent en emporte une poignée, Éclat les rattrape toutes, et les remet n'importe où. « Il faut un ordre ! » dis-tu. « Lequel ? » demande Éclat. C'est là que tout le monde se met à parler en même temps.",
  but: "Trouve un ordre de départ juste, et range les dragons dedans.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« L'alphabet ! dit Grès. Avec l'alphabet, il n'y a jamais de dispute. » Il essaie sur trois fiches, dans un sens, puis dans l'autre.",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["// noms : Suie, Ambrette, Ronfleur", "Collections.sort(noms);", "System.out.println(noms);", "Collections.reverse(noms);", "System.out.println(noms.get(0));", "System.out.println(noms.size());"],
      reponses: ["[Ambrette, Ronfleur, Suie]\nSuie\n3"],
      faux: [
        { t: "[Suie, Ambrette, Ronfleur]\nSuie\n3", non: "<code>Collections.sort</code> a rangé la liste elle-même. L'ordre de départ est perdu." },
        { t: "[Ambrette, Ronfleur, Suie]\nAmbrette\n3", non: "<code>reverse</code> vient de la retourner. Qui est en tête, maintenant ?" },
        { t: "[Suie, Ronfleur, Ambrette]\nAmbrette\n3", non: "Tu as rangé à l'envers. Sans rien préciser, c'est de A à Z." }
      ],
      preuve: { lang: "java", dans: ["List<String> noms = new ArrayList<>(List.of(\"Suie\", \"Ambrette\", \"Ronfleur\"));", "@"] },
      indices: [
        "Les textes ont un ordre naturel : l'alphabet.",
        "Ces deux méthodes changent la liste sur place.",
        "De A à Z, puis l'inverse. Et personne n'a disparu."
      ],
      reussite: "« Vieux-Cuivre partirait dernier, dit Basalte. À cause d'une lettre. » Dans son sommeil, Vieux-Cuivre crache un rond de fumée très vexé. L'alphabet, c'est non.",
      trouve: "<code>Collections.sort</code> range la liste sur place."
    },
    {
      type: "toucher", code: true,
      recit: "« Les plus lourds d'abord ! réclament les ronflements du fond. Ils ouvriront la voie. » Pourquoi pas ? Vieux-Cuivre pèse cent vingt tonnes. Il faut l'avoir en tête.",
      demande: "Comment trier du plus lourd au plus léger ?",
      montre: ["// record Dragon(String nom, int poids, int souffle) { }", "dragons.sort(@);", "System.out.println(dragons.get(0).nom());"],
      choix: [
        { t: "Comparator.comparing(Dragon::poids)", non: "Du plus léger au plus lourd : c'est l'ordre croissant. Suie se retrouve en tête." },
        { t: "Comparator.comparing(Dragon::nom).reversed()", non: "Tu ranges encore selon les noms, de Z à A. Vieux-Cuivre sera premier… par hasard, et les suivants n'importe où." },
        { t: "Dragon::poids", non: "Ça, c'est de quoi lire un poids. Il manque le juge, celui qui compare deux dragons." },
        { t: "Comparator.comparing(Dragon::poids).reversed()", oui: true }
      ],
      preuve: { lang: "java", sortie: "Vieux-Cuivre\nRonfleur", dans: ["record Dragon(String nom, int poids, int souffle) { }", "List<Dragon> dragons = new ArrayList<>(List.of(new Dragon(\"Suie\", 2, 5), new Dragon(\"Vieux-Cuivre\", 120, 60), new Dragon(\"Ronfleur\", 95, 40), new Dragon(\"Volute\", 30, 20)));", "@", "System.out.println(dragons.get(1).nom());"] },
      indices: [
        "Le bon critère d'abord : que compare-t-on ?",
        "Sans rien ajouter, un tri va du plus petit au plus grand.",
        "« À l'envers » se dit <code>reversed()</code>."
      ],
      reussite: "Vieux-Cuivre en tête, donc. Six golems le portent, endormi, jusqu'au passage, pour essayer. Il s'y coince comme un bouchon. Derrière lui, plus personne ne passerait.",
      trouve: "<code>reversed()</code> : du plus grand au plus petit."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Alors les plus légers », dit Ardoise. Grès veut bien essayer, mais sans perdre l'ordre d'avant. Il a mis trois heures à le graver.",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["// dragons : Vieux-Cuivre (120), Griselle (30), Suie (2)", "List<Dragon> essai = dragons.stream()", "    .sorted(Comparator.comparing(Dragon::poids))", "    .collect(Collectors.toList());", "System.out.println(essai.get(0).nom());", "System.out.println(dragons.get(0).nom());"],
      reponses: ["Suie\nVieux-Cuivre"],
      faux: [
        { t: "Suie\nSuie", non: "<code>sorted</code> travaille sur la rivière, pas sur la liste. <code>dragons</code> n'a pas bougé." },
        { t: "Vieux-Cuivre\nVieux-Cuivre", non: "<code>essai</code>, lui, est bien trié : du plus léger au plus lourd." },
        { t: "Vieux-Cuivre\nSuie", non: "À l'envers. Laquelle des deux listes vient d'être triée ?" }
      ],
      preuve: { lang: "java", dans: ["record Dragon(String nom, int poids, int souffle) { }", "List<Dragon> dragons = List.of(new Dragon(\"Vieux-Cuivre\", 120, 60), new Dragon(\"Griselle\", 30, 20), new Dragon(\"Suie\", 2, 5));", "@"] },
      indices: [
        "Il y a deux listes. Une seule est triée.",
        "Un stream ne touche jamais à la liste dont il part.",
        "En tête de l'essai : le plus léger. En tête de l'original : comme avant."
      ],
      reussite: "Deux ordres, côte à côte, et rien de perdu. Mais Basalte secoue la tête. « Griselle est légère, et elle a du souffle. Suie s'essouffle en trois battements. Ce n'est pas le poids qui compte. »",
      trouve: "<code>sort</code> change la liste, <code>sorted</code> en donne une autre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« On ne laisse pas les plus fragiles pour la fin », dit Basalte. Personne ne discute. Le plus petit souffle d'abord. Et si deux dragons sont à égalité ? Là, d'accord : l'alphabet.",
      demande: "Trie <code>dragons</code> sur place : d'abord par <code>souffle</code>, puis, à égalité, par <code>nom</code>.",
      montre: ["// record Dragon(String nom, int poids, int souffle) { }", "@", "for (Dragon d : dragons) System.out.println(d.nom());"],
      reponses: ["dragons.sort(Comparator.comparing(Dragon::souffle).thenComparing(Dragon::nom));", "dragons.sort(Comparator.comparingInt(Dragon::souffle).thenComparing(Dragon::nom));", "Collections.sort(dragons, Comparator.comparing(Dragon::souffle).thenComparing(Dragon::nom));"],
      faux: [
        { t: "dragons.sort(Comparator.comparing(Dragon::souffle));", non: "Griselle et Ambrette ont le même souffle, et rien ne les départage. Il manque le second critère." },
        { t: "dragons.sort(Comparator.comparing(Dragon::nom).thenComparing(Dragon::souffle));", non: "L'alphabet est passé devant. Le premier critère, c'est le souffle." },
        { t: "dragons.sort(Comparator.comparing(Dragon::souffle).reversed().thenComparing(Dragon::nom));", non: "À l'envers : les plus fragiles attendraient jusqu'à la fin." },
        { t: "dragons.sort(Comparator.comparing(souffle).thenComparing(nom));", non: "Java ne sait pas à qui sont ce <code>souffle</code> et ce <code>nom</code>. Dis-le avec <code>Dragon::</code>." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "Suie\nAmbrette\nGriselle\nRonfleur\nPremière", dans: ["record Dragon(String nom, int poids, int souffle) { }", "List<Dragon> dragons = new ArrayList<>(List.of(new Dragon(\"Première\", 60, 99), new Dragon(\"Griselle\", 30, 20), new Dragon(\"Ronfleur\", 95, 40), new Dragon(\"Suie\", 2, 5), new Dragon(\"Ambrette\", 12, 20)));", "@"] },
      indices: [
        "La liste se trie elle-même : <code>dragons.sort(…);</code>. Entre les parenthèses, le juge.",
        "Le juge regarde le souffle : <code>Comparator.comparing(Dragon::…)</code>.",
        "« Ensuite, compare » se dit <code>thenComparing</code>. Il s'accroche au premier."
      ],
      reussite: "Suie, Ambrette, Griselle, Ronfleur… et tout au bout, Première, qui a le plus grand souffle de la vallée. « Dernière ! s'étrangle Tison. Avec un nom pareil ! » Elle sourit en dormant."
    }
  ],
  fin: "Trois cent trente-neuf fiches, du plus petit souffle au plus grand. Tison en glisse une de plus, vierge, sans rien dire. « Pour le grand nid, marmonne-t-il. On ne sait jamais. » Grès, qui ne supporte pas une ligne de travers, la regarde longtemps. Et il la laisse.",
  acquis: "Tu sais trier selon n'importe quel critère, à l'endroit, à l'envers, et départager les égalités.",
  suite: "Cette nuit-là, on n'entend plus les dragons. On entend la montagne. Pas un craquement, cette fois : une voix, sans fin, pleine de lettres et de chiffres. « Elle parle, dit Quartz. Elle parle depuis toujours. Et personne n'a jamais pris de notes. »"
};
