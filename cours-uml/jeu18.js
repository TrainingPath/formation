/* Jour 18 — « Il ne manque rien », épisode 18 : évènement, garde, effet, l'ordre exit → effet → entry → do, la machine à états d'un vœu.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Comment allez-vous ?",
  decor: "voeux-machine-etats",
  decorFin: "voeux-tranquille",
  avant: "M. Désiré n'est relié à personne. Mais chaque soir, il dit bonsoir à la directrice, et elle ne l'avait jamais su.",
  debut: "Samedi. Ce soir, sur la feuille, on lui demandera comment il va. « On ne répond jamais vraiment à cela, dit la directrice. On dit <em>bien</em>. » Il faudrait une question plus précise. Dans quel état il est. Depuis quand. Et ce qui pourrait l'en faire sortir.",
  but: "Raconter la vie d'un seul objet, d'état en état.",
  etapes: [
    {
      type: "ecrire",
      recit: "On s'entraîne sur un tiroir. Norbert l'ouvre, Norbert le referme. Le chien, deux clientes et un petit garçon suivent, la tête à gauche, la tête à droite, comme au tennis.",
      demande: "E : un état. V : un évènement. G : une garde. F : un effet.",
      montre: ["# 1  Ferme", "# 2  ouvrir()", "# 3  [il a la clé]", "# 4  / grincer()", "# 5  after(60 ans)"],
      reponses: ["EVGFV", "E V G F V", "E, V, G, F, V"],
      faux: [
        { t: "EVGVV", non: "La barre penchée annonce ce que le tiroir fait en passant. C'est lui qui grince : un effet." },
        { t: "EVGFG", non: "Le temps qui passe est un évènement, lui aussi. Personne ne l'appelle, il arrive quand même." }
      ],
      preuve: { lang: "python", dans: ["import re", "signes = re.findall(r\"# \\d  (.+)\", \"\"\"", "@", "\"\"\")", "print(\"\".join(\"G\" if s[0] == \"[\" else \"F\" if s[0] == \"/\" else \"V\" if s.endswith(\")\") else \"E\" for s in signes))"], sortie: "EVGFV" },
      indices: [
        "Un état est une situation qui dure. Un évènement arrive, et c'est fini.",
        "Entre crochets, une condition. Après la barre penchée, ce que l'objet fait.",
        "« Après soixante ans » : personne n'appuie sur rien, mais quelque chose se produit."
      ],
      reussite: "Un état ne se nomme jamais avec un verbe : <em>Fermé</em>, pas <em>Fermer</em>. « Moi, je suis plutôt <em>Fatigué</em> », dit Norbert, qui a ouvert le tiroir quarante fois.",
      trouve: "<code>évènement [garde] / effet</code> : trois morceaux facultatifs, dans cet ordre."
    },
    {
      type: "toucher", code: true,
      recit: "On écrit la phrase entière : quand on l'ouvre, si l'on a la clé, il passe à <code>Ouvert</code>, en grinçant. Sans clé, il ne se passe rien. Il ne se vexe pas. Il attend.",
      demande: "Dans quel ordre écrit-on les trois morceaux ?",
      montre: ["[*] --> Ferme", "Ferme --> Ouvert : @", "Ouvert --> Ferme : fermer()"],
      choix: [
        { t: "[cle] ouvrir() / grincer()", non: "La garde passe devant ? On ne regarde la clé que si quelqu'un essaie d'ouvrir." },
        { t: "ouvrir() / grincer() [cle]", non: "Tout ce qui suit la barre est l'effet. Il s'ouvrirait à tout le monde, en grinçant une clé." },
        { t: "ouvrir() [cle] / grincer()", oui: true }
      ],
      preuve: { lang: "uml", sortie: "au départ | Ferme |\non l'ouvre, sans la clé | Ferme | rien ne bouge\non l'ouvre, avec la clé | Ouvert | grincer()\non le referme | Ferme |", file: [
        { dit: "on l'ouvre, sans la clé", arrive: "ouvrir()" },
        { dit: "on l'ouvre, avec la clé", arrive: "ouvrir()", vrai: ["cle"] },
        { dit: "on le referme", arrive: "fermer()" }
      ] },
      indices: [
        "D'abord ce qui arrive. Ensuite la condition. Enfin ce que cela provoque.",
        "Crochets au milieu, barre penchée à la fin.",
        "Lis-le tout haut : « quand…, si…, alors… »"
      ],
      reussite: "Quand, si, alors. Sans la clé, l'évènement est perdu, et rien ne bouge. « Perdu ? répète la directrice. On l'a appelé, et cela n'a rien changé ? » Cela arrive.",
      trouve: "Si la garde est fausse, l'évènement est perdu : l'objet reste où il est."
    },
    {
      type: "ordonner",
      recit: "Et un gardien ? Norbert dort. Un bruit : il passe de <em>Endormi</em> à <em>Réveillé</em>. Ce n'est pas si simple. Il y a ce qu'il fait en quittant, en passant, en arrivant, et ensuite.",
      demande: "Range ses quatre gestes, dans l'ordre où UML les fait.",
      morceaux: ["exit d'Endormi : il plie sa couverture", "l'effet : il se cogne au lustre", "entry de Réveillé : il crie « Halte ! »", "do de Réveillé : il cherche, tant qu'il est réveillé"],
      indices: [
        "On quitte avant d'arriver.",
        "Entre les deux, il y a la flèche, et ce qui se passe dessus.",
        "Le dernier geste dure. Les autres ne se font qu'une fois."
      ],
      reussite: "Il plie sa couverture d'abord. Toujours. Même quand il y a le feu. C'est l'ordre : on sort, on passe, on entre, et l'on reste.",
      trouve: "D'un état à l'autre : exit, puis l'effet, puis entry, puis do."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et un vœu ? Il naît déposé. Relu par son auteur, il est défait, et c'est fini. Mais si soixante ans passent, il est scellé. On aura beau le relire, ensuite.",
      demande: "Écris sa machine : <code>Depose</code>, <code>Defait</code> par <code>relire() [auteur]</code>, <code>Scelle</code> par <code>after(60 ans)</code>. Une fois défait, tout s'arrête.",
      montre: ["[*] --> Depose", "@"],
      reponses: ["Depose --> Defait : relire() [auteur]\nDepose --> Scelle : after(60 ans)\nDefait --> [*]"],
      faux: [
        { t: "Depose --> Defait : relire()\nDepose --> Scelle : after(60 ans)\nDefait --> [*]", non: "Sans garde, n'importe qui pourrait le défaire en le lisant. Un gardien enrhumé, par exemple." },
        { t: "Depose --> Defait : relire() [auteur]\nDepose --> Scelle : after(60 ans)\nScelle --> [*]", non: "Un vœu scellé ne s'arrête pas : il dure, il dure, et c'est bien le problème. C'est l'autre qui finit." },
        { t: "Depose --> Defait : relire() [auteur]\nDepose --> Scelle : after(60 ans)\nScelle --> Defait : relire() [auteur]\nDefait --> [*]", non: "Cette flèche-là, on la voudrait tous. Mais Maître Toujours est formel : de <code>Scelle</code>, on ne sort plus." }
      ],
      preuve: { lang: "uml", sortie: "au départ | Depose |\nun gardien le relit | Depose | rien ne bouge\nson auteur le relit | ● fini |\nun autre vœu | Depose |\nsoixante ans passent | Scelle |\nson auteur le relit, trop tard | Scelle | rien ne bouge", file: [
        { dit: "un gardien le relit", arrive: "relire()" },
        { dit: "son auteur le relit", arrive: "relire()", vrai: ["auteur"] },
        { dit: "un autre vœu", neuf: true },
        { dit: "soixante ans passent", arrive: "after(60 ans)" },
        { dit: "son auteur le relit, trop tard", arrive: "relire()", vrai: ["auteur"] }
      ] },
      indices: [
        "Trois flèches. Deux partent de <code>Depose</code>.",
        "Sur chacune : deux points, puis l'évènement, puis la garde s'il y en a une.",
        "La fin a le même signe que le début. Mais au bout de la flèche."
      ],
      reussite: "« Trop tard », lit Tison, à la dernière ligne. Le vœu ne bouge plus. On compte les jours, sans rien dire. Il en reste treize."
    }
  ],
  fin: "La question du soir : <em>dans quel état êtes-vous ?</em> Au matin, il n'a pas répondu par un mot. Il a dessiné sa machine. Deux états. <code>Suivi --> Tranquille : deposer()</code>. C'est tout. De <code>Tranquille</code>, il ne sort aucune flèche.",
  acquis: "Tu sais dessiner la vie d'un objet, avec ce qui la fait changer.",
  suite: "« Tranquille ! dit Blindé. Il a de la chance. — Et <em>suivi</em> ? demande Mlle Pie. Suivi par qui ? La police ? » La directrice cherche une flèche, tout autour du rectangle. « Soixante ans sans une seule sortie, dit-elle. Moi, j'appelle cela coincé. »"
};
