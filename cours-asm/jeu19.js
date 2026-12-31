/* Leçon 19 — « Pendant qu'Enclume tombe », épisode 19 : -O0 et -O2, ce que l'optimiseur retire, lea pour calculer.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "Sans un geste de trop",
  decor: "porte-3",
  avant: "Les ordres de la capitaine Aplomb sont traduits, mot à mot. C'est exact, et c'est beaucoup trop long : Illico s'est assis, et il reste trois secondes.",
  debut: "Traduite mot à mot, la manœuvre pose chaque nombre sur la pile, le reprend, le repose. « C'est propre », dit Rebours. « C'est interminable », dit Tison, qui arrache le ruban adhésif avec les dents. La molette tourne. Le travail reste le même. Les détours, non.",
  but: "Raccourcis la manœuvre, sans changer ce qu'elle fait.",
  etapes: [
    {
      type: "toucher",
      recit: "On commence petit. En <code>-O0</code>, cette pièce fait huit lignes : un cadre, deux dépôts sur la pile, deux reprises… Rebours met la molette sur <code>-O2</code>.",
      demande: "Que reste-t-il ?",
      montre: ["int poussee(int ailes, int force) {", "    return ailes * force;", "}"],
      choix: [
        { t: "Huit lignes, mais plus rapides", non: "Ce ne sont pas les mêmes en plus vite : ce sont moins de lignes." },
        { t: "Trois lignes : copier, multiplier, revenir", oui: true },
        { t: "Aucune : il connaît déjà la réponse", non: "Il ne connaît ni <code>ailes</code> ni <code>force</code> : elles viennent de l'appelant." }
      ],
      preuve: { lang: "c-asm", sortie: "mov eax, edi\nimul eax, esi\nret", options: { niveau: "-O2" } },
      indices: [
        "Les deux arguments arrivent déjà dans des tiroirs.",
        "Pourquoi les poser sur la pile, si c'est pour les reprendre ?",
        "Il faut quand même calculer, et rendre la main."
      ],
      reussite: "Trois lignes. Illico, sans se lever, rapproche un peu sa chaise.",
      trouve: "<code>-O2</code> garde les valeurs dans les registres : plus d'allers et retours."
    },
    {
      type: "toucher",
      recit: "Tison a écrit une fonction, lui aussi. Il a calculé son nombre porte-bonheur au passage, « au cas où ». Personne ne s'en sert.",
      demande: "En <code>-O2</code>, que reste-t-il de cette fonction ?",
      montre: ["int gestes(void) {", "    int bonheur = 9 * 9;", "    return 2 + 1;", "}"],
      choix: [
        { t: "Une addition, puis <code>ret</code>", non: "Deux plus un, cela fera toujours trois. Autant le savoir d'avance." },
        { t: "Les deux calculs, dans l'ordre", non: "Le premier ne sert à rien : son résultat n'est jamais lu." },
        { t: "<code>mov eax, 3</code>, puis <code>ret</code>", oui: true }
      ],
      preuve: { lang: "c-asm", sortie: "mov eax, 3\nret", options: { niveau: "-O2" } },
      indices: [
        "Ce dont personne ne se sert peut disparaître.",
        "Ce qui est constant se calcule avant de partir.",
        "Il ne reste qu'à rendre la réponse, dans <code>eax</code>."
      ],
      reussite: "Le porte-bonheur a disparu. Tison le cherche sous le meuble. « Il était mort, explique Rebours. On dit : du code mort. »",
      trouve: "Un calcul constant est fait d'avance. Un calcul inutile disparaît."
    },
    {
      type: "toucher", code: true,
      recit: "« Multiplier par huit, dit Rebours, c'est long. On peut faire glisser les bits. » Vous échangez un regard : vous, vous le savez depuis treize heures.",
      demande: "Quelle ligne multiplie <code>rax</code> par 8, sans <code>imul</code> ?",
      montre: ["  mov rax, 5", "  @"],
      choix: [
        { t: "shl rax, 8", non: "Huit crans, c'est fois 256. Les ailes n'y résisteraient pas." },
        { t: "shr rax, 3", non: "Vers la droite, on divise." },
        { t: "shl rax, 3", oui: true },
        { t: "add rax, 8", non: "Plus huit, ce n'est pas fois huit." }
      ],
      preuve: { lang: "asm", sortie: "40" },
      indices: [
        "Un cran à gauche double le nombre.",
        "Doubler combien de fois pour faire huit fois ?",
        "Deux, quatre, huit."
      ],
      reussite: "Quarante. Un seul geste, et personne n'a multiplié. Illico se lève à moitié.",
      trouve: "Fois 2, 4, 8 : des décalages de 1, 2, 3 crans."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La dernière pièce doit rendre <code>rdi</code> fois 8, plus 5. En trois gestes, on y arrive. On n'a de temps que pour un, et pour revenir. Rebours sourit : il existe une instruction qui calcule une adresse sans aller la lire.",
      demande: "En deux lignes, mets <code>rdi*8 + 5</code> dans <code>rax</code>, puis reviens.",
      montre: ["poussee:", "  @"],
      reponses: ["lea rax, [rdi*8 + 5]\nret"],
      faux: [
        { t: "mov rax, [rdi*8 + 5]\nret", non: "Avec <code>mov</code>, Illico va ouvrir la boîte qui porte ce numéro. On ne voulait que le numéro." },
        { t: "mov rax, rdi\nshl rax, 3\nadd rax, 5\nret", marche: true, non: "C'est juste, en trois gestes. Il existe plus court : un calcul d'adresse." },
        { t: "lea rax, [rdi*8 + 5]", non: "Et comment Illico revient-il ?" },
        { t: "lea rax, [rdi + 5]\nret", non: "Il manque la multiplication. Dans les crochets, elle est permise : fois 1, 2, 4 ou 8." }
      ],
      preuve: { lang: "asm", sortie: "45", dans: ["mov rdi, 5", "call poussee", "jmp montrer", "@", "mov rax, 0", "jmp montrer"] },
      indices: [
        "Trois lettres, pour <em>load effective address</em>.",
        "Entre les crochets, on a le droit de multiplier et d'ajouter.",
        "Et l'on n'oublie pas de rendre la main."
      ],
      reussite: "Un calcul, un retour. Une adresse où personne n'ira jamais. Illico se lève, et range sa chaise contre le mur."
    }
  ],
  fin: "Vous repassez sur tout le reste. Plus rien sur la pile pour rien. Quarante lignes, puis douze. Rebours copie sa moitié, penché sur sa feuille penchée. Dehors, la capitaine a presque rejoint le petit dragon. Presque. Il manque la longueur d'une main.",
  acquis: "Tu sais ce qu'un optimiseur retire, et tu sais lire ce qu'il laisse.",
  suite: "Il ne reste qu'à tout mettre sur une seule feuille : prévenir, compter, additionner, annoncer. Du premier <code>push</code> au dernier <code>ret</code>. Et quelqu'un devra parler aux voyageurs. Tison a déjà la bouche ouverte."
};
