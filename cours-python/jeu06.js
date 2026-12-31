/* Leçon 6 — « La Ville qui mue », épisode 6 : range et sa borne exclue, le compteur, continue et break, la boucle à écrire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "La ronde s'arrête avant",
  decor: "lovee",
  avant: "Hallebarde, la chasseresse, cherche le monstre qui pousse sous Lovée. Elle ne perce que ce qui n'a pas de nom.",
  debut: "Vingt et un quartiers, de 0 à 20. Il gèle. Hallebarde marche devant, Pardon sur l'épaule. Vipérine suit par l'intérieur des murs, de trou en trou. « C'est drôle, dit-elle. À chaque tour, je longe des écailles. Énormes. » Tout le monde s'arrête. « Quoi ? » dit-elle.",
  but: "Fais la ronde avec Hallebarde, et trouve ce qu'elle oublie.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Hallebarde a de longues jambes : elle part du quartier 2 et avance de quatre en quatre. Tison court derrière. Il a de toutes petites jambes, et un gros ventre.",
      demande: "Quels quartiers visite-t-elle ?",
      montre: ["for q in range(2, 10, 4):", "    print(q)"],
      reponses: ["2\n6"],
      faux: [
        { t: "2\n6\n10", non: "La borne de fin est exclue. Arrivée à 10, elle s'arrête avant d'entrer." },
        { t: "2\n4\n6\n8", non: "Le dernier nombre est le pas : elle avance de quatre en quatre." },
        { t: "2\n6\n9", non: "Ses pas font toujours quatre quartiers, ni plus ni moins." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Le départ, la fin, le pas : trois nombres, dans cet ordre.",
        "Pars de 2, et ajoute 4 à chaque tour.",
        "Le nombre de fin n'est jamais atteint."
      ],
      reussite: "2, puis 6. « Et 10 ? » halète Tison. « 10, c'est la fin, dit-elle. Une ronde n'entre jamais dans la fin. » Il trouve ça très bien, comme règle.",
      trouve: "<code>range</code> s'arrête toujours avant sa borne de fin."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La ronde officielle est gravée sur une plaque, à la mairie. La fondatrice l'a écrite elle-même, il y a cent ans. Personne ne l'a jamais relue.",
      demande: "Exécute la ronde. Que dit-elle à la fin ?",
      montre: ["vus = 0", "for q in range(20):", "    vus += 1", "print(vus, \"sur 21\")"],
      reponses: ["20 sur 21"],
      faux: [
        { t: "21 sur 21", non: "On aimerait bien. Mais 20 est exclu : on va de 0 à 19." },
        { t: "19 sur 21", non: "De 0 à 19, il y a un quartier de plus que tu ne crois. Le zéro compte !" },
        { t: "20", non: "<code>print</code> reçoit aussi un bout de texte, juste après la virgule." }
      ],
      preuve: { lang: "python" },
      indices: [
        "<code>range(20)</code> commence à 0. Où s'arrête-t-il ?",
        "<code>vus</code> gagne 1 à chaque quartier.",
        "De 0 à 19 : combien de quartiers ?"
      ],
      reussite: "Vingt sur vingt et un. Chaque nuit, depuis cent ans, la ronde oublie un quartier. Toujours le même. Le dernier.",
      trouve: "La ronde de la fondatrice ne va jamais au quartier 20."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "En chemin, Hallebarde frappe chaque mur du bout de sa lance, et elle écoute. L'un d'eux n'a pas la réponse qu'on attendrait d'un mur.",
      demande: "Que va-t-elle noter ?",
      montre: ["for bruit in [\"toc\", \"\", \"tac\", \"aïe\", \"toc\"]:", "    if bruit == \"\":", "        continue", "    if bruit == \"aïe\":", "        break", "    print(bruit)"],
      reponses: ["toc\ntac"],
      faux: [
        { t: "toc\ntac\ntoc", non: "<code>break</code> sort de la boucle pour de bon : le dernier mur ne sera jamais frappé." },
        { t: "toc\ntac\naïe", non: "On sort de la boucle avant d'arriver à <code>print</code>." },
        { t: "toc", non: "<code>continue</code> ne fait que passer au mur suivant. La ronde n'est pas finie." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Un mot passe au tour suivant, l'autre arrête tout.",
        "Le mur muet : on saute seulement celui-là.",
        "À « aïe », on quitte la boucle, avant d'afficher."
      ],
      reussite: "« Aïe ? » répète Hallebarde. Elle regarde le mur. Le mur ne dit plus rien. Derrière, dans son trou, Vipérine se frotte le flanc. « Un courant d'air », dit-elle.",
      trouve: "<code>continue</code> saute un tour. <code>break</code> arrête la boucle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Donnez-moi une vraie ronde, dit Hallebarde. Entière. Avec la fin dedans. » Au-dessus de vous, la rue tourne, et disparaît dans le brouillard.",
      demande: "Affiche tous les numéros, de 0 à 20 compris, un par ligne.",
      reponses: ["for q in range(21):\n    print(q)", "for q in range(0, 21):\n    print(q)", "q = 0\nwhile q <= 20:\n    print(q)\n    q += 1"],
      faux: [
        { t: "for q in range(20):\n    print(q)", non: "C'est la ronde de la fondatrice : elle s'arrête juste avant le dernier." },
        { t: "for q in range(1, 21):\n    print(q)", non: "Tu as oublié la porte d'entrée. Ici, on compte à partir de zéro." },
        { t: "q = 0\nwhile q <= 20:\n    print(q)", non: "<code>q</code> ne change jamais : Hallebarde tournerait devant la porte Zéro jusqu'au printemps." },
        { t: "for q in range(21):\nprint(q)" }
      ],
      preuve: { lang: "python", sortie: "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20" },
      indices: [
        "Une boucle, et une ligne décalée dedans.",
        "Pour que 20 soit compris, la borne doit aller un cran plus loin.",
        "<code>for</code>, un nom, <code>in range(…)</code>, et deux points."
      ],
      reussite: "18, 19, 20. La lance s'arrête à un pouce d'un mur tout neuf. Pas de porte. Une plaque, encore brillante : « Quartier du Clou. Fermé depuis toujours. »"
    }
  ],
  fin: "« Une erreur de la fondatrice, dit le bourgmestre, très vite. Sûrement. » De l'autre côté, on entend un bruit régulier, sourd, comme un cœur qui bat trop près d'une porte. Vipérine a fermé les yeux. « J'ai mal, dit-elle. Loin. » « Loin où ? » Elle ne sait pas dire.",
  acquis: "Tu sais répéter, sauter un tour, sortir d'une boucle, et ne plus oublier le dernier.",
  suite: "Le quartier du Clou n'est sur aucun plan. On a même gratté son nom. Mais Ficelle a remarqué quelque chose : une file, on peut aussi la compter en partant de la queue."
};
