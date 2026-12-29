/* Leçon 9 — « Le Golem », épisode 9 : lire une lettre, réaffecter une String, découper, parcourir à l'envers.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "La langue à l'envers",
  decor: "vallee1",
  avant: "Un rocher tombé du pic porte une inscription très ancienne, écrite à l'envers. Basalte a connu cette langue, autrefois.",
  debut: "Le rocher fume encore dans la neige, cassé net au ras du N. Basalte a posé sa paume sur les lettres, et ne la retire plus. « Les Sculpteurs écrivaient comme ça, dit-il. Pour que les curieux se découragent. » Tison ne se décourage pas : il lit tout haut, très sérieux, un mot qui ressemble à un éternuement.",
  but: "Retourne l'inscription, et lis ce que les Sculpteurs ont ordonné aux pics.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Pour retourner un mot, on commence par sa dernière lettre. Basalte l'a sous le doigt. Il ne sait plus comment on la demande.",
      demande: "Quelle expression donne la dernière lettre de <code>mot</code> ?",
      montre: ["String mot = \"NEIB\";", "System.out.println(@);"],
      choix: [
        { t: "mot.charAt(mot.length())", non: "Un cran trop loin : quatre lettres, numérotées de 0 à 3. À 4, il n'y a plus de pierre sous le doigt." },
        { t: "mot.charAt(mot.length() - 1)", oui: true },
        { t: "mot[3]", non: "Les crochets ouvrent les cases d'un tableau. Une <code>String</code> se lit avec une méthode." },
        { t: "mot.charAt(0)", non: "Ça, c'est la première : N." }
      ],
      preuve: { lang: "java", sortie: "B" },
      indices: [
        "Les lettres se numérotent comme les nids : à partir de 0.",
        "<code>length()</code> dit combien il y a de lettres. La dernière porte un numéro de moins.",
        "Une méthode donne une lettre, une autre la longueur. Il faut les deux, et un petit calcul."
      ],
      reussite: "« B. » Basalte prononce la lettre, et sous sa main, elle s'allume. Tison compte celles qui restent, et s'assoit.",
      trouve: "La dernière lettre d'un mot porte le numéro <code>length() - 1</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Plus fort ! » crie Tison au rocher. Basalte essaie de mettre un mot en grand. Rien ne change. Il recommence autrement, et là…",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["String mot = \"pic\";", "mot.toUpperCase();", "System.out.println(mot);", "mot = mot.toUpperCase();", "System.out.println(mot);"],
      reponses: ["pic\nPIC"],
      faux: [
        { t: "PIC\nPIC", non: "La première fois, le mot en majuscules est fabriqué, puis jeté. Personne ne l'a rangé dans <code>mot</code>." },
        { t: "pic\npic", non: "La deuxième fois, le résultat est rangé dans <code>mot</code>. Regarde le <code>=</code>." },
        { t: "PIC\npic", non: "C'est l'inverse : sans <code>=</code>, rien n'est gardé." }
      ],
      preuve: { lang: "java" },
      indices: [
        "Une <code>String</code> ne change jamais. Ses méthodes en fabriquent une nouvelle.",
        "La nouvelle est perdue si on ne la range nulle part.",
        "Une seule des deux lignes contient un <code>=</code>."
      ],
      reussite: "« PIC ! » L'écho fait le tour de la vallée. Sous l'inscription, la neige glisse, et découvre onze petits traits. Quelqu'un les a gravés au burin, bien plus tard.",
      trouve: "Une <code>String</code> ne change pas : on range la nouvelle avec <code>=</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La glace regagne déjà la fin de l'inscription. Il faut sauver le premier mot tout de suite : quatre lettres. Le reste attendra.",
      demande: "Range dans <code>debut</code>, un texte, les quatre premières lettres de <code>pierre</code>.",
      montre: ["String pierre = \"NEIB SEL-ZERRES\";", "@", "System.out.println(debut);"],
      reponses: ["String debut = pierre.substring(0, 4);"],
      faux: [
        { t: "String debut = pierre.substring(0, 3);", non: "« NEI. » L'indice de fin n'est pas compris : il s'arrête juste avant." },
        { t: "String debut = pierre.substring(1, 4);", non: "« EIB. » La première lettre porte le numéro 0." },
        { t: "String debut = pierre.substring(4);", non: "Tu as gardé la fin et jeté le début. Il faut deux nombres : où commencer, où s'arrêter." },
        { t: "String debut = substring(pierre, 0, 4);", non: "On demande à <code>pierre</code> de se découper : son nom, un point, puis la méthode." }
      ],
      preuve: { lang: "java", sortie: "NEIB" },
      indices: [
        "La méthode qui découpe reçoit deux numéros.",
        "Le premier est compris, le second ne l'est pas.",
        "<code>substring</code>, de 0 à 4 : les lettres 0, 1, 2 et 3."
      ],
      reussite: "« NEIB », sauvé. Grès souffle sur la suite, et la glace recule d'une main. Juste assez pour lire. Pas pour longtemps.",
      trouve: "<code>substring(a, b)</code> garde de <code>a</code> compris à <code>b</code> non compris."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Maintenant, tout retourner. Lettre après lettre, de la dernière à la première. Autour de vous, même les dragons ont arrêté de ronfler.",
      demande: "Écris l'en-tête du <code>for</code> : <code>i</code> part de la dernière lettre de <code>pierre</code>, et recule jusqu'à la première.",
      montre: ["String pierre = \"NEIB SEL-ZERRES\";", "String clair = \"\";", "@", "    clair = clair + pierre.charAt(i);", "}", "System.out.println(clair);"],
      reponses: ["for (int i = pierre.length() - 1; i >= 0; i--) {", "for (int i = pierre.length() - 1; i > -1; i--) {", "for (int i = pierre.length() - 1; i >= 0; i -= 1) {", "for (int i = pierre.length() - 1; i >= 0; i = i - 1) {", "for (int i = pierre.length() - 1; i >= 0; --i) {"],
      faux: [
        { t: "for (int i = pierre.length(); i >= 0; i--) {", non: "Tu pars un cran trop loin : à ce numéro, il n'y a pas de lettre, et tout s'arrête." },
        { t: "for (int i = pierre.length() - 1; i > 0; i--) {", non: "Il manque la toute dernière lettre du message. Le numéro 0 compte aussi." },
        { t: "for (int i = 0; i < pierre.length(); i++) {", non: "Dans ce sens-là, l'inscription reste à l'envers. Pars de la fin." },
        { t: "for (int i = pierre.length() - 1; i >= 0; i++) {", non: "Tu pars de la fin et tu avances encore. Il n'y a plus rien, là-bas. Il faut reculer." }
      ],
      preuve: { lang: "java", sortie: "SERREZ-LES BIEN" },
      indices: [
        "Le numéro de départ est dans ton carnet.",
        "On continue tant que le numéro existe : 0 en fait partie.",
        "Départ <code>pierre.length() - 1</code>, condition <code>i >= 0</code>, et un pas en arrière."
      ],
      reussite: "« SERREZ-LES BIEN. » Basalte lit à voix haute. Et dans le silence, très loin sous vos pieds, quelque chose répond. Un craquement, long, docile."
    }
  ],
  fin: "« Serrer qui ? » demande Tison d'une toute petite voix. Personne ne répond. Grès regarde le pic penché. Basalte regarde les dragons. Une créature de pierre obéit à la lettre : il est bien placé pour le savoir. Et l'ordre est donné depuis mille ans.",
  acquis: "Tu sais lire, découper et retourner un texte, sans oublier de ranger le résultat.",
  suite: "« Il faut les sortir d'ici. Tous. » Basalte veut dresser la liste. Mais rien ne tient en place, dans cette vallée : des dragons roulent d'un nid à l'autre en dormant, et des pierres se couchent dans le rang. Une rangée de cases fixes n'y suffira pas."
};
