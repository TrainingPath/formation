/* Leçon 20 — « Pendant qu'Enclume tombe », épisode 20 : un programme complet, avec printf, un tableau, une boucle et les bons registres.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "Une seule feuille",
  decor: "plongeon-2",
  avant: "La manœuvre 47 est traduite, et elle est courte. Rebours tient l'aile gauche, Tison et toi la droite. Deux secondes avant le sol : il faut tout mettre dans un seul programme.",
  debut: "Deux secondes, donc deux heures. Sur la feuille, il y aura tout : l'annonce aux voyageurs, le tableau des quatre poussées, la boucle qui les additionne, et le total, à dire aux deux cabines. Rebours taille sa plume. Tison relit son annonce à voix haute. Il a mis des remerciements.",
  but: "Assemble le programme de la manœuvre 47.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Le total doit traverser les annonces sans une égratignure. Or, quand on appelle une fonction, elle a le droit d'écraser tous les tiroirs qui sont à tout le monde.",
      demande: "Dans quel tiroir le retrouvera-t-on après l'appel ?",
      montre: ["  mov @, 40", "  call annonce"],
      choix: [
        { t: "rcx", non: "Celui-là est à tout le monde. <code>printf</code> s'en sert sans demander." },
        { t: "rsi", non: "C'est un tiroir d'argument : le premier à être écrasé." },
        { t: "r12", oui: true },
        { t: "r8", non: "Lui aussi sert aux arguments. Rien n'oblige à le rendre." }
      ],
      preuve: { lang: "asm", sortie: "40", dans: ["mov r12, 0", "@", "mov rax, rcx", "add rax, rsi", "add rax, r8", "add rax, r12", "jmp montrer", "annonce:", "mov rax, 0", "mov rcx, 0", "mov rdx, 0", "mov rsi, 0", "mov rdi, 0", "mov r8, 0", "mov r9, 0", "ret"] },
      indices: [
        "Souviens-toi de la règle de politesse.",
        "Certains tiroirs doivent être rendus comme on les a trouvés.",
        "<code>rbx</code>, <code>rbp</code>, et quatre autres, tout en bas du meuble."
      ],
      reussite: "Tout en bas du meuble, à gauche. Rebours y avait déjà collé une étiquette : « Fragile ».",
      trouve: "Ce qui doit survivre à un appel va dans <code>rbx</code> ou <code>r12</code> à <code>r15</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Voici la feuille entière. Chacun la relit une fois, en silence. Même Tison.",
      demande: "Qu'affiche-t-elle, en deux lignes ?",
      montre: ["section .data", "  titre db \"Manoeuvre 47\", 10, 0", "  fmt db \"Poussee totale : %d\", 10, 0", "  poussees dq 12, 9, 14, 5", "section .text", "  global main", "  extern printf", "main:", "  push rbp", "  push rbx", "  push r12", "  lea rdi, [titre]", "  xor eax, eax", "  call printf", "  xor r12, r12", "  xor rbx, rbx", "  mov rcx, 4", "tour:", "  add r12, [poussees + rbx*8]", "  inc rbx", "  dec rcx", "  jnz tour", "  lea rdi, [fmt]", "  mov rsi, r12", "  xor eax, eax", "  call printf", "  pop r12", "  pop rbx", "  pop rbp", "  xor eax, eax", "  ret"],
      reponses: ["Manoeuvre 47\nPoussee totale : 40"],
      faux: [
        { t: "Manoeuvre 47\nPoussee totale : 48", non: "L'index avance à chaque tour : les quatre poussées sont différentes." },
        { t: "Poussee totale : 40", non: "Il y a deux appels à <code>printf</code>. Le premier affiche le titre." },
        { t: "Manoeuvre 47\nPoussee totale : %d", non: "Le trou est bouché par le deuxième argument." },
        { t: "Manoeuvre 47\nPoussee totale : 5", non: "C'est la dernière poussée. La boucle les additionne toutes." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Deux appels à <code>printf</code>, deux lignes.",
        "Entre les deux, une boucle additionne dans <code>r12</code>.",
        "12, 21, 35, et la dernière."
      ],
      reussite: "Quarante de poussée, pour quarante pas de retard. Le compte est bon. C'est la première fois de la journée.",
      trouve: "Un programme complet : protéger, annoncer, calculer, annoncer, rendre."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison recopie la boucle au propre, pour l'aile gauche. Il la trouve plus jolie avec une ligne de moins. Encore.",
      demande: "Quelle poussée totale son aile recevrait-elle ?",
      montre: ["section .data", "  poussees dq 12, 9, 14, 5", "section .text", "  xor rax, rax", "  xor rbx, rbx", "  mov rcx, 4", "tour:", "  add rax, [poussees + rbx*8]", "  dec rcx", "  jnz tour"],
      reponses: ["48"],
      faux: [
        { t: "40", non: "Cherche la ligne qui fait avancer l'index. Il n'y en a plus." },
        { t: "12", non: "Le compteur, lui, fonctionne : il y a bien quatre tours." },
        { t: "0", non: "À chaque tour, il ajoute quelque chose. Toujours la même chose." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Quelle ligne manque ?",
        "Sans elle, <code>rbx</code> reste à zéro.",
        "Quatre fois la même case."
      ],
      reussite: "« Quatre fois la première poussée, dit Rebours. On aurait tourné comme une toupie. » Tison remet la ligne. Il l'écrit un peu plus gros que les autres.",
      trouve: "Le compteur et l'index sont deux choses : l'un finit la boucle, l'autre choisit la case."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La feuille de l'aile droite est pour toi. Rebours écrit la sienne en même temps, de l'autre côté du meuble. On n'entend plus que les plumes.",
      demande: "Écris le corps de la boucle, en quatre lignes : ajoute la case <code>rbx</code> à <code>r12</code>, puis avance, compte, recommence.",
      montre: ["section .data", "  poussees dq 12, 9, 14, 5", "section .text", "  xor r12, r12", "  xor rbx, rbx", "  mov rcx, 4", "tour:", "  @"],
      reponses: [
        "add r12, [poussees + rbx*8]\ninc rbx\ndec rcx\njnz tour",
        "add r12, [poussees + rbx*8]\ninc rbx\nloop tour"
      ],
      faux: [
        { t: "add r12, [poussees + rbx*8]\ndec rcx\ninc rbx\njnz tour", non: "Le saut regarde la dernière opération. Là, il regarde l'index, pas le compteur." },
        { t: "add r12, [poussees + rbx]\ninc rbx\ndec rcx\njnz tour", non: "Un octet par tour : tu lis à cheval sur les cases. Il manque l'échelle." },
        { t: "add r12, [poussees + rbx*8]\ndec rcx\njnz tour", non: "C'est la version de Tison." },
        { t: "mov r12, [poussees + rbx*8]\ninc rbx\ndec rcx\njnz tour", non: "Tu remplaces le total à chaque tour. Il faut l'augmenter." }
      ],
      preuve: { lang: "asm", sortie: "40", affiche: true, dans: ["@", "mov rax, r12"] },
      indices: [
        "Lire et ajouter se font en une seule ligne.",
        "L'index monte, puis le compteur descend.",
        "Le saut vient juste après le compteur."
      ],
      reussite: "Les deux feuilles sont prêtes à la même seconde. Tu regardes celle de Rebours, il regarde la tienne. Pas un mot de pareil. Et rien de différent."
    }
  ],
  fin: "« Mesdames et messieurs, tonne Enclume avec les mots de Tison, nous allons très légèrement remonter. » Sur son dos, deux cent quatorze bouches se referment. Le chapeau du monsieur du troisième banc est à deux bras de sa tête. Vous prenez vos places. L'horloge n'a plus qu'un seul trait.",
  acquis: "Tu sais assembler un programme complet : annonces, tableau, boucle, registres bien choisis.",
  suite: "Une seconde. Trois ordres, au même instant, dans trois écritures : l'aile droite, l'aile gauche, et deux ailes vertes, toutes petites, que personne n'a jamais appelées. Si l'un des trois est en retard… Rebours commence à compter. À l'envers, évidemment."
};
