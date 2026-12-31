/* Leçon 3 — « Pendant qu'Enclume tombe », épisode 3 : l'appel système write, la section .data, equ $ - msg.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "Deux mots pour une dragonne",
  decor: "cabine-19",
  avant: "La personne qui pilotait Enclume a disparu. Son siège est encore tiède, et son dernier programme s'est terminé par un nombre que personne ne comprend : 47.",
  debut: "Enclume ne parle jamais. Elle gronde, ou elle dort. Mais au-dessus du Noyau, un cornet de cuivre remonte jusqu'à sa gorge. Tison a préparé un discours de quatre pages, avec des remerciements. Il reste dix-neuf secondes. Vous en gardez deux mots.",
  but: "Fais dire deux mots à Enclume.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Illico range les signes côte à côte, un par case. Le 10 tout au bout, c'est le retour à la ligne : une case, lui aussi. Reste à savoir combien cela en fait.",
      demande: "Combien vaut <code>len</code> ?",
      montre: ["section .data", "  msg db \"ACCROCHEZ-VOUS\", 10", "  len equ $ - msg"],
      reponses: ["15"],
      faux: [
        { t: "14", non: "Tu as compté les lettres et le tiret. Il reste une case, tout au bout." },
        { t: "13", non: "Le tiret aussi occupe une case. Et le retour à la ligne." },
        { t: "10", non: "Ce 10-là n'est pas une longueur : c'est le numéro du retour à la ligne." }
      ],
      preuve: { lang: "asm", dans: ["@", "section .text", "mov rax, len"] },
      indices: [
        "<code>$</code>, c'est l'endroit où l'on en est : juste après le message.",
        "La différence, c'est donc tout ce qu'on vient de ranger.",
        "Neuf lettres, un tiret, quatre lettres, et ce qui les suit."
      ],
      reussite: "« Fait. » L'assembleur a compté tout seul. Si l'on change le message, il recomptera. Tison, vexé, range ses griffes.",
      trouve: "<code>equ $ - msg</code> : l'assembleur compte les octets à ta place."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison tient à compter lui-même. « Treize ! » Le Noyau ne sait pas ce qu'est un mot. On lui donne une adresse et un nombre d'octets, et il les prend.",
      demande: "Que dit Enclume ?",
      montre: ["section .data", "  msg db \"ACCROCHEZ-VOUS\", 10", "section .text", "  global _start", "_start:", "  mov rax, 1", "  mov rdi, 1", "  mov rsi, msg", "  mov rdx, 13", "  syscall", "  mov rax, 60", "  mov rdi, 0", "  syscall"],
      reponses: ["ACCROCHEZ-VOU"],
      faux: [
        { t: "ACCROCHEZ-VOUS", non: "On lui a dit 13. Il s'arrête à 13, même au milieu d'un mot." },
        { t: "ACCROCHEZ-VO", non: "Presque : compte les cases une à une. Le tiret en est une." },
        { t: "ACCROCHEZ-", non: "Dix cases seulement. Il en prend 13." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Dans <code>rdx</code> : combien d'octets il faut écrire.",
        "<code>ACCROCHEZ</code> en fait neuf, le tiret dix.",
        "Encore trois, et c'est tout."
      ],
      reussite: "La voix d'Enclume fait trembler les tiroirs. Sur son dos, deux cent quatorze personnes se demandent ce que c'est, un vou.",
      trouve: "<code>write</code> écrit exactement <code>rdx</code> octets, ni plus ni moins."
    },
    {
      type: "toucher",
      recit: "On recommence, avec le bon compte. Il ne manque plus une lettre. Il manque pourtant quelque chose : personne n'a dit à Illico que c'était fini.",
      demande: "Le message est dit. Que se passe-t-il ensuite ?",
      montre: ["section .data", "  msg db \"ACCROCHEZ-VOUS\", 10", "  len equ $ - msg", "section .text", "  global _start", "_start:", "  mov rax, 1", "  mov rdi, 1", "  mov rsi, msg", "  mov rdx, len", "  syscall"],
      choix: [
        { t: "Il s'arrête : il n'y a plus rien à lire", non: "Illico ne sait pas s'arrêter. Il lit la case d'après, quoi qu'il y ait dedans." },
        { t: "Il redit le message depuis le début", non: "Rien ne le ramène en arrière. Il va droit devant lui." },
        { t: "Il continue dans le vide : <code>Segmentation fault</code>", oui: true }
      ],
      preuve: { lang: "asm", sortie: "ACCROCHEZ-VOUS", exception: "Segmentation fault" },
      indices: [
        "Le programme d'avant finissait par trois lignes de plus.",
        "Il y manque une demande au Noyau.",
        "Après la dernière ligne, Illico patine toujours."
      ],
      reussite: "Illico file droit devant lui, ouvre une case qui n'existe pas, et tombe à la renverse. « Fait », dit-il, assis par terre.",
      trouve: "Un programme ne s'arrête pas tout seul : il demande <code>exit</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Vous le remettez sur ses patins. Cette fois, tout y sera : le service, l'écran, le texte, le compte. Et la sonnette.",
      demande: "Écris les cinq lignes qui font dire le message.",
      montre: ["section .data", "  msg db \"ACCROCHEZ-VOUS\", 10", "  len equ $ - msg", "section .text", "  global _start", "_start:", "  @", "  mov rax, 60", "  mov rdi, 0", "  syscall"],
      reponses: [
        "mov rax, 1\nmov rdi, 1\nmov rsi, msg\nmov rdx, len\nsyscall",
        "mov rax, 1\nmov rdi, 1\nmov rsi, msg\nmov rdx, 15\nsyscall"
      ],
      faux: [
        { t: "mov rax, 1\nmov rdi, 1\nmov rsi, len\nmov rdx, msg\nsyscall", non: "L'adresse et la longueur ont échangé leurs tiroirs." },
        { t: "mov rax, 1\nmov rdi, msg\nmov rsi, len\nsyscall", non: "Il manque l'écran : c'est le premier argument, dans <code>rdi</code>. Le reste se décale." },
        { t: "mov rax, 1\nmov rdi, 1\nmov rsi, msg\nmov rdx, len", non: "Personne n'a sonné. Les tiroirs sont pleins, et le Noyau dort." },
        { t: "mov rax, 60\nmov rdi, 1\nmov rsi, msg\nmov rdx, len\nsyscall", non: "60, c'est « terminer ». Pour écrire, le service a un autre numéro." }
      ],
      preuve: { lang: "asm", sortie: "ACCROCHEZ-VOUS", affiche: true },
      indices: [
        "Quatre tiroirs, puis la sonnette.",
        "Service numéro 1, écran numéro 1.",
        "<code>rsi</code> pour l'adresse, <code>rdx</code> pour la longueur."
      ],
      reussite: "Dehors, très lentement, une main se referme sur un accoudoir. Elle mettra des heures à finir son geste. Mais ils ont entendu."
    }
  ],
  fin: "Vous attendez une réponse. Elle vient, mais pas de dehors. Trois petits coups, secs, réguliers, tout près. Derrière les tiroirs. Tison se met à fumer. « Il n'y a personne d'autre dans cette tête », dit-il au mur. Le mur réfléchit. Puis il refait trois petits coups.",
  acquis: "Tu sais afficher un texte, en demandant au noyau de l'écrire.",
  suite: "« C'est la tuyauterie », décide Tison. Vous avez plus urgent : savoir à quelle hauteur vous êtes. Illico sait ajouter, il sait retirer. Un nombre à la fois, toujours dans le même tiroir. Le compte devrait tomber juste."
};
