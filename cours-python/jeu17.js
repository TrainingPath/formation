/* Leçon 17 — « La Ville qui mue », épisode 17 : le mode « a », lire ligne par ligne, le JSON, écrire dans un fichier.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "Une lettre de cent ans",
  decor: "tuyaux",
  avant: "Vipérine est revenue à sa fenêtre. Personne ne la percera : elle a un nom. Reste à savoir qui lui a planté ce Clou, et comment l'enlever.",
  debut: "Dans la cave de la mairie, un rouleau blanc, sec, qui craque. « C'est ma peau, dit Vipérine. Une ancienne. » La fondatrice a écrit dessus, il y a cent ans. Ce qu'on dit s'envole. Ce qu'on pense s'oublie. Mais ce qui est écrit là a attendu.",
  but: "Lis la lettre de la fondatrice, et réponds-lui.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« D'abord, la date de lecture, en bas, dit le bourgmestre. C'est le règlement. » Hallebarde lui attrape le poignet. Il allait commettre une très grosse bêtise.",
      demande: "Comment ouvrir la lettre, pour ajouter une ligne sans rien effacer ?",
      montre: ["with open(\"lettre.txt\", @) as f:", "    f.write(\"Lue le 17 mars.\\n\")"],
      choix: [
        { t: "\"w\"", non: "Celui-là efface tout avant d'écrire. Cent ans d'attente, et il ne resterait que ta date." },
        { t: "\"r\"", non: "Celui-là ouvre pour lire. L'encre glisse dessus sans rien laisser." },
        { t: "\"a\"", oui: true },
        { t: "\"ajouter\"", non: "Python ne connaît que les initiales, et en anglais." }
      ],
      preuve: { lang: "python", dans: ["with open(\"lettre.txt\", \"w\") as f:", "    f.write(\"Pardonnez-moi.\\n\")", "", "@", "", "with open(\"lettre.txt\", \"r\") as f:", "    print(f.read())"], sortie: "Pardonnez-moi.\nLue le 17 mars." },
      indices: [
        "Trois façons d'ouvrir : lire, écrire en effaçant, ou ajouter à la fin.",
        "« Ajouter » se dit <code>append</code>. On n'en garde que l'initiale.",
        "Une seule lettre, la première de l'alphabet."
      ],
      reussite: "La date se pose tout en bas, sans toucher au reste. Le bourgmestre transpire. « J'allais tout effacer », dit-il. « On sait », dit tout le monde.",
      trouve: "<code>\"a\"</code> ajoute à la fin, <code>\"w\"</code> efface tout."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Vipérine préfère lire elle-même, une ligne à la fois. Elle a remis son lorgnon. Entre les lignes, l'ancienne encre a laissé des blancs dont on se passerait.",
      demande: "Affiche chaque ligne, débarrassée du retour à la ligne qu'elle traîne au bout.",
      montre: ["with open(\"lettre.txt\", \"r\") as f:", "    for ligne in f:", "        print(@)"],
      reponses: ["ligne.strip()", "ligne.rstrip()"],
      faux: [
        { t: "ligne", non: "Chaque ligne garde son retour à la ligne, et <code>print</code> en ajoute un. Ça fait un blanc entre chaque." },
        { t: "strip(ligne)", non: "L'outil s'accroche au texte, avec un point." },
        { t: "f.read()", non: "Ça avale tout le reste d'un coup. On a dit une ligne à la fois." }
      ],
      preuve: { lang: "python", dans: ["with open(\"lettre.txt\", \"w\") as f:", "    f.write(\"J'ai cru planter un clou dans une colline.\\n\")", "    f.write(\"La nuit, la colline a gémi.\\n\")", "    f.write(\"Je n'ai pas eu la force de l'enlever.\\n\")", "    f.write(\"Que quelqu'un l'ait pour moi. Aubépine\\n\")", "", "@"], sortie: "J'ai cru planter un clou dans une colline.\nLa nuit, la colline a gémi.\nJe n'ai pas eu la force de l'enlever.\nQue quelqu'un l'ait pour moi. Aubépine" },
      indices: [
        "Un outil du texte nettoie les bords. Tu l'as déjà employé sur les lambeaux.",
        "Il enlève les espaces, et aussi les retours à la ligne.",
        "<code>ligne</code>, un point, l'outil, et des parenthèses vides."
      ],
      reussite: "Elle s'appelait Aubépine. Elle savait. Vipérine pose le bout de son nez sur la signature, et reste comme ça, un long moment.",
      trouve: "Aubépine, la fondatrice, n'a pas eu la force d'enlever le Clou."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Avec la lettre, un petit plan plié en quatre, plein de crochets et de guillemets. « Du JSON, dit Ficelle. On range tout d'un coup, et tout revient comme c'était. »",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["import json", "", "with open(\"plan.json\", \"w\") as f:", "    json.dump([40, \"tonnes\", 9], f)", "", "with open(\"plan.json\", \"r\") as f:", "    plan = json.load(f)", "", "print(plan[0], plan[1])", "print(len(plan))"],
      reponses: ["40 tonnes\n3"],
      faux: [
        { t: "40 tonnes\n9", non: "9 est la dernière valeur. <code>len</code>, lui, compte les cases." },
        { t: "40 \"tonnes\"\n3", non: "Les guillemets sont dans le fichier. Une fois relu, c'est redevenu un texte comme les autres." },
        { t: "[ 4\n3", non: "<code>json.load</code> ne rend pas du texte : il rend la liste, prête à servir." }
      ],
      preuve: { lang: "python" },
      indices: [
        "<code>dump</code> range la structure, <code>load</code> la rend.",
        "Ce qui revient est une vraie liste, avec les mêmes cases.",
        "La case 0, la case 1, puis le nombre de cases."
      ],
      reussite: "Quarante tonnes. Et neuf : neuf cordes. Exactement ce que Basalte a noué. « Elle avait tout calculé, dit Ficelle. Il ne lui manquait que des bras. »",
      trouve: "Le plan d'Aubépine : 40 tonnes, neuf cordes, et beaucoup de bras."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Je voudrais lui répondre », dit Vipérine. Elle cherche ses mots longtemps, la plume entre les dents. Finalement, il n'en faut que trois.",
      demande: "Écris <strong>Je te pardonne</strong> dans le fichier <code>reponse.txt</code>, avec <code>with</code>.",
      reponses: ["with open(\"reponse.txt\", \"w\") as f:\n    f.write(\"Je te pardonne\")"],
      faux: [
        { t: "with open(\"reponse.txt\") as f:\n    f.write(\"Je te pardonne\")", non: "Sans rien préciser, <code>open</code> ouvre pour lire. Et ce fichier n'existe pas encore." },
        { t: "print(\"Je te pardonne\")", non: "C'est dit, mais ce n'est pas écrit. Demain, il n'en restera rien." },
        { t: "with open(\"reponse.txt\", \"w\") as f:\n    print(\"Je te pardonne\")", non: "Le fichier est ouvert, mais tu parles à l'écran. C'est <code>f</code> qui écrit." },
        { t: "with open(\"reponse.txt\", \"w\"):\n    f.write(\"Je te pardonne\")", non: "Le fichier ouvert n'a pas de nom. Il faut l'appeler <code>f</code>, au bout de la première ligne." }
      ],
      preuve: { lang: "python", dans: ["@", "with open(\"reponse.txt\", \"r\") as f:", "    print(\"Dans le fichier :\", f.read())"], sortie: "Dans le fichier : Je te pardonne" },
      indices: [
        "Deux lignes : ouvrir pour écrire, puis écrire.",
        "La première commence par <code>with open(…)</code>, et finit par <code>as f</code> et deux points.",
        "La seconde est décalée, et s'accroche à <code>f</code> avec <code>write</code>."
      ],
      reussite: "Trois mots. Elle souffle sur l'encre. Puis elle roule le tout, et le remet exactement où il était."
    }
  ],
  fin: "Au dos de la lettre, une dernière ligne : « Le Clou ne sortira que si toute la ville tire ensemble. Demandez-leur. » Le bourgmestre remet son chapeau, l'enlève, le remet. « On vote, dit-il. Et ce n'est pas le règlement. C'est moi qui le demande. »",
  acquis: "Tu sais lire et écrire un fichier, en ajouter la fin, et ranger une liste entière en JSON.",
  suite: "Une urne, et deux réponses possibles : « libérer », ou « percer ». Le soir tombe sur la place. Vipérine a mis son rideau sur sa tête. Elle ne veut pas regarder."
};
