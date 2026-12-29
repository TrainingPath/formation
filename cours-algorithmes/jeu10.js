/* Jour 10 — « Le Vol des étoiles », épisode 10 : POUR, le pas, le compteur dans un calcul, ne pas toucher au compteur.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Combien ?",
  decor: "puits",
  avant: "Au fond du puits, une porte ronde porte trente nombres, de 1 à 30, et une question. Derrière, quelqu'un siffle.",
  debut: "« Combien ? » demande la porte. De tout là-haut, la voix de Zénith descend, minuscule : « Quatre cent soixante-quatre ! C'est le nombre d'étoiles ! » Tison tourne la roulette. Quatre, six, quatre. La porte ne bouge pas. Le sifflement non plus.",
  but: "Trouve le bon total, et ouvre la porte ronde.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Les lucioles s'échauffent. De 1 à 4 : est-ce que le 4 compte ? La question intéresse énormément Dernière.",
      demande: "Qu'écrivent les lucioles ?",
      montre: ["POUR i DE 1 A 4 FAIRE", "    Écrire(\"Nuit \", i)", "FINPOUR"],
      reponses: ["Nuit 1\nNuit 2\nNuit 3\nNuit 4"],
      faux: [
        { t: "Nuit 1\nNuit 2\nNuit 3", non: "« Et moi ? » dit une petite voix. La borne de fin est comprise." },
        { t: "Nuit i\nNuit i\nNuit i\nNuit i", non: "<code>i</code> n'a pas de guillemets : on écrit ce qu'il contient, et il change à chaque tour." },
        { t: "Nuit 1\nNuit 4", non: "La boucle passe par tous les nombres, pas seulement par les bords." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "<code>i</code> vaut 1 au premier tour, 2 au deuxième…",
        "La boucle ajoute 1 toute seule, à chaque tour.",
        "Quatre tours, donc quatre lignes."
      ],
      reussite: "« Elle compte ! La dernière compte ! » Dernière fait trois tours sur elle-même. Personne ne l'avait jamais vue aussi brillante.",
      trouve: "<code>POUR i DE 1 A n</code> : le dernier est compris."
    },
    {
      type: "toucher", code: true,
      recit: "Avant de l'essayer de nouveau, il faut remettre la roulette à zéro : 5, 4, 3, 2, 1. Dans l'autre sens, elle se bloque.",
      demande: "Choisis la première ligne, pour compter à rebours.",
      montre: ["@", "    Écrire(i)", "FINPOUR", "Écrire(\"Clic.\")"],
      choix: [
        { t: "POUR i DE 5 A 1 FAIRE", non: "Sans rien préciser, on avance de 1. Et de 5, on n'arrive jamais à 1 en montant : zéro tour." },
        { t: "POUR i DE 1 A 5 FAIRE", non: "Ça monte. Il fallait descendre." },
        { t: "POUR i DE 1 A 5 PAS -1 FAIRE", non: "Le pas descend, mais on part déjà d'en bas : zéro tour." },
        { t: "POUR i DE 5 A 1 PAS -1 FAIRE", oui: true }
      ],
      preuve: { lang: "pseudo", sortie: "5\n4\n3\n2\n1\nClic." },
      indices: [
        "On part du plus grand, et on va vers le plus petit.",
        "Le mot <code>PAS</code> dit de combien change le compteur.",
        "Pour descendre, le pas est négatif."
      ],
      reussite: "Clic. La roulette est à zéro. Derrière la porte, le sifflement s'arrête une seconde, comme si quelqu'un comptait avec toi.",
      trouve: "<code>PAS -1</code> fait descendre le compteur."
    },
    {
      type: "toucher", code: true,
      recit: "Tison a écrit l'addition tout seul, sur le mur, avec sa queue. Les lucioles la lisent, et s'emmêlent. L'une de ces lignes leur prend leur travail.",
      demande: "Touche la ligne que les lucioles refusent.",
      choix: [
        { t: "somme ← 0", non: "Celle-là est indispensable : on part de rien." },
        { t: "POUR i DE 1 A 5 FAIRE", non: "Cinq tours, de 1 à 5 : c'est clair." },
        { t: "    somme ← somme + i", non: "Elle ajoute le nombre du tour au total : très bien." },
        { t: "    i ← i + 1", oui: true },
        { t: "FINPOUR", non: "Elle referme la boucle. Il la faut." }
      ],
      preuve: { lang: "pseudo", refuse: true },
      indices: [
        "Dans un <code>POUR</code>, qui fait avancer le compteur ?",
        "La boucle ajoute déjà 1 à <code>i</code>, toute seule.",
        "Une ligne le fait une deuxième fois."
      ],
      reussite: "« C'est <em>notre</em> compteur », disent quatre cent soixante-cinq petites voix. Tison efface la ligne avec son ventre.",
      trouve: "Dans un <code>POUR</code>, on ne touche jamais au compteur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une étoile la première nuit, deux la deuxième… trente la trentième. Tison regarde les nombres de la porte, et comprend. « Ce sont les nuits du voleur. »",
      demande: "<code>somme</code> vaut 0. Ajoutes-y tous les nombres de 1 à 30, avec une boucle <code>POUR</code>.",
      reponses: ["POUR i DE 1 A 30 FAIRE\n    somme ← somme + i\nFINPOUR"],
      faux: [
        { t: "POUR i DE 1 A 29 FAIRE\n    somme ← somme + i\nFINPOUR", non: "« Et la dernière ? » Il manque la trentième nuit." },
        { t: "POUR i DE 1 A 30 FAIRE\n    somme ← somme + 1\nFINPOUR", non: "Tu ajoutes 1 à chaque nuit. Il faut ajouter le nombre de la nuit." },
        { t: "POUR i DE 1 A 30 FAIRE\n    somme ← i\nFINPOUR", non: "Chaque nuit efface les précédentes. Il faut les ajouter au total." },
        { t: "somme ← 465", marche: true, non: "C'est le bon total ! Mais la porte veut voir le calcul : une boucle <code>POUR</code>." }
      ],
      exige: { motif: "\\bPOUR\\b", non: "Le total est bon ! Mais la porte veut voir le calcul : une boucle <code>POUR</code>." },
      preuve: { lang: "pseudo", dans: ["somme ← 0", "@", "Écrire(\"Total : \", somme)"], sortie: "Total : 465" },
      indices: [
        "Trois lignes : l'ouverture de la boucle, l'addition, la fermeture.",
        "Le compteur vaut justement le nombre à ajouter.",
        "Au milieu : <code>somme</code> reçoit <code>somme</code>, plus le compteur."
      ],
      reussite: "Quatre cent soixante-cinq. Un de plus que les étoiles de Zénith. Tison tourne : quatre, six, cinq. CLIC. Dernière ne dit rien. C'est son numéro."
    }
  ],
  fin: "« Impossible, crie Zénith, tout là-haut. Il n'y a que quatre cent soixante-quatre étoiles ! Trente nuits, et il n'en restera aucune ! » Derrière la porte, on ne siffle plus. Une voix répond, tout bas, pour toi seulement : « Elle s'est trompée d'une. »",
  acquis: "Tu sais répéter un nombre de fois connu avec POUR, descendre avec PAS, et additionner avec le compteur.",
  suite: "La porte s'entrouvre… sur une deuxième porte. Celle-là n'a ni serrure, ni question. Il faut frapper, au moins une fois, et recommencer jusqu'à ce qu'on réponde."
};
