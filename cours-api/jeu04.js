/* Leçon 4 — « La Tour des choses perdues », épisode 4 : GET, POST, PUT, PATCH, DELETE, et ce qui se passe quand on répète.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Les cinq verbes",
  decor: "tour-24",
  avant: "Dans la tour, il y a Repartie. Et le tout premier objet perdu du registre, il y a cent ans, c'est « une petite dragonne ». Celui qui l'a perdue a effacé son propre nom.",
  serveur: {
    hote: "tour.valbraise.example", enveloppe: true,
    tables: { objets: [
      { id: 5, quoi: "un parapluie", couleur: "vert", lieu: "le marché", trouve: false },
      { id: 8, quoi: "une écharpe", couleur: "jaune", lieu: "le pont", trouve: false }
    ] },
    entetes: { Server: "Repartie" }
  },
  debut: "Lire, ajouter, remplacer, retoucher, effacer. Cinq mots, et c'est tout ce qu'on peut faire au registre. Or Maître Cachet a un nouveau commis. Très zélé, très pressé, chargé de « mettre de l'ordre ». Il ne connaît qu'un verbe sur les cinq. Ce n'est pas le bon.",
  but: "Répare ce que le commis a rangé.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "On a retrouvé le parapluie vert. Sur sa fiche, il ne faut changer qu'une chose : <code>trouve</code> devient vrai. Tout le reste doit rester. Le corps de la lettre est prêt.",
      demande: "Quel verbe ?",
      montre: ["@ /objets/5", "", "{ \"trouve\": true }"],
      choix: [
        { t: "PUT", non: "Il remplace la fiche entière par ce qu'on envoie. Plus de parapluie, plus de vert : il ne reste qu'un « trouvé », tout seul." },
        { t: "PATCH", oui: true },
        { t: "POST", non: "Il ajoute une fiche à la pile. Pas sur une fiche qui existe déjà : la tour refuse." },
        { t: "DELETE", non: "Le parapluie est retrouvé, puis la fiche est effacée. Le facteur ne saura jamais." }
      ],
      preuve: { lang: "http", codes: "200 200", dans: ["@", "###", "GET /objets/5"] },
      indices: [
        "Un seul champ change.",
        "Remplacer, ou retoucher ?",
        "En anglais, une petite pièce qu'on coud sur un trou."
      ],
      reussite: "Un parapluie, vert, au marché, et trouvé. Rien ne s'est perdu en route. Repartie a séché l'encre deux fois.",
      trouve: "<code>PATCH</code> : retoucher quelques champs. <code>PUT</code> : remplacer la fiche entière."
    },
    {
      type: "toucher",
      recit: "Le commis, lui, ne sait dire que PUT. Il l'a dit à l'écharpe jaune, pour noter qu'on l'avait retrouvée. Il est parti déjeuner, satisfait.",
      demande: "Que reste-t-il de la fiche de l'écharpe ?",
      montre: ["PUT /objets/8", "", "{ \"trouve\": true }"],
      choix: [
        { t: "{ \"id\": 8, \"quoi\": \"une écharpe\", \"couleur\": \"jaune\", \"lieu\": \"le pont\", \"trouve\": true }", non: "Ce serait la fiche retouchée. Il ne l'a pas retouchée, il l'a <em>remplacée</em>." },
        { t: "{ \"id\": 8, \"trouve\": true }", oui: true },
        { t: "Rien du tout : la fiche a été effacée", non: "Il reste ce qu'il a envoyé. C'est presque pire." }
      ],
      preuve: { lang: "http", voir: "corps", sortie: "{ \"id\": 8, \"trouve\": true }\n{ \"id\": 8, \"trouve\": true }", dans: ["@", "###", "GET /objets/8"] },
      indices: [
        "Ce qu'on envoie devient toute la fiche.",
        "Qu'a-t-il envoyé ?",
        "Un seul champ. Le numéro, lui, ne bouge pas."
      ],
      reussite: "On a retrouvé quelque chose. Quoi ? De quelle couleur ? Où ? Mystère. Le commis en a fait quarante comme ça avant midi.",
      trouve: "Avec <code>PUT</code>, tout champ qu'on oublie est perdu."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il a aussi voulu déclarer <em>un</em> chapeau. La réponse tardait. Il a renvoyé la lettre. Puis encore une fois, pour être sûr.",
      demande: "Combien de chapeaux au registre, maintenant ?",
      montre: ["POST /objets", "", "{ \"quoi\": \"un chapeau\" }", "###", "POST /objets", "", "{ \"quoi\": \"un chapeau\" }", "###", "POST /objets", "", "{ \"quoi\": \"un chapeau\" }"],
      reponses: ["3"],
      faux: [
        { t: "1", non: "La tour ne se souvient pas des lettres précédentes. Chaque fois, c'est un chapeau tout neuf." },
        { t: "2", non: "Il l'a envoyée, renvoyée, puis encore une fois." }
      ],
      preuve: { lang: "http", voir: "nombre", dans: ["@", "###", "GET /objets?quoi=un+chapeau"] },
      indices: [
        "<code>POST</code> ajoute une fiche.",
        "Elle ne sait pas qu'on lui a déjà demandé la même chose.",
        "Une lettre, un chapeau."
      ],
      reussite: "Trois chapeaux, pour une seule tête. Avec un autre verbe, trois lettres pareilles n'auraient rien changé de plus que la première. Pas avec celui-là.",
      trouve: "<code>GET</code>, <code>PUT</code>, <code>DELETE</code> peuvent se répéter sans dégâts : ils sont idempotents. <code>POST</code>, non."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à réparer. L'écharpe, l'objet 8, n'a plus de couleur ni de lieu. Tu les connais encore : jaune, sur le pont. Et il ne faut pas perdre le « trouvé », qui est juste.",
      demande: "Écris la lettre : le verbe et le chemin, une ligne vide, puis un corps avec <code>couleur</code> et <code>lieu</code>.",
      reponses: ["PATCH /objets/8\n\n{ \"couleur\": \"jaune\", \"lieu\": \"le pont\" }", "PATCH /objets/8\n\n{ \"lieu\": \"le pont\", \"couleur\": \"jaune\" }"],
      faux: [
        { t: "PUT /objets/8\n\n{ \"couleur\": \"jaune\", \"lieu\": \"le pont\" }", non: "La couleur revient, et le « trouvé » s'en va. Tu viens de faire comme le commis." },
        { t: "PATCH /objets\n\n{ \"couleur\": \"jaune\", \"lieu\": \"le pont\" }", non: "Tu retouches toute la pile ? Il faut dire laquelle." },
        { t: "POST /objets\n\n{ \"couleur\": \"jaune\", \"lieu\": \"le pont\" }", non: "Cela fait une fiche de plus, jaune, sur un pont, et l'écharpe attend toujours." }
      ],
      preuve: { lang: "http", serveur: { tables: { objets: [{ id: 5, quoi: "un parapluie", couleur: "vert", lieu: "le marché", trouve: true }, { id: 8, quoi: "une écharpe", trouve: true }] } }, codes: "200" },
      indices: [
        "On n'envoie que ce qui change.",
        "Le chemin mène à une seule fiche : son numéro est dans le récit.",
        "Le verbe de la petite pièce qu'on coud."
      ],
      reussite: "Jaune. Le pont. Trouvée. Tison a refait les trente-neuf autres, de mémoire. Il y a une brouette rose dont personne ne voudra entendre parler."
    }
  ],
  fin: "Le commis a gardé le numéro 1 pour la fin. « Une fiche sans nom, personne ne la réclamera. » Il écrit <code>DELETE</code>, très droit, et glisse la lettre. La réponse ressort aussitôt. Il la lit. Il pâlit. Il la relit. Il n'y a presque rien dessus. Trois chiffres. « 405, dit-il. C'est grave ? »",
  acquis: "Tu sais choisir entre les cinq méthodes, et tu sais laquelle ne se répète pas.",
  suite: "Un nombre, tout en haut de chaque réponse. Cachet dit que c'est un numéro de dossier, et la ville le croit. Tison a commencé une collection : 200, 201, 404. Ce ne sont pas des dossiers. Ce sont des mots. Elle n'a droit qu'à ceux-là."
};
