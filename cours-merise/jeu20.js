/* Leçon 20 — « Ça vient d'en haut », épisode 20 : une faute de mini retrouvée, un ordre traduit en cardinalité, une clé obligatoire, le modèle du village.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "On voit très bien la fumée",
  decor: "cases-couleurs",
  decorFin: "cases-carton",
  avant: "La vieille dame a ouvert le tiroir, d'un coup sec. Dedans, l'original de l'ordre n° 1, en couleurs.",
  debut: "Lundi. La petite flèche a une porte. Elle a une fenêtre. Elle a une cheminée, et de la fumée. « C'est une maison », dit Autre. Trente ans qu'on l'imprime partout, et qu'on lit : <em>vers le haut</em>. « Bien sûr, dit la vieille dame. Une case. Quatre murs et un toit. Que vouliez-vous que ce soit ? »",
  but: "Assembler un modèle entier, pour que quelqu'un y habite.",
  etapes: [
    {
      type: "toucher",
      recit: "« L'employée n° 1, murmure le Basilic. La fiche refusée. — J'étais sortie accueillir les nouveaux, dit-elle. À la porte, on m'a demandé mon chef. L'article 1, c'est moi qui l'avais écrit, la veille. J'étais fatiguée. »",
      demande: "Quelle faute avait-elle faite, dans son modèle des employés ?",
      choix: [
        { t: "Elle avait oublié l'identifiant", non: "Le n° 1 ? Non. Elle l'a gardé toute sa vie. Sur son billet aussi." },
        { t: "Côté subordonné, <code>1,1</code> au lieu de <code>0,1</code>", oui: true },
        { t: "Elle avait mis le chef dans une autre table", non: "Une seule table, et une flèche vers elle-même : c'était bien." },
        { t: "Côté chef, <code>0,n</code> au lieu de <code>1,1</code>", non: "Un chef peut encadrer plusieurs personnes, ou aucune. Cette patte-là était juste." }
      ],
      indices: [
        "« Chacun a un chef, sans exception. » Traduis en cardinalité.",
        "Qui ne pouvait pas remplir la case ?",
        "Un seul signe, tout à gauche."
      ],
      reussite: "« Un 1 pour un 0. Sans personne en haut, forcément, cela s'est mis à tourner. » Au-dessus de nous, quelque chose s'arrête de grincer. On ne s'était jamais rendu compte que cela grinçait.",
      trouve: "Un seul mini de travers, et c'est toute la règle du métier qui change."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On relit l'ordre, tous ensemble. <em>Que personne ne reste sans case.</em> M. Point y avait lu une menace. C'était une cardinalité. Une case, elle, peut attendre quelqu'un, ou loger toute une famille. Et l'on n'habite qu'un endroit.",
      demande: "Traduis l'ordre n° 1 : l'association <code>HABITER</code>, entre <code>CREATURE</code> et <code>CASE</code>, avec ses deux cardinalités.",
      reponses: ["CREATURE 1,1 --( HABITER )-- 0,n CASE", "CASE 0,n --( HABITER )-- 1,1 CREATURE"],
      faux: [
        { t: "CREATURE 0,1 --( HABITER )-- 0,n CASE", non: "Mini 0 : quelqu'un pourrait rester sans case. C'est justement ce que l'ordre interdit." },
        { t: "CREATURE 1,1 --( HABITER )-- 1,1 CASE", non: "Une seule personne par case. Flamberge devrait choisir entre ses trois enfants." },
        { t: "CREATURE 1,n --( HABITER )-- 0,n CASE", non: "Plusieurs cases chacun. On n'a pas tant de planches." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "Flamberge habite la case 1", dans: "HABITER", CREATURE: "Flamberge", CASE: 1 },
        { dit: "sa fille aînée aussi", dans: "HABITER", CREATURE: "l'aînée", CASE: 1 },
        { dit: "Flamberge habite aussi la case 2", dans: "HABITER", CREATURE: "Flamberge", CASE: 2, non: true },
        { dit: "la case 40 attend quelqu'un", sans: "HABITER", CASE: 40 },
        { dit: "Onyx n'a pas de case", sans: "HABITER", CREATURE: "Onyx", non: true }
      ] },
      indices: [
        "« Personne ne reste sans » : au moins combien ?",
        "« On n'habite qu'un endroit » : au plus combien ?",
        "De l'autre côté : une case vide, c'est permis. Une case pleine de petits dragons aussi."
      ],
      reussite: "Un mini à 1. On l'avait eu sous les yeux trente ans, dans un cadre. M. Point relit la ligne. Il la relit encore. « On <em>construit</em> ? » dit-il. Il a oublié le point.",
      trouve: "« Personne sans… », « toujours », « au moins un » : dans un modèle, c'est un mini à 1."
    },
    {
      type: "toucher", code: true,
      recit: "« Alors, on traduit, vite ! » dit la Licorne. On descend au MLD. Un jour, il a fallu une phrase pour cela, et trente ans pour la lire. Il faut maintenant une colonne.",
      demande: "Que devient l'ordre n° 1, au bout de la table <code>CREATURE</code> ?",
      montre: ["CASE( #idCase, couleurPorte )", "CREATURE( #billet, nom,", "  #idCase -> CASE @ )"],
      choix: [
        { t: "NULL", non: "« Sans case : permis. » C'est l'ordre, à l'envers." },
        { t: "NOT NULL", oui: true },
        { t: "NOT NULL UNIQUE", non: "Et la famille ? Une seule personne par porte, c'est triste, les soirs d'hiver." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "la case 1, porte rouge", dans: "CASE", idCase: 1, couleurPorte: "rouge" },
        { dit: "billet 3, Flamberge, case 1", dans: "CREATURE", billet: 3, nom: "Flamberge", idCase: 1 },
        { dit: "sa fille aînée, case 1", dans: "CREATURE", billet: 4, nom: "l'aînée", idCase: 1 },
        { dit: "Onyx, case 77, qui n'est pas bâtie", dans: "CREATURE", billet: 60, nom: "Onyx", idCase: 77, non: true },
        { dit: "Onyx, sans case", dans: "CREATURE", billet: 60, nom: "Onyx", idCase: null, non: true }
      ] },
      indices: [
        "Le mini est à 1.",
        "Le maxi de l'autre côté est à n : la même case peut revenir.",
        "Deux mots, vus en rouge sur le registre de la gargouille. Cette fois, ils sont à leur place."
      ],
      reussite: "Les deux mêmes mots que sur la fiche refusée. Jeudi, ils laissaient quelqu'un sous la pluie. Ce soir, ils veulent dire : on n'oubliera personne. « Tout dépend de la question », dit la gargouille.",
      trouve: "Une contrainte n'est ni bonne ni mauvaise : elle vaut ce que vaut la règle qu'elle traduit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste une nuit et un jour. Tout le monde bâtit, dans plusieurs cases, et l'on note les heures. Chaque case a des fenêtres : la 1, la 2, la 3. Il y a donc une fenêtre 1 partout.",
      demande: "Ajoute <code>FENETRE</code>, avec sa clé composite et sa <code>largeur</code>. Puis <code>BATIR</code>, entre <code>CREATURE</code> et <code>CASE</code>, qui porte <code>heures</code>.",
      montre: ["CASE( #idCase, couleurPorte )", "CREATURE( #billet, nom, #idCase -> CASE )", "@"],
      reponses: ["FENETRE( #idCase -> CASE, #numero, largeur )\nBATIR( #billet -> CREATURE, #idCase -> CASE, heures )", "FENETRE( #idCase, #numero, largeur )\nidCase -> CASE\nBATIR( #billet, #idCase, heures )\nbillet -> CREATURE, idCase -> CASE"],
      faux: [
        { t: "FENETRE( #numero, largeur )\nBATIR( #billet -> CREATURE, #idCase -> CASE, heures )", non: "Une seule fenêtre 1 dans tout le village. C'est un village sombre." },
        { t: "FENETRE( #idCase -> CASE, #numero, largeur )\nBATIR( #billet -> CREATURE, idCase, heures )", non: "Chacun ne bâtirait qu'une seule case. Le Kraken a huit marteaux : ce serait dommage." },
        { t: "FENETRE( #idCase -> CASE, #numero, largeur )\nBATIR( #billet -> CREATURE, #idCase -> CASE )", non: "Et les heures ? Demain, on voudra savoir qui remercier." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "les cases 1, rouge, et 2, bleue", dans: "CASE", idCase: [1, 2], couleurPorte: ["rouge", "bleue"] },
        { dit: "Gaspard, billet 7, case 1", dans: "CREATURE", billet: 7, nom: "Gaspard", idCase: 1 },
        { dit: "la fenêtre 1 de la case 1", dans: "FENETRE", idCase: 1, numero: 1, largeur: 80 },
        { dit: "la fenêtre 1 de la case 2", dans: "FENETRE", idCase: 2, numero: 1, largeur: 60 },
        { dit: "encore une fenêtre 1, case 1", dans: "FENETRE", idCase: 1, numero: 1, largeur: 40, non: true },
        { dit: "une fenêtre 1 à la case 99", dans: "FENETRE", idCase: 99, numero: 1, largeur: 80, non: true },
        { dit: "Gaspard bâtit la case 1, 3 heures", dans: "BATIR", billet: 7, idCase: 1, heures: 3 },
        { dit: "Gaspard bâtit la case 2, 5 heures", dans: "BATIR", billet: 7, idCase: 2, heures: 5 },
        { dit: "encore la case 1, 2 heures de plus", dans: "BATIR", billet: 7, idCase: 1, heures: 2, non: true },
        { dit: "Gaspard bâtit la case 99", dans: "BATIR", billet: 7, idCase: 99, heures: 1, non: true },
        { dit: "un inconnu bâtit la case 2", dans: "BATIR", billet: 999, idCase: 2, heures: 1, non: true }
      ] },
      indices: [
        "La fenêtre est une entité faible : comme l'œuf et son nid.",
        "<code>BATIR</code> est un N:M : deux clés étrangères, toutes deux dans la clé.",
        "Chacune des deux porte ensuite une seule propriété."
      ],
      reussite: "La vieille dame relit tout, debout, un crayon sur l'oreille. « C'est ce que je voulais dire », dit-elle. Et elle s'assied, enfin. Il n'y a qu'une chaise. Tu la lui avais laissée."
    }
  ],
  fin: "« Mais avec quoi ? » demande la Poule, qui tient le budget. Tison ouvre la porte de la cave. Trente ans de formulaires, jusqu'au plafond. Le golem en plie un en huit, et tape dessus. Rien ne bouge. « Du carton, dit-il. Du très, très bon carton. »",
  acquis: "Tu sais mener un modèle du cahier des charges jusqu'aux tables.",
  suite: "« Et demain, minuit ? » demande Tison. M. Point range ses crayons. « On construit. Bien. Mais le tampon, lui, tombera. C'est réglé. Sur les fiches libres. — Il n'y en a plus ! — Si, dit M. Point. Il en reste une. » Il ne dit pas laquelle. Point."
};
