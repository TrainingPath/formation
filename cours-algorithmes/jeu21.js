/* Jour 21 — « Le Vol des étoiles », épisode 21 : la copie, les variables locales, l'ordre des arguments, le retour anticipé.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Une copie pour le capitaine",
  decor: "observatoire10",
  avant: "Le vieux rouleau est une boîte à outils : des lampes, de l'huile, des rangées, et un mot, « allumer ». Le capitaine Verrou vient saisir le registre des étoiles.",
  debut: "« Le registre ! » tonne le capitaine, la main tendue. Trente ans de travail. Il a déjà trempé sa grosse plume dans l'encre rouge. Zénith ne bouge pas. Alors Dernière se pose sur ton épaule, et chuchote : « Et si on ne lui donnait pas le registre… mais seulement ce qu'il y a dedans ? »",
  but: "Donne une copie au capitaine, et garde l'original intact.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le capitaine reçoit son nombre, et le barre d'un grand zéro rouge. Très satisfait. Il n'a pas remarqué qu'on ne lui avait tendu qu'un double.",
      demande: "Qu'écrivent les lucioles ?",
      montre: ["PROCÉDURE gribouiller(n : ENTIER)", "DEBUT", "    n ← 0", "FIN", "", "registre ← 464", "gribouiller(registre)", "Écrire(registre)"],
      reponses: ["464"],
      faux: [
        { t: "0", non: "Il a gribouillé sur sa copie, <code>n</code>. L'original, lui, n'a pas bougé." },
        { t: "n", non: "<code>n</code> n'existe qu'à l'intérieur de la procédure." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "Que reçoit la procédure : la variable, ou une copie de sa valeur ?",
        "<code>n</code> est une boîte à elle. Elle disparaît à la fin.",
        "Personne n'a rien rangé dans <code>registre</code>, à part la première ligne."
      ],
      reussite: "Quatre cent soixante-quatre. Le registre n'a pas une tache. « Affaire classée », dit le capitaine, en glissant son zéro dans sa poche.",
      trouve: "Une fonction reçoit une copie : l'original ne bouge pas."
    },
    {
      type: "toucher", code: true,
      recit: "« Et combien en reste-t-il ? » Pour lui répondre, Zénith a une fonction toute prête. Il faut lui donner deux nombres. Dans le bon ordre, sinon elle dit n'importe quoi, sans prévenir.",
      demande: "Il y avait 464 étoiles, 231 ont disparu. Choisis le bon appel.",
      montre: ["FONCTION reste(avant : ENTIER, parties : ENTIER) : ENTIER", "DEBUT", "    RETOURNER avant - parties", "FIN", "", "Écrire(\"Il en reste \", @)"],
      choix: [
        { t: "reste(231, 464)", non: "Elle calcule, sans protester : moins deux cent trente-trois étoiles." },
        { t: "reste(464 - 231)", non: "Elle attend deux valeurs. Tu lui en donnes une seule." },
        { t: "reste(avant, parties)", non: "Ces noms-là n'existent qu'à l'intérieur de la fonction." },
        { t: "reste(464, 231)", oui: true }
      ],
      preuve: { lang: "pseudo", sortie: "Il en reste 233" },
      indices: [
        "Le premier argument va dans le premier paramètre.",
        "Regarde l'ordre dans la première ligne : <code>avant</code>, puis <code>parties</code>.",
        "On donne des valeurs, pas les noms de l'intérieur."
      ],
      reussite: "Deux cent trente-trois. Le capitaine Verrou cesse de sourire. Il regarde le ciel, puis ses chaussures. « Tant que ça », dit-il.",
      trouve: "Les arguments se rangent dans les paramètres selon leur ordre."
    },
    {
      type: "ordonner", code: true,
      recit: "Il veut encore savoir si une étoile figure dans la liste. La fonction doit répondre dès qu'elle sait. Inutile de tourner toutes les pages avec lui sur le dos.",
      demande: "Remets dans l'ordre : VRAI dès qu'on trouve, FAUX si on n'a rien trouvé.",
      montre: ["FONCTION contient(t, n, cherche) : BOOLEEN", "DEBUT", "@", "FIN"],
      morceaux: ["    POUR i DE 1 A n FAIRE", "        SI t[i] = cherche ALORS", "            RETOURNER VRAI", "        FINSI", "    FINPOUR", "    RETOURNER FAUX"],
      preuve: { lang: "pseudo", dans: ["@", "liste : [ 12 ][ 40 ][ 7 ][ 88 ]", "Écrire(\"40 ? \", contient(liste, 4, 40))", "Écrire(\"99 ? \", contient(liste, 4, 99))", "Écrire(\"88 ? \", contient(liste, 4, 88))"], sortie: "40 ? VRAI\n99 ? FAUX\n88 ? VRAI" },
      indices: [
        "<code>RETOURNER</code> fait sortir de la fonction, tout de suite.",
        "On ne peut répondre FAUX qu'après avoir tout regardé.",
        "FAUX vient donc après la boucle, pas dedans."
      ],
      reussite: "La réponse tombe avant qu'il ait fini sa question. « Vous allez vite », dit le capitaine. « Je m'arrête à temps », répond la fonction. Enfin, c'est l'idée.",
      trouve: "<code>RETOURNER</code> arrête tout : on sort dès qu'on sait."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière question : « Quelle nuit sommes-nous ? » Il a perdu le compte. Il répond quarante. Il ne doit pas dormir beaucoup. Une fonction dira si ce qu'il dit tient debout.",
      demande: "Complète : renvoie VRAI si <code>n</code> est entre 1 et 30, FAUX sinon. Une seule ligne suffit.",
      montre: ["FONCTION estUneNuit(n : ENTIER) : BOOLEEN", "DEBUT", "@", "FIN"],
      reponses: ["    RETOURNER n >= 1 ET n <= 30", "    RETOURNER (n >= 1) ET (n <= 30)"],
      faux: [
        { t: "    RETOURNER n >= 1 OU n <= 30", non: "Tous les nombres font au moins l'un des deux. Elle dirait toujours oui." },
        { t: "    Écrire(n >= 1 ET n <= 30)", non: "Elle le dit tout haut, mais ne le rend à personne." },
        { t: "    SI n >= 1 ET n <= 30 ALORS\n        RETOURNER VRAI\n    FINSI", non: "Et pour 40 ? Elle ne renverrait rien. Il faut une réponse dans tous les cas." },
        { t: "    RETOURNER 1 <= n <= 30", non: "Une comparaison à la fois. Il en faut deux, reliées." }
      ],
      preuve: { lang: "pseudo", dans: ["@", "Écrire(\"Nuit 21 ? \", estUneNuit(21))", "Écrire(\"Nuit 40 ? \", estUneNuit(40))", "Écrire(\"Nuit 0 ? \", estUneNuit(0))"], sortie: "Nuit 21 ? VRAI\nNuit 40 ? FAUX\nNuit 0 ? FAUX" },
      indices: [
        "Une comparaison vaut déjà <code>VRAI</code> ou <code>FAUX</code> : on peut la renvoyer telle quelle.",
        "Il en faut deux, une pour chaque borne.",
        "<code>RETOURNER</code>, puis les deux comparaisons reliées par <code>ET</code>."
      ],
      reussite: "Quarante : FAUX. « Vingt et une, capitaine », dit doucement Zénith. Il hoche la tête. Il a des cernes jusqu'aux moustaches."
    }
  ],
  fin: "Il s'en va, sa copie sous le bras. À la porte, il s'arrête. Il ne se retourne pas. « Vous n'auriez pas… une petite bougie ? demande-t-il. C'est pour l'enquête. » Zénith lui en donne une. Il la serre contre lui, et descend les mille marches dans le noir.",
  acquis: "Tu sais qu'une fonction travaille sur une copie, dans quel ordre lui parler, et comment répondre au plus vite.",
  suite: "Le lac est percé, les lampes sont sous clé, Nadir est derrière la porte 731, et le rouleau parle d'allumer. Il reste neuf nuits. « On ne peut pas tout faire d'un coup », dit Zénith. Justement."
};
