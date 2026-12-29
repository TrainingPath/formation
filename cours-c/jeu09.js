/* Leçon 9 — « Le Casse à l'envers », épisode 9 : les chaînes, le '\0', strlen, strcmp, parcourir un mot.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "L'aile des Échos",
  decor: "enfilade",
  avant: "La loge est passée, de justesse. Pour atteindre l'escalier du dragon, il faut traverser l'aile des Échos.",
  debut: "Ici, un mot ne s'arrête que si on lui dit de s'arrêter. Au bout, il faut poser un silence : <code>'\\0'</code>. On ne le voit pas, on ne l'entend pas, et il lui faut une place, comme à n'importe quelle lettre. Tison a déjà les deux pattes sur la bouche.",
  but: "Traverse l'aile des Échos sans laisser un mot ouvert.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Un mot, dit Flèche en bougeant à peine les lèvres, c'est une rangée de lettres. Plus une chambre pour le silence. » Il y a donc deux façons de le mesurer.",
      demande: "Qu'affiche ce programme ? (<code>%zu</code> affiche une taille.)",
      montre: ["char mot[] = \"Tison\";", "printf(\"%zu\\n\", strlen(mot));", "printf(\"%zu\\n\", sizeof(mot));"],
      reponses: ["5\n6"],
      faux: [
        { t: "5\n5", non: "<code>strlen</code> compte les lettres. <code>sizeof</code> compte les places, silence compris." },
        { t: "6\n6", non: "<code>strlen</code> ne compte pas le silence." },
        { t: "6\n5", non: "C'est l'inverse : laquelle des deux compte aussi la dernière place ?" }
      ],
      preuve: { lang: "c" },
      indices: [
        "Compte les lettres de « Tison ».",
        "Ajoute le silence que personne ne voit.",
        "L'une des lignes donne la longueur du mot, l'autre la taille de la rangée."
      ],
      reussite: "Cinq lettres, six places. Tison trouve flatteur de prendre plus de place qu'on ne croit.",
      trouve: "Un texte prend une place de plus que ses lettres, pour le <code>'\\0'</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Tison murmure son nom, une seule fois, pour essayer. Il n'a pas prévu la dernière place. Le mot part, passe devant vous, entre chez le voisin, et continue.",
      demande: "Combien de places faut-il réserver, au minimum ?",
      montre: ["char mot[@] = \"Tison\";", "printf(\"%s\\n\", mot);"],
      choix: [
        { t: "5", non: "Les lettres y sont, mais le silence est resté dehors. Le mot n'a plus de fin." },
        { t: "4", non: "Même le « n » n'entre pas." },
        { t: "6", oui: true },
        { t: "1", non: "Un T, et le néant." }
      ],
      preuve: { lang: "c", sortie: "Tison" },
      indices: [
        "Une place par lettre.",
        "Et une pour ce qui ne s'entend pas.",
        "C'est ce que disait <code>sizeof</code>."
      ],
      reussite: "Trop tard, l'écho revient, avec ce qu'il a ramassé à côté : « <em>Tison… demain, c'est promis, je reviens demain…</em> » Une voix d'enfant. Personne, ici, n'est un enfant.",
      trouve: "Sans <code>'\\0'</code>, la lecture continue chez le voisin."
    },
    {
      type: "toucher", code: true,
      recit: "Une grille. « Mot de passe ? » Flèche vous l'a dit : c'est <em>linge</em>. Encore faut-il que la grille compare les <em>lettres</em>, et pas les deux bouts de papier où elles sont écrites.",
      demande: "Quelle condition reconnaît le bon mot ?",
      montre: ["char mot[] = \"linge\";", "if (@) {", "    printf(\"Passez\\n\");", "}"],
      choix: [
        { t: "mot == \"linge\"", non: "Tu compares deux adresses : deux papiers différents, même s'ils disent la même chose." },
        { t: "mot = \"linge\"", non: "Un tableau ne se remplace pas d'un signe égal. Et ce n'est même pas une question." },
        { t: "strcmp(mot, \"linge\")", non: "Quand c'est pareil, elle rend zéro. Et zéro, dans un <code>if</code>, c'est non." },
        { t: "strcmp(mot, \"linge\") == 0", oui: true }
      ],
      preuve: { lang: "c", sortie: "Passez" },
      indices: [
        "Il existe une fonction pour comparer deux textes, lettre à lettre.",
        "Elle rend zéro quand elle ne trouve aucune différence.",
        "Il faut donc vérifier que sa réponse vaut zéro."
      ],
      reussite: "Zéro différence. La grille s'efface sans grincer.",
      trouve: "<code>strcmp(a, b) == 0</code> : les deux textes sont pareils."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière salle : ici, on épelle. Une lettre, un tiret, une lettre, un tiret. Et on s'arrête au silence, pas après. Tout le monde regarde Tison. Tison hoche la tête, très sérieux.",
      demande: "Écris la boucle <code>for</code> qui parcourt <code>mot</code> jusqu'au <code>'\\0'</code>, et affiche chaque lettre suivie d'un tiret. Le compteur s'appelle <code>i</code>.",
      montre: ["char mot[] = \"linge\";", "@"],
      reponses: [
        "for (int i = 0; mot[i] != '\\0'; i++) {\n    printf(\"%c-\", mot[i]);\n}",
        "for (int i = 0; mot[i] != '\\0'; i++) printf(\"%c-\", mot[i]);",
        "for (int i = 0; mot[i]; i++) {\n    printf(\"%c-\", mot[i]);\n}",
        "for (int i = 0; mot[i] != 0; i++) {\n    printf(\"%c-\", mot[i]);\n}",
        "for (int i = 0; i < strlen(mot); i++) {\n    printf(\"%c-\", mot[i]);\n}"
      ],
      faux: [
        { t: "for (int i = 0; mot[i] != '0'; i++) {\n    printf(\"%c-\", mot[i]);\n}", non: "Ça, c'est le chiffre zéro, celui qu'on voit. Le silence s'écrit avec une barre penchée devant." },
        { t: "for (int i = 1; mot[i] != '\\0'; i++) {\n    printf(\"%c-\", mot[i]);\n}", non: "Tu as sauté la première lettre." },
        { t: "for (int i = 0; mot[i] != '\\0'; i++) {\n    printf(\"%s-\", mot[i]);\n}", non: "<code>%s</code> attend un texte entier. Ici, tu n'as qu'une lettre." },
        { t: "for (int i = 0; i <= 6; i++) {\n    printf(\"%c-\", mot[i]);\n}", non: "Tu vas trop loin : après le silence, c'est chez le voisin." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "l-i-n-g-e-", dans: ["@", "printf(\"\\n\");"] },
      indices: [
        "On part de la lettre zéro.",
        "On continue tant que la lettre n'est pas le silence.",
        "Dans le corps : le marqueur d'une seule lettre, un tiret, et la lettre numéro <code>i</code>."
      ],
      reussite: "L, i, n, g, e. Puis rien. Un vrai silence, tout neuf, bien fermé."
    }
  ],
  fin: "Derrière vous, l'écho finit par s'éteindre. <em>Demain, c'est promis…</em> « C'était qui ? » chuchote Tison. Maraude a les yeux très brillants derrière son masque. « Personne, dit-elle. Quelqu'un qui n'a pas fini sa phrase. »",
  acquis: "Tu sais où finit un texte, en C, et ce qui arrive quand il ne finit pas.",
  suite: "Au bout de l'aile, une porte sans plaque. Flèche blêmit : chez un lézard, ça donne du jaune. « La porte zéro. <code>NULL</code>. On ne l'ouvre pas. Il n'y a <em>rien</em> derrière. Et c'est bien pire que quelque chose. »"
};
