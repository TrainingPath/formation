/* Leçon 13 — « La Tour des choses perdues », épisode 13 : ce qui casse et ce qui ne casse pas, /v1 et /v2, Deprecation, Sunset, 410.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Mille formulaires de la mairie",
  decor: "maison-6",
  decorFin: "tour-12",
  avant: "Dans la tour, Repartie a grandi jusqu'à prendre toute la place : la queue au premier, la tête au septième. À la Maison des Choses Retrouvées, on refuse poliment, on explique, et l'on a maintenant des habitués.",
  serveur: {
    hote: "maison.valbraise.example", enveloppe: true, erreurs: true,
    tables: { objets: [{ id: 5, quoi: "une ombrelle", lieu: "le kiosque" }] },
    versions: { v1: { entetes: { Deprecation: "true", Sunset: "Sun, 31 Jan 2027 00:00:00 GMT" } }, v2: { renomme: { lieu: "lieu_perdu" } } }
  },
  debut: "Mille formulaires, imprimés par la mairie. Ils lisent le champ <code>lieu</code>, et rien d'autre. Or <code>lieu</code> ne suffit plus : est-ce l'endroit où l'on a perdu, ou celui où l'on a retrouvé ? Il faudrait deux mots. « Changeons ! » dit Tison. Le facteur lui montre la caisse.",
  but: "Change la Maison sans perdre un seul habitué.",
  etapes: [
    {
      type: "toucher",
      recit: "Tison a fait la liste de tout ce qu'il voudrait changer. Le facteur la lit, un formulaire à la main. « Celui-là, il faudrait mille fois le même coup de gomme. »",
      demande: "Lequel de ces changements casse les formulaires ?",
      choix: [
        { t: "Ajouter un champ facultatif, <code>couleur</code>", non: "Ils ne le lisent pas. Ils ne s'apercevront même pas qu'il est là." },
        { t: "Renommer <code>lieu</code> en <code>lieu_perdu</code>", oui: true },
        { t: "Ouvrir une nouvelle adresse, <code>/horaires</code>", non: "Personne ne la connaît encore : elle ne gêne personne." }
      ],
      indices: [
        "Un formulaire cherche un mot précis, et s'arrête s'il ne le trouve pas.",
        "Ajouter ne retire rien.",
        "Un seul fait disparaître quelque chose."
      ],
      reussite: "« Une adresse, c'est une promesse », dit le facteur. On peut toujours en ajouter. On ne peut pas en reprendre une sans prévenir.",
      trouve: "Ajouter ne casse rien. Renommer, retirer, changer un type, rendre obligatoire : cela casse."
    },
    {
      type: "toucher", code: true,
      recit: "Alors, on garde les deux façons à la fois. Une porte pour les anciens, une porte pour les nouveaux, avec un grand numéro peint dessus. Derrière, c'est la même fiche.",
      demande: "Un formulaire de la mairie veut lire <code>lieu</code>. Quelle adresse lui donner ?",
      montre: ["GET @"],
      choix: [
        { t: "/v2/objets/5", non: "Là, le champ s'appelle déjà <code>lieu_perdu</code>. Le formulaire reste blanc." },
        { t: "/v1/objets/5", oui: true },
        { t: "/objets/5", non: "404. Quelle porte ? Il aurait fallu mettre un numéro dès le premier jour." },
        { t: "/v1.1/objets/5", non: "404. On ne numérote que les grands changements. Les petits ne dérangent personne." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "Les formulaires sont anciens.",
        "Ils ont besoin de l'ancien contrat.",
        "La toute première version."
      ],
      reussite: "Les mille formulaires passent par la porte numéro un sans s'apercevoir de rien. Derrière, Tison a déjà rangé la baignoire autrement.",
      trouve: "La version majeure est dans le chemin : <code>/v1</code> garde l'ancien contrat, <code>/v2</code> porte le nouveau."
    },
    {
      type: "ordonner",
      recit: "Un jour, il faudra bien fermer la première porte. « La nuit, sans rien dire », propose Tison. Le facteur secoue la tête. On ne ferme pas une adresse comme on ferme un robinet.",
      demande: "Dans quel ordre retire-t-on une version ?",
      morceaux: [
        "Annoncer la date, longtemps à l'avance",
        "Marquer chacune de ses réponses : Deprecation, Sunset",
        "Regarder qui l'utilise encore, et aller les voir",
        "Fermer, à la date dite"
      ],
      indices: [
        "On prévient avant de faire quoi que ce soit.",
        "On ne ferme qu'à la toute fin.",
        "Entre les deux, on marque, puis on observe."
      ],
      reussite: "« Et après, que répond la porte fermée ? » demande Tison. 410. Pas « je ne connais pas ». Plutôt : « il y avait quelqu'un, ici. Il n'y a plus personne ».",
      trouve: "Retirer une version : annoncer, marquer, observer, couper. Ensuite : 410, a existé, n'existe plus."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Voilà, la première version est marquée. La date de fermeture voyage en haut de chacune de ses réponses, là où personne ne regarde. Sauf toi.",
      demande: "Lis la fiche 5 par l'ancienne porte, puis par la nouvelle : deux lettres, séparées par <code>###</code>.",
      reponses: ["GET /v1/objets/5\n###\nGET /v2/objets/5"],
      faux: [
        { t: "GET /v2/objets/5\n###\nGET /v1/objets/5", non: "Les deux y sont, dans l'autre sens. L'ancienne d'abord." },
        { t: "GET /objets/5/v1\n###\nGET /objets/5/v2", non: "404. Le numéro de la porte se lit en entrant, pas au fond du couloir." },
        { t: "GET /v1/objets/5", non: "Il manque la nouvelle. C'est en les comparant qu'on voit la différence." }
      ],
      preuve: { lang: "http", codes: "200 200" },
      indices: [
        "Deux fois la même fiche.",
        "Seul change le début du chemin.",
        "Un petit <em>v</em>, puis le numéro."
      ],
      reussite: "En haut de la première : <code>Sunset</code>, et une date. « Coucher de soleil, traduit le facteur. C'est joli, pour une fermeture. » Il réfléchit. « On pourrait en mettre un à la tour. »"
    }
  ],
  fin: "Vous avez collé des affiches toute la nuit. « <em>La tour fermera le 31 janvier. Pour toute question : la Maison, sur la place.</em> » Au matin, plus une seule. On les a décollées avec soin, sans les déchirer, et posées en pile devant votre porte. Dessus, un mot, pas signé. « Et si elle ne voulait pas ? »",
  acquis: "Tu sais faire évoluer une API sans casser ceux qui l'utilisent, et retirer une version proprement.",
  suite: "Tu relis ce mot toute la matinée. C'est une vraie question. Elle ne parle jamais la première : elle ne dira donc jamais rien d'elle-même. Il faut le lui demander. Mais à quelle adresse ? « Une tour pareille, dit Tison, ça doit bien avoir un plan. »"
};
