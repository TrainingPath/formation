/* Leçon 7 — « Pendant qu'Enclume tombe », épisode 7 : cmp, les drapeaux, les sauts, et l'étiquette qui n'arrête personne.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "Un piège sans « si »",
  decor: "cabine-15",
  decorFin: "cabine-14-ombre",
  avant: "Le passager de trop a quitté son banc. Il reste de lui une caisse percée de trois trous et une feuille de salade. À bord, il n'y a qu'un endroit où se cacher : la tête.",
  debut: "Le piège est simple. On range 44 dans <code>rbx</code>, on s'assoit, on attend. Puis on regarde. Si le nombre a changé, quelqu'un est passé. « Et là, on crie », dit Tison. Seulement, « si », Illico ne connaît pas. Il compare. Ensuite il saute, ou il ne saute pas.",
  but: "Prends sur le fait la personne qui se sert des tiroirs.",
  etapes: [
    {
      type: "toucher",
      recit: "Avant de tendre un piège, on vérifie ses outils. Tison craint qu'en comparant, Illico n'abîme ce qu'il compare.",
      demande: "Que contient <code>rax</code> après ces deux lignes ?",
      montre: ["mov rax, 44", "cmp rax, 5"],
      choix: [
        { t: "39", non: "Il a bien fait la soustraction, mais « pour voir ». Il n'a pas gardé le résultat." },
        { t: "44", oui: true },
        { t: "0, parce que les deux nombres sont différents", non: "Égal ou pas, cela se note ailleurs : dans les drapeaux." }
      ],
      preuve: { lang: "asm", sortie: "44" },
      indices: [
        "<code>cmp</code> fait une soustraction.",
        "Mais elle est « fictive ».",
        "Seuls les petits drapeaux ont bougé."
      ],
      reussite: "Illico a levé un petit drapeau, l'a regardé, et n'a touché à rien. Le nombre est intact.",
      trouve: "<code>cmp</code> soustrait « pour voir » : il ne change que les drapeaux."
    },
    {
      type: "toucher", code: true,
      recit: "On a mis 44 dans <code>rbx</code>. Si quelqu'un y touche, Illico doit sauter jusqu'à <code>intrus</code>. Que le nombre ait grandi ou rapetissé, peu importe.",
      demande: "Quel saut choisir ?",
      montre: ["  cmp rbx, 44", "  @ intrus", "  mov rax, 0", "  jmp fin", "intrus:", "  mov rax, 1", "fin:"],
      choix: [
        { t: "je", non: "Celui-là crie quand <em>rien</em> n'a bougé." },
        { t: "jg", non: "Et si le nombre a diminué ? Le piège resterait muet." },
        { t: "jne", oui: true },
        { t: "jmp", non: "Celui-là saute toujours. Tison crierait toute la journée." }
      ],
      preuve: { lang: "asm", sortie: "11", dans: ["mov rbx, 44", "call essai", "mov r12, rax", "mov rbx, 40", "call essai", "imul r12, 10", "add r12, rax", "mov rbx, 48", "call essai", "imul r12, 10", "add r12, rax", "mov rax, r12", "jmp montrer", "essai:", "@", "ret"] },
      indices: [
        "<code>j</code> pour <em>jump</em>, puis la condition.",
        "<em>Equal</em>, <em>not equal</em>, <em>less</em>, <em>greater</em>.",
        "On veut sauter dès que c'est différent."
      ],
      reussite: "Le piège est tendu. « S'il est différent, saute. » Tison prend une très grande inspiration, et la garde.",
      trouve: "<code>je</code> : égal. <code>jne</code> : différent. <code>jl</code>, <code>jg</code> : plus petit, plus grand."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Un essai à vide. Tison a recopié le piège de mémoire : on ajoute 1 si tout est calme, 10 s'il y a quelqu'un. Il a oublié une ligne.",
      demande: "Personne n'a touché à rien. Combien vaut <code>rax</code> ?",
      montre: ["  mov rax, 0", "  mov rbx, 44", "  cmp rbx, 44", "  jne intrus", "  add rax, 1", "intrus:", "  add rax, 10"],
      reponses: ["11"],
      faux: [
        { t: "1", non: "Une étiquette n'arrête personne. Illico passe devant, et continue." },
        { t: "10", non: "Les deux nombres sont égaux : il n'a pas sauté." },
        { t: "0", non: "Il a fait au moins une des deux additions." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Égaux : <code>jne</code> ne saute pas.",
        "Il fait donc la ligne suivante.",
        "Et après elle, qu'est-ce qui l'empêche de descendre encore ?"
      ],
      reussite: "Onze : « tout est calme » et « il y a quelqu'un », en même temps. Tison crie, s'excuse, et crie encore.",
      trouve: "Une étiquette n'arrête personne : il faut un <code>jmp</code> pour passer par-dessus."
    },
    {
      type: "toucher",
      recit: "Sur le petit cadran, on lit -4. Tison a pris <code>jb</code> au lieu de <code>jl</code>, « parce que c'est plus court à dire ». Celui-là compare sans regarder les signes.",
      demande: "-4 est plus petit que 5. Illico saute-t-il ?",
      montre: ["  mov rax, 0", "  mov rbx, -4", "  cmp rbx, 5", "  jb petit", "  jmp fin", "petit:", "  mov rax, 1", "fin:"],
      choix: [
        { t: "Oui : -4 est plus petit que 5", non: "Avec <code>jl</code>, oui. Mais <code>jb</code> ne sait pas ce qu'est un signe moins." },
        { t: "Non : sans son signe, -4 devient un nombre gigantesque", oui: true },
        { t: "Il refuse de comparer un nombre négatif", non: "Il ne refuse rien : pour lui, ce ne sont que des bits." }
      ],
      preuve: { lang: "asm", sortie: "0" },
      indices: [
        "Un tiroir ne contient que des bits.",
        "<code>jl</code> et <code>jg</code> lisent un signe dans ces bits. <code>jb</code> et <code>ja</code>, non.",
        "Lu sans signe, un nombre négatif tombe tout en haut."
      ],
      reussite: "Dix-huit milliards de milliards : voilà comment <code>jb</code> lit -4. « Alors on est très, très haut », dit Tison, rassuré. Vous lui rendez le bon saut.",
      trouve: "<code>jl</code>, <code>jg</code> : avec le signe. <code>jb</code>, <code>ja</code> : sans."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il n'y a plus qu'à attendre. Tison veut bien dormir, d'un œil. Les bruits de pas se comptent dans <code>rcx</code>. Trois, c'est la tuyauterie. Au-delà, on le réveille.",
      demande: "En deux lignes : si <code>rcx</code> est plus grand que 3, saute à <code>reveil</code>.",
      montre: ["  @", "  mov rax, 0", "  jmp fin", "reveil:", "  mov rax, 1", "fin:"],
      reponses: ["cmp rcx, 3\njg reveil", "cmp rcx, 4\njge reveil"],
      faux: [
        { t: "cmp rcx, 3\njge reveil", non: "Trois coups, c'est la tuyauterie. On ne le réveille qu'au quatrième." },
        { t: "cmp rcx, 3\njl reveil", non: "Tu le réveilles quand tout est calme." },
        { t: "jg reveil\ncmp rcx, 3", non: "On ne peut pas sauter selon une comparaison qui n'est pas encore faite." },
        { t: "cmp 3, rcx\njl reveil", non: "Le nombre écrit en dur va à droite. Illico refuse l'autre sens." },
        { t: "if rcx > 3 jmp reveil", non: "Illico n'a pas de « si ». Il compare, puis il saute." }
      ],
      preuve: { lang: "asm", sortie: "1", dans: ["mov rcx, 2", "call essai", "mov r12, rax", "mov rcx, 3", "call essai", "imul r12, 10", "add r12, rax", "mov rcx, 4", "call essai", "imul r12, 10", "add r12, rax", "mov rax, r12", "jmp montrer", "essai:", "cmp rcx, rcx", "@", "ret"] },
      indices: [
        "Une ligne pour comparer, une ligne pour sauter.",
        "Le tiroir d'abord, le nombre ensuite.",
        "Plus grand, avec le signe : <em>greater</em>."
      ],
      reussite: "Un pas. Deux. Trois. Vous retenez votre souffle. Quatre."
    }
  ],
  fin: "Tison hurle. De l'autre côté du mur, quelqu'un hurle aussi, et le tiroir <code>rbx</code> se referme d'un coup sec. Une lampe s'allume. Sur la paroi se dresse une ombre immense : une cape, un chapeau pointu. Il y a un magicien dans cette tête. Et vous venez de lui faire très peur.",
  acquis: "Tu sais comparer, choisir le bon saut, et construire un « si » à la main.",
  suite: "« Il est énorme », souffle Tison. Il reste quatorze secondes. Et en cherchant un endroit où vous cacher, vous venez de trouver les ordres de l'aile droite. Un coup d'aile, c'est quelques lignes. Pour freiner Enclume, il en faudrait plusieurs. Beaucoup."
};
