/* Leçon 5 — « Ça vient d'en haut », épisode 5 : lire une cardinalité, le mini et le maxi, les deux pattes d'une association.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "Une réunion de onze ans",
  decor: "cases-hydre",
  decorFin: "cases-pas",
  avant: "On sait relier deux entités par un verbe. Reste à savoir combien de fois.",
  debut: "Dimanche. Quatrième étage, salle de réunion. L'Hydre a sept têtes, et une seule chaise. Elle est en réunion avec elle-même depuis onze ans. À l'ordre du jour : « Un, ou plusieurs ? » Quatre têtes disent un. Deux disent plusieurs. La septième dort, et vote.",
  but: "Dire combien de fois : au moins, et au plus.",
  etapes: [
    {
      type: "toucher",
      recit: "Au tableau, un petit dessin : <code>CREATURE 0,1 --( GARDER )-- 1,1 PONT</code>. Sept têtes le lisent de sept façons. Toi, tu poses le doigt sur <code>PONT</code>, et tu avances vers le verbe.",
      demande: "Que lit-on, en partant de là ?",
      choix: [
        { t: "Un pont est gardé par exactement une créature", oui: true },
        { t: "Un pont garde exactement une créature", non: "Ce serait un pont-levis. Et une prison." },
        { t: "Une créature garde au plus un pont", non: "C'est vrai aussi. Mais ton doigt était sur l'autre patte." },
        { t: "Un pont peut n'avoir personne", non: "Le premier signe est un 1 : c'est obligatoire. Le pont y tient." }
      ],
      indices: [
        "On lit la patte où l'on a mis le doigt, pas celle d'en face.",
        "Le premier signe dit « au moins ». Le second, « au plus ».",
        "Au moins un, au plus un : cela fait combien ?"
      ],
      reussite: "Une seule question, toujours la même : pour <em>un</em> pont, combien de fois ? Quatre têtes applaudissent. Avec quoi, on ne sait pas.",
      trouve: "On part d'une seule occurrence : combien de fois, au moins et au plus ?"
    },
    {
      type: "ecrire",
      recit: "« Et les parapluies ? » demande une tête. Dans la file, certains n'en ont pas. Une sorcière en a trois. Un nuage en a un, mais il ne s'en sert jamais.",
      demande: "Une créature possède des parapluies : quelle est la cardinalité, côté <code>CREATURE</code> ?",
      reponses: ["0,n", "0, n"],
      faux: [
        { t: "1,n", non: "Tout le monde en aurait donc au moins un. Regarde dehors : il pleut, et cela se voit." },
        { t: "0,1", non: "Et la sorcière ? Elle doit en lâcher deux ?" },
        { t: "n,0", non: "D'abord le moins, ensuite le plus." }
      ],
      indices: [
        "Deux signes, séparés par une virgule. D'abord le mini, ensuite le maxi.",
        "Le mini : y a-t-il quelqu'un qui n'en a pas ?",
        "Le maxi : quand il n'y a pas de limite, on met une lettre."
      ],
      reussite: "Au moins zéro, au plus, autant qu'on veut. La septième tête ouvre un œil : « C'est tout ? » C'est tout. Onze ans de procès-verbaux glissent de la table.",
      trouve: "Mini 0, facultatif ; mini 1, obligatoire. Maxi 1, une seule fois ; maxi n, plusieurs."
    },
    {
      type: "toucher", code: true,
      recit: "Il y a soixante tentes, dans la cour. Dans une tente, on est parfois cinq. Personne ne dort dans deux tentes à la fois. Et certains préfèrent les étoiles.",
      demande: "Que faut-il, côté <code>CREATURE</code> ?",
      montre: ["CREATURE @ --( DORMIR )-- 0,n TENTE"],
      choix: [
        { t: "1,1", non: "Et Onyx, la chouette, qui dort sur sa branche ? Tu l'obliges à prendre une tente. Elle te regarde." },
        { t: "0,1", oui: true },
        { t: "0,n", non: "Gaspard dormirait dans deux tentes. Il a essayé. On a dû recoudre." },
        { t: "1,n", non: "Au moins une, et peut-être cinq : à l'Hydre, cela plairait. Une par tête." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "Gaspard dort dans la tente 4", dans: "DORMIR", CREATURE: "Gaspard", TENTE: 4 },
        { dit: "Farfouille aussi, dans la 4", dans: "DORMIR", CREATURE: "Farfouille", TENTE: 4 },
        { dit: "Gaspard dort aussi dans la 9", dans: "DORMIR", CREATURE: "Gaspard", TENTE: 9, non: true },
        { dit: "Onyx ne dort dans aucune tente", sans: "DORMIR", CREATURE: "Onyx" },
        { dit: "la tente 12 est vide", sans: "DORMIR", TENTE: 12 }
      ] },
      indices: [
        "Pour <em>une</em> créature : combien de tentes, au moins ? Pense à la chouette.",
        "Et au plus ? Pense à Gaspard.",
        "Les cinq personnes dans la même tente, c'est l'affaire de l'autre patte."
      ],
      reussite: "Au plus une, et peut-être aucune. Le modèle arrête Gaspard à la porte de la neuvième tente, et laisse la chouette sur sa branche. Personne n'a crié. Pour une réunion, c'est nouveau.",
      trouve: "Chaque patte se décide à part, en interrogeant le métier."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier point : les demandes. Pour entrer dans la file, il faut en avoir déposé au moins une. Flamberge en est à sa neuvième. Et une demande n'est déposée que par une seule personne.",
      demande: "Écris l'association <code>DEPOSER</code>, entre <code>CREATURE</code> et <code>DEMANDE</code>, avec ses deux cardinalités.",
      reponses: ["CREATURE 1,n --( DEPOSER )-- 1,1 DEMANDE", "DEMANDE 1,1 --( DEPOSER )-- 1,n CREATURE"],
      faux: [
        { t: "CREATURE 1,1 --( DEPOSER )-- 1,n DEMANDE", non: "C'est à l'envers : Flamberge n'aurait droit qu'à une demande, et l'on serait vingt à la déposer." },
        { t: "CREATURE 0,n --( DEPOSER )-- 1,1 DEMANDE", non: "On pourrait donc faire la file sans rien demander. Il y en a un qui essaie. Il aime l'ambiance." },
        { t: "CREATURE 1,n --( DEPOSER )-- 0,1 DEMANDE", non: "Une demande que personne n'a déposée ? On en a trouvé une. Elle demandait du fromage." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "Flamberge dépose la demande 1", dans: "DEPOSER", CREATURE: "Flamberge", DEMANDE: 1 },
        { dit: "Flamberge dépose la demande 9", dans: "DEPOSER", CREATURE: "Flamberge", DEMANDE: 9 },
        { dit: "Farfouille dépose aussi la 9", dans: "DEPOSER", CREATURE: "Farfouille", DEMANDE: 9, non: true },
        { dit: "un curieux, sans aucune demande", sans: "DEPOSER", CREATURE: "un curieux", non: true },
        { dit: "une demande tombée du ciel", sans: "DEPOSER", DEMANDE: 13, non: true }
      ] },
      indices: [
        "Pour <em>une</em> créature de la file : combien de demandes, au moins ? Au plus ?",
        "Pour <em>une</em> demande : combien de créatures, au moins ? Au plus ?",
        "Chaque cardinalité s'écrit contre l'entité d'où l'on part, avant le trait."
      ],
      reussite: "On vote. Sept voix pour, dont une qui ronfle. La séance est levée. C'est la première fois en onze ans. L'Hydre ne sait pas quoi faire de son dimanche. Aucune de ses têtes n'a d'idée."
    }
  ],
  fin: "Dans l'escalier, on entend des pas, au-dessus. On s'arrête. Ils s'arrêtent. On repart. Ils repartent. « Il y a quelqu'un ? » crie Tison vers le haut. Personne. Et puis, un peu plus tard, tout en bas, une petite voix crie la même chose.",
  acquis: "Tu sais lire et poser une cardinalité, une patte après l'autre.",
  suite: "« C'est l'écho », dit Tison. Sur la porte du cinquième, un écriteau : <em>Contrôle. Un coup d'œil suffit.</em> C'est un cyclope. Il prétend classer n'importe quel lien sans lire la phrase. Juste en regardant deux petits signes."
};
