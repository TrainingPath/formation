/* Leçon 7 — « Ça vient d'en haut », épisode 7 : la démarche, relire à voix haute, les fautes à traquer, un petit modèle complet.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "Ça sonne faux",
  decor: "cases-sirene",
  decorFin: "cases-mousse",
  avant: "On sait relier, compter et classer. Et quelque chose est passé dans l'escalier, de haut en bas, avec de la confiture dessus.",
  debut: "Mardi. Sixième étage. La Sirène travaille dans une baignoire, une main sur l'interrupteur. « Lisez », dit-elle. On lit le modèle à voix haute. Quand une phrase sonne juste, elle sourit. Quand elle sonne faux, c'est elle qui <em>sonne</em>. On a prévu des bouchons d'oreilles.",
  but: "Construire un modèle entier, et l'entendre quand il ment.",
  etapes: [
    {
      type: "ordonner",
      recit: "« D'abord, dans l'ordre », dit-elle. Elle a de la mousse sur la tête. « Si vous comptez avant d'avoir des entités, vous compterez quoi ? » On cherche une serviette, et un crayon qui écrit sous l'eau.",
      demande: "Range les étapes, de la première à la dernière.",
      morceaux: ["Repérer les entités", "Lister leurs propriétés", "Donner un identifiant à chacune", "Repérer les associations", "Poser les cardinalités"],
      intrus: [
        { t: "Créer les tables", non: "Pas aujourd'hui. On est encore tout en haut de la Méthode : on dit, on ne construit pas." }
      ],
      indices: [
        "D'abord les choses. Ensuite ce qui les relie.",
        "On ne peut pas dire « combien de fois » avant d'avoir le lien.",
        "Pour choisir ce qui identifie, il faut déjà avoir la liste de ce qu'on sait."
      ],
      reussite: "« Et ensuite ? — Ensuite, on relit. » Elle pose la main sur l'interrupteur. La tour retient son souffle. Au cinquième, on met les bouchons. Au quatrième, il en faut quatorze.",
      trouve: "Entités, propriétés, identifiants, associations, cardinalités. Et l'on relit à voix haute."
    },
    {
      type: "toucher", code: true,
      recit: "On lit. « Une créature dort dans une tente, au plus. » Elle sourit. « Une créature vient d'un village, et d'un seul. » Son sourire s'arrête. Ce n'est pas ce qui est dessiné. La lampe rouge se met à tourner.",
      demande: "Touche la ligne qui dit autre chose.",
      montre: ["CREATURE( #billet, nom )", "VILLAGE( #idVillage, nom )", "TENTE( #idTente, couleur )", "CREATURE 0,1 --( DORMIR )-- 0,n TENTE", "CREATURE 1,n --( VENIR )-- 0,n VILLAGE"],
      choix: [
        { t: "CREATURE( #billet, nom )", non: "Une entité, son identifiant, sa propriété. Elle a hoché la tête, à celle-là." },
        { t: "TENTE( #idTente, couleur )", non: "« Une tente a un numéro et une couleur. » C'est presque une chanson." },
        { t: "CREATURE 0,1 --( DORMIR )-- 0,n TENTE", non: "Au plus une, et peut-être aucune : c'est ce qu'on vient de lire." },
        { t: "CREATURE 1,n --( VENIR )-- 0,n VILLAGE", oui: true }
      ],
      preuve: { lang: "merise", corrige: "CREATURE 1,1 --( VENIR )-- 0,n VILLAGE", file: [
        { dit: "Gaspard dort dans la tente 4", dans: "DORMIR", CREATURE: "Gaspard", TENTE: 4 },
        { dit: "Flamberge vient de Vaux", dans: "VENIR", CREATURE: "Flamberge", VILLAGE: "Vaux" },
        { dit: "Flamberge vient aussi de Bise", dans: "VENIR", CREATURE: "Flamberge", VILLAGE: "Bise" }
      ], sortie: "Gaspard dort dans la tente 4 : ✓\nFlamberge vient de Vaux : ✓\nFlamberge vient aussi de Bise : ⛔ déjà une fois dans VENIR : côté CREATURE, le maxi est 1" },
      indices: [
        "Lis chaque association en partant de <code>CREATURE</code>.",
        "« D'un seul » : c'est le maxi qui le dit.",
        "Laquelle dit « plusieurs », alors qu'on a dit « un » ?"
      ],
      reussite: "Il serait venu de plusieurs villages à la fois. À l'œil, on ne voyait rien. À l'oreille, c'est affreux. On écrit <code>1,1</code>. La lampe s'arrête. Quelque part, un verre finit de tomber.",
      trouve: "On relit chaque association dans les deux sens. Si une phrase sonne faux, on corrige la cardinalité."
    },
    {
      type: "ecrire",
      recit: "Quatre entités, encore, à lui lire. Elle écoute les yeux fermés, le gros orteil sur le robinet d'eau chaude. Elle a des orteils : c'est une question qu'on ne lui pose pas. Trois fois, elle grimace.",
      demande: "Pour chacune : I, pas d'identifiant ; C, un calcul ; R, une information recopiée d'une autre entité ; O, rien à dire.",
      montre: ["# 1", "VILLAGE( nom, altitude )", "# 2", "TENTE( #idTente, places,", "  placesRestantes )", "# 3", "PONT( #idPont, nom )", "# 4", "CREATURE( #billet, nom,", "  altitudeDuVillage )"],
      reponses: ["ICOR", "I C O R", "I, C, O, R"],
      faux: [
        { t: "ICOC", non: "La quatrième n'est pas calculée. Elle est déjà écrite quelque part. Relis la première." },
        { t: "OCOR", non: "Deux villages peuvent s'appeler Vaux. Comment les distinguer ?" }
      ],
      preuve: { lang: "python", dans: ["import re", "sens = [(r\"^[^#]*$\", \"I\"), (\"Restantes\", \"C\"), (\"DuVillage\", \"R\"), (\"\", \"O\")]", "entites = re.findall(r\"[A-Z]+\\([^)]*\\)\", \"\"\"", "@", "\"\"\")", "print(\"\".join(next(lettre for motif, lettre in sens if re.search(motif, e)) for e in entites))"], sortie: "ICOR" },
      indices: [
        "Cherche d'abord celle qui n'a pas de signe #.",
        "Le nombre de places qui restent change dès que quelqu'un se couche.",
        "L'altitude d'un village, on sait déjà où elle habite."
      ],
      reussite: "La troisième était la seule à sonner juste. « Un pont, un numéro, un nom », murmure-t-elle. « C'est beau, un pont. » Personne, dans la tour, ne l'avait entendue parler tout bas.",
      trouve: "À traquer : pas d'identifiant, une donnée calculable, une information recopiée."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et maintenant, un à vous. Une créature a pu ouvrir plusieurs dossiers, ou aucun. Un dossier n'est qu'à une seule créature. Il a un numéro, et un titre. » Elle a déjà le doigt sur le bouton.",
      demande: "Ajoute l'entité <code>DOSSIER</code>, avec <code>numero</code> et <code>titre</code>. Puis, dessous, l'association <code>OUVRIR</code> et ses cardinalités.",
      montre: ["CREATURE( #billet, nom )", "@"],
      reponses: ["DOSSIER( #numero, titre )\nCREATURE 0,n --( OUVRIR )-- 1,1 DOSSIER", "DOSSIER( #numero, titre )\nDOSSIER 1,1 --( OUVRIR )-- 0,n CREATURE"],
      faux: [
        { t: "DOSSIER( numero, titre )\nCREATURE 0,n --( OUVRIR )-- 1,1 DOSSIER", non: "Un dossier sans identifiant : deux dossiers 12, et l'on rouvre le mauvais." },
        { t: "DOSSIER( #numero, titre )\nCREATURE 1,1 --( OUVRIR )-- 0,n DOSSIER", non: "Relis-la : « une créature ouvre exactement un dossier ». Le doigt a bougé." },
        { t: "DOSSIER( #numero, titre, nom )\nCREATURE 0,n --( OUVRIR )-- 1,1 DOSSIER", non: "Le nom est déjà dans <code>CREATURE</code>. Une donnée, un seul endroit." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "dossier 12, « Toit qui fuit »", dans: "DOSSIER", numero: 12, titre: "Toit qui fuit" },
        { dit: "dossier 13, « Toit qui fuit » aussi", dans: "DOSSIER", numero: 13, titre: "Toit qui fuit" },
        { dit: "un autre dossier 12", dans: "DOSSIER", numero: 12, titre: "Autre chose", non: true },
        { dit: "le nom de Flamberge, dans le dossier", dans: "DOSSIER", numero: 14, titre: "Voisins", nom: "Flamberge", non: true },
        { dit: "Flamberge ouvre le 12", dans: "OUVRIR", CREATURE: "Flamberge", DOSSIER: 12 },
        { dit: "Flamberge ouvre le 13", dans: "OUVRIR", CREATURE: "Flamberge", DOSSIER: 13 },
        { dit: "Farfouille ouvre aussi le 12", dans: "OUVRIR", CREATURE: "Farfouille", DOSSIER: 12, non: true },
        { dit: "Onyx n'en ouvre aucun", sans: "OUVRIR", CREATURE: "Onyx" },
        { dit: "un dossier qui n'est à personne", sans: "OUVRIR", DOSSIER: 99, non: true }
      ] },
      indices: [
        "Deux lignes : l'entité, avec son identifiant ; puis le lien.",
        "Pour <em>une</em> créature : « plusieurs, ou aucun ». Pour <em>un</em> dossier : « une seule ».",
        "Chaque cardinalité se colle à l'entité d'où l'on part."
      ],
      reussite: "Vous lisez les phrases, une à une. Un silence. Un vrai. Elle retire la main de l'interrupteur. « Dans cette tour, dit-elle, cela fait trente ans que rien n'avait sonné juste. »"
    }
  ],
  fin: "« D'où viennent-ils, tous ces modèles faux ? — D'en haut, dit la Sirène. Je les corrige, et je les remonte. Et l'année d'après, je reçois les mêmes. D'en bas. » Elle trouve cela normal. On lui rend sa serviette.",
  acquis: "Tu sais construire un petit modèle complet, et le relire à voix haute.",
  suite: "Au septième, on se perd. Il n'y a que des couloirs. Au bout d'une heure, on tombe sur un monsieur immense, avec un plan, et des cornes. « Vous êtes déjà passés », dit-il. C'est le Minotaure. Les couloirs, c'est son service."
};
