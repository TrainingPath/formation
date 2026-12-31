/* Leçon 19 — « Le Casse à l'envers », épisode 19 : fuite, double free, pointeur non initialisé, free puis NULL.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "Un trou de mémoire",
  decor: "tas-oeil",
  avant: "Le dragon s'est réveillé. Il n'a pas rugi. Il a demandé qui vous étiez, poliment.",
  debut: "Il s'appelle Monceau, et il s'excuse. « J'ai un trou. Là. » Du bout de l'ongle, il montre la place propre. « Je crois que ça fuit. Chaque nuit, il me manque quelqu'un de plus. » Flèche sort une loupe de son étui. Dessus, un mot gravé : <code>valgrind</code>. « On va regarder ça, monsieur. »",
  but: "Soigne la mémoire du dragon.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« <em>Definitely lost</em> », dit la loupe. Une chambre réservée, dont plus personne n'a l'adresse. « On m'a donné un second papier, raconte Monceau. Alors j'ai jeté le premier. Sans vider la chambre. »",
      demande: "Quelle ligne manquait, avant le second papier ?",
      montre: ["int *p = malloc(sizeof(int));", "*p = 7;", "@", "p = malloc(sizeof(int));", "*p = 8;", "printf(\"%d\\n\", *p);", "free(p);"],
      choix: [
        { t: "p = NULL;", non: "Tu perds l'adresse encore plus tôt. La chambre, elle, reste réservée." },
        { t: "*p = 0;", non: "Tu fais le ménage dans la chambre. Mais tu ne la rends pas." },
        { t: "free(p);", oui: true },
        { t: "free(*p);", non: "Avec l'étoile, tu donnes ce qu'il y a <em>dans</em> la chambre. On rend une adresse." }
      ],
      preuve: { lang: "c", sortie: "8" },
      indices: [
        "Deux chambres demandées : combien sont rendues ?",
        "Il faut rendre la première tant qu'on a encore son adresse.",
        "Un <code>malloc</code>, un…"
      ],
      reussite: "Quelque part dans la montagne, une petite lumière se rallume. « Le facteur, dit Monceau. Il riait <em>avant</em> la fin. Comment ai-je pu oublier ça ? »",
      trouve: "Avant de changer d'adresse, on rend la place de l'ancienne."
    },
    {
      type: "toucher", code: true,
      recit: "Deuxième douleur : deux papiers, mais une seule chambre. « Je croyais en avoir deux, dit-il. Alors je l'ai rendue deux fois. » Il a l'air de trouver cela très malpoli.",
      demande: "À quelle ligne le programme tombe-t-il ?",
      choix: [
        { t: "int *a = malloc(sizeof(int));", non: "Une chambre, demandée dans les règles." },
        { t: "int *b = a;", non: "On recopie le papier, pas la chambre. Ce n'est pas interdit, il faut juste s'en souvenir." },
        { t: "*b = 3;", non: "Par l'un ou par l'autre, on arrive au même endroit." },
        { t: "free(a);", non: "La chambre est rendue, une fois. C'est après que ça se gâte." },
        { t: "free(b);", oui: true }
      ],
      preuve: { lang: "c", sortie: "", exception: "double-free" },
      indices: [
        "Combien de <code>malloc</code> dans ce programme ?",
        "Combien de <code>free</code> ?",
        "Le premier a raison. Le second rend ce qui n'est plus à lui."
      ],
      reussite: "Une deuxième lumière. « Colin, dit Monceau. Le chausson. C'est lui qui avait gagné la course. Il me laissait gagner la revanche. »",
      trouve: "Deux adresses sur la même place : un seul <code>free</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Troisième : un papier <em>blanc</em>. Personne n'a rien noté dessus, et l'on y va quand même, droit devant. Tout là-haut, derrière dix mille portes, un très vieux mur s'éclaircit la gorge.",
      demande: "Compilé avec <code>-Wall</code>, à quelle ligne y a-t-il une remarque ?",
      choix: [
        { t: "int place = 3;", non: "Une chambre, remplie en entrant." },
        { t: "int *papier;", non: "Un papier blanc n'est pas dangereux tant qu'on ne s'en sert pas." },
        { t: "*papier = 5;", oui: true },
        { t: "papier = &place;", non: "Voilà enfin une adresse. Il était temps." },
        { t: "*papier = 6;", non: "Maintenant, il mène quelque part : c'est <code>place</code> qui change." }
      ],
      preuve: { lang: "c", refuse: true, options: { averti: true } },
      indices: [
        "Suis le papier : à quel moment reçoit-il une adresse ?",
        "Avant cela, il mène n'importe où.",
        "Cherche la première étoile qui s'en sert."
      ],
      reussite: "Une troisième lumière. « Merci au mur », dit Monceau, qui a l'oreille fine. Là-haut, un peu de plâtre tombe. C'est l'émotion.",
      trouve: "Un pointeur sans adresse se met à <code>NULL</code>, et ne reçoit pas d'étoile."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Montrez-moi les deux gestes, demande le dragon. Ceux qu'on fait pour <em>rendre</em> proprement. J'ai dû les savoir. » Maraude a tourné la tête. Elle écoute.",
      demande: "Écris les deux lignes : rends la place de <code>p</code>, puis fais en sorte que <code>p</code> ne mène plus nulle part.",
      montre: ["int *p = malloc(sizeof(int));", "*p = 7;", "@"],
      reponses: ["free(p);\np = NULL;", "free(p);\np = 0;"],
      faux: [
        { t: "p = NULL;\nfree(p);", non: "Dans ce sens-là, tu jettes l'adresse d'abord. La chambre reste réservée pour toujours." },
        { t: "free(p);", marche: true, non: "La place est rendue. Mais le papier mène encore là-bas : quelqu'un finira par y retourner." },
        { t: "free(p);\nfree(p);", non: "Une fois suffit. Deux fois, c'est la deuxième douleur." },
        { t: "free(p);\n*p = NULL;", non: "Avec l'étoile, tu retournes dans la chambre que tu viens de rendre." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "fini", dans: ["@", "printf(\"fini\\n\");"] },
      indices: [
        "Deux lignes, dans cet ordre : rendre, puis oublier.",
        "Pour rendre, une fonction de quatre lettres.",
        "Pour oublier, on donne au pointeur la valeur qui veut dire « nulle part »."
      ],
      reussite: "Rendre, puis oublier l'adresse. Monceau respire à fond. Dans toute l'Enfilade, dix mille portes frémissent sur leurs gonds."
    }
  ],
  fin: "« C'est mieux, dit-il. Beaucoup mieux. » Il regarde la place vide. « Mais ce trou-là est toujours là. » Puis il regarde Maraude, longtemps, gentiment, comme on regarde une inconnue. « Vous me rappelez quelqu'un, dit-il enfin. Elle était plus petite. »",
  acquis: "Tu sais reconnaître les fautes de mémoire, et les réparer.",
  suite: "Maraude ouvre la bouche. Rien ne vient. Alors elle sort de sa poche un vieux papier plié en huit, et le pousse vers toi. Une liste de choses à faire. Tout est coché. Tout, sauf la première ligne."
};
