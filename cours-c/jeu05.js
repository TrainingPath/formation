/* Leçon 5 — « Le Casse à l'envers », épisode 5 : if, == et =, switch et break, && et ||.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "Un signe de trop peu",
  decor: "enfilade-concierge",
  avant: "Pour rendre son butin au dragon de l'Enfilade, Maraude doit passer devant Segmonde, la concierge. Une trolle qui n'a qu'un seul mot.",
  debut: "« Elle ne réfléchit pas, dit Maraude. Elle a des règles. Si ceci, dehors. Si cela, dehors. Il y en a une, une seule, qui laisse entrer. » Flèche en a recopié quelques-unes, la nuit, à la bougie. L'écriture est de Segmonde. Les taches de soupe aussi.",
  but: "Trouve la règle qui ouvre la porte.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Première règle, collée au-dessus de l'évier. Flèche la connaît par cœur : il l'applique chaque matin, en retournant ses poches.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int mains = 2, sacs = 0;", "if (sacs > 0) {", "    printf(\"Dehors\\n\");", "} else if (mains == 2) {", "    printf(\"Entrez\\n\");", "} else {", "    printf(\"Dehors, et vite\\n\");", "}"],
      reponses: ["Entrez"],
      faux: [
        { t: "Dehors", non: "Combien y a-t-il de sacs ? Zéro n'est pas plus grand que zéro." },
        { t: "Dehors, et vite", non: "Le deuxième test est vrai : on ne va pas jusqu'au <code>else</code>." },
        { t: "Entrez\nDehors, et vite", non: "Une seule des trois branches s'exécute." }
      ],
      preuve: { lang: "c" },
      indices: [
        "On teste dans l'ordre, et on s'arrête au premier « oui ».",
        "Le premier test parle des sacs.",
        "Le second parle des mains."
      ],
      reussite: "Pas de sac, deux mains. « Donc on entre les mains vides, comme prévu », dit Tison. Personne ne parle de la petite boîte.",
      trouve: "Une seule branche s'exécute : la première qui est vraie."
    },
    {
      type: "toucher", code: true,
      recit: "La deuxième règle a fait des dégâts. Un ramoneur, trois sacs de suie : on ne l'a jamais revu, ni la suie. Le Mur l'avait pourtant dit, tout bas.",
      demande: "Compilé avec <code>-Wall</code>, à quelle ligne le Mur fait-il une remarque ?",
      choix: [
        { t: "int sacs = 3;", non: "Trois sacs de suie. C'est un fait." },
        { t: "if (sacs == 3) { printf(\"Trois sacs\\n\"); }", non: "Deux signes égal : c'est une question. Bien posée." },
        { t: "if (sacs = 0) { printf(\"Les mains vides\\n\"); }", oui: true },
        { t: "if (sacs < 5) { printf(\"Suspect\\n\"); }", non: "Une comparaison tout à fait ordinaire." }
      ],
      preuve: { lang: "c", refuse: true, options: { averti: true } },
      indices: [
        "Chaque <code>if</code> devrait poser une question.",
        "L'un d'eux ne demande pas : il fait.",
        "Compte les signes égal."
      ],
      reussite: "Un seul signe : elle ne demande pas s'il a zéro sac, elle le <em>décide</em>. Les sacs disparaissent. Et comme zéro, pour elle, c'est non…",
      trouve: "<code>=</code> range, <code>==</code> compare. Un signe de moins, et tout change."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La troisième est un aiguillage : à chaque aile sa destination. Un soir, Flèche a voulu livrer des draps à la cuisine. Il a livré la cuisine <em>et</em> le linge. Il manquait un mot.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int aile = 1;", "switch (aile) {", "    case 1: printf(\"Cuisine\\n\");", "    case 2: printf(\"Linge\\n\"); break;", "    case 3: printf(\"Cave\\n\"); break;", "    default: printf(\"Dehors\\n\");", "}"],
      reponses: ["Cuisine\nLinge"],
      faux: [
        { t: "Cuisine", non: "Rien n'arrête le premier cas : on tombe dans le suivant." },
        { t: "Cuisine\nLinge\nCave\nDehors", non: "Le deuxième cas, lui, finit par un <code>break</code>." },
        { t: "Dehors", non: "<code>aile</code> vaut 1 : il y a un cas pour elle." }
      ],
      preuve: { lang: "c" },
      indices: [
        "On entre au cas 1.",
        "Puis on descend, jusqu'au premier mot qui dit de sortir.",
        "Ce mot est au bout du cas 2."
      ],
      reussite: "Des draps dans la soupe. « On en parle encore », dit Flèche, digne.",
      trouve: "Sans <code>break</code>, on tombe dans le cas suivant."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La dernière feuille est la bonne. Écriture appliquée, aucune tache. Pour entrer, il faut les mains vides, <em>et</em> un badge de la maison : celui du groom, <code>'G'</code>, ou celui de la lingerie, <code>'L'</code>.",
      demande: "Écris la condition : <code>sacs</code> vaut 0, et <code>badge</code> vaut 'G' ou 'L'.",
      montre: ["if (@) {", "    printf(\"Entrez\\n\");", "} else {", "    printf(\"Dehors\\n\");", "}"],
      reponses: [
        "sacs == 0 && (badge == 'G' || badge == 'L')",
        "sacs == 0 && (badge == 'L' || badge == 'G')",
        "(badge == 'G' || badge == 'L') && sacs == 0",
        "(badge == 'L' || badge == 'G') && sacs == 0",
        "!sacs && (badge == 'G' || badge == 'L')",
        "(sacs == 0) && (badge == 'G' || badge == 'L')",
        "(sacs == 0) && ((badge == 'G') || (badge == 'L'))"
      ],
      faux: [
        { t: "sacs == 0 && badge == 'G' || badge == 'L'", non: "Le « et » se colle plus fort que le « ou » : la lingère entrerait avec trois sacs. Ajoute des parenthèses." },
        { t: "sacs == 0 && (badge == 'G' && badge == 'L')", non: "Un badge ne peut pas porter deux lettres à la fois." },
        { t: "sacs == 0 && (badge == 'G' || 'L')", non: "<code>'L'</code> tout seul compte toujours pour vrai : n'importe quel badge passerait." },
        { t: "sacs = 0 && (badge == 'G' || badge == 'L')", non: "Un seul signe égal : pauvre ramoneur." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "0 sac, badge G : Entrez\n0 sac, badge L : Entrez\n0 sac, badge X : Dehors\n3 sacs, badge L : Dehors", dans: ["int essais[4] = {0, 0, 0, 3};", "char badges[4] = {'G', 'L', 'X', 'L'};", "for (int i = 0; i < 4; i++) {", "int sacs = essais[i]; char badge = badges[i];", "printf(\"%d sac%s, badge %c : \", sacs, sacs > 1 ? \"s\" : \"\", badge);", "@", "}"] },
      indices: [
        "Trois petites questions, reliées par un « et » et un « ou ».",
        "Le « ou » concerne seulement le badge : enferme-le dans des parenthèses.",
        "Pour comparer, deux signes égal. Pour une seule lettre, des apostrophes."
      ],
      reussite: "Les mains vides, et un uniforme. C'est tout. En soixante ans, personne n'avait pensé à lire la feuille."
    }
  ],
  fin: "Flèche rapporte quatre uniformes. Celui de Tison est une taille six ans, avec des boutons dorés. « C'est humiliant », dit Tison. Une heure plus tard, il ne l'a toujours pas quitté. Il lui plaît beaucoup.",
  acquis: "Tu sais poser une question en C, et la poser avec deux signes égal.",
  suite: "« Les mains <em>vides</em>, répète Tison. Et la boîte, alors ? » Maraude passe un gant dans sa fourrure. Il n'y a plus de boîte. « Soixante ans de métier, mon petit. » Puis, tout bas : « Demain, repérage. Et on ne touche à <em>rien</em>. »"
};
