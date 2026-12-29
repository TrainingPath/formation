/* Leçon 6 — « Le Casse à l'envers », épisode 6 : while, for, break et continue, la boucle infinie.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "Devant la même porte",
  decor: "enfilade-groom",
  avant: "L'équipe de Maraude a des uniformes, et une règle : entrer les mains vides. Ce soir, repérage dans l'Enfilade.",
  debut: "Flèche vous fait entrer par la porte de service, à l'heure du linge. Et la voilà : un couloir si long que le bout se perd. 4004. 4008. 4012. « On marche, on compte, souffle le lézard. Et on sait d'avance où l'on s'arrête. Sinon, on ne s'arrête pas. »",
  but: "Traverse l'Enfilade jusqu'au bout sans te perdre.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Les numéros avancent de quatre en quatre : c'est la taille d'une chambre à entier. Maraude compte à voix basse, tant qu'on n'a pas atteint le tournant.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int porte = 4004;", "while (porte < 4016) {", "    printf(\"%d\\n\", porte);", "    porte += 4;", "}"],
      reponses: ["4004\n4008\n4012"],
      faux: [
        { t: "4004\n4008\n4012\n4016", non: "Quand la porte vaut 4016, elle n'est plus <em>strictement</em> plus petite que 4016." },
        { t: "4008\n4012\n4016", non: "On affiche avant d'avancer : la première est 4004." },
        { t: "4004\n4005\n4006", non: "On avance de quatre à chaque tour." }
      ],
      preuve: { lang: "c" },
      indices: [
        "À chaque tour : on teste, on affiche, on avance.",
        "Pars de 4004, et ajoute quatre.",
        "Arrête-toi dès que le test est faux."
      ],
      reussite: "Trois portes, puis le tournant. Derrière la deuxième, quelqu'un ronfle en majuscules.",
      trouve: "<code>while</code> : tant que c'est vrai, on refait un tour."
    },
    {
      type: "toucher", code: true,
      recit: "« Ça fait trois fois qu'on passe devant ce tableau », dit Tison. C'est vrai. Les pantoufles, sous le tableau, sont les mêmes. Le couloir tourne en rond, et vous avec.",
      demande: "Quelle ligne vous fait sortir après trois passages ?",
      montre: ["int pas = 0;", "while (pas < 3) {", "    printf(\"meme porte, \");", "    @", "}", "printf(\"sortis\\n\");"],
      choix: [
        { t: "pas = 0;", non: "Tu repars à zéro à chaque tour. On en a pour l'éternité." },
        { t: "pas++;", oui: true },
        { t: "break;", non: "Tu sors, mais dès le premier passage. Il fallait en voir trois." },
        { t: "printf(\"%d\", pas);", non: "Le regarder ne le fait pas avancer." }
      ],
      preuve: { lang: "c", sortie: "meme porte, meme porte, meme porte, sortis" },
      indices: [
        "La boucle attend que <code>pas</code> arrive à trois.",
        "Or rien ne le change.",
        "À chaque tour, il doit gagner un."
      ],
      reussite: "Un, deux, trois, et le mur du fond s'écarte. « Une boucle qui n'avance pas, dit Flèche, c'est une prison avec un tapis. »",
      trouve: "Dans la boucle, quelque chose doit avancer vers la sortie."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Consigne de Maraude pour l'aile des dormeurs : on saute les portes paires, il y a du parquet. Et à la septième, demi-tour, quoi qu'il arrive.",
      demande: "Qu'affiche ce programme ?",
      montre: ["for (int i = 1; i <= 10; i++) {", "    if (i == 7) break;", "    if (i % 2 == 0) continue;", "    printf(\"%d\\n\", i);", "}"],
      reponses: ["1\n3\n5"],
      faux: [
        { t: "1\n3\n5\n7", non: "À sept, on sort <em>avant</em> d'afficher." },
        { t: "1\n3\n5\n9", non: "<code>break</code> ne saute pas un tour : il quitte la boucle pour de bon." },
        { t: "2\n4\n6", non: "<code>continue</code> passe au tour suivant : ce sont justement les pairs qu'on n'affiche pas." }
      ],
      preuve: { lang: "c" },
      indices: [
        "<code>continue</code> saute la fin du tour. <code>break</code> quitte la boucle.",
        "Un nombre pair divisé par deux ne laisse aucun reste.",
        "Suis <code>i</code>, un par un, jusqu'à sept."
      ],
      reussite: "Une, trois, cinq. À la septième porte, une plaque : SEGMONDE, BAIN. Demi-tour, quoi qu'il arrive.",
      trouve: "<code>continue</code> saute un tour, <code>break</code> quitte la boucle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le jour du casse, il faudra annoncer les paliers, ni un de trop, ni un de moins. Flèche tend l'oreille : c'est lui qui répétera.",
      demande: "Écris la boucle <code>for</code> qui affiche les nombres de 1 à 5, un par ligne, avec un compteur <code>i</code>.",
      reponses: [
        "for (int i = 1; i <= 5; i++) {\n    printf(\"%d\\n\", i);\n}",
        "for (int i = 1; i < 6; i++) {\n    printf(\"%d\\n\", i);\n}",
        "for (int i = 1; i <= 5; i++) printf(\"%d\\n\", i);",
        "for (int i = 1; i <= 5; ++i) {\n    printf(\"%d\\n\", i);\n}",
        "for (int i = 1; i <= 5; i += 1) {\n    printf(\"%d\\n\", i);\n}"
      ],
      faux: [
        { t: "for (int i = 1; i < 5; i++) {\n    printf(\"%d\\n\", i);\n}", non: "Tu t'arrêtes à quatre. Le cinquième palier grince encore." },
        { t: "for (int i = 0; i <= 5; i++) {\n    printf(\"%d\\n\", i);\n}", non: "Six paliers ! Tu as commencé à zéro." },
        { t: "for (int i = 1, i <= 5, i++) {\n    printf(\"%d\\n\", i);\n}", non: "Dans les parenthèses d'un <code>for</code>, on sépare avec des points-virgules." },
        { t: "for (int i = 1; i <= 5; i++) {\n    printf(\"i\\n\");\n}", non: "Tu cries « i » cinq fois. Il faut un marqueur, et la variable derrière." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "1\n2\n3\n4\n5" },
      indices: [
        "Trois parties entre parenthèses : le départ, la condition, le pas.",
        "On part de un, on continue jusqu'à cinq compris, on avance de un.",
        "Dans le corps, un seul affichage, avec le marqueur des entiers."
      ],
      reussite: "Un, deux, trois, quatre, cinq. Vous êtes en bas du dernier palier. Il fait chaud, tout à coup."
    }
  ],
  fin: "Le bout du couloir. Un escalier, et un souffle tiède qui monte. La voix est toute proche. « … neuf mille neuf cent quatre-vingt-dix-huit… neuf mille neuf cent quatre-vingt-dix-neuf… » Un blanc. Puis un soupir, si triste que les lampes baissent.",
  acquis: "Tu sais répéter un geste, et surtout t'arrêter.",
  suite: "« Dix mille, dit Maraude dans un souffle. Il devrait y en avoir dix mille. » Elle a la patte sur sa poche. C'est le moment que choisit Tison, qui s'ennuie, pour tourner une poignée. Ce n'est même pas la bonne rangée."
};
