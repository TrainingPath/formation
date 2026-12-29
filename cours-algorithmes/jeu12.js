/* Jour 12 — « Le Vol des étoiles », épisode 12 : le compteur, l'accumulateur, 0 pour une somme et 1 pour un produit.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "L'homme aux lampes",
  decor: "puits",
  avant: "Au fond du puits vit Nadir, le frère jumeau de Zénith. Ils ne se parlent plus depuis trente ans. Son atelier est rempli de lumières.",
  debut: "Des lumières, du sol au plafond. Certaines grosses comme une citrouille, d'autres comme une noisette. « Ce ne sont pas des étoiles, dit Nadir. Regarde. » Il en ouvre une. Une mèche, de l'huile, un petit verre. Des lampes. De simples lampes. « Une pour chacune », dit-il.",
  but: "Compte les lampes de Nadir, et essaie de comprendre à quoi elles servent.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Nadir remplit trois lampes devant toi. Cinq gouttes dans la première, deux dans la deuxième, huit dans la troisième. Les lucioles tiennent deux comptes à la fois.",
      demande: "On tape 5, puis 2, puis 8. Qu'écrivent les lucioles ?",
      montre: ["nb ← 0", "huile ← 0", "POUR i DE 1 A 3 FAIRE", "    Lire(gouttes)", "    nb ← nb + 1", "    huile ← huile + gouttes", "FINPOUR", "Écrire(nb)", "Écrire(huile)"],
      reponses: ["3\n15"],
      faux: [
        { t: "15\n3", non: "<code>nb</code> est écrit en premier, et lui ne grandit que de 1 à chaque tour." },
        { t: "3\n8", non: "<code>huile</code> garde ce qu'il contenait déjà, et y ajoute les nouvelles gouttes." },
        { t: "15\n15", non: "<code>nb</code> ajoute 1 à chaque tour, pas le nombre de gouttes." }
      ],
      preuve: { lang: "pseudo", entree: "5\n2\n8" },
      indices: [
        "L'un répond à « combien de lampes ? », l'autre à « quel total ? »",
        "<code>nb</code> : 1 de plus par tour. <code>huile</code> : les gouttes de plus par tour.",
        "Trois tours. Et 5, plus 2, plus 8."
      ],
      reussite: "Trois lampes, quinze gouttes. « Pas une de trop, dit Nadir. L'huile de lune, ça se récolte à la cuillère. » Il lui en manque, d'ailleurs, des cuillères.",
      trouve: "Le compteur ajoute 1. L'accumulateur ajoute la valeur."
    },
    {
      type: "toucher", code: true,
      recit: "« Une lentille double la lumière, explique Nadir. J'en mets quatre. » Les lucioles calculent, et annoncent : zéro. Il se gratte la tête. Ça lui en met partout.",
      demande: "Choisis la bonne valeur de départ.",
      montre: ["@", "POUR i DE 1 A 4 FAIRE", "    lumiere ← lumiere * 2", "FINPOUR", "Écrire(\"Lumière multipliée par \", lumiere)"],
      choix: [
        { t: "lumiere ← 0", non: "Zéro fois deux, ça fait zéro. Quatre fois de suite." },
        { t: "lumiere ← 2", non: "Ça compte une lentille de trop, avant même de commencer." },
        { t: "lumiere ← 1", oui: true },
        { t: "lumiere ← i", non: "Avant la boucle, <code>i</code> ne contient encore rien." }
      ],
      preuve: { lang: "pseudo", sortie: "Lumière multipliée par 16" },
      indices: [
        "Quel nombre ne change rien quand on multiplie ?",
        "Pour une somme, on part de 0. Pour un produit, pas du tout.",
        "Un fois deux, ça fait bien deux."
      ],
      reussite: "Seize fois plus de lumière. Il te met la lampe dans les mains. Tison voit, pour la première fois, l'ombre de ses propres cils.",
      trouve: "Une somme part de 0, un produit part de 1."
    },
    {
      type: "ordonner", code: true,
      recit: "« Les grosses d'un côté, les petites de l'autre, dit Nadir. Les grosses, c'est pour les premières. » Les premières quoi ? Il a déjà le dos tourné.",
      demande: "Remets dans l'ordre : on compte les lampes d'au moins 10 pouces.",
      morceaux: ["grosses ← 0", "POUR i DE 1 A 4 FAIRE", "    Lire(taille)", "    SI taille >= 10 ALORS grosses ← grosses + 1 FINSI", "FINPOUR"],
      preuve: { lang: "pseudo", entree: "12\n3\n15\n9", dans: ["@", "Écrire(\"Grosses lampes : \", grosses)"], sortie: "⌨ 12\n⌨ 3\n⌨ 15\n⌨ 9\nGrosses lampes : 2" },
      indices: [
        "Le compteur part de 0, une seule fois, avant la boucle.",
        "Dans la boucle, on lit une taille, puis on la regarde.",
        "<code>FINPOUR</code> referme tout."
      ],
      reussite: "Deux grosses. « Celle-ci, dit Nadir en posant la main sur la plus énorme, elle est pour la Veilleuse. » Il dit ça comme on parle d'une invitée.",
      trouve: "Nadir a fait une lampe pour chaque étoile de sa sœur. 464."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à savoir s'il y a assez d'huile. Cinq bidons à vérifier, un par un. Nadir les secoue à côté de son oreille. Il dit que c'est très précis.",
      demande: "Mets <code>total</code> à 0. Puis, cinq fois : lis <code>gouttes</code>, et ajoute-les à <code>total</code>. Cinq lignes.",
      reponses: ["total ← 0\nPOUR i DE 1 A 5 FAIRE\n    Lire(gouttes)\n    total ← total + gouttes\nFINPOUR"],
      faux: [
        { t: "POUR i DE 1 A 5 FAIRE\n    Lire(gouttes)\n    total ← total + gouttes\nFINPOUR", non: "Au premier tour, <code>total</code> ne contient rien. Il faut le préparer avant la boucle." },
        { t: "POUR i DE 1 A 5 FAIRE\n    total ← 0\n    Lire(gouttes)\n    total ← total + gouttes\nFINPOUR", non: "Tu vides <code>total</code> à chaque tour. Il ne reste que le dernier bidon." },
        { t: "total ← 0\nPOUR i DE 1 A 5 FAIRE\n    Lire(gouttes)\n    total ← total + 1\nFINPOUR", non: "Ça compte les bidons, pas les gouttes." },
        { t: "total ← 0\nPOUR i DE 1 A 5 FAIRE\n    Lire(gouttes)\n    total ← gouttes\nFINPOUR", non: "Chaque bidon efface le précédent. Il faut l'ajouter au total." }
      ],
      preuve: { lang: "pseudo", entree: "800\n650\n900\n120\n530", dans: ["@", "Écrire(\"Il y a \", total, \" gouttes.\")"], sortie: "⌨ 800\n⌨ 650\n⌨ 900\n⌨ 120\n⌨ 530\nIl y a 3000 gouttes." },
      indices: [
        "Une ligne avant la boucle, deux lignes dedans.",
        "Dedans : on lit, puis on ajoute ce qu'on vient de lire.",
        "<code>total</code> reçoit <code>total</code>, plus les gouttes de ce bidon."
      ],
      reussite: "Trois mille gouttes. « Juste assez, soupire Nadir. Trente ans d'économies. » Il regarde le petit rond de ciel, tout là-haut. Cette nuit, il y manque douze étoiles de plus."
    }
  ],
  fin: "« Et à quoi servent-elles ? » demandes-tu. Nadir ouvre la bouche. Dans l'escalier, mille clés se mettent à tinter. « AU NOM DU COUVRE-FEU ! » rugit le capitaine Verrou, depuis la dernière marche. Il voit les lumières. Il devient tout blanc. « Les étoiles… Je les ai retrouvées. »",
  acquis: "Tu sais compter, additionner et multiplier dans une boucle, avec la bonne valeur de départ.",
  suite: "On emmène Nadir. On souffle ses lampes, une à une, et on les met sous clé. En passant devant sa sœur, il ne dit que trois mots : « Dessine les nuits. » Elle ne répond rien. Mais le soir même, elle sort un crayon."
};
