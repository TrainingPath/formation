/* Leçon 25 — « Un train peut en cacher un autre », épisode 25 : for sur une liste, for sur des fichiers, while, $(( )).
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Cran par cran",
  decor: "train-crans",
  decorFin: "train-tasse",
  avant: "Lucien est sur le quai, une jambe dans le plâtre. Le train sait ouvrir ses portes au bon moment. Reste à freiner sans tout casser.",
  debut: "Lundi soir. On a posé une tasse sur le rebord de la cabine. Vide, bien sûr : c'est celle de Solange. La règle est simple : si elle tombe, on a freiné trop fort. On en a déjà cassé onze, le soir du mur. Il reste celle-là.",
  but: "Ralentir par étapes, sans faire tomber la tasse.",
  monde: { machine: "vagabonde", heure: "2028-06-19 21:50" },
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Il y a quatre crans gravés sur le levier : 42, 28, 14, et 0. Pour chacun, la même chose à dire. On pourrait l'écrire quatre fois. On pourrait aussi être un peu malin.",
      demande: "Écris la liste que la boucle parcourt : les quatre crans, du plus rapide à l'arrêt.",
      montre: ["#!/bin/bash", "for cran in @", "do", "    echo \"Vitesse : $cran\"", "done"],
      reponses: ["42 28 14 0", "$(seq 42 -14 0)"],
      faux: [
        { t: "42, 28, 14, 0", non: "« Vitesse : 42 virgule. » Bash garde les virgules. Entre les valeurs, il ne faut que des espaces." },
        { t: "\"42 28 14 0\"", non: "Avec des guillemets, c'est une seule valeur, très longue. La boucle n'a fait qu'un tour, et la tasse a eu peur." },
        { t: "0 14 28 42", non: "On accélère ! Dans l'autre sens." }
      ],
      preuve: { lang: "terminal", fichier: "crans.sh", lancer: ["bash crans.sh"], sortie: "chef@vagabonde:~$ bash crans.sh\nVitesse : 42\nVitesse : 28\nVitesse : 14\nVitesse : 0" },
      indices: [
        "La boucle prend les valeurs l'une après l'autre.",
        "On les écrit à la suite, séparées par de simples espaces.",
        "Quatre nombres. Ni virgule, ni guillemets."
      ],
      reussite: "Quatre tours, quatre crans. Dehors, le tac-tac n'a pas changé : on ne fait que parler. Mais une oreille s'est dressée, à l'avant. Elle écoute.",
      trouve: "<code>for x in a b c; do … done</code> : un tour par valeur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Avant de freiner, il faut caler les bagages. Malle leur parle, un par un, pour les rassurer. Il y a <code>valise-ponce</code>, <code>valise-lucien</code>, et <code>valise de la mariee</code>. Celle-là lui donne du mal.",
      demande: "Dans la boucle, cale la valise du tour : <strong>mv</strong>, la valise, puis le dossier <strong>cales</strong>.",
      montre: ["#!/bin/bash", "for v in valise*", "do", "    @", "done"],
      reponses: ["mv \"$v\" cales", "mv \"$v\" cales/"],
      faux: [
        { t: "mv $v cales", non: "Les deux premières, oui. Mais « valise de la mariee » a été coupée en quatre, et Malle cherche une valise qui s'appelle « la ». Protège la variable." },
        { t: "mv valise* cales", non: "Au premier tour, tout est parti d'un coup. Au deuxième, il n'y avait plus rien. Dans la boucle, occupe-toi d'une seule valise." },
        { t: "mv '$v' cales", non: "Il cherche une valise qui s'appelle vraiment « dollar v ». Malle aussi, maintenant." }
      ],
      preuve: { lang: "terminal", fichier: "caler.sh", lancer: ["mkdir cales; touch valise-ponce valise-lucien \"valise de la mariee\"", "bash caler.sh", "ls cales | cat"], sortie: "chef@vagabonde:~$ mkdir cales; touch valise-ponce valise-lucien \"valise de la mariee\"\nchef@vagabonde:~$ bash caler.sh\nchef@vagabonde:~$ ls cales | cat\nvalise de la mariee\nvalise-lucien\nvalise-ponce" },
      indices: [
        "À chaque tour, <code>v</code> contient le nom d'une seule valise.",
        "Un nom qui contient des espaces a besoin d'être protégé.",
        "L'ordre, la variable entre guillemets, puis le dossier."
      ],
      reussite: "Trois valises, trois tours, trois tapes dans le dos. Rien ne dépasse. Malle s'allonge en travers, au cas où. « Les guillemets, dit-il, c'est comme une sangle. »",
      trouve: "Dans une boucle sur des fichiers : toujours <code>\"$f\"</code>, avec des guillemets."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Quatre crans, c'est encore brutal. La tasse a tremblé rien qu'en écoutant. Aube voudrait beaucoup de petits crans : sept de moins à chaque fois, tant qu'on roule. Combien de tours ? Aucune importance. La machine s'arrêtera quand il faudra.",
      demande: "Écris la ligne qui <strong>retire 7</strong> à <strong>vitesse</strong>.",
      montre: ["#!/bin/bash", "vitesse=42", "while [ \"$vitesse\" -gt 0 ]", "do", "    echo \"Vitesse : $vitesse\"", "    @", "done", "echo \"Arret.\""],
      reponses: ["vitesse=$(( vitesse - 7 ))", "vitesse=$((vitesse-7))", "vitesse=$(( $vitesse - 7 ))"],
      faux: [
        { t: "vitesse=vitesse - 7", non: "Bash a rangé le mot « vitesse », et il a cherché un ordre nommé « - ». Pour calculer, il lui faut un dollar et deux paires de parenthèses." },
        { t: "vitesse=$( vitesse - 7 )", non: "Une seule paire de parenthèses, c'est pour capturer un ordre. Pour un calcul, il en faut deux." },
        { t: "vitesse = $(( vitesse - 7 ))", non: "Le calcul est juste. Mais il ne faut aucune espace autour du premier égal." }
      ],
      preuve: { lang: "terminal", fichier: "ralentir.sh", lancer: ["bash ralentir.sh"], sortie: "chef@vagabonde:~$ bash ralentir.sh\nVitesse : 42\nVitesse : 35\nVitesse : 28\nVitesse : 21\nVitesse : 14\nVitesse : 7\nArret." },
      indices: [
        "La même boîte, à gauche et à droite : l'ancienne valeur, moins sept.",
        "Un calcul s'écrit entre deux paires de parenthèses, avec un dollar devant.",
        "Le nom, l'égal, tout collé, puis le calcul."
      ],
      reussite: "Six petits crans. On retient son souffle, on regarde la tasse. Un petit tremblement. Rien d'autre. Solange la reprend, boit une gorgée d'air, et la repose. « C'est bien », dit-elle.",
      trouve: "<code>$(( ))</code> calcule. <code>while [ … ]</code> recommence tant que c'est vrai."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière chose avant de dormir. La boucle, tu vas l'écrire toi-même, en entier. Un compte à rebours pour le haut-parleur : trois, deux, un. Tison compte aussi. Il dit : trois, deux, douze.",
      demande: "Tant que <strong>n</strong> est plus grand que 0 : affiche <strong>n</strong>, puis retire-lui 1.",
      montre: ["#!/bin/bash", "n=3", "@", "echo \"Retrouvailles !\""],
      reponses: ["while [ \"$n\" -gt 0 ]\ndo\n    echo \"$n\"\n    n=$(( n - 1 ))\ndone", "while [ $n -gt 0 ]; do\n  echo $n\n  n=$((n-1))\ndone", "until [ \"$n\" -eq 0 ]; do\n    echo \"$n\"\n    n=$(( n - 1 ))\ndone"],
      faux: [
        { t: "while [ \"$n\" -gt 0 ]\ndo\n    echo \"$n\"\ndone", non: "Trois. Trois. Trois. Trois… Il ne descend jamais, et la boucle n'a pas de fin. Il manque la ligne qui retire un." },
        { t: "while [ \"$n\" -gt 0 ]\n    echo \"$n\"\n    n=$(( n - 1 ))\ndone", non: "Entre la condition et le corps de la boucle, il manque un petit mot de deux lettres." },
        { t: "while [ \"$n\" -gt 0 ]\ndo\n    n=$(( n - 1 ))\n    echo \"$n\"\ndone", non: "Deux, un, zéro. Tu retires avant de parler. Dans l'autre ordre." },
        { t: "if [ \"$n\" -gt 0 ]\nthen\n    echo \"$n\"\n    n=$(( n - 1 ))\nfi", non: "« Trois. » Et c'est tout : un « si » ne recommence pas. Il te faut une boucle." }
      ],
      preuve: { lang: "terminal", fichier: "rebours.sh", lancer: ["bash rebours.sh"], sortie: "chef@vagabonde:~$ bash rebours.sh\n3\n2\n1\nRetrouvailles !" },
      indices: [
        "Cinq lignes : la condition, <code>do</code>, deux ordres, <code>done</code>.",
        "La condition ressemble à celle de la vitesse. La soustraction aussi.",
        "D'abord dire, ensuite retirer."
      ],
      reussite: "« Trois. Deux. Un. Retrouvailles ! » Le couloir applaudit. Tison demande à quel moment on dit « douze ». La tasse est toujours pleine d'air, et bien droite."
    }
  ],
  fin: "3 h 07. Au passage, on colle les mains aux vitres, et l'on compte avec eux, sur les doigts : trois, deux, un. Ils comptent aussi. Deux foules, le même chiffre, au même moment. Il n'y a que Tison pour lever douze doigts. Il en a huit.",
  acquis: "Répéter sans recopier : <code>for … in</code>, <code>while</code>, <code>$(( ))</code>, et les guillemets autour de <code>\"$f\"</code>.",
  suite: "Tout est prêt : les crans, les portes, l'annonce. On montre le script à Vagabonde, par la petite porte de tête. Elle le lit, d'un œil, très lentement. Puis quelque chose s'affiche sur le vieil écran, au-dessus du levier. Une question. À elle."
};
