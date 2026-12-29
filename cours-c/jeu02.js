/* Leçon 2 — « Le Casse à l'envers », épisode 2 : variables, types, spécificateurs, const, la variable non initialisée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "Ce que le précédent a laissé",
  decor: "cave",
  avant: "Maraude, voleuse à la retraite, monte un dernier coup : l'Enfilade, un château aux dix mille portes. Et tu fais partie de l'équipe.",
  debut: "Sur la table, une maquette : un couloir, des portes, des étiquettes. « Chaque chambre a un nom, une taille, et une seule sorte de locataire, dit Maraude. On l'annonce avant d'entrer. Après, c'est trop tard. » Tison compte les portes. Il perd le fil à douze.",
  but: "Apprends à remplir les chambres de l'Enfilade.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Elle remplit la maquette, chambre par chambre. Un nombre entier. Un nombre à virgule. Une seule lettre. Et une plaque, vissée au mur : celle-là, plus personne n'y touche.",
      demande: "Quelle ligne le compilateur refuse-t-il ?",
      choix: [
        { t: "int portes = 10000;", non: "Un entier dans une chambre à entier." },
        { t: "double poids = 2.5;", non: "Un nombre à virgule, écrit avec un point." },
        { t: "char aile = 'B';", non: "Une seule lettre, entre apostrophes. C'est exactement ça." },
        { t: "const int mains = 2;", non: "Vissée dès le départ, avec sa valeur." },
        { t: "portes = portes + 1;", non: "Cette chambre-là n'est pas vissée : on peut changer ce qu'il y a dedans." },
        { t: "mains = 3;", oui: true }
      ],
      preuve: { lang: "c", refuse: true },
      indices: [
        "Toutes les déclarations sont en ordre.",
        "Un mot, sur l'une d'elles, interdit d'y revenir.",
        "Quelle ligne essaie quand même ?"
      ],
      reussite: "« Deux mains, c'est vissé, dit Maraude. Si vous en trouvez une troisième dans le noir, vous la laissez où elle est. »",
      trouve: "Un type par chambre, et <code>const</code> pour ce qui ne bouge plus."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Maintenant, lisez-moi l'étiquette. » Des trous dans la phrase, et les réponses à la suite, dans l'ordre. Il ne faut pas se tromper de trou.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int porte = 4100;", "double largeur = 1.5;", "char aile = 'B';", "printf(\"Porte %d, aile %c, %.2f m\\n\", porte, aile, largeur);"],
      reponses: ["Porte 4100, aile B, 1.50 m"],
      faux: [
        { t: "Porte 4100, aile B, 1.5 m", non: "<code>%.2f</code> demande deux chiffres après la virgule, même s'il faut ajouter un zéro." },
        { t: "Porte %d, aile %c, %.2f m", non: "Ces marqueurs sont des trous : chacun est rempli par une valeur." },
        { t: "Porte 4100, aile 1.50, B m", non: "Les trous se remplissent dans l'ordre des valeurs, après le texte." }
      ],
      preuve: { lang: "c" },
      indices: [
        "Trois trous, trois valeurs, dans le même ordre.",
        "Le deuxième trou attend une lettre.",
        "Le troisième garde exactement deux décimales."
      ],
      reussite: "« Porte 4100. C'est là qu'on tourne », dit Maraude. Elle n'a pas regardé le plan.",
      trouve: "<code>%d</code> un entier, <code>%c</code> une lettre, <code>%.2f</code> un nombre à virgule."
    },
    {
      type: "toucher", code: true,
      recit: "Tison a profité d'un bâillement pour poser la petite boîte bleue sur une balance. Il veut annoncer le poids du butin du siècle, à voix basse, mais avec classe.",
      demande: "Quel marqueur affiche ce poids, sans se tromper de sorte ?",
      montre: ["double kilos = 0.02;", "printf(\"Elle pese @ kilo\\n\", kilos);"],
      choix: [
        { t: "%d", non: "Pour un entier. Avec un nombre à virgule, il affiche n'importe quoi, sans même rougir." },
        { t: "%.2f", oui: true },
        { t: "%c", non: "Pour une seule lettre." },
        { t: "%s", non: "Pour un texte. Il irait chercher des lettres où il n'y en a pas." }
      ],
      preuve: { lang: "c", sortie: "Elle pese 0.02 kilo", options: { averti: true } },
      indices: [
        "La chambre est de type <code>double</code>.",
        "Le marqueur des nombres à virgule porte l'initiale de « flottant ».",
        "Avec deux décimales, tant qu'à faire."
      ],
      reussite: "Vingt grammes. « Pour le plus gros coup du siècle ? » souffle Tison. Une main gantée reprend la boîte, sans brusquerie.",
      trouve: "Le marqueur doit aller avec le type, sinon l'affichage ment."
    },
    {
      type: "toucher",
      recit: "« Une dernière chose, et elle est capitale. Là-bas, personne ne fait le ménage. Quand on vous donne une chambre, quelqu'un y a dormi avant vous. »",
      demande: "On écrit seulement <code>int chambre;</code> Que contient-elle ?",
      choix: [
        { t: "Zéro.", non: "Ce serait la moindre des politesses. Le C n'est pas poli : il ne nettoie rien." },
        { t: "Rien du tout : la chambre n'existe pas encore.", non: "Elle existe, elle a sa place et sa taille. C'est son contenu qui pose problème." },
        { t: "Ce qui traînait là : on ne peut pas savoir.", oui: true },
        { t: "Un message d'erreur.", non: "Personne ne te préviendra. Sauf si tu le demandes, avec <code>-Wall</code>." }
      ],
      indices: [
        "On a réservé la place, on n'a rien mis dedans.",
        "Personne n'est passé nettoyer.",
        "Il reste donc ce que le précédent a laissé."
      ],
      reussite: "Un bouton, une miette, un numéro sans suite. « Alors on remplit <em>toujours</em> en entrant, dit Maraude. Sinon, on parle avec un fantôme. »",
      trouve: "Une variable jamais remplie contient ce qui traînait là."
    },
    {
      type: "ecrire", comme: "code",
      recit: "À toi. Il y aura trois clés à l'anneau, et Maraude veut les entendre annoncées sans hésiter. Remplis la chambre, puis lis ce qu'il y a dedans.",
      demande: "Déclare l'entier <code>cles</code>, qui vaut 3. Puis affiche-le grâce à un marqueur, ainsi : <code>3 cles</code>, et passe à la ligne.",
      reponses: ["int cles = 3;\nprintf(\"%d cles\\n\", cles);"],
      faux: [
        { t: "int cles;\nprintf(\"%d cles\\n\", cles);", non: "La chambre n'a jamais été remplie : tu lis ce que le précédent a laissé." },
        { t: "int cles = 3;\nprintf(\"3 cles\\n\");", marche: true, non: "Et demain, quand il y en aura quatre ? Fais lire la variable, avec un marqueur." },
        { t: "int cles = 3;\nprintf(\"%d cles\\n\");", non: "Il y a un trou dans la phrase, et rien pour le remplir." },
        { t: "int cles = 3;\nprintf(\"cles cles\\n\", cles);", non: "Entre les guillemets, il faut un marqueur là où doit venir le nombre." },
        { t: "cles = 3;\nprintf(\"%d cles\\n\", cles);", non: "On annonce d'abord la sorte de locataire." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "3 cles", options: { averti: false } },
      indices: [
        "Deux lignes : on remplit, puis on affiche.",
        "Le marqueur des entiers se met dans le texte, devant le mot.",
        "Et la variable vient après la virgule."
      ],
      reussite: "« Trois clés. » L'anneau tinte. Il y en a une quatrième, toute petite, rouillée. Maraude ne dit pas ce qu'elle ouvre."
    }
  ],
  fin: "« Et la vraie Enfilade, demande Tison, elle est longue comment ? » Maraude souffle la lampe. « Quatre heures de marche. Personne n'est jamais allé jusqu'au bout. » Un temps, dans le noir. « Sauf moi. J'avais sept ans. »",
  acquis: "Tu sais ranger une valeur dans une variable du bon type, et la relire.",
  suite: "On gratte à la porte de la cave. Deux coups, un silence, un coup. Un lézard en uniforme rouge se glisse à l'intérieur, un paquet de petits papiers sous le bras. Sur chaque papier, un numéro. Rien d'autre."
};
