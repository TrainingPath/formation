/* Jour 27 — « Il ne manque rien », épisode 27 : noms, verbes et règles d'un texte, l'acteur du nouveau service, include et extend, le diagramme complet.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Le jour de mes sept ans",
  decor: "voeux-histoire",
  decorFin: "voeux-secret",
  avant: "Il est assis sur le comptoir. On ne le voit que si l'on dessine. Et l'on ne l'entend pas.",
  debut: "Lundi. On se relaie, sans jamais poser le crayon, pour ne pas le perdre. Blindé fait des hachures. Désiré est là, les jambes dans le vide. Sa bouche bouge, mais aucun son n'arrive jusqu'à nous. Alors il écrit. Toute son histoire, au dos des plans.",
  but: "Passer d'un texte à un service que quelqu'un rendra.",
  etapes: [
    {
      type: "ecrire",
      recit: "« Le jour de mes sept ans, j'ai déposé un vœu. Le monsieur du guichet a noté mon nom et mon âge. Le lendemain, j'ai voulu le reprendre. » Il écrit vite. Toi, tu soulignes, de trois couleurs.",
      demande: "N : un nom, future classe. V : un verbe, futur cas d'utilisation. R : une règle de gestion.",
      montre: ["# 1  déposer un vœu", "# 2  le monsieur du guichet", "# 3  un vœu ne se défait que lu", "#    par son auteur", "# 4  reprendre son vœu", "# 5  scellé après soixante ans"],
      reponses: ["VNRVR", "V N R V R", "V, N, R, V, R"],
      faux: [
        { t: "VNVVR", non: "« Ne… que » : ce n'est pas quelque chose qu'on vient faire. C'est une condition, et on la perd toujours en route." },
        { t: "NNRVR", non: "« Déposer » est un verbe. Quelqu'un pousse la porte pour cela." }
      ],
      preuve: { lang: "python", dans: ["import re", "bouts = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"R\" if re.search(r\"ne .+ que|après\", b) else \"V\" if re.match(r\"\\w+(er|re) \", b) else \"N\" for b in bouts))"], sortie: "VNRVR" },
      indices: [
        "Les verbes à l'infinitif sont ce qu'on vient demander.",
        "Les règles se cachent dans « ne… que », « après », « au plus ».",
        "Il reste une personne, derrière un guichet."
      ],
      reussite: "Les règles, on les numérote tout de suite. Il relit la troisième, et il ajoute, en marge : « On ne m'avait pas dit qu'on pouvait regretter. »",
      trouve: "Trois couleurs : les noms, les verbes, et les règles, qu'on numérote."
    },
    {
      type: "toucher",
      recit: "On va créer un service : <em>Reprendre un vœu</em>. Qui s'en servira ? Trois questions, et trois oui, sinon rien : est-il dehors ? échange-t-il avec la banque ? est-ce un rôle ?",
      demande: "Lequel est un acteur ?",
      choix: [
        { t: "<code>Voeu</code>", non: "On agit sur lui. Il ne pousse pas la porte. Demain, ce sera une classe." },
        { t: "<code>Desire</code>", non: "C'est son nom. D'autres voudront reprendre un vœu, un jour. Cherche son rôle." },
        { t: "<code>Deposant</code>", oui: true },
        { t: "<code>Fente</code>", non: "Elle est dans le comptoir. C'est une pièce, et elle est mal placée." }
      ],
      indices: [
        "Pas un prénom, pas une pièce, pas une chose.",
        "Celui qui a glissé un papier, un jour, et qui revient.",
        "Le nom vient du premier verbe."
      ],
      reussite: "Déposant. Il regarde le mot. Il se tient plus droit. À sept ans, ce n'est pas tous les jours qu'on vous donne un titre.",
      trouve: "Extérieur, il échange, c'est un rôle : trois oui, et c'est un acteur."
    },
    {
      type: "toucher", code: true,
      recit: "Règle numéro un : un vœu n'est rendu qu'à celui qui l'a écrit. Donc, chaque fois qu'on en reprend un, on vérifie que c'est bien lui. Chaque fois. Même s'il pleure.",
      demande: "Quel trait dit cela ?",
      montre: ["actor Deposant", "rectangle Banque {", "  usecase \"Reprendre un vœu\" as UC1", "  usecase \"Vérifier l'auteur\" as UC2", "}", "Deposant -- UC1", "@"],
      choix: [
        { t: "UC1 ..> UC2 : <<include>>", oui: true },
        { t: "UC2 ..> UC1 : <<include>>", non: "Chaque fois qu'on vérifie quelqu'un, on lui rend un vœu ? Même au facteur ?" },
        { t: "Deposant -- UC2", non: "Personne ne vient dans une banque pour être vérifié. C'est un cas interne." }
      ],
      preuve: { lang: "uml", sortie: "le déposant peut… | Reprendre un vœu\nil reprend un vœu | Reprendre un vœu + Vérifier l'auteur", file: [
        { dit: "le déposant peut…", acteur: "Deposant" },
        { dit: "il reprend un vœu", lance: "Reprendre un vœu" }
      ] },
      indices: [
        "Toujours, et sans exception : quel mot est-ce ?",
        "La flèche part de celui qui connaît l'autre.",
        "« Reprendre… inclut… » : lis dans le sens de la flèche."
      ],
      reussite: "En marge de sa machine, il ajoute une note. « <em>Suivi</em>, c'était par ma petite sœur. Partout. Tout le temps. » Blindé raye le mot <em>police</em> de son rapport.",
      trouve: "Systématique : include. Sous condition : extend. Ce n'est pas le nombre de cas qui décide."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et si aucun tiroir ne l'a ? Cela arrive, on vient de le voir. Dans ce cas, et dans ce cas seulement, il faudrait chercher ailleurs. Quelque part de très simple, où personne n'avait pensé à regarder.",
      demande: "Relie tout : l'acteur à UC1 ; ce qui arrive toujours ; et UC3, seulement si <code>aucun tiroir ne l'a</code>.",
      montre: ["actor Deposant", "rectangle Banque {", "  usecase \"Reprendre un vœu\" as UC1", "  usecase \"Vérifier l'auteur\" as UC2", "  usecase \"Regarder par terre\" as UC3", "}", "@"],
      reponses: ["Deposant -- UC1\nUC1 ..> UC2 : <<include>>\nUC3 ..> UC1 : <<extend>>\nnote on link\n  condition : {aucun tiroir ne l'a}\nend note"],
      faux: [
        { t: "Deposant -- UC1\nUC1 ..> UC2 : <<include>>\nUC3 ..> UC1 : <<extend>>", non: "Sans condition, on se met à quatre pattes à chaque fois, même quand le tiroir est plein. Écris la note." },
        { t: "Deposant -- UC1\nUC1 ..> UC2 : <<include>>\nUC1 ..> UC3 : <<include>>", non: "Obligatoire ? Non : seulement si les tiroirs n'ont rien donné." },
        { t: "UC1 ..> UC2 : <<include>>\nUC3 ..> UC1 : <<extend>>\nnote on link\n  condition : {aucun tiroir ne l'a}\nend note", non: "Tout est juste, et personne n'est relié à rien. On connaît quelqu'un à qui c'est arrivé." }
      ],
      preuve: { lang: "uml", sortie: "le déposant peut… | Reprendre un vœu\nson vœu est dans un tiroir | Reprendre un vœu + Vérifier l'auteur\naucun tiroir ne l'a | Reprendre un vœu + Vérifier l'auteur + Regarder par terre", file: [
        { dit: "le déposant peut…", acteur: "Deposant" },
        { dit: "son vœu est dans un tiroir", lance: "Reprendre un vœu" },
        { dit: "aucun tiroir ne l'a", lance: "Reprendre un vœu", vrai: ["aucun tiroir ne l'a"] }
      ] },
      indices: [
        "Six lignes : un trait simple, un include, un extend, et une note de trois lignes.",
        "L'extension pointe vers le cas qu'elle complète.",
        "La note s'ouvre avec <code>note on link</code>, et la condition est entre accolades."
      ],
      reussite: "<em>Regarder par terre.</em> En soixante ans, personne n'avait dessiné cette ellipse. Lui non plus. Il la regarde. Puis, très lentement, il regarde le carrelage."
    }
  ],
  fin: "« Et ta petite sœur, demande la directrice depuis l'escalier, comment s'appelait-elle ? » Il devient tout rouge. Il écrit, dans un coin, en minuscules, <em>pot-de-colle</em>. Il met vite sa main dessus. Tison a eu le temps de lire. Pas elle.",
  acquis: "Tu sais tirer d'un texte des acteurs, des cas et des règles, et en faire un diagramme.",
  suite: "« Et qu'est-ce que tu avais écrit, sur ton vœu ? » Il secoue la tête. Il regarde la directrice, puis ses souliers. Il ne le dira pas. Demain, on reprend le même texte, avec d'autres lunettes : tout ce qu'il y avait, ce jour-là. Même ce qui traînait."
};
