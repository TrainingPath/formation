/* Leçon 20 — « Le Col-qui-Gronde », épisode 20 : namespace, use, les alias, le chemin d'une classe.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Un bon peut en cacher un autre",
  decor: "cuisine",
  avant: "L'inspecteur sait qu'il n'y a qu'un client. Il vient d'envoyer un Bon de fermeture, et le fourneau l'a pris pour une commande.",
  debut: "Les flammes baissent. Les volets claquent, l'un après l'autre. L'écriteau de la porte tourne lentement sur son clou. « Qu'est-ce que tu fais ? hurle Tison au fourneau. — J'exécute le Bon », ronfle le fourneau. Il connaît une classe <code>Bon</code>. Il en est arrivé une deuxième, du même nom. Il n'y peut rien.",
  but: "Donne une adresse à chaque Bon avant que la dernière flamme s'éteigne.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Pour que deux classes portent le même nom, il faut les ranger dans deux dossiers. On commence par le nôtre. Le fourneau est à cheval sur l'ordre des lignes.",
      demande: "Une ligne est mal placée. Laquelle devrait venir en premier dans ce fichier ?",
      choix: [
        { t: "$cuisson = \"feu doux\";", non: "Une variable peut venir plus tard. Ce n'est pas elle qui proteste." },
        { t: "namespace Cuisine;", oui: true },
        { t: "class Bon { }", non: "La classe peut suivre. Elle attend de savoir où elle habite." },
        { t: "$b = new Bon();", non: "On ne fabrique un bon qu'après avoir décrit le moule." }
      ],
      preuve: { lang: "php", refuse: true },
      indices: [
        "L'une de ces lignes dit où habite tout ce qui suit.",
        "Elle doit être la toute première instruction du fichier.",
        "Elle n'aime pas qu'on range quoi que ce soit avant elle."
      ],
      reussite: "<code>namespace Cuisine;</code> remonte tout en haut. Un volet se rouvre. Il en reste onze.",
      trouve: "<code>namespace</code> est la première instruction du fichier."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Désormais, notre Bon a un nom complet, avec son dossier devant. Tu demandes au fourneau de le lire à voix haute, pour être bien d'accord.",
      demande: "Qu'affiche ce programme ?",
      montre: ["namespace Cuisine;", "class Bon {", "    public function quoi(): string { return \"soupe\"; }", "}", "echo Bon::class . \" : \" . (new Bon())->quoi();"],
      reponses: ["Cuisine\\Bon : soupe"],
      faux: [
        { t: "Bon : soupe", non: "<code>::class</code> donne le nom complet, avec l'adresse." },
        { t: "Cuisine/Bon : soupe", non: "La barre penche de l'autre côté." },
        { t: "Cuisine.Bon : soupe", non: "Le point, c'est dans un autre langage. En PHP, c'est une barre oblique inversée." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Le nom complet, c'est le dossier, une barre, puis la classe.",
        "En PHP, c'est la barre qui penche vers la gauche.",
        "Puis deux points, et ce que rend la méthode."
      ],
      reussite: "« Cuisine\\Bon », articule le fourneau, lentement, comme s'il goûtait le mot. Une flamme remonte.",
      trouve: "Nom complet : <code>Cuisine\\Bon</code>."
    },
    {
      type: "toucher", code: true,
      recit: "L'autre Bon vient de l'Office des Auberges : son adresse est <code>Office\\Bon</code>. Il va falloir les manier tous les deux sur la même table, sans les confondre une seconde.",
      demande: "Quelle ligne fait entrer l'autre Bon sous un autre nom ?",
      montre: ["namespace App;", "use Cuisine\\Bon;", "@", "echo (new Bon())->quoi() . \" / \" . (new BonDeFermeture())->quoi();"],
      choix: [
        { t: "use Office\\Bon;", non: "Deux classes appelées <code>Bon</code> dans le même fichier : le fourneau refuse tout net." },
        { t: "use Office\\BonDeFermeture;", non: "Cette classe-là n'existe pas à l'Office. Elle s'appelle <code>Bon</code> : c'est à toi de la renommer." },
        { t: "use Office\\Bon as BonDeFermeture;", oui: true },
        { t: "use BonDeFermeture as Office\\Bon;", non: "Dans l'autre sens : d'abord l'adresse, puis le surnom." }
      ],
      preuve: { lang: "php", sortie: "soupe / fermeture", dans: ["namespace Cuisine; class Bon { public function quoi(): string { return \"soupe\"; } }", "namespace Office; class Bon { public function quoi(): string { return \"fermeture\"; } }", "@"] },
      indices: [
        "On importe avec <code>use</code>.",
        "Pour éviter deux fois le même nom, on donne un surnom.",
        "Le surnom se met après <code>as</code>."
      ],
      reussite: "Soupe d'un côté, fermeture de l'autre. L'écriteau s'arrête à mi-chemin, sur la tranche. Il a l'air de réfléchir.",
      trouve: "<code>use A\\Bon as Surnom;</code> pour faire cohabiter deux noms."
    },
    {
      type: "toucher",
      recit: "Le bibliothécaire du fourneau, l'autoload, va chercher les classes tout seul. Il suit une règle : <code>App\\</code> veut dire « dossier <code>src/</code> », et la suite du nom est le chemin.",
      demande: "Dans quel fichier va-t-il chercher la classe <code>App\\Office\\Bon</code> ?",
      choix: [
        { t: "<code>App/Office/Bon.php</code>", non: "<code>App\\</code> est remplacé par <code>src/</code> : c'est écrit dans <code>composer.json</code>." },
        { t: "<code>src/Bon.php</code>", non: "Il manque un étage. Chaque morceau du nom est un dossier." },
        { t: "<code>src/Office/Bon.php</code>", oui: true },
        { t: "<code>vendor/Office/Bon.php</code>", non: "<code>vendor</code>, c'est pour ce qu'on a téléchargé. Ce Bon-là, on l'a rangé nous-mêmes." }
      ],
      indices: [
        "Remplace d'abord <code>App\\</code> par ce qu'il représente.",
        "Ensuite, chaque barre du nom est un dossier.",
        "Et le fichier porte le nom de la classe, avec <code>.php</code>."
      ],
      reussite: "Le Bon de fermeture est rangé dans son dossier, tout au fond, sous une pile de réclamations. Il y sera très bien.",
      trouve: "Le namespace dessine le chemin du dossier."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le fourneau redemande la liste, une dernière fois, en clignotant. Il faut les deux lignes, bien nettes, en haut du fichier. L'écriteau penche.",
      demande: "Importe <code>Cuisine\\Bon</code> tel quel, puis <code>Office\\Bon</code> sous le nom <code>Reclamation</code>.",
      montre: ["namespace App;", "@", "echo (new Bon())->quoi() . \" / \" . (new Reclamation())->quoi();"],
      reponses: ["use Cuisine\\Bon;\nuse Office\\Bon as Reclamation;", "use Office\\Bon as Reclamation;\nuse Cuisine\\Bon;", "use \\Cuisine\\Bon;\nuse \\Office\\Bon as Reclamation;", "use Cuisine\\Bon as Bon;\nuse Office\\Bon as Reclamation;"],
      faux: [
        { t: "use Cuisine\\Bon;\nuse Office\\Bon;", non: "Deux <code>Bon</code> dans la même cuisine : c'est exactement ce qui a failli nous fermer." },
        { t: "use Cuisine\\Bon;\nuse Reclamation;", non: "Le fourneau cherche une classe <code>Reclamation</code> toute nue. Il faut dire de qui c'est le surnom." },
        { t: "use Cuisine/Bon;\nuse Office/Bon as Reclamation;", non: "La barre penche de l'autre côté." },
        { t: "import Cuisine\\Bon;\nimport Office\\Bon as Reclamation;", non: "En PHP, on importe avec un mot plus court." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "soupe à servir / fermeture classée dans les réclamations", dans: ["namespace Cuisine; class Bon { public function quoi(): string { return \"soupe à servir\"; } }", "namespace Office; class Bon { public function quoi(): string { return \"fermeture classée dans les réclamations\"; } }", "@"] },
      indices: [
        "Deux lignes, qui commencent par le même mot.",
        "La première n'a pas besoin de surnom.",
        "La seconde finit par <code>as</code> et le surnom."
      ],
      reussite: "Les volets se rouvrent tous ensemble. Les flammes bondissent. L'écriteau hésite, tremble, et retombe du bon côté : OUVERT."
    }
  ],
  decorFin: "auberge1",
  fin: "Onze soupes partent, avec quatre minutes de retard, et la montagne a grondé comme jamais. Sous le tampon de l'inspecteur, il y avait une petite ligne, en tout petit : « Motif : le client est un dragon. Un dragon n'est pas un client. C'est écrit. » Il sait donc cela aussi.",
  acquis: "Tu sais ranger deux classes du même nom sans jamais les confondre.",
  suite: "Aldegonde a cherché le règlement de l'Office. Elle l'a lu en entier, avec une loupe et une verveine. « Article 7 : est un client toute personne humaine. » Elle repose la loupe. « Il s'est donné tant de mal pour l'écrire, ce mot-là », dit-elle."
};
