/* Leçon 8 — « La guerre de midi », épisode 8 : une liste tordue, montrer ce qu'on jetait, le lire, traduire, lier et essayer à vide.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La guerre de midi",
  titre: "Ce que la machine jetait",
  decor: "midi-mire",
  decorFin: "midi-table",
  avant: "Dimanche, pour la première fois en trois cents ans, rien n'est tombé. Et le boulet de Tison, au chaud, est redevenu une brioche.",
  debut: "Lundi 31 janvier, onze heures. Le grand canon vise le pont, la clé de voûte dans la gueule. « C'est une <em>brioche</em> ! répète Tison. — C'est un piège, dit la générale. À midi, feu. » Il te reste une heure, une machine, et tout ce qu'elle jette depuis le premier jour.",
  but: "Assembler la machine entière, la mettre à l'épreuve, et lire enfin ce qu'elle jetait.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "D'abord, être sûr d'elle. Toutes les pièces de la semaine sont en place. Tu lui donnes une liste tordue : des espaces au milieu, et rien derrière le dernier.",
      demande: "Que répond-elle, en trois lignes ?",
      montre: ["printf '20   40\\n30' | ./compteuse"],
      reponses: ["Boulets : 3\nTotal   : 90\nMoyenne : 30"],
      faux: [
        { t: "Boulets : 2\nTotal   : 60\nMoyenne : 30", non: "C'était avant vendredi. Le dernier compte, même si rien ne le suit." },
        { t: "Boulets : 5\nTotal   : 90\nMoyenne : 18", non: "Les espaces ne sont pas des boulets : le drapeau est baissé." }
      ],
      preuve: { lang: "asm", dans: ["nasm -f elf64 prog.asm -o prog.o", "ld prog.o -o compteuse", "@"], options: { prog: ["section .data", "lbl_b db \"Boulets : \"", "lbl_b_len equ $ - lbl_b", "lbl_t db \"Total   : \"", "lbl_t_len equ $ - lbl_t", "lbl_m db \"Moyenne : \"", "lbl_m_len equ $ - lbl_m", "nl db 10", "section .bss", "buf resb 65536", "numbuf resb 32", "section .text", "global _start", "_start:", "    xor r13, r13", ".read_loop:", "    xor rax, rax", "    xor rdi, rdi", "    lea rsi, [buf + r13]", "    mov rdx, 65536", "    sub rdx, r13", "    syscall", "    cmp rax, 0", "    jle .read_done", "    add r13, rax", "    cmp r13, 65536", "    jl .read_loop", ".read_done:", "    xor r12, r12", "    xor r14, r14", "    xor rbx, rbx", "    xor r15, r15", "    xor r8, r8", ".parse:", "    cmp rbx, r13", "    jge .parse_end", "    movzx rax, byte [buf + rbx]", "    cmp al, 48", "    jb .sep", "    cmp al, 57", "    ja .sep", "    imul r15, r15, 10", "    sub al, 48", "    movzx rax, al", "    add r15, rax", "    mov r8, 1", "    jmp .next", ".sep:", "    cmp r8, 0", "    je .next", "    add r12, r15", "    inc r14", "    xor r15, r15", "    xor r8, r8", ".next:", "    inc rbx", "    jmp .parse", ".parse_end:", "    cmp r8, 0", "    je .report", "    add r12, r15", "    inc r14", ".report:", "    lea rsi, [lbl_b]", "    mov rdx, lbl_b_len", "    call write_str", "    mov rax, r14", "    call print_num", "    call print_nl", "    lea rsi, [lbl_t]", "    mov rdx, lbl_t_len", "    call write_str", "    mov rax, r12", "    call print_num", "    call print_nl", "    lea rsi, [lbl_m]", "    mov rdx, lbl_m_len", "    call write_str", "    xor rax, rax", "    cmp r14, 0", "    je .show", "    mov rax, r12", "    xor rdx, rdx", "    div r14", ".show:", "    call print_num", "    call print_nl", "    mov rax, 60", "    xor rdi, rdi", "    syscall", "write_str:", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret", "print_nl:", "    lea rsi, [nl]", "    mov rdx, 1", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret", "print_num:", "    lea r9, [numbuf + 31]", "    mov r10, 10", "    test rax, rax", "    jnz .l", "    dec r9", "    mov byte [r9], 48", "    jmp .w", ".l:", "    test rax, rax", "    jz .w", "    xor rdx, rdx", "    div r10", "    add dl, 48", "    dec r9", "    mov [r9], dl", "    jmp .l", ".w:", "    lea rdx, [numbuf + 31]", "    sub rdx, r9", "    mov rsi, r9", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret"] } },
      indices: [
        "Combien de nombres, dans cette liste ? Compte aussi le dernier.",
        "Les libellés : « Boulets : », « Total   : », « Moyenne : ».",
        "20, 40 et 30. Leur somme, puis leur somme divisée par trois."
      ],
      reussite: "« Treize… » marmonne Tison. Il bondit. « Treize à la douzaine ! Et se lever à trois heures ! Et le long manche, avec une plaque ! Ce sont des <em>boulangers</em> ! — Des boulangers de guerre », dit la générale.",
      trouve: "Espaces en trop, dernier nombre sans fin de ligne : on essaie ce qui n'est pas prévu."
    },
    {
      type: "toucher", code: true,
      recit: "Il reste les signes. M. Tare en copie un devant chaque poids, et la machine les jette. Aujourd'hui, avant de les jeter, elle va les montrer. L'octet qu'elle regarde est toujours dans la case <code>rbx</code> du tampon.",
      demande: "Quelle ligne montre cet octet-là ?",
      montre: [".sep:                      ; pas un chiffre", "    @", "    mov rdx, 1             ; un seul octet", "    call write_str"],
      choix: [
        { t: "mov rsi, [buf + rbx]", non: "Les lettres elles-mêmes, encore. <code>write_str</code> veut leur adresse, depuis mardi." },
        { t: "lea rsi, [buf]", non: "Toujours la première case : treize fois le même signe." },
        { t: "lea rsi, [buf + rbx]", oui: true },
        { t: "lea rsi, [buf + r13]", non: "<code>r13</code>, c'est la fin de la liste. Après la fin, il n'y a rien à lire." }
      ],
      preuve: { lang: "asm", entree: "B44O41N47 39A45P43P46E40T48I42T44 45!48", dans: ["section .bss", "buf resb 65536", "section .text", "xor rax, rax", "xor rdi, rdi", "lea rsi, [buf]", "mov rdx, 65536", "syscall", "mov r13, rax", "xor rbx, rbx", ".parse:", "cmp rbx, r13", "jge .fin", "movzx rax, byte [buf + rbx]", "cmp al, 48", "jb .sep", "cmp al, 57", "ja .sep", "jmp .suivant", "@", ".suivant:", "inc rbx", "jmp .parse", ".fin:", "mov rax, 60", "xor rdi, rdi", "syscall", "write_str:", "mov rax, 1", "mov rdi, 1", "syscall", "ret"], sortie: "BON APPETIT !" },
      indices: [
        "<code>write</code> veut une adresse, dans <code>rsi</code>.",
        "Le tampon commence à <code>buf</code>. Et où en est-on, dans la liste ?",
        "Le début, plus le numéro de la case qu'on regarde."
      ],
      reussite: "Onze heures quarante. Toute la garnison lève les yeux vers le tableau. C'est la première fois que la machine montre ce qu'elle jetait.",
      trouve: "<code>lea rsi, [buf + rbx]</code> : l'adresse de l'octet qu'on regarde."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La liste de samedi, telle que M. Tare l'a envoyée. Devant chaque poids, le signe entaillé sur le boulet. Sur deux d'entre eux, rien : une espace. Du huitième, un éclat est tombé. La machine passe les chiffres, écrit le reste.",
      demande: "Que lit-on sur le tableau ?",
      montre: ["printf 'B44O41N47 39A45P43P46E40T48I42T44 45!48' | ./montreuse"],
      reponses: ["BON APPETIT !"],
      faux: [
        { t: "BONAPPETIT!", non: "Deux boulets ne portent aucun signe. Ce n'est pas un oubli." },
        { t: "BON APPÉTIT !", non: "L'accent n'est pas arrivé jusqu'ici. C'était le petit éclat pointu. Tison l'a mangé, jeudi." },
        { t: "BON APPETIT!", non: "Treize boulets, treize signes. Tu n'en as que douze." },
        { t: "44 41 47 39 45 43 46 40 48 42 44 45 48", non: "Ça, c'est ce qu'elle gardait. On veut l'autre moitié." }
      ],
      preuve: { lang: "asm", dans: ["nasm -f elf64 prog.asm -o prog.o", "ld prog.o -o montreuse", "@"], options: { prog: ["section .bss", "buf resb 65536", "section .text", "global _start", "_start:", "    xor rax, rax", "    xor rdi, rdi", "    lea rsi, [buf]", "    mov rdx, 65536", "    syscall", "    mov r13, rax", "    xor rbx, rbx", ".parse:", "    cmp rbx, r13", "    jge .fin", "    movzx rax, byte [buf + rbx]", "    cmp al, 48", "    jb .sep", "    cmp al, 57", "    ja .sep", "    jmp .suivant", ".sep:", "    lea rsi, [buf + rbx]", "    mov rdx, 1", "    call write_str", ".suivant:", "    inc rbx", "    jmp .parse", ".fin:", "    mov rax, 60", "    xor rdi, rdi", "    syscall", "write_str:", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret"] } },
      indices: [
        "Prends ton doigt, et cache les chiffres.",
        "Un signe devant chaque poids. Treize boulets, treize signes, en comptant les vides.",
        "Lis-les d'une traite, sans aller à la ligne."
      ],
      reussite: "Personne ne parle. Mme Douzaine ouvre le tout premier registre. « 31 janvier 1728. Il neige. Plus rien à manger. À midi, un boulet, par la fenêtre du réfectoire. On a riposté. »",
      trouve: "Ce qu'un programme jette, il l'a quand même reçu."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Midi. Une petite cloche tinte. La générale a le bras levé. Elle ne l'abaisse pas. « Et si plus personne ne tire, demande-t-elle tout bas, qu'est-ce que je mets, dans le rapport ? La machine va s'écrouler. — Plus maintenant. »",
      demande: "Montre-lui, en trois commandes : traduis <code>compteuse.asm</code>, lie-le, et donne à <code>compteuse</code> une liste vide, avec <code>printf</code>.",
      reponses: ["nasm -f elf64 compteuse.asm -o compteuse.o\nld compteuse.o -o compteuse\nprintf '' | ./compteuse", "nasm -f elf64 -o compteuse.o compteuse.asm\nld -o compteuse compteuse.o\nprintf '' | ./compteuse", "nasm -f elf64 compteuse.asm -o compteuse.o\nld -o compteuse compteuse.o\nprintf '' | ./compteuse", "nasm -f elf64 -o compteuse.o compteuse.asm\nld compteuse.o -o compteuse\nprintf '' | ./compteuse", "nasm -felf64 compteuse.asm -o compteuse.o\nld compteuse.o -o compteuse\nprintf '' | ./compteuse"],
      faux: [
        { t: "nasm -f elf64 compteuse.asm -o compteuse.o\nprintf '' | ./compteuse", non: "Tu as traduit, mais rien relié. Il n'y a pas encore de <code>compteuse</code>." },
        { t: "ld compteuse.asm -o compteuse\nprintf '' | ./compteuse", non: "<code>ld</code> ne lit pas le texte. Il attend un <code>.o</code>." },
        { t: "nasm -f elf64 compteuse.asm -o compteuse.o\nld compteuse.o -o compteuse\n./compteuse | printf ''", non: "À l'envers : c'est le vide qui boit la machine. Il ne dira rien." }
      ],
      preuve: { lang: "bash", dans: ["cat > compteuse.asm <<'FIN'", "section .data", "lbl_b db \"Boulets : \"", "lbl_b_len equ $ - lbl_b", "lbl_t db \"Total   : \"", "lbl_t_len equ $ - lbl_t", "lbl_m db \"Moyenne : \"", "lbl_m_len equ $ - lbl_m", "nl db 10", "section .bss", "buf resb 65536", "numbuf resb 32", "section .text", "global _start", "_start:", "    xor r13, r13", ".read_loop:", "    xor rax, rax", "    xor rdi, rdi", "    lea rsi, [buf + r13]", "    mov rdx, 65536", "    sub rdx, r13", "    syscall", "    cmp rax, 0", "    jle .read_done", "    add r13, rax", "    cmp r13, 65536", "    jl .read_loop", ".read_done:", "    xor r12, r12", "    xor r14, r14", "    xor rbx, rbx", "    xor r15, r15", "    xor r8, r8", ".parse:", "    cmp rbx, r13", "    jge .parse_end", "    movzx rax, byte [buf + rbx]", "    cmp al, 48", "    jb .sep", "    cmp al, 57", "    ja .sep", "    imul r15, r15, 10", "    sub al, 48", "    movzx rax, al", "    add r15, rax", "    mov r8, 1", "    jmp .next", ".sep:", "    cmp r8, 0", "    je .next", "    add r12, r15", "    inc r14", "    xor r15, r15", "    xor r8, r8", ".next:", "    inc rbx", "    jmp .parse", ".parse_end:", "    cmp r8, 0", "    je .report", "    add r12, r15", "    inc r14", ".report:", "    lea rsi, [lbl_b]", "    mov rdx, lbl_b_len", "    call write_str", "    mov rax, r14", "    call print_num", "    call print_nl", "    lea rsi, [lbl_t]", "    mov rdx, lbl_t_len", "    call write_str", "    mov rax, r12", "    call print_num", "    call print_nl", "    lea rsi, [lbl_m]", "    mov rdx, lbl_m_len", "    call write_str", "    xor rax, rax", "    cmp r14, 0", "    je .show", "    mov rax, r12", "    xor rdx, rdx", "    div r14", ".show:", "    call print_num", "    call print_nl", "    mov rax, 60", "    xor rdi, rdi", "    syscall", "write_str:", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret", "print_nl:", "    lea rsi, [nl]", "    mov rdx, 1", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret", "print_num:", "    lea r9, [numbuf + 31]", "    mov r10, 10", "    test rax, rax", "    jnz .l", "    dec r9", "    mov byte [r9], 48", "    jmp .w", ".l:", "    test rax, rax", "    jz .w", "    xor rdx, rdx", "    div r10", "    add dl, 48", "    dec r9", "    mov [r9], dl", "    jmp .l", ".w:", "    lea rdx, [numbuf + 31]", "    sub rdx, r9", "    mov rsi, r9", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret", "FIN", "@"], sortie: "Boulets : 0\nTotal   : 0\nMoyenne : 0", affiche: true },
      indices: [
        "Comme le premier jour : <code>nasm</code>, puis <code>ld</code>, puis un tuyau.",
        "<code>-f elf64</code> pour traduire, <code>-o</code> pour dire comment s'appelle ce qui sort.",
        "Et pour finir, <code>printf</code> n'écrit rien, entre deux apostrophes, et ce rien coule dans <code>./compteuse</code>."
      ],
      reussite: "Zéro, zéro, zéro. Et elle est toujours debout. La générale relit, longtemps. « C'est drôle, dit-elle. Hier, c'étaient les mêmes, et j'ai eu si peur. »"
    }
  ],
  fin: "Elle sort la clé de voûte du canon, la porte dans ses bras jusqu'au trou, et la pose. Toc. En face, une dragonne immense, en tablier, de la farine jusqu'aux cornes. « Merci pour les pierres ! Chez nous, il n'y en a pas. Elles rapetissaient : on s'est dit que vous aviez faim. »",
  acquis: "Tu sais assembler un programme entier, sans bibliothèque, et l'éprouver là où personne ne l'attend.",
  suite: "« Et la guerre ? demande la générale. — Quelle guerre ? » Un silence. « Comment s'appelle votre ville ? — À-Table. — J'arrive. » Elle s'assied, à midi, pour la première fois. Un rempart, quand on le couche, ça fait un pont. Sur le tableau, Tison laisse filer dix octets de trop. Exprès."
};
