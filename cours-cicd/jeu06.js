/* Leçon 6 — « On livre demain », épisode 6 : un commentaire utile, la ligne qui oublie zéro, ce qu'on regarde d'abord, le test qui le prouve.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Vous êtes combien ?",
  decor: "demain-relire",
  decorFin: "demain-question",
  avant: "Il y a maintenant quatre règles au mur. La troisième dit : « On relit à deux. » Le voisin du dessus, lui, part de plus en plus tôt.",
  debut: "Dimanche soir. On ne met plus rien dans demain sans que quelqu'un d'autre l'ait lu. Cela s'appelle une <em>pull request</em> : « voilà ma branche, dis-moi ce que tu en penses ». Ce soir, on relit les pluies de Tison. C'est du Python. Il a mis une cravate.",
  but: "Relire le travail d'un autre, et l'aider à être juste.",
  etapes: [
    {
      type: "toucher",
      recit: "Il a oublié de dire ce qui se passe quand deux nuages arrivent en même temps. Tu l'as vu. Mlle Virgule aussi. Elle a déjà le stylo en l'air.",
      demande: "Quel commentaire laisser ?",
      choix: [
        { t: "« C'est faux. »", non: "Où ? Pourquoi ? Il va relire deux cents lignes en se demandant laquelle." },
        { t: "« Tu oublies toujours les cas bizarres. »", non: "On relit la pluie. On ne relit pas Tison." },
        { t: "« Que se passe-t-il si deux nuages arrivent ensemble ? Un test nous rassurerait. »", oui: true },
        { t: "« Moi, j'aurais mis les guillemets comme ça. »", non: "Une machine s'occupera des guillemets. Garde ta voix pour la pluie." }
      ],
      indices: [
        "On parle du code. Jamais de la personne.",
        "Une bonne remarque dit ce qui inquiète, et ce qu'on pourrait faire.",
        "Une question ouverte laisse la porte ouverte."
      ],
      reussite: "Tison relit la question. « Ah oui, dit-il. Tiens. » Il ne s'est même pas vexé. Il desserre un peu sa cravate.",
      trouve: "Un bon commentaire parle du code, dit pourquoi, et propose quelque chose."
    },
    {
      type: "toucher", code: true,
      recit: "« Combien d'heures entre deux averses ? » Il suffit de partager la journée. Avec trois averses, cela marche. Avec douze aussi. Il y a pourtant un jour où tout le ciel tomberait en panne.",
      demande: "Touche la ligne qui n'a pas pensé à un jour sans pluie.",
      montre: ["def pause(averses):", "    heures = 24", "    ecart = heures / averses", "    return ecart"],
      choix: [
        { t: "def pause(averses):", non: "Un nom clair, une seule question. Très bien." },
        { t: "    heures = 24", non: "Il y a vingt-quatre heures dans un jour. C'est l'une des rares choses dont on soit sûr, ici." },
        { t: "    ecart = heures / averses", oui: true },
        { t: "    return ecart", non: "Elle rend ce qu'on lui a donné. L'ennui vient d'avant." }
      ],
      preuve: { lang: "python", corrige: "    ecart = heures / averses if averses else heures", dans: ["@", "for n in 3, 12, 0:", "    print(n, \"averses :\", pause(n))"], sortie: "3 averses : 8.0\n12 averses : 2.0\n0 averses : 24" },
      indices: [
        "Un jour sans pluie, combien y a-t-il d'averses ?",
        "Que ne peut-on jamais faire avec zéro ?",
        "Cherche la barre de division."
      ],
      reussite: "« Un jour sans pluie ? dit Tison. Ça existe ? » M. Hier dit que cela s'est vu. En 1976. « C'était mieux. »",
      trouve: "En relisant, on cherche les bords : zéro, vide, deux à la fois."
    },
    {
      type: "ordonner",
      recit: "Mlle Virgule voudrait commencer par les espaces. Mme Matin pose une main sur la sienne. « On n'a que dix minutes d'attention. Il faut les dépenser au bon endroit. »",
      demande: "Range ce qu'on regarde, du plus important au moins important.",
      morceaux: ["Est-ce que cela fait ce que c'est censé faire ?", "Est-ce que cela suit nos règles ?", "Que se passe-t-il à zéro, à vide, à deux en même temps ?", "Est-ce que cela se lit facilement ?"],
      intrus: [
        { t: "Les guillemets sont-ils simples ou doubles ?", non: "Une machine le fera, et elle ne se fatigue pas. Ce n'est pas une question pour nous." }
      ],
      indices: [
        "Un code très joli qui fait autre chose ne sert à rien.",
        "Le juste d'abord, puis les règles, puis les bords.",
        "La lisibilité vient en dernier. Et le style n'y est même pas."
      ],
      reussite: "« Et mes espaces ? » dit Mlle Virgule. On lui promet une machine, vendredi. Elle range son stylo, et recompte les étoiles pour se calmer.",
      trouve: "Le juste, les règles, les bords, la clarté. Le style, on le laisse à une machine."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tison a corrigé : un jour sans pluie, <code>pause</code> rend les vingt-quatre heures. « Et comment on sait que ça tiendra ? » demande Rosée. On l'écrit. Un petit test, pour ce jour-là, et pour toujours.",
      demande: "Complète : affirme que, pour zéro averse, <code>pause</code> rend 24.",
      montre: ["def test_un_jour_sans_pluie():", "    @"],
      reponses: ["assert pause(0) == 24"],
      faux: [
        { t: "pause(0) == 24", non: "Tu poses la question, et tu n'attends pas la réponse. Ce test dira toujours oui." },
        { t: "assert pause(1) == 24", non: "C'est vrai. Mais ce jour-là, il pleut une fois." },
        { t: "assert pause(0) == 0", non: "S'il ne pleut pas, on n'attend pas zéro heure. On attend toute la journée." }
      ],
      preuve: { lang: "python", dans: ["def pause(averses):", "    return 24 / averses if averses else 24", "@", "essayer(\"la pluie de Tison\", pause=pause)", "essayer(\"un ciel qui oublie zéro\", pause=lambda averses: 24 / averses if averses else 0)", "essayer(\"un ciel qui compte une averse de trop\", pause=lambda averses: 24 / (averses or 2))"], sortie: "la pluie de Tison : vert\nun ciel qui oublie zéro : rouge\nun ciel qui compte une averse de trop : rouge" },
      indices: [
        "Un test affirme quelque chose. Il y a un mot pour cela.",
        "<code>assert</code>, ce qu'on calcule, deux signes égal, ce qu'on attend.",
        "On calcule <code>pause</code> pour zéro."
      ],
      reussite: "Vert. Tison enlève sa cravate, et la met autour du cou d'un coq. « Approuvé », dit Mme Matin. On fusionne. Demain, il pleuvra juste ce qu'il faut."
    }
  ],
  fin: "« Et si on faisait pareil pour le 14 ? dit Rosée. Une vraie demande. Avec une explication. » On écrit : « Quoi : un jour normal. Pourquoi : parce que les gens en auront besoin. » On la glisse dans la boîte. Le lendemain soir, elle est revenue. « Non », à l'encre jaune. Et, dans la marge, une question.",
  acquis: "Tu sais relire un code : le juste d'abord, les bords ensuite, et un test pour s'en souvenir.",
  suite: "« Vous êtes combien ? » Il y a un long silence. « Pourquoi veut-il savoir ça ? » dit Mlle Virgule. S'il n'y a plus rien après le 14, on n'aura plus besoin de personne. Mme Matin répond, d'une belle écriture : « Soixante-six. » Sa main tremble un tout petit peu."
};
