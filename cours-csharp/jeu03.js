/* Leçon 3 — « La Fausse Note », épisode 3 : division entière et reste, cast bien placé, tronquer ou arrondir, l'inverse d'un ET.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Le Grand Orgue",
  decor: "coulisses",
  avant: "Les 240 loges ont leur étiquette. Derrière la scène, le Maestro t'a montré un orgue immense, tout en glace, qui manque de souffle.",
  debut: "Mille tuyaux, des soufflets grands comme des granges, et des engrenages partout. « Il portera les voix plus loin, dit le Maestro. Tout le royaume entendra. » Il passe un doigt sur un levier, regarde son gant, et le change. « Il est arrêté depuis cent ans. Une erreur de calcul. » Il a l'air d'en souffrir encore.",
  but: "Refais les calculs du Grand Orgue, et rends-lui son souffle.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Deux cent quarante loges à relier, et sept conduits qui montent dans la glace. Combien de loges par conduit ? Et combien resteront sans rien ?",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["Console.WriteLine(240 / 7);", "Console.WriteLine(240 % 7);"],
      reponses: ["34\n2"],
      faux: [
        { t: "34.28\n2", non: "Deux entiers : la division coupe tout ce qui suit la virgule." },
        { t: "35\n2", non: "C# n'arrondit pas, il coupe." },
        { t: "2\n34", non: "À l'envers. <code>%</code> donne ce qui reste, une fois le partage fait." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Entre deux entiers, <code>/</code> donne un entier.",
        "Sept fois trente-quatre font 238.",
        "Combien manque-t-il pour arriver à 240 ? C'est le reste."
      ],
      reussite: "Trente-quatre par conduit, et deux loges à part. « Lesquelles ? » demande Croche. Le Maestro consulte son plan. « Celles du fond. Elles n'intéressent personne. »",
      trouve: "Entre deux entiers, <code>/</code> coupe, et <code>%</code> donne le reste."
    },
    {
      type: "toucher", code: true,
      recit: "Le grand soufflet réclame exactement trois et demi. Ni trois, ni quatre. Contretemps pompe déjà, avec un temps de retard. L'aiguille hésite, et reste sur trois.",
      demande: "Quel calcul donne vraiment 3,5 ?",
      montre: ["int total = 7;", "double souffle = @;"],
      choix: [
        { t: "total / 2", non: "Deux entiers : la virgule est déjà perdue avant d'entrer dans le <code>double</code>." },
        { t: "(double) (total / 2)", non: "Trop tard : la parenthèse a déjà divisé, et coupé. Tu convertis un 3." },
        { t: "(double) total / 2", oui: true },
        { t: "total % 2", non: "Ça, c'est le reste : 1." }
      ],
      preuve: { lang: "csharp", sortie: "True", dans: ["@", "Console.WriteLine(souffle == 3.5);"] },
      indices: [
        "Il faut que l'un des deux nombres soit réel <strong>avant</strong> la division.",
        "Regarde ce que chaque <code>(double)</code> convertit : le total, ou le résultat ?",
        "Le bon convertit <code>total</code> d'abord, et divise après."
      ],
      reussite: "Trois et demi. Le soufflet se gonfle, et un courant d'air tiède remonte les conduits. Une feuille s'envole d'un pupitre, et file vers le tuyau, comme aspirée. « Tiens », dit Soupir.",
      trouve: "Le cast se place avant la division, sur l'un des deux nombres."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Trop haut d'un cheveu », dit le Maestro devant un tuyau de 5,9 mètres. Grande question : on coupe, ou on arrondit ? Il pâlit au mot « arrondit ».",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["Console.WriteLine((int) 5.9);", "Console.WriteLine(Math.Round(5.9));", "Console.WriteLine(Math.Max(5, 9));"],
      reponses: ["5\n6\n9"],
      faux: [
        { t: "6\n6\n9", non: "<code>(int)</code> n'arrondit pas : il jette tout ce qui dépasse." },
        { t: "5\n5\n9", non: "<code>Math.Round</code> va au plus proche. 5,9 est tout près de 6." },
        { t: "5\n6\n5", non: "<code>Max</code> rend le plus grand des deux." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "L'un coupe à la scie, l'autre va au plus proche.",
        "<code>(int)</code> enlève la virgule et tout ce qui suit.",
        "Couper 5,9. Arrondir 5,9. Garder le plus grand de 5 et 9."
      ],
      reussite: "On coupe. Le Maestro ferme les yeux au moment où la scie mord la glace. « Je déteste ce bruit », murmure-t-il. C'est la première chose vraie qu'il te dise, peut-être.",
      trouve: "<code>(int)</code> coupe, <code>Math.Round</code> arrondit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier réglage : l'alarme. Entre 3 et 5, la pression est bonne, et l'orgue peut chanter. En dehors, il faut tout arrêter. Croche a mis ses mains sur ses oreilles, par avance.",
      demande: "Crée <code>danger</code>, un <code>bool</code> : vrai si <code>pression</code> est plus petite que 3 <strong>ou</strong> plus grande que 5.",
      montre: ["// pression : un entier", "@"],
      reponses: ["bool danger = pression < 3 || pression > 5;", "bool danger = (pression < 3) || (pression > 5);", "bool danger = pression < 3 || 5 < pression;", "bool danger = !(pression >= 3 && pression <= 5);", "bool danger = pression > 5 || pression < 3;"],
      faux: [
        { t: "bool danger = pression < 3 && pression > 5;", non: "Plus petit que 3 et plus grand que 5 à la fois ? Aucun nombre n'y arrive : l'alarme ne sonnera jamais." },
        { t: "bool danger = pression >= 3 || pression <= 5;", non: "Tous les nombres font l'un ou l'autre. L'alarme sonnera tout le temps." },
        { t: "bool danger = pression < 3 or pression > 5;", non: "En C#, « ou » s'écrit avec deux barres droites." },
        { t: "bool danger = pression = 3 || pression = 5;", non: "Un seul <code>=</code> range une valeur. Il ne compare rien." },
        { t: "bool danger = pression <= 3 || pression >= 5;", non: "3 et 5 sont encore de bonnes pressions. Seulement en dessous, ou au-dessus." }
      ],
      preuve: { lang: "csharp", sortie: "True False False True", dans: ["foreach (int pression in new[] { 2, 3, 5, 6 }) {", "@", "Console.Write(danger + \" \"); }"] },
      indices: [
        "Deux comparaisons, et « ou » entre les deux.",
        "« Ou » s'écrit <code>||</code>.",
        "Le type, <code>danger</code>, <code>=</code>, trop petite <code>||</code> trop grande, point-virgule."
      ],
      reussite: "L'aiguille se pose sur 4. L'alarme se tait. Alors, du fond de la glace, monte une note si grave qu'on la sent surtout dans les genoux."
    }
  ],
  fin: "Le Grand Orgue respire. Tout l'opéra tremble, les lustres tintent, et les dragons applaudissent avec leurs ailes. Seul Tison reste devant les tuyaux, la tête penchée. « C'est drôle, dit-il. D'habitude, un orgue, ça souffle. Celui-là, il inspire. » Personne ne fait attention à ce que dit Tison.",
  acquis: "Tu sais diviser sans perdre la virgule, choisir entre couper et arrondir, et combiner des conditions.",
  suite: "Le soir, en traversant la scène, tu entends quelqu'un chuchoter sous tes pieds. Il y a une trappe, au ras du plancher, et dans la trappe, un noir complet. « Pssst, dit le noir. Parle-moi. Je répète tout, mais je ne commence jamais. »"
};
