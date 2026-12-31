/* Jour 22 — « Il ne manque rien », épisode 22 : interface fournie ou requise, brancher un composant, un composant remplaçable, fournir ce que personne ne fournit.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Personne ne fournit",
  decor: "voeux-equipes",
  decorFin: "voeux-ecoute",
  avant: "On ouvre les tiroirs avec lui, la nuit, à plusieurs. Quand il aura trouvé, il rentrera goûter.",
  debut: "Mercredi. On forme les équipes dans le hall : les Ouvreurs, les Lanternes, les Plieurs. Chacun se range. Il reste, sans équipe, une chaise, un petit garçon et le chien. « Toi, viens avec nous », dit Norbert. Au chien.",
  but: "Découper en briques qui disent ce qu'elles donnent et ce qu'il leur faut.",
  etapes: [
    {
      type: "ecrire",
      recit: "« Pas de bavardages, dit Blindé. Une équipe n'a que deux choses à dire aux autres : ce qu'elle donne, et ce qu'elle demande. » Le reste ne regarde qu'elle.",
      demande: "F : interface fournie, la boule. R : interface requise, la prise.",
      montre: ["# 1  « je sais éclairer »", "# 2  « il me faut un numéro »", "# 3  « j'ai besoin de lumière »", "# 4  « je replie, dans les plis »"],
      reponses: ["FRRF", "F R R F", "F, R, R, F"],
      faux: [
        { t: "RFFR", non: "La boule est pleine : elle donne. La prise est creuse : elle attend qu'on la remplisse." },
        { t: "FRFF", non: "« J'ai besoin » : c'est une demande. Elle attend que quelqu'un vienne avec une lanterne." }
      ],
      preuve: { lang: "python", dans: ["import re", "phrases = re.findall(r\"# \\d  (.+)\", \"\"\"", "@", "\"\"\")", "print(\"\".join(\"R\" if re.search(\"besoin|il me faut\", p) else \"F\" for p in phrases))"], sortie: "FRRF" },
      indices: [
        "Qui rend service ? Qui en demande un ?",
        "Deux phrases sur quatre tendent la main, vide.",
        "Une boule entre dans une prise. Jamais l'inverse."
      ],
      reussite: "Une boule, une prise, et cela s'emboîte. Le reste, on ne le voit pas : une boîte noire. « Comme moi en boule », dit Blindé. Exactement.",
      trouve: "Fournie : je sais le faire pour toi. Requise : j'en ai besoin. Le dedans ne regarde personne."
    },
    {
      type: "toucher", code: true,
      recit: "Premier essai, volets fermés. Les Ouvreurs attendent, dans le noir. Ils demandent de la lumière. Et il y a douze lanternes, bien rangées, dans le couloir d'à côté.",
      demande: "Que manque-t-il ?",
      montre: ["component [Ouvreurs] as O", "component [Lanternes] as L", "interface ILumiere", "O ..> ILumiere : use", "@"],
      choix: [
        { t: "L ..> ILumiere : use", non: "Les Lanternes en réclament, elles aussi ? Tout le monde attend, dans le noir, avec beaucoup de politesse." },
        { t: "O ..> L : use", non: "Branché sur l'équipe, et non sur ce qu'elle promet. Et <code>ILumiere</code> n'est toujours fournie par personne." },
        { t: "L - ILumiere", oui: true }
      ],
      preuve: { lang: "uml", sortie: "les Ouvreurs peuvent-ils travailler ? | ✓ avec Lanternes", file: [{ dit: "les Ouvreurs peuvent-ils travailler ?", tourne: "Ouvreurs" }] },
      indices: [
        "La demande est déjà dessinée, en pointillé.",
        "Il faut quelqu'un au bout de l'interface, de l'autre côté.",
        "Celui qui fournit y est relié par un trait plein, sans flèche."
      ],
      reussite: "« Tiens, dit la première lanterne, on était là. » La boule entre dans la prise. Les Ouvreurs découvrent la couleur des tiroirs. Ils sont verts.",
      trouve: "Trait plein vers l'interface : fournie. Pointillé <code>use</code> : requise."
    },
    {
      type: "toucher",
      recit: "Norbert a pris froid. Il éternue sur les vœux. On voudrait mettre, à sa place, une petite machine à ouvrir, que le livreur a oubliée un jour. Les autres équipes n'ont pas envie de tout réapprendre.",
      demande: "Que doit savoir faire la machine, pour prendre sa place ?",
      choix: [
        { t: "Lui ressembler, casquette comprise", non: "Personne ne regarde dedans. On a essayé la casquette, elle tombe dans les rouages." },
        { t: "Fournir les mêmes interfaces que lui", oui: true },
        { t: "Être plus rapide", non: "Ce serait agréable. Mais si elle tend les tiroirs par le mauvais bout, tout s'arrête." },
        { t: "Connaître les autres équipes par leur nom", non: "Au contraire : moins elle en sait sur elles, plus on peut la remplacer, elle aussi." }
      ],
      indices: [
        "De l'extérieur, on ne voit d'un composant que ses points de contact.",
        "Modulaire, encapsulé, et… remplaçable.",
        "Si le contrat est le même, les voisins ne s'en aperçoivent pas."
      ],
      reussite: "Mêmes prises, mêmes boules. À minuit, Mlle Pie lui dit « merci, Norbert », et lui tend un mouchoir. La machine n'a pas démenti.",
      trouve: "Un composant se remplace par un autre qui respecte les mêmes interfaces."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et puis il y a la feuille. <em>De quoi avez-vous besoin ?</em> Il a dessiné son composant à lui, tout au bord. Il ne fournit rien. Il demande une seule chose. La prise est vide.",
      demande: "Ajoute le composant <code>Direction</code>, et fais-lui fournir <code>IEcoute</code>.",
      montre: ["component [Desire] as DE", "interface IEcoute", "DE ..> IEcoute : use", "@"],
      reponses: ["component [Direction] as DI\nDI - IEcoute"],
      faux: [
        { t: "component [Direction] as DI\nDI ..> IEcoute : use", non: "Elle aussi en a besoin, c'est bien possible. Mais cela fait deux prises vides, et toujours pas de boule." },
        { t: "component [Direction] as DI\nDI ..> DE : use", non: "Ce n'est pas elle qui a besoin de lui. Pas sur ce plan-là." },
        { t: "component [Direction] as DI", non: "Elle est là, tout près. Il manque le trait." }
      ],
      preuve: { lang: "uml", sortie: "a-t-il ce qu'il demande ? | ✓ avec Direction", file: [{ dit: "a-t-il ce qu'il demande ?", tourne: "Desire" }] },
      indices: [
        "Deux lignes : la brique, puis le trait.",
        "Une brique s'écrit entre crochets, avec un petit nom pour la suite.",
        "Pour fournir : un trait plein, sans flèche, jusqu'à l'interface."
      ],
      reussite: "<code>IEcoute</code>. Sans « s », sans rien. « Qu'on l'écoute, dit la directrice. C'est tout ce qu'il demande. » Elle prend le crayon des mains de Blindé, et repasse sur ton trait."
    }
  ],
  fin: "Le soir, elle tire une chaise au milieu du hall, elle s'assied, et elle écoute. Dix minutes, montre en main. Un robinet. L'horloge. « Alors ? » demande Tison. Alors, rien. Elle se lève, et elle remet la chaise. « Je reviendrai demain », dit-elle à la chaise.",
  acquis: "Tu sais découper en composants, et brancher ce qui est fourni sur ce qui est requis.",
  suite: "Jeudi matin. Trois mille deux cents tiroirs encore. Deux nuits. « Et s'il n'y est pas ? » demande Tison. Personne ne veut entendre cette question. Alors tu l'écris, sur la feuille, mais dans l'autre sens : <em>où l'avez-vous mis, le premier jour ?</em> Pour répondre, il faudra un plan des lieux."
};
