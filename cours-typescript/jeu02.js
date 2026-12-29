/* Leçon 2 — « La Frontière du Vague », épisode 2 : l'inférence, let et const, la variable sans valeur.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "La valise qui dit coin",
  decor: "guichet-lampe",
  avant: "Au Dernier Pont, tu contrôles ce qui sort du Vague, une brume où les choses oublient leur forme. Elle avance d'une planche par nuit.",
  debut: "Un grand dragon pressé pose une valise sur le comptoir. « Rien à déclarer. » La valise dit « coin ». Au même moment, la lampe du bureau s'éteint : plus d'huile. Noir complet. Et puis non : il y en avait une autre, juste à côté. Personne ne l'avait remarquée.",
  but: "Devine ce qui se voit, et fais déclarer ce qui ne se voit pas.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Inutile de tout écrire, dit Agrafe. Ce qui saute aux yeux, je le note toute seule. » Elle regarde la première valeur, en déduit la nature, et ne change plus d'avis. La valise, si.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "let valise = 12;", non: "C'est la première valeur. Un nombre : c'est noté, et ça ne bougera plus." },
        { t: "valise = 40;", non: "Un autre nombre. La variable peut changer de valeur, pas de nature." },
        { t: "valise = 3.5;", non: "À virgule ou pas, TypeScript n'a qu'une sorte de nombres." },
        { t: "valise = \"un canard\";", oui: true },
        { t: "valise = -7;", non: "Négatif, bizarre pour une valise, mais toujours un nombre." }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Le type se devine dès la première ligne.",
        "Ensuite, il ne bouge plus.",
        "Cherche la seule valeur qui n'est pas de la même nature."
      ],
      reussite: "« À l'entrée, c'était un nombre, dit Agrafe. Ce n'est pas un canard à la sortie. » La valise se tait, vexée.",
      trouve: "Le type se devine à la première valeur, et ne change plus."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dehors, deux pancartes. Celle de la barrière peut changer. Celle du pont est gravée dans la pierre. « Pour ce qui ne changera jamais, dit Agrafe, je note la valeur elle-même. Pas plus large. »",
      demande: "Quel type TypeScript devine-t-il pour <code>gravure</code> ? Écris-le.",
      montre: ["let pancarte = \"fermé\";     // type deviné : string", "const gravure = \"fermé\";    // type deviné : …"],
      reponses: ["\"fermé\""],
      faux: [
        { t: "string", non: "Ça, c'est pour <code>let</code>, qui peut changer. Avec <code>const</code>, TypeScript retient quelque chose de plus précis." },
        { t: "fermé", non: "Avec ses guillemets : c'est une valeur, qui sert de type." },
        { t: "const", non: "C'est le mot-clé. On cherche ce que TypeScript note à côté." }
      ],
      preuve: { lang: "typescript", dans: ["const gravure = \"fermé\";", "const juste: Egal<typeof gravure, @> = true;"] },
      indices: [
        "<code>const</code> ne sera jamais réaffectée : on peut donc être très précis.",
        "Le type le plus précis possible n'accepte qu'une seule valeur.",
        "Cette valeur-là, exactement comme elle est écrite."
      ],
      reussite: "Un type qui n'accepte qu'une seule valeur au monde. Agrafe trouve ça très reposant.",
      trouve: "<code>let</code> devine large, <code>const</code> retient la valeur exacte."
    },
    {
      type: "toucher", code: true,
      recit: "Le dragon a rendu un formulaire vide. « Vous verrez bien », dit-il. Agrafe déteste cette phrase. Sans valeur à regarder, elle ne peut rien deviner : n'importe quoi passerait.",
      demande: "Quelle déclaration n'acceptera jamais que du texte, même si elle est encore vide ?",
      montre: ["@", "voyageur = \"Cornélius\";", "console.log(voyageur);"],
      choix: [
        { t: "let voyageur;", non: "Rien à observer : TypeScript laisserait entrer n'importe quoi, un nombre comme un nom." },
        { t: "const voyageur: string;", non: "Une <code>const</code> reçoit sa valeur tout de suite, ou jamais." },
        { t: "let voyageur: string;", oui: true },
        { t: "let voyageur = string;", non: "Après le signe égal, on attend une valeur. Le type se met après deux-points." }
      ],
      preuve: { lang: "typescript", sortie: "Cornélius", dans: ["@", "// @ts-expect-error", "voyageur = 42;"] },
      indices: [
        "Pas de valeur : c'est à toi de dire la nature.",
        "Il faut pouvoir la remplir plus tard.",
        "Le mot-clé qui peut changer, le nom, deux-points, la nature."
      ],
      reussite: "Cornélius, donc. Profession : ventriloque. Tout le monde regarde la valise. La valise regarde ailleurs.",
      trouve: "Pas de valeur à observer ? Alors on annote."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier papier : le laissez-passer. Agrafe le remplira elle-même, tout à l'heure. Elle veut que la case n'accepte qu'un oui ou un non. Surtout pas de « peut-être ».",
      demande: "Avec <code>let</code>, déclare <code>autorise</code>, encore vide, qui ne pourra contenir que vrai ou faux.",
      reponses: ["let autorise: boolean;"],
      faux: [
        { t: "let autorise;", non: "Ni type ni valeur : même « peut-être » passerait." },
        { t: "let autorise = true;", marche: true, non: "Tu l'autorises déjà ! La case doit rester vide : une nature, pas de valeur." },
        { t: "let autorise: bool;", non: "Presque. En TypeScript, on écrit le mot en entier." },
        { t: "let autorise: string;", non: "« Peut-être » est un texte. Il passerait, et Agrafe avec, par la fenêtre." },
        { t: "let autorise: Boolean;", marche: true, non: "Sans majuscule. Avec, le mot désigne autre chose, et presque jamais ce qu'on veut." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "Autorisé : true", dans: ["@", "autorise = true;", "console.log(\"Autorisé : \" + autorise);", "// @ts-expect-error", "autorise = \"peut-être\";"] },
      indices: [
        "Même geste que pour le nom du voyageur, avec une autre nature.",
        "Le type du vrai et du faux porte le nom d'un mathématicien, sans majuscule.",
        "Le mot-clé, le nom, deux-points, le type, point-virgule. Rien d'autre."
      ],
      reussite: "Oui. Cornélius remercie. La valise aussi, avec une demi-seconde de retard."
    }
  ],
  fin: "Le ventriloque s'éloigne en chantant à deux voix. Agrafe souffle la lampe, et lui tapote le verre. « Brave bête. Elle s'allume toujours quand l'autre lâche. » Tison la renifle longuement. « Elle ne sent rien », dit-il. « Même pas l'huile. »",
  acquis: "Tu sais quand laisser TypeScript deviner, et quand annoter.",
  suite: "Un roulement, dehors. Ce n'est pas l'orage : c'est une charrette d'œufs. Douze, d'après le marchand. Treize, d'après Tison, qui a compté deux fois. Et dans l'un d'eux, quelque chose vient de frapper."
};
