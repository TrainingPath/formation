/* Leçon 12 — « Ça vient d'en haut », épisode 12 : l'identifiant relatif, reconnaître une entité faible, sa cardinalité 1,1, sa clé composite.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "L'œuf numéro un",
  decor: "cases-poule",
  decorFin: "cases-autre",
  avant: "On a éternué dans l'escalier, et quelqu'un, là-haut, a éternué tout pareil. Quatre cent douze demandes attendent toujours une réponse.",
  debut: "Dimanche de Pâques. Onzième étage, le budget. C'est la Poule aux œufs d'or qui le tient. Ou plutôt, qui le pond : un œuf par jour, dans le nid du moment. « L'œuf n° 1 a disparu ! » crie-t-elle. Lequel ? Il y a un œuf n° 1 dans chaque nid.",
  but: "Désigner ce qui n'existe pas tout seul.",
  etapes: [
    {
      type: "toucher",
      recit: "Dix nids, et dans chacun, des œufs numérotés : 1, 2, 3… « C'est pourtant simple, dit la Poule. C'est le 1 ! » On ouvre le registre du budget. Dix lignes disent « œuf n° 1 ».",
      demande: "Comment désigner celui qui manque ?",
      choix: [
        { t: "Par son numéro, mais en le disant plus fort", non: "LE 1 ! Dix œufs se retournent." },
        { t: "Par sa couleur", non: "Doré. Comme les autres. C'est un peu le principe." },
        { t: "Par son numéro et par son nid", oui: true },
        { t: "Par le nom de la poule", non: "Il n'y en a qu'une. C'est elle qui pond, c'est elle qui compte." }
      ],
      indices: [
        "À l'intérieur d'un seul nid, y a-t-il deux fois le numéro 1 ?",
        "Le numéro est bon. Il lui manque quelque chose pour être unique.",
        "« Le 1 »… le 1 d'où ?"
      ],
      reussite: "Le 1 du nid 4. Un œuf ne peut pas dire qui il est sans dire d'où il vient. « Comme nous tous », dit la Poule. Elle a une larme. Elle est toujours émue, le dimanche.",
      trouve: "Identifiant relatif : unique seulement à l'intérieur d'une autre entité, la forte."
    },
    {
      type: "toucher",
      recit: "La Poule voit maintenant des entités faibles partout. Elle en dresse la liste, en picorant le papier. L'un des inscrits n'est pas content du tout.",
      demande: "Lequel n'a rien à faire sur cette liste ?",
      choix: [
        { t: "La page 3 d'un registre", non: "« La page 3 », toute seule ? La page 3 de quoi ?" },
        { t: "Le barreau 7 d'une échelle", non: "Enlève l'échelle : il reste un bout de bois." },
        { t: "Le troll au billet 8, qui garde un pont", oui: true },
        { t: "La place 12 d'une rangée", non: "Vingt personnes se lèvent. On a déjà vécu cela." }
      ],
      indices: [
        "Une entité faible disparaît avec la forte.",
        "Son numéro, tout seul, ne suffit pas à la trouver.",
        "Lequel a déjà un numéro bien à lui ?"
      ],
      reussite: "Un troll a son propre billet, et il existe très bien sans son pont. Garder, ce n'est pas appartenir. La Poule le raye, du bout du bec, avec ses excuses.",
      trouve: "Entité faible : un numéro qui se répète ailleurs, et rien sans l'entité forte."
    },
    {
      type: "toucher", code: true,
      recit: "« Un œuf est pondu dans un nid, dit la Poule. Toujours. Dans un seul : on ne pond pas à cheval. Et il n'en change pas. J'ai ma fierté. »",
      demande: "Quelle cardinalité, côté <code>OEUF</code> ?",
      montre: ["NID 0,n --( CONTENIR )-- @ OEUF"],
      choix: [
        { t: "0,1", non: "Un œuf sans nid. C'est exactement ce qu'on cherche depuis ce matin, et c'est bien le problème." },
        { t: "1,n", non: "Un œuf dans deux nids. Il faudrait le casser." },
        { t: "1,1", oui: true },
        { t: "0,n", non: "Un œuf dans tous les nids, ou dans aucun. La Poule s'assied." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "l'œuf du matin est dans le nid 4", dans: "CONTENIR", NID: 4, OEUF: "du matin" },
        { dit: "l'œuf du matin est aussi dans le nid 5", dans: "CONTENIR", NID: 5, OEUF: "du matin", non: true },
        { dit: "un œuf sans nid", sans: "CONTENIR", OEUF: "perdu", non: true },
        { dit: "le nid 10 est vide", sans: "CONTENIR", NID: 10 }
      ] },
      indices: [
        "Pour <em>un</em> œuf : combien de nids, au moins ?",
        "Et au plus ?",
        "« Toujours », et « dans un seul »."
      ],
      reussite: "Obligatoire, et une seule fois. C'est la marque des entités faibles : elles tiennent à quelqu'un, et à un seul. La Poule se soulève un peu, regarde sous elle, par acquit de conscience. Rien.",
      trouve: "Vers son entité forte, une entité faible a toujours la cardinalité 1,1."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On refait le registre du budget. Les nids d'abord. Puis les œufs. Cette fois, chaque ligne dira d'où elle vient.",
      demande: "Ajoute la table <code>OEUF</code> : <code>idNid</code> et <code>numero</code> forment sa clé, puis <code>poids</code>. Dessous, la flèche de <code>idNid</code>.",
      montre: ["NID( #idNid, paille )", "@"],
      reponses: ["OEUF( #idNid, #numero, poids )\nidNid -> NID", "OEUF( #idNid -> NID, #numero, poids )", "OEUF( #numero, #idNid, poids )\nidNid -> NID"],
      faux: [
        { t: "OEUF( #numero, poids )", non: "Un seul œuf n° 1 dans tout le budget. Les neuf autres n'existent plus. La Poule s'évanouit." },
        { t: "OEUF( #idNid, numero, poids )\nidNid -> NID", non: "Un seul œuf par nid. C'est ce qu'on appelle un régime." },
        { t: "OEUF( #idNid, #numero, poids )", non: "La clé est bonne, mais rien ne dit où elle mène. Un œuf du nid 77 passerait. Il n'y a pas de nid 77." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "le nid 4", dans: "NID", idNid: 4, paille: "fraîche" },
        { dit: "le nid 5", dans: "NID", idNid: 5, paille: "fraîche" },
        { dit: "l'œuf 1 du nid 4", dans: "OEUF", idNid: 4, numero: 1, poids: 900 },
        { dit: "l'œuf 1 du nid 5", dans: "OEUF", idNid: 5, numero: 1, poids: 910 },
        { dit: "l'œuf 2 du nid 4", dans: "OEUF", idNid: 4, numero: 2, poids: 905 },
        { dit: "un second œuf 1, dans le nid 4", dans: "OEUF", idNid: 4, numero: 1, poids: 12, non: true },
        { dit: "l'œuf 1 du nid 77", dans: "OEUF", idNid: 77, numero: 1, poids: 900, non: true }
      ] },
      indices: [
        "La clé d'une entité faible : celle de la forte, plus son propre numéro.",
        "Deux propriétés portent donc le signe #.",
        "La flèche va de <code>idNid</code> vers la table qui le possède."
      ],
      reussite: "Dix lignes « œuf n° 1 », et plus aucune confusion. Il en manque bien un, le 1 du nid 4. « Il aura roulé », dit la Poule. On regarde le plancher. Il penche. Vers l'escalier."
    }
  ],
  fin: "On le retrouve dans l'escalier. Il tombe, de haut en bas, juste derrière la tartine. Une main l'attrape au vol. C'est une petite, de la file, venue pour la chasse aux œufs. Billet 412. « Et toi, tu es quoi ? — Autre », dit-elle. C'est son nom.",
  acquis: "Tu sais identifier ce qui n'existe qu'à l'intérieur d'autre chose.",
  suite: "Dans ses cheveux, il y a des pétales blancs. « Il en tombe plein, dans l'escalier », dit-elle. C'est vrai. On est au onzième étage, et il n'y a pas d'arbre dans la tour. Au douzième, à l'état civil, il faudra dire ce qu'elle est."
};
