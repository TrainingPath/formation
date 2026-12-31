/* Leçon 5 — « La Tour des choses perdues », épisode 5 : les familles de codes, 401 et 403, 400 et 422, et la ligne Allow.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Ce que disent les nombres",
  decor: "tour-24",
  decorFin: "fente-oeil",
  avant: "Le commis de Maître Cachet a voulu effacer la fiche numéro 1, « une petite dragonne ». Trois chiffres sont ressortis : 405. En ville, on croit que ce sont des numéros de dossier. Tison en fait collection.",
  serveur: {
    hote: "tour.valbraise.example", enveloppe: true,
    tables: { objets: [
      { id: 1, quoi: "une petite dragonne", trouve: false, perdu_par: null },
      { id: 6, quoi: "une couverture rouge", trouve: true, perdu_par: "Tison" }
    ] },
    seul: { "objets/1": ["GET"] },
    entetes: { Server: "Repartie" }
  },
  debut: "Elle n'a que trois chiffres pour dire ce qu'elle pense, et elle pense beaucoup. Tu as étalé un mois de réponses par terre, dans le hangar du facteur. Tison marche dessus, très concentré. « Celui-là revient tout le temps, dit-il. Et celui-là, jamais le matin. »",
  but: "Comprends ce que Repartie dit avec des nombres.",
  etapes: [
    {
      type: "toucher",
      recit: "Mardi, à l'aube, un 503. Les gens ont secoué la fente, réclamé, recommencé dix fois. Maître Cachet a fait placarder : « Vos lettres sont mal écrites. »",
      demande: "Qui a raison ?",
      choix: [
        { t: "Maître Cachet : si cela rate, c'est qu'on a mal écrit", non: "Les nombres qui commencent par 4 disent cela. Celui-là commence par un 5." },
        { t: "Les gens : leurs lettres étaient bonnes. C'est elle qui n'en peut plus", oui: true },
        { t: "Personne : 503, c'est le numéro du dossier", non: "C'est ce que la ville croit depuis cent ans." }
      ],
      indices: [
        "Regarde seulement le premier chiffre.",
        "4, c'est ta lettre. 5, c'est moi.",
        "503 : réessaie plus tard."
      ],
      reussite: "« Réessaie plus tard. » En cent ans, personne n'a compris qu'elle demandait une minute. Le facteur s'assoit sur la jetée. Ce matin-là, il ne livre rien avant midi.",
      trouve: "Premier chiffre : 2, c'est fait ; 3, va voir ailleurs ; 4, c'est ta requête ; 5, c'est moi."
    },
    {
      type: "toucher",
      recit: "Une lettre pour <em>/chambres</em>, signée de toutes ses lettres par Cachet lui-même. Retour : 403. Il l'a froissée, il l'a lissée, il l'a froissée de nouveau.",
      demande: "Que lui a-t-elle répondu ?",
      choix: [
        { t: "« Qui es-tu ? »", non: "Cela, c'est 401. Or, il avait signé." },
        { t: "« Il n'y a rien à cette adresse. »", non: "Cela, c'est 404. Ici, il y a quelque chose, et elle ne le cache pas." },
        { t: "« Je sais très bien qui tu es. Et c'est non. »", oui: true }
      ],
      indices: [
        "401 et 403 se ressemblent, et ne disent pas la même chose.",
        "L'un demande un nom. L'autre l'a déjà.",
        "Se présenter une seconde fois n'y changerait rien."
      ],
      reussite: "Elle le connaît, donc. Et elle ne veut pas. Tu glisses cette réponse-là dans une autre poche, à part. Elle est froissée de quatre façons différentes.",
      trouve: "401 : je ne sais pas qui tu es. 403 : je sais qui tu es, et tu n'as pas le droit."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison veut deviner avant d'ouvrir. Trois lettres viennent de partir : pour l'objet 999, pour une trompette mal déclarée, et pour un parapluie tout à fait correct.",
      demande: "Quels nombres vont ressortir, l'un sous l'autre ?",
      montre: ["GET /objets/999", "###", "POST /objets", "", "{ \"quoi\": \"une trompette, }", "###", "POST /objets", "", "{ \"quoi\": \"un parapluie\" }"],
      reponses: ["404\n400\n201"],
      faux: [
        { t: "404\n422\n201", non: "422, c'est une lettre bien écrite qui raconte une bêtise. La deuxième, on ne peut même pas la lire." },
        { t: "404\n400\n200", non: "Presque. Mais pour la troisième, quelque chose vient d'être créé : il y a un nombre exprès." },
        { t: "200\n400\n201", non: "Il n'y a pas d'objet 999. Répondre « tout va bien », ce serait mentir." }
      ],
      preuve: { lang: "http", voir: "codes" },
      indices: [
        "La première : personne n'habite à cette adresse.",
        "La deuxième : compte les guillemets.",
        "La troisième : bien reçue, et une fiche de plus."
      ],
      reussite: "Trois sur trois. Tison veut recommencer avec mille lettres. « Ce sont des mots, dit-il, enchanté. Elle parle ! Elle parle toute la journée, et personne n'écoute ! »",
      trouve: "404 : rien ici. 400 : illisible. 422 : lisible, mais absurde. 201 : créé. 204 : fait, rien à dire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« 405 », avait lu le commis : verbe interdit ici. Ces réponses-là ont une ligne de plus, <code>Allow</code> : la liste des verbes permis. C'est la seule fois où elle en dit plus qu'on ne lui en demande.",
      demande: "Fais-la parler : sur la fiche numéro 1, envoie un verbe qu'elle va refuser.",
      reponses: ["DELETE /objets/1", "PUT /objets/1", "PATCH /objets/1", "POST /objets/1"],
      faux: [
        { t: "GET /objets/1", non: "Lire, elle le permet. Elle montre la fiche, et elle se tait." },
        { t: "DELETE /objets", non: "Refusé, oui, mais pour la pile entière. C'est la première fiche qui t'intéresse." },
        { t: "DELETE /objets/999", non: "404 : il n'y a personne à qui parler, là-bas." }
      ],
      preuve: { lang: "http", codes: "405" },
      indices: [
        "Se tromper exprès : n'importe quel verbe, sauf celui qui lit.",
        "Celui du commis fera très bien l'affaire.",
        "Puis le chemin de la fiche numéro 1."
      ],
      reussite: "<code>Allow: GET</code>. On peut la regarder. Rien d'autre. Pas l'effacer, heureusement. Mais pas non plus écrire qu'on l'a retrouvée. Même si c'était vrai, personne ne pourrait le noter."
    }
  ],
  fin: "« Qui a décidé ça ? » demande Tison. Pas elle : elle répond, elle ne décide de rien. Alors, il y a une règle, quelque part. Écrite. Avec une signature. Et dans cette tour, tout ce qui est écrit est rangé, et tout ce qui est rangé a une adresse. Derrière la fente, quelque chose vient de briller.",
  acquis: "Tu sais lire un code de statut, et savoir à qui la faute.",
  suite: "Personne ne connaît cette adresse. Le facteur n'en a jamais entendu parler, et Cachet devient tout blanc quand on pose la question. Mais la tour nomme les choses toujours de la même façon. Avec un peu de méthode, une adresse, cela se devine."
};
