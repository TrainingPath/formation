/* Leçon 27 — « Le Col-qui-Gronde », épisode 27 : une API JSON, GET et POST, les codes de statut, php://input.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Combien êtes-vous ?",
  decor: "cuisine",
  avant: "Il sait qu'elle est une ogresse. Elle sait qu'il est un dragon. Chacun fait semblant, depuis dix ans, pour ne pas faire peur à l'autre.",
  debut: "Parler, oui, mais comment ? Aldegonde s'est assise trois fois devant le rideau, et trois fois elle s'est relevée. « Je vais bégayer. » Tison a une idée. « Des questions courtes. Des réponses courtes. Toujours la même forme. Comme deux machines. Ça enlève la gêne. » Il cloue une pancarte sous la cloche : <em>Guichet</em>.",
  but: "Ouvre un guichet où deux grands timides pourront se poser des questions.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "La forme, d'abord. Des clés, des valeurs, des accolades : du JSON. On essaie avec une question sans danger. Qu'y a-t-il au menu ?",
      demande: "Que répond le guichet, exactement ?",
      montre: ["$menu = [\"plat\" => \"soupe\", \"reste\" => 4];", "echo json_encode($menu);"],
      reponses: ["{\"plat\":\"soupe\",\"reste\":4}"],
      faux: [
        { t: "[\"plat\" => \"soupe\", \"reste\" => 4]", non: "Ça, c'est l'écriture de PHP. En JSON : des accolades, et deux-points." },
        { t: "{\"plat\":\"soupe\",\"reste\":\"4\"}", non: "Le 4 est un nombre : il n'a pas de guillemets." },
        { t: "{plat:soupe,reste:4}", non: "En JSON, les clés et les textes gardent leurs guillemets doubles." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Des accolades autour, comme pour un objet.",
        "Chaque clé entre guillemets, puis deux-points, puis la valeur.",
        "Un texte a des guillemets, un nombre n'en a pas."
      ],
      reussite: "Un petit carton passe sous le rideau. Il y a un froissement, une hésitation. Puis un autre carton revient : <code>{\"plat\":\"soupe\",\"merci\":true}</code>. Il a compris.",
      trouve: "<code>json_encode</code> : un tableau PHP devient du JSON."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut distinguer deux choses : quand il demande, et quand il dépose. Le verbe de la requête le dit. Tison a laissé un trou à la place du verbe.",
      demande: "Quel verbe pour <strong>lire</strong>, sans rien changer à la cuisine ?",
      montre: ["if ($_SERVER[\"REQUEST_METHOD\"] === @) {", "    echo \"voici le menu\";", "} else {", "    echo \"c'est noté\";", "}"],
      choix: [
        { t: "\"POST\"", non: "Celui-là dépose quelque chose de nouveau. Le menu répondrait à qui dépose, et l'inverse." },
        { t: "\"GET\"", oui: true },
        { t: "\"DELETE\"", non: "Pour supprimer. On ne supprime pas la soupe." },
        { t: "\"get\"", non: "Le verbe arrive toujours en majuscules, et on compare avec trois signes égal." }
      ],
      preuve: { lang: "php", sortie: "voici le menu\nc'est noté", requetes: ["GET", "POST plat=soupe"] },
      indices: [
        "Quatre verbes : lire, créer, modifier, supprimer.",
        "Celui de la simple visite, tu l'as déjà vu avec les formulaires.",
        "En majuscules."
      ],
      reussite: "Lire d'un côté, déposer de l'autre. Le guichet a maintenant deux fentes. Miette s'installe entre les deux, avec un petit képi.",
      trouve: "GET lit, POST crée."
    },
    {
      type: "toucher", code: true,
      recit: "Il demande ensuite « le dessert ». Il n'y a pas de dessert. Pas d'affolement : une réponse, c'est aussi un nombre, qui dit comment ça s'est passé.",
      demande: "Quel code annonce que ce qu'on demande n'existe pas ?",
      montre: ["http_response_code(@);", "echo json_encode([\"erreur\" => \"pas de dessert\"]);"],
      choix: [
        { t: "200", non: "« Tout va bien. » Il va attendre son dessert très longtemps." },
        { t: "500", non: "« La cuisine a explosé. » Il accourrait. Dans l'état actuel du plancher, non." },
        { t: "404", oui: true },
        { t: "201", non: "« C'est créé. » Pas encore. Mais Aldegonde regarde déjà les pommes." }
      ],
      preuve: { lang: "php", sortie: "404\n{\"erreur\":\"pas de dessert\"}", requetes: ["GET ?plat=dessert"] },
      indices: [
        "Les codes en 4 parlent de la demande, ceux en 5 de la cuisine.",
        "Ceux en 2 disent que tout s'est bien passé.",
        "Le plus célèbre de tous : « introuvable »."
      ],
      reussite: "404. Un silence déçu, de l'autre côté. Aldegonde se lève d'un bond, et sort la farine.",
      trouve: "200 : voilà. 201 : c'est créé. 404 : introuvable."
    },
    {
      type: "ordonner", code: true,
      recit: "Cette fois, c'est lui qui dépose quelque chose. Un carton plié dans une enveloppe. Pour le lire, il faut ouvrir l'enveloppe, déchiffrer, dire que c'est bien arrivé, puis répondre.",
      demande: "Remets la réception dans l'ordre.",
      morceaux: ["$brut = file_get_contents(\"php://input\");", "$mot = json_decode($brut, true);", "$question = $mot[\"question\"] ?? \"?\";", "http_response_code(201); echo \"Reçu : $question\";"],
      preuve: { lang: "php", affiche: true, sortie: "201\nReçu : combien êtes-vous, là-dedans ?", requetes: ["POST {\"question\":\"combien êtes-vous, là-dedans ?\"}"] },
      indices: [
        "On lit d'abord ce qui est dans l'enveloppe.",
        "Puis on décode ce texte.",
        "On sort la question du tableau, et on ne répond qu'à la fin."
      ],
      reussite: "Miette lit le mot à voix haute : « Combien êtes-vous, là-dedans ? » Aldegonde ferme les yeux. Pendant dix ans, elle a signé : <em>toute la cuisine</em>.",
      trouve: "<code>php://input</code> : le corps brut de la requête."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Dis-lui… » commence-t-elle. Elle regarde le fourneau, les souris, la porte, ses mains. « Dis-lui la vérité. » C'est une toute petite réponse. Elle a mis dix ans à venir.",
      demande: "Réponds en JSON, à partir d'un tableau PHP : la clé <code>cuisiniere</code>, avec le nombre <code>1</code>.",
      montre: ["header(\"Content-Type: application/json; charset=utf-8\");", "@"],
      reponses: ["echo json_encode([\"cuisiniere\" => 1]);", "echo json_encode(array(\"cuisiniere\" => 1));", "$reponse = [\"cuisiniere\" => 1];\necho json_encode($reponse);"],
      faux: [
        { t: "echo json_encode([\"cuisiniere\" => \"1\"]);", non: "Avec des guillemets, c'est du texte. Une, c'est un vrai nombre." },
        { t: "echo [\"cuisiniere\" => 1];", non: "Un tableau PHP ne passe pas sous un rideau : il faut l'encoder." },
        { t: "json_encode([\"cuisiniere\" => 1]);", non: "La réponse est prête, et personne ne l'envoie. Elle reste au bord des lèvres." },
        { t: "echo json_decode([\"cuisiniere\" => 1]);", non: "<code>decode</code> lit du JSON. Toi, tu en fabriques." },
        { t: "echo json_encode([\"cuisiniere\" : 1]);", non: "Dans un tableau PHP, c'est une flèche. Les deux-points viendront tout seuls." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "{\"cuisiniere\":1}", requetes: ["GET ?question=combien"] },
      indices: [
        "Un tableau d'une seule case, avec une clé.",
        "<code>json_encode</code> le transforme en texte.",
        "Et <code>echo</code> l'envoie."
      ],
      reussite: "Le carton passe. Rien, pendant très longtemps. Puis il revient, avec une seule ligne ajoutée dessous, d'une écriture énorme et tremblée : <code>{\"client\":1}</code>."
    }
  ],
  fin: "Une. Un. Aldegonde garde le carton dans ses deux mains. « Je croyais que vous étiez toute une équipe », dit une voix, derrière le rideau. Une voix très basse, très douce, comme une contrebasse qu'on réveille. « Je croyais que vous étiez trente », dit l'ogresse. Personne ne ment très bien.",
  acquis: "Tu sais faire parler deux programmes : une question, un code, une réponse.",
  suite: "Ils se mettent d'accord sur un signe, rien qu'à eux, à glisser dans chaque message. On n'est jamais trop prudent. Le lendemain, à midi, il y a une lettre sur le seuil. « Je ne viendrai plus. Votre soupe m'a lassé. Adieu. » Signé : votre client."
};
