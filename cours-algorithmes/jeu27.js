/* Jour 27 — « Le Vol des étoiles », épisode 27 : concevoir une récursion, somme et dichotomie récursives, structures emboîtées.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Où est Dernière ?",
  decor: "observatoire4",
  avant: "Il manque une lampe, la plus petite, et une lumière assez petite pour elle. Dernière avait dit « Et moi ? ». Personne ne l'a écoutée. Elle a disparu.",
  debut: "« Elle a parlé, hier soir, murmure Tison. Et on lui a dit chut. » Zénith est toute raide. « La première nuit, dit-elle, j'ai dit : une luciole par étoile, et une de trop. Elle était là. Elle a tout entendu. » Les autres lucioles ne brillent presque plus.",
  but: "Cherche Dernière partout, jusque dans les boîtes des boîtes.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La liste d'appel des lucioles est triée par numéro. Zénith coupe en deux, puis encore en deux, sans boucle : la fonction se rappelle elle-même sur la bonne moitié.",
      demande: "Le milieu est trop petit. Choisis l'appel.",
      montre: ["FONCTION dicho(t, gauche, droite, cherche) : ENTIER", "DEBUT", "    SI gauche > droite ALORS RETOURNER 0 FINSI", "    milieu ← (gauche + droite) DIV 2", "    SI t[milieu] = cherche ALORS", "        RETOURNER milieu", "    SINON SI t[milieu] < cherche ALORS", "        @", "    SINON", "        RETOURNER dicho(t, gauche, milieu - 1, cherche)", "    FINSI", "FIN"],
      choix: [
        { t: "RETOURNER dicho(t, gauche, droite, cherche)", non: "La zone ne rétrécit pas : on pose la même question pour toujours." },
        { t: "dicho(t, milieu + 1, droite, cherche)", non: "Elle cherche au bon endroit, puis garde la réponse pour elle." },
        { t: "RETOURNER dicho(t, 1, milieu, cherche)", non: "Trop petit ? Il faut partir vers la droite, pas revenir au début." },
        { t: "RETOURNER dicho(t, milieu + 1, droite, cherche)", oui: true }
      ],
      preuve: { lang: "pseudo", dans: ["@", "VARIABLES t : TABLEAU[1..464] D'ENTIERS", "    k, p : ENTIER", "POUR k DE 1 A 464 FAIRE", "    t[k] ← k", "FINPOUR", "POUR k DE 464 A 465 FAIRE", "    p ← dicho(t, 1, 464, k)", "    SI p = 0 ALORS Écrire(\"Luciole \", k, \" : absente\") SINON Écrire(\"Luciole \", k, \" : présente\") FINSI", "FINPOUR"], sortie: "Luciole 464 : présente\nLuciole 465 : absente" },
      indices: [
        "Il faut chercher dans la moitié de droite.",
        "La nouvelle borne de gauche est juste après <code>milieu</code>.",
        "Et le résultat doit remonter jusqu'à celui qui a appelé."
      ],
      reussite: "464, présente. 465, absente. On le savait. C'est pire quand c'est écrit.",
      trouve: "La zone qui rétrécit devient un paramètre de la fonction."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On fouille l'escalier. Une équipe se sépare en deux à chaque palier : l'une prend le palier du dessous, l'autre celui d'encore en dessous. Combien d'équipes arrivent en bas ?",
      demande: "Qu'écrivent les lucioles ?",
      montre: ["FONCTION fib(n) : ENTIER", "DEBUT", "    SI n <= 2 ALORS", "        RETOURNER 1", "    SINON", "        RETOURNER fib(n - 1) + fib(n - 2)", "    FINSI", "FIN", "", "Écrire(fib(4))", "Écrire(fib(6))"],
      reponses: ["3\n8"],
      faux: [
        { t: "2\n4", non: "Ne t'arrête pas à une moitié : chaque terme est la somme des deux d'avant." },
        { t: "4\n6", non: "Ce sont les numéros demandés. On veut ce que la fonction renvoie." },
        { t: "3\n5", non: "Le premier est bon. 5, c'est le cinquième : il en reste un." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "Les deux premiers valent 1.",
        "Le troisième : 1 plus 1. Le quatrième : la somme des deux d'avant.",
        "Continue la suite : 1, 1, 2, 3, 5…"
      ],
      reussite: "Trois, puis huit. Au vingtième palier, elles seraient des milliers, et passeraient toutes par les mêmes marches. « Ça va plus vite de crier son nom », dit Tison. On crie. Rien.",
      trouve: "Deux appels par étage : ça se multiplie très vite."
    },
    {
      type: "ordonner", code: true,
      recit: "Chaque chambre rapporte ce qu'elle a trouvé : des miettes de lumière, au creux d'un rideau, sous un lit. Il faut les additionner. « Les premières, plus la dernière », dit Nadir.",
      demande: "Remets la somme dans l'ordre.",
      morceaux: ["FONCTION somme(t, n) : ENTIER", "DEBUT", "    SI n = 0 ALORS", "        RETOURNER 0", "    SINON", "        RETOURNER somme(t, n - 1) + t[n]", "    FINSI", "FIN"],
      preuve: { lang: "pseudo", dans: ["@", "miettes : [ 4 ][ 0 ][ 3 ][ 2 ]", "Écrire(\"Miettes trouvées : \", somme(miettes, 4))", "Écrire(\"Dans aucune chambre : \", somme(miettes, 0))"], sortie: "Miettes trouvées : 9\nDans aucune chambre : 0" },
      indices: [
        "Le cas le plus simple : il ne reste aucune case.",
        "Sinon, la somme des premières, plus la dernière.",
        "On fait confiance à la fonction pour les <code>n - 1</code> premières."
      ],
      reussite: "Neuf miettes. Elles forment une ligne, d'une chambre à l'autre. Elles montent. « Elle a pris son temps, dit Zénith. Elle s'est arrêtée devant chaque porte. »",
      trouve: "La somme des premières, plus la dernière. Les traces montent."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tout en haut, le grenier. Des boîtes dans des boîtes. Une boîte de taille <code>n</code> en contient toujours deux de taille <code>n - 1</code>. Il va falloir toutes les ouvrir.",
      demande: "Combien de boîtes en tout ? 0 si <code>n</code> vaut 0 ; sinon 1, plus deux fois <code>boites(n - 1)</code>. Cinq lignes.",
      montre: ["FONCTION boites(n : ENTIER) : ENTIER", "DEBUT", "@", "FIN"],
      reponses: ["    SI n = 0 ALORS\n        RETOURNER 0\n    SINON\n        RETOURNER 1 + 2 * boites(n - 1)\n    FINSI", "    SI n = 0 ALORS\n        RETOURNER 0\n    SINON\n        RETOURNER 1 + boites(n - 1) + boites(n - 1)\n    FINSI"],
      faux: [
        { t: "    SI n = 0 ALORS\n        RETOURNER 0\n    SINON\n        RETOURNER 1 + boites(n - 1)\n    FINSI", non: "Tu n'ouvres qu'une boîte sur deux. Et si elle était dans l'autre ?" },
        { t: "    SI n = 0 ALORS\n        RETOURNER 0\n    SINON\n        RETOURNER 2 * boites(n - 1)\n    FINSI", non: "Tu oublies de compter la boîte que tu tiens. Deux fois zéro, ça reste zéro." },
        { t: "    RETOURNER 1 + 2 * boites(n - 1)", non: "Rien ne l'arrête. Quel est le cas le plus simple ?" }
      ],
      preuve: { lang: "pseudo", dans: ["@", "Écrire(\"Taille 1 : \", boites(1))", "Écrire(\"Taille 3 : \", boites(3))", "Écrire(\"Taille 9 : \", boites(9))"], sortie: "Taille 1 : 1\nTaille 3 : 7\nTaille 9 : 511" },
      indices: [
        "Le cas de base : une boîte de taille 0 n'existe pas.",
        "Sinon : la boîte qu'on tient, et tout ce que contiennent les deux autres.",
        "Même forme qu'hier : <code>SI</code>, <code>RETOURNER</code>, <code>SINON</code>, <code>RETOURNER</code>, <code>FINSI</code>."
      ],
      reussite: "Cinq cent onze boîtes ouvertes. Des boutons, une vieille poupée, un cerf-volant à moitié mangé. Pas la moindre luciole."
    }
  ],
  fin: "La dernière miette est au bord du dôme, là où il s'ouvre sur le ciel. Zénith y pose le doigt. Elle est encore tiède. « On l'a cherchée partout en bas », dit-elle. Elle lève lentement la tête. « Elle ne s'est pas perdue. Elle est <em>montée</em>. »",
  acquis: "Tu sais concevoir une récursion : le cas le plus simple, puis la confiance dans l'appel d'en dessous.",
  suite: "Une luciole toute seule, dans un ciel presque vide. On ne peut rien pour elle, sauf une chose : que tout soit prêt quand elle redescendra. Il reste trois nuits. Et des façons de faire qui n'en finiraient jamais."
};
