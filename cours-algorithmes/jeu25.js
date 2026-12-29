/* Jour 25 — « Le Vol des étoiles », épisode 25 : le tri par sélection, le tri par insertion, et leurs forces.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Deux façons d'avoir raison",
  decor: "lac",
  avant: "Les lampes ont quitté la réserve, sous le nez du capitaine, qui a fermé les yeux. Mais le traîneau s'est renversé au bord du lac.",
  debut: "« On choisit la plus petite, on la pose, on recommence », dit Zénith. « On prend celle qui vient, et on la glisse à sa place », dit Nadir. Trente ans sans se parler, et les voilà qui se disputent comme s'ils avaient sept ans. Tison va chercher du pain d'épices.",
  but: "Range les lampes des deux façons, et mets les jumeaux d'accord.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Zénith commence. Elle parcourt toute la rangée, repère la plus petite, et l'échange avec celle qui occupe la première place. Un seul tour, pour montrer.",
      demande: "Après ce tour, écris les quatre cases de <code>t</code>, une par ligne.",
      montre: ["t : [ 6 ][ 4 ][ 9 ][ 2 ]", "posMin ← 1", "POUR j DE 2 A 4 FAIRE", "    SI t[j] < t[posMin] ALORS", "        posMin ← j", "    FINSI", "FINPOUR", "échanger t[1] et t[posMin]"],
      reponses: ["2\n4\n9\n6"],
      faux: [
        { t: "2\n6\n4\n9", non: "Rien ne se décale : la plus petite échange sa place avec la première, c'est tout." },
        { t: "2\n4\n6\n9", non: "Un seul tour ne suffit pas à tout ranger. Une seule case est sûre : la première." },
        { t: "4\n6\n9\n2", non: "4 est plus petit que 6, mais 2 est encore plus petit. L'échange n'a lieu qu'à la fin." }
      ],
      preuve: { lang: "pseudo", dans: ["@", "POUR k DE 1 A 4 FAIRE", "    Écrire(t[k])", "FINPOUR"] },
      indices: [
        "Quelle case contient la plus petite, une fois tout regardé ?",
        "Il n'y a qu'un seul échange, après la boucle.",
        "La première et la quatrième échangent leurs places."
      ],
      reussite: "La plus petite est en tête. Un seul échange, net, sans hésiter. « Voilà », dit Zénith, avec la tête de quelqu'un qui a gagné quelque chose.",
      trouve: "Sélection : on choisit la plus petite du reste, et on l'échange."
    },
    {
      type: "ordonner", code: true,
      recit: "Au tour de Nadir. Il prend une lampe dans sa main, décale les plus grosses d'un cran, et la pose dans le trou. Comme des cartes. <code>j</code> part juste à gauche.",
      demande: "Remets dans l'ordre les gestes de Nadir.",
      montre: ["POUR i DE 2 A n FAIRE", "    j ← i - 1", "@", "    t[j + 1] ← valeur", "FINPOUR"],
      morceaux: ["    valeur ← t[i]", "    TANT QUE j >= 1 ET t[j] > valeur FAIRE", "        t[j + 1] ← t[j]", "        j ← j - 1", "    FINTANTQUE"],
      preuve: { lang: "pseudo", dans: ["t : [ 5 ][ 2 ][ 8 ][ 3 ]", "n ← TAILLE(t)", "@", "POUR k DE 1 A n FAIRE", "    Écrire(t[k], \" \") sans saut de ligne", "FINPOUR"], sortie: "2 3 5 8" },
      indices: [
        "D'abord, prendre la lampe en main : sinon, un décalage l'écraserait.",
        "Tant que celle de gauche est plus grosse, on la décale, puis on recule.",
        "Le décalage vient avant le recul. La lampe se pose ensuite, dans le trou qui reste."
      ],
      reussite: "Ça coulisse, ça se tasse, et la lampe tombe pile dans son trou. « Voilà », dit Nadir, avec exactement la même tête que sa sœur.",
      trouve: "Insertion : on glisse chacune à sa place, parmi celles déjà rangées."
    },
    {
      type: "toucher", code: true,
      recit: "« Et si elle est plus petite que toutes les autres ? » demande Dernière, qui s'y connaît. Alors Nadir recule, recule… et sa main sort de la rangée.",
      demande: "Choisis la condition qui recule sans jamais sortir par la gauche.",
      montre: ["TANT QUE @ FAIRE", "    t[j + 1] ← t[j]", "    j ← j - 1", "FINTANTQUE"],
      choix: [
        { t: "t[j] > valeur ET j >= 1", non: "Il regarde la case avant de vérifier qu'elle existe. La case 0 n'existe pas." },
        { t: "j >= 1 ET t[j] < valeur", non: "Il décale les plus petites, et laisse passer les plus grosses." },
        { t: "j >= 1 ET t[j] > valeur", oui: true },
        { t: "j > 1 ET t[j] > valeur", non: "La première case n'est jamais regardée. La plus petite reste deuxième." }
      ],
      preuve: { lang: "pseudo", dans: ["t : [ 5 ][ 7 ][ 2 ][ 6 ]", "n ← TAILLE(t)", "POUR i DE 2 A n FAIRE", "    valeur ← t[i]", "    j ← i - 1", "@", "    t[j + 1] ← valeur", "FINPOUR", "POUR k DE 1 A n FAIRE", "    Écrire(t[k], \" \") sans saut de ligne", "FINPOUR"], sortie: "2 5 6 7" },
      indices: [
        "Deux raisons de s'arrêter : le bord, ou une lampe plus petite.",
        "Le bord se vérifie en premier.",
        "La case 1 compte encore. La case 0, non."
      ],
      reussite: "La toute petite se retrouve en tête. Dernière applaudit. À une patte, c'est discret, mais c'est sincère.",
      trouve: "D'abord <code>j &gt;= 1</code>, ensuite <code>t[j]</code> : le bord avant la case."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Zénith veut sa revanche. Cette fois, c'est toi qui tiens sa rangée. « Repère la plus petite de ce qui reste, dit-elle. Et ne te laisse pas distraire par mon frère. »",
      demande: "De la case <code>i + 1</code> à <code>n</code>, avec <code>j</code>, range dans <code>posMin</code> la place de la plus petite. Cinq lignes.",
      montre: ["POUR i DE 1 A n - 1 FAIRE", "    posMin ← i", "@", "    échanger t[i] et t[posMin]", "FINPOUR"],
      reponses: ["    POUR j DE i + 1 A n FAIRE\n        SI t[j] < t[posMin] ALORS\n            posMin ← j\n        FINSI\n    FINPOUR"],
      faux: [
        { t: "    POUR j DE 1 A n FAIRE\n        SI t[j] < t[posMin] ALORS\n            posMin ← j\n        FINSI\n    FINPOUR", non: "Tu reprends les lampes déjà rangées, et tu les redéranges." },
        { t: "    POUR j DE i + 1 A n FAIRE\n        SI t[j] < t[i] ALORS\n            posMin ← j\n        FINSI\n    FINPOUR", non: "Compare avec la plus petite trouvée jusqu'ici, pas avec la case de départ." },
        { t: "    POUR j DE i + 1 A n FAIRE\n        SI t[j] < t[posMin] ALORS\n            posMin ← t[j]\n        FINSI\n    FINPOUR", non: "<code>posMin</code> retient une place, pas une taille." },
        { t: "    POUR j DE i + 1 A n - 1 FAIRE\n        SI t[j] < t[posMin] ALORS\n            posMin ← j\n        FINSI\n    FINPOUR", non: "La dernière de la rangée n'est jamais regardée. Elle a l'habitude, remarque." }
      ],
      preuve: { lang: "pseudo", dans: ["t : [ 9 ][ 14 ][ 3 ][ 27 ][ 8 ][ 1 ]", "n ← TAILLE(t)", "@", "POUR k DE 1 A n FAIRE", "    Écrire(t[k], \" \") sans saut de ligne", "FINPOUR"], sortie: "1 3 8 9 14 27" },
      indices: [
        "Une boucle sur le reste de la rangée, avec une question dedans.",
        "On compare la case <code>j</code> avec la championne du moment : <code>t[posMin]</code>.",
        "Si elle est plus petite, <code>posMin</code> retient son numéro."
      ],
      reussite: "Les deux rangées sont finies en même temps. Les deux sont parfaites. Les jumeaux les regardent. Puis se regardent. « Bon », disent-ils ensemble."
    }
  ],
  fin: "« La tienne est bien quand c'est presque rangé », admet Zénith. « La tienne déplace moins de lampes », admet Nadir. Il pose la dernière et recule d'un pas. Quatre cent soixante-quatre lampes. Quatre cent soixante-cinq trous. « Il en manque une », dit Zénith. « Je sais, dit Nadir. La plus petite. »",
  acquis: "Tu sais trier par sélection et par insertion, et dire ce que chaque méthode a de bon.",
  suite: "« Trente ans que j'essaie de la fabriquer », avoue Nadir. Il vous fait redescendre au fond du puits. Sur la table, il y a une grosse lampe ronde. Il l'ouvre. À l'intérieur, il y a une lampe."
};
