/* Leçon 1 — « La guerre de midi », épisode 1 : brancher un filtre, traduire et relier sans bibliothèque, le code de sortie, le squelette.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La guerre de midi",
  titre: "À midi pile",
  decor: "midi-porte",
  decorFin: "midi-tas",
  debut: "Garde-à-Vous est en guerre depuis trois cents ans. Chaque jour, à midi pile, un ennemi que personne n'a jamais vu tire des boulets, à travers le brouillard. À midi cinq, on riposte. Mme Douzaine, la magicienne qui les compte, prend sa retraite. « Il me faut une machine », dit la générale Riposte. On t'a fait venir.",
  but: "Écrire le plus petit programme du monde : il démarre, il dit un nombre, il s'en va.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une machine à compter, c'est un tuyau : des nombres entrent d'un côté, un rapport sort de l'autre. M. Tare, le peseur, écrit les poids du jour dans <code>boulets.txt</code>. Reste à brancher.",
      demande: "Quelle commande fait couler la liste dans ta machine ?",
      montre: ["# boulets.txt : 44, 41, 47", "@"],
      choix: [
        { t: "./compteuse | cat boulets.txt", non: "À l'envers : c'est la machine qui coule dans la liste. Et la liste s'en moque." },
        { t: "cat boulets.txt > ./compteuse", non: "La flèche écrit par-dessus. Ta machine vient de devenir une liste de boulets." },
        { t: "cat boulets.txt | ./compteuse", oui: true },
        { t: "./compteuse boulets.txt", non: "Elle n'ouvre pas de fichier. Elle boit ce qui coule dans son entrée." }
      ],
      preuve: { lang: "asm", dans: ["nasm -f elf64 prog.asm -o prog.o", "ld prog.o -o compteuse", "printf '44\\n41\\n47\\n' > boulets.txt", "@"], sortie: "Boulets : 3\nTotal   : 132\nMoyenne : 44", options: { prog: ["section .data", "lbl_b db \"Boulets : \"", "lbl_b_len equ $ - lbl_b", "lbl_t db \"Total   : \"", "lbl_t_len equ $ - lbl_t", "lbl_m db \"Moyenne : \"", "lbl_m_len equ $ - lbl_m", "nl db 10", "section .bss", "buf resb 65536", "numbuf resb 32", "section .text", "global _start", "_start:", "    xor r13, r13", ".read_loop:", "    xor rax, rax", "    xor rdi, rdi", "    lea rsi, [buf + r13]", "    mov rdx, 65536", "    sub rdx, r13", "    syscall", "    cmp rax, 0", "    jle .read_done", "    add r13, rax", "    cmp r13, 65536", "    jl .read_loop", ".read_done:", "    xor r12, r12", "    xor r14, r14", "    xor rbx, rbx", "    xor r15, r15", "    xor r8, r8", ".parse:", "    cmp rbx, r13", "    jge .parse_end", "    movzx rax, byte [buf + rbx]", "    cmp al, 48", "    jb .sep", "    cmp al, 57", "    ja .sep", "    imul r15, r15, 10", "    sub al, 48", "    movzx rax, al", "    add r15, rax", "    mov r8, 1", "    jmp .next", ".sep:", "    cmp r8, 0", "    je .next", "    add r12, r15", "    inc r14", "    xor r15, r15", "    xor r8, r8", ".next:", "    inc rbx", "    jmp .parse", ".parse_end:", "    cmp r8, 0", "    je .report", "    add r12, r15", "    inc r14", ".report:", "    lea rsi, [lbl_b]", "    mov rdx, lbl_b_len", "    call write_str", "    mov rax, r14", "    call print_num", "    call print_nl", "    lea rsi, [lbl_t]", "    mov rdx, lbl_t_len", "    call write_str", "    mov rax, r12", "    call print_num", "    call print_nl", "    lea rsi, [lbl_m]", "    mov rdx, lbl_m_len", "    call write_str", "    xor rax, rax", "    cmp r14, 0", "    je .show", "    mov rax, r12", "    xor rdx, rdx", "    div r14", ".show:", "    call print_num", "    call print_nl", "    mov rax, 60", "    xor rdi, rdi", "    syscall", "write_str:", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret", "print_nl:", "    lea rsi, [nl]", "    mov rdx, 1", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret", "print_num:", "    lea r9, [numbuf + 31]", "    mov r10, 10", "    test rax, rax", "    jnz .l", "    dec r9", "    mov byte [r9], 48", "    jmp .w", ".l:", "    test rax, rax", "    jz .w", "    xor rdx, rdx", "    div r10", "    add dl, 48", "    dec r9", "    mov [r9], dl", "    jmp .l", ".w:", "    lea rdx, [numbuf + 31]", "    sub rdx, r9", "    mov rsi, r9", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret"] } },
      indices: [
        "Le tuyau, c'est la barre droite. Ce qui sort à gauche entre à droite.",
        "Qui a les nombres ? Qui les attend ?",
        "<code>cat</code> d'abord : il ouvre le robinet."
      ],
      reussite: "« Comme une gouttière », approuve la générale. Elle a quatre-vingts ans. Elle est haute comme trois pommes, et son casque en fait deux.",
      trouve: "Un filtre lit son entrée, écrit sur sa sortie. <code>|</code> branche l'une sur l'autre."
    },
    {
      type: "toucher", code: true,
      recit: "« Vous avez une bibliothèque, avec des morceaux déjà écrits ? — On en avait une, dit la générale. On l'a lancée. Étage par étage, en 1954. » Il faudra donc relier le programme sans elle.",
      demande: "Quelle commande fabrique l'exécutable ?",
      montre: ["nasm -f elf64 compteuse.asm -o compteuse.o", "@", "./compteuse ; echo $?"],
      choix: [
        { t: "gcc compteuse.o -o compteuse", non: "<code>gcc</code> ajoute la bibliothèque, qui a déjà son propre <code>_start</code>. Deux départs, c'est un de trop." },
        { t: "nasm compteuse.o -o compteuse", non: "<code>nasm</code> traduit du texte. Celui-ci est déjà traduit." },
        { t: "ld compteuse.o -o compteuse", oui: true }
      ],
      preuve: { lang: "asm", dans: ["cp prog.asm compteuse.asm", "@"], sortie: "12", options: { prog: ["section .text", "global _start", "_start:", "    mov rax, 60", "    mov rdi, 12", "    syscall"] } },
      indices: [
        "Traduire, c'est fait : le <code>.o</code> est là. Il reste à lier.",
        "L'outil qui ne fait que lier a un nom très court.",
        "Deux lettres. Et pas de bibliothèque avec."
      ],
      reussite: "Pas une ligne de quelqu'un d'autre. « Chez nous, on a tout fait soi-même, dit la générale. — Surtout les bêtises », marmonne Mme Douzaine.",
      trouve: "<code>nasm</code> traduit, <code>ld</code> relie. Sans bibliothèque, pas de <code>gcc</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Au fond du fort dort le Noyau, un très vieux dragon de pierre. Il n'obéit qu'à des formulaires : un nombre par case, et l'on sonne. Mme Douzaine remplit celui du départ. Tison, l'artilleur, ajoute une ligne, pour aider.",
      demande: "La machine part. Qu'affiche <code>echo $?</code> ?",
      montre: ["    mov rax, 60", "    mov rdi, 12", "    xor rdi, rdi      ; la ligne de Tison", "    syscall"],
      reponses: ["0"],
      faux: [
        { t: "12", non: "C'est ce qu'elle avait mis dans la case. Et la ligne d'après ?" },
        { t: "60", non: "C'est le guichet où l'on sonne pour partir. Pas ce qu'on y dépose." }
      ],
      preuve: { lang: "asm", options: { code: true } },
      indices: [
        "Le code de sortie, c'est ce qu'il y a dans <code>rdi</code> au moment de sonner.",
        "Un nombre, « ou exclusif » lui-même : tous les bits s'éteignent.",
        "Que reste-t-il quand tout est éteint ?"
      ],
      reussite: "« Zéro boulet ! crie la générale, ravie. — Non, dis-tu. Zéro, ça veut dire : tout va bien. — C'est ce que je dis. »",
      trouve: "Pour partir : 60 dans <code>rax</code>, le code dans <code>rdi</code>, <code>syscall</code>. <code>xor</code> avec soi-même efface."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« De toute façon, c'est toujours douze, dit Mme Douzaine. Depuis cinquante ans. — Alors fais une machine qui dit douze, ordonne la générale. On gagnera du temps. »",
      demande: "Écris-la en entier, sur six lignes : la section du code, l'étiquette de départ rendue visible, puis posée, et un départ avec le code 12.",
      reponses: ["section .text\nglobal _start\n_start:\nmov rax, 60\nmov rdi, 12\nsyscall", "global _start\nsection .text\n_start:\nmov rax, 60\nmov rdi, 12\nsyscall"],
      faux: [
        { t: "section .text\n_start:\nmov rax, 60\nmov rdi, 12\nsyscall", non: "L'étiquette est posée, mais du dehors, personne ne la voit. <code>ld</code> la cherche partout." },
        { t: "section .text\nglobal _start\n_start:\nmov rax, 12\nmov rdi, 60\nsyscall", non: "Tu as sonné au guichet 12, avec un 60 dans les mains. Ce n'est pas celui du départ." },
        { t: "section .text\nglobal _start\n_start:\nmov rax, 60\nmov rdi, 12", non: "Le formulaire est rempli. Il manque la sonnette." }
      ],
      preuve: { lang: "asm", dans: ["@"], sortie: "12" },
      indices: [
        "Trois lignes pour dire où l'on commence, trois lignes pour partir.",
        "<code>section .text</code>, puis <code>global</code> et le nom du départ, puis ce nom, suivi de deux points.",
        "Le guichet 60 dans <code>rax</code>, le nombre à laisser dans <code>rdi</code>, et l'on sonne."
      ],
      reussite: "Elle démarre, elle dit douze, elle s'en va. La garnison applaudit. C'est la première machine de Garde-à-Vous. Elle a un défaut. Personne ne l'a encore vu."
    }
  ],
  fin: "Midi moins une. Une petite cloche tinte, très loin, dans le brouillard. « Aux caves ! » La Grand-Place se vide en dix secondes. BOUM. BOUM. BOUM. Puis plus rien. On remonte. Les boulets sont là, au milieu de la place, bien en tas. « Douze », dit Mme Douzaine, sans regarder.",
  acquis: "Tu sais écrire le squelette d'un programme, le relier sans bibliothèque, et le faire partir avec un code.",
  suite: "« Combien de blessés, en trois cents ans ? demandes-tu. — Aucun ! dit la générale. — Et de vitres cassées ? — Une. La première. » Tu regardes le tas, la place, et toute la ville autour. Comment fait-on pour rater une ville, tous les jours, pendant trois cents ans ?"
};
