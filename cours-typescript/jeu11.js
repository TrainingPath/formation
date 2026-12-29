/* Leçon 11 — « La Frontière du Vague », épisode 11 : les intersections.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Cochez une seule case",
  decor: "guichet-miroir",
  avant: "Quelqu'un habite le poste, et tient la liste de tout ce qu'il a été. Un miroir vient d'apparaître. La capitaine Agrafe n'aime pas ce qu'elle y voit.",
  debut: "« Vous voulez savoir pourquoi je suis devenue douanière ? » Elle tire de sa poche un papier jauni. Elle avait six ans. VOUS ÊTES : UN LION <em>OU</em> UN AIGLE. COCHEZ UNE SEULE CASE. Elle avait coché les deux. En travers, un tampon : REFUSÉE.",
  but: "Refais le papier d'Agrafe, celui qu'on aurait dû lui donner.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Dix-huit griffes, deux ailes. Elle a passé quatre nuits sur un pont, à six ans, parce que personne n'avait le bon signe. Tu cherches le bon signe.",
      demande: "Quel type garantit à la fois les griffes et les ailes ?",
      montre: ["type Lion = { griffes: number };", "type Aigle = { ailes: number };", "type Griffon = @;", "function presenter(g: Griffon) { console.log(g.griffes + \" griffes, \" + g.ailes + \" ailes\"); }", "presenter({ griffes: 18, ailes: 2 });"],
      choix: [
        { t: "Lion | Aigle", non: "« L'un ou l'autre » : on n'est sûr ni des griffes, ni des ailes. C'était la question du vieux formulaire." },
        { t: "Lion & Aigle", oui: true },
        { t: "Lion + Aigle", non: "Les types ne s'additionnent pas avec un plus." },
        { t: "[Lion, Aigle]", non: "Un lion à côté d'un aigle, dans deux cases. Elle est les deux en un seul morceau." }
      ],
      preuve: { lang: "typescript", sortie: "18 griffes, 2 ailes" },
      indices: [
        "On ne veut pas « ou », on veut « et ».",
        "C'est le signe qu'on lit dans « Fils & Cie ».",
        "Un seul, entre les deux noms."
      ],
      reussite: "Un seul signe. Agrafe le regarde longtemps. « C'est tout ? dit-elle. C'était tout ? »",
      trouve: "Le signe « et » donne toutes les cases des deux types."
    },
    {
      type: "toucher", code: true,
      recit: "Elle recopie son papier au propre, de mémoire, et oublie une moitié d'elle-même. « Ça m'arrive encore », dit-elle.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "type Lion = { griffes: number };", non: "Une moitié." },
        { t: "type Aigle = { ailes: number; perchoir?: string };", non: "L'autre moitié, avec une case facultative." },
        { t: "type Griffon = Lion & Aigle;", non: "Les deux moitiés ensemble." },
        { t: "const propre: Griffon = { griffes: 18, ailes: 2 };", non: "Tout ce qui est obligatoire y est. Le perchoir est facultatif." },
        { t: "const brouillon: Griffon = { griffes: 18, perchoir: \"cheminée\" };", oui: true }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Le « et » demande toutes les cases obligatoires des deux côtés.",
        "Une case est facultative : ne te laisse pas distraire.",
        "À l'un des deux, il manque de quoi voler."
      ],
      reussite: "« Vos ailes, capitaine », souffle Tison. Elle les ajoute, à l'encre épaisse.",
      trouve: "« Et » demande plus : il faut remplir les deux moitiés."
    },
    {
      type: "toucher", code: true,
      recit: "Tison y voit une occasion. S'il est « dragon <em>et</em> poule », il a droit aux deux petits-déjeuners. Agrafe le laisse essayer. Elle a déjà son sourire de douane.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "type Dragon = { espece: \"dragon\"; feu: boolean };", non: "Une fiche de dragon. L'espèce est un mot exact." },
        { t: "type Poule = { espece: \"poule\"; oeufs: number };", non: "Une fiche de poule, tout aussi exacte." },
        { t: "const jour: Dragon | Poule = { espece: \"poule\", oeufs: 3 };", non: "L'un ou l'autre : aujourd'hui, poule. C'est permis." },
        { t: "const fete: Dragon & Poule = { espece: \"dragon\", feu: true, oeufs: 3 };", oui: true },
        { t: "console.log(jour.espece);", non: "Les deux fiches ont une espèce." }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Regarde la case que les deux fiches ont en commun.",
        "Elle devrait contenir deux mots différents à la fois.",
        "« Ou » laisse le choix. « Et » exige l'impossible."
      ],
      reussite: "Une seule case pour l'espèce, et deux mots exigés dedans : personne au monde n'y arrive. Un seul petit-déjeuner.",
      trouve: "« Et » pour des rôles qui se complètent, « ou » pour des états qui s'excluent."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le vrai papier, maintenant. Celui d'une petite fille à qui l'on n'aurait pas demandé de choisir, et qui serait devenue capitaine.",
      demande: "Compose le type <code>Capitaine</code> à partir de <code>Lion</code>, de <code>Aigle</code>, et d'un <code>grade</code> (string).",
      montre: ["type Lion = { griffes: number };", "type Aigle = { ailes: number };"],
      reponses: [
        "type Capitaine = Lion & Aigle & { grade: string };",
        "type Capitaine = Aigle & Lion & { grade: string };",
        "type Capitaine = { grade: string } & Lion & Aigle;",
        "type Capitaine = { grade: string } & Aigle & Lion;",
        "type Capitaine = Lion & { grade: string } & Aigle;"
      ],
      faux: [
        { t: "type Capitaine = Lion | Aigle | { grade: string };", non: "Lion, ou aigle, ou gradée. Une seule case, encore une fois." },
        { t: "type Capitaine = Lion & Aigle & grade: string;", non: "Le grade est une case : il lui faut des accolades, comme à tout objet." },
        { t: "type Capitaine = { griffes: number; ailes: number; grade: string };", marche: true, non: "Juste, mais recopié à la main. Si le lion gagne une case, elle ne suivra pas. Compose avec ce qui existe." },
        { t: "interface Capitaine extends Lion, Aigle { grade: string }", marche: true, non: "Ça marche, et c'est élégant ! Mais aujourd'hui, on s'exerce au signe « et »." },
        { t: "type Capitaine = Lion & Aigle;", non: "Il lui manque son grade. Elle y tient." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "Agrafe : 18 griffes, 2 ailes, capitaine", dans: ["type Lion = { griffes: number };", "type Aigle = { ailes: number };", "@", "const agrafe: Capitaine = { griffes: 18, ailes: 2, grade: \"capitaine\" };", "console.log(\"Agrafe : \" + agrafe.griffes + \" griffes, \" + agrafe.ailes + \" ailes, \" + agrafe.grade);", "// @ts-expect-error", "const demie: Capitaine = { griffes: 18, grade: \"capitaine\" };", "// @ts-expect-error", "const civile: Capitaine = { griffes: 18, ailes: 2 };"] },
      indices: [
        "Trois morceaux, assemblés par le même signe.",
        "Le dernier morceau n'a pas de nom : décris-le sur place, entre accolades.",
        "Le signe « et » deux fois : entre le premier et le deuxième, puis entre le deuxième et le troisième."
      ],
      reussite: "Elle pose le vieux papier dans le poêle. Il n'y a plus de poêle. Elle en fait donc une cocotte, et la lance par la fenêtre."
    }
  ],
  fin: "Elle relit le nouveau papier trois fois, le plie, et le range contre elle. « Personne ne devrait rester sur un pont à cause d'une case », dit-elle. Elle a une drôle de voix. Tu as l'impression, tout à coup, qu'elle ne parle plus d'elle.",
  acquis: "Tu sais composer des types, et choisir entre « et » et « ou ».",
  suite: "Pendant qu'elle se mouchait, le miroir a disparu. À la place du clou, un carton d'invitation. Maître Flou, notaire, vous annonce pour ce soir un visiteur de marque. Nom du visiteur : <code>null</code>."
};
