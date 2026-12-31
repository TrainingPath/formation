/* Leçon 7 — « La guerre de midi », épisode 7 : rax ne survit pas à write, une ligne du rapport, la division par zéro, regarder avant de diviser.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La guerre de midi",
  titre: "Le jour où rien ne tomba",
  decor: "midi-canon",
  decorFin: "midi-poele",
  avant: "En face, ils bâtissent un pont, avec toutes les pierres qu'on leur a lancées. Il n'en manque qu'une.",
  debut: "« Un pont ! Ils arrivent ! » La générale grimpe sur son tabouret. Demain, la guerre aura trois cents ans, jour pour jour. À midi, on tirera sur le pont, avec le grand canon, et la dernière pierre de la ville : la clé de voûte de la Porte. « En attendant, dit-elle, mon rapport. Trois lignes. »",
  but: "Un rapport qui tient debout, même un jour où il ne se passe rien.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Un libellé, puis un nombre. Tison prépare le nombre en premier, « pour ne pas l'oublier », et fait écrire le libellé ensuite. Mais le Noyau répond toujours quelque chose, dans <code>rax</code> : combien d'octets il vient d'écrire.",
      demande: "Que lit-on sur le tableau ?",
      montre: ["; lbl : \"Boulets : \", dix octets", "    mov r14, 13            ; treize boulets", "", "    mov rax, r14", "    lea rsi, [lbl]", "    mov rdx, lbl_len", "    call write_str         ; écrit le libellé", "    call print_num         ; écrit le nombre de rax"],
      reponses: ["Boulets : 10"],
      faux: [
        { t: "Boulets : 13", non: "C'est ce qu'il voulait. Mais entre les deux, on a sonné. Et on a reçu une réponse." },
        { t: "Boulets : 1", non: "1, c'est le numéro du guichet. <code>rax</code> l'a contenu, oui, mais juste avant la réponse." }
      ],
      preuve: { lang: "asm", dans: ["section .data", "lbl db \"Boulets : \"", "lbl_len equ $ - lbl", "nl db 10", "section .bss", "numbuf resb 32", "section .text", "@", "mov rax, 60", "xor rdi, rdi", "syscall", "write_str:", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret", "print_nl:", "    lea rsi, [nl]", "    mov rdx, 1", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret", "print_num:", "    lea r9, [numbuf + 31]", "    mov r10, 10", "    test rax, rax", "    jnz .l", "    dec r9", "    mov byte [r9], 48", "    jmp .w", ".l:", "    test rax, rax", "    jz .w", "    xor rdx, rdx", "    div r10", "    add dl, 48", "    dec r9", "    mov [r9], dl", "    jmp .l", ".w:", "    lea rdx, [numbuf + 31]", "    sub rdx, r9", "    mov rsi, r9", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret"] },
      indices: [
        "Que contient <code>rax</code>, juste après la sonnette ?",
        "Le Noyau y met sa réponse : ce qu'il a écrit, en octets.",
        "Le libellé fait dix octets, espaces compris."
      ],
      reussite: "« Dix ! Ils faiblissent ! — Non. » Tu déplaces une ligne, et les trois qui manquaient reviennent.",
      trouve: "<code>write</code> répond dans <code>rax</code>. Le nombre s'y met après le libellé, jamais avant."
    },
    {
      type: "ordonner",
      recit: "Deuxième ligne : les kilos, qui attendent dans <code>r12</code>. L'adresse et la longueur du libellé sont déjà dans leurs cases. Tison a mélangé la suite. « Il n'en manque aucune ! Il y en a même une de trop. »",
      demande: "Remets la suite dans l'ordre.",
      montre: ["    lea rsi, [lbl_total]", "    mov rdx, lbl_total_len", "    @"],
      morceaux: ["call write_str", "mov rax, r12", "call print_num", "call print_nl"],
      intrus: [{ t: "mov r12, rax", non: "Celle-là verse la réponse du Noyau dans tes kilos. Elle n'est pas de la maison." }],
      preuve: { lang: "asm", dans: ["section .data", "lbl_total db \"Total   : \"", "lbl_total_len equ $ - lbl_total", "nl db 10", "section .bss", "numbuf resb 32", "section .text", "mov r12, 572", "@", "mov rax, 60", "xor rdi, rdi", "syscall", "write_str:", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret", "print_nl:", "    lea rsi, [nl]", "    mov rdx, 1", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret", "print_num:", "    lea r9, [numbuf + 31]", "    mov r10, 10", "    test rax, rax", "    jnz .l", "    dec r9", "    mov byte [r9], 48", "    jmp .w", ".l:", "    test rax, rax", "    jz .w", "    xor rdx, rdx", "    div r10", "    add dl, 48", "    dec r9", "    mov [r9], dl", "    jmp .l", ".w:", "    lea rdx, [numbuf + 31]", "    sub rdx, r9", "    mov rsi, r9", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret"], sortie: "Total   : 572" },
      indices: [
        "On lit de gauche à droite : le libellé, le nombre, la fin de la ligne.",
        "Le nombre se met dans <code>rax</code> au dernier moment.",
        "Deux appels, avec un <code>mov</code> entre les deux. Et le saut de ligne ferme la marche."
      ],
      reussite: "« Total : 572 ». La générale trouve que c'est beaucoup, et c'est exactement ce qu'elle voulait lire.",
      trouve: "Une ligne du rapport : <code>write_str</code>, le nombre dans <code>rax</code>, <code>print_num</code>, <code>print_nl</code>."
    },
    {
      type: "toucher",
      recit: "Midi. Tout le monde est à la cave. Pas de cloche. On attend. Midi cinq. Midi dix. On remonte, un par un, le nez en l'air. La place est vide. La liste de M. Tare arrive : elle est vide aussi.",
      demande: "Que lit-on sur la troisième ligne du rapport ?",
      montre: ["; r12 : 0 kilo. r14 : 0 boulet.", "    mov rax, r12", "    xor rdx, rdx", "    div r14                ; la moyenne", "    call print_num"],
      choix: [
        { t: "Moyenne : 0", non: "Ce serait raisonnable. Mais partager entre zéro personne, il ne sait pas faire." },
        { t: "Rien : la machine s'écroule", oui: true },
        { t: "Moyenne : 10, comme tout à l'heure", non: "<code>rax</code> vient de recevoir le total. Et la ligne d'après n'ira pas au bout." }
      ],
      preuve: { lang: "asm", dans: ["section .data", "nl db 10", "section .bss", "numbuf resb 32", "section .text", "xor r12, r12", "xor r14, r14", "@", "mov rax, 60", "xor rdi, rdi", "syscall", "write_str:", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret", "print_nl:", "    lea rsi, [nl]", "    mov rdx, 1", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret", "print_num:", "    lea r9, [numbuf + 31]", "    mov r10, 10", "    test rax, rax", "    jnz .l", "    dec r9", "    mov byte [r9], 48", "    jmp .w", ".l:", "    test rax, rax", "    jz .w", "    xor rdx, rdx", "    div r10", "    add dl, 48", "    dec r9", "    mov [r9], dl", "    jmp .l", ".w:", "    lea rdx, [numbuf + 31]", "    sub rdx, r9", "    mov rsi, r9", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret"], sortie: "", exception: "Floating point exception" },
      indices: [
        "Que vaut <code>r14</code>, aujourd'hui ?",
        "Diviser par lui, le processeur refuse. Et il ne refuse pas poliment.",
        "Le Noyau arrête tout, sur-le-champ."
      ],
      reussite: "En trois cents ans, personne n'avait prévu ce jour-là. La machine non plus.",
      trouve: "Diviser par zéro, ce n'est pas faux : c'est fatal. Le programme est arrêté net."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il faut regarder avant de diviser. Un jour sans boulet, la moyenne sera zéro, et l'on n'en parlera plus. Attention : <code>rax</code> contient encore ce que le Noyau a répondu au libellé.",
      demande: "En six lignes : moyenne zéro, par défaut ; sans boulet, saute à <code>.afficher</code> ; sinon, divise <code>r12</code> par <code>r14</code>.",
      montre: ["    call write_str         ; \"Moyenne : \"", "    @", ".afficher:", "    call print_num"],
      reponses: ["xor rax, rax\ncmp r14, 0\nje .afficher\nmov rax, r12\nxor rdx, rdx\ndiv r14", "xor rax, rax\ntest r14, r14\nje .afficher\nmov rax, r12\nxor rdx, rdx\ndiv r14", "xor rax, rax\ncmp r14, 0\nje .afficher\nxor rdx, rdx\nmov rax, r12\ndiv r14"],
      faux: [
        { t: "cmp r14, 0\nje .afficher\nmov rax, r12\nxor rdx, rdx\ndiv r14", non: "Zéro boulet, et dix de moyenne ? C'est ce que le Noyau avait laissé dans <code>rax</code>." },
        { t: "xor rax, rax\nmov rax, r12\nxor rdx, rdx\ndiv r14\ncmp r14, 0\nje .afficher", non: "Tu regardes après avoir divisé. C'est un peu tard." },
        { t: "xor rax, rax\ncmp r14, 0\nje .afficher\nmov rax, r12\ndiv r14", non: "Il reste quelque chose dans <code>rdx</code>. On divise les deux registres collés, souviens-toi." }
      ],
      preuve: { lang: "asm", dans: ["section .data", "lbl db \"Moyenne : \"", "lbl_len equ $ - lbl", "nl db 10", "section .bss", "numbuf resb 32", "section .text", "jmp debut", "ligne:", "lea rsi, [lbl]", "mov rdx, lbl_len", "@", "call print_nl", "ret", "debut:", "mov r12, 572", "mov r14, 13", "call ligne", "xor r12, r12", "xor r14, r14", "call ligne", "mov rax, 60", "xor rdi, rdi", "syscall", "write_str:", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret", "print_nl:", "    lea rsi, [nl]", "    mov rdx, 1", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret", "print_num:", "    lea r9, [numbuf + 31]", "    mov r10, 10", "    test rax, rax", "    jnz .l", "    dec r9", "    mov byte [r9], 48", "    jmp .w", ".l:", "    test rax, rax", "    jz .w", "    xor rdx, rdx", "    div r10", "    add dl, 48", "    dec r9", "    mov [r9], dl", "    jmp .l", ".w:", "    lea rdx, [numbuf + 31]", "    sub rdx, r9", "    mov rsi, r9", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret"], sortie: "Moyenne : 44\nMoyenne : 0" },
      indices: [
        "D'abord, une valeur sûre dans <code>rax</code>, au cas où l'on sauterait.",
        "Puis la question : <code>r14</code> vaut-il zéro ?",
        "Et la division comme samedi : le total dans <code>rax</code>, <code>rdx</code> vide, <code>div</code>."
      ],
      reussite: "Boulets : 0. Total : 0. Moyenne : 0. Le rapport est juste, il est propre, et personne, à Garde-à-Vous, n'a jamais rien lu d'aussi effrayant."
    }
  ],
  fin: "« C'est l'assaut, souffle la générale. Ils gardent tout pour demain. » Mme Douzaine tient son crayon au-dessus du registre. Elle ne bouge pas. « Je n'ai jamais écrit de zéro, dit-elle enfin. En cinquante ans. Je ne sais pas comment on fait. » Tu lui montres. C'est rond.",
  acquis: "Tu sais composer un rapport ligne par ligne, et regarder avant de diviser.",
  suite: "La nuit, Tison dort près du poêle, la tête sur son boulet de mardi. À quatre heures, il se réveille en sursaut : son oreiller est devenu tout mou. Il mord dedans. Il y a de la mie. « Ce n'est pas un boulet, dit-il, la bouche pleine. C'est une brioche. »"
};
