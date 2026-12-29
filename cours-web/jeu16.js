var JEU = {
  livre: "La Fenêtre de fil",
  titre: "Introuvable",
  decor: "ronde",
  decorFin: "clairevoie3",
  avant: "Dans cinq jours, tout sera fermé. Tout, sauf la fenêtre 404 : la nouvelle machine de Loquet ne la trouve pas. Tison et Filigrane sont dedans.",
  debut: "La machine est une armoire pleine de roues dentées. On lui donne la liste des fenêtres, on tourne la manivelle, elle dit lesquelles fermer. Cette nuit, Tison s'est glissé par un lien jusque dans ses rouages. « Si je comprends comment elle cherche, souffle-t-il, je saurai pourquoi elle nous rate. »",
  but: "Comprends la machine avant que Loquet ne la répare.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Premier rouage : une fonction. On lui donne un numéro, elle répond vrai ou faux. Vingt fenêtres par jour, seize jours : ce soir, elle s'arrête à la 320.",
      demande: "Écris la fonction <code>estFermee(numero)</code> : vraie jusqu'à 320 compris, fausse après.",
      reponses: ["function estFermee(numero) {\n  return numero <= 320;\n}"],
      faux: [
        { t: "function estFermee(numero) {\n  return numero < 320;\n}", non: "La 320 vient d'être fermée, elle aussi : elle doit être comprise." },
        { t: "function estFermee(numero) {\n  console.log(numero <= 320);\n}", non: "Elle crie sa réponse sur l'ardoise, et ne rend rien. Celui qui l'appelle reçoit <code>undefined</code>." },
        { t: "function estFermee(numero) {\n  numero <= 320;\n}", non: "Elle compare, elle sait… et elle garde tout pour elle. Il faut rendre la réponse." },
        { t: "function estFermee {\n  return numero <= 320;\n}" }
      ],
      preuve: { lang: "web", essai: ["console.log(\"320 fermée ? \" + estFermee(320))", "console.log(\"321 fermée ? \" + estFermee(321))"], sortie: "320 fermée ? true\n321 fermée ? false" },
      indices: ["<code>function</code>, le nom, le paramètre entre parenthèses, puis des accolades.", "Une comparaison vaut déjà vrai ou faux : on peut la rendre telle quelle.", "Le mot qui rend la réponse est <code>return</code>, et « inférieur ou égal » s'écrit avec deux signes."],
      reussite: "La roue fait un quart de tour : vrai, vrai, vrai, faux. « Jusqu'ici, dit Tison, c'est malin. »",
      trouve: "<code>return</code> rend la réponse. <code>console.log</code> ne fait que la montrer."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Deuxième rouage : elle lit la liste, et compare chaque numéro à celui qu'elle cherche. Toute la liste est tapée à la machine. Sauf une ligne, au crayon, d'une écriture ronde.",
      demande: "Qu'affiche ce programme ?",
      montre: ["const liste = [403, \"404\", 405];", "let resultat = \"introuvable\";", "", "for (const numero of liste) {", "  if (numero === 404) {", "    resultat = \"trouvée\";", "  }", "}", "console.log(resultat);"],
      reponses: ["introuvable"],
      faux: [
        { t: "trouvée", non: "Elle est bien dans la liste. Mais entre guillemets : c'est un texte, et <code>===</code> regarde aussi le type." },
        { t: "404", non: "Le programme n'affiche pas le numéro, mais ce que contient <code>resultat</code>." }
      ],
      preuve: { lang: "web" },
      indices: ["Regarde les trois valeurs de la liste. L'une n'est pas comme les autres.", "Trois signes égal comparent la valeur <strong>et</strong> le type.", "Un texte n'est jamais strictement égal à un nombre."],
      reussite: "La 404 est là, sous son nez, écrite en toutes lettres. Et la machine passe devant. « Merci, le petit au crayon », souffle Tison.",
      trouve: "<code>===</code> compare la valeur <strong>et</strong> le type."
    },
    {
      type: "toucher", code: true,
      recit: "Un bruit de clé. Tison se jette derrière une roue. Loquet ouvre l'armoire, tire la langue, et change une ligne. Une seule. Il tourne la manivelle. Ding.",
      demande: "Qu'a-t-il écrit, pour que la machine trouve ?",
      montre: ["const liste = [403, \"404\", 405];", "", "for (const numero of liste) {", "  @ {", "    console.log(\"trouvée : \" + numero);", "  }", "}"],
      choix: [
        { t: "if (numero = 404)", non: "Un seul signe égal range une valeur, au lieu de comparer. Et <code>numero</code> est une <code>const</code> : ça casse." },
        { t: "if (numero == 404)", oui: true },
        { t: "if (numero !== 404)", non: "Celle-là trouve tout le monde, y compris ceux qu'on ne cherche pas." },
        { t: "if (\"numero\" === 404)", non: "Le mot « numero », entre guillemets, n'a jamais été un nombre." }
      ],
      preuve: { lang: "web", sortie: "trouvée : 404" },
      indices: ["Il a enlevé quelque chose, sans rien ajouter.", "Avec un signe de moins, JavaScript convertit avant de comparer.", "Le texte « 404 » devient alors le nombre 404."],
      reussite: "Deux signes au lieu de trois : la machine convertit, et ne fait plus la différence. Sur le ruban de papier, un numéro sort, tout chaud. Le nôtre.",
      trouve: "<code>==</code> convertit avant de comparer. On nous a trouvés."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Combien de fenêtres encore ouvertes, entre lui et nous ? » La Fileuse a mis la patte sur la liste. Chaque fenêtre y a sa fiche : un numéro, et un état.",
      demande: "Compte les fenêtres ouvertes de <code>fenetres</code>, puis affiche ce nombre.",
      montre: ["const fenetres = [", "  { numero: 321, ouverte: true },", "  { numero: 322, ouverte: false },", "  { numero: 404, ouverte: true }", "];", "@"],
      reponses: ["let ouvertes = 0;\nfor (const f of fenetres) {\n  if (f.ouverte) {\n    ouvertes = ouvertes + 1;\n  }\n}\nconsole.log(ouvertes);"],
      faux: [
        { t: "console.log(fenetres.length);", non: "Ça, c'est le nombre de fiches. L'une des fenêtres est déjà fermée." },
        { t: "console.log(2);", marche: true, non: "Et demain, quand la liste aura changé ? Fais-la parcourir." },
        { t: "const ouvertes = 0;\nfor (const f of fenetres) {\n  if (f.ouverte) {\n    ouvertes = ouvertes + 1;\n  }\n}\nconsole.log(ouvertes);", non: "Un compteur est fait pour changer : pas une <code>const</code>." },
        { t: "let ouvertes = 0;\nfor (const f of fenetres) {\n  if (fenetres.ouverte) {\n    ouvertes = ouvertes + 1;\n  }\n}\nconsole.log(ouvertes);", non: "Tu demandes à toute la liste si elle est ouverte. Demande-le à une fiche à la fois." }
      ],
      preuve: { lang: "web", sortie: "2" },
      exige: { motif: "\\b(for|while)\\b", non: "Et demain, quand la liste aura changé ? Fais-la parcourir." },
      indices: ["Un compteur qui part de zéro, une boucle, une condition.", "<code>for (const f of fenetres)</code> donne les fiches une par une.", "<code>f.ouverte</code> vaut déjà vrai ou faux. Si c'est vrai, le compteur prend un de plus. L'affichage vient après la boucle."],
      reussite: "Deux. La 321, et nous. Autant dire : personne."
    }
  ],
  fin: "« Trouvée, Maître ! La 404 ! Au fond du couloir, la petite porte ! » Loquet saute sur place. Maître Volet ne répond pas. Il a posé la main contre le mur, comme si le palais bougeait. « La petite porte », répète-t-il. Il prend sa lanterne. Ses pas viennent vers nous.",
  acquis: "Tu sais écrire une fonction, une condition et une boucle en JavaScript.",
  suite: "« Cachez-moi ! » Tison tourne en rond. Tout est en place, dans cette fenêtre. Beaucoup trop en place. Il faudrait changer la page maintenant, pendant qu'on la regarde. « Ça se fait, dit la Fileuse. Le fil d'argent peut toucher à tout ce qui est déjà cousu. »"
};
