/* Leçon 16 — « Pendant qu'Enclume tombe », épisode 16 : extern printf, la liaison avec gcc, la pile alignée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "De vraies phrases",
  decor: "cabine-6-ombre",
  avant: "La manœuvre 47 demande d'ouvrir les deux ailes ensemble. La droite obéit à votre cabine, la gauche à celle de l'Autre. Et depuis des heures, chacun prend l'autre pour un saboteur.",
  debut: "La grande bibliothèque s'appelle la libc. Elle est dehors, mais toutes les cabines ont leur carte. On y demande <code>printf</code> : on lui donne une phrase à trous et un nombre, elle rend un texte propre, que n'importe qui peut lire. Même à travers un mur.",
  but: "Envoie une vraie phrase de l'autre côté du mur.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Un premier essai, sans se compromettre. La phrase a un trou, <code>%d</code>, et un nombre pour le boucher. Tison a relu l'orthographe. Il faudra faire avec.",
      demande: "Quelle phrase passe le mur ?",
      montre: ["section .data", "  fmt db \"Il reste %d secondes\", 10, 0", "section .text", "  global main", "  extern printf", "main:", "  push rbp", "  mov rdi, fmt", "  mov rsi, 6", "  xor eax, eax", "  call printf", "  pop rbp", "  xor eax, eax", "  ret"],
      reponses: ["Il reste 6 secondes"],
      faux: [
        { t: "Il reste %d secondes", non: "Le trou se remplit : c'est tout l'intérêt de <code>printf</code>." },
        { t: "Il reste 0 secondes", non: "Le nombre qui bouche le trou vient du deuxième argument, pas de <code>eax</code>." },
        { t: "6", non: "Elle affiche toute la phrase, avec le nombre dedans." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Premier argument : la phrase. Deuxième : le nombre.",
        "Le deuxième argument voyage dans <code>rsi</code>.",
        "Recopie la phrase, en remplaçant <code>%d</code>."
      ],
      reussite: "De l'autre côté, un tiroir tombe par terre. Puis plus un bruit. Quelqu'un lit.",
      trouve: "<code>rdi</code> : la phrase. <code>rsi</code> : ce qui remplace <code>%d</code>. <code>eax</code> : 0."
    },
    {
      type: "toucher", code: true,
      recit: "Au tout premier essai, Illico était revenu bredouille : <code>printf</code> n'est nulle part dans la cabine. Normal, elle est à la bibliothèque. Il faut quelqu'un qui connaisse le chemin.",
      demande: "Quelle commande relie le programme à la bibliothèque ?",
      montre: ["nasm -f elf64 prog.asm -o prog.o", "@", "./prog"],
      choix: [
        { t: "ld prog.o -o prog", non: "Tout seul, <code>ld</code> ne connaît pas l'adresse de la bibliothèque : il ne trouve pas <code>printf</code>." },
        { t: "gcc prog.o -o prog -no-pie", oui: true },
        { t: "nasm prog.o -o prog", non: "<code>nasm</code> traduit du texte. Celui-ci est déjà traduit." },
        { t: "extern prog.o -o prog", non: "<code>extern</code> s'écrit dans le programme, pas dans le terminal." }
      ],
      preuve: { lang: "asm", sortie: "Il reste 6 secondes", options: { prog: ["section .data", "  fmt db \"Il reste %d secondes\", 10, 0", "section .text", "  global main", "  extern printf", "main:", "  push rbp", "  mov rdi, fmt", "  mov rsi, 6", "  xor eax, eax", "  call printf", "  pop rbp", "  xor eax, eax", "  ret"] } },
      indices: [
        "C'est une bibliothèque du C.",
        "Le compilateur du C sait où elle se trouve.",
        "On lui donne le fichier <code>.o</code>, et il relie."
      ],
      reussite: "<code>gcc</code> connaît la maison. C'est aussi pour cela que le programme commence à <code>main</code> : c'est là que la bibliothèque vient frapper.",
      trouve: "<code>extern printf</code>, un <code>main</code>, et <code>gcc</code> pour relier."
    },
    {
      type: "toucher",
      recit: "La bibliothèque est maniaque. Au moment d'un <code>call</code>, elle exige que la pile soit alignée sur 16 octets. Or, en entrant dans <code>main</code>, une adresse de retour vient d'y être posée.",
      demande: "À quoi sert le <code>push rbp</code> du début ?",
      montre: ["section .data", "  salut db \"BONJOUR\", 10, 0", "section .text", "  global main", "  extern printf", "main:", "  push rbp", "  mov rdi, salut", "  xor eax, eax", "  call printf", "  pop rbp", "  xor eax, eax", "  ret"],
      choix: [
        { t: "À donner <code>rbp</code> à <code>printf</code>", non: "Les arguments passent par les tiroirs. Celui-là n'en est pas un." },
        { t: "À rien : c'est une vieille habitude", non: "Sans lui, il manque huit octets, et certaines fonctions trébuchent." },
        { t: "À remettre la pile d'aplomb : huit octets de plus, et le compte est rond", oui: true }
      ],
      preuve: { lang: "asm", sortie: "BONJOUR" },
      indices: [
        "Une adresse de retour, c'est huit octets.",
        "Huit n'est pas un multiple de seize.",
        "Un <code>push</code> en ajoute huit."
      ],
      reussite: "Huit et huit, seize. D'aplomb. Rien ne penche plus, dans cette tête qui tombe à pic.",
      trouve: "Un <code>push</code> au début de <code>main</code>, un <code>pop</code> à la fin : la pile est alignée."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Assez d'essais. Il faut poser la vraie question, celle qui dira s'il sait, lui aussi. La phrase est prête. Il ne manque que le nombre, et l'appel.",
      demande: "En quatre lignes, fais dire à <code>printf</code> la phrase <code>fmt</code>, avec 47 dedans.",
      montre: ["section .data", "  fmt db \"Manoeuvre %d. Vous connaissez ?\", 10, 0", "section .text", "  global main", "  extern printf", "main:", "  push rbp", "  @", "  pop rbp", "  xor eax, eax", "  ret"],
      reponses: ["mov rdi, fmt\nmov rsi, 47\nxor eax, eax\ncall printf"],
      faux: [
        { t: "mov rdi, 47\nmov rsi, fmt\nxor eax, eax\ncall printf", non: "La phrase est le premier argument. Là, <code>printf</code> cherche ses mots à l'adresse 47." },
        { t: "mov rax, fmt\nmov rbx, 47\ncall printf", non: "Ce ne sont pas les tiroirs des arguments." },
        { t: "mov rdi, fmt\nxor eax, eax\ncall printf", non: "Il reste un trou dans la phrase. Avec quoi le boucher ?" },
        { t: "mov rdi, fmt\nmov rsi, 47\nxor eax, eax", non: "Tout est prêt. Encore faut-il l'appeler." }
      ],
      preuve: { lang: "asm", affiche: true, sortie: "Manoeuvre 47. Vous connaissez ?" },
      indices: [
        "Deux arguments, un zéro, un appel.",
        "La phrase d'abord, le nombre ensuite.",
        "<code>eax</code> à zéro : aucun nombre à virgule."
      ],
      reussite: "Un long silence. Puis une feuille glisse sous le mur. L'écriture n'est plus penchée : ce sont des lettres d'imprimerie. Il a la même carte de bibliothèque que vous."
    }
  ],
  fin: "« BONJOUR. JE SUIS A GAUCHE. JE CROYAIS QUE VOUS ETIEZ LE SABOTEUR. » Tison lit deux fois. Puis il prend la plume, tire la langue, et ajoute dessous : « NOUS AUSSI. » Derrière le mur, quelqu'un se met à rire. Un tout petit rire nerveux. Et un verrou tourne.",
  acquis: "Tu sais appeler une fonction de la bibliothèque du C.",
  suite: "La porte du milieu ne s'est pas ouverte depuis des années. Elle grince. L'ombre immense au chapeau pointu approche. Tison se cache derrière toi. La porte s'ouvre en grand. Le magicien apparaît. Il t'arrive à l'épaule."
};
