/* Leçon 22 — « Un train peut en cacher un autre », épisode 22 : un premier script, #!/bin/bash, chmod +x, ./script.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Trente secondes trop tard",
  decor: "train-script",
  decorFin: "train-trop-loin",
  avant: "Vagabonde roule. Le quai de Retrouvailles passe à 3 h 07, et l'on sait enfin que c'est nous, le train.",
  debut: "Vendredi soir. « On n'a qu'à refaire comme l'autre jour, dit Tison. On lui dit : termine-toi. Mais devant le quai. » Le quai fait cent vingt mètres. À quarante-deux à l'heure, il passe en dix secondes. Il ne faudra pas chercher ses mots.",
  but: "Préparer un script, pour s'arrêter d'un seul ordre.",
  monde: { machine: "vagabonde", heure: "2028-06-16 22:30", processus: [{ pid: 1087, qui: "chef", cmd: "roule.sh", le: "2028-06-15 23:40", cpu: 97.4, mem: 12.0 }] },
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Un script, c'est un papier que l'on tend à la machine : elle le lit de haut en bas, et elle obéit. Tison trouve cela très beau. Mais il faut d'abord lui dire dans quelle langue c'est écrit.",
      demande: "Écris la toute première ligne : ce script est pour Bash.",
      montre: ["@", "# arret.sh : a lancer devant le quai", "echo \"On freine.\""],
      reponses: ["#!/bin/bash"],
      exige: { motif: "^#! ?/(usr/)?bin/(env )?bash$", non: "Pour la machine, cette ligne n'est qu'une note : elle ne dit pas qui doit lire le script. Deux signes d'abord, puis le chemin de Bash." },
      faux: [
        { t: "#/bin/bash", non: "Il manque le point d'exclamation. Avec un dièse tout seul, ce n'est qu'un commentaire.", marche: true },
        { t: "!#/bin/bash", non: "Les deux signes sont inversés : le dièse, puis le point d'exclamation." },
        { t: "# bash", non: "Une note pour les humains. La machine, elle, ne la lit pas. Il faut le signe qui suit le dièse, et le chemin entier.", marche: true }
      ],
      preuve: { lang: "terminal", fichier: "arret.sh", lancer: ["bash arret.sh"], sortie: "chef@vagabonde:~$ bash arret.sh\nOn freine." },
      indices: [
        "On l'appelle le shebang.",
        "Un dièse, un point d'exclamation, puis le chemin d'un programme.",
        "Le programme est dans <code>/bin</code>, et il s'appelle <code>bash</code>."
      ],
      reussite: "« On freine », dit le haut-parleur. Tout le monde s'accroche. Tac-tac, tac-tac. Rien. « C'était pour essayer », expliques-tu. La mariée recolle son voile.",
      trouve: "La première ligne d'un script : <code>#!/bin/bash</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dire qu'on freine, c'est poli. Freiner, c'est mieux. Un script n'invente rien : il enchaîne des ordres que tu connais déjà. Aube recopie la phrase au propre. Malle s'entraîne à tomber.",
      demande: "Écris la suite : dire <strong>On freine.</strong>, puis arrêter <strong>roule.sh</strong> par son nom.",
      montre: ["#!/bin/bash", "# arret.sh : a lancer devant le quai", "@"],
      reponses: ["echo \"On freine.\"\npkill roule.sh", "echo \"On freine.\"\nkillall roule.sh"],
      faux: [
        { t: "pkill roule.sh", non: "Elle s'arrête sans prévenir. Mme Louche a une marmite sur le feu : il faut le dire d'abord." },
        { t: "echo \"On freine.\"\nkill roule.sh", non: "Celui-là ne veut que des numéros. Tu en connais un autre, qui accepte les noms." },
        { t: "On freine.\npkill roule.sh", non: "« On » n'est pas un ordre. Il faut lui demander de le répéter." }
      ],
      preuve: { lang: "terminal", fichier: "arret.sh", lancer: ["bash arret.sh", "pgrep roule.sh"], sortie: "chef@vagabonde:~$ bash arret.sh\nOn freine.\nchef@vagabonde:~$ pgrep roule.sh" },
      indices: [
        "Deux lignes, dans l'ordre : parler, puis agir.",
        "Pour parler, tu as fait la même chose le premier soir.",
        "Pour arrêter par le nom : <code>killall</code> ou <code>pkill</code>, et le nom du script."
      ],
      reussite: "Trois lignes, et tout y est. Aube les lit à voix haute, comme une recette. « Et ça marchera ? » Sur le papier, oui. Sur le papier, tout marche toujours.",
      trouve: "Un script enchaîne des ordres, de haut en bas."
    },
    {
      type: "taper",
      recit: "Minuit et demi. Le papier est prêt, mais il n'est encore qu'un papier. Pour la machine, <code>arret.sh</code> se lit et s'écrit. Rien ne dit qu'on a le droit de le lancer.",
      demande: "Rends <strong>arret.sh</strong> exécutable.",
      solution: ["chmod +x arret.sh"],
      but: { voir: "[ -x ~/arret.sh ] && echo lancable", donne: "lancable" },
      aussi: [["chmod u+x arret.sh"], ["chmod 755 arret.sh"], ["chmod 700 arret.sh"]],
      faux: [
        { t: "./arret.sh", non: "« Permission refusée. » Et heureusement : il est minuit et demi, le quai est à deux heures et demie d'ici. Donne-lui d'abord le droit." },
        { t: "chmod -x arret.sh", non: "Le moins retire. Il n'y avait déjà rien à retirer." }
      ],
      indices: [
        "C'est comme les lampes d'Aube, l'autre matin.",
        "L'ordre qui change les droits, puis ce qu'on ajoute, puis le fichier.",
        "Un plus, et la lettre de « exécuter »."
      ],
      reussite: "Prêt à servir. Tu poses la main à côté du clavier, pas dessus. Tison s'assoit dessus, lui, pour que personne n'y touche. On le soulève, très doucement.",
      trouve: "<code>chmod +x script.sh</code>, une bonne fois."
    },
    {
      type: "taper",
      monde: { heure: "2028-06-17 03:06" },
      recit: "3 h 06 et cinquante secondes. Tout le monde est debout, valise à la main. Aube, à la vitre de tête, guette la lumière. « Pas encore… Pas encore… » Tison compte à rebours, et se trompe. « MAINTENANT ! »",
      demande: "Lance <strong>arret.sh</strong>, qui est ici, dans ton dossier.",
      solution: ["./arret.sh"],
      but: { vu: "On freine." },
      exige: { motif: "/", non: "Ça marche. Mais tu l'as rendu exécutable exprès : lance-le directement, en disant où il est." },
      faux: [
        { t: "arret.sh", non: "« Introuvable » ! Il est pourtant sous ton nez. Mais Bash ne cherche jamais dans le dossier où tu es. Dis-lui qu'il est <em>ici</em>." },
        { t: "bash arret.sh", non: "Ça marche. Mais tu l'as rendu exécutable exprès : lance-le directement, en disant où il est." }
      ],
      indices: [
        "Le dossier où tu te trouves a un nom d'un seul signe.",
        "« Ici » : un point. Puis une barre.",
        "Le point, la barre, et le nom du script, tout collé."
      ],
      reussite: "« On freine. » Tout le couloir glisse. Les freins hurlent. La lumière du quai arrive, éclate, défile, et… continue. Elle s'éloigne. Elle rapetisse. Puis le train s'arrête. Dans le noir. Trois cents mètres trop loin."
    }
  ],
  fin: "Personne ne parle. Par la dernière vitre, tout au bout, on voit un petit carré de lumière. Une silhouette y agite une casquette. Autour, la pierre, à deux doigts : impossible de marcher. Et un dragon, cela ne recule pas. « Trente secondes, dit Aube. Il nous a manqué trente secondes. »",
  acquis: "Écrire un script, le rendre exécutable, le lancer : <code>#!/bin/bash</code>, <code>chmod +x</code>, <code>./script.sh</code>.",
  suite: "On est repartis. Il n'y avait rien d'autre à faire. Un essai par nuit, et il en reste neuf. « La main est trop lente, dit M. Ponce. Il faut que la machine le fasse toute seule. » Et qu'elle prévienne tout le monde. Autrement qu'en 1997."
};
