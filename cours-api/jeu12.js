/* Leçon 12 — « La Tour des choses perdues », épisode 12 : une erreur qui explique, tous les champs d'un coup, et jamais de trace technique.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Dire non, et dire pourquoi",
  decor: "maison-3",
  decorFin: "plan-tour",
  avant: "Honorine a vu, il y a cent ans, un petit garçon au gant violet entrer dans la tour avec une petite dragonne, et en ressortir seul. Pendant ce temps, à la Maison, on refuse des gens sans leur dire pourquoi. Alors, ils retournent écrire à la tour.",
  serveur: {
    hote: "maison.valbraise.example", enveloppe: true, erreurs: true,
    tables: { objets: [{ id: 1, quoi: "une petite dragonne" }], temoins: [] },
    sous: { temoins: ["objets", "objet"] },
    regles: { temoins: { personne: { requis: true, nombre: true }, certitude: { requis: true, de: 1, a: 5 }, recit: { requis: true, texte: true } } }
  },
  debut: "Quatre cent vingt-deux. C'est tout ce que disait le papier. « Refusé », en somme, sans un mot de plus. Le client est parti écrire à la tour, et il n'est pas le seul. La Maison sait dire non. Elle ne sait pas dire pourquoi. Tison a proposé un tampon : « ZUT ».",
  but: "Apprends à la Maison à refuser sans décourager.",
  etapes: [
    {
      type: "toucher",
      recit: "Ce client-là avait donné une certitude de 7, sur une échelle de 1 à 5, et oublié de raconter ce qu'il avait vu. Il est revenu trois fois, avec les mêmes fautes, et de plus en plus rouge.",
      demande: "Quelle réponse lui aurait permis de corriger ?",
      montre: ["POST /objets/1/temoins", "", "{ \"personne\": 12, \"certitude\": 7, \"recit\": \"\" }"],
      choix: [
        { t: "{ \"erreur\": \"Refusé.\" }", non: "Il l'avait compris tout seul." },
        { t: "{ \"erreur\": { \"code\": \"VALIDATION\", \"message\": \"certitude invalide.\" } }", non: "Il corrige, il refait la queue… et il apprend qu'il y avait <em>aussi</em> autre chose." },
        { t: "{ \"erreur\": { \"code\": \"VALIDATION\", \"message\": \"2 champs sont invalides.\", \"details\": { \"certitude\": [\"doit être un entier entre 1 et 5\"], \"recit\": [\"ne peut pas être vide\"] } } }", oui: true }
      ],
      preuve: { lang: "http", voir: "corps" },
      indices: [
        "Que lui faut-il pour ne revenir qu'une seule fois ?",
        "Le nom de chaque champ fautif, et ce qu'on y attendait.",
        "Tous d'un coup."
      ],
      reussite: "« Certitude, de 1 à 5. Récit, pas vide. » Il corrige au comptoir, en deux coups de crayon. Il dit même merci. Tison range son tampon.",
      trouve: "Une erreur utile : un code stable, un message, et tous les champs fautifs à la fois."
    },
    {
      type: "ecrire", comme: "code",
      recit: "À une autre, le papier dit maintenant : <code>certitude</code>, un entier entre 1 et 5 ; <code>recit</code>, ne peut pas être vide. Elle te tend sa lettre refusée. « J'ai vu tomber une clé. J'en suis presque sûre. »",
      demande: "Récris le corps de sa lettre, pour qu'elle passe.",
      montre: ["# refusé : { \"personne\": 14, \"certitude\": 9, \"recit\": \"\" }", "POST /objets/1/temoins", "", "@"],
      reponses: ["{ \"personne\": 14, \"certitude\": 4, \"recit\": \"J'ai vu tomber une clé.\" }"],
      faux: [
        { t: "{ \"personne\": 14, \"certitude\": 9, \"recit\": \"J'ai vu tomber une clé.\" }", non: "Encore 422, mais il ne reste qu'un champ dans les détails. Tu y es presque." },
        { t: "{ \"personne\": 14, \"certitude\": \"4\", \"recit\": \"J'ai vu tomber une clé.\" }", non: "Entre guillemets, 4 n'est pas un entier : c'est un mot qui lui ressemble." },
        { t: "{ \"certitude\": 4, \"recit\": \"J'ai vu tomber une clé.\" }", non: "Et <code>personne</code> ? Il était juste, dans sa lettre : il fallait le garder." }
      ],
      preuve: { lang: "http", voir: "codes", codes: "201" },
      indices: [
        "Garde ce qui n'est pas dans la liste des fautes.",
        "Un nombre entier, sans guillemets, entre 1 et 5.",
        "Et une phrase entre guillemets doubles."
      ],
      reussite: "201, du premier coup. « Ici, quand on vous refuse, on vous aide », dit-elle à la file. La file a l'air impatiente d'être refusée.",
      trouve: "Le <code>code</code> est pour les programmes, il ne change jamais. Le <code>message</code> est pour les gens."
    },
    {
      type: "toucher",
      recit: "Là-haut, soudain, trop de lettres à la fois. La tour lâche un 500. Et au lieu d'un mot d'excuse, tout ce qu'elle a dans le ventre descend par le tuyau.",
      demande: "Si la Maison tombe en panne, un jour, que devra-t-elle répondre ?",
      montre: ["HTTP/1.1 500 Internal Server Error", "Content-Type: text/plain", "", "Traceback (most recent call last):", "  File \"/tour/etage1/queue.py\", line 88", "  File \"/tour/etage4/dos.py\", line 12", "  File \"/tour/etage7/tete.py\", line 1, in soupirer", "TropDeLettres: 4800"],
      choix: [
        { t: "La même chose : au moins, c'est honnête", non: "N'importe qui vient de lire le plan de la tour, étage par étage. Nous aussi, d'ailleurs." },
        { t: "500, un message simple, et une référence pour retrouver le détail chez nous", oui: true },
        { t: "200, pour n'inquiéter personne", non: "Tout irait bien, et rien ne marcherait. C'est la réponse la plus inquiétante du monde." }
      ],
      preuve: { lang: "http", serveur: { hote: "tour.valbraise.example", panne: [500, "Traceback (most recent call last):\n  File \"/tour/etage1/queue.py\", line 88\n  File \"/tour/etage4/dos.py\", line 12\n  File \"/tour/etage7/tete.py\", line 1, in soupirer\nTropDeLettres: 4800"] }, ecran: ["GET /objets/1"] },
      indices: [
        "Que peut faire quelqu'un de malhonnête avec tous ces noms de fichiers ?",
        "Le détail nous est utile, à nous. Pas au client.",
        "Un code, un mot poli, un numéro à nous donner."
      ],
      reussite: "Le détail reste dans nos cahiers, et le client reçoit un numéro à nous montrer. Tison, lui, a gardé la feuille. Il a sorti ses crayons.",
      trouve: "En panne : 500, un message neutre, une référence. Jamais la trace : c'est le plan du serveur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Cette fois, c'est toi, la Maison. On vient de te donner une <code>certitude</code> de 12. Il faut refuser, comme il faut : une enveloppe, <code>erreur</code>, avec tout dedans.",
      demande: "Écris le corps entier : <code>code</code> (VALIDATION), <code>message</code>, et <code>details</code>, avec une liste de messages pour <code>certitude</code>.",
      reponses: ["{ \"erreur\": { \"code\": \"VALIDATION\", \"message\": \"1 champ est invalide.\", \"details\": { \"certitude\": [\"doit être un entier entre 1 et 5\"] } } }"],
      faux: [
        { t: "{ \"code\": \"VALIDATION\", \"message\": \"1 champ est invalide.\", \"details\": { \"certitude\": [\"doit être un entier entre 1 et 5\"] } }", non: "Il manque l'enveloppe. C'est elle qui est toujours pareille, pour toutes les erreurs." },
        { t: "{ \"erreur\": { \"code\": \"VALIDATION\", \"message\": \"1 champ est invalide.\", \"details\": { \"certitude\": \"doit être un entier entre 1 et 5\" } } }", non: "Une <em>liste</em> de messages : il peut y en avoir deux pour le même champ." },
        { t: "{ \"erreur\": { \"message\": \"1 champ est invalide.\", \"details\": { \"certitude\": [\"doit être un entier entre 1 et 5\"] } } }", non: "Les gens comprendront. Les programmes, eux, cherchent le <code>code</code>." }
      ],
      preuve: { lang: "http", voir: "forme" },
      indices: [
        "Une accolade, <code>\"erreur\"</code>, puis une seconde accolade.",
        "Trois champs dedans : deux textes, et un objet.",
        "Dans <code>details</code>, le nom du champ fautif, puis des crochets."
      ],
      reussite: "Clair, complet, et toujours la même enveloppe. Dehors, on se passe les refus de main en main. « Ça y est, dit Tison derrière toi. J'ai fini mon dessin. »"
    }
  ],
  fin: "Trois étages, traversés par le même corps. La queue au premier. Le dos au quatrième. La tête au septième, contre le toit. Tison tourne la feuille vers vous. « Elle est entrée toute petite, dit-il. Elle a grandi. Elle prend toute la place. Il n'y en avait plus pour une porte. »",
  acquis: "Tu sais écrire une erreur qui aide, et cacher ce qui ne regarde personne.",
  suite: "Plus personne ne claque la porte. On revient, même, pour montrer à un cousin comme on y est bien refusé. Mais ce matin, la mairie a livré une caisse. Mille formulaires, imprimés, tous pareils. Le facteur en lit un, et pâlit. « On ne pourra plus jamais rien changer. »"
};
