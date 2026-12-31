/* Leçon 14 — « Pendant qu'Enclume tombe », épisode 14 : l'appel système read, le tampon, les octets reçus.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "Ce que regardait Enclume",
  decor: "oeil-8",
  decorFin: "oeil-8-ouvert",
  avant: "L'Autre a laissé une note : « Quelqu'un, à droite, casse tout ce que je répare. » La cabine de droite, c'est la vôtre. Et dehors, quelqu'un crie.",
  debut: "Derrière la paupière d'Enclume, il fait rose et sombre. Un cornet descend jusqu'à son oreille. On dit au Noyau où ranger ce qu'il entend, et combien d'octets au plus. Puis on attend. Tison y colle la joue. « Ça vient d'en dessous », dit-il.",
  but: "Écoute ce que l'on crie, dehors.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Un essai. Tison crie <code>OUI</code> dans le cornet, et appuie sur Entrée, comme il se doit. Le programme rend le nombre d'octets que le Noyau a reçus.",
      demande: "Que répond <code>echo $?</code> ?",
      montre: ["section .bss", "  oreille resb 16", "section .text", "  global _start", "_start:", "  mov rax, 0", "  mov rdi, 0", "  mov rsi, oreille", "  mov rdx, 16", "  syscall", "  mov rdi, rax", "  mov rax, 60", "  syscall"],
      reponses: ["4"],
      faux: [
        { t: "3", non: "Trois lettres, oui. Mais il a aussi appuyé sur une touche." },
        { t: "16", non: "Seize, c'est le maximum qu'on accepte. Il en est venu moins." },
        { t: "0", non: "Zéro était le numéro du service. Au retour, <code>rax</code> contient autre chose." }
      ],
      preuve: { lang: "asm", entree: "OUI\n" },
      indices: [
        "<code>read</code> laisse dans <code>rax</code> le nombre d'octets reçus.",
        "La touche Entrée est un octet comme un autre.",
        "Trois lettres, et elle."
      ],
      reussite: "Le Noyau prend tout ce qui passe, même la touche Entrée. Il n'écoute pas, il ramasse.",
      trouve: "<code>read</code> rend dans <code>rax</code> le nombre d'octets lus, Entrée comprise."
    },
    {
      type: "toucher",
      recit: "Dehors, quelqu'un crie un chiffre : <code>8</code>. Illico va le chercher dans la boîte, et le lit à sa façon.",
      demande: "Que contient <code>rax</code> ?",
      montre: ["  movzx rax, byte [oreille]"],
      choix: [
        { t: "8", non: "Il a reçu le <em>signe</em> 8. Pour le Noyau, c'est un dessin parmi d'autres." },
        { t: "56, le numéro du signe <code>8</code>", oui: true },
        { t: "1, parce qu'il n'y a qu'un chiffre", non: "Ça, c'est combien il y en a. Pas ce que c'est." }
      ],
      preuve: { lang: "asm", entree: "8\n", sortie: "56", dans: ["section .bss", "oreille resb 16", "section .text", "mov rax, 0", "mov rdi, 0", "mov rsi, oreille", "mov rdx, 16", "syscall", "@"] },
      indices: [
        "Le clavier envoie des signes, jamais des nombres.",
        "Le signe <code>0</code> porte le numéro 48.",
        "Huit signes plus loin…"
      ],
      reussite: "56, moins 48, cela fait bien 8. Il reste huit secondes. La personne qui crie les compte en même temps que vous.",
      trouve: "On reçoit des signes : <code>8</code> arrive sous le numéro 56. On retire 48."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dernier réglage. Tison crie <code>CHATOUILLES</code>, pour rire. Le programme répète ce qu'il a pris, avec la voix d'Enclume.",
      demande: "Qu'entend-on ?",
      montre: ["  mov rax, 0", "  mov rdi, 0", "  mov rsi, oreille", "  mov rdx, 4", "  syscall", "  mov rdx, rax", "  mov rax, 1", "  mov rdi, 1", "  mov rsi, oreille", "  syscall"],
      reponses: ["CHAT"],
      faux: [
        { t: "CHATOUILLES", non: "On a dit au Noyau combien d'octets il pouvait prendre. Regarde <code>rdx</code>." },
        { t: "CHA", non: "Compte encore : il en manque un." }
      ],
      preuve: { lang: "asm", entree: "CHATOUILLES\n", dans: ["section .bss", "oreille resb 16", "section .text", "@", "mov rax, 60", "mov rdi, 0", "syscall"] },
      indices: [
        "Dans <code>rdx</code>, le maximum.",
        "Quatre octets, pas un de plus.",
        "Cela fait encore un mot. Un autre."
      ],
      reussite: "« CHAT », tonne Enclume. Sur son dos, plusieurs voyageurs cherchent le chat.",
      trouve: "<code>rdx</code> : le maximum à lire. Jamais plus que la place réservée."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Silence dans la cabine. Tison retient son souffle, sa fumée et ses commentaires. Seize octets de place. Vous écoutez.",
      demande: "Écris les cinq lignes qui rangent dans <code>oreille</code> ce qu'on crie, 16 octets au plus.",
      montre: ["section .bss", "  oreille resb 16", "section .text", "  global _start", "_start:", "  @", "  ; puis Enclume répète ce qu'elle a entendu"],
      reponses: ["mov rax, 0\nmov rdi, 0\nmov rsi, oreille\nmov rdx, 16\nsyscall"],
      faux: [
        { t: "mov rax, 1\nmov rdi, 1\nmov rsi, oreille\nmov rdx, 16\nsyscall", non: "Ça, c'est parler. Pour écouter, le service et le descripteur ont un autre numéro." },
        { t: "mov rax, 0\nmov rdi, 0\nmov rsi, [oreille]\nmov rdx, 16\nsyscall", non: "Il faut dire <em>où</em> est la boîte, pas ce qu'il y a dedans. Elle est encore vide." },
        { t: "mov rax, 0\nmov rdi, 0\nmov rsi, 16\nmov rdx, oreille\nsyscall", non: "L'adresse et le maximum ont échangé leurs tiroirs." },
        { t: "mov rax, 0\nmov rdi, 0\nmov rsi, oreille\nmov rdx, 16", non: "Personne n'a sonné chez le Noyau." }
      ],
      preuve: { lang: "asm", affiche: true, entree: "PLUS VITE !\n", sortie: "PLUS VITE !", dans: ["@", "mov rdx, rax", "mov rax, 1", "mov rdi, 1", "mov rsi, oreille", "syscall", "mov rax, 60", "mov rdi, 0", "syscall"] },
      indices: [
        "Les mêmes tiroirs que pour parler.",
        "Service zéro, descripteur zéro.",
        "<code>rsi</code> pour l'adresse, <code>rdx</code> pour le maximum, et la sonnette."
      ],
      reussite: "Quelqu'un tombe, et demande à tomber plus vite. Tison cherche une explication. Il n'en trouve pas. Alors, sans un bruit, la paupière d'Enclume se soulève."
    }
  ],
  fin: "En dessous, une femme en manteau rouge fend l'air, tête la première, les bras tendus. Devant elle, hors de portée, un tout petit dragon vert pédale dans le vide. Et derrière eux, ailes serrées, les yeux grands ouverts : Enclume. Elle ne tombe pas. Elle n'est jamais tombée. Elle plonge.",
  acquis: "Tu sais lire ce qui arrive au clavier, et ce que <code>read</code> en rend.",
  suite: "Elle va les rattraper. Elle avait tout prévu, sauf deux cabines pleines de gens qui l'aident. Quatre coups d'aile : vous l'avez <em>ralentie</em>. Sur l'étagère du haut, la pilote a laissé une adresse. Au bout de l'adresse, il y a la manœuvre 47."
};
