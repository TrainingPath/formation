/* Leçon 24 — « Un train peut en cacher un autre », épisode 24 : if, -gt, grep -q &&, [ -f ], elif.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Si et seulement si",
  decor: "train-si",
  decorFin: "train-ici",
  avant: "Le haut-parleur annonce enfin Retrouvailles. Mais sur les photos de la nuit, l'homme qui courait n'est plus là.",
  debut: "Dimanche soir. Malle a ouvert une porte, « pour voir si elle s'ouvrait bien ». À quarante-deux à l'heure. Il y a laissé un deuxième chapeau. M. Composteur a sorti l'article sept : <em>les portes ne s'ouvrent que si le train est arrêté</em>. Il faut apprendre à la machine à dire « si ».",
  but: "Apprendre à la machine à décider toute seule.",
  monde: { machine: "vagabonde", heure: "2028-06-18 22:10",
    fichiers: { "~/quai.txt": ["edmond, avec un bouquet", "deux pigeons", "la reunion de M. Ponce, douze personnes debout", "lucien, assis, une jambe dans le platre", "le chien du notaire"] } },
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "La vitesse arrive en premier mot. Si elle dépasse zéro, on ne touche à rien. Sinon, on ouvre. Malle écoute, la main sur la poignée. On lui a attaché l'autre main à une valise.",
      demande: "Complète la condition : la vitesse reçue est <strong>plus grande que 0</strong>.",
      montre: ["#!/bin/bash", "if [ @ ]", "then", "    echo \"Portes fermees.\"", "else", "    echo \"Portes ouvertes.\"", "fi"],
      reponses: ["\"$1\" -gt 0", "$1 -gt 0", "\"$1\" -ne 0"],
      faux: [
        { t: "\"$1\" > 0", non: "Pour Bash, ce chevron est une redirection : il vient de créer un fichier qui s'appelle « 0 ». Les nombres se comparent avec des lettres." },
        { t: "\"$1\" -lt 0", non: "« Plus petit que ». À quarante-deux à l'heure, les portes s'ouvrent. Malle n'a plus de chapeau du tout." },
        { t: "1 -gt 0", non: "Un est toujours plus grand que zéro : les portes ne s'ouvriront jamais. Il manque un dollar." }
      ],
      preuve: { lang: "terminal", fichier: "portes.sh", lancer: ["bash portes.sh 42", "bash portes.sh 0"], sortie: "chef@vagabonde:~$ bash portes.sh 42\nPortes fermees.\nchef@vagabonde:~$ bash portes.sh 0\nPortes ouvertes." },
      indices: [
        "Dans les crochets, trois morceaux séparés par des espaces.",
        "« Greater than », plus grand que : un tiret et deux lettres.",
        "Le mot reçu, entre guillemets, la comparaison, puis le nombre."
      ],
      reussite: "42 : fermées. 0 : ouvertes. M. Composteur lit le script, hoche la tête, et le poinçonne. C'est un compliment. Malle demande si on peut lui rendre sa main.",
      trouve: "<code>if [ \"$a\" -gt 0 ]</code> : des espaces partout, et <code>-gt</code>, <code>-lt</code>, <code>-eq</code> pour les nombres."
    },
    {
      type: "taper",
      recit: "Aube a repris les photos à la loupe, et noté tout le monde dans <code>quai.txt</code>. Solange n'ose pas lire. « Demandez à la machine, dit-elle. Seulement oui ou non. Sans rien montrer. »",
      demande: "Cherche <strong>lucien</strong> dans <strong>quai.txt</strong> en silence. Et <em>seulement</em> si c'est trouvé, affiche : <strong>Il est la.</strong>",
      solution: ["grep -q lucien quai.txt && echo \"Il est la.\""],
      but: { affiche: "Il est la." },
      aussi: [["if grep -q lucien quai.txt; then echo \"Il est la.\"; fi"], ["grep -q lucien quai.txt && echo Il est la."]],
      exige: { motif: "grep.*(&&|then)", non: "La phrase ne doit venir que si la machine l'a trouvé. Avec un point-virgule, ou toute seule, elle vient toujours." },
      faux: [
        { t: "grep lucien quai.txt && echo \"Il est la.\"", non: "La ligne entière s'est affichée, et Solange a tout lu. « Dans le plâtre ? » Il fallait chercher en silence : une option." },
        { t: "grep -q lucien quai.txt || echo \"Il est la.\"", non: "Rien ne s'affiche. Les deux barres veulent dire « sinon » : la phrase ne serait venue que s'il n'était <em>pas</em> là." },
        { t: "grep -q lucien quai.txt ; echo \"Il est la.\"", non: "La phrase ne doit venir que si la machine l'a trouvé. Avec un point-virgule, ou toute seule, elle vient toujours." }
      ],
      indices: [
        "Une option rend la recherche muette : la première lettre de « quiet ».",
        "« Et ensuite, seulement si c'est réussi » s'écrit avec deux signes identiques.",
        "La recherche muette, deux esperluettes, puis la phrase à répéter."
      ],
      reussite: "« Il est là. » Solange souffle. Puis elle lit quand même. Assis, une jambe dans le plâtre. L'autre nuit, nos freins hurlaient. Il a couru plus vite que jamais, et il est tombé.",
      trouve: "<code>a &amp;&amp; b</code> : b seulement si a réussit. <code>a || b</code> : b seulement si a échoue."
    },
    {
      type: "ecrire", comme: "code",
      recit: "À la descente, M. Composteur contrôlera les billets. C'est son plus beau jour, on ne va pas le lui gâcher. Chaque voyageur a le sien, dans un fichier à son nom. Enfin, presque chaque voyageur.",
      demande: "Complète la condition : le <strong>fichier</strong> nommé par le premier mot reçu existe.",
      montre: ["#!/bin/bash", "if [ @ ]; then", "    echo \"Bon voyage.\"", "else", "    echo \"Votre billet, s'il vous plait ?\"", "fi"],
      reponses: ["-f \"$1\"", "-f $1", "-e \"$1\""],
      faux: [
        { t: "-d \"$1\"", non: "Ça, c'est pour les dossiers. Un billet est un fichier." },
        { t: "-n \"$1\"", non: "« Le mot n'est pas vide. » Tison a dit « tison », et il est passé. Il n'a pas de billet, Tison. Demande si le fichier existe." },
        { t: "\"$1\" = \"billet\"", non: "Il compare deux textes. Il ne va pas regarder s'il y a un fichier." }
      ],
      preuve: { lang: "terminal", place: [], fichier: "controle.sh", lancer: ["touch billet-ponce", "bash controle.sh billet-ponce", "bash controle.sh billet-tison"], sortie: "chef@vagabonde:~$ touch billet-ponce\nchef@vagabonde:~$ bash controle.sh billet-ponce\nBon voyage.\nchef@vagabonde:~$ bash controle.sh billet-tison\nVotre billet, s'il vous plait ?" },
      indices: [
        "Un tiret et une lettre interrogent un chemin.",
        "La lettre de « file », en anglais.",
        "Le tiret, la lettre, une espace, puis le mot reçu, entre guillemets."
      ],
      reussite: "M. Ponce : bon voyage. Tison : votre billet, s'il vous plaît ? Tison fouille ses écailles, longuement. M. Composteur soupire, prend un petit papier blanc, et le poinçonne. Clic. « Demi-tarif. »",
      trouve: "<code>[ -f chemin ]</code> : ce fichier existe. <code>-d</code> : c'est un dossier."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il manque un conseil pour le conducteur. Trop vite, doucement, ou stop. Trois cas, pas un de plus. C'est la nuit, et Aube bâille. Tison bâille plus fort, pour gagner.",
      demande: "Écris le deuxième cas : <strong>sinon, si</strong> la vitesse est plus grande que 0, dire <strong>Doucement.</strong>",
      montre: ["#!/bin/bash", "if [ \"$1\" -gt 20 ]; then", "    echo \"Trop vite.\"", "@", "else", "    echo \"Stop.\"", "fi"],
      reponses: ["elif [ \"$1\" -gt 0 ]; then\n    echo \"Doucement.\"", "elif [ \"$1\" -gt 0 ]\nthen\n    echo \"Doucement.\"", "elif [ $1 -ge 1 ]; then\n    echo \"Doucement.\""],
      faux: [
        { t: "else if [ \"$1\" -gt 0 ]; then\n    echo \"Doucement.\"", non: "En deux mots, tu ouvres un second « si » à l'intérieur du premier, et il n'est jamais refermé. Bash l'écrit en un seul mot, de quatre lettres." },
        { t: "elif [ \"$1\" -gt 0 ]\n    echo \"Doucement.\"", non: "Il manque le « alors », après la condition." },
        { t: "elif [\"$1\" -gt 0]; then\n    echo \"Doucement.\"", non: "Les crochets étouffent. Il leur faut une espace de chaque côté." },
        { t: "if [ \"$1\" -gt 0 ]; then\n    echo \"Doucement.\"", non: "C'est un nouveau « si », glissé dans le premier. Il te faut un « sinon, si »." }
      ],
      preuve: { lang: "terminal", fichier: "conseil.sh", lancer: ["bash conseil.sh 42", "bash conseil.sh 7", "bash conseil.sh 0"], sortie: "chef@vagabonde:~$ bash conseil.sh 42\nTrop vite.\nchef@vagabonde:~$ bash conseil.sh 7\nDoucement.\nchef@vagabonde:~$ bash conseil.sh 0\nStop." },
      indices: [
        "« Sinon, si » s'écrit en un seul mot : le début de « else », la fin de « if ».",
        "Puis la condition entre crochets, un point-virgule, et le « alors ».",
        "Sur la ligne d'après, la phrase à dire."
      ],
      reussite: "Trop vite. Doucement. Stop. « On dirait ma mère », dit Aube. Solange sourit à sa tasse. Elle a demandé du papier, et de la peinture. Beaucoup de peinture."
    }
  ],
  fin: "3 h 07. Cette nuit, le drap est de Solange. Elle l'a peint toute seule : TU PEUX T'ASSEOIR. Sur le quai, entre deux pigeons, un homme en plâtre se lève d'un bond. Il retombe. On le rattrape. Et une pancarte monte, au-dessus des têtes, avec une grosse flèche : IL EST ICI.",
  acquis: "Faire décider un script : <code>if</code>, <code>elif</code>, <code>else</code>, <code>-gt</code>, <code>-f</code>, et <code>&amp;&amp;</code>.",
  suite: "Il reste sept nuits. On sait parler, on sait décider. On ne sait toujours pas freiner. Couper le tac-tac d'un seul coup, à quarante-deux à l'heure, c'est trois cents mètres de glissade, et onze tasses. « Il faut ralentir petit à petit », dit Aube. Combien de fois ?"
};
