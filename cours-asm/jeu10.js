/* Leçon 10 — « Pendant qu'Enclume tombe », épisode 10 : call et ret, l'adresse de retour, la convention d'appel.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "Une question à travers le mur",
  decor: "cabine-12-ombre",
  avant: "Sur la pile, l'Autre a laissé une assiette à lui, bien essuyée, calée avec un mouchoir. Un saboteur qui met ses affaires à l'abri : Tison trouve cela louche.",
  debut: "Une fonction, c'est une pièce avec un nom sur la porte. On dépose ses valeurs dans les bons tiroirs, on appelle, et la réponse revient dans <code>rax</code>. Sur la planchette, un nom écrit de la main de la pilote : <code>freiner</code>. Et un autre, d'une écriture penchée : <code>en_face</code>.",
  but: "Pose une question à la personne qui est derrière le mur.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "On commence par la pièce connue. Avant d'y entrer, Illico note sur une assiette la ligne où il devra revenir. Puis il y va.",
      demande: "Que vaut <code>rax</code> à la fin ?",
      montre: ["  mov rdi, 5", "  mov rsi, 4", "  call freiner", "  add rax, 1", "  jmp fin", "freiner:", "  mov rax, rdi", "  imul rax, rsi", "  ret", "fin:"],
      reponses: ["21"],
      faux: [
        { t: "20", non: "C'est ce que rend <code>freiner</code>. Au retour, il reste une ligne à faire." },
        { t: "9", non: "Dans la pièce, on multiplie." },
        { t: "10", non: "Il y a bien deux valeurs, et une multiplication entre elles." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Suis Illico : il saute à <code>freiner</code>, et <code>ret</code> le ramène.",
        "Il revient juste après le <code>call</code>.",
        "Cinq fois quatre, puis encore un petit quelque chose."
      ],
      reussite: "Il entre, il calcule, il reprend son assiette, et il revient pile au bon endroit. « Fait. »",
      trouve: "<code>call</code> pose l'adresse de retour sur la pile. <code>ret</code> la reprend, et y saute."
    },
    {
      type: "toucher",
      recit: "Dans la pièce, Tison a voulu mettre une valeur à l'abri. Il a posé son assiette par-dessus celle d'Illico. Et il l'y a laissée.",
      demande: "Où Illico revient-il ?",
      montre: ["  mov rdi, 5", "  call freiner", "  jmp fin", "freiner:", "  push rdi", "  mov rax, 20", "  ret", "fin:"],
      choix: [
        { t: "Juste après le <code>call</code>, comme d'habitude", non: "Son adresse est toujours là, mais une autre assiette est posée devant." },
        { t: "Au début du programme", non: "Rien ne l'y envoie. Il va où dit la dernière assiette." },
        { t: "À l'adresse 5, qui n'existe pas", oui: true }
      ],
      preuve: { lang: "asm", sortie: "", exception: "Segmentation fault" },
      indices: [
        "<code>ret</code> prend la dernière assiette posée.",
        "Il est persuadé que c'est une adresse.",
        "Que contenait <code>rdi</code> ?"
      ],
      reussite: "Il a lu 5, il est allé au 5, et il n'y avait pas de 5. Vous le repêchez par les bretelles. Tison range son assiette.",
      trouve: "Avant <code>ret</code>, la pile doit être comme on l'a trouvée en entrant."
    },
    {
      type: "toucher", code: true,
      recit: "Six valeurs, au plus, passent par les tiroirs, et toujours dans le même ordre. Illico le connaît par cœur. Tison connaît les deux premiers.",
      demande: "Dans quel tiroir va la troisième valeur ?",
      montre: ["mov rdi, 1", "mov rsi, 2", "mov @, 3", "call en_face"],
      choix: [
        { t: "rcx", non: "Presque : celui-là est le quatrième." },
        { t: "rax", non: "C'est par là que revient la réponse." },
        { t: "rdx", oui: true },
        { t: "rbx", non: "Celui-là n'est pas dans la liste. Il appartient à l'appelant." }
      ],
      preuve: { lang: "asm", sortie: "123", dans: ["@", "jmp montrer", "en_face:", "mov rax, rdi", "imul rax, 10", "add rax, rsi", "imul rax, 10", "add rax, rdx", "ret"] },
      indices: [
        "C'est le même tiroir que pour la longueur, quand Enclume parlait.",
        "La liste : <code>rdi</code>, <code>rsi</code>, et ensuite…",
        "<code>d</code> pour <em>data</em>, si cela t'aide."
      ],
      reussite: "Un, deux, trois : chacun à sa place. Si tout le monde suit le même ordre, on peut se parler sans jamais s'être vus.",
      trouve: "Arguments : <code>rdi</code>, <code>rsi</code>, <code>rdx</code>, <code>rcx</code>, <code>r8</code>, <code>r9</code>. Réponse : <code>rax</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Que demander à quelqu'un qu'on ne voit pas ? Quelque chose de très simple. S'il répond n'importe quoi, c'est un monstre. « Deux plus deux », décide Tison.",
      demande: "Donne 2 et 2 à <code>en_face</code>, puis appelle.",
      montre: ["  @", "  ; la réponse sera dans rax"],
      reponses: ["mov rdi, 2\nmov rsi, 2\ncall en_face"],
      faux: [
        { t: "mov rax, 2\nmov rbx, 2\ncall en_face", non: "Il cherchera ses deux valeurs dans <code>rdi</code> et <code>rsi</code>. Il ne trouvera rien." },
        { t: "call en_face\nmov rdi, 2\nmov rsi, 2", non: "Il est parti les mains vides. On remplit avant d'appeler." },
        { t: "mov rdi, 2\nmov rsi, 2\njmp en_face", non: "En sautant, personne n'a noté d'où l'on partait. Illico ne reviendra pas." },
        { t: "mov rdi, 2\nmov rsi, 2", non: "Les tiroirs sont prêts. Il ne reste qu'à appeler." }
      ],
      preuve: { lang: "asm", sortie: "4", affiche: true, dans: ["@", "jmp montrer", "en_face:", "mov rax, rdi", "add rax, rsi", "ret"] },
      indices: [
        "Trois lignes : deux valeurs, un appel.",
        "Le premier argument, puis le deuxième, dans leurs tiroirs à eux.",
        "On n'y va pas en sautant : on veut revenir."
      ],
      reussite: "Illico traverse le mur. Vous comptez les secondes, mais il n'y en a pas : cela dure moins qu'un battement de cils. Il revient. Il ouvre <code>rax</code>."
    }
  ],
  fin: "Quatre. Quelqu'un, là-derrière, sait compter. Il a répondu tout de suite, et dans les règles : la réponse dans le bon tiroir, posée bien au milieu. « C'est un piège, dit Tison. Il fait semblant d'être gentil. » Toi, tu ne dis rien. Tu regardes le 4.",
  acquis: "Tu sais appeler une fonction, lui donner ses valeurs, et recevoir sa réponse.",
  suite: "Illico est revenu, mais il boude. Il montre du doigt le tiroir <code>rbx</code>. Puis il te montre, toi. Entre les pièces d'une même tête, il paraît qu'il y a une règle de politesse. L'Autre la respecte."
};
