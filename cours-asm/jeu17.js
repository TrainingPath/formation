/* Leçon 17 — « Pendant qu'Enclume tombe », épisode 17 : NASM et AT&T côte à côte, ARM64, et ce qui ne change pas.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "La porte du milieu",
  decor: "porte-5",
  avant: "« Je croyais que vous étiez le saboteur », a écrit l'Autre. « Nous aussi », a répondu Tison. Et la porte entre les deux cabines s'est ouverte.",
  debut: "Il s'appelle Rebours. Apprenti pilote, premier vol. Il dit au revoir en arrivant, puis se reprend. À l'école de gauche, on écrit la valeur d'abord, la destination après. Depuis des heures, il replie d'un côté l'aile que vous ouvrez de l'autre. Il reste cinq secondes.",
  but: "Comparez vos écritures, et trouvez à qui est le troisième manuel.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Il tend une feuille, tout rouge : <code>movq $0, %r8</code>. « Votre aile, c'est moi. Elle battait toute seule, d'un seul côté. On partait en vrille. »",
      demande: "Dans ton écriture à toi, que dit sa ligne ?",
      choix: [
        { t: "mov 0, r8", non: "Tu as gardé son ordre à lui. Chez toi, la destination passe devant." },
        { t: "mov r8, [0]", non: "Le <code>$</code> marque un nombre, pas une adresse." },
        { t: "mov r8, 0", oui: true },
        { t: "sub r8, 0", non: "Retirer zéro ne change rien. Lui, il a tout effacé." }
      ],
      montre: ["  mov r8, 4", "  @"],
      preuve: { lang: "asm", sortie: "0", dans: ["@", "mov rax, r8"] },
      indices: [
        "Retourne l'ordre des deux opérandes.",
        "Enlève les signes, et le <code>q</code>.",
        "La destination vient en premier."
      ],
      reussite: "Un zéro dans le compteur. Cette ligne, tu aurais pu l'écrire. C'est la même. Les morceaux sont seulement dans l'autre sens.",
      trouve: "D'AT&amp;T à NASM : on retourne l'ordre, on enlève <code>$</code>, <code>%</code> et <code>q</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Et ça aussi, c'est moi », avoue-t-il en baissant les yeux. La feuille est plus vieille. Vous reconnaissez tout de suite le premier nombre.",
      demande: "Que contient <code>rax</code> à la fin ?",
      montre: ["movq $2085, %rax", "subq $40, %rax"],
      reponses: ["2045"],
      faux: [
        { t: "2125", non: "<code>subq</code> : c'est toujours une soustraction, avec un <code>q</code> au bout." },
        { t: "-2045", non: "La destination est à droite : c'est de <code>%rax</code> qu'on retire 40." },
        { t: "40", non: "Le 40 est un nombre écrit en dur. Le résultat va dans <code>%rax</code>." }
      ],
      preuve: { lang: "att" },
      indices: [
        "Lis de gauche à droite : on prend 40, on le retire à <code>%rax</code>.",
        "La destination est au bout.",
        "Deux mille quatre-vingt-cinq, moins quarante."
      ],
      reussite: "Vos quarante pas. « Je tenais le compte, dit Rebours, dans le premier tiroir que j'ai trouvé. » Vous étiez deux à écrire dans le même.",
      trouve: "<code>subq $40, %rax</code> est <code>sub rax, 40</code> : la même machine, l'autre écriture."
    },
    {
      type: "toucher", code: true,
      recit: "Reste le petit manuel, celui qui sent la salade. Rebours le retourne. Au dos, l'empreinte d'une toute petite patte, et un nom : Puce. Le même nom que sur la caisse.",
      demande: "Quelle ligne la tête de Puce comprendrait-elle ?",
      choix: [
        { t: "mov rax, 47", non: "Il n'a pas de <code>rax</code>. Ses tiroirs portent des numéros." },
        { t: "movq $47, %rax", non: "Encore <code>rax</code> : c'est toujours la tête d'Enclume." },
        { t: "mov 47, x0", non: "Bon tiroir, mauvais côté. Chez lui aussi, la destination est à gauche." },
        { t: "mov x0, 47", oui: true }
      ],
      montre: ["  @"],
      preuve: { lang: "arm64", sortie: "47" },
      indices: [
        "Une autre machine, donc d'autres tiroirs.",
        "Ils vont de <code>x0</code> à <code>x30</code>.",
        "Et la destination vient en premier."
      ],
      reussite: "Le petit dragon qui tombe a une tête à lui. Personne à bord ne parlait sa langue. Voilà pourquoi personne ne lui a jamais dit comment ouvrir ses ailes.",
      trouve: "ARM64 n'est pas une autre écriture : c'est une autre machine."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Rebours feuillette. « Regardez, il additionne deux tiroirs, range le résultat dans un troisième, et n'abîme personne. » Tison trouve que c'est bien élevé, pour un dragon.",
      demande: "En une ligne d'ARM64 : <code>x0</code> reçoit <code>x1</code> plus <code>x2</code>.",
      montre: ["  mov x1, 40", "  mov x2, 7", "  @"],
      reponses: ["add x0, x1, x2", "add x0, x2, x1"],
      faux: [
        { t: "add rax, rbx", non: "C'est l'addition d'Enclume. Lui a trois opérandes, et des numéros." },
        { t: "add x1, x2, x0", non: "La destination vient en premier." },
        { t: "add x0, x1", non: "Il manque un opérande : la destination, puis les deux nombres." },
        { t: "ldr x0, [x1, x2]", non: "Ça, c'est aller lire en mémoire. On veut seulement additionner." }
      ],
      preuve: { lang: "arm64", sortie: "47" },
      indices: [
        "Trois opérandes, séparés par des virgules.",
        "Le petit mot est le même que chez Enclume.",
        "La destination, puis les deux qu'on additionne."
      ],
      reussite: "Une ligne, trois tiroirs. Rebours recopie les pages utiles, de droite à gauche, on ne sait pas comment.",
      trouve: "<code>add x0, x1, x2</code> : trois opérandes, aucun n'est écrasé sans le vouloir."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste à se mettre d'accord. Rebours lit mieux son écriture à lui. Ce n'est pas grave : tu la connais, maintenant.",
      demande: "En AT&amp;T, deux lignes : mets 3 dans <code>rbx</code>, puis ajoute <code>rbx</code> à <code>rax</code>.",
      montre: ["  movq $44, %rax", "  @"],
      reponses: ["movq $3, %rbx\naddq %rbx, %rax"],
      faux: [
        { t: "mov rbx, 3\nadd rax, rbx", non: "C'est ton écriture. Dans la sienne, la valeur vient d'abord, et chacun porte son signe." },
        { t: "movq 3, %rbx\naddq %rbx, %rax", non: "Sans <code>$</code>, 3 devient une adresse. Rebours pâlit." },
        { t: "movq $3, %rbx\naddq %rax, %rbx", non: "La destination est à droite : c'est <code>rbx</code> que tu as augmenté." },
        { t: "movq %rbx, $3\naddq %rax, %rbx", non: "L'ordre est resté le tien. Retourne chaque ligne." }
      ],
      preuve: { lang: "att", sortie: "47" },
      indices: [
        "La valeur d'abord, la destination ensuite.",
        "<code>$</code> devant un nombre, <code>%</code> devant un tiroir.",
        "Un <code>q</code> au bout de chaque petit mot : huit octets."
      ],
      reussite: "Il exécute sans hésiter. Puis il sort de sa cape une assiette et un mouchoir. « Dix-neuf sur vingt, à l'examen. Il me manquait une réponse. » La 47."
    }
  ],
  fin: "Vos deux feuilles sont côte à côte. Sur la tienne, à droite, tout va vers la gauche. Sur la sienne, à gauche, tout va vers la droite. Les deux visent le même endroit : le milieu, les seize mêmes tiroirs. « On disait la même chose », murmure Rebours. « Depuis le début. »",
  acquis: "Tu sais passer d'une écriture à l'autre, et reconnaître une autre machine.",
  suite: "Dehors, la pilote a tourné la tête. Elle vous a vus, dans l'œil d'Enclume, et elle hurle quelque chose. Ce n'est ni ton écriture, ni celle de Rebours. C'est la langue des capitaines : de grandes phrases, en C. Illico n'en comprend pas un mot."
};
