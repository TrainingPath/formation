/* Leçon 3 — « Ça vient d'en haut », épisode 3 : l'identifiant, ses quatre critères, l'identifiant composé, le signe #.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "Trois Gaspard",
  decor: "cases-sphinge",
  decorFin: "cases-tartine",
  avant: "L'ancien formulaire est piqué sur la corne de la licorne. Les fiches, maintenant, disent vrai.",
  debut: "Vendredi. Au deuxième, la Sphinge occupe tout le bureau, et un peu du couloir. « Qui es-tu ? » dit-elle. C'est sa seule question. Un troll a répondu « Gaspard ». Ses deux voisins de file aussi. Elle attend toujours la bonne réponse.",
  but: "Désigner quelqu'un sans jamais le prendre pour un autre.",
  etapes: [
    {
      type: "toucher",
      recit: "Trois trolls, trois Gaspard, trois barbes rousses. Ils ne se connaissent pas. Ils se saluent quand même, chaque matin, par politesse. « Bonjour, Gaspard. — Bonjour, Gaspard. »",
      demande: "Qu'est-ce qui les distingue à coup sûr ?",
      choix: [
        { t: "Leur nom", non: "Trois fois le même. La Sphinge en a des migraines." },
        { t: "Leur espèce, et la couleur de leur barbe", non: "Troll, roux. Troll, roux. Troll, roux." },
        { t: "Leur numéro de billet", oui: true },
        { t: "Leur date d'arrivée", non: "Le même jour, tous les trois. Il pleuvait." }
      ],
      indices: [
        "Il faut quelque chose que deux personnes n'ont jamais en commun.",
        "On l'a imprimé exprès pour cela.",
        "Ils le tiennent à la main."
      ],
      reussite: "Le 7, le 8 et le 9. « Qui es-tu ? » dit la Sphinge. « Le 7 », dit Gaspard. Elle ferme les yeux, de bonheur. Elle attendait cela depuis l'Antiquité.",
      trouve: "Identifiant : unique pour chacun, et jamais vide. Un nom ne suffit pas."
    },
    {
      type: "ecrire",
      recit: "La Sphinge a d'autres idées. Elle en a tout un cahier. À chacune, il manque un critère, un seul, et ce n'est jamais le même.",
      demande: "Pour chaque idée, ce qui manque : U, unique ; N, non nul ; S, stable ; M, minimal.",
      montre: ["# 1  la couleur du caméléon", "# 2  le numéro de permis,", "#    pour ceux qui en ont un", "# 3  le billet, plus le prénom", "# 4  l'espèce"],
      reponses: ["SNMU", "S N M U", "S, N, M, U"],
      faux: [
        { t: "UNMS", non: "Deux caméléons, à la rigueur. Mais le même caméléon, dans une minute ? Et l'espèce, elle, ne bouge pas." },
        { t: "SMNU", non: "Un nuage n'a pas de permis : sa case serait vide. Et le billet, lui, suffisait déjà tout seul." }
      ],
      preuve: { lang: "python", dans: ["import re", "sens = [(\"caméléon\", \"S\"), (\"pour ceux qui\", \"N\"), (\"plus\", \"M\"), (\"\", \"U\")]", "idees = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(next(lettre for motif, lettre in sens if motif in i) for i in idees))"], sortie: "SNMU" },
      indices: [
        "Stable : qui ne change jamais. Regarde un caméléon pendant une minute.",
        "Non nul : tout le monde en a un. Tout le monde, vraiment ?",
        "Minimal : rien de trop. Si le premier suffit, pourquoi ajouter le second ?"
      ],
      reussite: "Elle raye les quatre, sans se vexer. « Je sentais bien que quelque chose clochait. » En bas, le caméléon vient de passer au jaune. Il ne l'a pas fait exprès.",
      trouve: "Un bon identifiant est unique, non nul, stable et minimal."
    },
    {
      type: "toucher", code: true,
      recit: "Dehors, on s'est rangé comme au théâtre : des rangées A, B, C, et des numéros. Il y a un 12 dans chacune. « Le 12, avancez ! » a crié quelqu'un, hier. Vingt personnes se sont levées.",
      demande: "Que faut-il entre les parenthèses, pour qu'une place soit une seule place ?",
      montre: ["PLACE( @ )"],
      choix: [
        { t: "#numero, rangee", non: "Un seul 12 pour toute la file : la rangée B n'a plus le droit de s'asseoir." },
        { t: "#rangee, numero", non: "Un seul siège par rangée. C'est confortable, mais il en manque beaucoup." },
        { t: "#rangee, #numero", oui: true },
        { t: "rangee, numero", non: "Rien n'interdit d'asseoir deux personnes au même endroit. C'est arrivé. Un ogre et une fée." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "la place A12", dans: "PLACE", rangee: "A", numero: 12 },
        { dit: "la place B12", dans: "PLACE", rangee: "B", numero: 12 },
        { dit: "la place A13", dans: "PLACE", rangee: "A", numero: 13 },
        { dit: "encore la place A12", dans: "PLACE", rangee: "A", numero: 12, non: true }
      ] },
      indices: [
        "« Rangée A » ne suffit pas. « Numéro 12 » non plus.",
        "Un identifiant peut être fait de plusieurs propriétés.",
        "Chacune de celles qui en font partie porte le signe."
      ],
      reussite: "Ni la rangée seule, ni le numéro seul : les deux ensemble. « Le A1 ! » Une seule personne se lève. C'est la vieille dame au petit arbre. Elle se rassied. Elle a l'habitude.",
      trouve: "Identifiant composé : plusieurs propriétés qui, ensemble, sont uniques."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il est temps de refaire toutes les fiches. La Sphinge se lève, ce qui prend un moment. « Qui es-tu ? » dira-t-elle à chacun. Et chacun, enfin, aura quelque chose à répondre.",
      demande: "Écris <code>CREATURE</code> : son identifiant, le <code>billet</code>, avec son signe ; puis <code>nom</code> et <code>espece</code>.",
      reponses: ["CREATURE( #billet, nom, espece )"],
      faux: [
        { t: "CREATURE( billet, nom, espece )", non: "Il y est, mais rien ne dit que c'est lui. Deux fiches pourraient porter le même." },
        { t: "CREATURE( #nom, billet, espece )", non: "Un seul Gaspard en tout. Lequel met-on dehors ?" },
        { t: "CREATURE( #billet, #nom, espece )", non: "Le premier suffisait. Avec les deux, une photocopie du billet 7 passe, pourvu qu'on donne un autre nom." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "billet 7, Gaspard, troll", dans: "CREATURE", billet: 7, nom: "Gaspard", espece: "troll" },
        { dit: "billet 8, Gaspard, troll", dans: "CREATURE", billet: 8, nom: "Gaspard", espece: "troll" },
        { dit: "billet 9, Gaspard, troll", dans: "CREATURE", billet: 9, nom: "Gaspard", espece: "troll" },
        { dit: "un malin, avec une photocopie du 7", dans: "CREATURE", billet: 7, nom: "Malin", espece: "gobelin", non: true },
        { dit: "« J'ai perdu mon billet »", dans: "CREATURE", billet: null, nom: "Étourdi", espece: "elfe", non: true }
      ] },
      indices: [
        "Comme hier : le nom de l'entité, puis les parenthèses.",
        "Le signe se colle devant le nom de la propriété, sans espace.",
        "C'est un dièse : #."
      ],
      reussite: "Le malin repart avec sa photocopie. L'elfe reçoit un billet neuf. La Sphinge les regarde passer, un par un. « Le 10. Le 11. Le 12. » Elle n'a jamais été aussi heureuse."
    }
  ],
  fin: "Midi. Tison mange sa tartine à la confiture de cerises, assis sur la rampe de l'escalier. Il éternue. La tartine part dans le vide, entre les étages. On se penche. On écoute. On attend le petit bruit. Il n'y a pas de petit bruit.",
  acquis: "Tu sais donner à chacun un identifiant qui ne désigne que lui.",
  suite: "« Elle est peut-être arrivée tout doucement », dit Tison. La Sphinge te retient par la manche. « Je sais enfin <em>qui</em>. Mais qui fait quoi ? Et avec qui ? » Ça, c'est au-dessus. C'est un centaure. Il ne travaille qu'à mi-temps."
};
