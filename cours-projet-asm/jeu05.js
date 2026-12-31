/* Leçon 5 — « La guerre de midi », épisode 5 : le drapeau, le baisser, le dernier nombre perdu, le rattraper après la boucle.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La guerre de midi",
  titre: "Celui qui roule",
  decor: "midi-douze",
  decorFin: "midi-forges",
  avant: "Leurs boulets grossissent, nos pierres rapetissent. Et la machine jette tout ce qui n'est pas un chiffre : les signes de M. Tare, par exemple.",
  debut: "Vendredi, inspection. Toute la garnison est là. Ta machine va lire la liste d'un bout à l'autre, une seule fois, et dire combien de boulets, et combien de kilos. Mme Douzaine n'est pas inquiète. Elle a déjà écrit la réponse sur un papier, qu'elle a plié en deux.",
  but: "Compter les boulets, tous les boulets, sans en perdre un seul.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "La machine n'a que deux humeurs : <em>dans</em> un nombre, ou <em>entre</em> deux. Un petit drapeau, <code>r8</code>, s'en souvient. D'émotion, M. Tare a tapé quatre espaces entre les deux poids.",
      demande: "Combien de boulets compte-t-elle ?",
      montre: ["; liste : \"44    41 \"", ".sep:                      ; pas un chiffre", "    cmp r8, 0", "    je .suivant            ; drapeau baissé : rien à faire", "    add r12, r15", "    inc r14                ; un boulet de plus", "    xor r15, r15", "    xor r8, r8             ; on baisse le drapeau", ".suivant:"],
      reponses: ["2"],
      faux: [
        { t: "5", non: "Cinq espaces, oui. Mais au deuxième, le drapeau est déjà baissé." },
        { t: "4", non: "Elle ne compte pas les espaces. Elle compte les fois où un nombre se termine." },
        { t: "1", non: "Et le 41 ? Il y a une espace après lui aussi : il se termine." }
      ],
      preuve: { lang: "asm", dans: ["section .data", "liste db \"44    41 \"", "section .text", "xor r12, r12", "xor r14, r14", "xor r15, r15", "xor r8, r8", "xor rbx, rbx", ".parse:", "cmp rbx, 9", "jge .fin", "movzx rax, byte [liste + rbx]", "cmp al, 48", "jb .sep", "cmp al, 57", "ja .sep", "imul r15, r15, 10", "sub al, 48", "add r15, rax", "mov r8, 1", "jmp .suivant", "@", "inc rbx", "jmp .parse", ".fin:", "mov rax, r14"] },
      indices: [
        "Au premier espace, après 44 : le drapeau est levé. Un boulet.",
        "Et juste après, le drapeau est baissé. Que se passe-t-il aux trois autres ?",
        "On ne recompte qu'au bout du nombre suivant."
      ],
      reussite: "Les espaces glissent sur elle comme la pluie. M. Tare s'excuse quand même, auprès de chacun.",
      trouve: "On compte au moment où l'on passe d'un chiffre à un séparateur. Une fois par nombre."
    },
    {
      type: "toucher", code: true,
      recit: "Tison passe un coup de plumeau sur la machine, et efface une ligne. « Deux ! crie-t-elle. Trois ! Quatre ! Cinq ! » L'ennemi tire des espaces, maintenant.",
      demande: "Quelle ligne a disparu ?",
      montre: [".sep:", "    cmp r8, 0", "    je .suivant", "    add r12, r15", "    inc r14", "    xor r15, r15", "    @", ".suivant:"],
      choix: [
        { t: "xor r14, r14", non: "Le compte retomberait à zéro après chaque boulet." },
        { t: "mov r8, 1", non: "Il est déjà levé. C'est bien ce qu'on lui reproche." },
        { t: "xor r12, r12", non: "Les kilos n'y sont pour rien. C'est le compte qui s'emballe." },
        { t: "xor r8, r8", oui: true }
      ],
      preuve: { lang: "asm", dans: ["section .data", "liste db \"44    41 \"", "section .text", "xor r12, r12", "xor r14, r14", "xor r15, r15", "xor r8, r8", "xor rbx, rbx", ".parse:", "cmp rbx, 9", "jge .fin", "movzx rax, byte [liste + rbx]", "cmp al, 48", "jb .sep", "cmp al, 57", "ja .sep", "imul r15, r15, 10", "sub al, 48", "add r15, rax", "mov r8, 1", "jmp .suivant", "@", "inc rbx", "jmp .parse", ".fin:", "imul rax, r14, 1000", "add rax, r12"], sortie: "2085" },
      indices: [
        "Chaque espace compte pour un boulet. Pourquoi croit-elle qu'un nombre vient de finir ?",
        "Le drapeau est resté levé.",
        "Le baisser, c'est y mettre zéro."
      ],
      reussite: "Elle se calme. On confisque le plumeau.",
      trouve: "Un nombre fini : on vide <code>r15</code>, et on baisse le drapeau."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La vraie liste, enfin. « Douze », dit la machine. Mme Douzaine déplie son papier : douze. On applaudit. Toi, tu regardes la fin de la liste. M. Tare ne gâche jamais le papier : après le dernier poids, il s'arrête net.",
      demande: "En voici une petite, écrite comme la sienne. Combien de boulets la machine compte-t-elle ?",
      montre: ["; liste : \"44 41 47\", et c'est tout", ".parse:", "    cmp rbx, r13", "    jge .fin               ; plus d'octets : on sort", "    movzx rax, byte [liste + rbx]", "    call regarder          ; un chiffre, ou un séparateur", "    inc rbx", "    jmp .parse", ".fin:"],
      reponses: ["2"],
      faux: [
        { t: "3", non: "Il y en a trois, c'est vrai. Mais qu'est-ce qui la décide à compter ?" },
        { t: "0", non: "Après 44, une espace. Elle a compté celui-là." }
      ],
      preuve: { lang: "asm", dans: ["section .data", "liste db \"44 41 47\"", "section .text", "mov r13, 8", "xor r12, r12", "xor r14, r14", "xor r15, r15", "xor r8, r8", "xor rbx, rbx", "@", "mov rax, r14", "jmp montrer", "regarder:", "cmp al, 48", "jb .sep", "cmp al, 57", "ja .sep", "imul r15, r15, 10", "sub al, 48", "add r15, rax", "mov r8, 1", "ret", ".sep:", "cmp r8, 0", "je .suivant", "add r12, r15", "inc r14", "xor r15, r15", "xor r8, r8", ".suivant:", "ret"] },
      indices: [
        "Elle compte un boulet quand elle voit ce qui le <em>suit</em>.",
        "Après 44, une espace. Après 41, une espace. Et après 47 ?",
        "La liste s'arrête, et la machine avec."
      ],
      reussite: "Il en manque un. Tu regardes la machine. Tu regardes le papier de Mme Douzaine. Ils se trompent tous les deux, et exactement de la même façon. C'est rare.",
      trouve: "Rien ne suit le dernier nombre : la boucle s'arrête avant de le compter."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le dernier boulet est là, entier, dans <code>r15</code>. Le drapeau est encore levé. Il attend, bien sagement, qu'on s'occupe de lui.",
      demande: "Après la boucle, en quatre lignes : si le drapeau est baissé, saute à <code>.rapport</code> ; sinon, ajoute ce poids aux autres, et compte-le.",
      montre: ["; r12 : les kilos", "; r14 : les boulets", "; r15 : le nombre en cours", "; r8  : le drapeau", ".fin:", "    @", ".rapport:"],
      reponses: ["cmp r8, 0\nje .rapport\nadd r12, r15\ninc r14", "cmp r8, 0\nje .rapport\ninc r14\nadd r12, r15", "test r8, r8\nje .rapport\nadd r12, r15\ninc r14"],
      faux: [
        { t: "add r12, r15\ninc r14", non: "Et si la liste finit proprement ? Tu comptes alors un boulet de zéro kilo." },
        { t: "cmp r8, 0\nje .rapport\nadd r12, r15", non: "Tu as pris ses kilos, et tu ne l'as pas compté." },
        { t: "cmp r8, 1\nje .rapport\nadd r12, r15\ninc r14", non: "À l'envers : drapeau levé, tu passes ton chemin. C'est justement lui qui attend." }
      ],
      preuve: { lang: "asm", dans: ["section .text", "jmp debut", "apres:", "@", "ret", "debut:", "mov r12, 524", "mov r14, 12", "mov r15, 48", "mov r8, 1", "call apres", "imul r9, r14, 1000", "add r9, r12", "imul r9, r9, 100000", "mov r12, 572", "mov r14, 13", "xor r15, r15", "xor r8, r8", "call apres", "imul rax, r14, 1000", "add rax, r12", "add rax, r9"], sortie: "1357213572" },
      indices: [
        "D'abord la question : y a-t-il un nombre en route ? C'est le drapeau qui le sait.",
        "S'il est baissé, on saute. Sinon, on fait ce qu'on aurait fait devant un séparateur.",
        "Une addition sur <code>r12</code>, et un de plus pour <code>r14</code>."
      ],
      reussite: "« Treize », dit la machine. Silence. On recompte à la main, sur la place. Treize. « Ah, dit Mme Douzaine, toute rouge. Celui-là. Il roule toujours un peu. Je ne le compte pas : ça fait désordre. »"
    }
  ],
  fin: "On ressort les vieux registres. Dans la marge, chaque jour, une petite croix au crayon : un de plus, un de plus, un de plus. Depuis trois cents ans. « Quelle armée compte par treize ? » demande la générale. Tison fronce le museau. Il sait. Il l'a sur le bout de la langue.",
  acquis: "Tu sais compter et additionner en un seul passage, sans oublier le dernier.",
  suite: "Tu ne dors pas. À trois heures du matin, en face, le brouillard devient tout rouge. « Leurs forges, bâille la sentinelle. À trois heures, chaque nuit, ils fondent les boulets du lendemain. » Tu regardes longtemps la lueur. Qui se lève, à trois heures du matin ?"
};
