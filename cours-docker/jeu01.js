/* Leçon 1 — « L'adresse est à l'intérieur », épisode 1 : tout ce qu'il faut pour marcher ailleurs, image et conteneur, le noyau partagé, dedans ou dehors.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "Une caisse, c'est une caisse",
  decor: "colis-depot",
  decorFin: "colis-rouge",
  debut: "Mardi 1er février. La maison Tout-en-Caisse déménage tout, partout, à dos de dragonne. On t'engage ce matin. Tison est chef de convoi : il a une casquette, et un sifflet. La dragonne s'appelle Plume. Elle pèse soixante tonnes. « Une caisse, c'est une caisse, dit Mme Papillote, la magicienne emballeuse. On la pose, elle marche. »",
  but: "Comprendre ce qui tient dans une caisse, et ce qui doit rester dehors.",
  etapes: [
    {
      type: "toucher",
      recit: "Au Dépôt, la marmite chante du matin au soir. Hier, on l'a livrée au bord d'une route : plus un son. Là-bas, il n'y avait pas le même charbon, ni la bonne louche. « Chez moi, elle marche », dit le vendeur.",
      demande: "Que faut-il mettre dans la caisse, pour qu'elle chante partout ?",
      choix: [
        { t: "La marmite. On trouvera le reste sur place", non: "C'est ce qu'on a fait hier. Le reste, sur place, n'est jamais tout à fait le même." },
        { t: "La marmite, et tout ce qu'il lui faut pour chanter", oui: true },
        { t: "Le Dépôt tout entier, avec les murs", non: "Cela existe, et cela s'appelle une machine virtuelle. Plume préfère ne pas." }
      ],
      indices: [
        "Pourquoi se tait-elle ? Pas à cause d'elle.",
        "Ce qui manque là-bas, il faut l'emporter.",
        "L'emporter, oui, mais rien de plus que nécessaire."
      ],
      reussite: "Le charbon, la louche, et même le petit coup de pied qui la fait démarrer. « Et maintenant, dit Mme Papillote, je peux la poser sur la lune. »",
      trouve: "Un conteneur emporte le programme, et tout ce qu'il lui faut pour tourner."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Tu crois que j'en ai une seule ? » Elle montre l'étagère : des moules, bien rangés, auxquels on ne touche plus. D'un moule, elle tire autant de caisses qu'elle veut. Tison en prend une, pour voir. Il la lâche.",
      demande: "Combien de caisses restent debout ? Et combien de moules ? Écris les deux nombres.",
      montre: ["# un moule : marmite", "# trois caisses : marmite-1, -2 et -3", "# Tison casse marmite-2"],
      reponses: ["2 1"],
      faux: [
        { t: "2 0", non: "Il a cassé une caisse. Le moule, lui, n'a pas quitté l'étagère." },
        { t: "0 1", non: "Les deux autres n'ont rien senti : chacune vit sa vie." },
        { t: "3 1", non: "Il a pourtant bien fait « crac »." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "for n in 1 2 3; do docker run -d --name marmite-$n alpine sleep 60 > /dev/null; done", "@", "docker rm -f marmite-2 > /dev/null", "echo \"$(docker ps -q --filter name=marmite | wc -l) $(docker images -q alpine | sort -u | wc -l)\""] },
      indices: [
        "Casser une caisse, est-ce que cela casse les autres ?",
        "Le moule, c'est l'image. On ne la modifie plus.",
        "Trois moins une. Et un seul moule, qui n'a pas bougé."
      ],
      reussite: "« Ce n'est rien », dit-elle. Elle en tire une quatrième, toute pareille. Tison l'applaudit, pour se faire oublier.",
      trouve: "L'image : le moule, figé. Le conteneur : ce qui en sort, et qui tourne. Une image, mille conteneurs."
    },
    {
      type: "toucher",
      recit: "« Mais alors, dit Tison, dans chaque caisse, il y a toute une petite maison, avec sa chaudière ? » Mme Papillote soupire. Une maison entière, cela pèse, et cela met une heure à chauffer. Ses caisses démarrent en une seconde.",
      demande: "Comment font-elles ?",
      choix: [
        { t: "Elles se servent du noyau de la maison où on les pose", oui: true },
        { t: "Chacune a son propre noyau, en plus petit", non: "Cela, c'est la machine virtuelle : tout un système par caisse. Lourd, et lent." },
        { t: "Elles se passent de noyau", non: "Sans noyau, rien ne parle au matériel. Il en faut un. À qui est-il ?" }
      ],
      indices: [
        "Ce qui est lourd, dans un système, c'est justement ce qu'elles n'emportent pas.",
        "Une chambre meublée n'a pas sa chaudière à elle.",
        "Le noyau est déjà là, sous la caisse."
      ],
      reussite: "Des cloisons, pas des maisons. Chacune croit être seule au monde. En dessous, il n'y a qu'une chaudière. « C'est un peu triste », dit Tison.",
      trouve: "Les conteneurs partagent le noyau de la machine. C'est pour cela qu'ils sont légers."
    },
    {
      type: "ecrire",
      recit: "Dernière leçon, sur l'établi. Quatre choses : la bonne version de Python, le code, le mot de passe de la base, les données des clients. « Dedans, ce qui est pareil partout, dit-elle. Dehors, ce qui change, et ce qui compte. »",
      demande: "Dans l'ordre, une lettre pour chacune : C dans la caisse, D dehors.",
      reponses: ["CCDD"],
      faux: [
        { t: "CCCD", non: "Le mot de passe, dans la caisse ? Tous ceux qui recevront le moule le liront." },
        { t: "CCCC", non: "Le jour où tu changeras de caisse, les données des clients partiront avec l'ancienne." },
        { t: "DCDD", non: "Si Python reste dehors, on retombe sur l'histoire du charbon." }
      ],
      indices: [
        "Lesquelles seraient les mêmes chez tout le monde ?",
        "Un secret change d'une machine à l'autre. Des données, on ne les refait pas.",
        "Deux dedans, deux dehors."
      ],
      reussite: "« Les murs, on en refait tant qu'on veut, dit Mme Papillote. Le reste, il faut le porter soi-même. » Plume, dehors, a tourné la tête."
    }
  ],
  fin: "Il reste une caisse, au fond. Rouge, grande comme une boîte à chaussures. Mme Papillote la tend à Plume, qui la prend comme on prend un œuf. « Celle-là, vous la livrez avant le 22, dit-elle. Le 22, c'est le Grand Ménage. Ce qui n'a pas d'adresse, on l'efface. »",
  acquis: "Tu sais ce qu'est une image, ce qu'est un conteneur, et ce qui n'a rien à faire dedans.",
  suite: "Tison lit l'étiquette. « Ne pas ouvrir avant d'être arrivé. » Il retourne la caisse. « L'adresse est à l'intérieur. » Il relit. « Donc, on l'ouvre pour savoir où aller. — Il faut être arrivé. — Où ? — C'est dans la caisse. » Plume se met en route. Elle boite un peu."
};
