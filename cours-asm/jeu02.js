/* Leçon 2 — « Pendant qu'Enclume tombe », épisode 2 : les registres, le squelette d'un programme, exit et son code.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "Le siège encore tiède",
  decor: "cabine-20",
  avant: "Enclume, la plus lourde dragonne de la ligne, tombe avec 214 voyageurs sur le dos. Tison et toi êtes dans sa tête, où une seconde du dehors dure une heure. Il en reste vingt.",
  debut: "Le fauteuil est bien trop grand. Tison s'y installe quand même. « C'est moi qui pilote. » Sous ses pattes, la feuille : une écriture droite, pressée. Au fond de la pièce, une porte ronde en métal : le Noyau. C'est lui qui parle, qui écoute, qui arrête. On n'y entre pas. On lui demande.",
  but: "Découvre comment s'est terminé le dernier programme.",
  etapes: [
    {
      type: "toucher",
      recit: "Tison s'entraîne. Il fait ranger un nombre, puis le fait copier dans le tiroir d'à côté. « Et maintenant, annonce-t-il, le premier est vide ! »",
      demande: "Que contient vraiment <code>rax</code> ?",
      montre: ["mov rax, 44", "mov rbx, rax"],
      choix: [
        { t: "Rien : le nombre est parti dans <code>rbx</code>", non: "Tison l'a dit avec beaucoup d'aplomb. Mais <code>mov</code> copie, il ne déménage pas." },
        { t: "44, comme <code>rbx</code>", oui: true },
        { t: "88 : les deux se sont ajoutés", non: "Personne n'a demandé d'additionner. Illico n'a pas d'idées." }
      ],
      preuve: { lang: "asm", sortie: "44" },
      indices: [
        "La deuxième ligne a une source et une destination.",
        "La destination est à gauche : c'est elle qui change.",
        "La source, elle, garde sa valeur."
      ],
      reussite: "« Fait », dit Illico, et il ouvre les deux tiroirs : 44, et 44. Tison examine le plafond.",
      trouve: "<code>mov</code> copie : la source garde sa valeur."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La feuille, maintenant. Dans <code>rax</code>, le numéro du service qu'on demande au Noyau : 60, « terminer ». Dans <code>rdi</code>, ce qu'on lui dit en partant.",
      demande: "On le lance, puis on tape <code>echo $?</code>. Quel nombre s'affiche ?",
      montre: ["section .text", "  global _start", "_start:", "  mov rax, 60", "  mov rdi, 47", "  syscall"],
      reponses: ["47"],
      faux: [
        { t: "60", non: "C'est le numéro du service. Ce qu'on dit en partant est dans l'autre tiroir." },
        { t: "0", non: "Zéro, c'est quand tout s'est bien passé, et qu'on l'a écrit." },
        { t: "107", non: "Illico n'additionne que si on le lui demande." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Deux nombres, deux rôles.",
        "<code>echo $?</code> montre le code de sortie.",
        "Le code de sortie, c'est le premier argument de <code>exit</code>."
      ],
      reussite: "47. Tison cherche dans le manuel, au chapitre des manœuvres. 45, 46… puis 48. Entre les deux, quelqu'un a emporté la page.",
      trouve: "<code>rax</code> = 60 : terminer. Le code de sortie va dans <code>rdi</code>."
    },
    {
      type: "ordonner",
      recit: "La porte ronde a une fente. Le Noyau y attend un résultat. Il est dans <code>rax</code>… et c'est justement là que doit aller le numéro du service.",
      demande: "Dans quel ordre rendre 44 au Noyau ?",
      montre: ["section .text", "  global _start", "_start:", "@"],
      morceaux: [
        "  mov rax, 44",
        "  mov rdi, rax",
        "  mov rax, 60",
        "  syscall"
      ],
      preuve: { lang: "asm", sortie: "44" },
      indices: [
        "On fabrique d'abord le résultat.",
        "On le met à l'abri avant d'écrire par-dessus.",
        "On ne sonne à la porte que lorsque tout est prêt."
      ],
      reussite: "La feuille passe par la fente. Derrière la porte ronde, un tampon claque. Il y a donc quelqu'un là-dedans, qui prend note.",
      trouve: "On copie le résultat dans <code>rdi</code> avant de réutiliser <code>rax</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et si on lui disait que tout va bien ? » propose Tison. Dehors, un chapeau s'envole au ralenti. Zéro, c'est le code de ceux pour qui tout s'est bien passé.",
      demande: "Écris les trois lignes qui terminent le programme avec le code 0.",
      montre: ["section .text", "  global _start", "_start:", "  @"],
      reponses: ["mov rax, 60\nmov rdi, 0\nsyscall"],
      faux: [
        { t: "mov rax, 0\nmov rdi, 60\nsyscall", non: "Les deux tiroirs sont inversés : le Noyau reçoit une demande numéro 0, et ce n'est pas « terminer »." },
        { t: "mov rax, 60\nmov rdi, 0", non: "Tout est prêt, et personne n'a sonné. Il manque la ligne qui appelle le Noyau." },
        { t: "mov rdi, 0\nsyscall", non: "Il manque le numéro du service. Le Noyau ne devine pas." },
        { t: "mov x8, 93\nmov x0, 0\nsvc 0", non: "C'est le petit manuel, celui d'une autre tête." },
        { t: "syscall\nmov rax, 60\nmov rdi, 0", non: "On sonne à la porte une fois les tiroirs remplis, pas avant." }
      ],
      preuve: { lang: "asm", sortie: "0", options: { code: true } },
      indices: [
        "Deux tiroirs à remplir, puis on sonne.",
        "Le numéro du service, le même que sur la feuille.",
        "Le code de sortie, dans le même tiroir que le 47."
      ],
      reussite: "Le tampon claque. Puis la fente s'ouvre, et la feuille ressort. Quelqu'un y a écrit, en tout petit : « C'est vous qui le dites. »"
    }
  ],
  fin: "Quarante-sept. Tison retourne la feuille : rien. Il fouille le fauteuil : une épingle à cheveux, un sifflet, des miettes. « Elle est partie vite », dit-il. Mais partie où ? La cabine n'a qu'une porte. Elle donne sur l'oreille, et l'oreille donne sur le ciel.",
  acquis: "Tu sais écrire un programme qui démarre, qui se termine, et qui rend un nombre.",
  suite: "Deux cent quatorze personnes tombent, et personne ne leur a rien dit. Enclume a une voix, pourtant. Elle passe par le Noyau. Il faudrait lui donner quelques mots, lui dire où ils sont rangés, et combien de lettres il y a."
};
