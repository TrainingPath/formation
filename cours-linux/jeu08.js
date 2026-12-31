/* Leçon 8 — « Un train peut en cacher un autre », épisode 8 : >, >>, 2>, /dev/null, 2>&1.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Un chevron de trop",
  decor: "train-trappe",
  decorFin: "train-descend",
  avant: "À 3 h 07, on a levé une pancarte : ARRÊTEZ-VOUS ! Dans le train, ils ont levé la même.",
  debut: "Vendredi soir. M. Ponce a dirigé une réunion. Elle a duré quatre heures, et tout le monde est d'accord : il faut être plus précis. Aube a bricolé un pinceau au bout d'un fil. Maintenant, ce qu'on écrit dans le fichier <code>pancarte</code> se peint tout seul sur le drap.",
  but: "Écrire là où il faut, sans rien effacer.",
  monde: { machine: "vagabonde", heure: "2028-06-02 22:50",
    fichiers: { "~/": { "annonce-1": "Attention a la marche en descendant.", "journal": ["25 mai : la soupe est trop salee.", "26 mai : Solange ne tient plus en place.", "27 mai : il me faut de l'eau chaude. Vite."] } } },
  etapes: [
    {
      type: "taper",
      recit: "Le drap est propre, le pinceau trempe. « Dites-leur où ils sont, propose Solange. Ils ne le savent peut-être pas. » C'est la première idée simple de la soirée.",
      demande: "Écris <strong>ON MONTE ICI</strong> dans le fichier <strong>pancarte</strong>.",
      solution: ["echo \"ON MONTE ICI\" > pancarte"],
      but: { voir: "cat ~/pancarte", donne: "ON MONTE ICI" },
      aussi: [["echo ON MONTE ICI > pancarte"], ["echo ON MONTE ICI >> pancarte"]],
      faux: [
        { t: "echo \"ON MONTE ICI\"", non: "Le haut-parleur l'a crié dans tout le couloir. Quarante-sept personnes ont essayé de monter. Le drap, lui, est resté blanc : envoie-le dans le fichier." },
        { t: "echo ON MONTE ICI pancarte", non: "« ON MONTE ICI PANCARTE », a crié le haut-parleur. Il manque le signe qui veut dire : pas à l'écran, dans ce fichier." }
      ],
      indices: [
        "Tu sais déjà faire répéter une phrase. Il reste à détourner la réponse.",
        "Un chevron, comme une petite flèche, montre où elle doit aller.",
        "Répéter, la phrase, le chevron, le nom du fichier."
      ],
      reussite: "Le pinceau se lève, tout seul, et peint. Il fait de très jolis M. Tison veut écrire son nom, juste en dessous. On lui dit : plus tard.",
      trouve: "<code>&gt; fichier</code> : la réponse va dans le fichier, au lieu de l'écran."
    },
    {
      type: "taper",
      recit: "Sur le bureau, le journal de Lucien. Trois lignes, puis plus rien, pendant trente et un ans. « Il faut le tenir à jour, dit Aube. C'est le travail du chef. » Et Lucien n'aimerait pas qu'on rature.",
      demande: "Ajoute à la fin de <strong>journal</strong> la ligne : <strong>2 juin : ils repondent.</strong>",
      solution: ["echo \"2 juin : ils repondent.\" >> journal"],
      but: { voir: "cat ~/journal", donne: "25 mai : la soupe est trop salee.\n26 mai : Solange ne tient plus en place.\n27 mai : il me faut de l'eau chaude. Vite.\n2 juin : ils repondent." },
      aussi: [["echo 2 juin : ils repondent. >> journal"]],
      faux: [
        { t: "echo \"2 juin : ils repondent.\" > journal", non: "Oh. Il ne reste que ta ligne. Un seul chevron remplace tout ce qu'il y avait : les trois jours de Lucien viennent de disparaître. Repars du début. Personne n'a rien vu." },
        { t: "echo \"2 juin : ils repondent.\"", non: "Tout le couloir est au courant. Le journal, non." }
      ],
      indices: [
        "Un chevron remplace. Il en existe un autre, qui ajoute à la suite.",
        "Il ressemble beaucoup au premier. En double.",
        "La phrase entre guillemets, deux chevrons, puis le journal."
      ],
      reussite: "Ta ligne se pose sous la sienne. Entre les deux, il y a onze mille nuits, et pas même un interligne. Aube passe le doigt dessus, très vite, comme on touche une plaque chaude.",
      trouve: "<code>&gt;&gt;</code> ajoute à la fin. <code>&gt;</code> efface d'abord."
    },
    {
      type: "taper",
      recit: "Au milieu de la cabine, sous le tapis, une petite trappe : <code>/dev/null</code>. Ce qu'on y jette ne revient jamais. Malle y a perdu un chapeau. « Il n'est pas tombé, jure-t-il. Il est parti en arrière. »",
      demande: "Affiche <strong>annonce-1</strong> et <strong>annonce-2</strong> d'un coup. La seconde est perdue : jette sa plainte dans la trappe.",
      solution: ["cat annonce-1 annonce-2 2> /dev/null"],
      but: { affiche: "Attention a la marche en descendant." },
      exige: { motif: "annonce-2.*2>", non: "Une seule annonce, donc aucune plainte. Demande les deux, et détourne seulement les erreurs." },
      faux: [
        { t: "cat annonce-1 annonce-2", non: "L'annonce, et la plainte juste dessous. Le canal des erreurs porte un numéro : mets-le devant le chevron." },
        { t: "cat annonce-1 annonce-2 > /dev/null", non: "Tu as jeté l'annonce, et gardé la plainte. C'est l'autre canal qu'il fallait viser." }
      ],
      indices: [
        "Les réponses sortent par le canal 1. Les plaintes, par un autre.",
        "On met le numéro du canal juste avant le chevron, sans espace.",
        "L'ordre et ses deux fichiers, puis le canal 2, son chevron, et la trappe."
      ],
      reussite: "« Attention à la marche en descendant. » Une vieille annonce. En descendant de quoi ? Sous la trappe, on entend très bien le tac-tac. Et un courant d'air, qui sent la pierre mouillée.",
      trouve: "<code>2&gt;</code> détourne les erreurs. <code>/dev/null</code> avale tout."
    },
    {
      type: "taper",
      recit: "Clic. Un petit rond de papier tombe sur ton clavier. « Composteur. Contrôleur. » Il a une poinçonneuse, et un œil sur tout. « On écrit sur les draps, ici ? Je veux un rapport. Complet. Les réponses et les plaintes. »",
      demande: "Range tout ce que disent <strong>annonce-1</strong> et <strong>annonce-2</strong>, plainte comprise, dans <strong>rapport</strong>.",
      solution: ["cat annonce-1 annonce-2 > rapport 2>&1"],
      but: { voir: "cat ~/rapport", donne: "Attention a la marche en descendant.\ncat: annonce-2: No such file or directory" },
      aussi: [["cat annonce-1 annonce-2 &> rapport"], ["cat annonce-1 annonce-2 > rapport 2>> rapport"]],
      faux: [
        { t: "cat annonce-1 annonce-2 > rapport", non: "La réponse est au rapport. La plainte, elle, s'étale sur ton écran. « Complet », a dit M. Composteur. Clic." },
        { t: "cat annonce-1 annonce-2 2>&1 > rapport", non: "Presque. Tu as envoyé les plaintes là où allaient les réponses : à l'écran. Et ensuite seulement, les réponses sont parties. Dans l'autre sens." }
      ],
      indices: [
        "D'abord les réponses, vers le fichier. Ensuite les plaintes, au même endroit.",
        "« Le canal 2 va là où va le canal 1 » s'écrit d'un seul morceau.",
        "Un 2, un chevron, une esperluette, un 1. À la fin de la ligne."
      ],
      reussite: "Il lit. Il plie. Il poinçonne le pli. « Vous cherchez pourquoi il ne s'arrête pas ? » demande-t-il, sans te regarder. « Moi, à votre place, je ne chercherais pas. » Clic."
    }
  ],
  fin: "3 h 07. ON MONTE ICI ! Quarante-sept bras tiennent le drap bien droit. Dans le train, les lettres se lèvent au même moment. On lit, tous ensemble, à voix haute : ON… DESCEND… ICI ! Un long silence. « Bien sûr qu'on descend, dit M. Ponce. Quelle idée. »",
  acquis: "Diriger chaque réponse où tu veux : <code>&gt;</code>, <code>&gt;&gt;</code>, <code>2&gt;</code>, <code>/dev/null</code>, <code>2&gt;&amp;1</code>.",
  suite: "Il y a l'homme, aussi. Celui qui court, et qui crie. Cette nuit, Aube a compris un autre mot. Du moins, elle croit. Elle les note depuis longtemps, dans un carnet, un par ligne. « Je ne sais pas ce qu'ils valent », dit-elle. On va les compter."
};
