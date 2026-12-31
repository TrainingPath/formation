/* Leçon 2 — « Un train peut en cacher un autre », épisode 2 : pwd, ls, ls -a, ls -l, cd, un chemin absolu, un chemin relatif.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Sorti une minute",
  decor: "train-cabine",
  decorFin: "train-vitre",
  avant: "À 3 h 07, un train tout éclairé est passé sans s'arrêter. L'ancien chef, lui, est sorti « une minute ».",
  debut: "Samedi soir. Tu as dormi tout le jour, sous le bureau. Le plancher te berçait. À ton réveil, la vieille dame est là, assise devant la cabine, sa tasse vide sur les genoux. Elle s'appelle Solange. C'est la mère d'Aube. « Il a dû laisser un mot, dit-elle. Il laisse toujours un mot. »",
  but: "Retrouver le mot de l'ancien chef.",
  monde: { machine: "vagabonde", heure: "2028-05-27 23:40", ne: "1997-05-26 21:00",
    fichiers: {
      "~/": { "consignes": "", "lampes": "", "horaires/": {} }, "~/.je-reviens-tout-de-suite": { t: "", le: "1997-05-27 03:06" },
      "/gare/": { "buffet/": {}, "cabine/": {}, "consigne/": {}, "quai/": {} } } },
  etapes: [
    {
      type: "taper",
      recit: "Son dossier est resté le tien : tu as sa casquette, ses crayons, et ses miettes. Tison a retourné la corbeille, par conscience professionnelle. Rien. Il faut chercher dans la machine.",
      demande: "Montre ce qu'il y a dans ton dossier.",
      solution: ["ls"],
      but: { vu: ["consignes", "horaires", "lampes"] },
      aussi: [["ls -l"], ["ls ~"], ["ls -a"], ["ls -la"]],
      faux: [
        { t: "pwd", non: "Tu sais maintenant où tu es : chez l'ancien chef. Il reste à voir ce qu'il y a dedans." },
        { t: "cd", non: "Tu es rentré à la maison. Tu y étais déjà. Demande plutôt la liste." }
      ],
      indices: [
        "L'ordre qui fait la liste a deux lettres.",
        "« List », en anglais, sans ses voyelles et sans son <code>t</code>.",
        "Un <code>l</code>, puis un <code>s</code>."
      ],
      reussite: "Des consignes, des lampes, des horaires. Pas de mot. « Il ne le laisserait pas au milieu, dit Solange. Il est très pudique. »",
      trouve: "<code>ls</code> : ce qu'il y a dans le dossier où je suis."
    },
    {
      type: "taper",
      recit: "Aube accroche une lampe au-dessus du bureau. La lampe se met à pencher, toujours du même côté. « Il disait qu'un nom qui commence par un point, personne ne le voit. Sauf si l'on insiste. »",
      demande: "Insiste : affiche aussi les noms cachés.",
      solution: ["ls -a"],
      but: { vu: ".je-reviens-tout-de-suite" },
      aussi: [["ls -la"], ["ls -l -a"]],
      faux: [
        { t: "ls", non: "Il te montre les mêmes, poliment. Il lui faut une option, pour oser." },
        { t: "ls a", non: "Sans le tiret, « a » est un nom : il cherche un fichier qui s'appelle a." },
        { t: "ls-a", non: "Collé, c'est un autre ordre, et il n'existe pas. L'ordre, une espace, puis l'option." }
      ],
      indices: [
        "Le même ordre, avec une option. Une option commence par un tiret.",
        "« Tous », en anglais : « all ». Sa première lettre suffit.",
        "L'ordre, une espace, un tiret, et cette lettre."
      ],
      reussite: "<code>.je-reviens-tout-de-suite</code>. Tout est dans le nom : le fichier est vide. Solange sourit. « Ah. Alors il ne va plus tarder. »",
      trouve: "<code>-a</code> montre aussi les noms qui commencent par un point."
    },
    {
      type: "taper",
      recit: "« Tout de suite », c'est bien. Mais à partir de quand ? Tison plisse les yeux. « Il y a une façon de le savoir. Demande-lui une liste longue. »",
      demande: "Affiche la date du mot caché.",
      solution: ["ls -la"],
      but: { vu: ["May 27  1997", ".je-reviens-tout-de-suite"] },
      aussi: [["ls -a -l"], ["ls -l .je-reviens-tout-de-suite"], ["ls -lat"]],
      faux: [
        { t: "ls -l", non: "Une belle liste, avec les dates. Mais il est caché, et tu ne l'as pas demandé." },
        { t: "ls -a", non: "Il est là, oui. Il manque les détails : une ligne par fichier, avec sa date." }
      ],
      indices: [
        "Il faut deux options à la fois : montrer les cachés, et donner les détails.",
        "Pour les détails, c'est la première lettre de « long ».",
        "Deux lettres peuvent se partager le même tiret."
      ],
      reussite: "27 mai 1997. Il est sorti une minute, il y a trente et un ans. Personne ne dit rien. Solange regarde le fond de sa tasse. « L'eau chaude, c'est toujours long. »",
      trouve: "<code>-l</code> donne les détails. Les options se combinent : <code>-la</code>."
    },
    {
      type: "taper",
      monde: { heure: "2028-05-28 03:03" },
      recit: "3 h 03. Tu veux voir ce train de près. Le bureau est vissé à la machine, et la machine est sur roulettes : quand tu changes de dossier, elle roule. Tison s'accroche à la lampe.",
      demande: "Fais-la rouler jusqu'au quai : le dossier <strong>quai</strong>, dans <strong>/gare</strong>.",
      solution: ["cd /gare/quai"],
      but: { voir: "pwd", donne: "/gare/quai" },
      aussi: [["cd /gare", "cd quai"], ["cd ../../gare/quai"]],
      faux: [
        { t: "cd quai", non: "Elle cherche un quai ici, chez toi. Tison a baissé la tête pour rien. Donne-lui le chemin depuis la racine." },
        { t: "cd gare/quai", non: "Il manque la barre du début. Sans elle, le chemin part d'ici, et non de la racine." },
        { t: "/gare/quai", non: "Un dossier n'est pas un ordre. Dis-lui d'abord ce qu'elle doit en faire : y aller." }
      ],
      indices: [
        "Un ordre de deux lettres change de dossier.",
        "Un chemin qui part de la racine commence par une barre.",
        "La racine, puis <code>gare</code>, une barre, puis <code>quai</code>."
      ],
      reussite: "La machine part toute seule, tac-tac, tac-tac, descend le couloir, évite la mariée, et s'arrête pile devant les vitres. Tison descend de la lampe. « On recommence ? »"
    }
  ],
  fin: "3 h 07. De près, on voit mieux. Dans le train, une dame a posé sa main sur la vitre, juste en face de la nôtre. L'homme qui court porte une casquette. Il tient quelque chose qui fume, et il crie. Le vacarme mange le début. On n'attrape que la fin : « …MINUS ! »",
  acquis: "Te repérer et te déplacer : <code>ls</code>, <code>ls -a</code>, <code>ls -l</code>, <code>cd</code>, et un chemin qui part de la racine.",
  suite: "« Minus ? » répète Tison, qui n'est pas bien grand. Il boude jusqu'à l'aube. Demain, tu descends voir ce qu'il y a sous le plancher : une machine pareille garde forcément ses réglages quelque part."
};
