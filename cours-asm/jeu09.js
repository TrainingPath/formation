/* Leçon 9 — « Pendant qu'Enclume tombe », épisode 9 : la pile, push et pop, le dernier posé qui sort en premier.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "La pile qui descend",
  decor: "pile-13",
  avant: "L'aile droite a battu quatre fois, et Enclume a ralenti. Puis l'Autre a posé un zéro dans un tiroir, et tout s'est arrêté.",
  debut: "Des assiettes, accrochées au plafond. Quand on en ajoute une, la pile descend. On ne peut reprendre que la dernière posée. Un seul tiroir sait où elle s'arrête : <code>rsp</code>. « C'est idiot, dit Tison. Une pile, ça monte. » Dehors, tout descend aussi. Vous n'insistez pas.",
  but: "Mets tes nombres à l'abri, et reprends-les dans le bon ordre.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Un essai avec deux assiettes. Illico pose la première, pose la seconde, puis on lui demande d'en rendre une.",
      demande: "Quel nombre arrive dans <code>rbx</code> ?",
      montre: ["mov rax, 1", "push rax", "mov rax, 2", "push rax", "pop rbx"],
      reponses: ["2"],
      faux: [
        { t: "1", non: "Celle-là est coincée contre le plafond. On ne reprend que la dernière posée." },
        { t: "3", non: "On ne mélange pas les assiettes." }
      ],
      preuve: { lang: "asm", dans: ["@", "mov rax, rbx"] },
      indices: [
        "On ne tire pas une assiette du milieu.",
        "Dernière arrivée, première sortie.",
        "Laquelle Illico a-t-il posée en dernier ?"
      ],
      reussite: "La dernière posée est la première rendue. Tison en réclame une avec un gâteau dessus. Ce n'est pas ce genre d'assiettes.",
      trouve: "<code>push</code> pose, <code>pop</code> reprend : dernier posé, premier sorti."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison met deux nombres à l'abri. Puis il les reprend dans l'ordre où il les a posés. Il est très sûr de lui.",
      demande: "Que contient <code>rax</code> après son passage ?",
      montre: ["mov rax, 44", "mov rbx, 21", "push rax", "push rbx", "pop rax", "pop rbx"],
      reponses: ["21"],
      faux: [
        { t: "44", non: "C'est ce que Tison croyait. Mais quelle assiette est au bout de la pile ?" },
        { t: "65", non: "Aucune addition ici. Seulement des assiettes." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Au moment du premier <code>pop</code>, deux assiettes sont posées.",
        "Celle du bout vient de <code>rbx</code>.",
        "<code>pop</code> ne se souvient pas d'où venait le nombre."
      ],
      reussite: "21 dans l'un, 44 dans l'autre : il a tout échangé. « C'était voulu », dit Tison.",
      trouve: "On reprend dans l'ordre inverse de celui où l'on a posé."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Trois assiettes de plus. Illico note où en était <code>rsp</code> avant, et le compare avec maintenant. Il mesure en octets, comme toujours.",
      demande: "De combien d'octets la pile est-elle descendue ?",
      montre: ["mov r12, rsp", "push rax", "push rbx", "push rcx", "mov rax, r12", "sub rax, rsp"],
      reponses: ["24"],
      faux: [
        { t: "3", non: "Trois assiettes, oui. Mais chacune porte un tiroir entier." },
        { t: "8", non: "C'est pour une seule." },
        { t: "-24", non: "On retire le nouveau <code>rsp</code> de l'ancien. Et l'ancien était plus haut." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Un tiroir, c'est 64 bits.",
        "Donc huit octets par assiette.",
        "Il y a eu trois <code>push</code>."
      ],
      reussite: "Vingt-quatre octets, vers le bas. Illico monte sur un tabouret pour en retirer, et en descend pour en ajouter. Il trouve cela normal.",
      trouve: "<code>push</code> retire 8 à <code>rsp</code> : la pile descend."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Pour de vrai, cette fois. Deux nombres précieux, deux assiettes. L'Autre passe, et met des zéros partout. Partout, sauf au plafond.",
      demande: "Rends à <code>rax</code> et à <code>rbx</code> ce qu'ils contenaient.",
      montre: ["mov rax, 44", "mov rbx, 21", "push rax", "push rbx", "mov rax, 0    ; l'Autre est passé", "mov rbx, 0", "@"],
      reponses: ["pop rbx\npop rax"],
      faux: [
        { t: "pop rax\npop rbx", non: "C'est l'ordre de Tison. Les deux nombres reviendraient échangés." },
        { t: "pop rax", non: "Il y a deux assiettes à rendre, et la première n'est pas pour celui-là." },
        { t: "pop rbx, rax", non: "Une assiette à la fois." },
        { t: "push rbx\npush rax", non: "Tu en poses deux de plus. Il faut les reprendre." },
        { t: "mov rax, 44\nmov rbx, 21", marche: true, non: "Cela marche, parce que tu connais les nombres. Mais s'ils étaient à l'abri, c'était pour ne pas avoir à les retenir." }
      ],
      preuve: { lang: "asm", sortie: "4421", dans: ["@", "imul rax, 100", "add rax, rbx"] },
      indices: [
        "Deux assiettes, deux lignes.",
        "La dernière posée venait de <code>rbx</code>.",
        "L'ordre est l'inverse de celui des <code>push</code>."
      ],
      reussite: "21, puis 44, chacun chez soi. L'Autre a vidé deux tiroirs pour rien. Vous soufflez. Puis tu lèves les yeux : il reste une assiette."
    }
  ],
  fin: "Ce n'est pas la vôtre. Elle est posée bien droite, essuyée, et quelqu'un a calé un mouchoir plié pour qu'elle ne glisse pas. Dessus, un nombre, un seul : 19. C'est l'Autre qui l'a mise là. Lui aussi met ses affaires à l'abri. Mais à l'abri de qui ?",
  acquis: "Tu sais mettre un registre à l'abri, et le reprendre.",
  suite: "« Un saboteur qui essuie ses assiettes, dit Tison, c'est louche. » Derrière la pile, une planchette porte des noms. Ce sont des pièces entières : Illico peut y aller, travailler, puis revenir. À condition de se rappeler d'où il est parti."
};
