/* Leçon 15 — « Le Casse à l'envers », épisode 15 : macros, garde d'inclusion, .h et .c, compiler plusieurs fichiers.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "La promesse et l'acte",
  decor: "tas",
  avant: "L'équipe a trouvé la place de la bille. Mais une petite grille s'est refermée dessus, avec une serrure rouillée.",
  debut: "La quatrième clé tourne sans un bruit. Quelqu'un a huilé la serrure. Derrière la grille, une feuille, une seule. « Dans ce château, dit Flèche, une promesse s'affiche dans un fichier <code>.h</code>. L'acte se range dans un <code>.c</code>. Ça, c'est une promesse. Mais où est l'acte ? »",
  but: "À chaque promesse, trouve son acte.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Avant le compilateur passe le préprocesseur. Il ne calcule rien : il remplace un mot par un autre, bêtement, au caractère près. « C'est le perroquet de la maison », dit Flèche.",
      demande: "Qu'affiche ce programme ?",
      montre: ["#define DOUBLE(x) x * 2", "", "int main(void) {", "    printf(\"%d\\n\", DOUBLE(3 + 1));", "    return 0;", "}"],
      reponses: ["5"],
      faux: [
        { t: "8", non: "Avec des parenthèses, oui. Mais ici, il n'y en a pas : écris mot pour mot ce que le perroquet recopie." },
        { t: "7", non: "La multiplication passe devant l'addition. Laquelle des deux a le 2 ?" },
        { t: "3 + 1 * 2", non: "C'est bien ce qu'il recopie. Il reste à le calculer." }
      ],
      preuve: { lang: "c" },
      indices: [
        "À la place de <code>x</code>, il recopie tout ce qu'il y a entre les parenthèses.",
        "Cela donne trois nombres, un plus et un fois.",
        "Le fois se calcule en premier."
      ],
      reussite: "Cinq. Il a recopié « 3 + 1 * 2 », et la multiplication est passée devant. « Mettez-lui des parenthèses <em>partout</em>, soupire Flèche. Un perroquet n'a aucun jugement. »",
      trouve: "Une macro recopie du texte : on l'entoure de parenthèses."
    },
    {
      type: "toucher", code: true,
      recit: "La même promesse a été recopiée deux fois, par deux personnes consciencieuses. Le C croit qu'on se moque de lui. Il faut un petit gardien, qui se souvient qu'on est déjà passé.",
      demande: "Quelle ligne manque à la place du trou ?",
      montre: ["// --- place.h ---", "#ifndef PLACE_H", "@", "struct Place { int numero; };", "#endif", "// --- main.c ---", "#include <stdio.h>", "#include \"place.h\"", "#include \"place.h\"", "int main(void) {", "    struct Place p = {4100};", "    printf(\"%d\\n\", p.numero);", "    return 0;", "}"],
      choix: [
        { t: "#include \"place.h\"", non: "Un fichier qui se recopie dans lui-même, qui se recopie dans lui-même… Flèche a le vertige." },
        { t: "#define PLACE_H", oui: true },
        { t: "#endif", non: "Tu fermes la porte avant que le gardien ait pu noter quoi que ce soit." },
        { t: "#define PLACE", non: "Il note un autre nom que celui qu'il demande. La fois suivante, il ne se souvient de rien." }
      ],
      preuve: { lang: "c", sortie: "4100" },
      indices: [
        "La première ligne demande : ce mot est-il <em>inconnu</em> ?",
        "Il faut donc le faire connaître, tout de suite après.",
        "C'est l'instruction du perroquet, avec exactement le même mot."
      ],
      reussite: "« Déjà passé », dit le gardien, et il ne recopie plus rien. Porte 4100. Tiens. C'est là qu'on tourne.",
      trouve: "Le garde : <code>#ifndef</code>, <code>#define</code>, puis <code>#endif</code> à la fin."
    },
    {
      type: "toucher", code: true,
      recit: "Trois feuilles pour la grille : <code>main.c</code>, qui demande qu'on ouvre ; <code>porte.h</code>, qui promet d'ouvrir ; <code>porte.c</code>, qui ouvre. On les présente à <code>gcc</code>. Enfin, pas toutes.",
      demande: "Quels fichiers faut-il lui donner ?",
      montre: ["gcc -Wall @ -o grille"],
      choix: [
        { t: "main.c", non: "« <em>undefined reference</em> », répond la grille. On a promis d'ouvrir, et personne ne vient." },
        { t: "main.c porte.h", non: "La promesse, <code>#include</code> la recopie déjà. C'est l'acte qui manque." },
        { t: "main.c porte.c", oui: true },
        { t: "porte.c", non: "Celle-là sait ouvrir. Mais personne ne commence : où est <code>main</code> ?" }
      ],
      preuve: { lang: "c", sortie: "La grille s'ouvre.", dans: ["@", "// --- porte.h ---", "#ifndef PORTE_H", "#define PORTE_H", "void ouvrir(void);", "#endif", "// --- porte.c ---", "#include <stdio.h>", "#include \"porte.h\"", "void ouvrir(void) { printf(\"La grille s'ouvre.\\n\"); }", "// --- main.c ---", "#include \"porte.h\"", "int main(void) {", "    ouvrir();", "    return 0;", "}"] },
      indices: [
        "Un fichier <code>.h</code> est recopié par <code>#include</code> : on ne le donne pas.",
        "Il faut tous les autres.",
        "Celui qui commence, et celui qui ouvre."
      ],
      reussite: "Les deux feuilles se collent l'une à l'autre, et la grille s'ouvre d'un doigt. Derrière, la première feuille attend toujours. Tu la retournes.",
      trouve: "On donne à <code>gcc</code> tous les <code>.c</code>, jamais les <code>.h</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une promesse d'une ligne, sans son acte. Elle prend un jour, et rend le jour d'après. Elle est affichée ici depuis soixante ans. Personne n'a jamais écrit la suite.",
      demande: "Écris <code>promesse.c</code> : inclus <code>promesse.h</code>, puis définis <code>demain</code>, qui rend <code>jour + 1</code>.",
      montre: ["// --- promesse.h ---", "#ifndef PROMESSE_H", "#define PROMESSE_H", "int demain(int jour);", "#endif", "// --- promesse.c ---", "@"],
      reponses: [
        "#include \"promesse.h\"\n\nint demain(int jour) {\n    return jour + 1;\n}",
        "#include \"promesse.h\"\n\nint demain(int jour) {\n    return 1 + jour;\n}",
        "#include \"promesse.h\"\n\nint demain(int jour) {\n    return (jour + 1);\n}"
      ],
      faux: [
        { t: "#include \"promesse.h\"\n\nint demain(int jour);", non: "Encore une promesse. On en a déjà une, depuis soixante ans." },
        { t: "int demain(int jour) {\n    return jour + 1;\n}", marche: true, non: "L'acte est juste, mais il ne dit pas de quelle promesse il parle. Inclus <code>promesse.h</code> avant." },
        { t: "#include <promesse.h>\n\nint demain(int jour) {\n    return jour + 1;\n}", non: "Les chevrons, c'est pour les fichiers du système. Les nôtres se mettent entre guillemets." },
        { t: "#include \"promesse.h\"\n\nint demain(int jour) {\n    return jour;\n}", non: "Ça, c'est aujourd'hui." },
        { t: "#include \"promesse.h\"\n\nint demain(int jour) {\n    jour + 1;\n}", non: "Le calcul est fait, mais rien n'est rendu. C'est tout le problème, dans cette histoire." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "Après le jour 1, le jour 2.", dans: ["@", "// --- main.c ---", "#include <stdio.h>", "#include \"promesse.h\"", "int main(void) {", "    printf(\"Après le jour 1, le jour %d.\\n\", demain(1));", "    return 0;", "}"] },
      indices: [
        "D'abord la ligne qui recopie la promesse. C'est un fichier à nous : quels signes autour ?",
        "Ensuite, la même ligne que la promesse, sans son point-virgule.",
        "Et des accolades, avec un <code>return</code> dedans."
      ],
      reussite: "Une promesse, un acte. Les deux feuilles se rejoignent. Il aura fallu trois lignes, et soixante ans."
    }
  ],
  fin: "Au dos de la feuille, il y a une phrase au crayon : « Je reviens demain. » Il manque une lettre à « demain ». C'est l'écriture du carnet. Personne ne fait de remarque. Tison regarde Maraude. Maraude regarde ses gants.",
  acquis: "Tu sais annoncer dans un <code>.h</code>, faire dans un <code>.c</code>, et compiler les deux.",
  suite: "« Oui, dit-elle enfin. C'était moi. Je lui ai volé sa bille, et j'en ai fait un métier. » Flèche tousse. « Pardon, madame. Mais ici, tout est noté. Il y a un <em>registre</em>. On devrait peut-être le lire ? »"
};
