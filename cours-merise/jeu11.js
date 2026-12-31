/* Leçon 11 — « Ça vient d'en haut », épisode 11 : exclusion, totalité, partition, et la contrainte d'intégrité fonctionnelle.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "Huit bras, une seule tête",
  decor: "cases-kraken",
  decorFin: "cases-eternuement",
  avant: "Le Basilic a remis un 1 à la place de ton 0 : ici, chacun a un chef, sans exception. La fiche de l'employée n° 1 a été refusée.",
  debut: "Samedi. Dixième étage. Le Kraken traite huit dossiers à la fois, un par bras. L'ennui, c'est que ses bras ne se parlent pas. Le troisième vient de donner une tente à Onyx, la chouette. Au même moment, le septième lui a donné une branche. Elle n'avait rien demandé.",
  but: "Écrire les règles qui ne tiennent pas dans une cardinalité.",
  etapes: [
    {
      type: "ecrire",
      recit: "Chaque patte prise à part est juste. C'est ensemble qu'elles font n'importe quoi. « Il me faudrait des règles entre les bras », dit le Kraken, en repêchant son stylo.",
      demande: "Pour chaque règle : X, exclusion ; T, totalité ; P, partition.",
      montre: ["# 1  une tente, ou une branche,", "#    jamais les deux", "# 2  un hibou, ou une adresse,", "#    au moins l'un des deux", "# 3  acceptée, ou refusée :", "#    exactement l'une des deux"],
      reponses: ["XTP", "X T P", "X, T, P"],
      faux: [
        { t: "XPT", non: "On peut avoir un hibou <em>et</em> une adresse. C'est même plus prudent, avec ce hibou-là." },
        { t: "PTX", non: "Ni tente, ni branche ? C'est permis : il y a les étoiles." }
      ],
      preuve: { lang: "python", dans: ["import re", "sens = [(\"jamais les deux\", \"X\"), (\"au moins\", \"T\"), (\"exactement\", \"P\")]", "regles = [\" \".join(r.replace(\"#\", \" \").split()) for r in re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]]", "print(\"\".join(next(lettre for mots, lettre in sens if mots in r) for r in regles))"], sortie: "XTP" },
      indices: [
        "Exclusion : au plus une. Totalité : au moins une.",
        "Partition : les deux règles à la fois. Une, et une seule.",
        "Cherche les mots « jamais », « au moins », « exactement »."
      ],
      reussite: "Trois lettres, sur trois étiquettes imperméables. Le troisième bras et le septième se regardent, si l'on peut dire. C'est la première fois qu'ils se rencontrent. Ils se serrent la ventouse.",
      trouve: "X : au plus une. T : au moins une. X et T, la partition : exactement une."
    },
    {
      type: "toucher",
      recit: "Le premier bras donne le bureau 12, à dix heures, à un troll. Le cinquième bras donne le bureau 12, à dix heures, à une fée. À dix heures, au bureau 12, il y a eu du bruit.",
      demande: "Quelle CIF l'aurait empêché ?",
      choix: [
        { t: "<code>(BUREAU) --> CREATURE</code>", non: "Un bureau, une seule créature, pour toujours. Elle va finir par y mettre des rideaux." },
        { t: "<code>(BUREAU, HEURE) --> CREATURE</code>", oui: true },
        { t: "<code>(HEURE) --> BUREAU</code>", non: "À dix heures, un seul bureau ouvert dans toute la tour. C'est le cas le dimanche." },
        { t: "<code>(CREATURE) --> HEURE</code>", non: "Une seule heure dans toute sa vie. Il ne faudra pas la rater." }
      ],
      indices: [
        "À gauche de la flèche : ce qu'on connaît. À droite : ce qui est alors fixé.",
        "Le bureau seul ne suffit pas à savoir qui l'on y trouve.",
        "Dis-le à voix haute : « connaissant le bureau <em>et</em>… »"
      ],
      reussite: "Connaissant le bureau et l'heure, on sait qui s'y trouve : une personne, ou personne. Le premier bras s'excuse auprès du cinquième. Le troll et la fée, eux, prennent le thé.",
      trouve: "CIF : ces valeurs-là, ensemble, en déterminent une autre, et une seule."
    },
    {
      type: "toucher", code: true,
      recit: "Retour à la chouette. Une tente, ou une branche, mais jamais les deux. Et Flamberge, lui, dort à la belle étoile. C'est permis : il y tient, et il ronfle.",
      demande: "Quelle contrainte, entre les deux bulles ?",
      montre: ["CREATURE 0,1 --( CAMPER )-- 0,n TENTE", "CREATURE 0,1 --( PERCHER )-- 0,n BRANCHE", "( CAMPER ) @ ( PERCHER )"],
      choix: [
        { t: "T", non: "Au moins l'un des deux : Flamberge devrait se percher. Personne ne veut voir cela." },
        { t: "X", oui: true },
        { t: "X,T", non: "Exactement l'un des deux. Et la belle étoile, alors ?" }
      ],
      preuve: { lang: "merise", file: [
        { dit: "Onyx se perche sur la branche 3", dans: "PERCHER", CREATURE: "Onyx", BRANCHE: 3 },
        { dit: "Onyx campe aussi, dans la tente 9", dans: "CAMPER", CREATURE: "Onyx", TENTE: 9, non: true },
        { dit: "Gaspard campe dans la tente 4", dans: "CAMPER", CREATURE: "Gaspard", TENTE: 4 },
        { dit: "Flamberge dort à la belle étoile", sans: ["CAMPER", "PERCHER"], CREATURE: "Flamberge" }
      ] },
      indices: [
        "Peut-on avoir les deux ? Peut-on n'en avoir aucun ?",
        "« Jamais les deux », c'est une lettre. « Au moins un », c'en est une autre.",
        "Ici, une seule des deux règles s'applique."
      ],
      reussite: "Le septième bras garde la branche, le troisième reprend la tente. Onyx, qui n'a pas bougé, tourne la tête d'un tour complet. C'est sa façon de dire merci.",
      trouve: "Une contrainte se pose entre deux associations, sur l'entité qu'elles partagent."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le huitième bras tient un papier très ancien, tout mou. L'écriture est ronde. <em>Toute demande reçoit une réponse : elle est acceptée, ou elle est refusée.</em> « C'est au règlement, dit le Kraken. Depuis toujours. »",
      demande: "Écris cette règle entre les deux associations, sur une ligne, avec ses deux lettres.",
      montre: ["BUREAU 0,n --( ACCEPTER )-- 0,1 DEMANDE", "BUREAU 0,n --( REFUSER )-- 0,1 DEMANDE", "@"],
      reponses: ["( ACCEPTER ) X,T ( REFUSER )", "( REFUSER ) X,T ( ACCEPTER )"],
      faux: [
        { t: "( ACCEPTER ) X ( REFUSER )", non: "Jamais les deux, d'accord. Mais on aurait le droit de ne pas répondre du tout." },
        { t: "( ACCEPTER ) T ( REFUSER )", non: "On répond toujours. Quelquefois oui <em>et</em> non, dans la même enveloppe." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "le bureau 12 accepte la demande 1", dans: "ACCEPTER", BUREAU: 12, DEMANDE: 1 },
        { dit: "le bureau 3 la refuse", dans: "REFUSER", BUREAU: 3, DEMANDE: 1, non: true },
        { dit: "le bureau 3 refuse la demande 2", dans: "REFUSER", BUREAU: 3, DEMANDE: 2 },
        { dit: "la demande 412, posée là il y a sept ans", sans: ["ACCEPTER", "REFUSER"], DEMANDE: 412, non: true }
      ] },
      indices: [
        "La forme est celle de la ligne d'avant : bulle, lettres, bulle.",
        "« Acceptée, ou refusée » : pas les deux. Et « toute demande » : pas aucune.",
        "Deux lettres, séparées par une virgule."
      ],
      reussite: "Le modèle devient rouge, d'un seul coup. Quatre cent douze demandes, ni acceptées, ni refusées. « Elles sont en règle ? » demande Tison. Huit bras se grattent la même tête. Aucun n'avait regardé."
    }
  ],
  fin: "Dans l'escalier, les pas, là-haut, s'arrêtent avec nous. Tison a une idée : il éternue. On attend. Trois secondes plus tard, au-dessus, quelqu'un éternue. « À tes souhaits ! crie Tison. — À tes souhaits ! » répond la voix. Elle est enrhumée. Exactement comme lui.",
  acquis: "Tu sais écrire une règle entre deux associations : X, T, ou les deux.",
  suite: "Demain, c'est Pâques. La tour sera fermée. Enfin, presque : au onzième, c'est le jour le plus chargé de l'année. C'est l'étage du budget. Et le budget, depuis toujours, c'est la Poule aux œufs d'or."
};
