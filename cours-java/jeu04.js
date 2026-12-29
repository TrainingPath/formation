/* Leçon 4 — « Le Golem », épisode 4 : fabriquer un Scanner, lire un mot, une ligne, un nombre, et coller du texte.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Ceux qui parlent en dormant",
  decor: "vallee",
  avant: "Les braises manqueront avant la fin du compte à rebours. Les dragons savent peut-être où en trouver : ils parlent en dormant.",
  debut: "La nuit, la vallée murmure. Trois cent quarante dragons rêvent à voix basse, tous en même temps. Basalte s'agenouille, l'oreille contre un flanc. « C'est comme écouter la pluie. » On lui a démonté l'ouïe pièce par pièce, sans une rayure. Un travail soigné. Trop soigné, pour un voleur.",
  but: "Rends l'ouïe à Basalte, et comprends ce que murmurent les dragons.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "Dans le creux de son oreille, quatre petites pièces, alignées comme des outils sur un établi. Personne ne range avec autant de soin une chose qu'il veut casser.",
      demande: "Remonte les quatre pièces, dans l'ordre. L'<code>import</code> est déjà gravé au-dessus.",
      morceaux: ["Scanner oreille = new Scanner(System.in);", "String mot = oreille.next();", "String phrase = \"Il a dit : \" + mot;", "System.out.println(phrase);"],
      preuve: { lang: "java", entree: "braise\n", sortie: "Il a dit : braise" },
      indices: [
        "On ne peut pas écouter avec une oreille qui n'existe pas encore.",
        "Chaque ligne se sert de ce que la précédente a fabriqué.",
        "L'oreille, puis le mot, puis la phrase, puis la voix."
      ],
      reussite: "Un déclic. Basalte se raidit, et son visage s'ouvre. « Il a dit : braise. » Sous lui, le dragon mâchonne dans son rêve.",
      trouve: "<code>new Scanner(System.in)</code> fabrique une oreille, et <code>next()</code> lit un mot."
    },
    {
      type: "toucher", code: true,
      recit: "Plus loin, une vieille dragonne marmonne : « sous le grand pic ». Basalte plisse les yeux. « Elle a dit : sous. » Sous quoi ? Il n'attrape que le premier mot.",
      demande: "Quelle pièce entendra le murmure en entier ?",
      montre: ["String murmure = @", "System.out.println(\"J'ai entendu : \" + murmure);"],
      choix: [
        { t: "oreille.next();", non: "Il l'a déjà : <code>next()</code> s'arrête au premier espace. « Sous. »" },
        { t: "oreille.nextInt();", non: "Celle-là attend un nombre entier. « Sous » n'en est pas un, et il est question de texte." },
        { t: "oreille.nextLine();", oui: true },
        { t: "oreille.readLine();", non: "L'oreille ne connaît pas cette méthode : Java refuse." }
      ],
      preuve: { lang: "java", entree: "sous le grand pic\n", sortie: "J'ai entendu : sous le grand pic", dans: ["Scanner oreille = new Scanner(System.in);", "@"] },
      indices: [
        "Un mot, un nombre, une ligne : à chacun sa méthode.",
        "Le murmure contient des espaces.",
        "Celle qui lit toute la ligne a <code>Line</code> dans son nom, et commence comme les autres."
      ],
      reussite: "« Sous le grand pic. » Autour de vous, toute la rangée se tait d'un coup, comme si l'une d'elles en avait trop dit.",
      trouve: "Il y a des braises sous le grand pic."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Un autre donne la distance. Basalte la répète deux fois, et ne dit pas deux fois la même chose. Tison a déjà fait son baluchon pour dix mille pas.",
      demande: "Qu'affichent ces deux lignes ? Écris-les exactement.",
      montre: ["int pas = 100;", "int marches = 20;", "System.out.println(\"Distance : \" + pas + marches);", "System.out.println(\"Distance : \" + (pas + marches));"],
      reponses: ["Distance : 10020\nDistance : 120"],
      faux: [
        { t: "Distance : 120\nDistance : 120", non: "Sur la première ligne, le texte arrive avant les nombres : dès lors, <code>+</code> colle au lieu d'additionner." },
        { t: "Distance : 100 20\nDistance : 120", non: "<code>+</code> colle bout à bout, sans ajouter d'espace." },
        { t: "Distance : 10020\nDistance : 10020", non: "Les parenthèses passent en premier. À l'intérieur, il n'y a que des nombres." }
      ],
      preuve: { lang: "java" },
      indices: [
        "Java lit de gauche à droite.",
        "Dès qu'un texte est là, <code>+</code> ne calcule plus, il colle.",
        "Première ligne : 100 et 20 se collent. Deuxième : ils s'additionnent d'abord."
      ],
      reussite: "Cent vingt pas, et non dix mille vingt. Tison défait son baluchon, un peu déçu, très soulagé.",
      trouve: "Après un texte, <code>+</code> colle. Des parenthèses pour calculer d'abord."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le plus vieux rêveur remue enfin les lèvres. Un numéro. Un silence. Puis un mot de passe, en deux mots. Il ne le dira qu'une fois.",
      demande: "Deux lignes : lis le numéro dans <code>pic</code>, un entier. Puis jette la fin de la ligne, avec la même <code>oreille</code>.",
      montre: ["@", "String mot = oreille.nextLine();", "System.out.println(\"Pic \" + pic + \", mot de passe : \" + mot);"],
      reponses: ["int pic = oreille.nextInt();\noreille.nextLine();"],
      faux: [
        { t: "int pic = oreille.nextInt();", non: "« Pic 3, mot de passe : » et plus rien ! La touche Entrée traînait encore dans l'oreille. Ajoute la ligne qui la jette." },
        { t: "int pic = oreille.nextLine();\noreille.nextLine();", non: "Une ligne entière est du texte : elle ne rentre pas dans un <code>int</code>." },
        { t: "int pic = oreille.nextInt();\noreille.next();", non: "<code>next()</code> avale le premier mot de passe. Il faut une méthode qui prenne juste la fin de la ligne." },
        { t: "int pic = nextInt();\noreille.nextLine();", non: "Qui écoute ? Une méthode s'appelle sur un objet : dis lequel, puis un point." }
      ],
      preuve: { lang: "java", entree: "3\nchaleur douce\n", affiche: true, sortie: "Pic 3, mot de passe : chaleur douce", dans: ["Scanner oreille = new Scanner(System.in);", "@"] },
      indices: [
        "Lire un entier laisse la touche Entrée derrière lui. La lecture suivante tombe dessus.",
        "La première ligne range <code>oreille.nextInt()</code> dans un casier.",
        "La seconde lit une ligne entière, et n'en fait rien du tout."
      ],
      reussite: "« Pic 3, mot de passe : chaleur douce. » Basalte le répète tout bas, comme un secret qu'on lui rendrait."
    }
  ],
  fin: "Le troisième pic est le plus haut des cinq. À sa base, une porte ronde, sans serrure, tiède sous la main. Tison y colle le nez. « Ça sent le feu de bois. » Derrière, quelque chose respire. Quelque chose de gros.",
  acquis: "Tu sais lire un mot, une ligne ou un nombre, éviter le piège de la touche Entrée, et coller du texte.",
  suite: "« Chaleur douce », dit Basalte. La porte roule. Derrière, une montagne de braises… et, assis dessus, un autre golem. Rouge, large comme un four. « Halte, dit-il. Vous ne passerez que si. » Que si quoi ? « Que si », répète-t-il."
};
