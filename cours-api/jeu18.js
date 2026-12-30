/* Leçon 18 — « La Tour des choses perdues », épisode 18 : l'origine, le blocage par le navigateur, l'autorisation par le serveur, le preflight.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Les vitrines noires",
  decor: "maison-0",
  decorFin: "maison-6",
  avant: "« C'était moi. » Maître Cachet a témoigné. Il avait six ans, et c'est lui qui a signé le contrat de la tour, d'une croix. Le lendemain, dans toute la ville, les vitrines qui affichaient les réponses de la Maison se sont éteintes.",
  serveur: {
    hote: "maison.valbraise.example", enveloppe: true, origines: [],
    tables: { objets: [{ id: 5, quoi: "une ombrelle", trouve: false }] }
  },
  debut: "Une vitrine enchantée, c'est une glace avec un génie dedans. Il court chercher la réponse, et il l'affiche. On l'appelle le navigateur. Il est très prudent. Ce matin, il montre un rideau noir, et une phrase en tout petit. Par le tuyau de cuivre, pourtant, la Maison répond très bien.",
  but: "Rallume les vitrines, sans tout ouvrir.",
  etapes: [
    {
      type: "toucher",
      recit: "La même question, par le tuyau : 200. Par la vitrine : rideau. Tison accuse la Maison, puis le tuyau, puis la météo.",
      demande: "Qui a tiré le rideau ?",
      montre: ["### depuis https://vitrine.valbraise.example", "GET /objets"],
      choix: [
        { t: "La Maison, qui ne veut plus répondre aux vitrines", non: "Elle a répondu 200. À la vitrine comme au tuyau." },
        { t: "Le génie de la vitrine", oui: true },
        { t: "Maître Cachet, pendant la nuit", non: "Il a passé la nuit assis sur la jetée. Le facteur l'a vu." }
      ],
      preuve: { lang: "http", sortie: "⛔ Le navigateur a reçu la réponse, et la garde pour lui." },
      indices: [
        "La réponse a bien été envoyée.",
        "Elle est bien arrivée jusqu'à la glace.",
        "Qui la tient, à ce moment-là ?"
      ],
      reussite: "Il a la réponse sous le bras. Il ne la montre pas : elle vient d'ailleurs, et personne ne lui a dit qu'il pouvait. Il protège les passants. C'est son métier.",
      trouve: "C'est le navigateur qui bloque, pour protéger celui qui regarde. curl n'est jamais bloqué."
    },
    {
      type: "toucher",
      recit: "« D'ailleurs », pour un génie, c'est très précis. La façon de voyager, le nom, le numéro de la porte : si un seul des trois change, c'est déjà l'étranger.",
      demande: "Laquelle de ces adresses a la même origine que <code>https://maison.valbraise.example</code> ?",
      choix: [
        { t: "<code>https://vitrine.valbraise.example</code>", non: "Un autre nom. C'est l'étranger, même si c'est le trottoir d'en face." },
        { t: "<code>http://maison.valbraise.example</code>", non: "Il manque un « s ». C'est une autre façon de voyager." },
        { t: "<code>https://maison.valbraise.example:8443</code>", non: "Le bon nom, mais une autre porte." },
        { t: "<code>https://maison.valbraise.example/horaires</code>", oui: true }
      ],
      indices: [
        "Schéma, hôte, port. Compare-les un par un.",
        "Le reste ne compte pas.",
        "Le chemin, par exemple, ne compte pas."
      ],
      reussite: "Le chemin peut changer tant qu'il veut : on reste chez soi. « Alors, en face, c'est loin », dit Tison. Il traverse la rue avec une valise.",
      trouve: "Une origine : le schéma, l'hôte et le port. Le chemin n'en fait pas partie."
    },
    {
      type: "toucher", code: true,
      recit: "On ne répare donc pas la vitrine. C'est à la Maison de dire au génie : « Celle-là, elle peut lire. » Elle a un réglage pour cela, avec une liste.",
      demande: "Que mettre dans la liste ?",
      montre: ["CORS_ALLOWED_ORIGINS = [@]", "", "### depuis https://vitrine.valbraise.example", "GET /objets"],
      choix: [
        { t: "\"https://vitrine.valbraise.example/\"", non: "Une barre de trop, tout au bout, et ce n'est plus la même. Il est très à cheval." },
        { t: "\"https://maison.valbraise.example\"", non: "La Maison est déjà chez elle. C'est à la vitrine qu'on veut ouvrir." },
        { t: "\"https://vitrine.valbraise.example\"", oui: true },
        { t: "\"vitrine.valbraise.example\"", non: "Une origine a trois parties. Il en manque une, devant." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "Qui a besoin de lire ?",
        "Son origine, au signe près.",
        "Le schéma et l'hôte. Rien après."
      ],
      reussite: "La réponse porte maintenant une ligne de plus, <code>Access-Control-Allow-Origin</code>. Le génie la lit, compare, hoche la tête, et lève le rideau. Rue des Pluies, quelqu'un crie de joie.",
      trouve: "Le serveur déclare qui peut lire ses réponses : <code>CORS_ALLOWED_ORIGINS</code>, une liste d'origines exactes."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Lire, cela marche. Mais depuis la vitrine, on veut aussi marquer un objet retrouvé. Là, le génie se méfie davantage. Avant la vraie lettre, il en envoie une petite, toute vide, pour demander la permission.",
      demande: "Quels codes verra-t-on passer, l'un sous l'autre ?",
      montre: ["CORS_ALLOWED_ORIGINS = [\"https://vitrine.valbraise.example\"]", "", "### depuis https://vitrine.valbraise.example", "PATCH /objets/5", "", "{ \"trouve\": true }"],
      reponses: ["204\n200"],
      faux: [
        { t: "200", non: "Il y a deux lettres : la petite, puis la vraie." },
        { t: "200\n200", non: "La première ne rapporte rien du tout, à part une permission. Il y a un nombre pour « fait, rien à dire »." },
        { t: "200\n204", non: "Dans l'autre sens : la permission d'abord." }
      ],
      preuve: { lang: "http", voir: "codes" },
      indices: [
        "La petite lettre n'a pas de corps, et sa réponse non plus.",
        "Elle utilise un sixième verbe : <code>OPTIONS</code>.",
        "Puis vient la vraie, qui rend la fiche corrigée."
      ],
      reussite: "« Puis-je envoyer un PATCH ? — Tu peux. » Et alors seulement, il l'envoie. Pour une lettre avec un badge, il demande aussi. C'est pour cela que tout s'était éteint.",
      trouve: "Avant un <code>PATCH</code>, ou un jeton : une requête <code>OPTIONS</code>, le <em>preflight</em>, qui demande la permission."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La mairie aussi a une vitrine, une grande, à <code>https://mairie.valbraise.example</code>. Et il ne faudrait pas éteindre celle de la rue, <code>https://vitrine.valbraise.example</code>. « Ouvre à tout le monde ! » dit Tison. Non : à ces deux-là.",
      demande: "Écris le réglage de la Maison, en entier.",
      montre: ["@", "", "### depuis https://vitrine.valbraise.example", "GET /objets", "", "### depuis https://mairie.valbraise.example", "GET /objets"],
      reponses: ["CORS_ALLOWED_ORIGINS = [\"https://vitrine.valbraise.example\", \"https://mairie.valbraise.example\"]", "CORS_ALLOWED_ORIGINS = [\n    \"https://vitrine.valbraise.example\",\n    \"https://mairie.valbraise.example\",\n]"],
      faux: [
        { t: "CORS_ALLOWED_ORIGINS = [\"https://mairie.valbraise.example\"]", non: "La mairie s'allume. Rue des Pluies, tout s'éteint de nouveau." },
        { t: "CORS_ALLOWED_ORIGINS = [\"*\"]", non: "N'importe quelle page, venue de n'importe où. Dès qu'il y a des badges, le génie lui-même refuse." }
      ],
      preuve: { lang: "http", codes: "200 200" },
      indices: [
        "Le nom du réglage est dans ton carnet.",
        "Un signe égal, des crochets, et deux textes entre guillemets.",
        "Une virgule entre les deux."
      ],
      reussite: "Deux rideaux se lèvent. « Comme ça, la Maison est protégée ! » dit Tison. Pas du tout : par le tuyau, rien n'a changé. Le génie protège les passants. La Maison, ce sont les badges."
    }
  ],
  fin: "Le soir, la ville brille. Vingt vitrines, vingt génies, et des gens qui lisent sans faire la queue. À la cave, le facteur compte entre deux réponses. Il va jusqu'à mille. Il recommence, il va jusqu'à deux mille. « Soixante lettres aujourd'hui, dit-il. En automne, quatre mille huit cents. »",
  acquis: "Tu sais ce qu'est une origine, qui bloque, qui autorise, et ce que CORS ne protège pas.",
  suite: "Soixante. Trente. Douze. Vous rayez les jours au charbon, sur le mur de la cave. Elle dort la nuit, maintenant. Presque toute la nuit. Car à minuit, chaque fois, quelque chose la réveille. Une lettre. Une seule. Et c'est toujours la même."
};
