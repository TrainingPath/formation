/* Leçon 21 — « La Fausse Note », épisode 21 : Where, Select, OrderBy dans l'ordre, FirstOrDefault, Any et All, une requête entière.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Deux ou trois choses",
  decor: "coulisses",
  avant: "Vous avez fabriqué de fausses boîtes pour les échanger contre les vraies. Mais on ne peut pas tout prendre en une nuit : il faut choisir.",
  debut: "La liste du Souffleur mesure onze mètres. Pour chaque boîte : le nom, le nombre de pas depuis la porte, si elle est gardée, et une remarque désagréable sur le tapis. « Il nous faudrait juste les noms des boîtes non gardées », dit Croche. « C'est ce que j'ai écrit, souffle-t-il. Entre autres. »",
  but: "Tire de cette liste un plan pour cette nuit.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "Onze mètres de papier, et une seule question. On garde, on transforme, on range, on fige. Chaque maillon travaille sur ce que lui laisse le précédent.",
      demande: "Remets la chaîne en ordre : les noms des boîtes non gardées, de A à Z.",
      montre: ["// boites : des objets avec Nom, Pas et Gardee", "@", "Console.WriteLine(string.Join(\", \", plan));"],
      morceaux: ["var plan = boites", "    .Where(b => !b.Gardee)", "    .Select(b => b.Nom)", "    .OrderBy(nom => nom)", "    .ToList();"],
      preuve: { lang: "csharp", sortie: "Aria, Piccolo, Zéphyr", dans: ["var boites = new List<Boite> { new Boite(\"Zéphyr\", 12, false), new Boite(\"Grave\", 20, true), new Boite(\"Piccolo\", 4, false), new Boite(\"Aria\", 9, false) };", "@", "class Boite { public string Nom; public int Pas; public bool Gardee; public Boite(string n, int p, bool g) { Nom = n; Pas = p; Gardee = g; } }"] },
      indices: [
        "Pour savoir si une boîte est gardée, il faut encore avoir la boîte, pas seulement son nom.",
        "On ne peut ranger des noms qu'une fois qu'on a des noms.",
        "<code>Where</code>, <code>Select</code>, <code>OrderBy</code>, et <code>ToList</code> pour finir."
      ],
      reussite: "Trois noms, dans l'ordre. Onze mètres de papier, une seule phrase. « Vous avez coupé le passage sur le tapis », souffle le noir, un peu peiné.",
      trouve: "<code>Where</code> garde, <code>Select</code> transforme, <code>OrderBy</code> range."
    },
    {
      type: "toucher", code: true,
      recit: "« Et la mienne ? » demande Tison, pour la forme. Il n'y a sans doute aucune boîte à son nom. Mais il faut chercher, poliment, sans que tout s'arrête si on ne trouve rien.",
      demande: "Quelle fin de ligne donne la boîte, ou <code>null</code> s'il n'y en a pas ?",
      montre: ["Boite b = boites.@;", "Console.WriteLine(b == null ? \"aucune\" : b.Nom);"],
      choix: [
        { t: "First(x => x.Nom == \"Tison\")", non: "Celle-là exige d'en trouver une. S'il n'y en a pas, elle lève une exception." },
        { t: "Where(x => x.Nom == \"Tison\")", non: "Elle rend toute une suite de boîtes, même vide. Pas une boîte." },
        { t: "Any(x => x.Nom == \"Tison\")", non: "Elle répond vrai ou faux. On voulait la boîte elle-même." },
        { t: "FirstOrDefault(x => x.Nom == \"Tison\")", oui: true }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "aucune", dans: ["var boites = new List<Boite> { new Boite { Nom = \"Grave\" }, new Boite { Nom = \"Aria\" } };", "@", "class Boite { public string Nom; }"] },
      indices: [
        "Il faut un seul élément, et une réponse calme quand il n'existe pas.",
        "« La première, ou sinon la valeur par défaut. »",
        "Pour un objet, la valeur par défaut, c'est <code>null</code>."
      ],
      reussite: "Aucune. Il n'y a jamais eu de boîte au nom de Tison qui ait tenu plus d'une minute. « C'est qu'elles sont mal fabriquées », explique-t-il.",
      trouve: "<code>First</code> exige, <code>FirstOrDefault</code> demande poliment."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Avant d'entrer, trois questions. Y a-t-il une boîte trop loin ? Sont-elles toutes assez loin du lit ? Et quelle est la plus lointaine qu'on puisse encore atteindre ?",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["int[] pas = { 4, 20, 9, 12 };", "Console.WriteLine(pas.Any(p => p > 15));", "Console.WriteLine(pas.All(p => p > 5));", "Console.WriteLine(pas.Where(p => p < 15).Max());"],
      reponses: ["True\nFalse\n12"],
      faux: [
        { t: "True\nTrue\n12", non: "<code>All</code> veut que tous passent le test. Or il y a un 4." },
        { t: "False\nFalse\n12", non: "<code>Any</code> se contente d'un seul. 20 suffit." },
        { t: "True\nFalse\n20", non: "Le <code>Where</code> a déjà écarté 20. Quel est le plus grand de ceux qui restent ?" }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "<code>Any</code> : au moins un. <code>All</code> : tous, sans exception.",
        "Un seul nombre dépasse 15. Un seul n'arrive pas à 5.",
        "Il reste 4, 9 et 12 pour la dernière ligne."
      ],
      reussite: "Une boîte trop loin, une autre presque sous l'oreiller, et douze pas au maximum. Soupir s'entraîne à ne pas faire craquer le parquet. Le parquet craque quand il y pense.",
      trouve: "<code>Any</code> : au moins un. <code>All</code> : tous."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le plan tient en une phrase : les noms des boîtes à moins de dix pas. Et il faut le figer tout de suite, noir sur blanc. Une fois dans la chambre, personne ne voudra recalculer.",
      demande: "Crée <code>noms</code>, une liste : le <code>Nom</code> de chaque <code>b</code> de <code>boites</code> dont <code>Pas</code> est plus petit que 10.",
      montre: ["// boites : des objets avec Nom, Pas et Gardee", "@", "Console.WriteLine(string.Join(\", \", noms));"],
      reponses: ["var noms = boites.Where(b => b.Pas < 10).Select(b => b.Nom).ToList();", "List<string> noms = boites.Where(b => b.Pas < 10).Select(b => b.Nom).ToList();"],
      faux: [
        { t: "var noms = boites.Select(b => b.Nom).Where(b => b.Pas < 10).ToList();", non: "Après <code>Select</code>, il ne reste que des noms. Un nom n'a pas de <code>Pas</code>." },
        { t: "var noms = boites.Where(b => b.Pas < 10).ToList();", non: "Tu as les boîtes entières. Il manque la transformation : une boîte devient son nom." },
        { t: "var noms = boites.Select(b => b.Pas < 10).ToList();", non: "<code>Select</code> transforme : tu obtiens une liste de vrai et de faux." },
        { t: "List<string> noms = boites.Where(b => b.Pas < 10).Select(b => b.Nom);", non: "La requête est écrite, mais personne ne l'a figée en liste. Il manque la fin." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "Piccolo, Aria", dans: ["var boites = new List<Boite> { new Boite(\"Zéphyr\", 12, false), new Boite(\"Grave\", 20, true), new Boite(\"Piccolo\", 4, false), new Boite(\"Aria\", 9, false) };", "@", "class Boite { public string Nom; public int Pas; public bool Gardee; public Boite(string n, int p, bool g) { Nom = n; Pas = p; Gardee = g; } }"] },
      indices: [
        "Trois maillons : garder, transformer, figer.",
        "On garde selon <code>b.Pas</code>, puis on ne retient que <code>b.Nom</code>.",
        "<code>boites.Where(…).Select(…).ToList();</code>"
      ],
      reussite: "Piccolo, Aria. La nuit même, Soupir et Croche entrent, échangent, ressortent. Dans la trappe, Tison ouvre la première boîte. « Tuiit ! » Piccolo fond en larmes. En sifflant."
    }
  ],
  fin: "Deux voix rendues ! Aria vocalise dans un oreiller, pour ne réveiller personne. Croche regarde le dernier leurre, dans ses mains. « J'y retourne. — Pour laquelle ? » Elle montre un zéro, dans sa paume. « La sienne. » Et avant qu'on ait pu la retenir, elle file dans le couloir. Couic, couic, couic.",
  acquis: "Tu sais interroger une collection en une seule phrase, et choisir la question qui ne casse rien.",
  suite: "Elle ne revient pas. Au matin, on trouve un billet sous la trappe, d'une écriture impeccable : « Elle grinçait. Je l'ai réglée. » À côté, une goutte d'huile. Soupir relit le billet. Il ne soupire pas. « On va arrêter cette machine, dit-il. Qu'est-ce qui la déclenche ? »"
};
