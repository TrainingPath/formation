/* Leçon 4 — « Le Casse à l'envers », épisode 4 : scanf, le &, %lf, vérifier la lecture.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "La trappe de Segmonde",
  decor: "cave",
  avant: "Le plan de Maraude est à l'envers : entrer chez un dragon, au bout de dix mille portes, pour lui rendre ce qu'elle a pris il y a soixante ans.",
  debut: "À l'entrée de l'Enfilade, il y a Segmonde, la concierge. Une trolle en pantoufles. Elle pose une question par la trappe, et range ta réponse. Si tu ne dis pas <em>où</em> la ranger, elle la jette, et toi avec. Alors on répète. Tison fait la trolle.",
  but: "Apprends à répondre par la trappe.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Demandez toujours l'avis du Mur », dit Maraude en toquant aux briques. « <code>-Wall</code>. Il voit tout, il ne crie jamais, et personne ne l'écoute. » Une voix de vieux plâtre s'éclaircit la gorge.",
      demande: "Compilé avec <code>-Wall</code>, à quelle ligne le Mur fait-il une remarque ?",
      choix: [
        { t: "int age = 0;", non: "Une chambre à entier, remplie en entrant. Le Mur approuve." },
        { t: "printf(\"Ton age ? \");", non: "La question. Pas de retour à la ligne, pour répondre juste à côté : c'est très bien." },
        { t: "scanf(\"%d\", age);", oui: true },
        { t: "printf(\"%d ans\\n\", age);", non: "Pour <em>afficher</em>, on donne la valeur. C'est pour <em>ranger</em> qu'il faut autre chose." }
      ],
      preuve: { lang: "c", refuse: true, options: { averti: true } },
      indices: [
        "Ranger une réponse demande de savoir où est la chambre.",
        "On ne donne pas ce qu'il y a dans la chambre, mais son adresse.",
        "Il manque un petit signe devant un nom."
      ],
      reussite: "« Ranger, oui, dit le Mur. Mais <em>où</em> ? » Il manque le <code>&</code>. Sans lui, Segmonde range ta réponse à une porte prise au hasard.",
      trouve: "Pour ranger, <code>scanf</code> veut l'adresse : <code>&</code> devant le nom."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison, un torchon sur la tête, tend la patte par une boîte à chaussures : « Deux nombres. L'aile, puis l'étage. — Trois, et sept. » Il range chacun à son adresse.",
      demande: "On tape : <code>3 7</code>. Qu'affiche ce programme ?",
      montre: ["int aile, etage;", "scanf(\"%d %d\", &aile, &etage);", "printf(\"%d\\n\", aile * 10 + etage);"],
      reponses: ["37"],
      faux: [
        { t: "10", non: "On ne les ajoute pas : la première est multipliée par dix." },
        { t: "73", non: "Le premier nombre tapé va dans la première adresse." },
        { t: "3 7", non: "Une seule valeur est affichée : le résultat du calcul." }
      ],
      preuve: { lang: "c", entree: "3 7" },
      indices: [
        "Les nombres tapés se rangent dans l'ordre des adresses.",
        "<code>aile</code> reçoit 3, <code>etage</code> reçoit 7.",
        "Il reste à faire le calcul."
      ],
      reussite: "« Trente-sept », annonce Tison en claquant le couvercle. Il s'est pincé une griffe. Il reste dans son rôle.",
      trouve: "Les réponses se rangent dans l'ordre des adresses."
    },
    {
      type: "toucher", code: true,
      recit: "« Poids des bagages ? » C'est la question piège. Pour lire un nombre à virgule, il ne faut pas employer le même marqueur que pour l'afficher. Le Mur toussote déjà.",
      demande: "Quel marqueur lit un <code>double</code> ?",
      montre: ["double kilos = 0;", "scanf(@, &kilos);", "printf(\"%.2f\\n\", kilos);"],
      choix: [
        { t: "\"%f\"", non: "Celui-là sert à <em>afficher</em>. À la lecture, il croit que la chambre est deux fois plus petite." },
        { t: "\"%d\"", non: "C'est pour un entier. La virgule resterait coincée dans la trappe." },
        { t: "\"%lf\"", oui: true },
        { t: "\"%.2f\"", non: "Le nombre de décimales, c'est une affaire d'affichage." }
      ],
      preuve: { lang: "c", entree: "0.02", sortie: "0.02", options: { averti: true } },
      indices: [
        "Un <code>double</code> est plus long qu'un <code>float</code>.",
        "Le marqueur de lecture porte une lettre de plus.",
        "Une lettre qui veut dire « long », devant le « f »."
      ],
      reussite: "Zéro virgule zéro deux. « Vingt grammes, dit Tison d'une grosse voix. C'est suspect. DEHORS. »",
      trouve: "Lire un <code>double</code> : <code>%lf</code>. L'afficher : <code>%f</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et si quelqu'un répond n'importe quoi ? Flèche a vu un vendeur de brosses répondre « bonjour » à la place d'un nombre. On cherche encore ses brosses. <code>scanf</code> dit pourtant combien de réponses il a réussi à ranger.",
      demande: "Lis un entier dans <code>n</code>. Si la lecture échoue, affiche <code>Invalide</code> et passe à la ligne.",
      montre: ["int n = 0;", "@", "printf(\"n vaut %d\\n\", n);"],
      reponses: [
        "if (scanf(\"%d\", &n) != 1) { printf(\"Invalide\\n\"); }",
        "if (scanf(\"%d\", &n) != 1) printf(\"Invalide\\n\");",
        "if (scanf(\"%d\", &n) == 0) { printf(\"Invalide\\n\"); }",
        "if (scanf(\"%d\", &n) < 1) { printf(\"Invalide\\n\"); }"
      ],
      faux: [
        { t: "scanf(\"%d\", &n);\nif (n != 1) { printf(\"Invalide\\n\"); }", non: "<code>n</code>, c'est ce qu'on a lu. Ce qui compte, c'est ce que <code>scanf</code> <em>répond</em>." },
        { t: "if (scanf(\"%d\", &n) == 1) { printf(\"Invalide\\n\"); }", non: "Un, c'est quand il a bien rangé une réponse. Tu grondes les bons élèves." },
        { t: "if (scanf(\"%d\", n) != 1) { printf(\"Invalide\\n\"); }", non: "Et l'adresse ? Il range ta réponse n'importe où." },
        { t: "scanf(\"%d\", &n);", non: "S'il échoue, personne ne le saura." }
      ],
      preuve: { lang: "c", affiche: true, entree: "12 bonjour", sortie: "n vaut 12\nInvalide\nn vaut 0", dans: ["for (int tour = 0; tour < 2; tour++) {", "@", "}"] },
      indices: [
        "<code>scanf</code> rend un nombre : combien de valeurs il a rangées.",
        "On en attend une. Si ce n'est pas une, c'est raté.",
        "Mets l'appel directement dans les parenthèses du <code>if</code>, et compare sa réponse à 1."
      ],
      reussite: "Douze : accepté. Bonjour : invalide. Le Mur soupire d'aise. On ne l'avait pas écouté depuis longtemps."
    }
  ],
  fin: "Tison est une trolle très convaincante. « DEHORS ! » crie-t-il pour la vingtième fois, en brandissant un balai. Maraude ne rit pas. « La vraie ne le dit qu'une fois. » Et elle se frotte l'épaule, comme si c'était hier.",
  acquis: "Tu sais lire une réponse, la ranger à la bonne adresse, et vérifier qu'elle y est.",
  suite: "« Et elle me posera une autre question, ajoute-t-elle. La même à chacun. <em>Que rapportes-tu ?</em> Celle-là, on ne peut pas la répéter. » Flèche fixe ses papiers. Pour une fois, il a l'air d'avoir deviné <em>quoi</em>."
};
