/* Leçon 20 — « Un train peut en cacher un autre », épisode 20 : find -name, -mtime, xargs, -exec rm {} \;.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Demi-tarif pour les dragons",
  decor: "train-amende",
  decorFin: "train-aveu",
  avant: "Il n'y a jamais eu de gare. C'est vous, le train. Et ce qui passait la nuit, c'était le quai de Retrouvailles.",
  debut: "Mercredi. M. Composteur hoquette depuis hier, à cause du plan. À chaque hoquet, un petit papier tombe de sa manche. Tu en ramasses un : <code>ponce.amende</code>. Il pâlit. « Il n'y en a pas d'autres », dit-il. Hic. Il en tombe un autre.",
  but: "Retrouver tout ce qu'il a caché, et savoir pourquoi.",
  monde: { machine: "vagabonde", heure: "2028-06-14 17:30", ne: "2027-11-02 10:00",
    fichiers: { "~/ponce.amende": { t: "ponce : 11341 jours de retard, 2 ecus par jour.", le: "2028-06-14 16:00" },
      "/gare/": { ".": { a: "chef:chef" }, "buffet/": { "marmite/": { "louche.amende": "louche : 11341 jours de retard, 2 ecus par jour." }, "soupe": "froide" }, "cabine/": { "chef.amende": { t: "chef : 18 jours, monte par le toit, sans billet.", le: "2028-06-13 04:00" }, "tison.amende": { t: "tison : 18 jours, demi-tarif.", le: "2028-06-13 04:02" } }, "consigne/": { "double-fond/": { "malle.amende": "malle : 11341 jours de retard, 2 ecus par jour." }, "registre": "quarante-sept valises" }, "couloir/": { "horloge/": { "solange.amende": "solange : 11341 jours de retard, 2 ecus par jour." }, "poignee-rouge": "tirer en cas de besoin" } } } },
  etapes: [
    {
      type: "taper",
      recit: "Il a eu trente et un ans pour trouver des cachettes. Sous la marmite, dans l'horloge, au fond d'une valise. Tison propose de tout retourner. Tu connais un ordre qui fouille plus vite, et qui range derrière lui.",
      demande: "Trouve, dans tout <strong>/gare</strong>, les fichiers dont le nom finit par <strong>.amende</strong>.",
      solution: ["find /gare -name \"*.amende\""],
      but: { noms: "/gare/buffet/marmite/louche.amende /gare/cabine/chef.amende /gare/cabine/tison.amende /gare/consigne/double-fond/malle.amende /gare/couloir/horloge/solange.amende" },
      aussi: [["find /gare -type f -name \"*.amende\""], ["find /gare -name '*.amende'"], ["cd /gare", "find /gare -name *.amende"]],
      faux: [
        { t: "find /gare -name *.amende", non: "Rien ! Sans guillemets, Bash a remplacé l'étoile par le papier posé sur ton bureau, et n'a cherché que celui-là. Protège le motif." },
        { t: "ls /gare/*.amende", non: "Il ne regarde qu'à l'entrée. Il faut fouiller aussi dans les sous-dossiers." },
        { t: "find /gare \"*.amende\"", non: "Il prend ton motif pour un second endroit où chercher. Dis-lui que c'est un nom." }
      ],
      indices: [
        "« Trouver », en anglais : d'abord où, ensuite quoi.",
        "Le critère du nom s'écrit <code>-name</code>, et le motif se met entre guillemets.",
        "L'ordre, le dossier, le critère, puis l'étoile et <code>.amende</code>."
      ],
      reussite: "Cinq. Sous la marmite, dans l'horloge, dans un double fond. Une au nom de Solange, qui n'a jamais fait de mal à personne. « Des <em>amendes</em> ? » dit-elle. Hic, fait M. Composteur.",
      trouve: "<code>find où -name \"motif\"</code> fouille partout. Avec des guillemets."
    },
    {
      type: "taper",
      recit: "Il y en a de vieilles, toutes jaunes. Mais dans ta cabine, le papier est tout blanc, et l'encre brille encore. Quelqu'un a donc travaillé cette semaine.",
      demande: "Parmi elles, ne garde que celles modifiées il y a <strong>moins de 7 jours</strong>.",
      solution: ["find /gare -name \"*.amende\" -mtime -7"],
      but: { noms: "/gare/cabine/chef.amende /gare/cabine/tison.amende" },
      aussi: [["find /gare -mtime -7 -name \"*.amende\""], ["find /gare -type f -mtime -7"]],
      faux: [
        { t: "find /gare -name \"*.amende\" -mtime +7", non: "Le plus, c'est « il y a plus de ». Tu viens de trouver les vieilles." },
        { t: "find /gare -name \"*.amende\" -mtime 7", non: "Sans signe, c'est : il y a sept jours exactement. Et ce jour-là, il se reposait." }
      ],
      indices: [
        "Les critères s'ajoutent, l'un derrière l'autre.",
        "Celui de la date de modification se compte en jours.",
        "<code>-mtime</code>, puis un moins, collé au nombre."
      ],
      reussite: "La tienne : « monté par le toit, sans billet ». Et celle de Tison : « demi-tarif ». Tison est outré. Puis il réfléchit. « C'est parce que je suis petit, ou parce que je suis célèbre ? »",
      trouve: "<code>-mtime -7</code> : moins de sept jours. <code>+7</code> : plus."
    },
    {
      type: "taper",
      recit: "On voudrait les lire toutes ensemble, à voix haute, devant tout le monde. M. Composteur s'est assis. Il ne hoquette plus. Il regarde ses mains, et les petits ronds de papier dans les plis.",
      demande: "Passe la liste des amendes de <strong>/gare</strong> à <code>cat</code>, pour les lire toutes d'un coup.",
      solution: ["find /gare -name \"*.amende\" | xargs cat"],
      but: { affiche: "louche : 11341 jours de retard, 2 ecus par jour.\nchef : 18 jours, monte par le toit, sans billet.\ntison : 18 jours, demi-tarif.\nmalle : 11341 jours de retard, 2 ecus par jour.\nsolange : 11341 jours de retard, 2 ecus par jour." },
      aussi: [["find /gare -name \"*.amende\" -exec cat {} \\;"]],
      faux: [
        { t: "find /gare -name \"*.amende\" | cat", non: "Il a lu la <em>liste</em>, pas les papiers. Il faut un ouvrier entre les deux, qui transforme chaque ligne en argument." },
        { t: "cat /gare/*.amende", non: "Il n'y en a aucune à l'entrée. Laisse chercher celui qui sait chercher." }
      ],
      indices: [
        "Un ordre lit une liste, et en fait les arguments d'un autre.",
        "Son nom commence par un x, comme dans un problème.",
        "Ta recherche, un tube, <code>xargs</code>, puis l'ordre qui lit."
      ],
      reussite: "« Solange : 11 341 jours de retard, deux écus par jour. » Un silence. M. Ponce calcule. Il s'arrête de calculer. Il n'y a pas assez d'écus à Valbraise.",
      trouve: "<code>find … | xargs ordre</code> : la liste devient des arguments."
    },
    {
      type: "taper",
      recit: "« Article trois, récite M. Composteur. Qui dépasse son arrêt doit une amende, chaque jour. » Il lève les yeux. « Je les ai écrites. C'est mon métier. Mais je n'ai jamais pu vous les donner. Jetez-les. Je ne regarderai pas. »",
      demande: "Supprime toutes les amendes cachées dans <strong>/gare</strong>, et rien d'autre, en une seule fois.",
      solution: ["find /gare -name \"*.amende\" -exec rm {} \\;"],
      but: { voir: "find /gare -type f | sort", donne: "/gare/buffet/soupe\n/gare/consigne/registre\n/gare/couloir/poignee-rouge" },
      aussi: [["find /gare -name \"*.amende\" | xargs rm"], ["find /gare -name \"*.amende\" -print0 | xargs -0 rm"], ["find /gare -name \"*.amende\" -delete"]],
      faux: [
        { t: "find /gare -name \"*.amende\" -exec rm {}", non: "Il ne sait pas où ton ordre s'arrête. Il manque la fin : une barre renversée, et un point-virgule." },
        { t: "find /gare -exec rm {} \\;", non: "Sans critère, tout y passe : la soupe, le registre, et la poignée rouge. Repars du début. Et la prochaine fois, regarde la liste avant d'agir." },
        { t: "rm -r /gare", non: "Les amendes ont disparu. Et la gare aussi. Enfin, le train. Repars du début, s'il te plaît, on habite dedans." }
      ],
      indices: [
        "Relance d'abord ta recherche seule, pour vérifier la liste.",
        "Puis ajoute <code>-exec</code>, l'ordre qui supprime, et <code>{}</code> à la place du fichier.",
        "Tout au bout : une espace, une barre renversée, un point-virgule."
      ],
      reussite: "Cinq papiers de moins. M. Composteur a tenu parole : il n'a pas regardé. Il a tout entendu, par contre. Mme Louche lui apporte une soupe. Froide. Il dit qu'il n'en a jamais mangé de meilleure."
    }
  ],
  fin: "« On s'est arrêtés, cette nuit-là, dit-il enfin. Une minute. À Retrouvailles. Vous étiez tous autour de Solange. J'ai vu la plaque. J'ai ouvert la bouche. Et la petite a crié. » Il regarde Aube. « Le temps de la refermer, on était repartis. Tant que personne ne le savait, personne n'avait dépassé son arrêt. »",
  acquis: "Chercher par nom et par date, et agir sur ce qu'on trouve : <code>find -name -mtime</code>, <code>| xargs</code>, <code>-exec … \\;</code>.",
  suite: "Personne ne le gronde. Solange lui a prêté son mouchoir. Et puis quelqu'un dit : « Et eux ? » Eux. Sur le quai. Cela fait deux nuits qu'ils attendent, et que rien ne passe. Rien du tout. « Ils vont croire… » dit la mariée. Elle ne finit pas."
};
