/* Leçon 11 — « La Tour des choses perdues », épisode 11 : ce qui appartient à une ressource, et ce qui en relie deux.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Ceux qui ont vu",
  decor: "maison-3",
  decorFin: "souvenir",
  avant: "La Maison des Choses Retrouvées reçoit de plus en plus de monde, et la tour de moins en moins de lettres. Dans le registre, vous avez recopié la toute première fiche de la tour : « une petite dragonne », perdue il y a cent ans par quelqu'un qui a effacé son nom.",
  serveur: {
    hote: "maison.valbraise.example", enveloppe: true,
    tables: {
      objets: [{ id: 1, quoi: "une petite dragonne", trouve: false }],
      personnes: [{ id: 12, nom: "Le facteur", age: 70 }, { id: 107, nom: "Honorine", age: 107 }],
      recherches: [{ id: 12, objet: 3, personne: 40, statut: "en_cours" }, { id: 41, objet: 9, personne: 12, statut: "en_cours" }, { id: 42, objet: 5, personne: 12, statut: "terminee" }],
      temoins: [{ id: 1, objet: 1, personne: 107, certitude: 3, recit: "Un gant violet, trop grand pour lui." }, { id: 2, objet: 1, personne: 107, certitude: 5, recit: "Un petit garçon est entré avec elle. Il est ressorti tout seul." }, { id: 3, objet: 1, personne: 107, certitude: 4, recit: "Il pouvait avoir six ans." }]
    },
    sous: { temoins: ["objets", "objet"] }
  },
  debut: "Elle s'appelle Honorine. Elle a cent sept ans, une canne, et elle refuse de s'asseoir. « Assise, je m'endors. » Son doigt est posé sur la fiche numéro 1, celle que vous avez recopiée de la tour, sans trop savoir pourquoi. La petite dragonne. « Elle, dit Honorine, je l'ai vue. »",
  but: "Écoute Honorine, et range bien ce qu'elle raconte.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Un témoignage ! Vous n'en aviez jamais reçu. Où le ranger ? Tout seul dans un tiroir, il ne veut rien dire : c'est le témoin <em>de cette fiche-là</em>.",
      demande: "À quelle adresse l'écrire ?",
      montre: ["@", "", "{ \"personne\": 107, \"certitude\": 5, \"recit\": \"Je l'ai vue entrer dans la tour.\" }"],
      choix: [
        { t: "POST /temoins", non: "Témoin de quoi ? Dans un tiroir à part, on ne saurait plus." },
        { t: "POST /objets/1/temoins", oui: true },
        { t: "PATCH /objets/1", non: "La fiche de la dragonne raconterait la vie d'Honorine. Et le jour où il viendra un deuxième témoin ?" }
      ],
      preuve: { lang: "http", serveur: { tables: { objets: [{ id: 1, quoi: "une petite dragonne", trouve: false }], temoins: [] } }, codes: "201" },
      indices: [
        "Un témoin appartient à un objet, et à un seul.",
        "Son adresse commence donc par celle de l'objet.",
        "La pile, le numéro, puis la petite pile qui est dessous."
      ],
      reussite: "« Et <code>\"objet\": 1</code>, on ne l'écrit pas ? » demande Tison. Pas la peine : c'est dans l'adresse. La Maison l'ajoute elle-même.",
      trouve: "Ce qui appartient à une chose se range sous elle : sa pile, son numéro, puis la petite pile."
    },
    {
      type: "toucher", code: true,
      recit: "« Et moi, vous m'avez notée où ? » demande-t-elle. Dans le témoignage, il y a seulement <code>\"personne\": 107</code>. Tison a déjà préparé une adresse. Elle fait le tour du comptoir.",
      demande: "Où lire la fiche d'Honorine ?",
      montre: ["@"],
      choix: [
        { t: "GET /objets/1/temoins/1/personne", non: "On part d'une dragonne, et l'on arrive à une vieille dame. Trop profond : personne ne s'y retrouvera." },
        { t: "GET /personnes?temoin=1", non: "400. Les personnes n'ont pas de champ qui s'appelle ainsi." },
        { t: "GET /personnes/107", oui: true }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "Honorine existe aussi sans la dragonne.",
        "Elle a donc une adresse à elle.",
        "Sa pile, et son numéro."
      ],
      reussite: "« Cent sept, comme mon âge. C'est pratique, tant que je ne vieillis pas. » Tison enroule son adresse et la mange. Elle était vraiment très longue.",
      trouve: "Deux étages au plus. Ensuite, on repart de l'adresse propre de la chose."
    },
    {
      type: "toucher", code: true,
      recit: "Le facteur passe la tête : « Il m'en reste, des choses à retrouver ? » Il porte le numéro 12. Une recherche relie une personne et un objet. Elle n'appartient ni à l'un, ni à l'autre.",
      demande: "Comment lister ses recherches en cours ?",
      montre: ["@"],
      choix: [
        { t: "GET /recherches/12", non: "C'est la recherche <em>numéro 12</em>. Celle de quelqu'un d'autre." },
        { t: "GET /recherches?personne=12&statut=en_cours", oui: true },
        { t: "GET /objets/12/recherches", non: "404. Douze, c'est lui, pas un objet. Il se sent un peu vexé." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "Les recherches ont leur pile à elles, tout devant.",
        "On n'en veut qu'une partie.",
        "Deux conditions, comme pour les parapluies rouges."
      ],
      reussite: "Une seule. L'objet 9. « Je sais ce que c'est », dit le facteur, trop vite. Il ne dit pas quoi. Il regarde vers la mer.",
      trouve: "Un simple lien entre deux choses : une pile à part, et des filtres."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Honorine a parlé longtemps, debout. Vous avez tout noté, phrase après phrase, chacune avec sa certitude, de 1 à 5. Elle s'est endormie sur sa canne. Il faut relire.",
      demande: "Demande tous les témoins de la fiche 1, du plus sûr au moins sûr.",
      reponses: ["GET /objets/1/temoins?tri=-certitude"],
      faux: [
        { t: "GET /objets/1/temoins", non: "Tout y est, mais dans l'ordre où elle s'en est souvenue. Commence par ce dont elle est sûre." },
        { t: "GET /objets/1/temoins?tri=certitude", non: "Du moins sûr au plus sûr. Il manque le petit signe qui renverse." },
        { t: "GET /temoins?objet=1&tri=-certitude", non: "404. Ici, les témoins ne vivent pas tout seuls : ils sont sous leur fiche." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "La même adresse que pour écrire, avec le verbe qui lit.",
        "Puis un tri, sur le champ <code>certitude</code>.",
        "Avec le petit signe devant, pour aller du plus grand au plus petit."
      ],
      reussite: "Trois phrases. Tu les lis à voix basse, pour ne pas la réveiller. À la première, Tison s'arrête de mâcher. À la deuxième, le facteur pose sa sacoche. À la troisième, plus personne ne bouge."
    }
  ],
  fin: "« Il y avait une porte, à l'époque, dit Honorine, sans ouvrir les yeux. Quand il est ressorti, il pleurait. On ne pose pas de questions à un enfant qui pleure. Alors, personne n'en a posé. Pendant cent ans. » De l'autre côté de la place, une fenêtre est allumée. « Il a gardé le gant », dit-elle.",
  acquis: "Tu sais exprimer un lien : une sous-ressource, ou un numéro et des filtres.",
  suite: "Personne ne prononce le nom. Au comptoir, un client s'énerve : sa déclaration vient d'être refusée pour la troisième fois, et le papier ne dit pas pourquoi. « C'est bien la peine ! Je retourne à la tour ! » La clochette tinte. Une lettre de plus, là-haut."
};
