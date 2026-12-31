/* Jour 16 — « Il ne manque rien », épisode 16 : alt, opt, loop, par, break, et deux fragments emboîtés.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Une nuit de travail",
  decor: "voeux-coussins",
  decorFin: "voeux-nom",
  avant: "Il a répondu, sur le plan, à la règle : il cherche le sien. Un vœu à lui, qu'il voudrait défaire.",
  debut: "Jeudi soir. Plus de pièges, plus de loupes. On apporte des coussins, une lanterne, et la boîte à biscuits, pleine. À vingt heures, un tiroir s'ouvre, doucement, tout seul. Puis le suivant. « Ne faites pas de bruit, dit la directrice. Il travaille. »",
  but: "Faire tenir toute une nuit sur un seul plan.",
  etapes: [
    {
      type: "ecrire",
      recit: "On regarde, et l'on prend des notes. Il y a ce qui se répète, ce qui dépend, ce qui se fait en même temps. Tout doit tenir dans des cadres, avec un petit mot dans le coin.",
      demande: "Quel fragment ? A : alt. O : opt. L : loop. P : par. B : break.",
      montre: ["# 1  un tiroir, puis un autre,", "#    640 fois", "# 2  s'il reste un biscuit,", "#    il en prend un", "# 3  c'est le sien : il crie ;", "#    sinon, il replie", "# 4  le jour se lève :", "#    il laisse tout en plan", "# 5  il lit, et pendant ce temps", "#    Mlle Pie compte"],
      reponses: ["LOABP", "L O A B P", "L, O, A, B, P"],
      faux: [
        { t: "LAOBP", non: "Le biscuit : un geste en plus, ou rien du tout. Une seule branche. Quand il replie, c'est l'autre moitié d'un choix : deux branches." },
        { t: "LOAPB", non: "À l'aube, il abandonne tout le reste : c'est une rupture. Et lire pendant qu'elle compte, c'est en parallèle." }
      ],
      preuve: { lang: "python", dans: ["import re", "notes = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "sens = [(\"fois\", \"L\"), (\"sinon\", \"A\"), (\"laisse tout\", \"B\"), (\"pendant\", \"P\"), (\"\", \"O\")]", "print(\"\".join(next(f for mot, f in sens if mot in n) for n in notes))"], sortie: "LOABP" },
      indices: [
        "Compte les chemins : un de plus ou rien, c'est opt. Deux au choix, c'est alt.",
        "Tous les chemins à la fois : par. Le même chemin, encore : loop.",
        "Celui qui abandonne la suite : break."
      ],
      reussite: "Cinq cadres, cinq petits mots. Blindé les écrit sur sa carapace, pour les avoir sous la main. Il ne peut pas se relire. Il demande à Norbert.",
      trouve: "alt : une branche sur plusieurs. opt : une, ou rien. par : toutes. loop : encore. break : on arrête tout."
    },
    {
      type: "toucher", code: true,
      recit: "Il déplie. Il lit, tout bas. Il attend un peu, comme si quelque chose allait arriver. Puis il replie, dans les mêmes plis. On a compté ces petits silences. Il y en a un par tiroir.",
      demande: "Quel fragment dit : ou bien l'un, ou bien l'autre ?",
      montre: ["participant \": Visiteur\" as V", "participant \"t : Tiroir\" as T", "V -> T : ouvrir()", "V -> V : lire()", "@", "  V -> V : crier()", "else sinon", "  V -> T : replier()", "end"],
      choix: [
        { t: "alt c'est le sien", oui: true },
        { t: "par", non: "Les deux à la fois : il crie de joie, et il replie. C'est triste, quand on y pense." },
        { t: "opt c'est le sien", non: "Un opt n'a qu'une seule branche. La seconde ne jouerait jamais : tous les papiers resteraient dépliés." }
      ],
      preuve: { lang: "uml", sortie: "c'est le sien | ouvrir() → lire() → crier()\nc'est celui de quelqu'un d'autre | ouvrir() → lire() → replier()", file: [
        { dit: "c'est le sien", joue: ["c'est le sien"] },
        { dit: "c'est celui de quelqu'un d'autre", joue: [] }
      ] },
      indices: [
        "Il y a deux branches, et une seule est suivie.",
        "Chaque branche a sa garde.",
        "C'est le « si… sinon… » des séquences."
      ],
      reussite: "Une seule des deux branches. Et cette nuit, à chaque tiroir, c'est la seconde. « Il faut être solide », dit Blindé, qui s'y connaît.",
      trouve: "<code>alt</code> … <code>else</code> … <code>end</code> : une seule branche est jouée."
    },
    {
      type: "toucher", code: true,
      recit: "Six heures quarante. Une lumière grise passe sous les volets. Le tabouret retourne contre le mur. La bougie s'éteint, avec une petite fumée. Le tiroir suivant attendra ce soir.",
      demande: "Quel mot arrête la nuit ?",
      montre: ["participant \": Visiteur\" as V", "participant \"t : Tiroir\" as T", "V -> T : ouvrir()", "@", "  V -> V : souffler()", "end", "V -> V : lire()"],
      choix: [
        { t: "opt le jour se lève", non: "Il souffle la bougie, et il continue quand même, dans le noir. Opt ajoute un geste. Il n'arrête rien." },
        { t: "loop le jour se lève", non: "Il soufflerait tant qu'il fait jour. Sur une bougie éteinte. Jusqu'au soir." },
        { t: "break le jour se lève", oui: true }
      ],
      preuve: { lang: "uml", sortie: "le jour se lève | ouvrir() → souffler()\nil fait encore nuit | ouvrir() → lire()", file: [
        { dit: "le jour se lève", joue: ["le jour se lève"] },
        { dit: "il fait encore nuit", joue: [] }
      ] },
      indices: [
        "Quand le jour se lève, il ne doit plus lire.",
        "Il faut un mot qui abandonne tout ce qui suit.",
        "En français, ce serait « rupture »."
      ],
      reussite: "Ce qui est dans le cadre se fait, tout ce qui suit est abandonné. « Il s'arrête toujours au même moment, dit Mlle Pie. Comme quelqu'un qu'on attend. »",
      trouve: "<code>opt</code> saute, puis continue. <code>break</code> joue son contenu, et abandonne la suite."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et à trois heures, on avait fait passer la boîte : trois gardiens, Blindé, un petit garçon, M. Dessous. Puis on avait recompté. « Il en manque un ! avait dit Blindé, ravi. Il s'est servi ! »",
      demande: "Trois tiroirs de suite : à chacun, V dit <code>ouvrir()</code> à T ; et, s'il reste un biscuit, <code>grignoter()</code> à B. Emboîte les deux fragments.",
      montre: ["participant \": Visiteur\" as V", "participant \"t : Tiroir\" as T", "participant \"b : Boite\" as B", "@"],
      reponses: ["loop 3\n  V -> T : ouvrir()\n  opt il reste un biscuit\n    V -> B : grignoter()\n  end\nend"],
      faux: [
        { t: "loop 3\n  V -> T : ouvrir()\nend\nopt il reste un biscuit\n  V -> B : grignoter()\nend", non: "Un seul biscuit, tout à la fin. La boîte doit repasser à chaque tour : mets-la dans la boucle." },
        { t: "loop 3\n  V -> T : ouvrir()\n  V -> B : grignoter()\nend", non: "Et quand il n'en reste plus ? Il grignote la boîte." },
        { t: "V -> T : ouvrir()\nopt il reste un biscuit\n  V -> B : grignoter()\nend", non: "Un tiroir, et c'est fini ? La nuit ne fait que commencer." }
      ],
      preuve: { lang: "uml", sortie: "la boîte est pleine | : Visiteur → t : Tiroir : ouvrir() ; : Visiteur → b : Boite : grignoter() ; : Visiteur → t : Tiroir : ouvrir() ; : Visiteur → b : Boite : grignoter() ; : Visiteur → t : Tiroir : ouvrir() ; : Visiteur → b : Boite : grignoter()\nla boîte est vide | : Visiteur → t : Tiroir : ouvrir() ; : Visiteur → t : Tiroir : ouvrir() ; : Visiteur → t : Tiroir : ouvrir()", file: [
        { dit: "la boîte est pleine", joue: ["il reste un biscuit"], qui: true },
        { dit: "la boîte est vide", joue: [], qui: true }
      ] },
      indices: [
        "Le cadre de dehors répète, avec un nombre. Celui de dedans a une garde.",
        "Chaque cadre s'ouvre avec son mot, et se ferme avec <code>end</code>.",
        "Six lignes : on répète trois fois, on ouvre, et le biscuit est entre deux mots."
      ],
      reussite: "Trois tiroirs, trois biscuits. « Il a bon appétit », dit la directrice. Elle ne dit pas « le voleur ». Personne ne le dit plus."
    }
  ],
  fin: "Sur la feuille, la question du soir était : <em>comment vous appelez-vous ?</em> Au matin, la réponse est là, pointillée : <em>Désiré</em>. Mlle Pie rouvre le registre, à la dernière page du 26 mai 1968. « Désiré, 7. » Ce n'était pas le numéro désiré. C'était son nom.",
  acquis: "Tu sais mettre des choix, des boucles et des ruptures dans une séquence.",
  suite: "« Un monsieur Désiré, dit Blindé. Il dépose un vœu en 1968, au 7. Quelqu'un le change de place. Depuis, il le cherche. Quel âge a-t-il ? Quatre-vingts ans ? — Et un mètre dix ? — À cet âge-là, dit Blindé, on se tasse. »"
};
