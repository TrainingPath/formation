/* Leçon 4 — « La guerre de midi », épisode 4 : le numéro d'un signe n'est pas sa valeur, movzx, chiffre après chiffre, chiffre ou séparateur.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La guerre de midi",
  titre: "Le dessin d'un quatre",
  decor: "midi-balance",
  decorFin: "midi-courbes",
  avant: "La nuit, dans le brouillard, quelqu'un tape sur une pierre, chaque fois un peu plus près. Et ta machine sait boire toute la liste.",
  debut: "Jeudi. La liste est dans la machine, et la machine n'y comprend rien. « C'est pourtant écrit : quarante-quatre ! » dit la générale. Non. Ce qui est écrit, c'est le <em>dessin</em> d'un quatre, et encore le dessin d'un quatre. Cela y ressemble beaucoup. Ce n'est pas la même chose.",
  but: "Passer de ce qui a l'air d'un nombre à un vrai nombre.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Chaque dessin porte un numéro : <code>'0'</code> a le 48, <code>'1'</code> le 49, et ainsi de suite, dans l'ordre. Tison prend les deux signes de « 44 », et les additionne tels quels.",
      demande: "Que trouve-t-il ?",
      montre: ["; liste : \"44\"", "    movzx rax, byte [liste]        ; le premier", "    movzx rbx, byte [liste + 1]    ; le second", "    add rax, rbx"],
      reponses: ["104"],
      faux: [
        { t: "8", non: "Quatre et quatre, cela ferait huit. Mais ce ne sont pas des quatre. Ce sont leurs dessins." },
        { t: "88", non: "Il n'y a pas de nombre 44, dans cette mémoire. Il y a deux signes, avec chacun son numéro." },
        { t: "52", non: "Voilà le numéro d'un seul. Il y en a deux." }
      ],
      preuve: { lang: "asm", dans: ["section .data", "liste db \"44\"", "section .text", "@"] },
      indices: [
        "Quel est le numéro du dessin <code>'4'</code> ? Compte à partir de 48.",
        "48, 49, 50, 51…",
        "Et ce numéro, deux fois."
      ],
      reussite: "La générale resserre son casque. « Cent quatre ! Ils se renforcent ! — Non, dis-tu. C'est nous qui les regardons mal. »",
      trouve: "<code>'4'</code> porte le numéro 52. Pour avoir sa valeur, on retire 48."
    },
    {
      type: "toucher", code: true,
      recit: "Dans le registre traîne encore un vieux nombre, d'une addition d'hier. Le signe que l'on charge est tout petit : un octet. Le registre en fait huit.",
      demande: "Quelle ligne charge le signe, et rien d'autre ?",
      montre: ["    mov rax, 5000          ; un vieux nombre", "    @", "    sub al, 48"],
      choix: [
        { t: "mov al, [liste]", non: "Tu ne changes que le petit bout. Derrière, le vieux nombre dépasse encore." },
        { t: "movzx rax, byte [liste]", oui: true },
        { t: "mov rax, [liste]", non: "Huit octets d'un coup : toute une rangée de signes, collés ensemble." },
        { t: "lea rax, [liste]", non: "Ça, c'est l'adresse de la liste. Elle pèse lourd, mais ce n'est pas un boulet." }
      ],
      preuve: { lang: "asm", dans: ["section .data", "liste db \"44 41 47\"", "section .text", "@"], sortie: "4" },
      indices: [
        "Il faut que le reste du registre devienne vide.",
        "« Copier, en complétant avec des zéros. »",
        "En anglais : <em>move, zero extend</em>."
      ],
      reussite: "4. Un vrai, cette fois. On peut l'additionner sans rougir.",
      trouve: "<code>movzx rax, byte […]</code> : un octet, et des zéros partout ailleurs."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On lit de gauche à droite : ce qu'on a, fois dix, plus le nouveau chiffre. 4, puis 44. C'est la fin d'un boulet. Le suivant pèse 41. Tison a sauté une ligne, « elle ne faisait que remettre à zéro ».",
      demande: "Que contient <code>r15</code>, à la fin ?",
      montre: ["; liste : \"44 41\"", "; ajouter : r15 = r15 x 10, plus le chiffre", "    movzx rax, byte [liste]", "    call ajouter           ; r15 = 4", "    movzx rax, byte [liste + 1]", "    call ajouter           ; r15 = 44", "", "    movzx rax, byte [liste + 3]", "    call ajouter", "    movzx rax, byte [liste + 4]", "    call ajouter"],
      reponses: ["4441"],
      faux: [
        { t: "41", non: "Il aurait fallu vider <code>r15</code> entre les deux. C'était la ligne sautée." },
        { t: "85", non: "On n'additionne pas les boulets, ici : on pousse les chiffres, un par un." },
        { t: "444", non: "Presque. Il y a encore un chiffre à pousser." }
      ],
      preuve: { lang: "asm", dans: ["section .data", "liste db \"44 41\"", "section .text", "xor r15, r15", "@", "mov rax, r15", "jmp montrer", "ajouter:", "sub al, 48", "imul r15, r15, 10", "add r15, rax", "ret"] },
      indices: [
        "Personne n'a dit à <code>r15</code> que le premier boulet était fini.",
        "44, fois dix, plus 4. Et ensuite ?",
        "Fois dix encore, plus 1."
      ],
      reussite: "Un boulet de quatre tonnes et demie. « Mon casque ! » crie la générale. Elle l'a sur la tête.",
      trouve: "Quand un nombre finit, on remet <code>r15</code> à zéro. Sinon, le suivant se colle au bout."
    },
    {
      type: "toucher",
      recit: "Devant chaque poids, M. Tare a recopié un signe. « Il y a comme des entailles, sur les boulets. J'écris ce que je vois. » Devant le premier, la machine lit l'octet 66.",
      demande: "Qu'en fait-elle ?",
      montre: ["    cmp al, 48", "    jb .sep", "    cmp al, 57", "    ja .sep", "    ; ici, on est sûr : c'est un chiffre"],
      choix: [
        { t: "Elle retire 48, et garde 18", non: "Elle ne retire 48 qu'à ce qui est entre 48 et 57." },
        { t: "Elle le saute : 66 est plus loin que 57", oui: true },
        { t: "Elle s'arrête : la liste est abîmée", non: "Elle n'est pas si fragile. Ce qui n'est pas un chiffre, elle passe par-dessus." }
      ],
      preuve: { lang: "asm", dans: ["mov rax, 66", "call regarder", "jmp montrer", "regarder:", "@", "sub al, 48", "ret", ".sep:", "mov rax, 1", "ret"], sortie: "1" },
      indices: [
        "<code>jb</code> saute si c'est en dessous, <code>ja</code> si c'est au-dessus.",
        "66 est-il en dessous de 48 ? Au-dessus de 57 ?",
        "<code>.sep</code>, c'est la porte de tout ce qui sépare les nombres."
      ],
      reussite: "Puis 79, 78, et rien du tout sur le quatrième. « Toujours les mêmes, dit M. Tare, et toujours dans cet ordre. » La machine saute, saute, saute.",
      trouve: "Un chiffre : de 48 à 57. Tout le reste sépare, et la machine le jette."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Cette fois, c'est bien un chiffre. Le numéro de son dessin est dans <code>rax</code>. Le nombre en cours, dans <code>r15</code>.",
      demande: "En trois lignes : retrouve sa valeur, fais-lui de la place, ajoute-le.",
      montre: ["    movzx rax, byte [liste + rbx]", "    @"],
      reponses: ["sub al, 48\nimul r15, r15, 10\nadd r15, rax", "imul r15, r15, 10\nsub al, 48\nadd r15, rax", "sub rax, 48\nimul r15, r15, 10\nadd r15, rax", "imul r15, r15, 10\nsub rax, 48\nadd r15, rax", "sub al, 48\nimul r15, 10\nadd r15, rax", "imul r15, 10\nsub al, 48\nadd r15, rax", "sub rax, 48\nimul r15, 10\nadd r15, rax", "imul r15, 10\nsub rax, 48\nadd r15, rax"],
      faux: [
        { t: "sub al, 48\nadd r15, rax\nimul r15, r15, 10", non: "Tu fais de la place après l'avoir ajouté. Il restera un zéro de trop, tout au bout." },
        { t: "imul r15, r15, 10\nadd r15, rax", non: "Tu ajoutes le numéro du dessin, pas ce qu'il vaut." },
        { t: "sub al, 48\nadd r15, rax", non: "Tu additionnes les chiffres entre eux. Sans place, 312 devient 6." }
      ],
      preuve: { lang: "asm", dans: ["section .data", "liste db \"312\"", "section .text", "xor r15, r15", "xor rbx, rbx", "encore:", "@", "add rbx, 1", "cmp rbx, 3", "jl encore", "mov rax, r15"], sortie: "312" },
      indices: [
        "Trois gestes : retirer 48, pousser d'un rang, ajouter.",
        "Pousser d'un rang, c'est multiplier par dix.",
        "<code>sub</code> sur le petit bout de <code>rax</code>, <code>imul</code> et <code>add</code> sur <code>r15</code>."
      ],
      reussite: "« 44 », dit la machine. Pas le dessin : le poids. Au fond du fort, le Noyau entrouvre un œil. Il y a longtemps qu'on ne lui parlait plus que d'images."
    }
  ],
  fin: "M. Tare a tracé deux courbes. Nos pierres : vingt kilos, dix, trois. La carrière est vide, on lance ce qu'on trouve. Leurs boulets : dix kilos, vingt, quarante-quatre. « Plus on faiblit, plus ils tapent fort », dit la générale. Elle a l'air d'admirer cela.",
  acquis: "Tu sais reconnaître un chiffre, et passer de ses dessins à un vrai nombre.",
  suite: "On n'a vu leur arme qu'une fois, un jour de grand vent : un manche, très long, avec une plaque au bout. « Une pelle, dit la générale. Pour creuser nos tombes. » Tison ne répond pas. Il a trouvé un éclat, tout pointu, près du huitième boulet. Il le suce."
};
