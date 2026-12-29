/* Leçon 7 — « Le Golem », épisode 7 : numéroter à partir de zéro, parcourir un tableau, y chercher un maximum.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Le nid oublié",
  decor: "vallee1",
  avant: "Les dragons ont mangé, la neige a fondu. Mais cette nuit, la pointe du troisième pic s'est penchée vers la vallée.",
  debut: "Des cailloux roulent du pic penché, et une rangée de nids est juste dessous. « Il faut les déplacer », dit Basalte. Grès déroule un vieux plan : des cases côte à côte, un feu dans chacune. Il compte les nids, compte les cases, recommence. « Il m'en manque un », dit-il.",
  but: "Retrouve le nid qui manque, et mets toute la rangée à l'abri.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Sur le plan, un feu est presque éteint : 3. Personne ne l'a nourri depuis longtemps. « Nid numéro 1 ! » lance Tison. Java, lui, ne compte pas comme Tison.",
      demande: "Quelle case contient ce feu-là ?",
      montre: ["int[] feux = {3, 12, 8, 15, 10};", "System.out.println(\"Le plus faible : \" + @);"],
      choix: [
        { t: "feux[1]", non: "C'est la <strong>deuxième</strong> case : son feu est à 12." },
        { t: "feux[3]", non: "3 est la valeur que tu cherches, pas le numéro de sa case. Ici, le feu est à 15." },
        { t: "feux[0]", oui: true },
        { t: "feux[5]", non: "Cinq cases, numérotées de 0 à 4. La 5 n'existe pas : le programme s'arrête net." }
      ],
      preuve: { lang: "java", sortie: "Le plus faible : 3" },
      indices: [
        "Le nombre entre crochets dit où chercher, pas ce qu'on y trouve.",
        "Ce feu est dans la toute première case.",
        "En Java, la première case ne porte pas le numéro 1."
      ],
      reussite: "Le nid zéro ! Mille ans que tout le monde commence à un. Vous regardez derrière le premier nid : il est là, minuscule, sous une dalle qui penche.",
      trouve: "Les cases d'un tableau se numérotent à partir de 0."
    },
    {
      type: "toucher", code: true,
      recit: "Basalte longe la rangée, feu après feu. 3, 12, 8, 15, 10… et il disparaît dans un trou. « ArrayIndexOutOfBoundsException », dit sa voix, tout au fond.",
      demande: "Touche la ligne à corriger pour qu'il ne tombe plus.",
      choix: [
        { t: "int[] feux = {3, 12, 8, 15, 10};", non: "Cinq feux, cinq cases : le tableau est sain." },
        { t: "for (int i = 0; i <= feux.length; i++) {", oui: true },
        { t: "    System.out.println(feux[i]);", non: "C'est bien ici qu'il tombe. Mais qui lui a donné un numéro de trop ?" },
        { t: "}", non: "Elle ferme la boucle. Elle n'y est pour rien." }
      ],
      preuve: { lang: "java", sortie: "3\n12\n8\n15\n10", exception: "ArrayIndexOutOfBounds" },
      indices: [
        "Quel est le dernier numéro que prend <code>i</code> ? Et celui de la dernière case ?",
        "<code>feux.length</code> vaut 5. La case 5 existe-t-elle ?",
        "Un signe de trop, dans la condition de la boucle."
      ],
      reussite: "<code>&lt;=</code> l'envoyait dans une sixième case. Avec <code>&lt;</code>, il s'arrête au bord. Grès le tire du trou. Tison encourage, de loin.",
      trouve: "La dernière case porte le numéro <code>length - 1</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il faut commencer par le dragon le plus lourd : c'est sous lui que la dalle craque. Basalte lance sa recherche, les pattes dans la neige.",
      demande: "Quel nid va-t-il annoncer ? Écris la ligne exacte.",
      montre: ["int[] poids = {40, 95, 60, 95, 20};", "int lourd = 0;", "for (int i = 1; i < poids.length; i++) {", "    if (poids[i] > poids[lourd]) {", "        lourd = i;", "    }", "}", "System.out.println(\"Nid \" + lourd);"],
      reponses: ["Nid 1"],
      faux: [
        { t: "Nid 95", non: "<code>lourd</code> retient un numéro de case, pas un poids." },
        { t: "Nid 3", non: "Le nid 3 pèse autant, mais pas <strong>plus</strong> : pour une égalité, <code>></code> ne change pas de champion." },
        { t: "Nid 2", non: "Compte les cases depuis 0 : le premier 95 est dans la case 1." }
      ],
      preuve: { lang: "java" },
      indices: [
        "<code>lourd</code> garde le numéro du champion. Au départ, c'est la case 0.",
        "Il ne change que si on trouve strictement plus lourd.",
        "40, puis 95 : nouveau champion. Un autre 95, plus loin, le bat-il ?"
      ],
      reussite: "Nid 1 : quatre-vingt-quinze tonnes de ronflements. Basalte et Grès soulèvent ensemble. La dalle tient. De justesse.",
      trouve: "On garde le numéro du champion, et on n'en change que si on trouve mieux."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste à réchauffer toute la rangée, sans oublier personne. Personne, cette fois. Basalte se penche, un souffle de braise prêt dans la poitrine.",
      demande: "Ajoute 5 à chaque feu : une boucle <code>for</code> avec <code>i</code>, sur toutes les cases de <code>feux</code>.",
      montre: ["int[] feux = {3, 12, 8, 15, 10};", "@", "System.out.println(feux[0] + \" et \" + feux[4]);"],
      reponses: ["for (int i = 0; i < feux.length; i++) {\n    feux[i] += 5;\n}", "for (int i = 0; i < feux.length; i++) {\n    feux[i] = feux[i] + 5;\n}", "for (int i = 0; i < feux.length; i++)\n    feux[i] += 5;", "for (int i = 0; i < 5; i++) {\n    feux[i] += 5;\n}", "for (int i = 0; i <= feux.length - 1; i++) {\n    feux[i] += 5;\n}"],
      faux: [
        { t: "for (int i = 1; i < feux.length; i++) {\n    feux[i] += 5;\n}", non: "Tu commences à 1. Le nid zéro vient encore d'être oublié !" },
        { t: "for (int i = 1; i <= feux.length; i++) {\n    feux[i] += 5;\n}", non: "Le nid zéro est oublié, et Basalte retombe dans le trou. De 0 à <code>length - 1</code>." },
        { t: "for (int i = 0; i <= feux.length; i++) {\n    feux[i] += 5;\n}", non: "Une case de trop : Basalte retombe dans le trou." },
        { t: "for (int feu : feux) {\n    feu += 5;\n}", non: "Un for-each te prête une <strong>copie</strong> de chaque feu. Tu réchauffes la copie, et le dragon a toujours froid." },
        { t: "for (int i = 0; i < feux.length; i++) {\n    i += 5;\n}", non: "C'est le numéro que tu augmentes. Le feu, lui, est dans la case : <code>feux[i]</code>." }
      ],
      preuve: { lang: "java", sortie: "8 et 15" },
      indices: [
        "La boucle donne un numéro à la fois. Le premier est dans ton carnet.",
        "On s'arrête avant <code>feux.length</code>, strictement.",
        "Dans le bloc, c'est la case <code>feux[i]</code> qui reçoit 5 de plus."
      ],
      reussite: "Cinq souffles, cinq feux qui remontent. Dans le nid zéro, une paupière fripée se soulève. Un œil doré, immense, très vieux, te regarde."
    }
  ],
  fin: "« Première », dit Basalte, sans savoir d'où lui vient ce nom. La plus vieille dragonne de la vallée. Elle remue les lèvres. « Quand les pics se touchent… » Un bâillement l'interrompt, long comme un tunnel. « …il faut être parti. » Et elle se rendort.",
  acquis: "Tu sais numéroter des cases, les parcourir sans tomber, et y chercher un champion.",
  suite: "Quand les pics se touchent. Tu regardes en l'air : il reste beaucoup de ciel entre eux. Mais les pierres tombent maintenant sur dix rangées à la fois. « Se pencher, attraper, poser, souffler, récite Grès. Il faudrait un mot pour tout ça. »"
};
