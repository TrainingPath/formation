/* Leçon 18 — « Pendant qu'Enclume tombe », épisode 18 : ce que gcc -S fait d'une variable, d'un if, d'un while.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "La langue des capitaines",
  decor: "plongeon-4",
  avant: "L'Autre s'appelle Rebours. Il est apprenti pilote, et il essayait, lui aussi, de sauver tout le monde. Dehors, la pilote vient de vous voir. Elle crie ses ordres en C.",
  debut: "« C'est la capitaine Aplomb », dit Rebours, au garde-à-vous. Elle tombe tête la première, et sa voix ne tremble pas. Elle dit « si ». Elle dit « tant que ». Illico n'a ni l'un ni l'autre. Il va falloir couper chaque phrase en tout petits morceaux.",
  but: "Traduis les ordres de la capitaine en gestes minuscules.",
  etapes: [
    {
      type: "toucher",
      recit: "Rebours a un traducteur : <code>gcc -S -O0 -masm=intel</code>. Il ne simplifie rien. Chaque variable reçoit sa case à elle, sur la pile.",
      demande: "Que devient la première ligne, <code>int retard = 40;</code> ?",
      montre: ["int f(void) {", "    int retard = 40;", "    return retard;", "}"],
      choix: [
        { t: "<code>retard db 40</code>", non: "Un <code>int</code> prend quatre octets. Et une variable locale ne va pas dans <code>.data</code>." },
        { t: "<code>mov DWORD PTR [rbp-4], 40</code>", oui: true },
        { t: "<code>push retard</code>", non: "Le nom a disparu à la traduction. Il ne reste que l'endroit." },
        { t: "Rien : elle sera calculée plus tard", non: "En <code>-O0</code>, il traduit tout, mot à mot." }
      ],
      preuve: { lang: "c-asm", sortie: "push rbp\nmov rbp, rsp\nmov DWORD PTR [rbp-4], 40\nmov eax, DWORD PTR [rbp-4]\npop rbp\nret" },
      indices: [
        "Une variable locale vit dans le cadre de la fonction.",
        "Son adresse se compte à partir de <code>rbp</code>.",
        "<code>DWORD</code> : quatre octets."
      ],
      reussite: "Le nom « retard » n'existe plus. Il n'y a plus qu'une case, quatre octets sous <code>rbp</code>, et 40 dedans.",
      trouve: "Une variable locale devient une case de la pile : <code>[rbp-4]</code>."
    },
    {
      type: "toucher", code: true,
      recit: "« Si on est en retard, on plie les ailes ! » Pour Illico, cela se dit à l'envers : si l'on n'est <em>pas</em> en retard, on passe par-dessus.",
      demande: "Quel saut passe par-dessus le pliage ?",
      montre: ["  ; if (retard > 0) { plier = 1; }", "  cmp rax, 0", "  @ suite", "  mov rbx, 1", "suite:"],
      choix: [
        { t: "jg", non: "Celui-là saute quand on <em>est</em> en retard. On ne plierait jamais au bon moment." },
        { t: "je", non: "Et si l'on avait de l'avance ? Un nombre négatif n'est pas égal à zéro." },
        { t: "jmp", non: "Il sauterait à tous les coups. Les ailes resteraient ouvertes." },
        { t: "jle", oui: true }
      ],
      preuve: { lang: "asm", sortie: "100", dans: ["mov rax, 40", "call essai", "mov r12, rbx", "mov rax, 0", "call essai", "imul r12, 10", "add r12, rbx", "mov rax, -5", "call essai", "imul r12, 10", "add r12, rbx", "mov rax, r12", "jmp montrer", "essai:", "mov rbx, 0", "@", "ret"] },
      indices: [
        "On saute quand la condition est <em>fausse</em>.",
        "Le contraire de « plus grand que zéro ».",
        "<em>Less or equal</em>."
      ],
      reussite: "Le « si » est devenu un « sauf si ». Rebours, qui fait tout à l'envers, trouve cela limpide.",
      trouve: "Un <code>if</code> : comparer, puis sauter par-dessus si la condition est fausse."
    },
    {
      type: "ordonner",
      recit: "« Tant qu'on est en retard, dix pas de moins ! » Un « tant que », c'est un « si » qui remonte. Tison a noté les morceaux au vol.",
      demande: "Remets la traduction dans l'ordre.",
      montre: ["; while (retard > 0) { retard -= 10; }", "tant_que:", "@", "fin:"],
      morceaux: [
        "  cmp rax, 0",
        "  jle fin",
        "  sub rax, 10",
        "  jmp tant_que"
      ],
      preuve: { lang: "asm", sortie: "-5", dans: ["mov rax, 0", "call essai", "imul rax, 1000", "mov r12, rax", "mov rax, 35", "call essai", "add rax, r12", "jmp montrer", "essai:", "@", "ret"] },
      indices: [
        "La condition se vérifie avant le premier tour.",
        "Si elle est fausse, on sort.",
        "Sinon on travaille, et on remonte."
      ],
      reussite: "Quarante, trente, vingt, dix. Enclume se tasse, serre les ailes, et le vent change de note. Elle remonte sur eux. Enfin, elle descend sur eux.",
      trouve: "Un <code>while</code> : tester, sortir si c'est faux, travailler, remonter."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier ordre, crié deux fois : <code>if (distance &lt; 10) { ouvrir(); }</code>. « Pas avant, dit Rebours. Et pas à dix. À <em>moins</em> de dix. »",
      demande: "Traduis-le en trois lignes. <code>distance</code> est dans <code>rax</code>, et l'on passe par-dessus en allant à <code>suite</code>.",
      montre: ["  @", "suite:"],
      reponses: ["cmp rax, 10\njge suite\ncall ouvrir", "cmp rax, 9\njg suite\ncall ouvrir"],
      faux: [
        { t: "cmp rax, 10\njl suite\ncall ouvrir", non: "Tu passes par-dessus quand il faut ouvrir. Prends la condition contraire." },
        { t: "cmp rax, 10\njg suite\ncall ouvrir", non: "À dix tout rond, on ouvrirait déjà. La capitaine a dit moins." },
        { t: "cmp rax, 10\njl ouvrir", non: "En sautant dans la pièce, personne n'a noté où revenir." },
        { t: "cmp rax, 10\ncall ouvrir", non: "Tu compares, et tu ouvres quand même. Il manque un saut." }
      ],
      preuve: { lang: "asm", sortie: "655", dans: ["mov rax, 9", "call essai", "mov r12, rbx", "mov rax, 10", "call essai", "imul r12, 10", "add r12, rbx", "mov rax, 40", "call essai", "imul r12, 10", "add r12, rbx", "mov rax, r12", "jmp montrer", "ouvrir:", "mov rbx, 1", "ret", "essai:", "mov rbx, 0", "@", "add rbx, 5", "ret"] },
      indices: [
        "Comparer, sauter par-dessus, appeler.",
        "Le contraire de « plus petit que ».",
        "Dix compris, on passe : <em>greater or equal</em>."
      ],
      reussite: "Rebours relit, à l'endroit, puis à l'envers. C'est juste. Dehors, la capitaine commence à lever un pouce. Cela va lui prendre vingt minutes."
    }
  ],
  fin: "Vous posez la dernière feuille sur la pile des autres. La traduction est complète. Elle est exacte. Elle est très, très longue. Illico la regarde. Il regarde l'horloge. Puis il tire une chaise, et il s'assoit. En dix-huit heures, c'est la première fois.",
  acquis: "Tu sais ce que deviennent une variable, un <code>if</code> et un <code>while</code>.",
  suite: "« Trop long », dit Tison. Cette fois, il a raison. Traduire mot à mot, c'est sûr, et c'est lent. Sur le côté de <code>gcc</code>, il y a une petite molette : <code>-O0</code>, <code>-O1</code>, <code>-O2</code>. Quelqu'un l'a bloquée avec du ruban adhésif."
};
