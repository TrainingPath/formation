/* Leçon 21 — « La Tour des choses perdues », épisode 21, le dernier : tout le cours, une heure avant minuit.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Le jour où personne ne demanda rien",
  decor: "tour-0-nuit",
  decorFin: "aube-lettre",
  avant: "La tour s'ouvrira le jour où plus personne ne lui demandera rien. Les gens ont la Maison. Maître Cachet a arrêté sa machine. C'est aujourd'hui, le 31 janvier. Il est vingt-trois heures.",
  serveur: {
    hote: "maison.valbraise.example", enveloppe: true, erreurs: true,
    tables: { objets: [
      { id: 71, quoi: "une boussole", couleur: "doree", annee: 2016 }, { id: 72, quoi: "une boussole", couleur: "noire", annee: 2019 },
      { id: 73, quoi: "une montre", couleur: "doree", annee: 2021 }, { id: 74, quoi: "une boussole", couleur: "doree", annee: 2024 }
    ] },
    jetons: { "crabe-88": { sub: 13, role: "membre" } },
    acces: { "POST /objets": ["membre"], "DELETE /objets": ["gestionnaire"] }
  },
  debut: "Sur le mur de la cave, pas un trait aujourd'hui. Depuis minuit, pas une lettre. Toute la ville retient son souffle, et son courrier. Maître Cachet est assis au bout de la jetée, les mains sous les cuisses, pour ne pas écrire. Il reste une heure. Et là, on frappe à la porte de la Maison.",
  but: "Tiens une heure. Que personne n'écrive à la tour.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Un marin, trempé. « Ma boussole. Une dorée. Assez récente. La tour sait tout, je vais lui écrire ! » Non ! Assieds-toi. La Maison sait aussi. Il y a juste beaucoup de boussoles, et beaucoup de choses dorées.",
      demande: "Trouve les objets dont <code>quoi</code> vaut <code>une+boussole</code> et <code>couleur</code> vaut <code>doree</code>, selon <code>annee</code>, les plus récents d'abord.",
      reponses: ["GET /objets?quoi=une+boussole&couleur=doree&tri=-annee"],
      faux: [
        { t: "GET /objets?quoi=une+boussole&couleur=doree&tri=annee", non: "La sienne est au bout de la liste. Il regarde déjà vers la jetée. Les plus récentes d'abord !" },
        { t: "GET /objets?quoi=une+boussole?couleur=doree?tri=-annee", non: "Un seul point d'interrogation. Ensuite, le signe qui veut dire « et »." },
        { t: "GET /objets?couleur=doree&tri=-annee", non: "Il y a aussi une montre là-dedans. Il est pressé, et il n'a pas l'heure." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "Deux conditions et un tri, dans la même adresse.",
        "Champ, signe égal, valeur, et le signe « et » entre chaque.",
        "Un petit signe devant l'année, pour renverser l'ordre."
      ],
      reussite: "« C'est elle ! » Il l'embrasse, la perd, la retrouve sous sa chaise. Vingt-trois heures vingt.",
      trouve: "Le chemin identifie, les paramètres raffinent. Une bonne réponse, c'est une question de moins."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Trois personnes entrent en même temps, et parlent en même temps. Une lettre à qui il manque un guillemet. Une autre sans badge. Et Aglaé, membre, qui voudrait effacer une fiche. On répond à chacun, vite, et juste.",
      demande: "Quels codes, l'un sous l'autre ?",
      montre: ["POST /objets", "Authorization: Bearer crabe-88", "", "{ \"quoi\": \"un sifflet }", "###", "POST /objets", "", "{ \"quoi\": \"un sifflet\" }", "###", "DELETE /objets/73", "Authorization: Bearer crabe-88"],
      reponses: ["400\n401\n403"],
      faux: [
        { t: "422\n401\n403", non: "La première n'est pas absurde : elle est illisible." },
        { t: "400\n403\n401", non: "Le deuxième n'a rien montré. Aglaé, elle, a un badge, et il est bon." },
        { t: "400\n401\n204", non: "Effacer une fiche, c'est l'affaire des gestionnaires. Aglaé est membre." }
      ],
      preuve: { lang: "http", voir: "codes" },
      indices: [
        "La première : on ne peut pas la lire.",
        "La deuxième : qui es-tu ?",
        "La troisième : je sais qui tu es, et c'est non."
      ],
      reussite: "Trois nombres, et trois explications avec. Ils corrigent au comptoir, ils s'excusent, ils s'en vont. Pas un ne prend le chemin de la jetée. Vingt-trois heures cinquante.",
      trouve: "400 illisible, 401 inconnu, 403 interdit. Un refus clair, c'est une question de moins, aussi."
    },
    {
      type: "toucher",
      recit: "Minuit moins une. Il n'y a plus personne. Vous êtes tous sur la jetée, dans le noir. La brique manque toujours. Tu as une feuille, un crayon. Elle répondrait. C'est sûr : elle répond toujours.",
      demande: "Que lui envoies-tu ?",
      choix: [
        { t: "<code>GET /habitants/1</code> : juste pour avoir de ses nouvelles", non: "C'est une question. La toute dernière. Elle repartirait pour un jour, ou pour cent ans." },
        { t: "<code>POST /habitants/1/voeux</code> : « Bon vent »", non: "C'est une lettre. Elle serait obligée de répondre, et tout recommencerait." },
        { t: "Rien", oui: true }
      ],
      indices: [
        "Relis le contrat, dans ta tête.",
        "Elle ne peut pas parler la première. Et toi, ce soir…",
        "C'est le plus difficile des messages."
      ],
      reussite: "Tu ne lui dis rien. Elle ne te dit rien. Tu n'as jamais autant parlé avec quelqu'un. Les douze coups sonnent. Au dernier, tout en haut, une pierre bouge. Puis une autre. Puis le ciel.",
      trouve: "Un serveur ne parle jamais le premier. Parfois, il faut que le client se taise."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le lendemain. Au bout de la jetée, un tas de pierres, et la mer derrière. Le contrat est rempli : on peut écrire, maintenant, cela ne fait plus de mal à personne. Une seule fois. Pour voir.",
      demande: "Renvoie à l'ancienne adresse la lettre de Maître Cachet : la fiche de la petite dragonne.",
      reponses: ["GET /objets/1"],
      faux: [
        { t: "GET /objets", non: "Pas toute la pile. Une seule fiche, la première.", marche: true },
        { t: "GET /habitants/1", non: "C'était son adresse à elle. La lettre de minuit, c'était autre chose.", marche: true },
        { t: "DELETE /objets/1", non: "Non. Même vide, on n'efface pas cette fiche-là.", marche: true }
      ],
      preuve: { lang: "http", serveur: { hote: "tour.valbraise.example", fermee: true }, codes: "410" },
      exige: { motif: "^GET\\s+(https?://tour\\.valbraise\\.example)?/objets/1(\\s|$)", non: "À cette adresse, tout répond pareil, à présent. Mais c'est la fiche 1 qu'il demandait, chaque nuit." },
      indices: [
        "Le verbe qui lit.",
        "La pile des choses perdues.",
        "Le tout premier numéro."
      ],
      reussite: "410. A existé, n'existe plus. En haut, là où il y avait un prénom, il n'y a plus de ligne du tout. Tu plies le papier. Pour la première fois, il est froid."
    }
  ],
  fin: "Trois jours plus tard, quelque chose tombe sur le comptoir. Une lettre. Pas de nombre en haut : ce n'est la réponse à rien. Personne ne l'avait demandée. « Bonjour. C'est Repartie. Il y a beaucoup plus de mer que je ne croyais. Et toi, il fait quel temps, chez toi ? » Elle pose une question.",
  acquis: "Tu sais demander, répondre, concevoir, protéger, et te taire. C'est la fin du livre.",
  suite: "Il y avait une seconde enveloppe, pour Maître Cachet. Il l'a gardée toute la journée sans l'ouvrir. Le soir, il l'a lue, assis sur la jetée. On ne lui a pas demandé ce qu'elle disait. Puis il a pris une feuille, sans sa machine, et il a commencé à répondre."
};
