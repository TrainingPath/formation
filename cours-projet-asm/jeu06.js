/* Leçon 6 — « La guerre de midi », épisode 6 : les restes tombent à l'envers, de la valeur au dessin, le cas du zéro, la boucle entière.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La guerre de midi",
  titre: "Le nez du roi",
  decor: "midi-ardoise",
  decorFin: "midi-corde",
  avant: "Treize boulets par jour, tous les jours. Et, en face, quelqu'un se lève à trois heures du matin.",
  debut: "Samedi. La générale veut un autre nombre : combien de pierres leur a-t-on lancées, <em>nous</em>, depuis le premier jour ? Une à midi cinq, chaque jour que le ciel fait. Le compte est dans la machine. Mais le tableau n'affiche que des dessins. Il faut refaire le chemin de jeudi, dans l'autre sens.",
  but: "Changer un vrai nombre en chiffres que tout le monde peut lire.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Pour détacher un chiffre d'un nombre, on divise par dix : le chiffre tombe, c'est le reste. Tison les ramasse et les écrit à la suite, dans l'ordre où ils tombent. Le nombre, c'est 109572.",
      demande: "Que lit-on sur l'ardoise ?",
      montre: ["    mov rax, 109572", "    mov r10, 10", ".boucle:", "    xor rdx, rdx", "    div r10                ; le reste tombe dans rdx", "    call tison             ; il l'écrit à la suite", "    test rax, rax", "    jnz .boucle"],
      reponses: ["275901"],
      faux: [
        { t: "109572", non: "Ce serait commode. Mais quand on divise par dix, quel chiffre tombe le premier ?" },
        { t: "2", non: "Il n'en est tombé qu'un ? Et le quotient, 10957, on n'en fait rien ?" }
      ],
      preuve: { lang: "asm", dans: ["section .data", "signe db 0", "section .text", "_debut:", "@", "mov rax, 60", "xor rdi, rdi", "syscall", "tison:", "push rax", "add dl, 48", "mov [signe], dl", "mov rax, 1", "mov rdi, 1", "lea rsi, [signe]", "mov rdx, 1", "syscall", "pop rax", "ret"] },
      indices: [
        "109572 divisé par 10 : 10957, reste 2.",
        "Le premier qui tombe est celui des unités.",
        "Ensuite 7, puis 5… Tison écrit de gauche à droite."
      ],
      reussite: "« Deux cent soixante-quinze mille neuf cent un ! lit la générale. — À l'envers », dit Mme Douzaine, qui sait lire dans tous les sens.",
      trouve: "Diviser par dix, encore et encore : les chiffres tombent du dernier au premier."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut donc écrire à reculons, en partant du bout de l'ardoise. Autre chose : ce qui tombe, c'est un vrai 2, pas son dessin. Et un vrai 2, sur un tableau, cela ne se voit pas.",
      demande: "Quelle ligne en fait un dessin ?",
      montre: [".boucle:", "    xor rdx, rdx", "    div r10                ; quotient : rax, reste : rdx", "    @", "    dec r9                 ; une case en arrière", "    mov [r9], dl", "    test rax, rax", "    jnz .boucle"],
      choix: [
        { t: "sub dl, 48", non: "Ça, c'était jeudi. Aujourd'hui, on va dans l'autre sens." },
        { t: "add dl, 48", oui: true },
        { t: "add al, 48", non: "<code>al</code>, c'est ce qu'il reste à découper. En y ajoutant sans cesse, tu n'en verras jamais le bout." },
        { t: "mov dl, 48", non: "48 tout court, c'est le dessin du zéro. Tu auras six zéros. C'est régulier." }
      ],
      preuve: { lang: "asm", dans: ["section .bss", "ardoise resb 32", "section .text", "lea r9, [ardoise + 31]", "mov rax, 109572", "mov r10, 10", "@", "mov rsi, r9", "lea rdx, [ardoise + 31]", "sub rdx, r9", "mov rax, 1", "mov rdi, 1", "syscall", "mov rax, 60", "xor rdi, rdi", "syscall"], sortie: "109572" },
      indices: [
        "Le reste est dans <code>rdx</code>. Son petit bout s'appelle <code>dl</code>.",
        "Jeudi, pour aller du dessin à la valeur, on retirait 48.",
        "Aujourd'hui, on fait le contraire."
      ],
      reussite: "109572, bien droit, dans le bon ordre. Il a fallu l'écrire par la fin. « Comme beaucoup de choses », dit Mme Douzaine.",
      trouve: "<code>add dl, 48</code> : de la valeur au dessin. Et l'on écrit en partant de la fin."
    },
    {
      type: "toucher",
      recit: "« Et s'il n'y a rien à compter ? demandes-tu. Zéro ? — Ça n'est jamais arrivé », répond Mme Douzaine. Tu essaies quand même. La machine regarde le nombre, et elle sort tout de suite de la boucle.",
      demande: "Qu'est-ce qui s'écrit entre les deux crochets ?",
      montre: ["    mov rax, 0", ".boucle:", "    test rax, rax", "    jz .ecrire             ; plus rien à découper", "    xor rdx, rdx", "    div r10", "    add dl, 48", "    dec r9", "    mov [r9], dl", "    jmp .boucle", ".ecrire:"],
      choix: [
        { t: "<code>[]</code>", oui: true },
        { t: "<code>[0]</code>", non: "Pour cela, il faudrait passer au moins une fois dans la boucle." },
        { t: "<code>[48]</code>", non: "48, c'est le numéro du dessin. Et personne n'en a écrit, de dessin." }
      ],
      preuve: { lang: "asm", dans: ["section .bss", "ardoise resb 32", "section .text", "lea r9, [ardoise + 30]", "mov byte [ardoise + 30], 93", "mov r10, 10", "@", "dec r9", "mov byte [r9], 91", "mov rsi, r9", "lea rdx, [ardoise + 31]", "sub rdx, r9", "mov rax, 1", "mov rdi, 1", "syscall", "mov rax, 60", "xor rdi, rdi", "syscall"], sortie: "[]" },
      indices: [
        "Quand entre-t-on dans la boucle ? Quand il reste quelque chose à découper.",
        "Zéro : il ne reste rien, avant même d'avoir commencé.",
        "Combien de chiffres a-t-on écrits ?"
      ],
      reussite: "Un tableau vide. Zéro, ou en panne ? On ne saurait pas. Tu ajoutes une ligne, rien que pour lui. « Tout ça pour un nombre qui n'arrive jamais », soupire Mme Douzaine.",
      trouve: "Zéro ne passe pas dans la boucle : son <code>'0'</code> s'écrit à part."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste à écrire la boucle pour de bon. Le nombre est dans <code>rax</code>, dix dans <code>r10</code>, et <code>r9</code> montre le bout de l'ardoise, juste après la dernière case.",
      demande: "En cinq lignes : prépare la division, divise, fais du reste un dessin, recule d'une case, et écris-le.",
      montre: [".boucle:", "    @", "    test rax, rax", "    jnz .boucle"],
      reponses: ["xor rdx, rdx\ndiv r10\nadd dl, 48\ndec r9\nmov [r9], dl", "xor rdx, rdx\ndiv r10\ndec r9\nadd dl, 48\nmov [r9], dl", "xor edx, edx\ndiv r10\nadd dl, 48\ndec r9\nmov [r9], dl", "xor rdx, rdx\ndiv r10\nadd rdx, 48\ndec r9\nmov [r9], dl", "xor rdx, rdx\ndiv r10\nadd dl, 48\ndec r9\nmov byte [r9], dl"],
      faux: [
        { t: "div r10\nadd dl, 48\ndec r9\nmov [r9], dl", non: "Au deuxième tour, <code>rdx</code> contient encore le dessin d'avant. On divise alors un nombre monstrueux." },
        { t: "xor rdx, rdx\ndiv r10\nadd dl, 48\nmov [r9], dl\ndec r9", non: "Tu écris avant de reculer : le premier chiffre tombe à côté de l'ardoise." },
        { t: "xor rdx, rdx\ndiv r10\ndec r9\nmov [r9], dl", non: "Tu écris de vrais chiffres. Sur le tableau, personne n'en verra aucun." }
      ],
      preuve: { lang: "asm", dans: ["section .bss", "ardoise resb 32", "section .text", "lea r9, [ardoise + 31]", "mov rax, 109572", "mov r10, 10", "@", "mov rsi, r9", "lea rdx, [ardoise + 31]", "sub rdx, r9", "mov rax, 1", "mov rdi, 1", "syscall", "mov rax, 60", "xor rdi, rdi", "syscall"], sortie: "109572" },
      indices: [
        "<code>div</code> divise deux registres collés, <code>rdx</code> et <code>rax</code>. Que doit contenir le premier ?",
        "Le reste est dans <code>dl</code> : on le change en dessin, puis on recule, puis on le pose.",
        "On vide <code>rdx</code>, on divise par <code>r10</code>, on ajoute 48, <code>r9</code> recule, et l'on range <code>dl</code> à l'adresse <code>r9</code>."
      ],
      reussite: "Cent neuf mille cinq cent soixante-douze pierres. La carrière, les remparts, la tour, l'école, la bibliothèque. « Et elles sont où ? » demande Tison. Personne n'avait jamais posé la question."
    }
  ],
  fin: "Minuit. Tison noue une corde. Vous descendez le long de la falaise, dans le blanc. On ne voit plus ses propres pieds. Toc. Toc. Tout près, maintenant. Soudain, sous le pied, quelque chose de plat. Une pierre. Puis une autre. Et, des deux côtés, le vide.",
  acquis: "Tu sais changer un nombre en texte, chiffre après chiffre, en commençant par la fin.",
  suite: "C'est un pont. Il traverse tout le brouillard, droit vers la ville. Tison lève la lanterne. Une marche de l'école. Un bout de rempart. Le nez du roi. « Ce sont <em>nos</em> pierres », dit-il. Au milieu, il en manque une. Et de l'autre côté du trou, quelqu'un sifflote."
};
