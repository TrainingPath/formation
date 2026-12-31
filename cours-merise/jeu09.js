/* Leçon 9 — « Ça vient d'en haut », épisode 9 : ce que trois associations binaires oublient, une patte de ternaire, la table à trois clés.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "Le contrat du Phénix",
  decor: "cases-phenix",
  decorFin: "cases-dents",
  avant: "Les rendez-vous ont trouvé leur place. Le Minotaure a beau monter, il reconnaît les taches sur les murs.",
  debut: "Jeudi. Huitième étage. Le Phénix a un contrat d'un an. Chaque 13 avril, il brûle, on balaie, il renaît, on signe. C'est aujourd'hui. « Bonjour ! dit-il. Je suis nouveau. » C'est son trentième contrat. Il ne se souvient de rien, mais il est plein de bonne volonté.",
  but: "Garder ensemble trois choses qui sont arrivées ensemble.",
  etapes: [
    {
      type: "toucher",
      recit: "Dans la cour, un mage vient de se changer en théière. Une potion. « Qui la lui a vendue ? » L'ancien Phénix tenait trois carnets : qui vend à qui, qui vend quoi, qui achète quoi. On ouvre tout. On ne sait pas.",
      demande: "Qu'est-ce qui manque ?",
      choix: [
        { t: "Un quatrième carnet, pour résumer les trois autres", non: "Il résumerait ce qu'ils savent. Ils ne savent pas." },
        { t: "Une meilleure écriture", non: "Elle est superbe. Un peu roussie." },
        { t: "La vente elle-même : cette sorcière, cette potion, ce mage, ensemble", oui: true },
        { t: "La théière", non: "Elle est là. Elle fume. Elle a l'air vexée." }
      ],
      indices: [
        "Deux sorcières vendent cette potion. Le mage est client chez les deux.",
        "Chaque carnet ne dit que deux noms à la fois.",
        "Il s'est passé une seule chose, avec trois acteurs."
      ],
      reussite: "On avait coupé l'histoire en trois, et la réponse est tombée entre les morceaux. « Il faut un seul carnet, dit le Phénix, avec trois colonnes. » Il est nouveau. Il a de bonnes idées.",
      trouve: "Trois associations binaires ne remplacent pas une ternaire : on perd « ces trois-là, ensemble »."
    },
    {
      type: "ecrire",
      recit: "Au centre, une bulle : <code>VENDRE</code>. Trois pattes. Pour avoir droit à son enseigne, une sorcière doit avoir vendu au moins une potion. Ensuite, elle vend tant qu'elle veut. C'est affiché, au-dessus du chat.",
      demande: "Quelle est la cardinalité de la patte <code>SORCIERE</code> ?",
      reponses: ["1,n", "1, n"],
      faux: [
        { t: "0,n", non: "Sans une seule vente, pas d'enseigne. Le chat vérifie." },
        { t: "1,1", non: "Une vente, et c'est fini ? Il y en a une qui en est à sa neuf centième." },
        { t: "3,3", non: "Trois pattes, oui. Mais on compte les ventes d'<em>une</em> sorcière, pas les pattes." }
      ],
      indices: [
        "On lit comme d'habitude : pour <em>une</em> sorcière, combien de ventes ?",
        "Au moins ? Regarde l'enseigne.",
        "Au plus ? Autant qu'elle veut."
      ],
      reussite: "Deux pattes ou trois, la question ne change pas : pour <em>une</em>, combien de fois ? Le Phénix l'écrit sur son aile, pour s'en souvenir l'an prochain. Tison n'ose pas lui dire.",
      trouve: "Sur une ternaire, chaque patte a sa cardinalité, et se lit comme les autres."
    },
    {
      type: "toucher", code: true,
      recit: "« Plus bas, une ternaire devient une table », disait la note du Cyclope. On essaie, pour voir. On y inscrit les ventes de la semaine. Ortie a vendu deux fois la même potion : lundi à un mage, mardi à un autre.",
      demande: "Quelle clé laisse passer toutes les ventes ?",
      montre: ["VENDRE( @, jour )"],
      choix: [
        { t: "#idSorciere, idPotion, idMage", non: "Une seule vente par sorcière. Il y a une file, devant chez Ortie." },
        { t: "#idSorciere, #idPotion, idMage", non: "Une fois la potion vendue à un mage, plus jamais à un autre. Et mardi, alors ?" },
        { t: "#idSorciere, #idPotion, #idMage", oui: true },
        { t: "#idMage, idSorciere, idPotion", non: "Un mage n'aurait droit qu'à un seul achat, dans toute sa vie. Certains approuvent." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "Ortie, Bouilloire, au mage Zeste, lundi", dans: "VENDRE", idSorciere: "Ortie", idPotion: "Bouilloire", idMage: "Zeste", jour: "lundi" },
        { dit: "Ortie, Bouilloire, au mage Pivot, mardi", dans: "VENDRE", idSorciere: "Ortie", idPotion: "Bouilloire", idMage: "Pivot", jour: "mardi" },
        { dit: "Ciguë, Bouilloire, au mage Pivot, mardi", dans: "VENDRE", idSorciere: "Ciguë", idPotion: "Bouilloire", idMage: "Pivot", jour: "mardi" },
        { dit: "Ortie, Brume, au mage Zeste, jeudi", dans: "VENDRE", idSorciere: "Ortie", idPotion: "Brume", idMage: "Zeste", jour: "jeudi" }
      ] },
      indices: [
        "Combien d'entités reliées ? Autant de clés étrangères.",
        "Lundi et mardi : même sorcière, même potion. Qu'est-ce qui change ?",
        "Aucune des trois n'est de trop."
      ],
      reussite: "Toutes les ventes passent, et chacune se retrouve. « Bouilloire, à Pivot, mardi : il y en a deux ! » Ortie et Ciguë. Il aurait bu les deux. On regarde la théière. Il y a deux anses.",
      trouve: "Au MLD, une ternaire devient une table à trois clés étrangères, plus ce qu'elle porte."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il en reste une à écrire, et c'est la sienne. Chaque année, un employé signe un contrat, dans un bureau, devant un témoin. Trois acteurs. On garde aussi le jour.",
      demande: "Écris la table <code>SIGNER</code> : les trois clés étrangères, <code>idEmploye</code>, <code>idBureau</code>, <code>idTemoin</code>, puis <code>jour</code>.",
      reponses: ["SIGNER( #idEmploye, #idBureau, #idTemoin, jour )"],
      faux: [
        { t: "SIGNER( #idEmploye, idBureau, idTemoin, jour )", non: "Un seul contrat par employé, et un seul signe #. Les trois forment la clé." },
        { t: "SIGNER( idEmploye, idBureau, idTemoin, jour )", non: "Sans clé, le même contrat s'écrit dix fois. Le Phénix serait payé dix fois. Il demande si c'est grave." },
        { t: "SIGNER( #idEmploye, #idBureau, jour )", non: "Il manque le témoin. C'est lui qui balaie." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "le Phénix, bureau 8, devant Tison", dans: "SIGNER", idEmploye: "Phénix", idBureau: 8, idTemoin: "Tison", jour: "13 avril" },
        { dit: "le Phénix, bureau 8, devant le Minotaure", dans: "SIGNER", idEmploye: "Phénix", idBureau: 8, idTemoin: "Minotaure", jour: "13 avril" },
        { dit: "la Licorne, bureau 1, devant Tison", dans: "SIGNER", idEmploye: "Licorne", idBureau: 1, idTemoin: "Tison", jour: "2 mai" },
        { dit: "encore le Phénix, bureau 8, devant Tison", dans: "SIGNER", idEmploye: "Phénix", idBureau: 8, idTemoin: "Tison", jour: "13 avril", non: true }
      ] },
      indices: [
        "Le nom de la table, puis entre parenthèses : les trois clés, puis ce que la vente… pardon, ce que la signature porte.",
        "Le signe # devant chacune des trois.",
        "Le jour n'en a pas : il est porté."
      ],
      reussite: "Il signe. Sa signature est toujours la première. Tison signe comme témoin, puis va chercher la balayette. « À l'année prochaine », dit-il doucement. « On se connaît ? » demande le Phénix."
    }
  ],
  fin: "La tartine passe. Cette fois, tout le monde l'a vue. De haut en bas, plus vite que lundi. « C'est la mienne, dit Tison. Il y a la marque de mes dents. — Elle est donc remontée ? — Une tartine ne remonte pas », dit Tison. Il a beaucoup d'expérience.",
  acquis: "Tu sais reconnaître un fait à trois, et le garder d'un seul morceau.",
  suite: "« Alors, d'où tombe-t-elle ? » Le Phénix réfléchit de toutes ses forces, mais il est nouveau. Au neuvième, une pancarte : <em>Personnel. Ne pas croiser le regard du Basilic.</em> C'est le bureau de l'organigramme. Qui est le chef de qui. Enfin."
};
