/* Leçon 23 — « Un train peut en cacher un autre », épisode 23 : une variable, les guillemets, $(…), $1 et $2.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Prochain arrêt",
  decor: "train-voix",
  decorFin: "train-debout",
  avant: "On s'est arrêtés trente secondes trop tard, trois cents mètres après le quai. Il reste neuf nuits, donc neuf essais.",
  debut: "Samedi soir. La voix de 3 h 05 n'a qu'une phrase, la même depuis 1997. « Le train va entrer en gare. » Mais c'est nous, le train. Et la gare, on la connaît. Il mériterait un texte à trous, où l'on changerait le nom, l'heure, ce qu'on veut.",
  but: "Écrire une annonce qui s'adapte à tout.",
  monde: { machine: "vagabonde", heure: "2028-06-17 21:40", comptes: { aube: 1001 } },
  etapes: [
    {
      type: "taper",
      recit: "Commençons au clavier. Une variable, c'est une boîte avec un nom dessus. Tison veut mettre une boîte dans la boîte. On verra plus tard.",
      demande: "Range <strong>Retrouvailles</strong> dans la variable <strong>gare</strong>. Puis fais dire : <strong>Prochain arret : Retrouvailles</strong>, en te servant de la variable.",
      solution: ["gare=\"Retrouvailles\"", "echo \"Prochain arret : $gare\""],
      but: { affiche: "Prochain arret : Retrouvailles" },
      aussi: [["gare=Retrouvailles", "echo Prochain arret : $gare"], ["gare=\"Retrouvailles\"", "echo \"Prochain arret : ${gare}\""]],
      faux: [
        { t: "gare = \"Retrouvailles\"", non: "Avec des espaces, Bash croit que « gare » est un ordre, et il ne le connaît pas. Tout collé." },
        { t: ["gare=\"Retrouvailles\"", "echo 'Prochain arret : $gare'"], non: "« Prochain arrêt : dollar gare », dit le haut-parleur, très sérieux. Entre des apostrophes, rien n'est remplacé." },
        { t: ["gare=\"Retrouvailles\"", "echo \"Prochain arret : gare\""], non: "Il manque le signe qui veut dire : pas le mot, ce qu'il y a dans la boîte." }
      ],
      indices: [
        "Deux lignes. La première remplit la boîte : le nom, un égal, la valeur, sans aucune espace.",
        "La seconde la lit : un dollar devant le nom.",
        "Des guillemets autour de la phrase, pas des apostrophes."
      ],
      reussite: "« Prochain arrêt : Retrouvailles. » Dans le couloir, plus un bruit. En trente et un ans, personne ne leur avait annoncé d'arrêt. Mme Louche cherche une chaise. On lui en trouve une.",
      trouve: "<code>nom=\"valeur\"</code>, sans espace. <code>\"$nom\"</code> pour la lire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Il faudrait aussi l'heure, dit M. Ponce. Exacte. » Il a une façon de dire « exacte ». La machine sait la donner. Mais il faut l'attraper au vol, et la ranger dans une boîte.",
      demande: "Range dans <strong>heure</strong> ce que répond <strong>date +%H:%M</strong>.",
      montre: ["#!/bin/bash", "heure=@", "echo \"Il est $heure.\""],
      reponses: ["$(date +%H:%M)", "\"$(date +%H:%M)\"", "`date +%H:%M`"],
      faux: [
        { t: "date +%H:%M", non: "Bash a rangé le mot « date », et il a essayé de lancer « +%H:%M ». Entoure tout l'ordre pour capturer sa réponse." },
        { t: "\"date +%H:%M\"", non: "« Il est date plus pourcent H… » M. Ponce a fermé les yeux. Tu as rangé la question, pas la réponse." },
        { t: "$date +%H:%M", non: "« $date », c'est une boîte vide qui s'appelle date. Il manque les parenthèses." }
      ],
      preuve: { lang: "terminal", monde: { heure: "2028-06-18 03:05" }, fichier: "annonce.sh", lancer: ["bash annonce.sh"], sortie: "chef@vagabonde:~$ bash annonce.sh\nIl est 03:05." },
      monde: { heure: "2028-06-18 03:05" },
      indices: [
        "Il faut lancer l'ordre, et garder ce qu'il répond.",
        "Un dollar, puis des parenthèses autour de l'ordre.",
        "Dedans, l'ordre est écrit exactement comme dans la consigne."
      ],
      reussite: "« Il est 03:05. » M. Ponce vérifie sur sa montre, qui est arrêtée. « Parfait », dit-il. Il a les yeux un peu rouges. C'est la poussière.",
      trouve: "<code>$(ordre)</code> : la réponse d'un ordre, prête à ranger."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et si l'on change de gare, un jour ? On ne va pas réécrire le papier à chaque fois. Le script peut recevoir des mots, derrière son nom, quand on le lance. Il suffit de lui dire où les mettre.",
      demande: "Fais dire au script le <strong>premier mot</strong> qu'on lui donne.",
      montre: ["#!/bin/bash", "echo \"Prochain arret : @.\""],
      reponses: ["$1", "${1}"],
      faux: [
        { t: "$0", non: "« Prochain arrêt : annonce point s h. » Le zéro, c'est le script lui-même. Compte à partir de un." },
        { t: "$#", non: "« Prochain arrêt : 1. » Ça, c'est <em>combien</em> de mots on lui a donnés." },
        { t: "$gare", non: "La boîte « gare » était à toi, dans ton terminal. Le script a les siennes, et celle-là est vide." }
      ],
      preuve: { lang: "terminal", fichier: "annonce.sh", lancer: ["bash annonce.sh Retrouvailles", "bash annonce.sh Vagabonde"], sortie: "chef@vagabonde:~$ bash annonce.sh Retrouvailles\nProchain arret : Retrouvailles.\nchef@vagabonde:~$ bash annonce.sh Vagabonde\nProchain arret : Vagabonde." },
      indices: [
        "Les mots reçus portent des numéros.",
        "Un dollar, puis le numéro.",
        "Le premier. Pas le zéro."
      ],
      reussite: "Un seul papier, toutes les gares du monde. Tison essaie <code>Tison</code>. « Prochain arrêt : Tison. » Il descend de sa chaise, salue, et remonte.",
      trouve: "<code>$1</code>, <code>$2</code> : les mots reçus. <code>$#</code> : combien il y en a."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le vrai papier, maintenant. Celui qu'on lira pour de bon. Il recevra deux choses : la gare, et le nombre de minutes. Aube tient la lampe. Elle a mis ses chaussons autour du cou, avec une ficelle.",
      demande: "Écris la ligne qui dit, par exemple : <strong>Retrouvailles dans 2 minutes.</strong> La gare est le premier mot reçu, les minutes le second.",
      montre: ["#!/bin/bash", "# annonce.sh : une gare, des minutes", "@", "echo \"Preparez vos valises.\""],
      reponses: ["echo \"$1 dans $2 minutes.\"", "echo \"${1} dans ${2} minutes.\"", "echo $1 dans $2 minutes."],
      faux: [
        { t: "echo '$1 dans $2 minutes.'", non: "Les apostrophes ont tout figé : « dollar un dans dollar deux minutes ». Prends des guillemets." },
        { t: "echo \"$2 dans $1 minutes.\"", non: "« 2 dans Retrouvailles minutes. » L'ordre des mots reçus compte." },
        { t: "echo \"Retrouvailles dans 2 minutes.\"", non: "Très bien, pour cette fois. Mais on l'a essayé avec 3 minutes, et il a encore dit 2. Sers-toi des mots reçus." }
      ],
      preuve: { lang: "terminal", fichier: "annonce.sh", lancer: ["bash annonce.sh Retrouvailles 2", "bash annonce.sh \"Retrouvailles, enfin,\" 3"], sortie: "chef@vagabonde:~$ bash annonce.sh Retrouvailles 2\nRetrouvailles dans 2 minutes.\nPreparez vos valises.\nchef@vagabonde:~$ bash annonce.sh \"Retrouvailles, enfin,\" 3\nRetrouvailles, enfin, dans 3 minutes.\nPreparez vos valises." },
      indices: [
        "Une seule ligne, avec deux boîtes dedans.",
        "Répéter, des guillemets, la première boîte, un mot, la seconde, un autre mot.",
        "N'oublie pas le point final : Bash compare tout."
      ],
      reussite: "Tu essaies tout bas. Le haut-parleur n'a pas de tout bas. « Retrouvailles dans 2 minutes. Préparez vos valises. » Quarante-sept personnes se lèvent. Personne ne court. Elles pleurent, debout, valise à la main."
    }
  ],
  fin: "3 h 07. On n'a pas essayé de freiner, cette nuit. On voulait seulement voir. Le quai arrive, et tout le monde est debout, coiffé, boutonné, prêt. Sur le quai aussi. Pendant dix secondes, deux foules bien habillées se regardent passer.",
  acquis: "Faire un script qui s'adapte : une variable, <code>\"$nom\"</code>, <code>$(ordre)</code>, <code>$1</code> et <code>$2</code>.",
  suite: "« Il y avait du monde, dit Solange. Mais lui, je ne l'ai pas vu. » On regarde les nouvelles photos. Edmond, oui. Les pigeons, oui. Mais personne ne court. Et s'il s'était lassé, juste maintenant ? Il faut vérifier. Et ouvrir les portes au bon moment."
};
