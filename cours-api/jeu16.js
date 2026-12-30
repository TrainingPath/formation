/* Leçon 16 — « La Tour des choses perdues », épisode 16 : les trois morceaux d'un JWT, ce qu'on y lit, ce que prouve le sceau, et le renouvellement.
   Les jetons sont de vrais JWT, signés en HMAC-SHA256. Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Le badge qui sent la colle",
  decor: "maison-3",
  avant: "Pour écrire au registre de la Maison, il faut maintenant montrer un badge. Le commis de Maître Cachet, qui aime beaucoup l'ordre, en voudrait un de chef. Il n'en existe pas. Il vient d'en arriver un, sous la porte.",
  serveur: {
    hote: "maison.valbraise.example", enveloppe: true, erreurs: true,
    tables: { objets: [{ id: 5, quoi: "une ombrelle", trouve: false }] },
    jetons: { "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOjMxLCJyb2xlIjoibWVtYnJlIn0.PJ8GuRbRQLv_-71kDXMoCxvcRAP2I9EypgFH54y1uiA": { sub: 31, role: "membre" } },
    renouveler: { "nuage-7": { access: "mouette-43" } },
    acces: { "PATCH /objets": ["membre", "chef"] }
  },
  debut: "Un badge, ici, c'est une longue bande de papier, en trois morceaux séparés par des points. Un JWT, dit le facteur, qui prononce « jott » et n'explique pas pourquoi. Tison étale les deux sur le comptoir : le vrai badge du commis, et celui qui est passé sous la porte. De loin, ce sont les mêmes.",
  but: "Prouve que le badge est faux, sans le renifler.",
  etapes: [
    {
      type: "toucher",
      recit: "Le premier morceau dit comment c'est signé. Le dernier, c'est le sceau. Entre les deux, il y a ce qui compte : qui l'on est, et ce qu'on fait ici.",
      demande: "Où lit-on le rôle du commis ?",
      montre: ["eyJhbGciOiJIUzI1NiJ9", ".eyJzdWIiOjMxLCJyb2xlIjoibWVtYnJlIn0", ".PJ8GuRbRQLv_-71kDXMoCxvcRAP2I9EypgFH54y1uiA"],
      choix: [
        { t: "Dans le premier : le <em>header</em>", non: "Il ne dit que la façon de signer. Il est presque toujours pareil." },
        { t: "Dans le deuxième : le <em>payload</em>", oui: true },
        { t: "Dans le troisième : la signature", non: "Elle ne raconte rien. Elle garantit." }
      ],
      preuve: { lang: "python", sortie: "{\"sub\":31,\"role\":\"membre\"}", dans: ["import base64", "jeton = '''", "@", "'''.replace('\\n', '')", "milieu = jeton.split('.')[1]", "print(base64.urlsafe_b64decode(milieu + '=' * (-len(milieu) % 4)).decode())"] },
      indices: [
        "Comment, quoi, sceau.",
        "Le <em>quoi</em> est au milieu.",
        "Entre les deux points."
      ],
      reussite: "Numéro 31, membre. Le facteur le lit sans lunettes, en suivant du doigt. « On s'habitue », dit-il.",
      trouve: "Un JWT : <em>header</em>, <em>payload</em>, signature, séparés par des points."
    },
    {
      type: "toucher",
      recit: "Tison n'a pas eu besoin du facteur. Une ligne de Python, et le morceau du milieu s'est mis à parler. Il est très impressionné par lui-même. Il voulait justement y noter le code de la réserve à biscuits.",
      demande: "Bonne idée ?",
      montre: ["import base64", "print(base64.urlsafe_b64decode(\"eyJzdWIiOjMxLCJyb2xlIjoibWVtYnJlIn0=\").decode())"],
      choix: [
        { t: "Oui : c'est illisible, personne ne devinera", non: "Il vient de le lire en une ligne. Tout le monde peut en faire autant." },
        { t: "Oui, à condition que le sceau soit bien collé", non: "Le sceau empêche de <em>changer</em>. Il n'empêche pas de lire." },
        { t: "Non : c'est encodé, pas chiffré. Tout le monde peut le lire", oui: true }
      ],
      preuve: { lang: "python", sortie: "{\"sub\":31,\"role\":\"membre\"}" },
      indices: [
        "A-t-il eu besoin d'une clé ?",
        "Non. D'une ligne.",
        "Un secret qu'on lit en une ligne n'en est pas un."
      ],
      reussite: "Tison relit son brouillon, puis le mange. Le code de la réserve n'est donc plus écrit nulle part. Il faudra enfoncer la porte.",
      trouve: "Le <em>payload</em> est lisible par tous : jamais de secret dedans."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le badge de la porte, maintenant. Au milieu, <code>\"role\": \"chef\"</code>. Le sceau, lui, est recopié du vrai badge, au signe près. Quelqu'un l'essaie, pour voir.",
      demande: "Quel code répond la Maison ?",
      montre: ["PATCH /objets/5", "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOjMxLCJyb2xlIjoiY2hlZiJ9.PJ8GuRbRQLv_-71kDXMoCxvcRAP2I9EypgFH54y1uiA", "", "{ \"trouve\": true }"],
      reponses: ["401"],
      faux: [
        { t: "200", non: "Il aurait suffi de découper et de coller ? Alors, un sceau ne servirait à rien." },
        { t: "403", non: "Pour lui dire non, il faudrait d'abord croire que c'est bien lui. Or, on ne croit plus rien de ce papier." }
      ],
      preuve: { lang: "http", voir: "codes" },
      indices: [
        "Le sceau est calculé à partir de ce qu'il y a devant lui.",
        "On a changé ce qu'il y a devant.",
        "Il ne correspond plus. Ce papier ne prouve donc plus rien."
      ],
      reussite: "Le sceau garantit <em>ce texte-là</em>, pas un autre. Un mot changé, et il est cassé. Pour en refaire un, il faudrait le secret de la Maison. « Je préférais la colle », dit Tison.",
      trouve: "La signature dépend du contenu et d'une clé secrète. Un mot changé : 401."
    },
    {
      type: "toucher",
      recit: "Et celui d'Aglaé, refusé lui aussi, alors que son sceau est parfait ? Au milieu : <code>\"exp\": 1800000000</code>. C'est un nombre de secondes, compté depuis 1970. Cela tombait hier matin, à neuf heures.",
      demande: "Pourquoi un badge ne dure-t-il pas toujours ?",
      choix: [
        { t: "Pour vendre plus de papier", non: "Cela, c'est l'idée de Maître Cachet pour les timbres." },
        { t: "Parce que le sceau sèche et finit par tomber", non: "Il est parfait, son sceau. Il le restera cent ans." },
        { t: "Parce qu'un badge volé marche tant qu'il n'a pas expiré", oui: true }
      ],
      indices: [
        "Qui le porte est cru.",
        "Et la Maison ne tient pas de liste des badges perdus.",
        "Alors, on limite les dégâts."
      ],
      reussite: "Un quart d'heure, une heure, pas plus. « Et je dois redonner mon mot de passe toutes les heures ? » s'inquiète Aglaé. Non. Il y a un second jeton, qui ne sert qu'à cela.",
      trouve: "<code>exp</code> : la fin du jeton. On en garde un court pour agir, un long pour en demander un autre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le second jeton d'Aglaé, le long, s'appelle <code>nuage-7</code>. Elle le garde au fond d'un tiroir, et ne le montre qu'à une seule adresse : <code>/auth/refresh</code>. Le champ porte le nom anglais du jeton long.",
      demande: "Demande pour elle un badge neuf, sans son mot de passe.",
      reponses: ["POST /auth/refresh\n\n{ \"refresh\": \"nuage-7\" }"],
      faux: [
        { t: "GET /auth/refresh\n\n{ \"refresh\": \"nuage-7\" }", non: "405. On ne lit rien : on demande qu'un badge soit fabriqué." },
        { t: "POST /auth/refresh?refresh=nuage-7", non: "Il est dans l'adresse. Donc dans tous les cahiers. Donc, il est perdu." },
        { t: "POST /auth/login\n\n{ \"refresh\": \"nuage-7\" }", non: "Cette porte-là veut un mot de passe. Ce n'est pas la bonne." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "La même forme que pour se connecter.",
        "Un POST, vers l'adresse du récit, avec un corps.",
        "Un seul champ : <code>refresh</code>."
      ],
      reussite: "Un badge tout neuf, <code>mouette-43</code>, bon pour une heure. Le nuage retourne au fond de son tiroir. Tison lui a mis une petite couverture."
    }
  ],
  fin: "« Comment avez-vous su ? » demande le commis. On lui montre : un seul mot changé, et le sceau ne tient plus. Pour en faire un autre, il faudrait le secret de la Maison. « Et si je le trouve ? » dit-il, songeur. Tison s'est assis sur le coffre. Il y dort, depuis. On lui apporte ses repas.",
  acquis: "Tu sais ce qu'il y a dans un JWT, ce qu'il prouve, et ce qu'il ne cache pas.",
  suite: "Le lendemain, un autre badge se présente. Celui-là est vrai. Le sceau tient. C'est écrit au milieu, en toutes lettres. Numéro 2, membre. Il a attendu son tour dans la file, comme tout le monde. Il enlève son chapeau, et pose sur le comptoir un gant violet."
};
