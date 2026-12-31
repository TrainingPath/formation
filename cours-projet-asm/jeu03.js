/* Leçon 3 — « La guerre de midi », épisode 3 : read rend ce qu'il a, écrire à la suite dans le tampon, la fin et l'erreur, le cœur de la boucle.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La guerre de midi",
  titre: "Toutes les nuits, un peu plus près",
  decor: "midi-tube",
  decorFin: "midi-falaise",
  avant: "Les boulets tombent chaque jour en tas, au milieu d'une place vide. Et Tison les trouve un peu bons.",
  debut: "Mercredi. M. Tare pèse chaque boulet, et note tout ce qu'il voit : c'est un homme scrupuleux. Sa liste part dans un tube, sous la ville, et arrive chez toi en soufflant. « Un tube, prévient-il, ça n'apporte pas ce qu'on demande. Ça apporte ce que ça a. »",
  but: "Boire toute la liste, jusqu'à la dernière goutte, sans rien renverser.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Au guichet 0, on demande des octets, et le Noyau répond combien il en a donné. Pour essayer, Tison n'en demande que quatre à la fois. La liste du jour en fait neuf.",
      demande: "Combien de coups de sonnette, en tout ? C'est <code>rbx</code> qui les compte.",
      montre: [".lire:", "    add rbx, 1             ; un coup de plus", "    xor rax, rax           ; guichet 0 : read", "    xor rdi, rdi           ; l'entrée", "    lea rsi, [buf + r13]", "    mov rdx, 4             ; quatre, pas plus", "    syscall", "    cmp rax, 0", "    jle .fini", "    add r13, rax", "    cmp r13, 64            ; le tampon est-il plein ?", "    jl .lire", ".fini:"],
      reponses: ["4"],
      faux: [
        { t: "3", non: "En trois coups, elle a tout. Mais comment saurait-elle que c'est fini ?" },
        { t: "9", non: "Neuf, c'est le nombre d'octets. Elle en prend quatre d'un coup." },
        { t: "2", non: "Deux coups font huit octets. Il en reste un, dans le tube." }
      ],
      preuve: { lang: "asm", entree: "44\n41\n47\n", dans: ["section .bss", "buf resb 64", "section .text", "xor r13, r13", "xor rbx, rbx", "@", "mov rax, rbx"] },
      indices: [
        "Quatre, puis quatre, puis ce qui reste.",
        "La machine ne s'arrête que si le Noyau répond 0.",
        "Il faut donc sonner une dernière fois, pour rien."
      ],
      reussite: "Le dernier coup ne rapporte rien. C'est exactement ce qu'on voulait entendre. « Il faut toujours demander une fois de trop, pour être sûr », dit M. Tare. C'est toute sa vie.",
      trouve: "<code>read</code> rend le nombre d'octets reçus. Quand il rend 0, c'est la fin."
    },
    {
      type: "toucher", code: true,
      recit: "La machine a tout bu, et il ne reste qu'une bouillie de chiffres. Tison a gardé la même case d'arrivée pour les trois paquets : le deuxième a recouvert le premier, et le troisième, le deuxième.",
      demande: "Où ranger chaque paquet ?",
      montre: [".lire:", "    xor rax, rax", "    xor rdi, rdi", "    @", "    mov rdx, 4", "    syscall", "    cmp rax, 0", "    jle .fini", "    add r13, rax           ; r13 : octets déjà lus", "    cmp r13, 64", "    jl .lire", ".fini:"],
      choix: [
        { t: "lea rsi, [buf]", non: "Toujours la première case. C'est justement comme ça qu'on écrase tout." },
        { t: "lea rsi, [buf + rax]", non: "<code>rax</code> vient d'être remis à zéro, pour choisir le guichet. On retombe sur la première case." },
        { t: "lea rsi, [r13]", non: "Il manque le tampon. À la case 0 de la mémoire, personne n'habite." },
        { t: "lea rsi, [buf + r13]", oui: true }
      ],
      preuve: { lang: "asm", entree: "44\n41\n47\n", dans: ["section .bss", "buf resb 64", "section .text", "xor r13, r13", "@", "mov rax, 1", "mov rdi, 1", "lea rsi, [buf]", "mov rdx, 9", "syscall", "mov rax, 60", "xor rdi, rdi", "syscall"], sortie: "44\n41\n47" },
      indices: [
        "Le premier paquet va au début. Et le suivant ?",
        "Juste après ce qu'on a déjà.",
        "Quel registre sait combien on a déjà ?"
      ],
      reussite: "44, 41, 47, dans l'ordre, sans une goutte à côté. M. Tare vérifie quand même. Deux fois.",
      trouve: "<code>[buf + r13]</code> : à la suite, après ce qu'on a déjà lu."
    },
    {
      type: "toucher",
      recit: "Un hérisson s'est coincé dans le tube. Tu sonnes. Le Noyau, au lieu d'un nombre d'octets, répond −9. Il ne dit jamais « ça ne marche pas » : il dit un nombre plus petit que zéro.",
      demande: "Que fait la machine ?",
      montre: ["    syscall                ; il répond -9", "    cmp rax, 0", "    jle .fini", "    add r13, rax", "    cmp r13, 64", "    jl .lire", ".fini:"],
      choix: [
        { t: "Elle recommence, encore et encore, sans jamais s'arrêter", non: "Ce serait vrai si elle n'attendait que 0. Regarde bien le nom du saut." },
        { t: "Elle retire neuf octets à ce qu'elle avait lu", non: "Elle n'arrive pas jusqu'à l'addition." },
        { t: "Elle s'arrête, comme à la fin d'une liste", oui: true }
      ],
      preuve: { lang: "asm", dans: ["mov rax, 3", "xor rdi, rdi", "syscall", "mov r13, 6", ".lire:", "xor rax, rax", "xor rdi, rdi", "mov rsi, rsp", "mov rdx, 1", "@", "mov rax, r13"], sortie: "6" },
      indices: [
        "Que comparent ces deux lignes, juste après la sonnette ?",
        "<code>jle</code> : on saute si c'est plus petit, <em>ou</em> égal.",
        "−9 est-il plus petit que 0 ?"
      ],
      reussite: "Elle s'arrête, proprement, avec ce qu'elle a. On libère le hérisson. Il est décoré, par erreur.",
      trouve: "0 : la fin. Moins que 0 : une erreur. <code>jle</code> s'arrête pour les deux."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste à écrire le cœur de la boucle. Le Noyau vient de répondre, dans <code>rax</code>. Le tampon a 64 cases, et <code>r13</code> sait combien sont pleines.",
      demande: "En cinq lignes : si rien n'est venu, saute à <code>.fini</code> ; sinon, ajoute au total, et, tant qu'il est sous 64, retourne à <code>.lire</code>.",
      montre: [".lire:", "    xor rax, rax", "    xor rdi, rdi", "    lea rsi, [buf + r13]", "    mov rdx, 4", "    syscall", "    @", ".fini:"],
      reponses: ["cmp rax, 0\njle .fini\nadd r13, rax\ncmp r13, 64\njl .lire", "test rax, rax\njle .fini\nadd r13, rax\ncmp r13, 64\njl .lire"],
      faux: [
        { t: "cmp rax, 0\nje .fini\nadd r13, rax\ncmp r13, 64\njl .lire", non: "Et si le Noyau répond −9 ? Elle sonnera jusqu'à la fin du monde." },
        { t: "add r13, rax\ncmp rax, 0\njle .fini\ncmp r13, 64\njl .lire", non: "Tu ajoutes avant de regarder. Le jour du hérisson, tu perds neuf octets." },
        { t: "cmp rax, 0\njle .fini\nadd r13, rax", non: "Un seul paquet, et tu t'en vas. Le reste est encore dans le tube." }
      ],
      preuve: { lang: "asm", entree: "44\n41\n47\n", dans: ["section .bss", "buf resb 64", "section .text", "jmp debut", "une_fois:", "@", "ret", "debut:", "xor r13, r13", "call une_fois", "mov r12, r13", "mov rax, 3", "xor rdi, rdi", "syscall", "call une_fois", "imul rax, r12, 100", "add rax, r13"], sortie: "909" },
      indices: [
        "D'abord regarder la réponse, ensuite seulement s'en servir.",
        "Deux questions, donc deux <code>cmp</code> : a-t-il donné quelque chose ? reste-t-il de la place ?",
        "<code>jle</code> pour sortir, <code>jl</code> pour recommencer. Entre les deux, <code>r13</code> grandit."
      ],
      reussite: "La liste entre d'un trait, et la dernière goutte fait zéro. « Comme une soupe », dit Tison. La générale avale la sienne debout, en deux minutes. À midi, elle est toujours au canon."
    }
  ],
  fin: "Le soir, Tison est de garde au bord de la falaise. Il t'a demandé de venir, « pour la conversation ». Devant vous, le brouillard, plat comme un lac, sans une lumière. On ne voit pas l'ennemi. On ne l'a jamais vu. « Écoute », dit-il. Toc. Toc. Toc.",
  acquis: "Tu sais lire une entrée jusqu'au bout, paquet par paquet, et t'arrêter au bon moment.",
  suite: "Cela vient d'en bas, loin, dans le blanc. On dirait quelqu'un qui tape sur une pierre, avec beaucoup de patience. « C'est comme ça toutes les nuits, chuchote Tison. — Depuis quand ? — Depuis toujours. Mais avant, il fallait tendre l'oreille. »"
};
