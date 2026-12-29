/* Jour 31 — « Le Vol des étoiles », épisode 31, le dernier : la synthèse du mois.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Et moi ?",
  decor: "piste",
  decorFin: "descente",
  avant: "Plus une étoile au ciel. Les lampes attendent sur le lac, la vallée a rallumé ses fenêtres. Il manque toujours une lampe, et une luciole.",
  debut: "Minuit. Le lac brille comme un second ciel, avec un trou noir, le dernier du dernier rang. Toute la vallée est là, en manteau, en pyjama, sans un mot. Le vent se lève, tiède, immense. Mille clés se mettent à tinter. « Elles arrivent », dit Nadir. Zénith lui prend la main.",
  but: "Accueille les étoiles. Toutes.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Un battement d'ailes, lent comme la mer. Et la Veilleuse ouvre les yeux. Une dragonne de lumière, plus grande que l'Observatoire. Derrière elle, des centaines. Chacune demande sa place.",
      demande: "L'étoile 8 : quel rang, puis quelle place dans le rang ? Une valeur par ligne.",
      montre: ["reste ← 8", "rang ← 1", "TANT QUE reste > rang FAIRE", "    reste ← reste - rang", "    rang ← rang + 1", "FINTANTQUE", "Écrire(rang)", "Écrire(reste)"],
      reponses: ["4\n2"],
      faux: [
        { t: "2\n4", non: "Le rang d'abord, la place ensuite : regarde l'ordre des deux <code>Écrire</code>." },
        { t: "3\n5", non: "Au rang 3, il reste 5, et 5 est encore plus grand que 3. On refait un tour." },
        { t: "4\n5", non: "Tu as changé de rang sans retirer les places du rang 3." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "Fais la trace : deux colonnes, <code>reste</code> et <code>rang</code>.",
        "Chaque tour retire un rang entier : 1, puis 2, puis 3.",
        "8, 7, 5, 2. Et 2 n'est pas plus grand que 4."
      ],
      reussite: "Quatrième rang, deuxième place. L'étoile 8 se pose sans un bruit, replie ses ailes, et souffle doucement sur sa lampe, pour lui dire bonsoir.",
      trouve: "Les étoiles sont des dragonnes. Elles reviennent tous les mille ans."
    },
    {
      type: "toucher", code: true,
      recit: "Elles tournent par dizaines, et chacune cherche la lampe à sa taille. Les lampes sont rangées, de la plus petite à la plus grosse. Il ne faut pas les faire attendre : elles viennent de très loin.",
      demande: "Choisis la recherche la plus rapide.",
      montre: ["essais ← @", "Écrire(\"Trouvée en \", essais, \" coups d'œil.\")"],
      choix: [
        { t: "depuisLeDebut(lampes, 464, 300)", non: "Une par une, depuis la première. Regarde combien ça en fait." },
        { t: "depuisLaFin(lampes, 464, 300)", non: "Une par une, en partant de l'autre bout : c'est encore une par une." },
        { t: "parLeMilieu(lampes, 464, 300)", oui: true }
      ],
      preuve: { lang: "pseudo", dans: ["FONCTION depuisLeDebut(t, n, cherche) : ENTIER", "DEBUT", "    i ← 1", "    TANT QUE t[i] ≠ cherche FAIRE", "        i ← i + 1", "    FINTANTQUE", "    RETOURNER i", "FIN", "FONCTION depuisLaFin(t, n, cherche) : ENTIER", "DEBUT", "    i ← 1", "    TANT QUE t[n - i + 1] ≠ cherche FAIRE", "        i ← i + 1", "    FINTANTQUE", "    RETOURNER i", "FIN", "FONCTION parLeMilieu(t, n, cherche) : ENTIER", "DEBUT", "    gauche ← 1", "    droite ← n", "    essais ← 0", "    TANT QUE gauche <= droite FAIRE", "        essais ← essais + 1", "        milieu ← (gauche + droite) DIV 2", "        SI t[milieu] = cherche ALORS RETOURNER essais FINSI", "        SI t[milieu] < cherche ALORS", "            gauche ← milieu + 1", "        SINON", "            droite ← milieu - 1", "        FINSI", "    FINTANTQUE", "    RETOURNER 0", "FIN", "VARIABLES lampes : TABLEAU[1..464] D'ENTIERS", "    k, essais : ENTIER", "POUR k DE 1 A 464 FAIRE", "    lampes[k] ← k", "FINPOUR", "@"], sortie: "Trouvée en 7 coups d'œil." },
      indices: [
        "Les lampes sont triées. Ça change tout.",
        "Trié ? Alors on peut jeter la moitié à chaque essai.",
        "Comme pour les mille clés, on commence au milieu."
      ],
      reussite: "Sept coups d'œil au lieu de trois cents. Elles se posent par rangs entiers, dans un froissement de lumière. La glace en devient tiède.",
      trouve: "Trié : on cherche par le milieu."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Quatre cent soixante-quatre étoiles posées. Toute la vallée applaudit. Zénith, elle, regarde le dernier rang. « Il reste un trou noir, dit-elle. Compte. Compte bien. »",
      demande: "Compte dans <code>noirs</code> les cases de <code>lac</code> qui contiennent 0, parmi les <code>n</code> cases. Six lignes, depuis le début.",
      reponses: ["noirs ← 0\nPOUR i DE 1 A n FAIRE\n    SI lac[i] = 0 ALORS\n        noirs ← noirs + 1\n    FINSI\nFINPOUR"],
      faux: [
        { t: "noirs ← 0\nPOUR i DE 1 A n - 1 FAIRE\n    SI lac[i] = 0 ALORS\n        noirs ← noirs + 1\n    FINSI\nFINPOUR", non: "Tu n'en trouves aucun. C'est justement le tout dernier que tu as oublié de regarder." },
        { t: "POUR i DE 1 A n FAIRE\n    SI lac[i] = 0 ALORS\n        noirs ← noirs + 1\n    FINSI\nFINPOUR", non: "Un compteur se prépare avant la boucle. Il part de combien ?" },
        { t: "noirs ← 0\nPOUR i DE 1 A n FAIRE\n    noirs ← noirs + lac[i]\nFINPOUR", non: "Tu additionnes les lampes allumées. On compte les trous." },
        { t: "noirs ← 0\nPOUR i DE 1 A n FAIRE\n    SI i = 0 ALORS\n        noirs ← noirs + 1\n    FINSI\nFINPOUR", non: "<code>i</code>, c'est le numéro. Regarde ce que contient la case." }
      ],
      preuve: { lang: "pseudo", dans: ["VARIABLES lac : TABLEAU[1..465] D'ENTIERS", "    k, i, n, noirs : ENTIER", "n ← 465", "POUR k DE 1 A n FAIRE", "    lac[k] ← 1", "FINPOUR", "lac[n] ← 0", "@", "Écrire(\"Trous dans le noir : \", noirs)"], sortie: "Trous dans le noir : 1" },
      indices: [
        "« Combien ? » : c'est un compteur. Il part de 0.",
        "Une boucle sur toutes les cases, la dernière comprise.",
        "Dedans, une question : la case contient-elle 0 ? Si oui, un de plus."
      ],
      reussite: "Un. Le tout dernier. Et là-haut, dans le noir, quelque chose de minuscule tourne en rond, de plus en plus bas. Une petite voix, très essoufflée : « Et moi ? »",
      trouve: "Il y a une 465e étoile. Trop petite : personne ne l'avait jamais comptée."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une étincelle descend du ciel, épuisée, et se glisse dans le trou noir. Dernière ! Elle était allée la chercher. Elle brille comme jamais. L'étoile se pose contre elle. « L'appel, dit Zénith. Tout le monde. »",
      demande: "Pour chacune des <code>n</code> cases de <code>noms</code>, écris le nom, suivi de \" : présente\". Trois lignes.",
      reponses: ["POUR i DE 1 A n FAIRE\n    Écrire(noms[i], \" : présente\")\nFINPOUR", "POUR i DE 1 A n FAIRE\n    Écrire(noms[i] & \" : présente\")\nFINPOUR", "POUR i DE 1 A TAILLE(noms) FAIRE\n    Écrire(noms[i], \" : présente\")\nFINPOUR"],
      faux: [
        { t: "POUR i DE 1 A n - 1 FAIRE\n    Écrire(noms[i], \" : présente\")\nFINPOUR", non: "« Et moi ? » dit une petite voix. Plus jamais ça. Jusqu'à la dernière." },
        { t: "POUR i DE 1 A n FAIRE\n    Écrire(i, \" : présente\")\nFINPOUR", non: "Tu appelles des numéros. Elles ont des noms. Toutes." },
        { t: "POUR i DE 2 A n FAIRE\n    Écrire(noms[i], \" : présente\")\nFINPOUR", non: "Tu as oublié la Veilleuse ! Elle est posée juste devant toi. Elle est énorme." },
        { t: "POUR i DE 1 A n FAIRE\n    Écrire(\"noms[i] : présente\")\nFINPOUR", non: "Entre guillemets, tu écris les lettres telles quelles. Le nom doit rester dehors." }
      ],
      preuve: { lang: "pseudo", dans: ["noms : [ \"la Veilleuse\" ][ \"l'Aînée\" ][ \"la Boiteuse\" ][ \"Petit-Clou\" ][ \"la Fileuse de brume\" ][ \"Presque-Rien\" ][ \"la Toute-Petite\" ][ \"Dernière\" ]", "n ← TAILLE(noms)", "@"], sortie: "la Veilleuse : présente\nl'Aînée : présente\nla Boiteuse : présente\nPetit-Clou : présente\nla Fileuse de brume : présente\nPresque-Rien : présente\nla Toute-Petite : présente\nDernière : présente" },
      indices: [
        "Une boucle, de la première à la dernière. Vraiment la dernière.",
        "Le nom, c'est la case numéro <code>i</code>, sans guillemets.",
        "Une virgule entre la case et le texte qui suit."
      ],
      reussite: "Présente, présente, présente… C'est très long, et personne ne s'ennuie. Jusqu'à la Toute-Petite. Jusqu'à Dernière, présente, qui ne dit rien, pour une fois, et qui brille."
    }
  ],
  fin: "À l'aube, elles repartent, reposées, les yeux grands ouverts. La nuit suivante, le ciel est plein. Plus rien n'est à la même place, tout est à recompter, et Zénith est ravie. Nadir tient l'échelle. Au-dessus du lac, une constellation toute neuve a des ailes, un gros ventre, et une couronne.",
  acquis: "Tu sais lire, écrire et vérifier un algorithme, de la première ligne à la dernière. Surtout la dernière.",
  suite: "Le vieux rouleau est accroché au mur, avec son titre. Dans le registre, il y a une case de plus, la 465. Et chaque soir, quand elle a fini de compter, Zénith s'arrête, se retourne, et demande : « Et toi ? »"
};
