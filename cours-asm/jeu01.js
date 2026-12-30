/* Leçon 1 — « Pendant qu'Enclume tombe », épisode 1 : trois manuels, deux écritures, une autre tête, et le premier ordre.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "La porte dans l'oreille",
  decor: "chute-21",
  decorFin: "cabine-20",
  debut: "Enclume est la plus lourde dragonne de la ligne : deux cent quatorze voyageurs sur le dos, et cap sur Plancher-des-Vaches. La couronne de Tison vient de rouler dans son oreille droite. Vous descendez la chercher. C'est là, tout au fond, que vous l'entendez : plus rien. Enclume a replié ses ailes.",
  but: "Fais faire une chose, une seule, au petit monsieur de la cabine.",
  etapes: [
    {
      type: "toucher",
      recit: "Au fond de l'oreille, une petite porte : « Personnel de la pensée ». Derrière, un meuble à tiroirs, trois manuels, et un tout petit monsieur à patins, qui attend. Tison ouvre le premier manuel.",
      demande: "Que fait le petit monsieur quand il lit cette ligne ?",
      montre: ["mov rax, 3"],
      choix: [
        { t: "Il met 3 dans le tiroir <code>rax</code>", oui: true },
        { t: "Il met <code>rax</code> dans le tiroir 3", non: "Dans ce manuel, la destination est à gauche. Et aucun tiroir ne s'appelle 3." },
        { t: "Il ajoute 3 à ce qu'il y avait dans <code>rax</code>", non: "Ajouter, ce serait un autre mot. Ici, il range, et ce qu'il y avait avant est perdu." },
        { t: "Il demande si <code>rax</code> vaut 3", non: "Ce n'est pas une question. C'est un ordre." }
      ],
      preuve: { lang: "asm", sortie: "3" },
      indices: [
        "Un petit mot, une destination, une valeur.",
        "Le petit mot vient de l'anglais <em>move</em>.",
        "La destination est à gauche."
      ],
      reussite: "« Fait », dit le petit monsieur. Et il attend. Il n'a rien ajouté, rien deviné, rien demandé. Tison l'appelle Illico.",
      trouve: "<code>mov rax, 3</code> : 3 va dans <code>rax</code>. La destination est à gauche."
    },
    {
      type: "toucher",
      recit: "Le deuxième manuel parle de la même tête. Mais il est écrit penché, dans l'autre sens, avec des signes partout. Illico le lit sans même ralentir.",
      demande: "Et cette ligne-là, que fait-elle ?",
      montre: ["movq $3, %rax"],
      choix: [
        { t: "Elle vide <code>rax</code> dans la boîte numéro 3", non: "C'est l'écriture qui est à l'envers, pas le geste." },
        { t: "Elle coûte 3 dollars", non: "Tison a déjà sorti sa bourse. Ce signe marque un nombre écrit en dur, c'est tout." },
        { t: "La même chose que la première : 3 va dans <code>rax</code>", oui: true },
        { t: "Elle range 3 % de <code>rax</code>", non: "Le <code>%</code> dit seulement : « ceci est un tiroir »." }
      ],
      preuve: { lang: "att", sortie: "3" },
      indices: [
        "Il n'y a qu'une tête, et qu'un meuble.",
        "Un signe pour les nombres, un autre pour les tiroirs.",
        "Dans ce manuel, la destination est à droite."
      ],
      reussite: "« Fait. » Même geste, même tiroir. Deux écritures, une seule tête. « Pourquoi deux manuels ? » demande Tison. C'est une très bonne question.",
      trouve: "En AT&amp;T, la destination est à droite. <code>$</code> : un nombre. <code>%</code> : un tiroir."
    },
    {
      type: "toucher", code: true,
      recit: "Le troisième manuel est minuscule, et il sent la salade. Tison en a mélangé une page avec les autres. Illico hausse les épaules : ce tiroir-là, il ne l'a pas.",
      demande: "Quelle ligne n'a pas été écrite pour cette tête-ci ?",
      choix: [
        { t: "mov rax, 3", non: "<code>rax</code> : le premier tiroir, en haut à gauche." },
        { t: "mov rbx, 5", non: "<code>rbx</code> est sur le meuble, juste à côté du premier." },
        { t: "mov x0, 3", oui: true },
        { t: "mov rcx, 9", non: "<code>rcx</code> est bien là, première rangée." }
      ],
      preuve: { lang: "asm", refuse: true },
      indices: [
        "Regarde le nom des tiroirs, pas les nombres.",
        "Ici, ils commencent tous par la même lettre.",
        "L'autre machine numérote les siens à partir de zéro."
      ],
      reussite: "C'est de l'ARM64 : une autre machine. Une autre tête, donc, et bien plus petite. Que fait à bord le manuel d'une autre tête ? Personne ne répond.",
      trouve: "x86-64 : <code>rax</code>, <code>rbx</code>… ARM64 : <code>x0</code> à <code>x30</code>."
    },
    {
      type: "ordonner",
      recit: "Au mur, trois étiquettes se sont décrochées. Un ordre écrit, c'est du texte : il faut le traduire, le relier, puis le lancer. Tison jure qu'il n'a rien touché.",
      demande: "Remets les trois commandes dans l'ordre.",
      morceaux: [
        "nasm -f elf64 prog.asm -o prog.o",
        "ld prog.o -o prog",
        "./prog ; echo $?"
      ],
      preuve: { lang: "asm", sortie: "20", options: { prog: ["section .text", "  global _start", "_start:", "  mov rax, 60", "  mov rdi, 20", "  syscall"] } },
      indices: [
        "Au départ, il n'existe qu'un texte : <code>prog.asm</code>.",
        "Chaque commande a besoin du fichier que fabrique la précédente.",
        "On ne lance que ce qui existe."
      ],
      reussite: "La machine avale le texte, recrache un programme, et le programme rend un nombre : 20. Au-dessus de vos têtes, l'horloge en montre un aussi. 21.",
      trouve: "<code>nasm</code> traduit, <code>ld</code> relie, puis on lance."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Sous l'horloge, une plaque : « Une seconde dehors, une heure ici ». Un trait s'éteint. Vingt secondes avant le sol. Illico lève le nez. Il attend son ordre.",
      demande: "Dis-lui de ranger 20 dans le tiroir <code>rbx</code>.",
      reponses: ["mov rbx, 20"],
      faux: [
        { t: "movq $20, %rbx", non: "C'est l'autre manuel. Illico comprend les deux, mais la cabine de droite écrit la destination en premier." },
        { t: "mov 20, rbx", non: "Il essaie d'ouvrir un tiroir nommé 20. Commence par la destination." },
        { t: "mov rax, 20", non: "Le bon nombre, dans le tiroir d'à côté." },
        { t: "mov x0, 20", non: "Ce tiroir-là est dans une autre tête." },
        { t: "rbx = 20", non: "Il lui faut un petit mot au début : l'ordre." }
      ],
      preuve: { lang: "asm", sortie: "20", dans: ["@", "mov rax, rbx"] },
      indices: [
        "Le petit mot, puis le tiroir, puis la valeur.",
        "Une virgule sépare les deux derniers.",
        "C'est la première ligne du premier manuel, avec un autre tiroir et un autre nombre."
      ],
      reussite: "« Fait. » Le tiroir s'ouvre, le nombre tombe dedans, le tiroir se ferme. C'est minuscule. C'est tout ce qu'il sait faire, et c'est tout ce que vous avez."
    }
  ],
  fin: "Vous ressortez la tête par l'oreille. Dehors, tout est figé : deux cent quatorze voyageurs, la bouche ouverte, et le chapeau du monsieur du troisième banc, un doigt au-dessus de ses cheveux. Personne ne bouge. C'est vous qui allez vite. Vous refermez la porte.",
  acquis: "Tu sais reconnaître les trois écritures, et donner un premier ordre.",
  suite: "Devant le meuble, un grand fauteuil, vide. Le siège est encore tiède. Sur l'accoudoir, une feuille : le dernier programme de la personne qui pilotait. Il tient en quelques lignes, et il s'est terminé par un nombre."
};
