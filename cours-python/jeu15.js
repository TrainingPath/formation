/* Leçon 15 — « La Ville qui mue », épisode 15 : import et from, randint et ses deux bornes, l'écart entre deux dates.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "On m'a importé",
  decor: "clou",
  avant: "Le monstre de Lovée, c'est Vipérine : toute la ville est construite sur son dos. Elle ne le savait pas. Elle s'est cachée.",
  debut: "« Un monstre, ça ne reçoit personne », a-t-elle dit à travers le mur. Et plus rien. Ficelle s'est assise au pied du Clou, les genoux sous le menton. « Une ville ne sait pas tout faire, dit-elle. Alors elle fait venir ceux qui savent. »",
  but: "Fais venir de l'aide, et compte les jours qui restent.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "On essaie d'abord avec un petit outil. La commande est partie hier. Le colis est arrivé ce matin, mais dedans, il n'y a pas ce que le bourgmestre attendait.",
      demande: "Quel appel fonctionne, avec cet import ?",
      montre: ["from math import ceil", "print(@)"],
      choix: [
        { t: "math.ceil(6.2)", non: "Seul <code>ceil</code> est venu. La boîte <code>math</code>, elle, est restée chez elle." },
        { t: "ceil(6.2)", oui: true },
        { t: "floor(6.2)", non: "Celui-là, personne ne l'a invité." },
        { t: "from.ceil(6.2)", non: "<code>from</code> sert à commander, pas à appeler." }
      ],
      preuve: { lang: "python", sortie: "7" },
      indices: [
        "Que ramène exactement la première ligne ?",
        "Avec <code>from … import …</code>, on ne reçoit que l'outil demandé.",
        "L'outil est là, directement. Pas besoin de nommer sa boîte."
      ],
      reussite: "7. « Seulement l'outil, sans la boîte ? » s'étonne le bourgmestre. « C'est plus léger », dit Ficelle. Il garde quand même le carton.",
      trouve: "<code>from boite import outil</code> : on reçoit l'outil, pas la boîte."
    },
    {
      type: "toucher", code: true,
      recit: "Chaque nuit, un quartier tiré au sort sera gardé. Vingt et un quartiers, de 0 à 20. Tous doivent pouvoir sortir, et aucun autre.",
      demande: "Quel tirage convient ?",
      montre: ["import random", "quartier = @"],
      choix: [
        { t: "random.randint(0, 21)", non: "Ici, les deux bornes comptent. Un soir, on garderait le quartier 21, qui n'existe pas." },
        { t: "random.randint(1, 20)", non: "Et la porte Zéro ? Elle ne serait jamais gardée." },
        { t: "random.randint(0, 20)", oui: true },
        { t: "random.randint(20)", non: "Il faut deux bornes : la première, et la dernière." }
      ],
      preuve: { lang: "python", dans: ["tirages = []", "for nuit in range(3000):", "    @", "    tirages.append(quartier)", "print(\"du quartier\", min(tirages), \"au quartier\", max(tirages))"], sortie: "du quartier 0 au quartier 20" },
      indices: [
        "Quel est le premier quartier ? Et le dernier ?",
        "<code>randint</code> n'est pas <code>range</code> : ici, la borne de fin peut sortir.",
        "On écrit donc exactement les deux numéros qu'on veut."
      ],
      reussite: "De 0 à 20, tout compris. Même le dernier. « Enfin quelqu'un qui n'oublie pas la fin », dit Hallebarde. Le Clou grince.",
      trouve: "<code>randint</code> comprend ses deux bornes, pas <code>range</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La mue tombera le jour de la fête : le 21 mars. Le bourgmestre compte sur ses doigts, et se trompe, parce qu'il a gardé ses moufles.",
      demande: "Combien de jours reste-t-il ?",
      montre: ["from datetime import date", "", "mue = date(2026, 3, 21)", "ce_soir = date(2026, 3, 15)", "print((mue - ce_soir).days)", "print(mue.month)"],
      reponses: ["6\n3"],
      faux: [
        { t: "7\n3", non: "On ne compte pas les jours, on soustrait deux dates : 21 moins 15." },
        { t: "6\n21", non: "<code>month</code>, c'est le mois." },
        { t: "6 days\n3", non: "<code>.days</code> ne garde que le nombre, sans le mot." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Une date moins une autre, ça donne une durée.",
        "Même mois, même année : il ne reste qu'une soustraction toute simple.",
        "<code>date(année, mois, jour)</code>, dans cet ordre-là."
      ],
      reussite: "Six jours. Au loin, le mur d'enceinte craque comme un sac de noix. « Il va nous falloir quelqu'un de lourd », dit Hallebarde.",
      trouve: "Il reste six jours avant la mue, le 21 mars."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le soir même, le sol tremble, mais du dehors, cette fois. Quelqu'un arrive : 812,5 tonnes. Une corde en tient cent. Il faudra l'attacher au Clou.",
      demande: "Depuis <code>math</code>, importe <strong>seulement</strong> <code>ceil</code>, puis affiche le nombre de cordes : 812.5 divisé par 100, arrondi vers le haut.",
      reponses: ["from math import ceil\nprint(ceil(812.5 / 100))"],
      faux: [
        { t: "import math\nprint(math.ceil(812.5 / 100))", marche: true, non: "Ça marche, mais toute la boîte est venue, et elle prend de la place. Seulement <code>ceil</code>." },
        { t: "import math\nprint(ceil(812.5 / 100))", non: "Tu as invité la boîte, et tu appelles l'outil tout seul. C'est l'un ou l'autre." },
        { t: "import ceil from math\nprint(ceil(812.5 / 100))", non: "Dans l'autre ordre : d'abord d'où il vient, ensuite ce qu'on prend." },
        { t: "from math import ceil\nprint(812.5 / 100)", non: "Huit cordes et un bout de corde ? Sers-toi de l'outil que tu viens de recevoir." }
      ],
      preuve: { lang: "python", sortie: "9" },
      exige: { motif: "from\\s+math\\s+import\\s+ceil", non: "Ça marche, mais toute la boîte est venue, et elle prend de la place. Seulement <code>ceil</code>." },
      indices: [
        "Deux lignes : l'import, puis l'affichage.",
        "La première dit d'où, puis quoi : <code>from … import …</code>",
        "Dans la seconde, l'outil s'emploie tout seul, sans le nom de sa boîte."
      ],
      reussite: "Neuf cordes. Le visiteur les noue lui-même, avec un sérieux terrible. C'est un golem. Il s'appelle Basalte, et il fait exactement ce qu'on lui dit."
    }
  ],
  fin: "« On m'a importé », explique-t-il au bourgmestre, qui n'avait rien demandé. Il pose une main sur le Clou. « Je peux tirer. » « Attends, dit Hallebarde. On n'a pas demandé à la principale intéressée. » Sous vos pieds, très loin, quelqu'un renifle.",
  acquis: "Tu sais faire venir un module, ou un seul de ses outils, et mesurer un écart entre deux dates.",
  suite: "Elle pleure. Et quand Vipérine pleure, les tuiles glissent, les ponts penchent, et les cloches sonnent toutes seules. On ne peut pas empêcher les choses de tomber. Mais on peut tendre des filets."
};
