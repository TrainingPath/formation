/* Jour 6 — « Le Vol des étoiles », épisode 6 : SI, ALORS, SINON, FINSI, et la condition.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Tout ce qui brille",
  decor: "observatoire",
  avant: "Des étoiles disparaissent chaque nuit. Babiole les a vues fermer les yeux. Le capitaine Verrou, lui, fait saisir tout ce qui brille.",
  debut: "Sixième nuit, six étoiles. Au portail, le capitaine a posté un garde et une règle : ce qui brille est saisi. En une heure, il a confisqué un seau, deux boutons, et le crâne du cuisinier, qu'il a fallu lui rendre. Tison serre sa couronne contre lui. « Je ne brille pas. Je luis. »",
  but: "Corrige la règle du portail avant que Tison ne soit saisi.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le garde applique la règle à la lettre. Un paysan se présente avec une carotte. Éclat : deux. Les lucioles lisent la règle tout haut.",
      demande: "Qu'écrivent les lucioles ?",
      montre: ["eclat ← 2", "SI eclat >= 5 ALORS", "    Écrire(\"Saisi !\")", "FINSI", "Écrire(\"Au suivant.\")"],
      reponses: ["Au suivant."],
      faux: [
        { t: "Saisi !\nAu suivant.", non: "2 est plus petit que 5 : la condition est fausse, et le bloc est sauté." },
        { t: "Saisi !", non: "Regarde la condition : est-ce que 2 vaut au moins 5 ?" }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "Remplace <code>eclat</code> par sa valeur dans la condition.",
        "Si la condition est fausse, tout ce qui est avant <code>FINSI</code> est sauté.",
        "La dernière ligne est après <code>FINSI</code> : elle ne dépend de rien."
      ],
      reussite: "Le paysan passe. La carotte aussi. Le garde a l'air de le regretter : c'était une très belle carotte.",
      trouve: "Condition fausse : on saute tout, jusqu'à <code>FINSI</code>."
    },
    {
      type: "ordonner", code: true,
      recit: "Un coup de vent, et la règle complète tombe du mur, en cinq planches. Selon la façon dont on les recloue, on saisit tout le monde, ou personne.",
      demande: "Recloue la règle : on saisit à partir de 5, sinon on laisse passer.",
      morceaux: ["SI eclat >= 5 ALORS", "    Écrire(\"Saisi !\")", "SINON", "    Écrire(\"Passe.\")", "FINSI"],
      preuve: { lang: "pseudo", dans: ["POUR eclat DE 2 A 9 PAS 7 FAIRE", "    Écrire(\"Éclat \", eclat, \" :\")", "@", "FINPOUR"], sortie: "Éclat 2 :\nPasse.\nÉclat 9 :\nSaisi !" },
      indices: [
        "La question vient en premier, <code>FINSI</code> en dernier.",
        "Juste après <code>ALORS</code> : ce qu'on fait si c'est vrai.",
        "<code>SINON</code> sépare les deux réponses."
      ],
      reussite: "Un éclat de 2 passe, un éclat de 9 est saisi. Jamais les deux, jamais aucun. Le garde essaie sur sa propre cuirasse. Il se saisit lui-même.",
      trouve: "Avec <code>SINON</code>, un seul des deux blocs s'exécute. Toujours un."
    },
    {
      type: "toucher", code: true,
      recit: "« Vous cherchez une étoile, dit Zénith, pas un bouton ! » Un bouton a un éclat de 5. La couronne de Tison, de 20. Une étoile, de 1000 au moins.",
      demande: "Choisis la condition qui ne saisit que les étoiles.",
      montre: ["SI @ ALORS", "    Écrire(\"Éclat \", eclat, \" : saisi\")", "SINON", "    Écrire(\"Éclat \", eclat, \" : libre\")", "FINSI"],
      choix: [
        { t: "eclat <= 1000", non: "Dans l'autre sens : le bouton et la couronne seraient saisis." },
        { t: "eclat > 5", non: "Le bouton passe, mais la couronne vaut 20 : elle serait saisie." },
        { t: "eclat >= 1000", oui: true },
        { t: "eclat ← 1000", non: "La flèche remplit un bocal. Une condition pose une question." }
      ],
      preuve: { lang: "pseudo", dans: ["POUR essai DE 1 A 4 FAIRE", "    SI essai = 1 ALORS eclat ← 5 FINSI", "    SI essai = 2 ALORS eclat ← 20 FINSI", "    SI essai = 3 ALORS eclat ← 1000 FINSI", "    SI essai = 4 ALORS eclat ← 4000 FINSI", "@", "FINPOUR"], sortie: "Éclat 5 : libre\nÉclat 20 : libre\nÉclat 1000 : saisi\nÉclat 4000 : saisi" },
      indices: [
        "Essaie chaque condition avec 5, avec 20, puis avec 1000.",
        "La couronne, 20, doit donner <code>FAUX</code>.",
        "« Au moins 1000 » : 1000 compte aussi."
      ],
      reussite: "Le bouton est libre. La couronne aussi. Tison la remet bien droite, et prend l'air de quelqu'un qui n'a jamais eu peur.",
      trouve: "Entre <code>SI</code> et <code>ALORS</code> : une question à laquelle on répond par oui ou non."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le capitaine Verrou n'est pas convaincu. « Et lui ? » dit-il, un doigt sur Tison. Le garde a besoin d'une règle claire, écrite noir sur blanc.",
      demande: "Si <code>nom</code> vaut \"Tison\", écris \"Passe.\" Sinon, écris \"Halte !\". Cinq lignes.",
      reponses: ["SI nom = \"Tison\" ALORS\n    Écrire(\"Passe.\")\nSINON\n    Écrire(\"Halte !\")\nFINSI"],
      faux: [
        { t: "SI nom ← \"Tison\" ALORS\n    Écrire(\"Passe.\")\nSINON\n    Écrire(\"Halte !\")\nFINSI", non: "La flèche donnerait le nom de Tison à tout le monde. Pour comparer, c'est <code>=</code>." },
        { t: "SI nom = \"Tison\" ALORS\n    Écrire(\"Passe.\")\nSINON\n    Écrire(\"Halte !\")", non: "Tout y est, sauf le mot qui referme." },
        { t: "SI nom = Tison ALORS\n    Écrire(\"Passe.\")\nSINON\n    Écrire(\"Halte !\")\nFINSI", non: "Sans guillemets, les lucioles cherchent un bocal qui s'appellerait Tison." },
        { t: "SI nom = \"Tison\" ALORS\n    Écrire(\"Halte !\")\nSINON\n    Écrire(\"Passe.\")\nFINSI", non: "C'est l'inverse : tout le monde passe, sauf Tison !" }
      ],
      preuve: { lang: "pseudo", dans: ["POUR essai DE 1 A 2 FAIRE", "    SI essai = 1 ALORS nom ← \"Tison\" SINON nom ← \"Voleur\" FINSI", "    Écrire(nom, \" se présente.\")", "@", "FINPOUR"], sortie: "Tison se présente.\nPasse.\nVoleur se présente.\nHalte !" },
      indices: [
        "Cinq lignes : la question, un ordre, <code>SINON</code>, un autre ordre, la fermeture.",
        "Un nom se compare avec <code>=</code>, et se met entre guillemets.",
        "<code>SI</code>, la comparaison, <code>ALORS</code>. Et à la toute fin, <code>FINSI</code>."
      ],
      reussite: "« Passe », lit le garde. Tison passe, très lentement, pour que tout le monde le voie bien. Puis il repasse dans l'autre sens. Il adore cette règle."
    }
  ],
  fin: "Au moment où il franchit le portail, un souffle passe au-dessus de vos têtes. Tiède. Immense. Les mille clés du capitaine se mettent à tinter toutes ensemble. Tout le monde lève les yeux. Il n'y a rien à voir : seulement du noir, et six étoiles de moins.",
  acquis: "Tu sais écrire une décision : SI, une condition, ALORS, SINON, FINSI.",
  suite: "Zénith a classé ses étoiles par éclat : très brillantes, brillantes, moyennes, faibles. En relisant sa liste, elle s'arrête. « Il ne les prend pas au hasard », dit-elle. Quatre tiroirs : cette fois, deux réponses ne suffiront pas."
};
