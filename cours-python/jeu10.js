/* Leçon 10 — « La Ville qui mue », épisode 10 : zip, le déballage, deux noms pour une liste, la compréhension.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "Deux carnets",
  decor: "loge",
  avant: "Le monstre écrit de l'intérieur des murs : « Laisse-moi sortir. » Vipérine reconnaît l'écriture, sans savoir à qui elle est.",
  debut: "Sur la table, deux carnets. Celui de Hallebarde : « Secousses du monstre ». Celui de Vipérine : « Mes petits bobos ». Tison mange un biscuit en lisant une ligne de l'un, puis une ligne de l'autre. Il s'étouffe. Il y a des miettes partout.",
  but: "Compare les deux carnets, et comprends ce qui les relie.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Vipérine lit les deux carnets en même temps, une ligne de chaque. Sa voix devient de plus en plus petite.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["monstre = [\"lundi\", \"jeudi\"]", "bobos = [\"lundi\", \"jeudi\"]", "for a, b in zip(monstre, bobos):", "    print(a, a == b)"],
      reponses: ["lundi True\njeudi True"],
      faux: [
        { t: "lundi jeudi\nlundi jeudi", non: "<code>zip</code> prend une case de chaque liste, la première avec la première." },
        { t: "True\nTrue", non: "Le <code>print</code> affiche aussi <code>a</code>, juste avant." },
        { t: "lundi lundi\njeudi jeudi", non: "Après la virgule, c'est une question : les deux sont-ils égaux ?" }
      ],
      preuve: { lang: "python" },
      indices: [
        "<code>zip</code> avance dans les deux listes à la fois.",
        "Premier tour : <code>a</code> et <code>b</code> viennent chacun d'une première case.",
        "<code>==</code> répond par <code>True</code> ou <code>False</code>."
      ],
      reussite: "Lundi, le hoquet et la cheminée. Jeudi, le cri et le Clou. Chaque fois que Vipérine a mal, la ville tremble. « Quelle coïncidence », dit-elle, toute blanche.",
      trouve: "Chaque bobo de Vipérine tombe le jour d'une secousse."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On a mélangé les couvertures. Celle du monstre est sur le carnet de Vipérine, et l'inverse. En Python, un échange se fait d'un seul geste.",
      demande: "Échange <code>haut</code> et <code>bas</code>, en une seule ligne.",
      montre: ["haut = \"bobos\"", "bas = \"secousses\"", "@", "print(haut, bas)"],
      reponses: ["haut, bas = bas, haut"],
      faux: [
        { t: "haut = bas", non: "Le premier contenu est perdu, et tu as deux fois le même." },
        { t: "haut, bas = haut, bas", non: "Chacun reprend ce qu'il avait déjà. Croise-les." },
        { t: "haut = bas\nbas = haut", non: "Après la première ligne, <code>haut</code> a déjà oublié ce qu'il contenait." }
      ],
      preuve: { lang: "python", sortie: "secousses bobos" },
      exige: { motif: "^[^\\n]*$", non: "Ça marche ! Mais Python sait le faire d'un seul geste, en une ligne." },
      indices: [
        "Deux noms à gauche du signe égal, deux noms à droite.",
        "On les sépare par des virgules.",
        "À droite, on les écrit dans l'autre ordre."
      ],
      reussite: "D'un seul geste. Chaque carnet retrouve sa couverture. Et là, Ficelle remarque la reliure : il n'y en a qu'une.",
      trouve: "<code>a, b = b, a</code> : on échange sans rien perdre."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu écris une ligne dans le carnet de Vipérine. Seulement celui-là. Hallebarde, qui n'a rien touché, regarde le sien, et pâlit sous son casque.",
      demande: "Combien de lignes dans le carnet du monstre ?",
      montre: ["monstre = [\"hoquet\"]", "viperine = monstre", "viperine.append(\"mal au bout\")", "print(len(monstre))"],
      reponses: ["2"],
      faux: [
        { t: "1", non: "Personne n'a copié la liste. La deuxième ligne lui donne seulement un second nom." },
        { t: "0", non: "Rien n'a été effacé. Et il y avait déjà une ligne." }
      ],
      preuve: { lang: "python" },
      indices: [
        "La deuxième ligne fabrique-t-elle une nouvelle liste ?",
        "Un <code>=</code> entre deux noms ne copie pas : il montre la même chose.",
        "Ce qu'on ajoute par un nom se voit par l'autre."
      ],
      reussite: "Deux. La ligne s'est écrite toute seule chez le monstre. « Ce n'est pas un carnet et sa copie, dit Ficelle lentement. C'est le même, avec deux noms. »",
      trouve: "<code>b = a</code> ne copie rien : un seul carnet, deux noms."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Avant de conclure, Hallebarde veut les secousses graves, et rien d'autre. En une ligne : elle a horreur des longs discours.",
      demande: "Fabrique <code>graves</code>, la liste des <code>forces</code> supérieures à 5, en une compréhension.",
      reponses: ["graves = [f for f in forces if f > 5]"],
      faux: [
        { t: "graves = [f for f in forces]", non: "Il manque le tri : tu les gardes toutes." },
        { t: "graves = [f > 5 for f in forces]", non: "Tu gardes la réponse à la question, pas la secousse elle-même. La question va à la fin." },
        { t: "graves = [f if f > 5 for f in forces]", non: "La condition se met tout au bout, après la boucle." },
        { t: "graves = []\nfor f in forces:\n    if f > 5:\n        graves.append(f)", marche: true, non: "C'est juste, en quatre lignes. Hallebarde n'en veut qu'une : tout entre deux crochets." }
      ],
      preuve: { lang: "python", dans: ["for forces in [[3, 9, 5, 7], [2, 4], [8]]:", "    @", "    print(graves)"], sortie: "[9, 7]\n[]\n[8]" },
      exige: { motif: "\\[[^\\]]*\\bfor\\b[^\\]]*\\bif\\b[^\\]]*\\]", non: "C'est juste ! Mais Hallebarde veut tout entre deux crochets, en une ligne." },
      indices: [
        "Entre crochets : ce qu'on garde, la boucle, puis la condition.",
        "« f, pour chaque f dans forces, si f dépasse 5. »",
        "<code>[… for … in … if …]</code>"
      ],
      reussite: "Neuf et sept. Les deux jours où Vipérine a crié. Hallebarde referme le carnet. Le seul carnet. Elle ne dit rien, et c'est le plus inquiétant."
    }
  ],
  fin: "« Alors le monstre lit mes secrets, chuchote Vipérine. Il est tout près. Il est peut-être juste derrière moi. » « Retourne-toi », propose Tison. Elle secoue la tête, terrifiée. Elle ne s'est jamais retournée. Pas une fois. En cent ans.",
  acquis: "Tu sais déballer, parcourir deux listes ensemble, et filtrer en une ligne. Et tu te méfies de <code>b = a</code>.",
  suite: "« Derrière toi ? dit Hallebarde en reprenant sa lance. Très bien. Alors je commencerai par la tête. Reste à savoir où il la cache. »"
};
