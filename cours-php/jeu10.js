/* Leçon 10 — « Le Col-qui-Gronde », épisode 10 : les fonctions toutes faites : str_pad, number_format, range, date, array_unique.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Une minute avant l'heure",
  decor: "cuisine",
  avant: "La montagne ne se tait que lorsque le dernier plat est servi : plus on tarde, plus ça gronde. Et l'inspecteur Rogaton reviendra le 31.",
  debut: "L'inspecteur a écrit : il veut des comptes « nets, alignés, avec deux décimales ». Vingt et un bons s'étalent sur la table. Aldegonde se met à tout recopier à la main, la langue entre les dents. « Attendez, dit Tison. Le fourneau connaît huit mille tours. Il y en a bien un pour ça. »",
  but: "Fais des comptes impeccables, et lis enfin les petites heures au coin des bons.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "D'abord, l'alignement. Un numéro de bon a toujours trois chiffres, et une somme a une virgule. Rogaton déteste ce qui dépasse.",
      demande: "Qu'affiche ce programme ?",
      montre: ["echo \"Bon \" . str_pad(\"21\", 3, \"0\", STR_PAD_LEFT);", "echo \" : \" . number_format(1530, 2, \",\", \" \");"],
      reponses: ["Bon 021 : 1 530,00"],
      faux: [
        { t: "Bon 210 : 1 530,00", non: "<code>STR_PAD_LEFT</code> : on complète à gauche." },
        { t: "Bon 021 : 1530,00", non: "Le dernier texte est celui qui sépare les milliers : une espace." },
        { t: "Bon 021 : 1 530", non: "Le deuxième nombre demande deux décimales, même quand elles valent zéro." },
        { t: "Bon 00021 : 1 530,00", non: "Le 3 est la longueur finale, pas le nombre de zéros à ajouter." }
      ],
      preuve: { lang: "php" },
      indices: [
        "<code>str_pad</code> complète jusqu'à la longueur demandée.",
        "« 21 » a deux signes, il en faut trois.",
        "<code>number_format</code> : deux décimales, une virgule, et une espace pour les milliers."
      ],
      reussite: "Net, aligné, deux décimales. Aldegonde trouve ça « un peu triste », et dessine une carotte dans la marge.",
      trouve: "Beaucoup de gestes existent déjà : on cherche avant d'écrire."
    },
    {
      type: "toucher", code: true,
      recit: "Combien de soupes reste-t-il à servir, si ça continue ? 21 ce soir, 20 demain, 19 après… jusqu'à une seule. Aldegonde pose la question sans lever les yeux.",
      demande: "Qu'est-ce qui calcule 1 + 2 + 3 + … + 21, sans boucle ?",
      montre: ["echo @;"],
      choix: [
        { t: "array_sum(1, 21)", non: "<code>array_sum</code> veut un tableau. Il faut d'abord le fabriquer." },
        { t: "count(range(1, 21))", non: "Tu comptes combien il y a de nombres. Il fallait les additionner." },
        { t: "array_sum(range(1, 21))", oui: true },
        { t: "range(1, 21)", non: "Voilà le tableau de 1 à 21. Il reste à en faire la somme : pour l'instant, on lit « Array »." }
      ],
      preuve: { lang: "php", sortie: "231" },
      indices: [
        "Une fonction fabrique la suite des nombres, une autre l'additionne.",
        "<code>range</code> donne tous les entiers entre deux bornes.",
        "On met l'une dans l'autre."
      ],
      reussite: "Deux cent trente et une soupes. « C'est encore beaucoup », dit l'ogresse. Elle a l'air de se parler à elle-même. Ou au mur.",
      trouve: "<code>range(1, 21)</code> fabrique, <code>array_sum</code> additionne."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il faut fixer le prochain rapport : dans une semaine, jour pour jour. Tison compte sur ses griffes et arrive au 45 décembre. Le fourneau, lui, compte en secondes.",
      demande: "Qu'affiche ce programme ?",
      montre: ["$ce_soir = strtotime(\"2026-12-10\");", "echo date(\"d/m/Y\", $ce_soir + 7 * 24 * 3600);"],
      reponses: ["17/12/2026"],
      faux: [
        { t: "2026-12-17", non: "Le format demandé est <code>d/m/Y</code> : jour, mois, année, avec des barres." },
        { t: "10/12/2026", non: "On ajoute sept fois vingt-quatre heures, en secondes." },
        { t: "12/17/2026", non: "D'abord le jour, puis le mois. Tison, lui, ne sait plus où il habite." }
      ],
      preuve: { lang: "php" },
      indices: [
        "<code>strtotime</code> change une date écrite en un grand nombre de secondes.",
        "Combien de jours font 7 fois 24 fois 3600 secondes ?",
        "Puis le jour, le mois, l'année à quatre chiffres, séparés par des barres."
      ],
      reussite: "Le 17. Ce soir-là, il n'y aura plus que quatorze couverts. Personne ne le dit. Tout le monde l'a calculé.",
      trouve: "<code>date</code> met en forme, <code>strtotime</code> lit une date."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Les comptes sont prêts. Reste une curiosité. Tu fais une liste des écritures, pour voir : ronde, pointue, ronde, tremblée… Certaines reviennent.",
      demande: "Qu'affiche ce programme ?",
      montre: ["$ecritures = [\"ronde\", \"pointue\", \"ronde\", \"tremblée\"];", "$sans = array_unique($ecritures);", "echo count($ecritures) . \" bons, \" . count($sans) . \" écritures\";"],
      reponses: ["4 bons, 3 écritures"],
      faux: [
        { t: "3 bons, 3 écritures", non: "<code>array_unique</code> rend un nouveau tableau. L'ancien n'a pas bougé." },
        { t: "4 bons, 2 écritures", non: "La ronde revient deux fois, mais on en garde une copie." },
        { t: "4 bons, 4 écritures", non: "Une des quatre est en double." }
      ],
      preuve: { lang: "php" },
      indices: [
        "<code>array_unique</code> enlève les doublons.",
        "Il garde un exemplaire de chaque valeur.",
        "Le premier compte porte sur le tableau d'origine."
      ],
      reussite: "Ça marche. Alors tu prends le vrai paquet de bons, et cette fois, tu ne regardes plus les lettres. Tu regardes les chiffres, dans le coin.",
      trouve: "<code>array_unique</code> enlève les doublons."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Chaque client note l'heure à laquelle il écrit. Vingt et une personnes : l'un écrit vite, l'autre hésite, un troisième cherche ses lunettes. Il devrait y avoir plusieurs heures différentes.",
      demande: "Range dans <code>$nb</code> le nombre de valeurs <strong>différentes</strong> du tableau <code>$heures</code>.",
      reponses: ["$nb = count(array_unique($heures));", "$nb = count(array_unique($heures)) ;", "$heures = array_unique($heures);\n$nb = count($heures);", "$uniques = array_unique($heures);\n$nb = count($uniques);"],
      faux: [
        { t: "$nb = count($heures);", non: "Tu comptes toutes les heures, doublons compris." },
        { t: "$nb = array_unique($heures);", non: "Il manque de compter : pour l'instant, tu ranges un tableau." },
        { t: "$nb = array_unique(count($heures));", non: "Dans l'autre sens. On enlève les doublons d'abord, on compte ensuite." },
        { t: "count(array_unique($heures));", non: "Le compte est bon, mais personne ne le garde. Range-le dans <code>$nb</code>." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Heures bien différentes, pour essayer : 3\nLes heures des 21 bons : 1\nLes encres des 21 bons : 1", dans: ["foreach ([\"Heures bien différentes, pour essayer\" => [\"18:40\", \"18:52\", \"18:40\", \"19:01\"], \"Les heures des 21 bons\" => array_fill(0, 21, \"18:59\"), \"Les encres des 21 bons\" => array_fill(0, 21, \"suie\")] as $quoi => $heures) {", "@", "echo \"$quoi : $nb\\n\"; }"] },
      indices: [
        "Deux gestes : enlever les doublons, puis compter.",
        "Tu viens de voir les deux fonctions à l'œuvre.",
        "L'une entre dans les parenthèses de l'autre, et le résultat dans <code>$nb</code>."
      ],
      reussite: "Une. Il n'y en a qu'une. 18 h 59, vingt et une fois. Alors tu renifles l'encre. Ce n'est pas de l'encre. C'est de la suie."
    }
  ],
  fin: "Vingt et une écritures. Une seule minute. Une seule suie. « Ils se seront passé la plume très vite », dit Aldegonde en ramassant les papiers. « Vingt et une fois en une minute ? » Elle ne répond pas. Une carotte lui glisse des doigts.",
  acquis: "Tu sais chercher l'outil qui existe déjà, plutôt que de le refaire.",
  suite: "Le 11, à sept heures, tu ne regardes pas le fourneau. Tu colles ton oreille au mur. Dix ans que tout le monde entend la montagne gronder, dehors. Mais le mur du dehors est froid, et parfaitement silencieux. C'est l'autre mur qui tremble."
};
