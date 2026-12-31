/* Leçon 2 — « La guerre de midi », épisode 2 : donner une adresse à write, écrire exactement rdx octets, une longueur calculée, une routine.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La guerre de midi",
  titre: "Dix octets de trop",
  decor: "midi-tableau",
  decorFin: "midi-dent",
  avant: "À Garde-à-Vous, l'ennemi tire à midi pile, et tombe toujours au même endroit. En trois cents ans, pas un blessé. Ta machine sait démarrer, et partir.",
  debut: "Mardi. La générale te fait visiter. « Ici, les remparts. » Il n'y a rien. « On les a lancés. Là, la carrière : vide. La tour de l'horloge : lancée. » Il reste la Porte, debout, toute seule, au milieu d'un champ, avec deux gardes et un mot de passe. « Et maintenant, dit-elle, fais parler le tableau. »",
  but: "Faire écrire au Noyau exactement ce que tu veux. Ni plus, ni moins.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Devant la mairie, un grand tableau noir. Pour y écrire, on sonne chez le Noyau, guichet 1. Il veut savoir <em>où</em> sont les lettres, et combien. Où, pas lesquelles : il ira les chercher.",
      demande: "Quelle ligne lui donne l'adresse du titre ?",
      montre: ["section .data", "    titre     db \"LA GUERRE\"", "    titre_len equ $ - titre", "section .text", "    mov rax, 1", "    mov rdi, 1", "    @", "    mov rdx, titre_len", "    syscall"],
      choix: [
        { t: "mov rsi, [titre]", non: "Les crochets vont chercher les lettres elles-mêmes. Le Noyau cherche maintenant une rue qui s'appelle « LA GUERR »." },
        { t: "lea rsi, [titre]", oui: true },
        { t: "lea rsi, [titre_len]", non: "Ça, c'est une longueur. À l'adresse numéro 9, il n'y a personne." },
        { t: "lea rdi, [titre]", non: "Cette case-là, c'est le canal. Il n'y a pas de canal qui porte ce numéro." }
      ],
      preuve: { lang: "asm", dans: ["@", "mov rax, 60", "xor rdi, rdi", "syscall"], sortie: "LA GUERRE" },
      indices: [
        "La deuxième case du formulaire s'appelle <code>rsi</code>.",
        "On donne l'adresse d'une maison. On ne donne pas la maison.",
        "« Charger l'adresse » : <code>lea</code>."
      ],
      reussite: "LA GUERRE, à la craie, en lettres hautes comme une porte. Les passants hochent la tête. « C'est sobre », dit la générale.",
      trouve: "<code>lea rsi, [titre]</code> : son adresse. <code>mov rsi, [titre]</code> : ce qu'il y a dedans."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Elle voudrait « plus long, pour faire peur ». Tison, serviable, change un seul nombre. Or, dans la mémoire, juste après le titre, dort un texte préparé il y a trois cents ans, au cas où. Personne ne s'en est jamais servi.",
      demande: "Que lit-on sur le tableau ?",
      montre: ["section .data", "    titre     db \"LA GUERRE\"", "    reserve   db \" EST FINIE\"", "section .text", "    mov rax, 1", "    mov rdi, 1", "    lea rsi, [titre]", "    mov rdx, 19        ; c'était 9", "    syscall"],
      reponses: ["LA GUERRE EST FINIE"],
      faux: [
        { t: "LA GUERRE", non: "Neuf octets, c'était avant Tison. Compte jusqu'à dix-neuf, et ne t'arrête pas aux guillemets." },
        { t: "LA GUERRE EST", non: "Il ne s'arrête pas aux mots. Il s'arrête au compte." }
      ],
      preuve: { lang: "asm", dans: ["@", "mov rax, 60", "xor rdi, rdi", "syscall"] },
      indices: [
        "Le Noyau part de l'adresse, et il écrit des octets, un par un, jusqu'au compte.",
        "Les deux textes se touchent. Pour lui, il n'y a pas de frontière.",
        "Neuf octets dans le premier. Il en reste dix à prendre, juste à côté."
      ],
      reussite: "On s'embrasse dans la rue. Quelqu'un sort un accordéon. « Effacez ! » crie la générale. La paix a duré onze minutes. De l'avis général, c'était très bien.",
      trouve: "<code>write</code> écrit exactement <code>rdx</code> octets. S'il y en a trop, il se sert chez le voisin."
    },
    {
      type: "toucher", code: true,
      recit: "« Et si je change le texte ? demande-t-elle. Je change souvent. — Alors on ne compte plus à la main. » Le signe <code>$</code>, c'est l'endroit où l'on est. Reste à trouver d'où l'on vient.",
      demande: "Quelle ligne compte toute seule ?",
      montre: ["lbl     db \"Boulets du jour : \"", "@"],
      choix: [
        { t: "lbl_len equ lbl - $", non: "Le début moins la fin : moins dix-huit octets. Le Noyau refuse d'écrire à l'envers." },
        { t: "lbl_len equ 10", non: "Dix, c'était pour l'ancien texte. Le tableau s'arrête au milieu de la phrase." },
        { t: "lbl_len equ $ - lbl", oui: true }
      ],
      preuve: { lang: "asm", dans: ["section .data", "@", "section .text", "    mov rax, 1", "    mov rdi, 1", "    lea rsi, [lbl]", "    mov rdx, lbl_len", "    syscall", "mov rax, 60", "xor rdi, rdi", "syscall"], sortie: "Boulets du jour : " },
      indices: [
        "La longueur, c'est la distance entre deux endroits.",
        "On soustrait le plus petit du plus grand.",
        "Ici, moins le début."
      ],
      reussite: "Elle change le texte quatre fois dans la matinée. La longueur suit, sans discuter. « J'aimerais avoir des soldats comme ça », dit la générale.",
      trouve: "<code>equ $ - lbl</code> : la longueur exacte du texte, quel qu'il soit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Midi approche. Il y aura trois lignes par jour à écrire : autant ranger le formulaire dans une routine, <code>write_str</code>. Elle sonne à ta place. Il ne lui manque que deux choses, chacune dans sa case.",
      demande: "En trois lignes, fais-lui écrire <code>lbl</code> en entier.",
      montre: ["section .data", "    lbl     db \"Boulets : \"", "    lbl_len equ $ - lbl", "section .text", "    @", "    mov rax, 60", "    xor rdi, rdi", "    syscall", "write_str:", "    mov rax, 1", "    mov rdi, 1", "    syscall", "    ret"],
      reponses: ["lea rsi, [lbl]\nmov rdx, lbl_len\ncall write_str"],
      faux: [
        { t: "mov rsi, [lbl]\nmov rdx, lbl_len\ncall write_str", non: "Les crochets, avec <code>mov</code>, prennent les lettres. Il lui faut leur adresse." },
        { t: "lea rsi, [lbl]\ncall write_str", non: "Elle sait où, mais pas combien. Le Noyau n'écrit rien, par prudence." },
        { t: "lea rsi, [lbl]\nmov rdx, lbl_len\njmp write_str", non: "On y va, mais on n'en revient pas : personne n'a noté le chemin du retour." }
      ],
      preuve: { lang: "asm", sortie: "Boulets : ", dans: ["@"], affiche: true },
      indices: [
        "La routine s'occupe des cases <code>rax</code> et <code>rdi</code>. Lesquelles restent ?",
        "L'adresse dans <code>rsi</code>, la longueur dans <code>rdx</code>.",
        "Et pour y aller en sachant revenir : <code>call</code>."
      ],
      reussite: "« Boulets : », annonce le tableau. Il manque le nombre. « Douze », souffle Mme Douzaine, et elle l'ajoute à la craie. Il n'est que onze heures."
    }
  ],
  fin: "Midi. La cloche, les caves, BOUM, le silence. Toujours la Grand-Place, toujours bien en tas. Tison est artilleur : il a du coton dans les oreilles, et très peur du bruit. Pour se remettre, il s'assied sur un boulet. Il le renifle. Il mord dedans, juste pour voir.",
  acquis: "Tu sais faire écrire au Noyau un texte exact : où, combien, et rien de plus.",
  suite: "Il a failli y laisser une dent. « Alors ? demande la générale. — C'est glacé. » Il fronce le museau. Il suce longtemps un petit éclat, avec l'air de quelqu'un qui cherche un mot. « Et c'est un peu bon. »"
};
