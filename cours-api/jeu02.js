/* Leçon 2 — « La Tour des choses perdues », épisode 2 : une requête et une réponse, ligne par ligne.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Le haut des réponses",
  decor: "tour-24",
  decorFin: "fente",
  avant: "À Valbraise, une tour sans porte répond, depuis cent ans, à ceux qui ont perdu quelque chose. Elle ne parle jamais la première, et oublie tout entre deux lettres. C'est toi qui portes la sacoche, maintenant.",
  serveur: {
    hote: "tour.valbraise.example",
    tables: { objets: [{ id: 6, quoi: "une couverture rouge", lieu: "la colline aux chèvres", trouve: true }] },
    prochain: { objets: 13 },
    entetes: { Server: "Repartie" }
  },
  debut: "Maître Cachet vend les timbres. Un gant violet, une moustache cirée, et une seule règle : « On lit le bas de la réponse. Le haut, c'est de la paperasse. » Toute la ville obéit. Toi, sur la jetée, tu attends que les réponses ressortent, et tu as le temps. Alors, tu lis le haut.",
  but: "Lis ce que personne ne lit.",
  etapes: [
    {
      type: "ordonner",
      recit: "D'abord, les lettres. Il y en a dans tous les sens, et la tour ne lit que celles qui sont bien rangées. Tison trie. Il a de l'encre sur la couronne.",
      demande: "Dans quel ordre se range une requête ?",
      morceaux: [
        "La ligne de requête : GET /objets/6 HTTP/1.1",
        "Les en-têtes : Host, Accept, Content-Type…",
        "Une ligne vide",
        "Le corps, s'il y en a un"
      ],
      indices: [
        "La toute première ligne résume la demande.",
        "Puis viennent les étiquettes de l'enveloppe.",
        "La ligne vide sépare l'enveloppe de ce qu'il y a dedans."
      ],
      reussite: "« Une ligne <em>vide</em>, répète Tison. Il faut écrire rien, exprès ? » Exactement. Sans elle, la tour ne sait plus où finit l'enveloppe.",
      trouve: "Une requête : la ligne de requête, les en-têtes, une ligne vide, puis le corps."
    },
    {
      type: "toucher", code: true,
      recit: "Une dame a trouvé une botte et veut la déclarer. Sa lettre est revenue : la tour a bien reçu quelque chose, mais personne ne lui a dit dans quel format c'était écrit.",
      demande: "Quel en-tête manque ?",
      montre: ["POST /objets HTTP/1.1", "Host: tour.valbraise.example", "@", "", "{ \"quoi\": \"une botte\" }"],
      choix: [
        { t: "Accept: application/json", non: "Celui-là dit ce qu'on <em>veut recevoir</em>. Il ne parle pas de ce qu'on envoie." },
        { t: "Content-Type: application/json", oui: true },
        { t: "User-Agent: une dame", non: "C'est poli de se présenter. Mais cela ne dit rien du contenu." }
      ],
      preuve: { lang: "http", codes: "201" },
      indices: [
        "L'un parle de ce qu'on envoie, l'autre de ce qu'on veut en retour.",
        "Ici, le problème, c'est ce qu'on envoie.",
        "Le <em>type</em> du <em>contenu</em>."
      ],
      reussite: "La botte est enregistrée. La dame repart en boitant : elle avait gardé l'autre. « Accept, j'accepte. Content-Type, le contenu, récite Tison. Facile. »",
      trouve: "<code>Content-Type</code> : le format de ce que j'envoie. <code>Accept</code> : le format que je veux recevoir."
    },
    {
      type: "toucher",
      recit: "Et le haut des réponses ? Il y en a toujours un. Un nombre, un format, une taille. Tout cela parle de la lettre. Sauf une ligne, que tu relis deux fois.",
      demande: "Laquelle parle de <em>celui qui répond</em> ?",
      montre: ["HTTP/1.1 200 OK", "Content-Type: application/json", "Server: quelqu-un", "", "{ \"id\": 6, \"quoi\": \"une couverture rouge\", \"lieu\": \"la colline aux chèvres\", \"trouve\": true }"],
      choix: [
        { t: "<code>HTTP/1.1 200 OK</code>", non: "La ligne de statut : elle dit comment cela s'est passé. Bien." },
        { t: "<code>Content-Type: application/json</code>", non: "Elle parle du corps : c'est du JSON." },
        { t: "<code>Server: quelqu-un</code>", oui: true }
      ],
      preuve: { lang: "http", serveur: { entetes: { Server: "quelqu-un" } }, ecran: ["GET https://tour.valbraise.example/objets/6"] },
      indices: [
        "La première dit comment cela s'est passé.",
        "La deuxième dit comment est écrit le bas.",
        "Il en reste une, et elle porte un nom."
      ],
      reussite: "<em>Server</em>, c'est la ligne où une machine écrit son nom. D'habitude, on y lit une marque, un numéro. Là : « quelqu-un ». Tison recule d'un pas.",
      trouve: "Une réponse : la ligne de statut, les en-têtes, une ligne vide, le corps."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il te faut une autre réponse. Vite, quelque chose à déclarer. Tison te tend un gant gauche, trouvé dans la sacoche. Le début de la lettre est déjà écrit.",
      demande: "Écris la suite : l'en-tête qui annonce du JSON, une ligne vide, puis le corps, avec <code>\"quoi\"</code> et <code>\"un gant gauche\"</code>.",
      montre: ["POST /objets HTTP/1.1", "Host: tour.valbraise.example", "@"],
      reponses: ["Content-Type: application/json\n\n{ \"quoi\": \"un gant gauche\" }"],
      faux: [
        { t: "Content-Type: application/json\n{ \"quoi\": \"un gant gauche\" }", non: "Le corps est collé à l'enveloppe. Il faut écrire rien, exprès, entre les deux." },
        { t: "{ \"quoi\": \"un gant gauche\" }", non: "Un corps, sans rien pour dire comment il est écrit. La dame à la botte a déjà essayé." },
        { t: "Accept: application/json\n\n{ \"quoi\": \"un gant gauche\" }", non: "Tu dis ce que tu veux recevoir. Elle, elle voudrait savoir ce que tu envoies." }
      ],
      preuve: { lang: "http", codes: "201" },
      indices: [
        "L'étiquette qui parle du contenu, pas celle qui parle du retour.",
        "Puis une ligne où il n'y a rien.",
        "Puis des accolades, avec un nom et une valeur entre guillemets doubles."
      ],
      reussite: "201 : créé. <code>Location: /objets/13</code>, c'est là qu'on retrouvera le gant. Et au milieu, une ligne que personne ne t'avait demandé de lire. <code>Server: Repartie</code>."
    }
  ],
  fin: "Repartie. Ce n'est pas un numéro. Ce n'est pas une marque. C'est un prénom. Tu le dis tout haut, devant la fente. Rien ne bouge : elle ne répond qu'aux lettres. Alors, tu restes un moment, la main sur la pierre. Elle est chaude, comme un dos.",
  acquis: "Tu sais lire et écrire une requête complète, et lire une réponse de haut en bas.",
  suite: "Le soir, une lettre te revient, barrée de rouge : 400. Tison l'avait écrite tout seul. « J'ai mis des guillemets simples, dit-il. C'est plus joli. » Il y en a neuf autres. La tour est d'une exactitude terrible. Il va falloir apprendre sa langue."
};
