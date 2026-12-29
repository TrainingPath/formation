/* Leçon 25 — « Le Col-qui-Gronde », épisode 25 : array_map, array_filter et ses clés, usort avec <=>, array_reduce.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Sous la farine",
  decor: "cellier",
  avant: "Le 31 décembre, il y aura dix ans que ce client vient tous les soirs. Mais son or sera épuisé le 30. Aldegonde veut montrer quelque chose au cellier.",
  debut: "Nuit de Noël. Une rangée de tonneaux de farine, dans la lumière de la lanterne. Aldegonde retrousse sa manche et plonge le bras jusqu'à l'épaule. Quand elle le ressort, il est tout blanc. Au creux de sa main, ça brille, et c'est encore un peu tiède. « Je n'ai jamais su quoi en faire », dit-elle.",
  but: "Compte ce que dix ans de soupes ont laissé au fond des tonneaux.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison pousse un cri. Il plonge à son tour. On ne voit plus que sa queue, qui fait des signes. Tu cherches comment compter tout ça sans y passer l'hiver.",
      demande: "Deux pièces par soupe. Qu'affiche ce programme ?",
      montre: ["$soupes = [30, 29, 28];", "$pieces = array_map(fn($s) => $s * 2, $soupes);", "echo implode(\" \", $pieces) . \" / \" . count($soupes);"],
      reponses: ["60 58 56 / 3"],
      faux: [
        { t: "174 / 3", non: "<code>array_map</code> ne résume pas : il transforme chaque case, et il y en a toujours autant." },
        { t: "30 29 28 / 3", non: "La règle multiplie par deux, et c'est <code>$pieces</code> qu'on affiche." },
        { t: "60 58 56 / 6", non: "Le tableau d'origine n'a pas bougé : il a toujours trois cases." }
      ],
      preuve: { lang: "php" },
      indices: [
        "La règle s'applique à chaque case, une par une.",
        "Elle rend un nouveau tableau, de la même taille.",
        "Trois nombres doublés, puis le nombre de cases du premier tableau."
      ],
      reussite: "Une soupe, deux pièces. Dix ans. « Elle n'a rien dépensé », murmure Tison, le museau blanc. « Pas une seule. »",
      trouve: "<code>array_map</code> transforme chaque case."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tous les tonneaux ne sont pas pleins d'or. Certains, dit-elle, contiennent « vraiment de la farine, quand même ». On écarte ceux-là.",
      demande: "Qu'affiche ce programme ?",
      montre: ["$or = [0, 40, 0, 12];", "$pleins = array_filter($or, fn($n) => $n > 0);", "echo implode(\",\", array_keys($pleins));"],
      reponses: ["1,3"],
      faux: [
        { t: "0,1", non: "Ce serait logique… mais <code>array_filter</code> garde les numéros d'origine." },
        { t: "40,12", non: "Ça, ce sont les valeurs. On affiche les clés." },
        { t: "0,1,2,3", non: "Deux tonneaux ont été écartés." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Quelles cases contiennent plus que zéro ?",
        "On affiche leurs numéros, pas leur contenu.",
        "Ces numéros n'ont pas changé après le tri."
      ],
      reussite: "Tonneaux 1 et 3. Pour les renuméroter proprement, il faudrait <code>array_values</code>. Tison préfère les appeler Dodu et Joufflu.",
      trouve: "<code>array_filter</code> garde les clés d'origine."
    },
    {
      type: "toucher", code: true,
      recit: "Il faudra les remonter un par un, par l'escalier. Le plus lourd d'abord, tant que tout le monde a des forces. Aldegonde en a pour douze.",
      demande: "Quelle règle classe les tonneaux du plus rempli au moins rempli ?",
      montre: ["$t = [[\"nom\" => \"Rond\", \"or\" => 25], [\"nom\" => \"Dodu\", \"or\" => 40], [\"nom\" => \"Joufflu\", \"or\" => 12]];", "usort($t, @);", "echo implode(\", \", array_column($t, \"nom\"));"],
      choix: [
        { t: "fn($a, $b) => $a[\"or\"] <=> $b[\"or\"]", non: "Dans ce sens, c'est du plus petit au plus grand. Joufflu passe devant." },
        { t: "fn($a, $b) => $b[\"nom\"] <=> $a[\"nom\"]", non: "Tu les ranges par ordre alphabétique, à l'envers. Rond est ravi." },
        { t: "fn($a, $b) => $b[\"or\"] <=> $a[\"or\"]", oui: true },
        { t: "fn($a, $b) => $b[\"or\"] + $a[\"or\"]", non: "Une somme est toujours positive : la règle dit toujours la même chose, et ça ne classe rien." }
      ],
      preuve: { lang: "php", sortie: "Dodu, Rond, Joufflu" },
      indices: [
        "<code>&lt;=></code> compare deux valeurs, et dit laquelle passe devant.",
        "<code>$a</code> puis <code>$b</code> : du plus petit au plus grand.",
        "Pour l'inverse, on échange les deux."
      ],
      reussite: "Dodu, Rond, Joufflu. L'ogresse en prend un sous chaque bras. Au dixième pas, on entend l'escalier réfléchir.",
      trouve: "<code>&lt;=></code> compare ; échanger <code>$a</code> et <code>$b</code> inverse l'ordre."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Reste à tout additionner. On se promène d'un tonneau à l'autre avec un total dans la poche, qui grossit à chaque arrêt. Il y a déjà cinq pièces dans la poche : la réserve de Tison.",
      demande: "Qu'affiche ce programme ?",
      montre: ["echo array_reduce(", "    [40, 25, 12],", "    fn($cumul, $n) => $cumul + $n,", "    5", ");"],
      reponses: ["82"],
      faux: [
        { t: "77", non: "Et les cinq pièces de départ ? Le dernier argument est la valeur initiale." },
        { t: "17", non: "Tu n'as compté que la réserve et le dernier tonneau. Le cumul garde tout." },
        { t: "45 70 82", non: "<code>array_reduce</code> ne rend que le dernier total." }
      ],
      preuve: { lang: "php" },
      indices: [
        "On part de la valeur donnée en dernier.",
        "À chaque tonneau, le cumul grossit.",
        "5, puis 45, puis 70, puis…"
      ],
      reussite: "Quatre-vingt-deux. Tison remet ses cinq pièces dans le tonneau, l'une après l'autre, comme si on lui arrachait des dents.",
      trouve: "<code>array_reduce</code> : règle, puis valeur de départ."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tous les tonneaux sont en haut, en cercle, dans la cuisine. Chacun a son étiquette. Il est trois heures du matin. Il ne manque plus que le total.",
      demande: "Range dans <code>$total</code> la somme des <code>pieces</code> de tous les <code>$tonneaux</code>, avec <code>array_reduce</code>.",
      montre: ["// chaque tonneau : [\"nom\" => \"Dodu\", \"pieces\" => 64000]", "@"],
      reponses: ["$total = array_reduce($tonneaux, fn($cumul, $t) => $cumul + $t[\"pieces\"], 0);", "$total = array_reduce($tonneaux, fn($total, $t) => $total + $t[\"pieces\"], 0);", "$total = array_reduce($tonneaux, fn($acc, $t) => $acc + $t[\"pieces\"], 0);", "$total = array_reduce($tonneaux, fn($cumul, $tonneau) => $cumul + $tonneau[\"pieces\"], 0);", "$total = array_reduce($tonneaux, fn($a, $b) => $a + $b[\"pieces\"], 0);", "$total = array_reduce($tonneaux, fn($c, $t) => $c + $t[\"pieces\"], 0);"],
      faux: [
        { t: "$total = array_reduce($tonneaux, fn($cumul, $t) => $cumul + $t, 0);", non: "Tu ajoutes le tonneau entier. Il faut dire quelle case : ses pièces." },
        { t: "$total = array_reduce($tonneaux, fn($t, $cumul) => $cumul + $t[\"pieces\"], 0);", non: "Le cumul arrive toujours en premier, le tonneau en second." },
        { t: "$total = array_reduce(fn($cumul, $t) => $cumul + $t[\"pieces\"], $tonneaux, 0);", non: "Pour <code>array_reduce</code>, le tableau d'abord, la règle ensuite. Pour <code>array_map</code>, c'est l'inverse. Personne ne sait pourquoi." },
        { t: "$total = array_sum($tonneaux);", non: "On n'additionne pas des fiches. Il faut aller chercher les pièces dans chacune." },
        { t: "$total = array_sum(array_column($tonneaux, \"pieces\"));", marche: true, non: "Ça marche, et c'est joli ! Mais ce soir, on s'entraîne sur <code>array_reduce</code>." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Dix ans de soupes : 218 220 pièces", dans: ["$tonneaux = [[\"nom\" => \"Dodu\", \"pieces\" => 64000], [\"nom\" => \"Rond\", \"pieces\" => 61200], [\"nom\" => \"Joufflu\", \"pieces\" => 55000], [\"nom\" => \"Bedaine\", \"pieces\" => 38020]];", "@", "echo \"Dix ans de soupes : \" . number_format($total, 0, \",\", \" \") . \" pièces\";"] },
      indices: [
        "Trois arguments : le tableau, la règle, la valeur de départ.",
        "La règle reçoit le cumul, puis un tonneau.",
        "Du tonneau, on ne prend que la case <code>pieces</code>. Et on part de zéro."
      ],
      reussite: "218 220 pièces. Le trésor entier d'un dragon, au milieu d'une cuisine, avec de la farine dessus. Tout y est. Même les bouquets d'orties, séchés."
    }
  ],
  fin: "« Un dragon dort sur son or, explique Tison, tout bas. C'est son lit. C'est ce qui lui tient chaud. » Personne n'ajoute rien. Depuis des années, il rentre chaque nuit s'allonger sur de la pierre un peu plus nue. Pour une soupe. « On le lui rend, dit Aldegonde. Tout de suite. »",
  acquis: "Tu sais transformer une liste, la trier, la filtrer, et la résumer en une seule valeur.",
  suite: "Rendre, c'est vite dit. Il faut que l'or sorte d'ici, et qu'il arrive là-bas. Les deux, ou rien. Si la charrette verse en chemin, il ne sera plus nulle part. « Il me faut quelque chose de sûr », dit l'ogresse. Tison regarde le registre."
};
