/* Leçon 5 — « La Fausse Note », épisode 5 : l'ordre des else if, == sur des textes, switch qui rend une valeur, if et else.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Où étiez-vous à minuit ?",
  decor: "coulisses",
  avant: "Cette nuit, la voix de la grande Aria a disparu. Sur place, un fil de coton blanc, comme en portent tous les gants de l'opéra.",
  debut: "Croche a installé une chaise, une lampe, et un air sévère. Les suspects défilent. « Où étiez-vous à minuit ? » demande-t-elle à Contretemps. « Du quarante-quatre », dit-il : il répond à la question d'avant, sur ses chaussures. Soupir, lui, avoue tout, par principe. Ça ne va pas être simple.",
  but: "Interroge l'orchestre, et trie ceux qui ont pu voler la voix d'Aria.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Après vingt heures, je me couche, explique Soupir. Après vingt-deux heures, je descends à la cave. » Et à vingt-trois heures ? Il n'a jamais remarqué le problème.",
      demande: "Où est Soupir ? Écris ce qu'affiche son programme.",
      montre: ["int heure = 23;", "if (heure >= 20)      { Console.WriteLine(\"au lit\"); }", "else if (heure >= 22) { Console.WriteLine(\"à la cave\"); }", "else                  { Console.WriteLine(\"à table\"); }"],
      reponses: ["au lit"],
      faux: [
        { t: "à la cave", non: "C'est vrai aussi, mais trop tard : le premier test était déjà vrai. C# ne lit pas la suite." },
        { t: "au lit\nà la cave", non: "Une seule branche s'exécute : la première qui est vraie." },
        { t: "à table", non: "Le <code>else</code> ne sert que si tous les tests sont faux." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Lis les tests de haut en bas, dans l'ordre.",
        "23 est-il plus grand ou égal à 20 ?",
        "Au premier « vrai », C# exécute la branche, et saute tout le reste."
      ],
      reussite: "Au lit. Le deuxième test n'est jamais atteint : Soupir n'a donc jamais vu la cave de sa vie. « Ah, dit-il. Je me disais bien qu'elle était propre, dans mon souvenir. »",
      trouve: "C# s'arrête au premier test vrai. Soupir était au lit."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Avez-vous vu quelqu'un ? » Contretemps crie « OUI », une question trop tard. Croche compare avec le « oui » de son formulaire. Ça ne colle pas. Elle insiste.",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["string mot = \"OUI\";", "Console.WriteLine(mot == \"oui\");", "Console.WriteLine(mot.ToLower() == \"oui\");", "Console.WriteLine(mot == \"OU\" + \"I\");"],
      reponses: ["False\nTrue\nTrue"],
      faux: [
        { t: "True\nTrue\nTrue", non: "Une majuscule n'est pas une minuscule : « OUI » et « oui » sont deux textes différents." },
        { t: "False\nTrue\nFalse", non: "En C#, <code>==</code> compare le contenu. Peu importe comment le texte a été fabriqué." },
        { t: "false\ntrue\ntrue", non: "Presque ! En C#, vrai et faux s'affichent avec une majuscule : <code>True</code>, <code>False</code>." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "<code>==</code> compare les lettres une par une, majuscules comprises.",
        "<code>ToLower()</code> met tout en petit avant de comparer.",
        "C# écrit <code>True</code> et <code>False</code> avec une majuscule."
      ],
      reussite: "En minuscules, ça colle : Contretemps a vu quelqu'un ! « Petit, vert, avec une couronne », dit-il en regardant Tison. Il répondait à autre chose. On n'en saura pas plus.",
      trouve: "<code>==</code> compare le contenu des textes, majuscules comprises."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut un tableau des alibis. Soupir était au lit. Croche et Contretemps, à la fenêtre. Et tous les autres ? Il manque la ligne qui les attrape.",
      demande: "Quelle ligne attrape tous les autres noms ?",
      montre: ["string alibi = nom switch", "{", "    \"Soupir\" => \"au lit\",", "    \"Croche\" or \"Contretemps\" => \"à la fenêtre\",", "    @", "};"],
      choix: [
        { t: "default: \"sans alibi\"", non: "Ça, c'est pour l'ancien <code>switch</code>, celui avec des <code>case</code>." },
        { t: "_ => \"sans alibi\"", oui: true },
        { t: "else => \"sans alibi\"", non: "<code>else</code> va avec <code>if</code>. Ici, il y a un signe à lui." },
        { t: "* => \"sans alibi\"", non: "Bonne idée, mauvais signe : en C#, l'étoile multiplie." }
      ],
      preuve: { lang: "csharp", sortie: "sans alibi", dans: ["string nom = \"Basson\";", "@", "Console.WriteLine(alibi);"] },
      indices: [
        "On cherche le signe qui veut dire « n'importe quoi d'autre ».",
        "Les deux lignes du dessus utilisent <code>=></code>. Celle-ci aussi.",
        "Un simple trait, au ras du sol."
      ],
      reussite: "« Sans alibi » : tous les autres. Cela fait quatre-vingt-dix-sept musiciens, deux cent trente-neuf dragons, et un courant d'air. « On progresse », dit Croche, qui n'en pense pas un mot.",
      trouve: "Dans un <code>switch</code> qui rend une valeur, <code>_</code> attrape tout le reste."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une règle simple, pour en finir : des gants blancs, et minuit à la pendule. Les deux à la fois, c'est suspect. Autrement, on laisse les gens tranquilles.",
      demande: "Si <code>gants</code> vaut \"blancs\" et que <code>heure</code> vaut 0, affiche \"suspect\". Sinon, affiche \"innocent\".",
      montre: ["// gants : un texte ; heure : un entier", "@"],
      reponses: ["if (gants == \"blancs\" && heure == 0)\n{\n    Console.WriteLine(\"suspect\");\n}\nelse\n{\n    Console.WriteLine(\"innocent\");\n}", "if (gants == \"blancs\" && heure == 0) Console.WriteLine(\"suspect\");\nelse Console.WriteLine(\"innocent\");", "Console.WriteLine(gants == \"blancs\" && heure == 0 ? \"suspect\" : \"innocent\");", "Console.WriteLine((gants == \"blancs\" && heure == 0) ? \"suspect\" : \"innocent\");", "if (heure == 0 && gants == \"blancs\")\n{\n    Console.WriteLine(\"suspect\");\n}\nelse\n{\n    Console.WriteLine(\"innocent\");\n}"],
      faux: [
        { t: "if (gants = \"blancs\" && heure = 0)\n{\n    Console.WriteLine(\"suspect\");\n}\nelse\n{\n    Console.WriteLine(\"innocent\");\n}", non: "Un seul <code>=</code> range une valeur. Pour comparer, il en faut deux." },
        { t: "if (gants == \"blancs\" || heure == 0)\n{\n    Console.WriteLine(\"suspect\");\n}\nelse\n{\n    Console.WriteLine(\"innocent\");\n}", non: "Avec « ou », une paire de gants suffirait pour accuser tout le monde. On veut les deux à la fois." },
        { t: "if (gants == \"blancs\" && heure == 0)\n{\n    Console.WriteLine(\"suspect\");\n}\nConsole.WriteLine(\"innocent\");", non: "Le suspect serait aussi déclaré innocent. Il manque un « sinon »." },
        { t: "if (gants == \"blancs\" and heure == 0)\n{\n    Console.WriteLine(\"suspect\");\n}\nelse\n{\n    Console.WriteLine(\"innocent\");\n}", non: "Ici, « et » s'écrit avec deux esperluettes." }
      ],
      preuve: { lang: "csharp", sortie: "suspect\ninnocent\ninnocent", dans: ["foreach (var (gants, heure) in new[] { (\"blancs\", 0), (\"blancs\", 9), (\"noirs\", 0) }) {", "@", "}"] },
      indices: [
        "Un <code>if</code>, deux conditions reliées, puis un <code>else</code>.",
        "Deux textes, ou deux nombres, se comparent avec <code>==</code>. « Et » s'écrit <code>&&</code>.",
        "<code>if (gants == \"blancs\" && heure == 0) {</code> …, puis <code>else {</code> …"
      ],
      reussite: "Suspect. Suspect. Suspect. Tout l'orchestre porte des gants blancs, et à minuit, personne ne dormait. « Quatre-vingt-dix-neuf coupables, compte Croche. C'est beaucoup, pour une seule voix. »"
    }
  ],
  fin: "Vous rangez la chaise. Contretemps éteint la lampe, puis répond qu'il était à la fenêtre. Sous le plancher, le Souffleur murmure une réplique, à personne en particulier : « Et à qui profite le silence ? » Tu te penches vers la trappe. « C'est à qui de dire ça ? — À toi, souffle le noir. Plus tard. »",
  acquis: "Tu sais aiguiller un programme, comparer des textes, et choisir une valeur selon le cas.",
  suite: "Le lendemain, répétition générale. « Depuis le début », dit le Maestro. On joue. « Reprenons. » On rejoue. « Reprenons. » Au douzième tour, Contretemps pleure de l'huile, et la première mesure recommence encore. « Il ne sait pas s'arrêter », souffle Soupir."
};
