/* Leçon 5 — « Pendant qu'Enclume tombe », épisode 5 : .data, .bss et .text, la taille des données, [prix] et prix.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "Une paire de pieds de trop",
  decor: "rayons-17",
  avant: "Les tiroirs traversent le mur, et quelqu'un s'en sert de l'autre côté : la hauteur d'Enclume y a perdu quarante pas. Il faut ranger ailleurs.",
  debut: "Les rayons sentent la cire et la vieille mémoire. Trois allées. Dans la première, les ordres. Dans la deuxième, ce qu'Enclume sait depuis le départ. Dans la troisième, de la place, et rien d'autre. « On dirait ma chambre », dit Tison, qui n'a pas de chambre.",
  but: "Retrouve combien de voyageurs sont montés à bord.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tison voudrait une grande boîte vide, pour plus tard. Soixante-quatre octets, rien dedans. « On ne sait jamais. » C'est l'allée du fond.",
      demande: "Quelle ligne réserve exactement ces 64 octets ?",
      montre: ["section .bss", "  @"],
      choix: [
        { t: "boite db 64", non: "Cela range le <em>nombre</em> 64, dans une seule case. Et dans cette allée, on ne range rien : on réserve." },
        { t: "boite resq 64", non: "64 cases de huit octets : 512. Tison n'a pas tant de choses." },
        { t: "boite resb 64", oui: true },
        { t: "boite dq 64", non: "Une case de huit octets, avec 64 dedans. Ce n'est pas de la place vide." }
      ],
      preuve: { lang: "asm", sortie: "64", dans: ["@", "apres: resb 1", "section .text", "mov rax, apres - boite"] },
      indices: [
        "Réserver commence par trois lettres : <code>res</code>.",
        "La lettre d'après donne la taille de chaque case.",
        "Un octet, en anglais : <em>byte</em>."
      ],
      reussite: "Une boîte vide, pleine de zéros. Tison y pose sa couronne, la reprend, la repose. Il la reprend.",
      trouve: "<code>.data</code> : des valeurs. <code>.bss</code> : de la place. <code>.text</code> : les ordres."
    },
    {
      type: "toucher", code: true,
      recit: "Une boîte s'appelle <code>billets</code>. Illico y va, et revient avec un nombre à sept chiffres. « Ça fait beaucoup de billets », dit Tison. C'était le numéro de la boîte.",
      demande: "Comment lui demander ce qu'il y a <em>dedans</em> ?",
      montre: ["section .data", "  billets dq 214", "section .text", "  mov rax, @"],
      choix: [
        { t: "billets", non: "C'est l'adresse : le numéro écrit sur la boîte. On l'a déjà eu." },
        { t: "[billets]", oui: true },
        { t: "[214]", non: "Il est allé ouvrir la boîte numéro 214. Elle n'existe pas, et il est tombé de l'échelle." },
        { t: "dq billets", non: "<code>dq</code> range une donnée. Pour lire, <code>mov</code> suffit." }
      ],
      preuve: { lang: "asm", sortie: "214" },
      indices: [
        "Un nom tout seul, c'est une adresse.",
        "Il faut un signe qui veut dire « contenu de ».",
        "Ce signe entoure le nom, des deux côtés."
      ],
      reussite: "214 billets vendus. C'est ce qu'annonçait l'affiche. Sur la même étagère, une autre boîte, plus usée : <code>montes</code>.",
      trouve: "<code>[billets]</code> : le contenu. <code>billets</code> : l'adresse."
    },
    {
      type: "toucher", code: true,
      recit: "La hauteur, d'abord, avant que le mur ne s'en mêle : 2085. Illico propose quatre tailles de boîtes. La place n'est pas gratuite, dans une tête.",
      demande: "Quelle est la plus petite où 2085 tient ?",
      montre: ["section .data", "  hauteur @ 2085"],
      choix: [
        { t: "db", non: "Un octet s'arrête à 255. Il ne garderait que 37 : ce serait un drôle de sol." },
        { t: "dw", oui: true },
        { t: "dd", non: "Il y tient, avec beaucoup de vide autour. Il y a plus petit." },
        { t: "dq", non: "Huit octets, c'est la taille d'un tiroir. Pour ce nombre-là, deux suffisent." }
      ],
      preuve: { lang: "asm", sortie: "20852", dans: ["@", "apres: dq 0", "section .text", "mov rax, [hauteur]", "imul rax, 10", "add rax, apres - hauteur"] },
      indices: [
        "Un octet va de 0 à 255.",
        "Deux octets vont jusqu'à 65535.",
        "La lettre après le <code>d</code> dit la taille : <em>byte</em>, <em>word</em>, <em>double</em>, <em>quad</em>."
      ],
      reussite: "Deux octets, bien serrés. Illico descend de l'échelle, l'air satisfait. Enfin, l'air d'Illico.",
      trouve: "<code>db</code> : 1 octet. <code>dw</code> : 2. <code>dd</code> : 4. <code>dq</code> : 8."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dans <code>montes</code>, Enclume note chaque paire de pieds qu'elle sent grimper sur son dos. Il faut mettre ce compte à l'abri. Et d'une boîte à l'autre, on sait comment Illico travaille.",
      demande: "En deux lignes, copie le contenu de <code>montes</code> dans <code>abri</code>, en passant par <code>rax</code>.",
      montre: ["section .data", "  montes dq 215", "section .bss", "  abri resq 1", "section .text", "  @"],
      reponses: ["mov rax, [montes]\nmov [abri], rax"],
      faux: [
        { t: "mov [abri], [montes]", non: "De boîte à boîte : Illico montre ses deux mains, puis l'échelle." },
        { t: "mov rax, montes\nmov [abri], rax", non: "Tu as mis à l'abri le numéro de la boîte. Il fallait ce qu'il y a dedans." },
        { t: "mov rax, [montes]\nmov abri, rax", non: "Sans crochets, <code>abri</code> n'est qu'un nombre. On ne range rien dans un nombre." },
        { t: "mov rax, [montes]\nmov rax, [abri]", non: "La deuxième ligne lit, elle aussi. La destination est à gauche." }
      ],
      preuve: { lang: "asm", sortie: "215", affiche: true, dans: ["@", "mov rax, 0", "mov rax, [abri]"] },
      indices: [
        "Une ligne pour lire, une ligne pour écrire.",
        "Les crochets sont à droite pour lire, à gauche pour écrire.",
        "Entre les deux, le nombre est dans le tiroir."
      ],
      reussite: "215. « C'est moi, avoue Tison, je n'ai pas payé. » Mais il est monté sur ton épaule. Ses pattes n'ont rien touché."
    }
  ],
  fin: "Deux cent quinze paires de pieds. Deux cent quatorze billets. Il y a quelqu'un de trop sur cette dragonne. Lentement, vous vous retournez tous les deux vers le mur, derrière les tiroirs. Le mur, très poliment, ne dit rien.",
  acquis: "Tu sais ranger une donnée, choisir sa taille, et lire ou écrire une boîte.",
  suite: "Où s'assoit quelqu'un qui n'a pas de billet ? Les bancs ont six places. Il suffit de partager, et de regarder ce qui reste. Illico sait diviser. Mais il exige qu'on vide d'abord le tiroir <code>rdx</code>. Il n'explique pas pourquoi."
};
