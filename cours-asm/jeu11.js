/* Leçon 11 — « Pendant qu'Enclume tombe », épisode 11 : les registres à rendre intacts, la place locale, une fonction bien élevée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "La règle de politesse",
  decor: "pile-11",
  avant: "Derrière le mur, l'Autre a répondu « 4 » à la question « deux plus deux », dans les règles, et tout de suite. Et Illico boude : à l'en croire, c'est toi qui manques de politesse.",
  debut: "Au dos de la planchette, un règlement. « Certains tiroirs sont à tout le monde. Mais <code>rbx</code>, <code>rbp</code>, et <code>r12</code> à <code>r15</code> sont à qui t'appelle. Rends-les comme tu les as trouvés. » Vous le relisez deux fois. Puis vous repensez aux dix dernières heures.",
  but: "Apprends à laisser les tiroirs comme tu les as trouvés.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Mets-toi à la place de l'Autre. Il a un 19 auquel il tient, dans <code>rbx</code>. Il appelle <code>freiner</code>, la pièce que Tison et toi avez arrangée à votre façon.",
      demande: "Que retrouve-t-il à la place de son 19 ?",
      montre: ["  mov rbx, 19", "  call freiner", "  mov rax, rbx", "  jmp fin", "freiner:", "  mov rbx, 4", "  mov rax, 20", "  ret", "fin:"],
      reponses: ["4"],
      faux: [
        { t: "19", non: "Il l'espérait. Regarde ce que fait la pièce avec son tiroir." },
        { t: "20", non: "C'est la réponse de la pièce. Ensuite, il va relire son nombre à lui." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Il n'y a qu'un seul <code>rbx</code>, pour tout le monde.",
        "La pièce écrit dedans sans rien demander.",
        "Et personne ne remet le nombre d'avant."
      ],
      reussite: "Son 19 a disparu. Voilà pourquoi il l'avait posé au plafond, calé avec un mouchoir. Il le protégeait. De vous.",
      trouve: "<code>rbx</code>, <code>rbp</code>, <code>r12</code> à <code>r15</code> : à rendre comme on les a trouvés."
    },
    {
      type: "ordonner",
      recit: "La même pièce, en mieux élevée. On a le droit de se servir de <code>rbx</code>, à condition de le mettre au plafond en entrant, et de le reprendre en sortant.",
      demande: "Mets les lignes en ordre : la pièce rend <code>rdi</code> + 1, et <code>rbx</code> reste intact.",
      montre: ["suivant:", "@", "  ret"],
      morceaux: [
        "  push rbx",
        "  mov rbx, rdi",
        "  add rbx, 1",
        "  mov rax, rbx",
        "  pop rbx"
      ],
      preuve: { lang: "asm", sortie: "619", dans: ["mov rbx, 19", "mov rdi, 5", "call suivant", "imul rax, 100", "add rax, rbx", "jmp montrer", "@"] },
      indices: [
        "La première chose, en entrant : mettre à l'abri.",
        "La dernière, avant de partir : rendre.",
        "La réponse part dans <code>rax</code> pendant que <code>rbx</code> la contient encore."
      ],
      reussite: "Illico hoche la tête. C'est à peine un mouvement. De sa part, c'est une ovation.",
      trouve: "<code>push</code> en entrant, <code>pop</code> juste avant <code>ret</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Certaines pièces ont besoin d'un coin à elles. On descend <code>rsp</code> de 16 octets, et on y range ses affaires. <code>rbp</code>, lui, ne bouge pas : il sert de repère.",
      demande: "Que faut-il faire avant de rendre <code>rbp</code> ?",
      montre: ["piece:", "  push rbp", "  mov rbp, rsp", "  sub rsp, 16", "  mov [rbp - 8], rdi", "  mov rax, [rbp - 8]", "  @", "  pop rbp", "  ret"],
      choix: [
        { t: "sub rsp, 16", non: "Encore plus bas ? On voulait remonter." },
        { t: "add rsp, 16", oui: true },
        { t: "pop rax", non: "Cela ne remonte que de 8, et par-dessus la réponse." },
        { t: "mov rsp, 0", non: "La pile entière vient de s'évanouir. Avec l'adresse de retour." }
      ],
      preuve: { lang: "asm", sortie: "2107", dans: ["mov rbp, 7", "mov rdi, 21", "call piece", "imul rax, 100", "add rax, rbp", "jmp montrer", "@"] },
      indices: [
        "En entrant, on est descendu de 16.",
        "<code>pop</code> doit retrouver le <code>rbp</code> posé au début.",
        "On défait exactement ce qu'on a fait."
      ],
      reussite: "On rend le coin, on rend le repère, on éteint en partant. La pièce est comme neuve.",
      trouve: "Place locale : <code>sub rsp, 16</code> en entrant, <code>add rsp, 16</code> avant de partir."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Vous récrivez votre pièce de zéro. Elle doit appeler l'Autre, puis se rappeler ce qu'on lui avait donné. Mais <code>rdi</code> est à tout le monde : après l'appel, il aura changé.",
      demande: "Appelle <code>en_face</code>, ajoute <code>rdi</code> à sa réponse, reviens. Garde <code>rdi</code> dans <code>r12</code>, sans abîmer <code>r12</code>.",
      montre: ["piece:", "  @"],
      reponses: ["push r12\nmov r12, rdi\ncall en_face\nadd rax, r12\npop r12\nret"],
      faux: [
        { t: "mov r12, rdi\ncall en_face\nadd rax, r12\nret", non: "Le calcul est juste. Mais <code>r12</code> n'était pas à toi, et tu ne l'as pas rendu." },
        { t: "call en_face\nadd rax, rdi\nret", non: "Au retour de l'appel, <code>rdi</code> n'est plus celui qu'on t'a donné." },
        { t: "push r12\nmov r12, rdi\ncall en_face\nadd rax, r12\nret", non: "Il reste une assiette au-dessus de l'adresse de retour. Illico va la prendre pour argent comptant." },
        { t: "push r12\nmov r12, rdi\ncall en_face\npop r12\nadd rax, r12\nret", non: "Tu as rendu <code>r12</code> une ligne trop tôt : il ne contient déjà plus ta valeur." }
      ],
      preuve: { lang: "asm", sortie: "2519", dans: ["mov r12, 19", "mov rdi, 21", "call piece", "imul rax, 100", "add rax, r12", "jmp montrer", "en_face:", "mov rdi, 99", "mov rcx, 99", "mov rax, 4", "ret", "@"] },
      indices: [
        "Six lignes : mettre à l'abri, copier, appeler, ajouter, rendre, revenir.",
        "Ce qu'on met à l'abri, c'est l'ancien <code>r12</code>.",
        "On le rend juste avant de repartir."
      ],
      reussite: "La pièce est comme si personne n'y était entré. Derrière le mur, un silence. Puis, au plafond, l'assiette au mouchoir disparaît. Il l'a reprise. Il n'a plus peur pour elle."
    }
  ],
  fin: "« Attends, dit Tison. Si c'est lui, le saboteur, pourquoi est-ce que c'est toujours <em>nous</em> qui laissons les tiroirs en désordre ? » C'est la chose la plus désagréable qu'il ait jamais dite. Vous n'avez pas de réponse. Vous avez dix secondes.",
  acquis: "Tu sais écrire une fonction qui rend les registres comme elle les a trouvés.",
  suite: "Et le passager de trop ? Si ce n'est pas lui, derrière le mur, où est-il ? Enclume sent chaque poids posé sur son dos. Elle les range côte à côte, sans étiquette. Il faut connaître le numéro de la case, et compter à partir de zéro."
};
