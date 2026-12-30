/* Leçon 8 — « Pendant qu'Enclume tombe », épisode 8 : une étiquette, un compteur, un saut en arrière.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "Quatre coups d'aile",
  decor: "cabine-14-ombre",
  decorFin: "chute-13",
  avant: "Derrière le mur, quelqu'un se sert des mêmes tiroirs. Son ombre est immense et porte un chapeau pointu. Tison l'appelle l'Autre.",
  debut: "Enclume ne battra pas des ailes toute seule : il faut le lui dire, coup par coup. Vous n'allez pas recopier cinquante fois les mêmes lignes. Illico ne sait pas répéter. Mais il sait sauter, et personne n'a dit que c'était toujours vers l'avant.",
  but: "Fais battre l'aile droite, et ralentis la chute.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Sur le papier d'abord. <code>rcx</code> compte les coups qui restent. Chaque coup d'aile freine de 5.",
      demande: "De combien freine-t-on en tout ?",
      montre: ["  mov rcx, 4", "  mov rax, 0", "coup:", "  add rax, 5", "  dec rcx", "  jnz coup"],
      reponses: ["20"],
      faux: [
        { t: "5", non: "La dernière ligne le renvoie en arrière, tant que le compteur n'est pas à zéro." },
        { t: "25", non: "Quand le compteur atteint zéro, il ne saute plus. Compte les tours." },
        { t: "15", non: "Il y a un premier tour avant le premier saut." },
        { t: "0", non: "C'est ce qui reste dans le compteur. Le total est dans <code>rax</code>." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Le compteur vaut 4, puis 3, puis 2…",
        "<code>jnz</code> : saute si ce n'est pas zéro.",
        "Quatre tours, cinq à chaque fois."
      ],
      reussite: "Quatre tours, et 20. Illico patine en rond sur le parquet. Au quatrième passage, il va tout droit.",
      trouve: "Une boucle : une étiquette, un compteur, un saut en arrière."
    },
    {
      type: "toucher",
      recit: "« Trop long », dit Tison, qui a simplifié. Il a gardé les plus jolies lignes. Il en a retiré une, à laquelle il ne trouvait pas d'utilité.",
      demande: "Que fait l'aile droite, maintenant ?",
      montre: ["  mov rcx, 4", "coup:", "  add rax, 5", "  cmp rcx, 0", "  jne coup"],
      choix: [
        { t: "Quatre coups, comme avant", non: "Le compteur est comparé, mais plus personne ne le fait descendre." },
        { t: "Elle bat, et ne s'arrête plus jamais", oui: true },
        { t: "Un seul coup : 4 n'est pas égal à 0", non: "Différent de zéro : justement, il saute. Et il recommence." }
      ],
      preuve: { lang: "asm", sortie: "", exception: "sans fin" },
      indices: [
        "Quelle ligne change <code>rcx</code> ?",
        "Aucune. Il vaut 4 au premier tour, et ensuite ?",
        "La condition pour sortir n'arrivera jamais."
      ],
      reussite: "L'aile s'emballe, la cabine penche, les tiroirs glissent. Illico dit « Fait » trois cents fois avant que vous n'arriviez à l'attraper.",
      trouve: "Le compteur doit avancer à chaque tour, sinon la boucle ne finit jamais."
    },
    {
      type: "ordonner",
      recit: "Il y a une autre façon : compter en montant, et regarder <em>avant</em> chaque tour s'il faut le faire. Ainsi, pour zéro coup demandé, on en donne zéro.",
      demande: "Remets la boucle en ordre : elle compte jusqu'à 4.",
      montre: ["tour:", "@", "fin:"],
      morceaux: [
        "  cmp rbx, 4",
        "  jge fin",
        "  inc rbx",
        "  jmp tour"
      ],
      preuve: { lang: "asm", sortie: "44", dans: ["mov rbx, 0", "call essai", "mov r12, rbx", "mov rbx, 4", "call essai", "imul r12, 10", "add r12, rbx", "mov rax, r12", "jmp montrer", "essai:", "@", "ret"] },
      indices: [
        "On regarde d'abord, on travaille ensuite.",
        "La sortie dépend de la comparaison : elle vient juste après.",
        "La dernière ligne remonte sans poser de question."
      ],
      reussite: "Il regarde, il compte, il remonte. Et quand c'est fini, il sort par la porte. Presque avec élégance.",
      trouve: "Le « pour » : comparer, sortir si c'est fini, travailler, compter, remonter."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le vrai coup, maintenant. L'Autre rôde autour de <code>rcx</code>, vous l'avez vu. On comptera dans <code>r8</code>. Tison s'accroche à tes cheveux.",
      demande: "Finis la boucle, en deux lignes : quatre coups, puis elle s'arrête.",
      montre: ["  mov r8, 4", "  mov rax, 0", "battre:", "  add rax, 5", "  @"],
      reponses: ["dec r8\njnz battre", "dec r8\ncmp r8, 0\njnz battre", "dec r8\ncmp r8, 0\njg battre", "dec r8\njg battre"],
      faux: [
        { t: "jnz battre\ndec r8", non: "Le compteur doit descendre avant le saut. Sinon, on n'arrive jamais jusqu'à lui." },
        { t: "dec r8\njz battre", non: "Tu repars quand le compteur est à zéro. C'est là qu'il faut s'arrêter." },
        { t: "loop battre", non: "<code>loop</code> compte toujours dans <code>rcx</code>. Notre compteur est ailleurs." },
        { t: "dec r8\njmp battre", non: "Ce saut-là ne regarde rien : l'aile ne s'arrêterait plus." },
        { t: "dec rcx\njnz battre", non: "C'est le tiroir où l'Autre rôde. Le compteur est dans <code>r8</code>." }
      ],
      preuve: { lang: "asm", sortie: "20", affiche: true },
      indices: [
        "Une ligne fait descendre le compteur, une ligne remonte.",
        "On remonte tant que ce n'est pas zéro.",
        "Le même geste qu'au premier essai, avec un autre tiroir et une autre étiquette."
      ],
      reussite: "L'aile droite s'ouvre. Un coup. Deux. Dehors, les chapeaux hésitent. Trois. Quatre. Et Enclume, pour la première fois, ralentit."
    }
  ],
  fin: "Vous hurlez encore, de joie cette fois. Elle ralentit ! Quatre coups de plus, dix de plus, et tout le monde est sauvé. Vous relancez. Rien. Dans <code>r8</code>, quelqu'un vient de poser un zéro. Derrière le mur, on souffle comme après une longue course.",
  acquis: "Tu sais écrire une boucle, et l'arrêter.",
  suite: "Il ne veut pas qu'elle ralentisse. Tout s'explique : le passager de trop, l'ombre, les tiroirs. C'est un saboteur. Il faut mettre vos nombres hors de sa portée. Au plafond, justement, pend une drôle de pile d'assiettes. À l'envers."
};
