/* Leçon 11 — « Le Col-qui-Gronde », épisode 11 : recherche, échange, copie des tableaux, dichotomie avec intdiv.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "L'oreille contre le mur",
  decor: "auberge",
  avant: "Vingt et un bons écrits à la même minute, avec la même suie. Et un grondement qui ne vient pas de la montagne.",
  debut: "Un long lambris fait le tour de l'auberge : cuisine, couloir, vestiaire, salle, grange. Quatre-vingt-dix planches, numérotées par le charpentier. Il suffit d'y coller l'oreille : chacune tremble un peu, et te dit si le bruit est plus loin. Mais ça ne dure que le temps de servir. Vingt plats, et ce sera fini.",
  but: "Trouve la planche d'où vient le grondement avant que le silence revienne.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Avant sept heures, une répétition. Tison connaît une méthode : tout regarder, du début à la fin, et dire −1 quand on n'a rien trouvé.",
      demande: "Qu'affiche ce programme ?",
      montre: ["function chercher(array $t, $cible): int {", "    for ($i = 0; $i < count($t); $i++) {", "        if ($t[$i] === $cible) { return $i; }", "    }", "    return -1;", "}", "$lieux = [\"cuisine\", \"couloir\", \"salle\"];", "echo chercher($lieux, \"salle\") . \" et \" . chercher($lieux, \"grenier\");"],
      reponses: ["2 et -1"],
      faux: [
        { t: "3 et -1", non: "Les cases commencent à 0 : la troisième porte le numéro 2." },
        { t: "2 et 0", non: "Zéro, ce serait la cuisine. Pour dire « absent », la fonction rend autre chose." },
        { t: "2 et 3", non: "Quand la boucle se termine sans rien trouver, on arrive à la dernière ligne de la fonction." }
      ],
      preuve: { lang: "php" },
      indices: [
        "La fonction rend un numéro de case.",
        "Pour « grenier », le <code>if</code> n'est jamais vrai.",
        "Après la boucle, il reste une ligne."
      ],
      reussite: "Ça marche, mais c'est long. Quatre-vingt-dix planches, une par une : la soupe sera froide avant la soixantième.",
      trouve: "Chercher case par case marche toujours, mais lentement."
    },
    {
      type: "toucher", code: true,
      recit: "En attendant, les casseroles dansent sur leurs clous et cassent les oreilles. Aldegonde veut les ranger de la plus petite à la plus grande : bien serrées, elles se tairont.",
      demande: "Deux voisines sont mal rangées. Quelle écriture les échange vraiment ?",
      montre: ["$t = [30, 12];", "if ($t[0] > $t[1]) { @ }", "echo implode(\" puis \", $t);"],
      choix: [
        { t: "$t[0] = $t[1]; $t[1] = $t[0];", non: "La grande est écrasée dès la première ligne. Tu te retrouves avec deux petites." },
        { t: "[$t[0], $t[1]] = [$t[1], $t[0]];", oui: true },
        { t: "$t[1] = $t[0];", non: "Deux grandes, maintenant. L'autre a disparu." },
        { t: "$aux = $t[0]; $t[0] = $t[1];", non: "Tu as bien mis la grande de côté. Il faut encore aller la chercher." }
      ],
      preuve: { lang: "php", sortie: "12 puis 30" },
      indices: [
        "Quand on range l'une à la place de l'autre, la première est perdue.",
        "Il faut une troisième boîte, ou un échange d'un seul coup.",
        "PHP sait échanger deux cases en une ligne, avec des crochets des deux côtés."
      ],
      reussite: "Un passage, deux passages, et les casseroles sont rangées. Le silence fait un drôle d'effet. On entend mieux le mur.",
      trouve: "<code>[$a, $b] = [$b, $a];</code> échange deux valeurs."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison veut noter les planches de la plus calme à la plus bruyante. Il trie, il est fier, il relit sa liste. Rien n'a changé. Il accuse le fourneau.",
      demande: "Qu'affiche ce programme ?",
      montre: ["function ranger(array $t): array {", "    sort($t);", "    return $t;", "}", "$bruits = [9, 4, 7];", "ranger($bruits);", "echo implode(\" \", $bruits);"],
      reponses: ["9 4 7"],
      faux: [
        { t: "4 7 9", non: "La fonction reçoit une copie du tableau. Elle rend la copie triée, mais personne ne la range." },
        { t: "9 7 4", non: "<code>sort</code> trie du plus petit au plus grand. Mais ce n'est pas le vrai problème." }
      ],
      preuve: { lang: "php" },
      indices: [
        "En PHP, un tableau donné à une fonction est copié.",
        "La fonction rend sa copie. Que fait-on de ce résultat ?",
        "Pour changer <code>$bruits</code>, il faudrait écrire <code>$bruits = …</code>"
      ],
      reussite: "« J'ai trié des copies, constate Tison. Encore. Je déteste les copies. » Il ajoute <code>$bruits =</code> devant, en appuyant très fort sur la craie.",
      trouve: "Une fonction reçoit une copie du tableau : il faut ranger le résultat."
    },
    {
      type: "toucher", code: true,
      recit: "Sept heures. Le mur tremble. Pas le temps de tout écouter. Mais les planches sont dans l'ordre, et chacune te dit « plus loin » ou « moins loin ». Alors on commence au milieu.",
      demande: "Comment trouver la planche du milieu, entre <code>$g</code> et <code>$d</code> ?",
      montre: ["$g = 1; $d = 90;", "$milieu = @;", "echo \"planche $milieu\";"],
      choix: [
        { t: "($g + $d) / 2", non: "Planche 45,5. Tison cherche la demi-planche, et se cogne." },
        { t: "intdiv($g + $d, 2)", oui: true },
        { t: "$d - $g", non: "Ça, c'est la distance entre les deux bouts." },
        { t: "($g + $d) % 2", non: "Ça, c'est le reste. Il vaut 0 ou 1 : tu n'iras pas loin." }
      ],
      preuve: { lang: "php", sortie: "planche 45" },
      indices: [
        "On ajoute les deux bouts, et on coupe en deux.",
        "La division de PHP peut donner une virgule. Une planche, non.",
        "La fonction qui divise en entiers, tu l'as déjà rencontrée au monte-charge."
      ],
      reussite: "Planche 45. Tu colles l'oreille : « Plus loin. » D'un seul coup, la moitié de l'auberge est écartée.",
      trouve: "<code>intdiv</code> : un milieu sans virgule."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Quinze plats sont partis, le bruit faiblit déjà. À chaque planche, on jette la moitié qui ne sert à rien. Vite, avant que le mur se taise.",
      demande: "Si <code>$plusLoin</code> est vrai, <code>$g</code> devient <code>$milieu + 1</code>. Sinon, <code>$d</code> devient <code>$milieu - 1</code>.",
      montre: ["while ($g <= $d) {", "    $milieu = intdiv($g + $d, 2);", "    if (trouve($milieu)) { break; }", "    $plusLoin = ecouter($milieu);", "@", "}"],
      reponses: ["    if ($plusLoin) {\n        $g = $milieu + 1;\n    } else {\n        $d = $milieu - 1;\n    }", "    if ($plusLoin) { $g = $milieu + 1; } else { $d = $milieu - 1; }", "    if ($plusLoin === true) {\n        $g = $milieu + 1;\n    } else {\n        $d = $milieu - 1;\n    }", "    if ($plusLoin) $g = $milieu + 1; else $d = $milieu - 1;", "    if (!$plusLoin) {\n        $d = $milieu - 1;\n    } else {\n        $g = $milieu + 1;\n    }"],
      faux: [
        { t: "    if ($plusLoin) {\n        $d = $milieu - 1;\n    } else {\n        $g = $milieu + 1;\n    }", non: "Tu jettes la bonne moitié, et tu gardes la mauvaise." },
        { t: "    if ($plusLoin) {\n        $g = $milieu;\n    } else {\n        $d = $milieu;\n    }", non: "La planche du milieu, tu viens de l'écouter. Si tu la gardes, tu y reviendras, peut-être sans fin." },
        { t: "    if ($plusLoin) {\n        $g = $g + 1;\n    } else {\n        $d = $d - 1;\n    }", non: "Une planche à la fois : c'est la méthode lente. Saute au-delà du milieu." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Planche 45 : plus loin\nPlanche 68 : moins loin\nPlanche 56 : plus loin\nPlanche 62 : plus loin\nPlanche 65 : moins loin\nPlanche 63 : c'est ici", dans: ["function trouve($p) { if ($p === 63) echo \"Planche 63 : c'est ici\"; return $p === 63; }", "function ecouter($p) { global $n; if (++$n > 20) exit; echo \"Planche $p : \" . ($p < 63 ? \"plus loin\" : \"moins loin\") . \"\\n\"; return $p < 63; }", "$g = 1; $d = 90;", "@"] },
      indices: [
        "Deux cas : le bruit est plus loin, ou il ne l'est pas.",
        "Plus loin : c'est le bord gauche qui avance, juste après le milieu.",
        "<code>if ($plusLoin) { … } else { … }</code>, une ligne dans chaque bloc."
      ],
      reussite: "Six planches écoutées sur quatre-vingt-dix. À la dernière, tu retires l'oreille d'un coup, comme si le bois t'avait mordu."
    }
  ],
  decorFin: "couverts",
  fin: "Planche 63. Ce n'est pas la montagne. Ce n'est pas la cave. Tu suis le mur du doigt, jusqu'au plan du charpentier. La planche 63 donne sur la grande salle. « La Bête, chuchote Tison, elle n'est pas dehors. Elle est à table. »",
  acquis: "Tu sais chercher, échanger, et couper un problème en deux jusqu'à le coincer.",
  suite: "Dix-neuf clients dînent avec elle, et ils n'en savent rien. « Il faut les prévenir ! » dit Tison. « Sans leur faire peur, supplie Aldegonde. Une question polie, sur un petit papier. » Elle a déjà sorti sa plume. Elle tremble un peu, mais pas comme quelqu'un qui a peur."
};
