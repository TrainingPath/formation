/* Leçon 14 — « La Tour des choses perdues », épisode 14 : lire et écrire un document OpenAPI, puis s'en servir.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Le plan qui sort dans la rue",
  decor: "plan-tour",
  avant: "Vous avez voulu annoncer la fermeture de la tour. Quelqu'un a décollé toutes les affiches, avec soin, et laissé un mot : « Et si elle ne voulait pas ? » Repartie ne parle jamais la première. Il faut trouver où le lui demander.",
  serveur: {
    hote: "tour.valbraise.example", enveloppe: true,
    tables: {
      objets: [{ id: 1, quoi: "une petite dragonne" }], habitants: [{ id: 1, nom: "Repartie" }],
      voeux: [{ id: 1, habitant: 1, voeu: "Voir la mer. De l'autre côté du mur." }]
    },
    sous: { voeux: ["habitants", "habitant"] },
    entetes: { Server: "Repartie" }
  },
  debut: "Toute tour bien faite a son plan : chaque adresse, chaque verbe, chaque réponse possible. Cela s'écrit en YAML, dans un format qui s'appelle OpenAPI, et que les machines lisent aussi. Celui de la tour descend par le tuyau, roulé très serré. Tison le déroule. Il traverse la cave, monte l'escalier, et sort dans la rue.",
  but: "Lis le plan de la tour, et trouve où lui demander ce qu'elle veut.",
  etapes: [
    {
      type: "toucher",
      recit: "Vous le lisez à quatre pattes, sur les pavés. Tout y est, dans l'ordre, chaque chose décalée sous celle à qui elle appartient. Les passants enjambent poliment.",
      demande: "Que promet la tour, si la fiche demandée n'existe pas ?",
      montre: ["paths:", "  /objets/{id}:", "    get:", "      summary: Une chose perdue", "      responses:", "        \"200\":", "          description: La fiche", "        \"404\":", "          description: Rien à cette adresse"],
      choix: [
        { t: "Un code 200, et la fiche", non: "Cela, c'est quand elle existe." },
        { t: "Rien : ce n'est pas prévu", non: "C'est prévu, et écrit. Cherche sous <code>responses</code>." },
        { t: "Un code 404, avec « Rien à cette adresse »", oui: true }
      ],
      preuve: { lang: "yaml", sortie: "{\"paths\": {\"/objets/{id}\": {\"get\": {\"responses\": {\"200\": {\"description\": \"La fiche\"}, \"404\": {\"description\": \"Rien à cette adresse\"}}, \"summary\": \"Une chose perdue\"}}}}" },
      indices: [
        "Descends jusqu'à <code>responses</code>.",
        "Il y a deux nombres dessous.",
        "Celui qui commence par un 4."
      ],
      reussite: "Écrit, promis, vérifiable. « On devrait toujours avoir un papier comme ça, dit une passante. Pour les gens aussi. »",
      trouve: "<code>paths</code>, le chemin, la méthode, puis <code>responses</code> : tout ce que l'API promet."
    },
    {
      type: "toucher", code: true,
      recit: "Une tache d'encre, juste au mauvais endroit. On lit qu'il faut un numéro, qu'il est obligatoire, que c'est un entier. On ne lit plus <em>où</em> le mettre. L'adresse, au-dessus, c'est <code>/objets/{id}</code>.",
      demande: "Qu'y avait-il sous la tache ?",
      montre: ["parameters:", "  - name: id", "    in: @", "    required: true", "    schema: { type: integer }"],
      choix: [
        { t: "path", oui: true },
        { t: "query", non: "Ce serait après un point d'interrogation. Regarde les accolades, dans l'adresse." },
        { t: "header", non: "Ce serait en haut de la lettre, avec Host et les autres." }
      ],
      preuve: { lang: "yaml", sortie: "{\"parameters\": [{\"in\": \"path\", \"name\": \"id\", \"required\": true, \"schema\": {\"type\": \"integer\"}}]}" },
      indices: [
        "Les accolades disent où va le numéro.",
        "Il est au milieu du chemin.",
        "Chemin, en anglais."
      ],
      reussite: "Tison lèche la tache, pour vérifier. C'était de la confiture.",
      trouve: "Un paramètre dit où il se met : <code>path</code>, dans le chemin ; <code>query</code>, après le <code>?</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Plus loin, le même objet est décrit onze fois. Enfin, non : une seule fois, tout au bout de la rue, sous <code>components</code>. Partout ailleurs, il y a une petite flèche qui y renvoie.",
      demande: "Comment s'écrit cette flèche ?",
      montre: ["content:", "  application/json:", "    schema:", "      @"],
      choix: [
        { t: "schemas: Objet", non: "Un mot de plus, qui ne mène nulle part." },
        { t: "$ref: \"#/components/schemas/Objet\"", oui: true },
        { t: "voir: \"au bout de la rue\"", non: "C'est exact. Mais une machine ne connaît pas la rue." }
      ],
      preuve: { lang: "yaml", sortie: "{\"content\": {\"application/json\": {\"schema\": {\"$ref\": \"#/components/schemas/Objet\"}}}}" },
      indices: [
        "Une <em>référence</em>, en abrégé.",
        "Puis le chemin, à l'intérieur du plan.",
        "Il passe par <code>components</code>."
      ],
      reussite: "Une seule description, onze flèches. Si on la corrige, elle est corrigée partout. Tison court au bout de la rue pour vérifier. Il revient en taxi.",
      trouve: "<code>$ref</code> renvoie à un schéma écrit une seule fois, sous <code>components/schemas</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et la Maison ? Elle n'a pas de plan, elle. Les gens demandent, on répond, on répète. Vous commencez par le témoin : une certitude, qui est un entier (<code>integer</code>), et un récit, qui est un texte (<code>string</code>).",
      demande: "Complète les deux champs, chacun sur sa ligne, avec son type entre accolades.",
      montre: ["Temoin:", "  type: object", "  properties:", "    @", "  required: [certitude, recit]"],
      reponses: ["certitude: { type: integer }\nrecit: { type: string }", "recit: { type: string }\ncertitude: { type: integer }", "certitude:\n  type: integer\nrecit:\n  type: string"],
      faux: [
        { t: "certitude: integer\nrecit: string", non: "Il faut dire que c'est un <code>type</code> : d'autres précisions pourraient suivre." },
        { t: "certitude: { type: string }\nrecit: { type: string }", non: "Une certitude, cela se compte. C'est un entier." },
        { t: "certitude: { type: integer }", non: "Et ce que le témoin raconte ? C'est obligatoire, c'est écrit juste en dessous." }
      ],
      preuve: { lang: "yaml", sortie: "{\"Temoin\": {\"properties\": {\"certitude\": {\"type\": \"integer\"}, \"recit\": {\"type\": \"string\"}}, \"required\": [\"certitude\", \"recit\"], \"type\": \"object\"}}" },
      indices: [
        "Le nom du champ, deux-points, puis des accolades.",
        "Dans les accolades : <code>type</code>, deux-points, le mot anglais.",
        "Deux lignes, l'une sous l'autre, au même décalage."
      ],
      reussite: "Un plan pour la Maison, une page seulement, affichée dans la vitrine. Le lendemain, trois personnes l'ont lu, et n'ont rien eu à demander.",
      trouve: "Un schéma : le nom du champ, puis son <code>type</code>. <code>required</code> : ce qui est obligatoire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le soir tombe, on lit à la lampe. Et tout à coup, au pied de la rue, une adresse que personne n'a jamais utilisée. Pas en cent ans. Repartie est l'habitante numéro 1. La seule.",
      demande: "Demande-lui ce qu'elle voudrait.",
      montre: ["# paths:", "#   /habitants/{id}/voeux:", "#     get:", "#       summary: Ses vœux. (Jamais demandés.)", "@"],
      reponses: ["GET /habitants/1/voeux"],
      faux: [
        { t: "GET /habitants/{id}/voeux", non: "404. Les accolades attendent quelque chose : le numéro de quelqu'un." },
        { t: "GET /habitants/1", non: "Elle dit son nom, et s'arrête là. C'est tout ce qu'on lui a demandé." },
        { t: "POST /habitants/1/voeux", non: "Cela, ce serait lui en écrire un. Le plan dit <code>get</code>." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "Le verbe est écrit dans le plan, en minuscules. Dans une lettre, il est en majuscules.",
        "Recopie l'adresse.",
        "Et remplace les accolades par le numéro de Repartie."
      ],
      reussite: "Une longue attente. Très longue. On entend tomber quelque chose, là-haut, comme une plume qu'on ramasse. Puis la réponse sort. L'écriture tremble un peu. Personne ne lui avait jamais posé cette question."
    }
  ],
  fin: "« <em>Voir la mer. De l'autre côté du mur.</em> » Une tour, au milieu de la mer. Elle l'entend depuis cent ans. Elle ne l'a jamais vue. Tison replie le plan, très lentement. Le facteur s'est tourné vers le mur. Toi, tu gardes la réponse. Dans l'autre poche, avec le 403 froissé.",
  acquis: "Tu sais lire un document OpenAPI, en écrire un morceau, et t'en servir pour appeler l'API.",
  suite: "Cette fois, les affiches, vous les peignez sur les murs. Les gens viennent, de plus en plus. Et puis, un matin, toutes les fiches de la Maison ont changé pendant la nuit. « Trouvé », partout. Quatre cents mensonges. Le comptoir n'a pas de serrure."
};
