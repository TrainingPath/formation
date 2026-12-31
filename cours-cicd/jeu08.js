/* Leçon 8 — « On livre demain », épisode 8 : la chaîne s'arrête au premier rouge, elle ne sait que ce qu'on lui a appris, le contrôle minimal, le contrat.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Le jour des restes",
  decor: "demain-restes",
  decorFin: "demain-rang",
  avant: "Lundi, vingt-trois heures : on avait oublié que l'année a un 29 février. Il restait une heure, et les étagères de M. Hier, pleines de jours usés.",
  debut: "Mardi 29 février, au soir. On lit les rapports du monde, et personne n'ose parler. Le jour a été fait en une heure, avec des restes. Un matin de juillet. Un après-midi de neige. Un tramway qui n'existe plus. Les vaches ont mangé deux fois. « Pourquoi, deux fois ? » dit Mme Matin. Il y avait deux midis.",
  but: "Faire vérifier demain par une chaîne, à chaque changement, au lieu d'y penser quand on y pense.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Et si on se passait tout de main en main ? disent les Secondes, toutes ensemble. La première regarde une chose. Si c'est bon, elle passe à la suivante. Sinon, elle garde. » Tu l'écris, pour voir.",
      demande: "Que lit-on ?",
      montre: ["essais()  { echo \"essais : bons\"; }", "qualite() { echo \"qualité : une étoile de travers\"; return 1; }", "paquet()  { echo \"demain est emballé\"; }", "", "essais && qualite && paquet"],
      reponses: ["essais : bons\nqualité : une étoile de travers"],
      faux: [
        { t: "essais : bons\nqualité : une étoile de travers\ndemain est emballé", non: "La deuxième a gardé demain dans ses mains. La troisième attend encore." },
        { t: "essais : bons", non: "La deuxième a bien parlé, avant de tout arrêter. Elle a même dit pourquoi." }
      ],
      preuve: { lang: "bash", dans: ["@ || true"] },
      indices: [
        "<code>&&</code> veut dire : « et si c'est bon, alors ».",
        "<code>return 1</code>, c'est : « ce n'est pas bon ».",
        "Qui parle, avant que tout s'arrête ?"
      ],
      reussite: "Un jour avec une étoile de travers ne sort pas de l'immeuble. Mlle Virgule embrasse la deuxième Seconde sur le bonnet.",
      trouve: "Une chaîne s'arrête au premier maillon rouge. Ce qui suit n'est même pas essayé."
    },
    {
      type: "toucher",
      recit: "On fait passer le 29 février dans la chaîne, pour rire. Les essais sont bons. Les étoiles sont droites. Tout est vert. Et il y a deux midis dedans, gros comme des maisons.",
      demande: "Pourquoi la chaîne n'a-t-elle rien vu ?",
      choix: [
        { t: "Parce qu'elle est fatiguée", non: "C'est justement ce qu'une chaîne n'est jamais. Pas comme nous, hier, à vingt-trois heures." },
        { t: "Parce qu'il faut la lancer deux fois, une par midi", non: "Elle dirait deux fois « tout va bien », avec le même sourire." },
        { t: "Parce que personne ne lui a appris à compter les midis", oui: true }
      ],
      indices: [
        "Que fait la chaîne, exactement ? Elle lance ce qu'on a écrit.",
        "Y a-t-il un essai qui parle des midis ?",
        "Elle ne devine rien. Elle répète."
      ],
      reussite: "On écrit l'essai tout de suite : « Il y a un midi, et un seul. » Cela tient en une ligne. Il a fallu deux midis pour y penser.",
      trouve: "Une chaîne de contrôle ne crée pas la qualité : elle lance les essais que quelqu'un a écrits."
    },
    {
      type: "toucher",
      recit: "Une fois demain emballé, il reste un doute. Et si le tube fermait mal ? Tout relire prendrait la nuit. On veut un contrôle tout petit : celui qu'on appelle, dans les livres, un <em>smoke test</em>.",
      demande: "Lequel est-ce ?",
      choix: [
        { t: "On déroule tout demain, heure par heure, et l'on prend des notes", non: "Il serait déjà après-demain." },
        { t: "On en déroule un bout, pour voir s'il s'ouvre", oui: true },
        { t: "On compte les midis encore une fois", non: "Les essais l'ont fait. Ici, on ne juge plus le jour : on juge le paquet." },
        { t: "On souffle de la fumée dessus", non: "Tison repose sa pipe. Il n'a même pas de pipe." }
      ],
      indices: [
        "On allume, et l'on regarde s'il en sort de la fumée. C'est tout.",
        "La question est : « est-ce que ça s'ouvre ? »",
        "Quelques secondes. Pas davantage."
      ],
      reussite: "Un petit bout, et l'on referme. S'il ne s'ouvre pas ici, il ne se serait pas ouvert là-bas.",
      trouve: "Un <em>smoke test</em> ne dit pas si c'est bien. Il dit seulement si ça démarre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Mme Matin veut un contrat, en une ligne, que tout le monde puisse lire. À chaque changement : les essais (<code>python manage.py test</code>), puis la qualité (<code>ruff check .</code>), puis l'emballage (<code>docker build -t demain .</code>). Au premier rouge, on s'arrête.",
      demande: "Écris-le, sur une seule ligne.",
      reponses: ["python manage.py test && ruff check . && docker build -t demain ."],
      exige: { motif: "&&[^;\\n]+&&", non: "Le point-virgule s'en moque : rouge ou vert, il continue. On emballerait deux midis." },
      faux: [
        { t: "python manage.py test; ruff check .; docker build -t demain .", non: "Le point-virgule s'en moque : rouge ou vert, il continue. On emballerait deux midis." },
        { t: "docker build -t demain . && python manage.py test && ruff check .", non: "On emballe avant d'avoir regardé dedans. C'est ce qu'on a fait hier." },
        { t: "python manage.py test || ruff check . || docker build -t demain .", non: "Ces deux barres veulent dire « sinon ». On n'irait plus loin que si tout va mal." }
      ],
      preuve: { lang: "bash", dans: ["dit() { echo -n \"$1 \"; [ \"$casse\" != \"$1\" ]; }", "python() { [ \"$*\" = \"manage.py test\" ] && dit essais; }", "ruff() { [ \"$*\" = \"check .\" ] && dit qualité; }", "docker() { [ \"$*\" = \"build -t demain .\" ] && dit paquet; }", "contrat() {", "@", "}", "for casse in rien essais qualité; do echo \"$casse cassé : $(contrat)\"; done"], sortie: "rien cassé : essais qualité paquet \nessais cassé : essais \nqualité cassé : essais qualité " },
      indices: [
        "Trois commandes, et entre elles, ce que se disent les Secondes.",
        "« Et si c'est bon, alors » s'écrit avec deux signes.",
        "<code>&&</code>, deux fois."
      ],
      reussite: "Une ligne. On la colle au mur, à la place qui restait. « Rouge, on ne livre pas. » Il n'y aura plus jamais deux midis. Ou alors, on l'aura fait exprès."
    }
  ],
  fin: "Les soixante Secondes se mettent en rang, du hall jusqu'à la cave. Elles se tiennent par la main. Chacune saura une seule chose, et la saura très bien. « Demain, on commence », dit Mme Matin. Et puis : « Rosée, tu devrais dormir. — Je n'ai pas dormi, hier non plus », dit Rosée.",
  acquis: "Tu sais pourquoi une machine doit vérifier à chaque changement, et ce qu'elle ne pourra jamais deviner.",
  suite: "« J'ai entendu le voisin, dit-elle. Il est rentré à midi. Il soufflait très fort. Et il est reparti tout de suite, en courant. Et il est revenu. » Elle compte sur ses doigts. « C'est drôle. D'habitude, à midi, il n'est pas là. »"
};
