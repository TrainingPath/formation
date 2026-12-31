/* Leçon 7 — « La Tour des choses perdues », épisode 7 : curl, ses options -i, -X, -H et -d, et comment lire une réponse.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Le tuyau de la cave",
  decor: "fente-muree",
  decorFin: "tuyau",
  avant: "Le contrat est signé d'une croix : « La tour s'ouvrira le jour où plus personne ne lui demandera rien. » Or quatre mille huit cents lettres arrivent chaque jour. Et Maître Cachet, qui a vu que tu lisais le haut des réponses, a fait murer la fente.",
  serveur: {
    hote: "tour.valbraise.example",
    tables: { objets: [{ id: 5, quoi: "un parapluie vert", trouve: false }] },
    entetes: { Server: "Repartie (un peu fatiguee)" }
  },
  debut: "Des briques toutes neuves. Désormais, les lettres passent par le bureau de Cachet, et se timbrent deux fois. « Venez », dit le vieux facteur. Dans la cave du phare, un tuyau de cuivre monte droit dans la tour. Il s'appelle curl. On y parle en une seule ligne, et personne n'écoute.",
  but: "Parle à Repartie par le tuyau.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Le facteur chuchote une adresse dans le cuivre. La réponse redescend : le bas, seulement le bas. « Ah non, dit Tison. Nous, on lit le haut ! »",
      demande: "Quelle option rend aussi le code et les en-têtes ?",
      montre: ["curl @ https://tour.valbraise.example/objets/5"],
      choix: [
        { t: "-X", non: "Après celle-là, le tuyau attend un verbe. Il a pris l'adresse pour un verbe." },
        { t: "-d", non: "Elle annonce des données à envoyer. Le tuyau a avalé l'adresse." },
        { t: "-i", oui: true },
        { t: "-H", non: "Elle ajoute un en-tête à ce qu'on <em>envoie</em>. On veut voir ceux qui reviennent." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "On veut <em>inclure</em> le haut.",
        "En anglais, <em>include</em>.",
        "Une seule lettre, la première."
      ],
      reussite: "Le haut descend, puis le bas. Tison embrasse le tuyau. Il en garde une moustache verte jusqu'au soir.",
      trouve: "<code>curl adresse</code> fait un GET. <code>-i</code> montre aussi le code et les en-têtes."
    },
    {
      type: "toucher", code: true,
      recit: "On essaie de déclarer une botte, encore une. <code>-X</code> choisit le verbe, <code>-d</code> porte le corps. La tour répond 415 : format inconnu.",
      demande: "Que faut-il ajouter ?",
      montre: ["curl -i -X POST https://tour.valbraise.example/objets @ -d '{ \"quoi\": \"une botte\" }'"],
      choix: [
        { t: "-H \"Accept: application/json\"", non: "Tu dis ce que tu veux recevoir. C'est ce que tu <em>envoies</em> qu'elle ne reconnaît pas." },
        { t: "-H \"Content-Type: application/json\"", oui: true },
        { t: "-i", non: "Tu verras le 415 deux fois mieux." }
      ],
      preuve: { lang: "http", codes: "201" },
      indices: [
        "Sans rien, le tuyau annonce un formulaire, pas du JSON.",
        "Il faut un en-tête : l'option <code>-H</code>.",
        "Celui qui parle du contenu."
      ],
      reussite: "201. Cela fait trois bottes au registre, et toujours pas de paire. « Dès qu'il y a un -d, il y a un -H », dit le facteur. Il l'a gravé sur le tuyau, avec un clou.",
      trouve: "<code>-X</code> le verbe, <code>-H</code> un en-tête, <code>-d</code> le corps. Avec <code>-d</code>, toujours le <code>Content-Type</code>."
    },
    {
      type: "ordonner",
      recit: "Les réponses descendent vite, à présent, et il ne faut pas s'y perdre. Le facteur a sa méthode. Cinquante ans qu'il trie du courrier : il ne lit jamais une lettre dans le désordre.",
      demande: "Dans quel ordre lit-on une réponse ?",
      morceaux: [
        "Le code : cela s'est-il bien passé ?",
        "Les en-têtes : est-ce le bon format ? y a-t-il une adresse ?",
        "Le corps : est-ce bien ce qu'on attendait ?"
      ],
      indices: [
        "On commence par savoir si cela a marché.",
        "Un corps ne veut rien dire tant qu'on ne sait pas dans quel format il est.",
        "De haut en bas, tout simplement."
      ],
      reussite: "Du haut vers le bas. « Cachet fait exactement le contraire », remarque Tison. Le facteur ne répond pas. Il regarde le tuyau comme on regarde une fenêtre.",
      trouve: "Lire une réponse : le code, les en-têtes, puis le corps."
    },
    {
      type: "ecrire", comme: "code",
      recit: "À toi de souffler. Le parapluie vert du facteur, l'objet 5, est retrouvé depuis longtemps. Personne ne l'a jamais dit à la tour. Tu veux voir le haut de la réponse, évidemment.",
      demande: "Écris la commande entière : retouche l'objet 5, avec <code>{ \"trouve\": true }</code>.",
      reponses: ["curl -i -X PATCH https://tour.valbraise.example/objets/5 -H \"Content-Type: application/json\" -d '{ \"trouve\": true }'"],
      faux: [
        { t: "curl -X PATCH https://tour.valbraise.example/objets/5 -H \"Content-Type: application/json\" -d '{ \"trouve\": true }'", non: "Tu n'as que le bas. Il manque l'option qui inclut le haut." },
        { t: "curl -i -X PATCH https://tour.valbraise.example/objets/5 -d '{ \"trouve\": true }'", non: "415. Relis ce que le facteur a gravé avec son clou." },
        { t: "curl -i https://tour.valbraise.example/objets/5 -H \"Content-Type: application/json\" -d '{ \"trouve\": true }'", non: "405. Avec un corps et sans verbe, le tuyau dit POST. On n'ajoute rien à une fiche qui existe." },
        { t: "curl -i -X PUT https://tour.valbraise.example/objets/5 -H \"Content-Type: application/json\" -d '{ \"trouve\": true }'", non: "Remplacée : plus de parapluie. Le commis de Cachet serait très fier." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "Le verbe qui retouche, après <code>-X</code>.",
        "L'adresse de la tour, puis le chemin de l'objet 5. Tu l'as vue en haut de la première commande.",
        "Puis l'en-tête du contenu, et le corps entre apostrophes."
      ],
      reussite: "200. Et dans le haut, entre parenthèses, là où un serveur a le droit d'ajouter un petit mot : <code>Server: Repartie (un peu fatiguee)</code>. Personne n'avait pensé à le lui interdire."
    }
  ],
  fin: "Tison colle son oreille au tuyau. Très loin, tout là-haut, quelque chose d'immense soupire, change de position, et des pierres grincent. Puis cela recommence : une réponse. Une autre. Une autre. « Elle ne s'arrête jamais », dit-il. Le facteur éteint la lampe, pour qu'on ne voie pas sa tête.",
  acquis: "Tu sais parler à une API en une ligne, et lire ce qu'elle répond.",
  suite: "« On ne peut pas la faire sortir, dis-tu. Mais on peut faire entrer les gens ailleurs. » Une autre maison, qui répondrait à sa place. Si bien, que plus personne n'aurait besoin de la tour. Tison étale une nappe en papier. « On commence par quoi ? »"
};
