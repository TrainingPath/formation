/* Leçon 4 — « Pendant qu'Enclume tombe », épisode 4 : mov, add, sub, inc, dec, neg, et le premier opérande qu'on écrase.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "Quarante pas de moins",
  decor: "cabine-18",
  avant: "Enclume a parlé aux voyageurs. Puis quelqu'un a frappé trois coups, derrière les tiroirs. Tison dit que c'est la tuyauterie. Personne ne le croit, surtout pas lui.",
  debut: "Au-dessus du meuble, un cadran s'est arrêté sur 2163. C'est la hauteur, en pas, au moment où Enclume a replié ses ailes. Depuis, elle tombe, et il faut refaire le compte à la main. Illico n'a pas de papier. Il a un tiroir, et il écrit par-dessus.",
  but: "Calcule à quelle hauteur Enclume se trouve encore.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "En trois secondes, elle est tombée de 100 pas. Puis un courant d'air l'a remontée de 22. Tison trouve que c'est encourageant.",
      demande: "Que contient <code>rax</code> à la fin ?",
      montre: ["mov rax, 2163", "sub rax, 100", "add rax, 22"],
      reponses: ["2085"],
      faux: [
        { t: "2163", non: "Chaque ligne écrit par-dessus la précédente. Il ne reste rien du premier nombre." },
        { t: "2041", non: "Le courant d'air la remonte : <code>add</code> ajoute." },
        { t: "2063", non: "Il reste une ligne à lire." },
        { t: "22", non: "<code>add</code> ajoute 22 à ce qu'il y a déjà. Ce n'est pas <code>mov</code>." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Un seul tiroir, trois passages.",
        "Note la valeur après chaque ligne.",
        "2163, puis 2063, puis…"
      ],
      reussite: "« Fait, fait, fait. » Trois gestes, un seul tiroir. Personne ne pourra plus dire ce qu'il y avait avant.",
      trouve: "<code>add</code> et <code>sub</code> écrivent le résultat par-dessus le premier opérande."
    },
    {
      type: "toucher", code: true,
      recit: "Illico range la hauteur sur une étagère, dans une boîte qui porte son nom. Tison voudrait en faire un double dans la boîte voisine, et plus vite que ça.",
      demande: "Quelle ligne Illico refuse-t-il ?",
      choix: [
        { t: "mov [hauteur], rax", non: "D'un tiroir vers une boîte : c'est permis." },
        { t: "mov rbx, [hauteur]", non: "D'une boîte vers un tiroir : c'est permis." },
        { t: "mov [copie], [hauteur]", oui: true },
        { t: "mov [copie], rbx", non: "Encore d'un tiroir vers une boîte. Il a l'habitude." }
      ],
      preuve: { lang: "asm", refuse: true, dans: ["section .data", "hauteur dq 0", "copie dq 0", "section .text", "@"] },
      indices: [
        "Les crochets désignent une boîte, en mémoire.",
        "Un <code>mov</code> peut toucher la mémoire d'un côté.",
        "Pas des deux à la fois."
      ],
      reussite: "Illico montre l'échelle, puis ses deux mains. D'une boîte à l'autre, il faut redescendre et passer par un tiroir. Toujours.",
      trouve: "Pas de mémoire à mémoire : on passe par un registre."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Sur le petit cadran, monter se note en plus, descendre en moins. Pour changer de sens, un seul mot suffit. Tison en ajoute un derrière, pour voir.",
      demande: "Qu'y a-t-il dans <code>rax</code> ?",
      montre: ["mov rax, 5", "neg rax", "inc rax"],
      reponses: ["-4"],
      faux: [
        { t: "-6", non: "<code>inc</code> ajoute 1. En partant de -5, on remonte vers zéro." },
        { t: "6", non: "<code>neg</code> a changé le signe avant." },
        { t: "4", non: "Le bon chiffre. Regarde de quel côté de zéro on est." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "<code>neg</code> remplace un nombre par son opposé.",
        "Après la deuxième ligne, on est sous zéro.",
        "Ajouter 1 à un nombre négatif le rapproche de zéro."
      ],
      reussite: "Moins quatre. « Donc on descend un peu moins », conclut Tison. Dehors, personne n'a remarqué la différence.",
      trouve: "<code>neg</code> change le signe, <code>inc</code> ajoute 1, <code>dec</code> retire 1."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dans <code>rax</code>, la hauteur : 2085. L'heure prochaine, Enclume perdra 44 pas. Il faut les deux nombres : celui de maintenant, et celui d'après.",
      demande: "Mets dans <code>rbx</code> la valeur de <code>rax</code> moins 44, sans changer <code>rax</code>.",
      montre: ["mov rax, 2085", "@"],
      reponses: ["mov rbx, rax\nsub rbx, 44", "mov rbx, rax\nadd rbx, -44"],
      faux: [
        { t: "sub rax, 44\nmov rbx, rax", non: "Le calcul est juste, mais la hauteur de maintenant est perdue : on a écrit par-dessus." },
        { t: "sub rbx, rax, 44", non: "Trois opérandes : c'est l'autre machine qui fait cela. Ici, il faut deux gestes." },
        { t: "mov rbx, rax - 44", non: "<code>mov</code> copie, il ne calcule pas. Un geste, puis l'autre." },
        { t: "sub rbx, 44\nmov rbx, rax", non: "La copie est venue effacer le calcul." }
      ],
      preuve: { lang: "asm", sortie: "20852041", dans: ["@", "imul rax, 10000", "add rax, rbx"] },
      indices: [
        "On ne travaille pas sur l'original : on en fait d'abord une copie.",
        "Une ligne pour copier, une ligne pour retirer.",
        "Le deuxième geste ne parle que de <code>rbx</code>."
      ],
      reussite: "Deux tiroirs, deux nombres. « Fait. » Tison vérifie sur ses griffes. Il lui en manque deux mille."
    }
  ],
  fin: "Vous rouvrez <code>rax</code>, pour le plaisir. Il devait contenir 2085. Il contient 2045. Illico n'a pas bougé. Vous non plus. Vous sortez le tiroir en entier. Il n'a pas de fond : il traverse le mur. Et de l'autre côté, quelqu'un vient de le refermer.",
  acquis: "Tu sais copier, ajouter, retirer, et tu sais quel opérande est écrasé.",
  suite: "On se sert de vos tiroirs. Il faut ranger ailleurs ce qui compte vraiment. Derrière Illico, des rayons montent jusqu'au plafond : des milliers de boîtes, toutes numérotées. Les unes sont pleines depuis longtemps. Les autres attendent."
};
