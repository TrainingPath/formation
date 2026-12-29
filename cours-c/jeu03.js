/* Leçon 3 — « Le Casse à l'envers », épisode 3 : division entière, modulo, transtypage, incrémentation.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "Le partage du butin",
  decor: "cave",
  avant: "L'équipe de Maraude s'agrandit : un lézard en uniforme vient d'entrer dans la cave, avec des numéros de porte plein les pattes.",
  debut: "Il s'appelle Flèche, il est groom à l'Enfilade. « Je sais <em>où</em>, dit-il. Jamais <em>quoi</em>. » Il pose ses papiers, et accepte un beignet. Tison, lui, veut parler affaires. « On est quatre. Le butin, on le divise comment ? » La vieille voleuse sourit. « Commencez par les beignets. »",
  but: "Apprends à compter comme on compte à l'Enfilade.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Il reste sept beignets, pour Tison et Flèche. Le C partage, et il ne coupe jamais un beignet en deux. Ce qui dépasse, il le laisse tomber.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int beignets = 7;", "printf(\"%d chacun\\n\", beignets / 2);", "printf(\"reste %d\\n\", beignets % 2);"],
      reponses: ["3 chacun\nreste 1"],
      faux: [
        { t: "3.5 chacun\nreste 0", non: "Entre deux entiers, le C ne garde pas la virgule." },
        { t: "4 chacun\nreste 1", non: "Il n'arrondit pas : il coupe." },
        { t: "3 chacun\nreste 0", non: "Deux fois trois, six. Et le septième ?" }
      ],
      preuve: { lang: "c" },
      indices: [
        "Un entier divisé par un entier donne un entier.",
        "La partie après la virgule disparaît.",
        "<code>%</code> donne ce qui reste, une fois le partage fait."
      ],
      reussite: "Trois chacun. Le reste disparaît, dit le C. En effet : Tison a la bouche pleine.",
      trouve: "Entier divisé par entier : la virgule tombe. <code>%</code> donne le reste."
    },
    {
      type: "toucher", code: true,
      recit: "Flèche tend un papier : 4013. « Les portes vont par rangées de huit. Il me faut le numéro de la rangée, et la place dedans. Vite, d'habitude je n'ai que le temps d'une révérence. »",
      demande: "Quelle expression donne la place dans la rangée ?",
      montre: ["int porte = 4013;", "printf(\"rangee %d, place %d\\n\", porte / 8, @);"],
      choix: [
        { t: "porte / 8", non: "Ça, c'est la rangée. Tu la donnes deux fois." },
        { t: "8 % porte", non: "Tu demandes ce qui reste de huit portes partagées en quatre mille." },
        { t: "porte - 8", non: "Tu recules d'une rangée, une seule." },
        { t: "porte % 8", oui: true }
      ],
      preuve: { lang: "c", sortie: "rangee 501, place 5" },
      indices: [
        "On remplit des rangées de huit, le plus possible.",
        "La place, c'est ce qui dépasse de la dernière rangée pleine.",
        "Ce qui dépasse : le signe des beignets."
      ],
      reussite: "Rangée 501, place 5. Flèche fait la révérence, par habitude.",
      trouve: "Le reste d'une division dit où l'on est dans la rangée."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Maraude avance un pion sur la maquette. « Regarder avant d'avancer, ou avancer avant de regarder : à une porte près, on réveille quelqu'un. »",
      demande: "Qu'affiche ce programme ?",
      montre: ["int pas = 5;", "int avant = pas++;", "int apres = ++pas;", "printf(\"%d %d %d\\n\", avant, apres, pas);"],
      reponses: ["5 7 7"],
      faux: [
        { t: "6 7 7", non: "<code>pas++</code> donne d'abord l'ancienne valeur, et avance ensuite." },
        { t: "5 6 7", non: "Quand on arrive à la troisième ligne, <code>pas</code> vaut déjà 6. Et <code>++pas</code> avance avant de regarder." },
        { t: "5 6 6", non: "Il y a deux avancées, pas une." }
      ],
      preuve: { lang: "c" },
      indices: [
        "Suis la valeur de <code>pas</code>, ligne par ligne.",
        "Les deux signes après le nom : on lit, puis on avance.",
        "Les deux signes avant le nom : on avance, puis on lit."
      ],
      reussite: "« Bien. L'essentiel, c'est de savoir ce qu'on tient au moment où on le tient. » Elle ne regarde pas la maquette. Elle regarde la boîte.",
      trouve: "<code>i++</code> lit puis avance, <code>++i</code> avance puis lit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier calcul : la durée d'un pas. Tant de minutes pour tant de portes, et là, on veut la virgule. Une demi-minute d'erreur par porte, sur dix mille portes, c'est trois jours.",
      demande: "<code>minutes</code> et <code>portes</code> sont des entiers. Écris la division, en gardant la virgule.",
      montre: ["int minutes = 7, portes = 2;", "double chacune = @;", "printf(\"%.1f minutes\\n\", chacune);"],
      reponses: ["(double)minutes / portes", "minutes / (double)portes", "(double)minutes / (double)portes", "1.0 * minutes / portes", "minutes * 1.0 / portes"],
      faux: [
        { t: "minutes / portes", non: "Le partage se fait entre entiers : la virgule est tombée avant même d'arriver dans la chambre à virgule." },
        { t: "(double)(minutes / portes)", non: "Trop tard : tu convertis une fois la virgule tombée." },
        { t: "double(minutes) / portes", non: "En C, c'est le type qui se met entre parenthèses." },
        { t: "minutes % portes", non: "Ça, c'est le reste." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "3.5 minutes" },
      indices: [
        "Il suffit qu'un des deux nombres soit à virgule.",
        "On peut convertir de force, juste avant de diviser.",
        "Le type à virgule, entre parenthèses, devant le premier nombre."
      ],
      reussite: "Trois minutes et demie. Maraude remonte sa montre. Elle retarde de soixante ans, dit-elle, mais elle est juste."
    }
  ],
  fin: "« Et le butin, alors ? » insiste Tison. Maraude ouvre la boîte bleue, une seconde, et la referme. Personne n'a eu le temps de voir. « Vous n'avez pas compris. Le butin, je l'ai déjà. On ne va pas là-bas pour voler. On y va pour <em>rendre</em>. »",
  acquis: "Tu sais diviser en C sans perdre la virgule, sauf exprès.",
  suite: "Tison cherche la plaisanterie. Il ne la trouve pas. « On va cambrioler un dragon, articule-t-il, pour lui <em>laisser</em> quelque chose ? » Sous la montagne, la voix compte, compte, s'arrête. Soupire. Et recommence à zéro."
};
