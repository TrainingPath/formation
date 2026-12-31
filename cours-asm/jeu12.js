/* Leçon 12 — « Pendant qu'Enclume tombe », épisode 12 : les tableaux, [base + index*taille], la somme, la recherche.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "Trois kilos",
  decor: "rayons-10",
  avant: "L'Autre mettait ses nombres à l'abri : à l'abri de toi. Tison commence à se demander qui sabote qui. Et l'on ne sait toujours pas où est le passager de trop.",
  debut: "Enclume note tout ce qui pèse sur son dos. Une case par place, dans l'ordre, sans un trou. Pas de nom, pas d'étiquette : une adresse de départ, et un numéro de case. Le premier numéro est zéro. « Évidemment », dit Tison, qui trouve cela absurde.",
  but: "Cherche qui manque à bord.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Voici les quatre dernières places, comme Enclume les sentait au départ. Illico va droit à la case numéro 2, d'un seul geste : l'adresse, plus le numéro fois huit.",
      demande: "Quel poids rapporte-t-il ?",
      montre: ["section .data", "  depart dq 61, 74, 3, 62", "section .text", "  mov rbx, 2", "  mov rax, [depart + rbx*8]"],
      reponses: ["3"],
      faux: [
        { t: "74", non: "Le premier numéro est zéro. Le numéro 2 est donc le troisième." },
        { t: "62", non: "Celui-là, c'est le numéro 3." },
        { t: "16", non: "C'est la distance, en octets. Il faut encore ouvrir la case." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "On numérote à partir de zéro.",
        "Deux fois huit octets : on saute deux cases.",
        "61 est au numéro 0."
      ],
      reussite: "Trois kilos, tout au bout, contre les bagages. Qui pèse trois kilos ? Un chat. Un gros pain. Tison n'aime pas la question, et vous comprenez pourquoi.",
      trouve: "<code>[depart + rbx*8]</code> : la case numéro <code>rbx</code>, en partant de zéro."
    },
    {
      type: "toucher", code: true,
      recit: "Sur l'étagère du dessous, les cases sont deux fois plus petites : <code>dd</code>. Tison y met quand même un 8, « parce que c'est un beau chiffre ».",
      demande: "Par combien faut-il multiplier le numéro de la case ?",
      montre: ["section .data", "  bancs dd 6, 5, 3, 4", "section .text", "  mov rbx, 3", "  mov eax, [bancs + rbx*@]"],
      choix: [
        { t: "8", non: "Illico atterrit bien plus loin que la dernière case. Il en rapporte un zéro et de la poussière." },
        { t: "1", non: "Il a ouvert au milieu d'une case, et lu deux moitiés de nombres." },
        { t: "2", non: "C'est la taille d'un <code>dw</code>." },
        { t: "4", oui: true }
      ],
      preuve: { lang: "asm", sortie: "4" },
      indices: [
        "L'échelle, c'est la taille d'une case, en octets.",
        "<code>db</code>, <code>dw</code>, <code>dd</code>, <code>dq</code> : elle double à chaque fois.",
        "<code>dq</code> en fait huit."
      ],
      reussite: "La bonne case, le bon nombre. Un cran d'erreur, et l'on lit n'importe quoi, sans que personne ne prévienne.",
      trouve: "L'échelle est la taille d'une case : 1, 2, 4 ou 8 octets."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Au départ, ces quatre places pesaient 200 kilos à elles toutes. Illico refait la somme, avec ce qu'Enclume sent <em>maintenant</em>.",
      demande: "Combien pèsent-elles, à présent ?",
      montre: ["section .data", "  present dq 61, 74, 0, 0", "section .text", "  xor rax, rax", "  xor rbx, rbx", "  mov rcx, 4", "somme:", "  add rax, [present + rbx*8]", "  inc rbx", "  dec rcx", "  jnz somme"],
      reponses: ["135"],
      faux: [
        { t: "200", non: "C'était au départ. Regarde les deux dernières cases." },
        { t: "61", non: "C'est après le premier tour. Il y en a quatre." },
        { t: "4", non: "C'est l'index, à la fin. Le total est dans <code>rax</code>." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Un tour par case : l'index avance, le compteur descend.",
        "61, puis 74, puis plus rien.",
        "Deux nombres à ajouter."
      ],
      reussite: "Il manque 65 kilos : un poids de 3, et un poids de 62. Ils n'ont pas changé de place. Ils ne se cachent pas dans la tête. Ils ne sont plus là.",
      trouve: "Pour tout parcourir : un index qui monte, un compteur qui descend."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Quelles places, exactement ? Illico va les ouvrir une par une, depuis le début, et s'arrêter à la première qui ne pèse plus rien.",
      demande: "En trois lignes : lis la case <code>rbx</code> dans <code>rax</code>, et si c'est zéro, saute à <code>trouve</code>.",
      montre: ["section .data", "  present dq 61, 74, 0, 0", "section .text", "  xor rbx, rbx", "cherche:", "  @", "  inc rbx", "  jmp cherche", "trouve:"],
      reponses: ["mov rax, [present + rbx*8]\ncmp rax, 0\nje trouve"],
      faux: [
        { t: "mov rax, [present + rbx]\ncmp rax, 0\nje trouve", non: "Tu avances d'un octet à la fois, et tu lis à cheval sur deux cases." },
        { t: "mov rax, [present + rbx*8]\ncmp rax, 0\njne trouve", non: "Tu t'arrêtes à la première place <em>occupée</em>." },
        { t: "mov rax, [present + rbx*8]\nje trouve", non: "Il saute selon une comparaison que personne n'a faite." },
        { t: "mov rax, present + rbx*8\ncmp rax, 0\nje trouve", non: "Sans crochets, on n'ouvre aucune case. Et Illico refuse d'écrire cela." }
      ],
      preuve: { lang: "asm", sortie: "2", affiche: true, dans: ["@", "mov rax, rbx"] },
      indices: [
        "Une ligne pour lire, une pour comparer, une pour sauter.",
        "L'adresse de départ, plus le numéro fois la taille d'une case.",
        "On saute quand c'est égal."
      ],
      reussite: "Case 2 : la petite caisse aux trois trous. Et juste après, case 3 : le siège de la pilote. Vides toutes les deux. Depuis la même seconde."
    }
  ],
  fin: "Une dragonne en plein vol, et deux places qui se vident au même instant. On ne descend pas d'Enclume entre deux arrêts. À moins de sauter. Ou de tomber. Vous vous regardez. Tison ne fume plus du tout. Chez lui, c'est mauvais signe.",
  acquis: "Tu sais parcourir un tableau, l'additionner, et y chercher quelque chose.",
  suite: "Sur l'étagère du bas, une étiquette penchée : <em>aile gauche</em>. C'est l'écriture de l'Autre. Il range là ses textes, lettre par lettre. Et il a oublié quelque chose, tout au bout. Un octet. Le plus petit de tous."
};
