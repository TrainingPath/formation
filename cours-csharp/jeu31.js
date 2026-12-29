/* Leçon 31 — « La Fausse Note », dernier épisode : les réflexes du cours, private set, try et catch, la ligne en commentaire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Bis",
  decor: "salle0",
  decorFin: "concert",
  avant: "L'orgue a avalé toutes les voix du royaume. Il ne reste que le silence. Mais Tison s'était abonné à la baguette, tout au bout de la liste.",
  debut: "Dans les loges, des gueules s'ouvrent, et rien n'en sort. Le Maestro a gagné. Il pose sa baguette, s'assoit très droit au milieu du silence, et attend d'être heureux. Alors, tout en haut du lustre, une petite voix se racle la gorge. L'orgue ne l'a pas prise. Elle était trop fausse.",
  but: "Termine ce concert comme il aurait dû finir, il y a cent ans.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison a le trac. Pour se donner du courage, il récite tout ce qu'il a appris en te regardant faire. C'est la seule voix dans tout le royaume. Elle tremble un peu.",
      demande: "Qu'affiche ce programme ? Écris les quatre lignes.",
      montre: ["Console.WriteLine(7 / 2);", "string mot = \"bis\";", "mot.ToUpper();", "Console.WriteLine(mot);", "Console.WriteLine(mot == \"b\" + \"is\");", "int[] notes = { 10, 20, 30 };", "Console.WriteLine(notes[notes.Length - 1]);"],
      reponses: ["3\nbis\nTrue\n30"],
      faux: [
        { t: "3.5\nbis\nTrue\n30", non: "Deux entiers : la division coupe tout ce qui suit la virgule." },
        { t: "3\nBIS\nTrue\n30", non: "<code>ToUpper()</code> a fabriqué un nouveau texte, et personne ne l'a rangé." },
        { t: "3\nbis\nFalse\n30", non: "En C#, <code>==</code> compare le contenu des textes." },
        { t: "3\nbis\ntrue\n30", non: "Presque ! C# écrit <code>True</code>, avec une majuscule." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Quatre pièges que tu connais, un par ligne affichée.",
        "Division entre entiers. Texte qui ne change pas. Contenu comparé. Dernière case.",
        "Trois, le mot en petit, vrai avec une majuscule, et la dernière note."
      ],
      reussite: "Tout juste ! Tison n'en revient pas. En bas, le Maestro a rouvert les yeux. Il cherche d'où ça vient. Ses mains montent déjà vers ses oreilles.",
      trouve: "Les pièges, tu les connais par cœur."
    },
    {
      type: "toucher", code: true,
      recit: "« Taisez-vous », articule le Maestro, sans un son. Il essaie de l'écrire, puis de l'effacer, puis de l'appeler autrement. C# laisse passer trois lignes, et en refuse une.",
      demande: "Touche la ligne que C# refuse.",
      choix: [
        { t: "Chanteur t = new Chanteur(\"Tison\");", non: "Il naît avec son nom. C'est le constructeur qui le lui donne." },
        { t: "Console.WriteLine(t.Nom);", non: "Tout le monde a le droit de lire son nom." },
        { t: "t.Nom = \"Personne\";", oui: true },
        { t: "t.Chanter();", non: "Ça, malheureusement pour l'orgue, c'est public." }
      ],
      preuve: { lang: "csharp", refuse: true, dans: ["@", "class Chanteur { public string Nom { get; private set; } public Chanteur(string nom) { Nom = nom; } public void Chanter() { } }"] },
      indices: [
        "Une propriété peut être ouverte en lecture, et fermée en écriture.",
        "<code>Nom</code> est déclarée <code>{ get; private set; }</code>, comme dans le tiroir de Croche.",
        "Une seule ligne essaie de changer son nom, de l'extérieur."
      ],
      reussite: "On ne change pas le nom de quelqu'un de l'extérieur. Tison gonfle la poitrine. « Tison, dit-il. Avec un T. » Il lâche le lustre, déplie ses ailes, et chante.",
      trouve: "<code>private set</code> : personne ne te rebaptise de l'extérieur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "C'est affreux. C'est magnifique. L'orgue, qui n'a jamais refusé une voix, ouvre grand ses mille tuyaux pour avaler celle-là. Il cherche à quelle note ça ressemble.",
      demande: "Essaie <code>orgue.Avaler(tison);</code>. Si une <code>FormatException</code> survient, affiche \"Crac.\"",
      montre: ["// Avaler lève une FormatException quand la voix sonne faux", "@"],
      reponses: ["try\n{\n    orgue.Avaler(tison);\n}\ncatch (FormatException)\n{\n    Console.WriteLine(\"Crac.\");\n}", "try\n{\n    orgue.Avaler(tison);\n}\ncatch (FormatException e)\n{\n    Console.WriteLine(\"Crac.\");\n}"],
      faux: [
        { t: "orgue.Avaler(tison);\nConsole.WriteLine(\"Crac.\");", non: "Sans filet, tout s'arrête à la première ligne. On n'entendra jamais le « crac »." },
        { t: "try\n{\n    orgue.Avaler(tison);\n    Console.WriteLine(\"Crac.\");\n}\ncatch (FormatException)\n{\n}", non: "Dès que ça casse, le reste du <code>try</code> est sauté. Le « crac » va dans le <code>catch</code>." },
        { t: "try\n{\n    orgue.Avaler(tison);\n}\ncatch (NullReferenceException)\n{\n    Console.WriteLine(\"Crac.\");\n}", non: "Tison n'est pas rien. C'est son format qui pose problème." },
        { t: "if (orgue.Avaler(tison))\n{\n    Console.WriteLine(\"Crac.\");\n}", non: "<code>Avaler</code> ne répond pas vrai ou faux. Elle lève une exception : il faut un filet." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "Crac.", dans: ["Orgue orgue = new Orgue(); string tison = \"la la COUAC\";", "@", "class Orgue { public void Avaler(string voix) { int.Parse(voix); } }"] },
      indices: [
        "Deux blocs : essayer, et rattraper.",
        "On essaie de l'avaler dans le premier. Le bruit se fait dans le second.",
        "<code>try {</code> … <code>}</code>, puis <code>catch (FormatException) {</code> … <code>}</code>"
      ],
      reussite: "Crac. Un tuyau, puis dix, puis mille. L'orgue recrache tout : des basses, des flûtes, des bonjours, du vent. Les loges se rallument une à une. Et, dans l'orchestre, très distinctement : couic.",
      trouve: "Trop fausse pour être enfermée."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le Maestro court vers la porte, les mains sur les oreilles. Comme il y a cent ans. Croche ouvre sa partition, à la page du petit trou brûlé. La ligne est toujours là : on l'avait seulement fait taire.",
      demande: "Réécris la deuxième ligne, sans ce qui l'empêchait de jouer.",
      montre: ["Console.Write(\"do \");", "// Console.Write(\"do dièse \");", "Console.Write(\"ré \");", "Console.WriteLine(\"mi\");"],
      reponses: ["Console.Write(\"do dièse \");"],
      faux: [
        { t: "// Console.Write(\"do dièse \");", non: "Elle est encore en commentaire. Personne ne l'entendra." },
        { t: "/* Console.Write(\"do dièse \"); */", non: "Une autre façon de la faire taire. On veut le contraire." },
        { t: "Console.Write(\"do \");", non: "C'est la note que tout le monde attendait. Pas celle qu'on veut entendre." },
        { t: "Console.WriteLine(\"do dièse \");", non: "Elle s'arrêterait là, et passerait à la ligne. Laisse la musique continuer." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "do do dièse ré mi", dans: ["Console.Write(\"do \");", "@", "Console.Write(\"ré \");", "Console.WriteLine(\"mi\");"] },
      indices: [
        "Qu'est-ce qui fait taire cette ligne, depuis le tout premier jour ?",
        "Deux petits signes, tout au début.",
        "La même ligne, sans les deux barres."
      ],
      reussite: "Croche lève son archet. Un tout petit son, juste à côté. Quelqu'un éclate de rire. Puis deux cent quarante. Un rire énorme, heureux, qui roule comme il y a cent ans."
    }
  ],
  fin: "Le Maestro s'arrête, la main sur la porte. « Bis ! » crie une loge. « Bis ! Bis ! » Toute la salle. Alors la plus vieille boîte s'ouvre toute seule. Il en sort un rire d'enfant, qui rebondit partout, et qui rentre chez lui. Sordino met la main devant sa bouche. Trop tard. Il rit.",
  acquis: "Tu as traversé tout le C#. Et tu sais qu'une erreur, c'est parfois le début de la musique.",
  suite: "Il ôte ses gants, s'assoit sur la petite chaise, beaucoup trop petite, et se trompe trois fois. On recommence. « Et toi, Souffleur, demande Tison, rien à dire ? » Un long silence. « Si, souffle le noir. Bravo. » Contretemps se lève d'un bond, et crie : « Musique ! »"
};
