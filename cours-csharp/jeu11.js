/* Leçon 11 — « La Fausse Note », épisode 11 : recherche, dichotomie, échange de deux cases, position du maximum.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "La note absente",
  decor: "coulisses",
  avant: "Onze voix parfaites ont disparu. Et le Maestro exige que son orgue soit accordé cette nuit, tuyau par tuyau.",
  debut: "Mille tuyaux, une nuit. « De la méthode », dit Soupir, qui a déjà accordé un piano, une fois, et en garde un souvenir affreux. Chercher une note. Ranger du plus grave au plus aigu. Trouver le plus puissant. Croche remonte sa clé jusqu'au dernier cran. « On en profite pour chercher autre chose », chuchote-t-elle.",
  but: "Accorde l'orgue, et découvre ce qu'il ne sait pas jouer.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "Une note à la fois : on frappe chaque tuyau, on écoute, et on s'arrête dès qu'il répond. S'il n'y en a aucun, il faut pouvoir le dire. La convention, c'est moins un.",
      demande: "Remets la recherche en ordre.",
      montre: ["static int Chercher(string[] notes, string cible)", "{", "    @", "}"],
      morceaux: ["for (int i = 0; i < notes.Length; i++) {", "    if (notes[i] == cible) { return i; }", "}", "return -1;"],
      preuve: { lang: "csharp", sortie: "2 -1", dans: ["@", "string[] n = { \"do\", \"ré\", \"mi\" }; Console.WriteLine(Chercher(n, \"mi\") + \" \" + Chercher(n, \"do dièse\"));"] },
      indices: [
        "On regarde chaque case, et on répond dès qu'on a trouvé.",
        "On ne peut dire « absent » qu'une fois arrivé au bout.",
        "La boucle, le test, l'accolade, et moins un tout à la fin."
      ],
      reussite: "Le la répond. Le sol répond. « Do dièse », souffle Croche. Moins un. Elle recommence. Moins un. Mille tuyaux, et pas un seul pour cette note-là.",
      trouve: "L'orgue n'a aucun tuyau pour le do dièse. Il ne l'entend pas."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Une fois les tuyaux rangés, plus besoin de les frapper tous. On écoute celui du milieu : trop grave ? On jette toute la moitié de gauche. Soupir adore jeter.",
      demande: "On cherche 50. Quels tuyaux écoute-t-on ? Écris les trois lignes.",
      montre: ["int[] t = { 10, 20, 30, 40, 50, 60, 70 };", "int gauche = 0, droite = 6;", "while (gauche <= droite)", "{", "    int milieu = (gauche + droite) / 2;", "    Console.WriteLine(t[milieu]);", "    if (t[milieu] == 50) { break; }", "    if (t[milieu] < 50) { gauche = milieu + 1; }", "    else { droite = milieu - 1; }", "}"],
      reponses: ["40\n60\n50"],
      faux: [
        { t: "10\n20\n30\n40\n50", non: "Ça, c'est frapper tous les tuyaux. Ici, on commence par celui du milieu." },
        { t: "40\n50", non: "Après 40, il reste 50, 60 et 70. Lequel est au milieu ?" },
        { t: "40\n60\n70", non: "60 est trop aigu : on garde la moitié gauche, pas la droite." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Au départ : (0 + 6) / 2. Que contient cette case ?",
        "40 est plus petit que 50 : il reste les cases 4, 5 et 6.",
        "Le milieu de 4 et 6, puis il ne reste qu'une seule case."
      ],
      reussite: "Trois coups d'oreille, au lieu de cinq. Sur mille tuyaux, il en faut dix. Soupir a l'air presque heureux. « On pourrait faire ça avec les ennuis », dit-il.",
      trouve: "Dans une rangée triée, chaque regard élimine la moitié."
    },
    {
      type: "toucher", code: true,
      recit: "Pour ranger, on compare deux voisins, et on les échange s'ils sont à l'envers. Contretemps tient le premier, pose le second… et regarde ses mains, où il n'y a plus rien.",
      demande: "Quelle ligne termine l'échange sans perdre de tuyau ?",
      montre: ["if (t[i] > t[i + 1])", "{", "    int aux = t[i];", "    t[i] = t[i + 1];", "    @", "}"],
      choix: [
        { t: "t[i + 1] = t[i];", non: "À ce moment-là, <code>t[i]</code> contient déjà le voisin. Tu l'aurais en double, et l'autre serait perdu." },
        { t: "aux = t[i + 1];", non: "Tu écrases la seule copie qui restait du premier." },
        { t: "t[i + 1] = aux;", oui: true },
        { t: "t[i] = aux;", non: "Tu remets le premier à sa place. Tout ça pour rien." }
      ],
      preuve: { lang: "csharp", sortie: "8 10 12 15", dans: ["int[] t = { 12, 8, 15, 10 }; for (int p = 1; p < t.Length; p++) for (int i = 0; i < t.Length - p; i++) {", "@", "} Console.WriteLine(string.Join(\" \", t));"] },
      indices: [
        "Où est passé l'ancien contenu de <code>t[i]</code> ?",
        "<code>aux</code> est la main qui tient le premier pendant l'échange.",
        "Il reste à poser ce que tient <code>aux</code>. À la place du voisin."
      ],
      reussite: "Un coup, un échange, un coup, un échange. Les tuyaux se rangent du plus grave au plus aigu, et l'orgue tout entier pousse un soupir. Soupir se sent compris.",
      trouve: "Pour échanger deux cases, il en faut une troisième."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière chose : quel est le tuyau le plus puissant ? Pas sa force : son numéro. Croche veut savoir où il mène. Elle a l'archet serré contre elle, et parle très bas.",
      demande: "Écris la boucle, avec <code>i</code> : à la fin, <code>pos</code> est le numéro de la plus grande case de <code>t</code>.",
      montre: ["int pos = 0;", "@", "Console.WriteLine(pos);"],
      reponses: ["for (int i = 1; i < t.Length; i++)\n{\n    if (t[i] > t[pos]) { pos = i; }\n}", "for (int i = 0; i < t.Length; i++)\n{\n    if (t[i] > t[pos]) { pos = i; }\n}", "for (int i = 1; i < t.Length; i++)\n{\n    if (t[i] > t[pos]) pos = i;\n}", "for (int i = 0; i < t.Length; i++)\n{\n    if (t[i] > t[pos]) pos = i;\n}"],
      faux: [
        { t: "for (int i = 1; i < t.Length; i++)\n{\n    if (t[i] > pos) { pos = i; }\n}", non: "Tu compares une force avec un numéro. Compare deux cases : <code>t[i]</code> et <code>t[pos]</code>." },
        { t: "for (int i = 1; i < t.Length; i++)\n{\n    if (t[i] > t[pos]) { pos = t[i]; }\n}", non: "Tu ranges la force. On veut le numéro." },
        { t: "for (int i = 1; i <= t.Length; i++)\n{\n    if (t[i] > t[pos]) { pos = i; }\n}", non: "Un tuyau de trop, et on passe à travers le plancher." },
        { t: "for (int i = 1; i < t.Length; i++)\n{\n    if (t[i] < t[pos]) { pos = i; }\n}", non: "Tu cherches le plus petit. Retourne le signe." }
      ],
      preuve: { lang: "csharp", sortie: "240", dans: ["int[] t = new int[1000]; for (int k = 0; k < 1000; k++) t[k] = 2000 + (k * 37) % 900; t[240] = 9999;", "@"] },
      indices: [
        "On garde le numéro du champion, et on n'en change que si on trouve mieux.",
        "Le champion du moment, c'est <code>t[pos]</code>.",
        "Un <code>for</code> sur toutes les cases, et un seul <code>if</code> : <code>t[i] > t[pos]</code>."
      ],
      reussite: "240. Or les loges vont de 0 à 239. Le plus gros tuyau de l'orgue ne mène à aucune loge. Il monte tout droit, traverse le toit, et s'ouvre sur le ciel."
    }
  ],
  fin: "« Sur tout le royaume, dit Soupir. Il s'ouvre sur tout le royaume. » Un orgue qui inspire. Des clapets qui se referment. Un tuyau pour chaque voix, et un pour le reste du monde. « Il faut que je te dise… », commence Croche. Elle s'arrête au milieu du mot. Sa clé ne tourne plus.",
  acquis: "Tu sais chercher, trier, couper en deux, et retrouver une position plutôt qu'une valeur.",
  suite: "Elle est assise contre un pilier, l'archet à la main, l'œil grand ouvert. Tu remontes le ressort. Rien. « Il y a une petite porte, dans son dos, souffle la trappe. Elle ne l'ouvre jamais devant les gens. » Une pause. « Je crois que, là, elle voudrait. »"
};
