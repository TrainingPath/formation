/* Leçon 13 — « Pendant qu'Enclume tombe », épisode 13 : les octets d'un texte, movzx, le zéro final, la longueur.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "L'octet oublié",
  decor: "rayons-9",
  avant: "Deux places se sont vidées à la même seconde : une petite caisse de trois kilos, et le siège de la pilote. Personne ne descend d'une dragonne en plein vol.",
  debut: "En mémoire, un texte n'a pas de bords. Des lettres, côte à côte, et d'autres lettres derrière. Pour dire « c'est fini », on pose un zéro tout au bout. L'étiquette de l'Autre n'en a pas. Et derrière l'étiquette, il y a encore des lettres.",
  but: "Lis l'étiquette de l'Autre. Jusqu'au bout.",
  etapes: [
    {
      type: "toucher",
      recit: "Une lettre, pour Illico, c'est un nombre : <code>a</code> vaut 97. Il en charge une, complète le tiroir avec des zéros, et retire 32.",
      demande: "Quelle lettre obtient-il ?",
      montre: ["section .data", "  nom db \"aile\", 0", "section .text", "  movzx rax, byte [nom]", "  sub rax, 32"],
      choix: [
        { t: "Aucune : 32 lettres avant <code>a</code>, il n'y a plus rien", non: "Avant les minuscules, dans la table, il y a encore tout un monde." },
        { t: "<code>A</code>, qui vaut 65", oui: true },
        { t: "<code>E</code>, la dernière lettre du mot", non: "Il a chargé le premier octet, et un seul." }
      ],
      preuve: { lang: "asm", sortie: "65" },
      indices: [
        "97 moins 32.",
        "Les majuscules sont rangées avant les minuscules.",
        "Pour chaque lettre, l'écart est le même : 32."
      ],
      reussite: "65 : c'est la même lettre, en plus grande. Tison demande si cela marche aussi avec les dragons. « Moins 32 ? Tu ne serais pas plus grand », dis-tu.",
      trouve: "Une lettre est un octet, un nombre. Minuscule moins 32 : majuscule."
    },
    {
      type: "ordonner",
      recit: "Pour mesurer un mot, on avance lettre par lettre, et on s'arrête au zéro. <code>rbx</code> commence à zéro, lui aussi. À la fin, il contient la longueur.",
      demande: "Remets les lignes dans l'ordre.",
      montre: ["mesure:", "@", "  jmp mesure", "fini:"],
      morceaux: [
        "  movzx rax, byte [nom + rbx]",
        "  cmp rax, 0",
        "  je fini",
        "  inc rbx"
      ],
      preuve: { lang: "asm", sortie: "5", dans: ["section .data", "nom db 0, \"aile\", 0", "section .text", "xor rbx, rbx", "call essai", "mov r12, rbx", "mov rbx, 1", "call essai", "imul r12, 10", "add r12, rbx", "mov rax, r12", "jmp montrer", "essai:", "@", "ret"] },
      indices: [
        "On ne peut comparer que ce qu'on a chargé.",
        "La sortie suit la comparaison.",
        "On compte seulement si ce n'était pas le zéro."
      ],
      reussite: "Quatre lettres, et un zéro qui ne compte pas. C'est lui qui a dit stop.",
      trouve: "Charger un octet, le comparer à 0, sortir, sinon compter et recommencer."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison range deux mots l'un derrière l'autre. « Le zéro, c'est pour faire joli », dit-il, et il n'en met qu'un. Illico mesure le premier mot.",
      demande: "Quelle longueur trouve-t-il ?",
      montre: ["section .data", "  mot1 db \"BON\"", "  mot2 db \"JOUR\", 0", "section .text", "  mov rdi, mot1", "  call longueur"],
      reponses: ["7"],
      faux: [
        { t: "3", non: "Rien, en mémoire, ne dit que ce mot-là s'arrête après trois lettres." },
        { t: "4", non: "C'est la longueur du deuxième mot. Il est parti du premier." },
        { t: "8", non: "Le zéro final ne compte pas dans la longueur." }
      ],
      preuve: { lang: "asm", dans: ["@", "jmp montrer", "longueur:", "xor rax, rax", ".u:", "movzx rcx, byte [rdi + rax]", "cmp rcx, 0", "je .v", "inc rax", "jmp .u", ".v:", "ret"] },
      indices: [
        "Les deux textes se touchent.",
        "Illico ne s'arrête qu'au zéro.",
        "Trois lettres, puis quatre."
      ],
      reussite: "Sans le zéro, un mot ne finit pas : on lit celui d'après, et on n'en sait rien. Vous vous retournez, ensemble, vers l'étiquette penchée.",
      trouve: "Sans zéro final, on lit la suite, quelle qu'elle soit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Ce n'est pas très poli, de lire les étiquettes des autres. Mais c'est lui qui a oublié son zéro. Vous vous partagez la faute, et vous commencez.",
      demande: "En trois lignes : charge dans <code>rax</code> l'octet numéro <code>rcx</code> d'<code>etiquette</code>, et si c'est le zéro, saute à <code>fin</code>.",
      montre: ["  xor rcx, rcx", "lettre:", "  @", "  inc rcx", "  jmp lettre", "fin:", "  ; puis Illico lit tout haut les rcx octets"],
      reponses: ["movzx rax, byte [etiquette + rcx]\ncmp rax, 0\nje fin"],
      faux: [
        { t: "mov rax, [etiquette + rcx]\ncmp rax, 0\nje fin", non: "Tu charges huit lettres d'un coup. Il n'en faut qu'une, et le reste rempli de zéros." },
        { t: "movzx rax, byte [etiquette]\ncmp rax, 0\nje fin", non: "Tu relis toujours la première lettre. Il manque le numéro." },
        { t: "movzx rax, byte [etiquette + rcx]\ncmp rax, 0\njne fin", non: "Tu t'arrêtes dès la première lettre." },
        { t: "movzx rax, byte [etiquette + rcx*8]\ncmp rax, 0\nje fin", non: "Une lettre par octet : pas besoin de sauter de huit en huit." }
      ],
      preuve: { lang: "asm", affiche: true, sortie: "AILE GAUCHE. QUELQU'UN, A DROITE, CASSE TOUT CE QUE JE REPARE. J'AI PEUR.", dans: ["section .data", "etiquette db \"AILE GAUCHE. \"", "note db \"QUELQU'UN, A DROITE, CASSE TOUT CE QUE JE REPARE. J'AI PEUR.\", 0, \"XXXXXXXX\", 0", "section .text", "@", "mov rax, 1", "mov rdi, 1", "mov rsi, etiquette", "mov rdx, rcx", "syscall", "mov rax, 60", "mov rdi, 0", "syscall"] },
      indices: [
        "Un octet, complété par des zéros : un mot en cinq lettres, puis <code>byte</code>.",
        "Entre crochets : l'adresse du texte, plus le numéro de la lettre.",
        "Puis on compare à zéro, et on sort si c'est égal."
      ],
      reussite: "Vous lisez. Vous relisez. « À droite. » La cabine de droite, c'est celle-ci. À droite, c'est vous."
    }
  ],
  fin: "« Mais… on répare, nous », dit Tison d'une toute petite voix. Vous refaites le compte. L'aile qu'il a arrêtée. Les quarante pas. Les zéros. Et si, depuis le début, chacun défaisait ce que l'autre… Personne ne finit la phrase. Il reste huit secondes.",
  acquis: "Tu sais lire un texte octet par octet, et t'arrêter au bon endroit.",
  suite: "Il faut voir. Voir dehors, une bonne fois. Enclume garde les yeux fermés, mais ses oreilles marchent, et le Noyau sait écouter : c'est même son tout premier service. Quelqu'un crie, là-dessous. Depuis le début."
};
