/* Leçon 4 — « Ça vient d'en haut », épisode 4 : une association plutôt qu'une copie, l'arité, une propriété portée, le verbe dans sa bulle.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "Un centaure à mi-temps",
  decor: "cases-centaure",
  decorFin: "cases-galop",
  avant: "Chaque créature a son numéro. La tartine de Tison est tombée dans l'escalier, et on ne l'a pas entendue arriver.",
  debut: "Samedi. Le Centaure du troisième est à mi-temps : une moitié de lui travaille, l'autre voudrait sortir. Sur ses fiches, il note tout au même endroit. Le troll, son pont, le nom du pont, la rivière sous le pont. « C'est plus simple », dit-il. Ses fiches font trois mètres.",
  but: "Relier deux choses, au lieu de recopier l'une dans l'autre.",
  etapes: [
    {
      type: "toucher",
      recit: "Vingt gnomes viennent du même village. Sur vingt fiches, il a donc écrit vingt fois : <em>Bise, huit cents mètres, sous la neige</em>. Hier, Bise a changé de nom. Dix-neuf fiches corrigées. La vingtième est tombée derrière un meuble.",
      demande: "Comment ne plus jamais recopier Bise ?",
      choix: [
        { t: "Relire les vingt fiches deux fois", non: "Il y a de la place pour une deuxième, derrière ce meuble." },
        { t: "Une entité <code>VILLAGE</code>, et un lien entre chaque créature et le sien", oui: true },
        { t: "Garder la propriété, mais écrire plus petit", non: "Vingt petites erreurs, au lieu de vingt grandes." },
        { t: "Interdire aux villages de changer de nom", non: "On a posé la question à Bise. La réponse n'était pas polie." }
      ],
      indices: [
        "Si la même valeur se recopie partout, c'est qu'elle a sa propre vie.",
        "Bise est une chose dont on retient des informations. Cela s'appelle comment ?",
        "On l'écrit une seule fois, chez elle. Et l'on tire des traits."
      ],
      reussite: "Une seule fiche pour Bise, et vingt traits qui y mènent. Le Centaure pousse le meuble. Derrière, il y a la vingtième fiche. Et un fer à cheval. « Ah », dit-il.",
      trouve: "Une information qui renvoie à une autre entité : c'est une association, pas une propriété."
    },
    {
      type: "ecrire",
      recit: "Maintenant, il tire des traits entre n'importe quoi. Cela l'amuse beaucoup. « Et celui-là, ça relie combien de sortes de choses ? »",
      demande: "Pour chaque lien : B s'il est binaire, T s'il est ternaire, R s'il est réflexif.",
      montre: ["# 1  un troll garde un pont", "# 2  une fée est la marraine", "#    d'une autre fée", "# 3  une sorcière vend un balai", "#    à un mage", "# 4  un nuage habite un village"],
      reponses: ["BRTB", "B R T B", "B, R, T, B"],
      faux: [
        { t: "BBTB", non: "Deux personnes, oui, mais deux fées : c'est la même entité, aux deux bouts du trait." },
        { t: "BRBB", non: "La sorcière, le balai, le mage. Enlève n'importe lequel : il n'y a plus de vente." }
      ],
      preuve: { lang: "python", dans: ["import re", "liens = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"RBT\"[len(set(re.findall(r\"\\bune? (?:autre )?(\\w+)\", l))) - 1] for l in liens))"], sortie: "BRTB" },
      indices: [
        "Compte les entités différentes, pas les personnes.",
        "Réflexive : l'entité est reliée à elle-même.",
        "Ternaire : il faut les trois à la fois, sinon rien ne s'est passé."
      ],
      reussite: "« Et dans les bulles, tu as mis quoi, comme verbes ? » Le Centaure regarde ailleurs. Dans toutes les bulles, il avait écrit « truc ».",
      trouve: "Binaire : deux entités. Ternaire : trois. Réflexive : une entité reliée à elle-même."
    },
    {
      type: "toucher",
      recit: "Le troll au billet 7 garde le pont du Loup, depuis un mardi. Depuis <em>ce</em> mardi-là, il ne l'a quitté des yeux que pour venir faire la file. « Et ce mardi, dit le Centaure, je le mets où ? »",
      demande: "À qui appartient cette date ?",
      choix: [
        { t: "À <code>CREATURE</code>", non: "S'il garde un second pont, un jeudi, cela fait deux dates pour une seule place." },
        { t: "À <code>PONT</code>", non: "Le pont a eu d'autres gardiens, avant. Il a un passé." },
        { t: "À l'association <code>GARDER</code>", oui: true },
        { t: "À la marge de la fiche", non: "C'est là qu'on a perdu la dernière." }
      ],
      indices: [
        "Sans le pont, cette date ne veut rien dire. Sans le troll non plus.",
        "Elle ne décrit ni l'un, ni l'autre.",
        "Elle décrit ce qu'il y a entre eux."
      ],
      reussite: "Elle n'est ni à l'un, ni à l'autre : elle est à leur histoire. On l'écrit dans la bulle, sous le verbe. En bas, le troll regarde ses pieds. « C'était un beau mardi », dit-il.",
      trouve: "Ce qui dépend du lien lui-même se range sur l'association : elle le porte."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On recommence une fiche de trois mètres, en une seule ligne. Une entité, un verbe dans sa bulle, une autre entité. Deux traits. Le Centaure a posé ses deux sabots de devant sur la table, pour mieux voir.",
      demande: "Écris l'association : une créature garde un pont. Le verbe se met à l'infinitif. Pas de cardinalités pour l'instant.",
      reponses: ["CREATURE --( GARDER )-- PONT", "PONT --( GARDER )-- CREATURE"],
      faux: [
        { t: "CREATURE --( GARDE )-- PONT", non: "À l'infinitif : le verbe se lit dans les deux sens, « garde », « est gardé par »." },
        { t: "CREATURE( GARDER, PONT )", non: "Cela, c'est une entité et ses deux propriétés. Il manque les traits." },
        { t: "TROLL --( GARDER )-- PONT", non: "Et le griffon du pont de pierre ? L'entité, c'est toute la famille : <code>CREATURE</code>." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "le troll 7 garde le pont du Loup", dans: "GARDER", CREATURE: 7, PONT: "du Loup" },
        { dit: "le griffon 31 garde le pont de pierre", dans: "GARDER", CREATURE: 31, PONT: "de pierre" },
        { dit: "le troll 7 garde aussi le pont de pierre", dans: "GARDER", CREATURE: 7, PONT: "de pierre" }
      ] },
      indices: [
        "Trois mots en majuscules, et celui du milieu est un verbe.",
        "Le verbe est dans une bulle : des parenthèses.",
        "De chaque côté de la bulle, un trait, fait de tirets."
      ],
      reussite: "Une ligne, au lieu de trois mètres. « Et ça se lit à l'envers ! dit le Centaure. Un pont est gardé par une créature ! » Pour une fois, ses deux moitiés sont d'accord."
    }
  ],
  fin: "À midi pile, il s'en va, au milieu d'une phrase. Mi-temps. Par la fenêtre, on le voit faire le tour de la file au petit galop, et saluer tout le monde. La vieille dame lui tend un trognon de pomme. Il le mange dans sa main, très droit.",
  acquis: "Tu sais relier deux entités par un verbe, et dire ce que le lien porte.",
  suite: "« Un troll garde un pont, relis-tu. Un seul ? Et s'il n'en a pas ? Et s'il en a douze ? » Le trait ne le dit pas. Au quatrième, il y a une réunion là-dessus. Elle dure depuis onze ans. On entend sept voix, qui se coupent la parole."
};
