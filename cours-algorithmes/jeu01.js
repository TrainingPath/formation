/* Jour 1 — « Le Vol des étoiles », épisode 1 : les propriétés d'un algorithme, ALGORITHME, DEBUT, FIN.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Mille marches",
  decor: "observatoire",
  debut: "Cette nuit, l'étoile la plus brillante du ciel s'est éteinte. Tu as grimpé les mille marches de l'Observatoire, Tison sur l'épaule. Là-haut, une femme en noir, des épingles d'argent plein les cheveux, fixe un trou dans le ciel. « Je suis Zénith, dit-elle. On m'a volé la Veilleuse. »",
  but: "Apprends à parler aux lucioles de l'Observatoire, et donne l'alarme.",
  etapes: [
    {
      type: "toucher",
      recit: "Sous le dôme volettent des centaines de lucioles. Une par étoile, et une de trop. « Elles font exactement ce qu'on leur dit, soupire Zénith. Hier, j'ai demandé un peu de lumière. Elles m'ont demandé combien. »",
      demande: "Quelle consigne les lucioles peuvent-elles suivre sans poser de question ?",
      choix: [
        { t: "Éclairer un petit moment.", non: "Un petit moment, c'est combien de temps ? Elles vont te le demander toute la nuit." },
        { t: "Se poser à trois pas de la porte.", oui: true },
        { t: "Voler un peu plus haut.", non: "Un peu plus haut, c'est jusqu'où ? Elles attendent une mesure." },
        { t: "Faire de leur mieux.", non: "Leur mieux ? Elles ne connaissent pas. Il leur faut un geste." }
      ],
      indices: [
        "Une bonne instruction ne se comprend que d'une seule façon.",
        "Cherche celle où rien ne reste à deviner : ni combien, ni où.",
        "Une seule donne une distance."
      ],
      reussite: "Elles se posent toutes ensemble, à trois pas. Pas un de plus. « Enfin quelqu'un de clair », dit Zénith.",
      trouve: "Précis : une instruction ne laisse rien à deviner."
    },
    {
      type: "ordonner", code: true,
      recit: "Pour donner l'alarme, il faut la grande lanterne. Sa recette est gravée sur cinq plaques de cuivre. Quelqu'un les a rangées par taille. C'est joli, et ça ne veut plus rien dire.",
      demande: "Remets la recette dans l'ordre.",
      morceaux: ["ALGORITHME GrandeLanterne", "DEBUT", "    Ouvrir la lanterne", "    Allumer la mèche", "FIN"],
      preuve: { lang: "pseudo", sortie: "Ouvrir la lanterne\nAllumer la mèche" },
      indices: [
        "Un algorithme commence toujours par son nom.",
        "<code>DEBUT</code> et <code>FIN</code> entourent les gestes.",
        "On n'allume pas une mèche dans une lanterne fermée."
      ],
      reussite: "La lanterne s'ouvre, puis s'allume. Dans l'autre sens, Tison a vérifié : ça fait surtout de la fumée.",
      trouve: "Ordonné : on ouvre avant d'allumer."
    },
    {
      type: "toucher",
      recit: "Dès que la Veilleuse a disparu, Zénith a donné une consigne aux lucioles : « Regardez le ciel. Si elle n'y est pas, recommencez. » Depuis, elles regardent. Elles n'ont pas soufflé une seconde.",
      demande: "Qu'est-ce qui ne va pas dans cette consigne ?",
      choix: [
        { t: "Elle n'est pas précise : on ne sait pas quoi regarder.", non: "Si : le ciel, et la Veilleuse. Elles savent très bien quoi regarder." },
        { t: "Elle n'est pas effective : personne ne peut faire ça.", non: "Regarder le ciel, une luciole sait le faire. Le problème est ailleurs." },
        { t: "Elle n'est pas finie : elle peut ne jamais s'arrêter.", oui: true },
        { t: "Elle n'est pas ordonnée : les gestes sont à l'envers.", non: "On regarde, puis on recommence : l'ordre est bon." }
      ],
      indices: [
        "Que se passe-t-il si la Veilleuse ne revient jamais ?",
        "Un algorithme doit bien se terminer un jour.",
        "C'est la première des cinq propriétés de la leçon."
      ],
      reussite: "« Arrêtez », dit Zénith. Elles s'endorment en plein vol, une par une, comme des étincelles qui retombent. Tison en rattrape trois.",
      trouve: "Fini : un algorithme s'arrête toujours."
    },
    {
      type: "toucher", code: true,
      recit: "Une toute petite luciole arrive, essoufflée. C'est la numéro 465, le bout de la file. On l'appelle Dernière. « Et moi ? » demande-t-elle. On l'a encore oubliée dans la ronde.",
      demande: "Touche la ligne que les lucioles ne suivront jamais.",
      choix: [
        { t: "ALGORITHME Ronde", non: "C'est le nom de la ronde. Il en faut un." },
        { t: "DEBUT", non: "C'est là que la ronde commence." },
        { t: "    Faire le tour du dôme", non: "Elle est entre <code>DEBUT</code> et <code>FIN</code> : elle sera suivie." },
        { t: "FIN", non: "Elle dit que la ronde est terminée. C'est son rôle." },
        { t: "    Réveiller Dernière", oui: true }
      ],
      preuve: { lang: "pseudo", refuse: true },
      indices: [
        "Regarde où se trouve chaque ligne.",
        "Quand les lucioles lisent <code>FIN</code>, elles rentrent se coucher.",
        "Une seule ligne est écrite trop tard."
      ],
      reussite: "Écrite trop tard, sous le dernier mot. « C'est toujours là qu'on me met », dit Dernière. Elle n'a pas l'air fâchée. Elle a l'air d'avoir l'habitude.",
      trouve: "Dernière, la luciole 465, est toujours celle qu'on oublie."
    },
    {
      type: "ecrire", comme: "code",
      recit: "À toi. Zénith te tend une feuille vierge et un crayon d'argent. « Un seul geste, dit-elle. Mais dans les règles. »",
      demande: "Écris l'algorithme <code>Alarme</code>, avec une seule instruction : Sonner la cloche. Quatre lignes.",
      reponses: ["ALGORITHME Alarme\nDEBUT\n    Sonner la cloche\nFIN"],
      faux: [
        { t: "Sonner la cloche", non: "C'est le bon geste, mais il est tout seul. Il lui faut un nom, une ouverture et une fermeture." },
        { t: "DEBUT\n    Sonner la cloche\nFIN", marche: true, non: "Il manque la première ligne : celle qui donne son nom à l'algorithme." },
        { t: "ALGORITHME Alarme\n    Sonner la cloche\nFIN", non: "Il manque un mot avant le geste : celui qui dit où commencer." },
        { t: "ALGORITHME Alarme\nDEBUT\n    Sonner la cloche", non: "Elles sonnent, et ne savent pas que c'est terminé. Il manque le dernier mot." }
      ],
      exige: { motif: "^\\s*ALGORITHME\\s+\\w+\\s*\\n\\s*DEBUT\\b", non: "Le geste est là. Vérifie les deux premières lignes : le nom de l'algorithme, puis son ouverture." },
      preuve: { lang: "pseudo", sortie: "Sonner la cloche" },
      indices: [
        "Quatre lignes : le nom, l'ouverture, le geste, la fermeture.",
        "La première commence par le mot <code>ALGORITHME</code>.",
        "Le geste se glisse entre <code>DEBUT</code> et <code>FIN</code>."
      ],
      reussite: "DONG. Dans la vallée, une fenêtre s'allume. Puis dix. Puis toutes. Le royaume entier regarde en l'air."
    }
  ],
  fin: "Zénith ouvre un registre énorme. Quatre cent soixante-quatre étoiles, toutes baptisées par elle. Elle barre la première. « Il reviendra, dit-elle. Les voleurs reviennent toujours. » Tison, lui, regarde encore le trou. « C'est bizarre, souffle-t-il. Le noir a bougé. »",
  acquis: "Tu sais reconnaître un bon algorithme, et en écrire un dans les règles : son nom, DEBUT, les gestes, FIN.",
  suite: "La nuit prochaine, il en manquera peut-être une autre. Pour le savoir, il faudra se souvenir de celles d'hier. Or une luciole n'a aucune mémoire. « Il leur faut des bocaux », dit Zénith."
};
