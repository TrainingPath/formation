/* Leçon 15 — « Ça vient d'en haut », épisode 15 : on descend au MLD, les trois règles de passage, de quel côté va la clé, un petit modèle traduit.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "On descend",
  decor: "cases-treize",
  decorFin: "cases-petales",
  avant: "Au-dessus du treizième étage, il y a le rez-de-chaussée. On a ouvert la dernière porte, et c'était celle de ton bureau.",
  debut: "Mercredi. Ils sont tous dans ton petit bureau, treize chefs, qui se regardent. « Alors, qui a donné l'ordre ? — Moi, je l'ai reçu de la Sphinge, dit la Licorne. — Et moi, du Centaure. — Et moi, de l'Hydre… » Cela fait le tour. Cela revient à la Licorne. « C'est moi ? » dit-elle.",
  but: "Passer du sens aux tables, sans rien inventer.",
  etapes: [
    {
      type: "toucher",
      recit: "Personne ne l'a donné : il tourne. « Un ordre est un ordre, dit M. Point. Mardi, minuit. » À la fenêtre, la vieille dame passe la tête. « Et votre Méthode, elle dit quoi ? » Tout le monde lève les yeux vers le cadre.",
      demande: "Que fait-on, maintenant que le MCD est juste ?",
      choix: [
        { t: "On remonte demander", non: "À qui ? On vient de faire le tour." },
        { t: "On refait le MCD, en plus joli", non: "Il est déjà joli. Et il y a quatre cent douze créatures sous la pluie." },
        { t: "On attend mardi", non: "M. Point trouve l'idée excellente. C'est bien ce qui t'inquiète." },
        { t: "On descend d'un niveau : le MLD", oui: true }
      ],
      indices: [
        "La première ligne du cadre dit un verbe. Toute la tour a toujours fait le contraire.",
        "Après le sens, il y a l'organisation.",
        "MCD, puis…"
      ],
      reussite: "On <em>descend</em>. C'était écrit depuis le début, au rez-de-chaussée, et toute la tour montait. Treize chefs s'assoient par terre. Il n'y a qu'une chaise : celle du poste n° 1.",
      trouve: "Un MCD juste donne un MLD par des règles. On traduit, on n'invente plus."
    },
    {
      type: "ecrire",
      recit: "Trois règles, dans le cadre. On s'y met à quatorze. Le Kraken écrit huit lignes à la fois. Le Cyclope contrôle, d'un œil. L'Hydre ne vote pas. C'est difficile, pour elle.",
      demande: "Que devient chaque ligne ? T, une table ; C, une clé étrangère ; A, une table d'association.",
      montre: ["# 1", "CREATURE( #billet, nom )", "# 2", "CREATURE 0,n --( SIGNER )-- 1,n PETITION", "# 3", "CREATURE 1,1 --( VENIR )-- 0,n VILLAGE", "# 4", "TENTE( #idTente, couleur )"],
      reponses: ["TACT", "T A C T", "T, A, C, T"],
      faux: [
        { t: "TAAT", non: "La troisième a un maxi à 1 : pas besoin d'une table de plus." },
        { t: "TCCT", non: "La deuxième : plusieurs pétitions, plusieurs signatures. Où mettrait-on la clé ? Il n'y a pas de place pour toutes." }
      ],
      preuve: { lang: "python", dans: ["import re", "def devient(l):", "    maxi = re.findall(r\"[01],([1n])\", l)", "    return \"T\" if not maxi else \"A\" if maxi == [\"n\", \"n\"] else \"C\"", "print(\"\".join(devient(l) for l in \"\"\"", "@", "\"\"\".strip().split(\"\\n\") if l[0] != \"#\"))"], sortie: "TACT" },
      indices: [
        "Un rectangle devient toujours une table.",
        "Pour les liens, comme le Cyclope : regarde les deux maxi.",
        "n et n : une table d'association. 1 et n : une clé étrangère."
      ],
      reussite: "« Suivant ! » dit le Cyclope. Plus personne ne demande ce qu'en pense son chef. On applique une règle, et elle ne vient de personne : elle vient du modèle.",
      trouve: "Entité : une table. 1:N : une clé étrangère. N:M : une table d'association."
    },
    {
      type: "toucher",
      recit: "Une créature vient d'un village. Un village envoie plusieurs créatures. « Donc, on les note chez le village, dit le Centaure. Il y a de la place ! » Il y a de la place pour une.",
      demande: "De quel côté descend la clé étrangère ?",
      choix: [
        { t: "Dans <code>VILLAGE</code> : il retient ses créatures", non: "Laquelle ? Bise a une seule case, et vingt gnomes." },
        { t: "Dans <code>CREATURE</code> : chacune retient son village", oui: true },
        { t: "Dans les deux, pour être sûr", non: "Et le jour où elles se contredisent, tu crois laquelle ?" },
        { t: "Dans une table de plus", non: "C'est pour les N:M. Ici, l'un des deux maxi est à 1." }
      ],
      indices: [
        "Qui n'a qu'une seule chose à retenir ?",
        "Une case ne contient qu'une valeur.",
        "La clé va du côté où il y en a plusieurs."
      ],
      reussite: "Vingt gnomes, vingt fois le numéro de Bise, un par ligne. Chacun retient le sien, et Bise n'a rien à retenir. Elle dort sous la neige, comme avant.",
      trouve: "1:N : la clé descend du côté « plusieurs ». Chacun y retient son unique partenaire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le Cyclope a déjà traduit les villages et les pétitions. Il reste les deux plus délicates : celle qui reçoit une clé, et celle qui naît d'un verbe.",
      demande: "Ajoute <code>CREATURE</code>, avec <code>billet</code> et <code>nom</code>, puis <code>SIGNER</code>. Chaque clé étrangère avec sa flèche.",
      montre: ["// CREATURE 1,1 --( VENIR )-- 0,n VILLAGE", "// CREATURE 0,n --( SIGNER: jour )-- 1,n PETITION", "VILLAGE( #idVillage, altitude )", "PETITION( #idPetition, titre )", "@"],
      reponses: ["CREATURE( #billet, nom, #idVillage -> VILLAGE )\nSIGNER( #billet -> CREATURE, #idPetition -> PETITION, jour )", "CREATURE( #billet, nom, #idVillage )\nidVillage -> VILLAGE\nSIGNER( #billet, #idPetition, jour )\nbillet -> CREATURE, idPetition -> PETITION"],
      faux: [
        { t: "CREATURE( #billet, nom )\nSIGNER( #billet -> CREATURE, #idPetition -> PETITION, jour )", non: "Et le village ? Il a une flèche à faire descendre, dans <code>CREATURE</code>." },
        { t: "CREATURE( #billet, nom, #idVillage -> VILLAGE )\nSIGNER( #billet -> CREATURE, #idPetition -> PETITION )", non: "Le verbe portait quelque chose. Il l'a laissé en haut." },
        { t: "CREATURE( #billet, nom, #idVillage -> VILLAGE, #idPetition -> PETITION )", non: "Une seule pétition par créature. Flamberge est au désespoir." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "le village 1, Vaux", dans: "VILLAGE", idVillage: 1, altitude: 200 },
        { dit: "la pétition 5, « Plus de tentes »", dans: "PETITION", idPetition: 5, titre: "Plus de tentes" },
        { dit: "billet 3, Flamberge, du village 1", dans: "CREATURE", billet: 3, nom: "Flamberge", idVillage: 1 },
        { dit: "billet 8, Gaspard, du village 99", dans: "CREATURE", billet: 8, nom: "Gaspard", idVillage: 99, non: true },
        { dit: "Flamberge signe la 5, lundi", dans: "SIGNER", billet: 3, idPetition: 5, jour: "lundi" },
        { dit: "Flamberge signe encore la 5, mardi", dans: "SIGNER", billet: 3, idPetition: 5, jour: "mardi", non: true },
        { dit: "Flamberge signe la 99, qui n'existe pas", dans: "SIGNER", billet: 3, idPetition: 99, jour: "mardi", non: true },
        { dit: "un inconnu, billet 777, signe la 5", dans: "SIGNER", billet: 777, idPetition: 5, jour: "mardi", non: true }
      ] },
      indices: [
        "Les deux liens, en haut, sont écrits après <code>//</code>. Le premier donne une clé, le second une table.",
        "Dans <code>CREATURE</code>, la clé étrangère se met à la fin.",
        "<code>SIGNER</code> : les deux clés, chacune avec sa flèche, puis ce que le verbe portait."
      ],
      reussite: "Quatre tables, qui se donnent la main. « Et personne n'a rien inventé ? » demande la Sirène. Personne. Elle écoute encore un peu, l'oreille contre la feuille. Rien ne sonne."
    }
  ],
  fin: "On travaille tard, la fenêtre ouverte. Des pétales entrent. « Vous avez un arbre ? — Non. » Dehors, la vieille dame a posé son petit pot sur l'appui. Il est en fleurs. Blanches. Il lui en manque beaucoup. En bas de cette tour, on est aussi tout en haut.",
  acquis: "Tu sais traduire un MCD en tables : trois règles, et pas une idée de plus.",
  suite: "Il se met à pleuvoir. « Faites-la entrer », dis-tu. À la porte, la gargouille n'a pas bougé depuis trente ans. « Votre billet ? — Le 1. — Votre chef ? — Je n'en ai pas », dit la vieille dame. La gargouille secoue la tête. « Case obligatoire. »"
};
