/* Leçon 19 — « La Tour des choses perdues », épisode 19 : clé d'idempotence, Cache-Control, trop de requêtes, ETag et 304.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Toujours la même, à minuit",
  decor: "tour-8-nuit",
  decorFin: "cachet-minuit",
  avant: "Maître Cachet a avoué : à six ans, il a signé d'une croix le contrat qui enferme sa petite dragonne. Grâce à la Maison, la tour ne reçoit presque plus de lettres. Douze par jour, puis dix. Et chaque nuit, à minuit, une seule, toujours la même.",
  serveur: {
    hote: "tour.valbraise.example", enveloppe: true, cache: 300,
    tables: { objets: [{ id: 1, quoi: "une petite dragonne", trouve: false }] },
    entetes: { Server: "Repartie" }
  },
  debut: "Vous veillez dans la cave, avec une bougie et trois couvertures. Le facteur veut savoir d'où viennent les dernières lettres. « Les gens ont la Maison. Alors, qui écrit encore là-haut ? » Il a ouvert un grand cahier : une lettre, une ligne. À onze heures du soir, il y en a huit.",
  but: "Comprends les dernières lettres de la tour.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Les deux premières sont jumelles. Une dame a déclaré un gant. Pas de réponse : la ligne avait coupé. Dans le doute, elle a renvoyé sa lettre. Deux gants au registre, pour une seule main froide.",
      demande: "Dans la seconde lettre, quelle ligne aurait évité le doublon ?",
      montre: ["POST /objets", "Idempotency-Key: gant-de-mardi", "", "{ \"quoi\": \"un gant\" }", "###", "POST /objets", "@", "", "{ \"quoi\": \"un gant\" }"],
      choix: [
        { t: "Idempotency-Key: gant-de-mercredi", non: "Une autre clé, c'est une autre opération. Donc un autre gant." },
        { t: "Idempotency-Key: gant-de-mardi", oui: true },
        { t: "Accept: le-meme-gant", non: "C'est clair pour toi. Pour elle, c'est un POST de plus." }
      ],
      preuve: { lang: "http", voir: "nombre", dans: ["@", "###", "GET /objets?quoi=un+gant"] },
      indices: [
        "Rejouer un POST fabrique une fiche de plus.",
        "Sauf si la lettre porte un nom qu'on reconnaît.",
        "C'est la même opération : il lui faut la même clé."
      ],
      reussite: "Même clé, même gant. La tour l'aurait reconnue, et aurait simplement répété sa première réponse. Le facteur barre deux lignes.",
      trouve: "<code>Idempotency-Key</code> : une clé par opération. Même clé : le serveur rejoue sa première réponse, sans doublon."
    },
    {
      type: "toucher",
      recit: "Les cinq suivantes viennent de l'horloge des marées. Elle a perdu sa clé, à la Maison, alors elle est retournée à la tour. Toujours la même question. Pourtant, sur chaque réponse, il y a une ligne pour elle.",
      demande: "Que dit <code>Cache-Control</code> ?",
      montre: ["HTTP/1.1 200 OK", "Content-Type: application/json", "Cache-Control: max-age=300", "ETag: \"93cb89\"", "Server: Repartie", "", "{ \"id\": 1, \"quoi\": \"une petite dragonne\", \"trouve\": false }"],
      choix: [
        { t: "« Attends 300 secondes avant de me lire »", non: "Au contraire : lis-la tout de suite. C'est la suite qui peut attendre." },
        { t: "« Garde cette réponse : elle est bonne pendant 300 secondes »", oui: true },
        { t: "« Je ne réponds que 300 fois »", non: "Elle répond toujours. C'est bien le problème." }
      ],
      preuve: { lang: "http", ecran: ["GET /objets/1"] },
      indices: [
        "<em>Cache</em> : une copie qu'on garde près de soi.",
        "<em>Max-age</em> : l'âge qu'elle peut atteindre.",
        "En secondes."
      ],
      reussite: "« Garde ta copie. Ne me redemande pas. » Cinq minutes de repos, offertes à chaque réponse, et l'horloge n'avait jamais regardé le haut. Tison va lui remonter les aiguilles.",
      trouve: "<code>Cache-Control: max-age=300</code> : ta copie est bonne cinq minutes. <code>ETag</code> : l'empreinte de cette version."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On lui rend sa clé, à condition qu'elle se calme : à la Maison, ce sera trois lettres par minute, pas une de plus. Elle promet. Elle en envoie aussitôt quatre.",
      demande: "Quels codes reçoit-elle, l'un sous l'autre ?",
      montre: ["GET /objets/1", "###", "GET /objets/1", "###", "GET /objets/1", "###", "GET /objets/1"],
      reponses: ["200\n200\n200\n429"],
      faux: [
        { t: "200\n200\n200\n200", non: "Trois par minute. La quatrième est de trop." },
        { t: "200\n200\n200\n503", non: "503, ce serait la Maison qui n'en peut plus. Elle va bien : c'est l'horloge qui exagère." },
        { t: "429\n429\n429\n429", non: "On ne la punit pas d'avance. Elle avait droit à trois." }
      ],
      preuve: { lang: "http", voir: "codes", serveur: { debit: 3 } },
      indices: [
        "Les trois premières passent.",
        "Ensuite : « trop de requêtes ».",
        "Un 4, un 2, et un 9."
      ],
      reussite: "429, et une ligne avec : <code>Retry-After: 60</code>. « Reviens dans une minute. » Une minute plus tard, exactement, elle revient. C'est une horloge.",
      trouve: "429 : trop de requêtes. <code>Retry-After</code> dit combien de secondes attendre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Minuit. Le tuyau vibre : la huitième lettre. Le facteur la recopie au vol. Elle est très polie. « Donne-moi la fiche 1. Mais seulement si elle a changé depuis <code>\"93cb89\"</code>. »",
      demande: "Récris-la : le verbe et le chemin, puis l'en-tête <code>If-None-Match</code>, avec son empreinte.",
      reponses: ["GET /objets/1\nIf-None-Match: \"93cb89\""],
      faux: [
        { t: "GET /objets/1", non: "Elle rendrait toute la fiche. Or la lettre dit : <em>seulement si</em>." },
        { t: "GET /objets/1\nETag: \"93cb89\"", non: "Celui-là, c'est elle qui l'écrit, en haut de sa réponse. Pour le lui rappeler, il y en a un autre." },
        { t: "GET /objets/1\nIf-None-Match: 93cb89", non: "Les guillemets font partie de l'empreinte." }
      ],
      preuve: { lang: "http", codes: "304" },
      indices: [
        "On lit la fiche numéro 1.",
        "Puis, à la ligne, l'en-tête, deux-points, l'empreinte.",
        "Avec ses guillemets."
      ],
      reussite: "304. Rien n'a changé. Il n'y a même pas de corps : trois chiffres, comme une porte qu'on entrouvre, et qu'on referme. Le facteur tourne une page en arrière. Hier, la même. Avant-hier, la même."
    }
  ],
  fin: "Il descend les cahiers de son père, puis ceux de son grand-père. Minuit, la fiche 1. Minuit, la fiche 1. Trente-six mille cinq cents nuits. Vous montez sur la jetée, sans bruit. Il y a quelqu'un devant la tour. Il a retiré une brique, une seule, juste ce qu'il faut pour une lettre.",
  acquis: "Tu sais rejouer sans doublon, garder une copie, demander si elle est encore bonne, et ralentir quand on te le dit.",
  suite: "« Est-ce qu'on l'a retrouvée ? » C'est tout ce qu'il demande. Chaque nuit, depuis cent ans, il veut savoir si elle est sortie. Et tant que quelqu'un demande, elle ne sort pas. Tison ouvre la bouche. Pour une fois, il la referme."
};
