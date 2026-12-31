/* Jour 2 — « Il ne manque rien », épisode 2 : une multiplicité se lit à l'autre bout, ce que le système est ou fait, 1..*, de Merise à UML.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Douze gardiens, une porte",
  decor: "voeux-porte",
  decorFin: "voeux-tasses",
  avant: "La Banque des Vœux t'a confié ses plans. Chaque nuit, six cent quarante tiroirs s'ouvrent, toujours les suivants. Il ne manque jamais rien.",
  debut: "Jeudi. Toute la nuit, les douze gardiens se sont serrés devant une seule porte. Les onze autres sont restées seules. « C'est écrit », dit Blindé, et il montre le plan. C'est écrit, en effet. Mais le plan parle UML, et Blindé l'a lu comme un modèle Merise.",
  but: "Lire un chiffre du bon côté du trait.",
  etapes: [
    {
      type: "toucher",
      recit: "« Il y avait du monde », confirme M. Dessous, le veilleur. C'est une chauve-souris, il pend au lustre. Devant la porte 4 : douze gardiens, un seau, un petit garçon, une lanterne. Sur le plan : <code>Gardien 1 ------ 0..* Porte</code>",
      demande: "Que disait vraiment ce plan ?",
      choix: [
        { t: "Un gardien n'a qu'une porte ; une porte peut avoir plein de gardiens", non: "C'est la lecture de Blindé. Douze tatous, une poignée." },
        { t: "Un gardien peut avoir plusieurs portes ; une porte a un seul gardien", oui: true },
        { t: "Il faut un seul gardien pour toute la banque", non: "Les onze autres blêmissent, et regardent ailleurs." },
        { t: "Une porte peut n'avoir aucun gardien", non: "Le chiffre collé à <code>Gardien</code> compte les gardiens d'une porte. Et c'est 1." }
      ],
      indices: [
        "En UML, le chiffre est du côté de ce qu'on compte.",
        "Le 1 est collé à <code>Gardien</code> : il compte donc les gardiens. De quoi ? D'une porte.",
        "Pars d'une porte, suis le trait, et lis au bout."
      ],
      reussite: "Blindé lit et relit. « À l'autre bout », répète-t-il. En Merise, le chiffre reste contre celui dont on parle. Ici, il l'attend de l'autre côté. Onze gardiens partent en courant.",
      trouve: "En UML, on lit la multiplicité à l'autre bout : elle est du côté de ce qu'on compte."
    },
    {
      type: "ecrire",
      recit: "Quatorze rouleaux, et deux étagères. Sur la première, une main a gravé : <em>ce qu'elle est</em>. Sur la seconde : <em>ce qu'elle fait</em>. Tous les plans sont par terre, bien entendu.",
      demande: "Range-les. S : structurel, ce que la banque est. C : comportemental, ce qu'elle fait.",
      montre: ["# 1  classes", "# 2  activités", "# 3  déploiement", "# 4  séquence", "# 5  machine à états", "# 6  objets"],
      reponses: ["SCSCCS", "S C S C C S", "S, C, S, C, C, S"],
      faux: [
        { t: "SCSCSS", non: "Une machine à états raconte une vie : on passe d'un état à l'autre. Quelque chose bouge." },
        { t: "SCCCCS", non: "Le déploiement dit où sont posées les machines. Personne ne court." }
      ],
      preuve: { lang: "python", dans: ["import re", "structurels = {\"classes\", \"objets\", \"paquetages\", \"structure composite\", \"composants\", \"déploiement\", \"profils\"}", "rouleaux = re.findall(r\"# \\d  (.+)\", \"\"\"", "@", "\"\"\")", "print(\"\".join(\"S\" if r in structurels else \"C\" for r in rouleaux))"], sortie: "SCSCCS" },
      indices: [
        "Demande-toi : est-ce une photo, ou un film ?",
        "Une suite d'actions, des messages, une vie : trois films.",
        "Sept et sept, dans toute la norme. Ici, trois et trois."
      ],
      reussite: "Les étagères sont pleines, à une place près de chaque côté. La directrice passe un doigt sur le bois. « Quelqu'un avait commencé à ranger, dit-elle. Je ne sais plus qui. »",
      trouve: "Structurel : ce que le système est. Comportemental : ce qu'il fait."
    },
    {
      type: "ecrire", comme: "code",
      recit: "C'est l'heure du thé. Vous êtes trois : la directrice, Tison et toi. Elle sort quatre tasses. « Une habitude », dit-elle. La quatrième fume toute seule, du côté de la fenêtre.",
      demande: "Dans cette maison, chacun a droit à au moins une tasse, et il n'y a pas de maximum. Écris cette multiplicité.",
      reponses: ["1..*"],
      faux: [
        { t: "0..*", non: "On pourrait donc ne rien boire du tout. Pas chez Mme Decolle." },
        { t: "1,n", non: "C'est de l'écriture Merise. Ici : deux points au milieu, et une étoile." },
        { t: "1", non: "Une seule, exactement ? Elle a deux théières." },
        { t: "*", non: "Toute seule, l'étoile accepte aussi zéro." }
      ],
      preuve: { lang: "uml", dans: ["Personne \"1\" -- \"@ \" Tasse"], file: [
        { dit: "Tison, sans aucune tasse", sans: ["Personne Tison", "Tasse"], non: true },
        { dit: "Tison, une tasse", relie: ["Personne Tison", "Tasse 1"] },
        { dit: "Tison, encore une", relie: ["Personne Tison", "Tasse 2"] },
        { dit: "Tison, une troisième", relie: ["Personne Tison", "Tasse 3"] }
      ] },
      indices: [
        "D'abord le minimum, ensuite le maximum.",
        "Entre les deux, il y a deux points.",
        "Pas de maximum : c'est une étoile."
      ],
      reussite: "Tison en boit trois, pour vérifier le maximum. Quand tu débarrasses, la quatrième tasse est vide, elle aussi. Personne n'en parle. Il pleut un peu.",
      trouve: "0..1 : facultatif. 1 : exactement un. 0..* : autant qu'on veut. 1..* : au moins un."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste la règle de la maison, au dos d'un vieux modèle Merise : <code>CLIENT 0,n --( DEPOSER )-- 1,1 VOEU</code>. Il faut la dire en UML. Sinon, ce soir, tous les clients seront devant le même vœu.",
      demande: "Écris-la, sur le modèle de Blindé. Attention aux côtés.",
      montre: ["Gardien \"1\" -- \"0..*\" Porte", "@"],
      reponses: ["Client \"1\" -- \"0..*\" Voeu", "Voeu \"0..*\" -- \"1\" Client"],
      faux: [
        { t: "Client \"0..*\" -- \"1\" Voeu", non: "Les chiffres n'ont pas changé de côté. On a droit à un seul vœu dans sa vie, et l'on se met à vingt pour l'écrire." },
        { t: "Client \"1\" -- \"1..*\" Voeu", non: "Tout le monde aurait donc un vœu. Et ceux qui entrent pour se chauffer ?" },
        { t: "Client \"0..1\" -- \"0..*\" Voeu", non: "Un vœu sans personne derrière ? La règle dit 1,1 : il a toujours quelqu'un." }
      ],
      preuve: { lang: "uml", file: [
        { dit: "Josette dépose un vœu", relie: ["Client Josette", "Voeu a"] },
        { dit: "Josette en dépose un autre", relie: ["Client Josette", "Voeu b"] },
        { dit: "un huissier dépose aussi le premier", relie: ["Client huissier", "Voeu a"], non: true },
        { dit: "un curieux, sans aucun vœu", sans: ["Client curieux", "Voeu"] },
        { dit: "un vœu que personne n'a déposé", sans: ["Voeu c", "Client"], non: true }
      ] },
      indices: [
        "En Merise, <code>0,n</code> est contre <code>CLIENT</code>. En UML, il compte les vœux : où va-t-il ?",
        "Le <code>1,1</code> devient un simple 1, et il change de côté, lui aussi.",
        "L'étoile finit contre <code>Voeu</code>."
      ],
      reussite: "Un vœu a toujours quelqu'un derrière lui. Exactement un. « Toujours ? » demande Tison. Toujours, dit le plan. Mme Decolle le regarde longtemps, et elle ne dit rien."
    }
  ],
  fin: "Le soir, douze portes, douze gardiens. Tu laves quatre tasses. Et sur ta feuille, demain matin, il y aura deux petits bonshommes. Blindé hausse ses épaules à charnières : « Des ronds et des traits. C'est de la notation. »",
  acquis: "Tu sais lire une multiplicité, et la faire passer de Merise à UML.",
  suite: "Six cent quarante tiroirs, malgré les douze gardiens. « Aucun n'a rien vu ? — Si, dit Blindé. Tout. Il n'y avait rien à signaler. » Pour demain, il te promet la liste de tous ceux qui entrent dans la banque. Il en a pour la nuit : il la fait par ordre de prénom."
};
