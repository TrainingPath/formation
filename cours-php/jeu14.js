/* Leçon 14 — « Le Col-qui-Gronde », épisode 14 : HTTP oublie tout, les cookies, les sessions, header et exit.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Le biscuit numéro 1",
  decor: "cuisine",
  avant: "Quelqu'un glisse de faux bons parmi les vrais. Pour reconnaître les clients, Aldegonde a une idée : un biscuit numéroté pour chacun.",
  debut: "Dix-sept couverts ce soir. Aldegonde a cuit dix-sept biscuits ronds, au beurre, avec un numéro en sucre. La règle est simple : au premier bon, la cuisine donne un biscuit. Ensuite, le client le glisse avec chaque commande, et elle sait à qui elle parle. « Enfin, dit-elle, je vais les connaître un par un. »",
  but: "Donne une mémoire à la cuisine, et découvre qui sont ses clients.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "D'abord, le problème. Persil envoie deux bons à la suite, à une minute d'écart. À chaque bon, la recette repart de zéro. Les variables, elles, ont été jetées avec les épluchures.",
      demande: "La page est demandée deux fois. Que reçoit Persil, en deux lignes ?",
      montre: ["// demandée deux fois de suite", "$visites = ($visites ?? 0) + 1;", "echo \"Visite numéro $visites\";"],
      reponses: ["Visite numéro 1\nVisite numéro 1"],
      faux: [
        { t: "Visite numéro 1\nVisite numéro 2", non: "Il faudrait que la cuisine se souvienne. Or, entre deux demandes, elle oublie tout." },
        { t: "Visite numéro 0\nVisite numéro 1", non: "On ajoute 1 avant d'afficher. Et entre les deux demandes, que reste-t-il ?" },
        { t: "Visite numéro 0\nVisite numéro 0", non: "Le zéro de secours, plus un." }
      ],
      preuve: { lang: "php", requetes: ["GET", "GET"] },
      indices: [
        "Chaque demande exécute le script depuis le début.",
        "À la fin d'un script, toutes ses variables disparaissent.",
        "La deuxième fois ressemble donc beaucoup à la première."
      ],
      reussite: "« Bonsoir, première visite ? » À chaque bon, la même question. Dix ans que ça dure. « Quelle honte, dit l'ogresse. Ils doivent nous croire idiots. »",
      trouve: "D'une demande à l'autre, le serveur oublie tout."
    },
    {
      type: "ordonner", code: true,
      recit: "Voilà le biscuit. Le client n'emporte que le numéro ; la cuisine garde la fiche dans un tiroir. Encore faut-il ouvrir le tiroir avant de parler, sinon c'est trop tard.",
      demande: "Remets la recette dans l'ordre : ouvrir la session, compter, puis répondre.",
      morceaux: ["session_start();", "$_SESSION[\"visites\"] = ($_SESSION[\"visites\"] ?? 0) + 1;", "echo \"Visite numéro \" . $_SESSION[\"visites\"];", "echo \", bonsoir !\";"],
      preuve: { lang: "php", affiche: true, sortie: "Visite numéro 1, bonsoir !\nVisite numéro 2, bonsoir !\nVisite numéro 3, bonsoir !", requetes: ["GET", "GET", "GET"] },
      indices: [
        "Le biscuit part avec les en-têtes, avant le moindre texte.",
        "On ouvre le tiroir en premier, toujours.",
        "On compte ensuite, et on parle en dernier."
      ],
      reussite: "Un, deux, trois. Pour la première fois, la cuisine se souvient de quelqu'un. Aldegonde relit le chiffre 3 comme si c'était un poème.",
      trouve: "<code>session_start()</code> d'abord, avant tout affichage."
    },
    {
      type: "toucher", code: true,
      recit: "Dans le tiroir du bas, il y a la caisse : neuf cent trente pièces d'or, tièdes. Pas question de l'ouvrir à un bon violet. Sans biscuit, on renvoie à l'entrée.",
      demande: "Que faut-il ajouter pour que la caisse ne parte jamais chez un inconnu ?",
      montre: ["session_start();", "if (!isset($_SESSION[\"nom\"])) {", "    header(\"Location: entree.php\");", "    @", "}", "echo \"La caisse est sous l'évier\";"],
      choix: [
        { t: "echo \"Dehors !\";", non: "Tu lui cries dessus, puis tu lui dis où est la caisse." },
        { t: "session_start();", non: "Le tiroir est déjà ouvert. Et la suite du script continue comme si de rien n'était." },
        { t: "exit;", oui: true },
        { t: "// ne rien dire", non: "Un commentaire n'arrête personne. La dernière ligne part quand même, derrière la redirection." }
      ],
      preuve: { lang: "php", sortie: "→ entree.php", requetes: ["GET"] },
      indices: [
        "<code>header</code> montre la sortie, mais ne ferme pas la porte.",
        "Tant que rien ne l'arrête, le script va jusqu'au bout.",
        "Un seul mot, qui veut dire « sortie »."
      ],
      reussite: "La redirection part, et plus rien d'autre. « Montrer la porte ne suffit pas, dit Tison. Il faut aussi se taire. »",
      trouve: "Après <code>header(\"Location: …\")</code>, toujours <code>exit;</code>"
    },
    {
      type: "toucher",
      recit: "Aldegonde veut écrire sur le biscuit le nom, l'âge et ce que chacun a payé, « pour gagner du temps ». Tison croque un coin pour réfléchir.",
      demande: "Pourquoi vaut-il mieux garder tout ça dans la session ?",
      choix: [
        { t: "« Parce que le biscuit est chez le client : il peut lire dessus, et gratter le sucre. »", oui: true },
        { t: "« Parce qu'un biscuit disparaît à chaque commande. »", non: "Au contraire : il peut durer des jours. C'est même tout l'intérêt." },
        { t: "« Parce que le client ne voit pas ses biscuits, il les perdrait. »", non: "Si, il peut les voir. Et c'est justement le problème." },
        { t: "« Parce que la session est plus rapide à cuire. »", non: "Ce n'est pas une question de vitesse. Demande-toi plutôt où se trouve chaque chose." }
      ],
      indices: [
        "Où est rangé un cookie ? Où est rangée une session ?",
        "Ce qui est chez le client, le client peut le modifier.",
        "La session reste en cuisine."
      ],
      reussite: "Sur le biscuit, on ne mettra qu'un numéro. Le reste est dans le tiroir, et le tiroir est chez nous.",
      trouve: "Le cookie est chez le client. La session est chez nous."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Sept heures. Dix-sept bons, dix-sept noms. À chaque commande, on ouvre le tiroir du biscuit qu'on nous présente, et on y note le nom. Dix-sept biscuits, un nom sur chacun.",
      demande: "La session est ouverte. Ajoute <code>$nom</code> à la fin de la liste rangée sous <code>noms</code> dans la session.",
      montre: ["session_start();", "$nom = $_POST[\"nom\"] ?? \"?\";", "@", "echo \"Dans ce tiroir : \" . implode(\", \", $_SESSION[\"noms\"]);"],
      reponses: ["$_SESSION[\"noms\"][] = $nom;"],
      faux: [
        { t: "$_SESSION[\"noms\"] = $nom;", non: "Tu remplaces toute la liste par un seul nom. Il faut l'ajouter à la fin : pense aux crochets vides." },
        { t: "$_SESSION[] = $nom;", non: "Tu ranges le nom en vrac dans la session. Il a une liste à lui, sous <code>noms</code>." },
        { t: "$_COOKIE[\"noms\"][] = $nom;", non: "Ça, c'est ce que le client nous montre. Notre mémoire, c'est la session." },
        { t: "$_SESSION[\"noms\"] = [$nom];", non: "Une liste toute neuve à chaque bon : tu perds les noms d'avant." },
        { t: "array_push($_SESSION[\"noms\"], $nom);", non: "Bonne idée, mais au tout premier bon, la liste n'existe pas encore, et cette fonction refuse. Les crochets vides, eux, la créent." },
        { t: "$noms[] = $nom;", non: "Cette variable-là part avec les épluchures à la fin du script." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Dans ce tiroir : Cannelle\nDans ce tiroir : Cannelle, Vinaigre\nDans ce tiroir : Cannelle, Vinaigre, Muscade\nDans ce tiroir : Cannelle, Vinaigre, Muscade, Persil", requetes: ["POST nom=Cannelle", "POST nom=Vinaigre", "POST nom=Muscade", "POST nom=Persil"] },
      indices: [
        "La session est un grand tableau, avec des clés en texte.",
        "Sous la clé <code>noms</code>, il y a une liste. On veut y ajouter une case.",
        "Des crochets vides, juste après la clé."
      ],
      reussite: "Cannelle montre son biscuit. Puis Vinaigre. Puis Muscade. Tu ouvres le tiroir à chaque fois. C'est toujours le même tiroir."
    }
  ],
  decorFin: "couverts",
  fin: "Un seul biscuit a servi, le numéro 1. Dix-sept noms dans son tiroir. « Ils se le sont prêté ? » essaie Tison. Non. Il n'y a pas dix-sept clients, de l'autre côté du rideau. Il y en a un. « Ah », dit Aldegonde, sans se retourner. « Passe-moi le sel. »",
  acquis: "Tu sais donner une mémoire au serveur, et garder une porte.",
  suite: "Un seul client. Qui mange trente soupes. Et depuis quand ? Aldegonde tient un journal, elle l'a dit une fois. Il est là-haut, sur la dernière étagère, derrière la farine. Elle le regarde aussi. « Il n'y a rien d'intéressant là-dedans », dit-elle beaucoup trop vite."
};
