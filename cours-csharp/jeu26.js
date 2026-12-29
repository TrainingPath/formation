/* Leçon 26 — « La Fausse Note », épisode 26 : IsMatch et les ancres, un groupe capturé, Regex.Replace, écrire un motif.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Le livre d'or",
  decor: "coulisses",
  avant: "Vous savez refaire le do dièse. Il casse les boîtes, et il a réveillé Croche une seconde. Le Souffleur vous tend le livre d'or du premier concert.",
  debut: "Trois cent douze dragons ont écrit dedans, le même soir, avec des griffes de toutes les tailles. L'encre a gelé, coulé, regelé. On devine des chiffres, des pâtés, des mots qui reviennent. « Personne ne l'a relu, dit le Souffleur. Le petit était déjà parti. » Tout déchiffrer prendrait l'hiver.",
  but: "Déchiffre le livre d'or, et découvre pourquoi la salle a ri.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le Souffleur a un outil pour ça : une phrase bizarre, pleine de barres et de crochets, qui décrit à quoi ressemble ce qu'on cherche. Essaie-la sur trois bouts de page.",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["Console.WriteLine(Regex.IsMatch(\"loge 7\", @\"\\d\"));", "Console.WriteLine(Regex.IsMatch(\"loge 7\", @\"^\\d$\"));", "Console.WriteLine(Regex.IsMatch(\"1124\", @\"^\\d{4}$\"));"],
      reponses: ["True\nFalse\nTrue"],
      faux: [
        { t: "True\nTrue\nTrue", non: "Avec <code>^</code> et <code>$</code>, le texte <strong>entier</strong> doit être un chiffre. Or il y a « loge » devant." },
        { t: "False\nFalse\nTrue", non: "Sans ancres, il suffit de trouver un chiffre quelque part." },
        { t: "True\nFalse\nFalse", non: "Quatre chiffres, du début à la fin : c'est exactement ce que demande le motif." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "<code>\\d</code> : un chiffre. <code>{4}</code> : exactement quatre fois.",
        "<code>^</code> veut dire « début », <code>$</code> veut dire « fin ».",
        "Un chiffre quelque part ? Rien qu'un chiffre ? Rien que quatre chiffres ?"
      ],
      reussite: "Un vrai peigne à pages. On le passe sur le livre, et il s'accroche là où il faut. La première date qu'il trouve : 1124. C'est bien ce soir-là.",
      trouve: "Sans ancres, on cherche dedans. Avec <code>^…$</code>, tout doit correspondre."
    },
    {
      type: "toucher", code: true,
      recit: "Chaque dragon a laissé une note au concert, sur dix. Le premier est illisible, sauf ce coin de page. On veut juste ce qu'il a donné, pas la barre ni le dix.",
      demande: "Que faut-il lire pour obtenir 9 ?",
      montre: ["Match m = Regex.Match(\"loge 21 : 9/10\", @\"(\\d+)/(\\d+)\");", "Console.WriteLine(m.@);"],
      choix: [
        { t: "Value", non: "Ça, c'est tout ce que le motif a attrapé : « 9/10 »." },
        { t: "Groups[0].Value", non: "Le groupe 0, c'est la prise entière. Les parenthèses se comptent à partir de 1." },
        { t: "Groups[2].Value", non: "La deuxième paire de parenthèses : ce qui vient après la barre." },
        { t: "Groups[1].Value", oui: true }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "9" },
      indices: [
        "Dans le motif, il y a deux paires de parenthèses.",
        "Chacune garde un morceau : ce qui est avant la barre, ce qui est après.",
        "Il te faut la première."
      ],
      reussite: "Neuf sur dix. Le suivant : dix sur dix. Dix. Dix. « Pour quelqu'un dont on se moque, dit Soupir, c'est une bonne moyenne. » Il tourne la page un peu plus vite.",
      trouve: "<code>Groups[1]</code> : ce que garde la première paire de parenthèses."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Un mot revient sans arrêt, en bas des pages, mais les chiffres des loges ont déteint dessus. On les gomme, tout doucement, et on regarde ce qu'il reste.",
      demande: "Qu'affiche ce programme ?",
      montre: ["string page = \"3b7i0s! 1b2i9s!\";", "string net = Regex.Replace(page, @\"\\d\", \"\");", "Console.WriteLine(net);"],
      reponses: ["bis! bis!"],
      faux: [
        { t: "3b7i0s! 1b2i9s!", non: "Le résultat nettoyé est dans <code>net</code>, et c'est lui qu'on affiche." },
        { t: "bis!bis!", non: "On n'enlève que les chiffres. L'espace, elle, est toujours là." },
        { t: " b i s!  b i s!", non: "Chaque chiffre est remplacé par un texte vide, pas par une espace." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "<code>\\d</code> attrape chaque chiffre, un par un.",
        "Chacun est remplacé par… rien du tout.",
        "Recopie le texte en sautant tous les chiffres."
      ],
      reussite: "« Bis », lit Soupir. Deux fois. « Ça veut dire quoi ? » demande Tison. Le Souffleur met très longtemps à répondre. « Ça veut dire <strong>encore</strong>. »",
      trouve: "Au bas d'une page, un mot, deux fois : « bis »."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un seul dragon, peut-être. Un poli. Ou un sourd. Il faut vérifier toutes les pages, une par une, avec un motif bien à toi. Soupir a posé les deux mains à plat sur la table.",
      demande: "Crée <code>encore</code>, un <code>bool</code> : vrai si <code>page</code> contient « bis » suivi d'un « ! » ou plusieurs.",
      montre: ["// page : une page du livre d'or", "@"],
      reponses: ["bool encore = Regex.IsMatch(page, @\"bis!+\");", "bool encore = Regex.IsMatch(page, \"bis!+\");", "bool encore = Regex.IsMatch(page, @\"bis!\");", "bool encore = Regex.IsMatch(page, \"bis!\");", "var encore = Regex.IsMatch(page, @\"bis!+\");"],
      faux: [
        { t: "bool encore = Regex.IsMatch(@\"bis!+\", page);", non: "À l'envers : d'abord le texte où l'on cherche, ensuite le motif." },
        { t: "bool encore = Regex.IsMatch(page, @\"^bis!+$\");", non: "Avec les ancres, la page entière devrait n'être que ça. On cherche le mot dedans." },
        { t: "bool encore = Regex.IsMatch(page, @\"bis!*\");", non: "L'étoile accepte zéro fois : « bis » tout seul passerait aussi." },
        { t: "bool encore = page == \"bis!\";", non: "Une égalité exige la page entière, à la lettre près." }
      ],
      preuve: { lang: "csharp", sortie: "False True True False", dans: ["foreach (string page in new[] { \"bis\", \"bis!\", \"quelle soirée, bis!!!\", \"la soupe était froide\" }) {", "@", "Console.Write(encore + \" \"); }"] },
      indices: [
        "La méthode qui répond vrai ou faux : <code>Regex.IsMatch</code>.",
        "D'abord <code>page</code>, puis le motif entre guillemets.",
        "Le motif : le mot, le point d'exclamation, et <code>+</code> pour « un ou plusieurs »."
      ],
      reussite: "Vrai. Vrai. Vrai. Page après page, trois cent douze fois. Toute la salle. Ils ne se moquaient pas de lui. Ils n'avaient jamais rien entendu d'aussi joli, et ils en voulaient encore."
    }
  ],
  fin: "Personne ne dit rien pendant un long moment. Ils riaient de joie, et ils criaient « bis », et lui, il courait déjà dans la neige, les mains sur les oreilles. Cent ans. « Il faut le lui dire, murmure Soupir. — Il n'écoutera pas », souffle le noir. « Il faut qu'il l'entende. »",
  acquis: "Tu sais décrire une forme, en capturer un morceau, et passer un livre entier au peigne fin.",
  suite: "Des coups sourds, au-dessus. Ce ne sont pas des pas : ce sont des griffes, des traîneaux, des ailes qu'on secoue. Le vingt et un décembre. La nuit la plus longue. Ils arrivent de tout le royaume. Et ils sont tous en avance."
};
