/* Leçon 9 — « La Tour des choses perdues », épisode 9 : créer, lire, remplacer, effacer, et ce que l'on répond à chaque fois.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Quatre gestes, du matin au soir",
  decor: "maison-0",
  decorFin: "maison-3",
  avant: "Pour libérer Repartie, la dragonne de la tour, il faut que plus personne n'ait besoin de lui écrire. Vous avez dessiné une maison sur une nappe : la Maison des Choses Retrouvées. Elle ouvre ce matin.",
  serveur: {
    hote: "maison.valbraise.example", enveloppe: true,
    tables: { objets: [
      { id: 8, quoi: "un chapeau", couleur: "gris", lieu: "le kiosque" },
      { id: 28, quoi: "une canne", couleur: "noire", lieu: "la gare" }
    ] },
    regles: { objets: { quoi: { requis: true, texte: true }, couleur: { requis: true, texte: true }, lieu: { requis: true, texte: true } } }
  },
  debut: "Huit heures. La clochette, le comptoir, quatre tiroirs. Personne. Huit heures dix, personne. À huit heures onze, une dame pousse la porte, mouillée jusqu'aux os. « C'est ici, la tour ? — C'est mieux, dit Tison, qui a mis une cravate. Ici, on voit à qui l'on parle. »",
  but: "Tiens le comptoir toute une journée.",
  etapes: [
    {
      type: "toucher",
      recit: "Maintenant, c'est toi qui réponds. La dame demande l'objet 999. Tu ouvres le tiroir. Il n'y a pas d'objet 999. Elle attend, elle goutte sur le tapis.",
      demande: "Que faut-il lui répondre ?",
      montre: ["GET /objets/999"],
      choix: [
        { t: "200, avec un papier blanc", non: "« Tout va bien, voici rien. » Elle repartirait contente, et sans rien." },
        { t: "500", non: "Cela voudrait dire que <em>toi</em>, tu es en panne. Tu vas très bien." },
        { t: "404", oui: true }
      ],
      preuve: { lang: "http", voir: "codes" },
      indices: [
        "Est-ce sa faute, la tienne, ou celle de personne ?",
        "Il n'y a rien à cette adresse.",
        "Un nombre qui commence par 4."
      ],
      reussite: "« Au moins, ici, on me le dit en face. » Elle regarde son papier, le retourne. C'était l'objet 666, à l'envers. On trouve très bien, l'objet 666.",
      trouve: "Lire : 200 et la fiche, ou 404 s'il n'y a rien. Jamais un 200 vide."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Un monsieur a trouvé un parapluie rose. On l'inscrit : la Maison choisit elle-même le numéro, celui d'après, et répond 201. La dernière fiche du tiroir portait le numéro 28.",
      demande: "Dans la réponse, que dira l'en-tête <code>Location</code> ?",
      montre: ["POST /objets", "", "{ \"quoi\": \"un parapluie\", \"couleur\": \"rose\", \"lieu\": \"la mairie\" }"],
      reponses: ["/objets/29"],
      faux: [
        { t: "/objets", non: "La pile entière. Le monsieur voudrait retrouver <em>son</em> parapluie." },
        { t: "/objets/28", non: "C'est la canne noire. Elle serait surprise." },
        { t: "29", non: "C'est le numéro. <code>Location</code> donne l'adresse, pour qu'on n'ait plus qu'à y aller." }
      ],
      preuve: { lang: "http", voir: "Location" },
      indices: [
        "L'adresse d'une seule fiche : la pile, puis son numéro.",
        "Le numéro qui suit le dernier.",
        "Vingt-huit et un."
      ],
      reussite: "Le monsieur emporte l'adresse, pliée en quatre dans sa poche. Il est venu trois fois dans la journée vérifier que son parapluie s'y trouvait. Il s'y trouvait.",
      trouve: "Créer : 201, l'en-tête <code>Location</code> avec la nouvelle adresse, et la fiche dans le corps."
    },
    {
      type: "toucher", code: true,
      recit: "La canne noire de la gare est rouge. On s'est trompé sur toute la ligne, il faut récrire la fiche 28 en entier, avec PUT. Tison tient la gomme.",
      demande: "Quel corps envoyer ?",
      montre: ["PUT /objets/28", "", "@"],
      choix: [
        { t: "{ \"couleur\": \"rouge\" }", non: "Refusé : une fiche <em>entière</em>, c'est tous les champs. Où est la canne ? Où est la gare ?" },
        { t: "{ \"quoi\": \"une canne\", \"couleur\": \"rouge\", \"lieu\": \"la gare\" }", oui: true },
        { t: "{ \"id\": 28 }", non: "Le numéro est déjà dans l'adresse. Il manque tout le reste." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "PUT remplace : ce qu'on oublie est perdu, ou refusé.",
        "La Maison exige trois champs.",
        "Même ceux qui n'ont pas changé."
      ],
      reussite: "Une canne, rouge, à la gare. Pour un seul champ, PATCH aurait suffi. Mais Tison avait déjà tout gommé.",
      trouve: "Corriger : PUT avec toute la fiche, ou PATCH avec ce qui change. 200."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dix-huit heures. Le chapeau gris, la fiche 8, vient d'être repris par son propriétaire. Avant de fermer, on fait les choses bien : on regarde la fiche, on la retire, puis on vérifie qu'elle n'est plus là.",
      demande: "Écris les trois lettres, séparées par une ligne <code>###</code>.",
      reponses: ["GET /objets/8\n###\nDELETE /objets/8\n###\nGET /objets/8"],
      faux: [
        { t: "DELETE /objets/8", non: "C'est fait. Mais tu n'as ni regardé avant, ni vérifié après." },
        { t: "GET /objets/8\n###\nDELETE /objets/8\n###\nDELETE /objets/8", non: "Retirer deux fois ne prouve rien de plus. Pour vérifier, on lit." },
        { t: "GET /objets/8\n###\nDELETE /objets\n###\nGET /objets/8", non: "405. Tu as failli vider tout le tiroir." }
      ],
      preuve: { lang: "http", codes: "200 204 404" },
      indices: [
        "Lire, effacer, lire.",
        "Trois fois la même adresse.",
        "Une ligne avec trois dièses entre deux lettres."
      ],
      reussite: "200, 204, 404. Il y était, c'est fait, il n'y est plus. « 204, c'est mon préféré, dit Tison en défaisant sa cravate. Il a fini, et il n'en fait pas toute une histoire. »"
    }
  ],
  fin: "Vingt-trois personnes sont passées. Vingt-trois lettres que la tour n'a pas reçues. Le soir, dans la cave du phare, le facteur pose l'oreille sur le tuyau de cuivre. Il compte entre deux réponses, comme on compte après un éclair. « Un, dit-il. Deux. » Avant, il n'y avait pas de un.",
  acquis: "Tu sais tenir une ressource entière : créer, lire, remplacer, effacer, et répondre juste.",
  suite: "Le lendemain, il se met à pleuvoir. Le surlendemain aussi. Au bout de trois jours, on ne peut plus ouvrir la porte de l'arrière-boutique. Derrière, quelque chose pousse. « Des parapluies », dit Tison, d'une voix blanche."
};
