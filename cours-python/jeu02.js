/* Leçon 2 — « La Ville qui mue », épisode 2 : la variable, le type qui change, la f-string, les conversions.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "Les étiquettes ont bougé",
  decor: "lovee",
  avant: "À Lovée, une toute petite couleuvre lit ce que tu écris, et ça se fait. Hier soir, un morceau de mur est tombé, avec des lettres au dos.",
  debut: "Cette nuit, la ville a pelé. Les murs ont lâché leur peau comme de vieilles affiches, et les étiquettes sont parties avec. La boulangère ne sait plus ce qu'elle vend. Le bourgmestre Pelure court derrière son propre nom, un pot de colle à la main.",
  but: "Remets les bonnes étiquettes sur les bonnes boîtes.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "À la boulangerie, les boîtes ont changé en pleine nuit. Vipérine relit tout, ligne par ligne. Tison relit les brioches, bouchée par bouchée.",
      demande: "Que va-t-elle afficher ?",
      montre: ["caisse = 3", "caisse = \"trois\"", "sac = caisse", "caisse = 3.5", "print(sac)", "print(caisse)"],
      reponses: ["trois\n3.5"],
      faux: [
        { t: "3.5\n3.5", non: "<code>sac</code> a pris ce qu'il y avait dans <code>caisse</code> à ce moment-là. Ce qui arrive à <code>caisse</code> ensuite ne le regarde plus." },
        { t: "3\n3.5", non: "La deuxième ligne a remplacé 3 par autre chose, avant que <code>sac</code> ne se serve." },
        { t: "trois\n3", non: "<code>caisse</code> a encore changé après. On garde toujours la dernière valeur rangée." },
        { t: "\"trois\"\n3.5", non: "Les guillemets entourent le texte dans le code. À l'écran, on ne les voit pas." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Une boîte ne garde que la dernière chose qu'on y range.",
        "Suis les lignes une à une, et note ce que contient chaque boîte.",
        "Quand <code>sac</code> se sert, <code>caisse</code> contient un texte."
      ],
      reussite: "Un nombre, un mot, puis un nombre à virgule, dans la même boîte. « C'est normal, dit Vipérine. Ici, on change de peau sans prévenir. »",
      trouve: "Une boîte peut changer de contenu, et même de nature."
    },
    {
      type: "toucher", code: true,
      recit: "L'enseigne doit annoncer le prix du pain. Il change tous les jours : pas question de l'écrire en dur, la boulangère n'a plus de peinture.",
      demande: "Quelle ligne affiche « Pain : 3 sous », avec le prix pris dans la boîte ?",
      montre: ["prix = 3", "@"],
      choix: [
        { t: "print(\"Pain : {prix} sous\")", non: "Il manque une petite lettre devant le guillemet. Sans elle, les accolades s'affichent telles quelles." },
        { t: "print(\"Pain : \" + prix + \" sous\")", non: "Avec +, on ne colle que des textes. Et le prix est un nombre." },
        { t: "print(f\"Pain : prix sous\")", non: "Sans accolades, « prix » n'est qu'un mot parmi les autres." },
        { t: "print(f\"Pain : {prix} sous\")", oui: true }
      ],
      preuve: { lang: "python", sortie: "Pain : 3 sous" },
      indices: [
        "Pour glisser une variable dans un texte, il y a une écriture faite exprès.",
        "Il lui faut deux choses : une lettre devant, et des accolades dedans.",
        "La lettre, c'est <code>f</code>. Et dans les accolades, le nom de la boîte."
      ],
      reussite: "« Pain : 3 sous ». L'enseigne se remplit toute seule. La boulangère embrasse Vipérine sur le lorgnon, et y laisse de la farine.",
      trouve: "Un <code>f</code> devant le texte, et les accolades se remplissent."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le bourgmestre veut recompter sa ville. Il a retrouvé le vieux total, mais collé sur du papier : ce n'est plus un nombre, c'est un dessin de nombre.",
      demande: "Écris ce qui manque, pour obtenir 402.",
      montre: ["habitants = \"400\"", "total = @", "print(total + 2)"],
      reponses: ["int(habitants)"],
      faux: [
        { t: "habitants", non: "C'est encore du texte. On ne lui ajoute pas un nombre." },
        { t: "str(habitants)", non: "<code>str</code> fabrique du texte. Il y en a déjà bien assez." },
        { t: "float(habitants)", non: "Presque ! Mais avec une virgule : on compte des gens entiers." }
      ],
      preuve: { lang: "python", sortie: "402" },
      indices: [
        "Les guillemets disent que 400 est un texte.",
        "Il faut le convertir, en nombre entier.",
        "Trois lettres, puis le nom de la boîte entre parenthèses."
      ],
      reussite: "402 : le bourgmestre s'était oublié, et son chapeau aussi. Il recolle son nom sur sa poitrine. À l'envers.",
      trouve: "« 400 » entre guillemets est un texte : on le convertit avant de calculer."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste l'étiquette de la loge. « Vipérine, dictes-tu. Et ton âge ? » Elle réfléchit. « Cent ans, je crois. Mettez cent. » Demain, elle ajoutera un.",
      demande: "Range 100 dans <code>age</code>, puis affiche <strong>Vipérine, 100 ans</strong> avec une f-string.",
      reponses: ["age = 100\nprint(f\"Vipérine, {age} ans\")"],
      faux: [
        { t: "age = 100\nprint(\"Vipérine, {age} ans\")" },
        { t: "age = 100\nprint(f\"Vipérine, 100 ans\")", marche: true, non: "Demain, ton étiquette sera fausse. L'âge doit venir de la boîte." },
        { t: "age = \"100\"\nprint(f\"Vipérine, {age} ans\")", non: "L'étiquette est belle, mais demain on ne pourra pas ajouter 1 : tu as rangé un texte." },
        { t: "print(f\"Vipérine, {age} ans\")", non: "La boîte <code>age</code> n'existe pas encore. Il faut la créer d'abord." }
      ],
      preuve: { lang: "python", dans: ["@", "print(\"Demain :\", age + 1)"], sortie: "Vipérine, 100 ans\nDemain : 101" },
      exige: { motif: "\\{\\s*age", non: "Demain, ton étiquette sera fausse. L'âge doit venir de la boîte." },
      indices: [
        "Deux lignes : on range, puis on affiche.",
        "Un nombre se range sans guillemets.",
        "Dans le texte précédé de <code>f</code>, l'âge s'écrit avec le nom de la boîte, entre accolades."
      ],
      reussite: "Elle relit l'étiquette deux fois. « Cent ans, dit-elle. Le même âge que la ville. C'est drôle, non ? » Personne ne trouve ça drôle. Sauf Tison."
    }
  ],
  fin: "Un dernier lambeau tombe du plafond. Au dos, deux mots, tracés de l'intérieur du mur : « J'ai grandi ». « C'est le monstre ! » crie le bourgmestre. Quel monstre ? « Celui qui fait trembler les rues, tiens. » Vipérine rentre la tête dans les épaules. Du moins, elle essaie.",
  acquis: "Tu sais ranger une valeur, changer son type, et la glisser dans une phrase.",
  suite: "Une petite fille arrive en courant, une corde à nœuds sur l'épaule. Elle a mesuré la grand-rue hier soir, et encore ce matin. « Elle a poussé », dit-elle."
};
