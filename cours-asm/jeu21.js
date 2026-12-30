/* Leçon 21 — « Pendant qu'Enclume tombe », épisode 21 et dernier : tout le cours, dans trois écritures, et un code de sortie.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "Le dernier trait de l'horloge",
  decor: "plongeon-1",
  decorFin: "ras-toits",
  avant: "Rebours à gauche, Tison et toi à droite. Dehors, la capitaine Aplomb tend la main vers Puce, le tout petit dragon, sans pouvoir l'atteindre. Il reste une seconde.",
  debut: "Une seconde, une heure. Enclume a rattrapé ses quarante pas : elle est à leur hauteur, puis juste dessous. Au-dessus d'elle, la capitaine et Puce. Au-dessous, des toits, des cheminées, du linge qui sèche. Personne ne respire. Rebours compte à voix haute.",
  but: "Donne les trois derniers ordres, et termine proprement.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "La capitaine n'a plus le temps de crier. Elle montre trois doigts, puis dessine un carré dans l'air. Rebours a compris. Il écrit à toute vitesse, et à l'endroit.",
      demande: "À combien de pas des toits faut-il ouvrir ?",
      montre: ["  mov rcx, 3", "  xor rax, rax", "encore:", "  push rcx", "  mov rdi, rcx", "  call carre", "  pop rcx", "  dec rcx", "  jnz encore", "  jmp fin", "carre:", "  imul rdi, rdi", "  add rax, rdi", "  ret", "fin:"],
      reponses: ["14"],
      faux: [
        { t: "9", non: "C'est le premier tour. Le compteur n'est pas encore à zéro." },
        { t: "6", non: "La pièce ne rend pas le nombre : elle ajoute son <em>carré</em>." },
        { t: "36", non: "Le carré de chacun, puis la somme. Pas l'inverse." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Trois tours : <code>rcx</code> vaut 3, puis 2, puis 1.",
        "À chaque tour, <code>carre</code> ajoute <code>rdi</code> fois <code>rdi</code>.",
        "Neuf, plus quatre, plus un."
      ],
      reussite: "La pile, la boucle, l'appel, tout y est, et tu l'as lu d'une traite. Vingt et une heures plus tôt, c'étaient des gribouillis.",
      trouve: "Ouvrir à 14 pas des toits."
    },
    {
      type: "ecrire", comme: "code",
      recit: "L'aile droite. Dans <code>rax</code>, la distance, qui fond. On retire un pas, on regarde, et on recommence tant qu'on est trop haut.",
      demande: "En trois lignes : retire 1 à <code>rax</code>, et retourne à <code>attends</code> tant qu'il est plus grand que 14.",
      montre: ["attends:", "  @", "  call aile_droite"],
      reponses: ["dec rax\ncmp rax, 14\njg attends"],
      faux: [
        { t: "cmp rax, 14\ndec rax\njg attends", non: "Le saut doit suivre la comparaison. Là, il regarde ce que <code>dec</code> a laissé." },
        { t: "dec rax\ncmp rax, 14\njl attends", non: "Tu recommences quand on est trop bas. Il serait bien tard." },
        { t: "dec rax\ncmp rax, 14\njne attends", marche: true, non: "Cela tombe juste si l'on passe pile par 14. Et si un courant d'air en saute un ?" },
        { t: "dec rax\njg attends", non: "Tu descends jusqu'à zéro. Zéro, ce sont les toits." }
      ],
      preuve: { lang: "asm", sortie: "14", dans: ["mov rax, 40", "@", "jmp montrer", "aile_droite:", "ret"] },
      indices: [
        "Une ligne pour descendre, une pour comparer, une pour remonter.",
        "La comparaison juste avant le saut.",
        "Plus grand : <em>greater</em>."
      ],
      reussite: "L'ordre est posé. L'aile droite se tend, sans s'ouvrir encore. De l'autre côté du meuble, une plume court.",
      trouve: "Aile droite : prête."
    },
    {
      type: "toucher", code: true,
      recit: "L'aile gauche, maintenant. Rebours a la même boucle que toi. Il hésite sur une ligne : sa main tremble. « Dites-moi que c'est la bonne. »",
      demande: "Laquelle compare <code>%rax</code> à 14, dans son écriture ?",
      montre: ["attends:", "  decq %rax", "  @", "  jg attends"],
      choix: [
        { t: "cmpq $14, %rax", oui: true },
        { t: "cmpq %rax, $14", non: "Un nombre écrit en dur ne va pas à droite. L'assembleur refuse." },
        { t: "cmpq 14, %rax", non: "Sans <code>$</code>, il va lire la boîte numéro 14. Elle n'existe pas." },
        { t: "movq $14, %rax", non: "Là, il ne compare plus : il efface la distance." }
      ],
      preuve: { lang: "att", sortie: "14", dans: ["movq $40, %rax", "@"] },
      indices: [
        "Chez lui, la valeur vient d'abord.",
        "Un nombre porte un signe, un tiroir en porte un autre.",
        "C'est <code>cmp rax, 14</code>, retourné."
      ],
      reussite: "« Merci », dit Rebours. Puis, après une seconde de réflexion : « Bonjour. » Les deux grandes ailes sont prêtes.",
      trouve: "Aile gauche : prête."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et Puce. Il pédale toujours, les yeux fermés. Le petit manuel est ouvert devant vous. <code>bl</code>, chez lui, c'est appeler : on saute, et on retient d'où l'on vient.",
      demande: "En ARM64, deux lignes : mets 2 dans <code>x0</code>, puis appelle <code>deploie</code>.",
      reponses: ["mov x0, 2\nbl deploie"],
      faux: [
        { t: "mov rdi, 2\ncall deploie", non: "C'est la langue d'Enclume. Il ne l'a jamais comprise, et ce n'est pas faute d'avoir essayé." },
        { t: "mov x0, 2\ncall deploie", non: "Le bon tiroir. Mais <code>call</code> n'existe pas dans sa tête." },
        { t: "mov x0, 2\nb deploie", non: "Il ouvrirait les ailes sans savoir où revenir. <code>b</code> saute, et oublie." },
        { t: "bl deploie\nmov x0, 2", non: "La valeur d'abord, l'appel ensuite." }
      ],
      preuve: { lang: "arm64", sortie: "42", dans: ["@", "b montrer", "deploie:", "add x0, x0, 40", "ret"] },
      indices: [
        "Le même petit mot que partout pour copier.",
        "La destination à gauche, sans aucun signe.",
        "<em>Branch with link</em>, puis le nom."
      ],
      reussite: "Deux petits yeux s'ouvrent. C'est la première fois qu'on lui parle dans sa langue. Deux ailes vertes claquent comme un parapluie. Il freine. Une main gantée se referme sur lui.",
      trouve: "Puce : ailes ouvertes."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Maintenant. Les deux grandes ailes s'ouvrent <em>ensemble</em>. Tout pèse dix fois son poids. Quelque chose racle, quelque chose claque, quelque chose s'envole. Et puis plus rien. Du vent, bien rangé.",
      demande: "Termine le programme, en trois lignes. Choisis bien le code.",
      montre: ["section .text", "  global _start", "_start:", "  @"],
      reponses: ["mov rax, 60\nmov rdi, 0\nsyscall"],
      faux: [
        { t: "mov rax, 60\nmov rdi, 47\nsyscall", non: "Ce code-là voulait dire que tout restait à faire." },
        { t: "mov rax, 60\nmov rdi, 1\nsyscall", non: "Autre chose que zéro, c'est pour quand cela s'est mal passé. Regarde dehors." },
        { t: "mov rax, 0\nmov rdi, 60\nsyscall", non: "Les deux tiroirs sont inversés. L'émotion, sans doute." },
        { t: "mov rax, 60\nmov rdi, 0", non: "Il ne reste plus qu'à sonner." }
      ],
      preuve: { lang: "asm", sortie: "0", options: { code: true } },
      indices: [
        "Les trois mêmes lignes qu'au tout début.",
        "Le numéro du service, puis ce qu'on dit en partant.",
        "Quel est le code de ceux pour qui tout s'est bien passé ?"
      ],
      reussite: "La feuille passe par la fente. Le tampon claque. Elle ressort. « C'est vous qui le dites » est barré. Dessous, d'une main toute ronde : « Je confirme. »"
    }
  ],
  fin: "Enclume rase Plancher-des-Vaches, une culotte étendue sur une corne. Un chapeau retombe sur la tête du troisième banc. Dans la cabine, Illico ôte sa casquette, et sa voix devient immense. C'est elle. C'était elle depuis le début, qui obéissait, même à vos bêtises. « Ça tombait bien », dit Enclume.",
  acquis: "Tu as fini le cours : registres, mémoire, sauts, pile, appels, et trois écritures pour une même idée.",
  suite: "Le livre est fini. Deux cent quatorze billets, deux cent quinze voyageurs, zéro perdu. Rebours a eu vingt sur vingt. Puce a essayé la couronne de Tison : elle lui va très bien. Tison dit que non. Enclume repart ce soir, et Tison demande s'il n'y aurait pas un bateau."
};
