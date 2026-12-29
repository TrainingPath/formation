/* Leçon 19 — « La Fausse Note », épisode 19 : enum, tirer de 1 à 6, une date immuable, compter les jours.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Le Maestro ne dort plus",
  decor: "coulisses",
  avant: "Vous savez quelle voix est dans quelle boîte. Il faut les reprendre avant le Grand Concert. Mais le Maestro ne dort plus, et fait des rondes.",
  debut: "Toutes les nuits, il parcourt l'opéra, une bougie à la main, et vérifie que rien ne grince. Il a huilé toutes les portes. Il a huilé les escaliers. Il cherche, d'après le Souffleur, « un petit couic ». Croche ne marche plus : on la porte. Elle trouve ça humiliant, et assez confortable.",
  but: "Prévois les rondes, et compte les jours qui restent.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le Maestro note ses rondes dans un petit carnet, avec trois mots, toujours les mêmes, du plus calme au plus bruyant. Pour un programme, chacun a un numéro.",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["Nuance n = Nuance.Fort;", "Console.WriteLine(n);", "Console.WriteLine((int) n);", "Console.WriteLine((int) Nuance.Silence);", "", "enum Nuance { Silence, Doux, Fort }"],
      reponses: ["Fort\n2\n0"],
      faux: [
        { t: "2\n2\n0", non: "Sans conversion, une valeur d'<code>enum</code> affiche son nom." },
        { t: "Fort\n3\n1", non: "Les valeurs se numérotent à partir de 0." },
        { t: "Nuance.Fort\n2\n0", non: "On affiche juste le nom de la valeur, pas celui de l'<code>enum</code>." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Une <code>enum</code> donne un nom à chaque valeur, dans l'ordre.",
        "Silence, Doux, Fort : numérotés 0, 1, 2.",
        "Le nom, puis son numéro, puis celui du premier."
      ],
      reussite: "« Silence vaut zéro », lit Soupir. Il hoche la tête, longuement. « Je m'en doutais. »",
      trouve: "Les valeurs d'une <code>enum</code> se numérotent à partir de 0."
    },
    {
      type: "toucher", code: true,
      recit: "Six couloirs, numérotés de 1 à 6. Le Maestro lance un dé, pour que personne ne prévoie son chemin. « Même son hasard est réglé », dit Croche. Il suffit de fabriquer le même dé.",
      demande: "Que faut-il pour tirer un couloir de 1 à 6 ?",
      montre: ["Random alea = new Random();", "int couloir = alea.Next(@);"],
      choix: [
        { t: "6", non: "De 0 à 5 : le couloir 6 n'est jamais surveillé, et personne ne connaît de couloir 0." },
        { t: "1, 6", non: "La borne du haut n'est jamais tirée : tu t'arrêtes à 5." },
        { t: "1, 7", oui: true },
        { t: "0, 7", non: "De 0 à 6. Il se cogne contre un mur une fois sur sept." }
      ],
      preuve: { lang: "csharp", sortie: "1 à 6", dans: ["int min = 99, max = -1; for (int k = 0; k < 5000; k++) {", "@", "min = Math.Min(min, couloir); max = Math.Max(max, couloir); }", "Console.WriteLine($\"{min} à {max}\");"] },
      indices: [
        "Deux nombres : le plus petit possible, puis une limite.",
        "La limite, elle, n'est jamais tirée.",
        "Pour pouvoir tirer 6, il faut une limite juste au-dessus."
      ],
      reussite: "Le même dé, la même nuit : couloir 4. À minuit, une bougie traverse le couloir 4. Vous passez par le 2, sur la pointe des pieds, Croche dans les bras de Soupir.",
      trouve: "<code>Next(1, 7)</code> tire de 1 à 6 : la borne du haut est exclue."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« On est le neuf, dit Contretemps. On avance de trois jours. » Il ne bouge pas. « Il faut ranger le résultat », lui souffle la trappe.",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["DateTime jour = new DateTime(1224, 12, 9);", "jour.AddDays(3);", "Console.WriteLine(jour.Day);", "jour = jour.AddDays(3);", "Console.WriteLine(jour.Day);"],
      reponses: ["9\n12"],
      faux: [
        { t: "12\n15", non: "Une date ne change jamais. La première fois, le résultat est calculé, puis perdu." },
        { t: "9\n15", non: "Le premier calcul n'a servi à rien : on repart bien du 9." },
        { t: "9\n9", non: "La seconde fois, il y a un <code>=</code> : la nouvelle date est rangée." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "<code>AddDays</code> rend une nouvelle date, elle ne touche pas à l'ancienne.",
        "Cherche où le résultat est rangé, et où il ne l'est pas.",
        "D'abord, rien n'a bougé. Ensuite, trois jours de plus."
      ],
      reussite: "Le neuf, puis le douze. « Trois jours d'un coup, dit Soupir. Si seulement on pouvait en ranger quelques-uns. » Croche lui rappelle qu'il en reste très peu.",
      trouve: "Une date ne change pas : on range la nouvelle avec <code>=</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le Grand Concert a lieu le 21, la nuit la plus longue. Il fait alors si froid que la glace porte les sons sans jamais les perdre. Combien de jours, exactement ?",
      demande: "Crée <code>jours</code>, un <code>int</code> : le nombre de jours entre <code>aujourdhui</code> et <code>concert</code>. Une soustraction, puis une propriété.",
      montre: ["DateTime aujourdhui = new DateTime(1224, 12, 12);", "DateTime concert = new DateTime(1224, 12, 21);", "@", "Console.WriteLine($\"{jours} jours\");"],
      reponses: ["int jours = (concert - aujourdhui).Days;", "var jours = (concert - aujourdhui).Days;"],
      faux: [
        { t: "int jours = concert - aujourdhui;", non: "Deux dates soustraites donnent une durée, pas un nombre. Demande-lui ses jours." },
        { t: "int jours = (aujourdhui - concert).Days;", non: "Moins neuf : tu remontes le temps. La plus lointaine d'abord." },
        { t: "int jours = concert - aujourdhui.Days;", non: "Une date n'a pas de <code>Days</code>. C'est la durée qui en a : mets des parenthèses." },
        { t: "int jours = concert.Day - aujourdhui.Day;", marche: true, non: "Ça tombe juste, parce qu'on reste en décembre. À cheval sur deux mois, ce serait faux." }
      ],
      preuve: { lang: "csharp", sortie: "9 jours" },
      indices: [
        "La plus lointaine moins la plus proche. Le résultat est une durée.",
        "Une durée a une propriété pour ses jours, au pluriel.",
        "<code>int jours = (</code>…<code>).Days;</code>"
      ],
      reussite: "Neuf jours. Et cette nuit-là, à minuit, la glace portera le son dans tout le royaume. Le son… ou son contraire. Personne ne finit la phrase."
    }
  ],
  fin: "« Neuf jours, quinze boîtes, un Maestro qui ne dort plus », résume Croche. Voler les boîtes, il s'en apercevrait tout de suite. Il les compte chaque matin, il les caresse, il les époussette. « Et si on les remplaçait ? » demande Tison, la bouche pleine. Tout le monde se tourne vers lui.",
  acquis: "Tu sais nommer des choix, tirer au hasard sans te tromper de borne, et compter les jours.",
  suite: "Des boîtes pareilles, avec n'importe quoi dedans. Le Souffleur en a justement une réserve, des vides. « Avec quoi on les remplit ? » Tison regarde ses miettes. Soupir soupire. Contretemps dit « mardi ». Croche sourit lentement. « Avec n'importe quoi, dit-elle. Exactement. »"
};
