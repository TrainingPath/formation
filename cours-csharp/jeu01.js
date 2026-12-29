/* Leçon 1 — « La Fausse Note », épisode 1 : la structure d'un programme, la casse, Write et WriteLine, les commentaires.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Les trois coups",
  decor: "opera",
  decorFin: "scene",
  debut: "Depuis des mois, une note t'appelle, la nuit. Tu l'as suivie jusqu'au dernier glacier, Tison sur l'épaule. Et là, taillé dans la glace, un opéra. Sur les marches, un homme en gants blancs. « Enfin, dit-il. Je suis Maestro Sordino. Mon orchestre ne joue plus. » Il sourit. « Il n'obéit qu'au C#. »",
  but: "Réveille l'orchestre de cuivre, et lance la première répétition.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "Cent automates, l'instrument à la main, figés en plein geste. Le Maestro ouvre la poitrine de la plus petite, une violoniste. Dedans, cinq plaques gravées, en vrac. « Quelqu'un a mis du désordre », dit-il.",
      demande: "Remets les cinq plaques dans l'ordre.",
      morceaux: ["using System;", "class Program {", "    static void Main(string[] args) {", "        Console.WriteLine(\"Je m'appelle Croche.\");", "    } }"],
      preuve: { lang: "csharp", sortie: "Je m'appelle Croche." },
      indices: [
        "La toute première ligne donne accès à la console.",
        "Une classe contient <code>Main</code>, et <code>Main</code> contient l'instruction.",
        "<code>using</code>, <code>class</code>, <code>Main</code>, l'affichage, puis les accolades qui ferment."
      ],
      reussite: "Un couic, un déclic, un battement de cils en cuivre. « Je m'appelle Croche », dit la violoniste. Elle regarde ses doigts, étonnée. « J'ai dormi longtemps ? »",
      trouve: "Un automate dit ce que son programme affiche. Rien de plus."
    },
    {
      type: "toucher", code: true,
      recit: "Le suivant est énorme, assis derrière un violoncelle. Il ouvre la bouche, la referme, et pousse un soupir à décrocher les stalactites. Quelque chose le bloque.",
      demande: "Touche la ligne que C# refuse.",
      choix: [
        { t: "Console.WriteLine(\"Je suis Soupir.\");", non: "Celle-ci est parfaite, majuscules comprises." },
        { t: "// Il soupire encore.", non: "Un commentaire : C# ne le lit même pas." },
        { t: "console.WriteLine(\"À quoi bon ?\");", oui: true },
        { t: "Console.Write(\"Bon, d'accord.\");", non: "<code>Write</code> existe aussi : elle affiche sans passer à la ligne." }
      ],
      preuve: { lang: "csharp", refuse: true },
      indices: [
        "Compare le tout premier mot de chaque ligne.",
        "Pour C#, une majuscule et une minuscule, ce sont deux lettres différentes.",
        "La console s'appelle <code>Console</code>. Une seule ligne l'a oublié."
      ],
      reussite: "Une majuscule oubliée, et cent kilos de cuivre se taisent. « Voilà, dit Soupir. C'est toujours pour des petites choses. » Il accorde son violoncelle. C'est très beau, et très triste.",
      trouve: "C# distingue les majuscules : <code>Console</code>, pas <code>console</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Au fond, le tambour s'est réveillé tout seul. Il s'appelle Contretemps, et répond toujours un peu trop tard. « Non, à peine mille ans », dit-il à Croche, qui ne demandait plus rien.",
      demande: "Qu'affiche ce programme ? Écris-le exactement, lignes comprises.",
      montre: ["Console.Write(\"Do \");", "Console.Write(\"ré \");", "Console.WriteLine(\"mi\");", "Console.WriteLine(\"fa\");"],
      reponses: ["Do ré mi\nfa"],
      faux: [
        { t: "Do\nré\nmi\nfa", non: "<code>Write</code> ne passe pas à la ligne : ce qui suit se colle juste derrière." },
        { t: "Do ré mi fa", non: "<code>WriteLine</code> termine sa ligne. Le mot suivant commence donc plus bas." },
        { t: "Dorémi\nfa", non: "Il y a une espace dans les guillemets, après « Do » et après « ré »." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Deux méthodes différentes : l'une passe à la ligne, l'autre non.",
        "<code>Line</code> veut dire « ligne ». Laquelle des deux porte ce mot ?",
        "Trois notes sur la première ligne, une seule sur la seconde."
      ],
      reussite: "« Do ré mi », joue l'orchestre. Un temps. « Fa », ajoute Contretemps. Le Maestro lève un doigt ganté. « Reprenons », dit-il, tout doucement. Et cent automates se figent.",
      trouve: "<code>Write</code> reste sur la ligne, <code>WriteLine</code> passe à la suivante."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Croche te montre sa partition. Au milieu d'une ligne, un petit trou, brûlé bien rond. À cet endroit, personne n'entend rien. « Une erreur, dit le Maestro. Nous l'avons retirée. »",
      demande: "Qu'entend-on ? Écris ce qu'affiche ce programme.",
      montre: ["Console.Write(\"do \");", "// Console.Write(\"do dièse \");", "Console.Write(\"ré \");", "/* Cette note-là", "   n'existe pas. */", "Console.WriteLine(\"mi\");"],
      reponses: ["do ré mi"],
      faux: [
        { t: "do do dièse ré mi", non: "Après <code>//</code>, C# ne lit plus rien jusqu'au bout de la ligne." },
        { t: "do ré Cette note-là n'existe pas. mi", non: "Entre <code>/*</code> et <code>*/</code>, tout est ignoré, même sur plusieurs lignes." },
        { t: "do\nré\nmi", non: "Les deux premières sont des <code>Write</code> : elles restent sur la même ligne." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Deux façons d'écrire un commentaire se cachent ici.",
        "Raye tout ce qui est en commentaire. Lis ce qui reste.",
        "Il reste trois notes, sur une seule ligne."
      ],
      reussite: "Do, ré, mi. Entre le do et le ré, un minuscule silence, comme une marche qui manque dans un escalier. Tison se gratte l'oreille. « Il y avait quelque chose, là », dit-il.",
      trouve: "Quelqu'un a retiré une note de la partition : le do dièse."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le Maestro frappe trois coups sur le sol de glace. Cent automates tournent la tête vers toi. Il leur faut un premier mot, un seul, pour que tout commence.",
      demande: "Fais afficher \"Musique !\", puis passer à la ligne.",
      reponses: ["Console.WriteLine(\"Musique !\");", "System.Console.WriteLine(\"Musique !\");"],
      faux: [
        { t: "Console.Write(\"Musique !\");", marche: true, non: "Le mot part, mais la ligne reste ouverte. Il fallait passer à la suivante." },
        { t: "System.out.println(\"Musique !\");", non: "Ça, c'est un autre langage : les automates ne parlent pas Java." },
        { t: "Console.WriteLine(\"Musique !\")", non: "Il manque le point-virgule. Sans lui, l'archet reste en l'air." },
        { t: "Console.Writeline(\"Musique !\");", non: "Deux majuscules dans <code>WriteLine</code> : le W, et le L." },
        { t: "Console.WriteLine('Musique !');", non: "Les apostrophes sont pour un seul caractère. Un texte se met entre guillemets." }
      ],
      preuve: { lang: "csharp", sortie: "Musique !" },
      indices: [
        "C'est à la console qu'il faut le demander.",
        "Son nom, un point, la méthode, puis le texte entre parenthèses et guillemets.",
        "<code>Console.WriteLine(</code>, le mot entre guillemets, <code>);</code>"
      ],
      reussite: "« Musique ! » Cent archets se lèvent d'un coup. Dans la glace, une à une, les loges s'allument."
    }
  ],
  fin: "C'est magnifique. Même Tison se tait, la bouche ouverte. Dans les loges, des dragons venus de tout le royaume écoutent, les yeux fermés. Le Maestro dirige sans un bruit, du bout de ses gants. À la dernière mesure, il s'arrête net. « Fausse note », dit-il. Personne d'autre ne l'a entendue.",
  acquis: "Tu sais écrire un programme C#, afficher avec ou sans passer à la ligne, et repérer un commentaire.",
  suite: "« Dans trente jours, le Grand Concert, dit le Maestro. La nuit la plus longue de l'année. Une loge par dragon, et pas une erreur. » Il te tend un trousseau de clés, un registre vide, et un sourire impeccable. « Commençons par les loges. »"
};
