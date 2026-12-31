/* Leçon 1 — « Les Presque », épisode 1 : ce qu'est un bug, pourquoi il se cache, et ce qu'il coûte.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Vingt et une pièces",
  decor: "port-26",
  decorFin: "port-24",
  debut: "Vous arrivez à Reste-Là par le dernier bac. Un petit port, au bord d'un lac si lisse qu'on y voit les maisons deux fois. Vous louez une barque, pour sept jours. « Vingt et une pièces », dit le passeur. Derrière vous, quelqu'un allume une lampe. « Tiens, dit une voix. Encore un. »",
  but: "Démasque le passeur.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Sur le quai, une pancarte : trois pièces par jour les cinq premiers jours, deux pièces ensuite. L'inspectrice Preuve porte un ciré jaune. Elle a noté comment raisonne ce passeur-là.",
      demande: "Combien réclame-t-il pour 7 jours ?",
      montre: ["def prix_barque(jours):", "    if jours <= 5:", "        return jours * 3", "    return jours * 3", "", "print(prix_barque(7))"],
      reponses: ["21"],
      faux: [
        { t: "19", non: "C'est ce que dit la pancarte. Suis les lignes, pas la pancarte." },
        { t: "15", non: "C'est le prix de cinq jours. Il en faut sept." },
        { t: "14", non: "Ce serait deux pièces par jour. Relis la dernière ligne de la fonction." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Sept est plus grand que cinq : on saute la première réponse.",
        "On arrive à la dernière ligne de la fonction.",
        "Sept fois trois."
      ],
      reussite: "La pancarte dit 19. « Le vrai passeur sait compter, dit Preuve. Celui-ci est presque lui. » Elle ne dit pas un voleur, ni un menteur. Elle dit : un Presque.",
      trouve: "Un bug : ce que le programme fait n'est pas ce qu'il devrait faire."
    },
    {
      type: "toucher", code: true,
      recit: "Il loue des barques depuis des semaines, et personne n'a rien vu. Il faut dire qu'ici, on part surtout pour le week-end.",
      demande: "Pour quelle durée ne remarque-t-on rien ?",
      montre: ["jours = @"],
      choix: [
        { t: "10", non: "Il réclamerait 30 pièces au lieu de 25. On s'en apercevrait." },
        { t: "6", non: "18 au lieu de 17. Une seule pièce, mais une pièce quand même." },
        { t: "3", oui: true },
        { t: "7", non: "C'est justement ta durée à toi." }
      ],
      preuve: { lang: "python", sortie: "la bonne somme", dans: ["def vrai(jours): return jours * 3 if jours <= 5 else 15 + (jours - 5) * 2", "def presque(jours): return jours * 3", "@", "print(\"la bonne somme\" if vrai(jours) == presque(jours) else \"trahi\")"] },
      indices: [
        "Il ne se trompe que sur la partie à deux pièces.",
        "Elle commence le sixième jour.",
        "Cherche une durée de cinq jours ou moins."
      ],
      reussite: "Neuf pièces, comme sur la pancarte. C'est ainsi qu'un Presque s'installe : il est juste presque tout le temps.",
      trouve: "Un bug peut rester longtemps caché. Il faut lui poser la bonne question."
    },
    {
      type: "toucher",
      recit: "« Le premier, raconte Preuve, c'était le maire. On l'a trouvé au bout de cent jours. Il avait signé quatre-vingts lois. » Dans sa poche, elle garde une petite liste : 1, 10, 50, 100.",
      demande: "Quand un bug coûte-t-il le moins cher ?",
      choix: [
        { t: "Quand un client le signale : il nous fait gagner du temps", non: "Il faut le rembourser, s'excuser, chercher, corriger, relivrer. C'est là que cela coûte cent." },
        { t: "Le jour même, pendant qu'on écrit la ligne", oui: true },
        { t: "Toujours pareil : il n'y a qu'une ligne à changer", non: "Une ligne, oui. Encore faut-il la retrouver, des mois après." }
      ],
      indices: [
        "À quel moment se souvient-on encore de tout ?",
        "Pense aux quatre-vingts lois.",
        "Le plus tôt possible."
      ],
      reussite: "Un, le jour même. Dix, une semaine après. Cent, quand tout le monde s'en sert. « Alors autant commencer tout de suite », dit Tison, qui recule derrière toi.",
      trouve: "Plus on trouve un bug tard, plus il coûte : 1, 10, 50, 100."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« À toi, dit Preuve tout bas. Moi, il me connaît. » Le passeur enroule une corde. Il a l'air parfaitement tranquille. Ils ont toujours l'air tranquille.",
      demande: "Choisis toi-même une durée qui le trahit.",
      montre: ["jours = @"],
      reponses: ["6", "8", "30"],
      faux: [
        { t: "5", non: "Cinq jours, quinze pièces, des deux côtés. C'est la dernière durée où il est juste." },
        { t: "3", non: "Neuf pièces. Il sourit. Il connaît celle-là." },
        { t: "1", non: "Une journée : trois pièces. Rien à redire." }
      ],
      preuve: { lang: "python", sortie: "deux prix différents", dans: ["def vrai(jours): return jours * 3 if jours <= 5 else 15 + (jours - 5) * 2", "def presque(jours): return jours * 3", "@", "print(\"le même prix\" if vrai(jours) == presque(jours) else \"deux prix différents\")"] },
      indices: [
        "La pancarte change de règle après cinq jours.",
        "En dessous, il est irréprochable.",
        "N'importe quel nombre plus grand que cinq."
      ],
      reussite: "Il répond aussitôt, avec un grand sourire. Preuve lève la lampe. La lampe est rouge. « Ah », dit le passeur, très poliment."
    }
  ],
  fin: "Il n'a pas couru. Il n'a pas crié. Il a posé sa corde, et s'est mis à couler, doucement, par le bas. À la place du passeur, il y a une flaque. Elle glisse entre les planches du quai, et retourne au lac. « C'est le onzième », dit Preuve.",
  acquis: "Tu sais ce qu'est un bug, pourquoi il se cache, et pourquoi on le cherche tôt.",
  suite: "Le soir tombe. Aux fenêtres, des lumières, et devant chaque lumière, quelqu'un. Des gens, ou presque. « On ne peut pas leur demander n'importe quoi, dit Preuve. Il faut une méthode : préparer, demander, comparer. On commence demain. Par le pain. »"
};
