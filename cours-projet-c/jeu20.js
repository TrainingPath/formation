/* Leçon 20 — « Le vingt et unième don », épisode 20 : -DNDEBUG, ce que make recompile, la tabulation, la règle app.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Cent ans",
  decor: "don-orage",
  decorFin: "don-saut",
  avant: "Elle n'a pas voulu lire la dernière page avant l'heure. Et le dragon arrive, avec un jour d'avance.",
  debut: "Samedi. L'orage. ELLE DORMIRA CENT ANS. À cause de cette ligne, on la réveille toutes les deux heures, depuis vingt ans, pour vérifier. Elle a des cernes jusqu'au menton. « Cent ans, dit Malice. Je signe où ? » Dehors, le capitaine Qui-Vive allume ses douze mèches. Il est tout petit, sous le ciel.",
  but: "Fabriquer la version que l'on livre, avant la nuit.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Page 20 : <em>Elle dormira bien.</em> Et les cent ans ? « Un texte d'essai, avoue Maître Paraphe. Je l'avais pris dans un vieux conte, pour voir si les volets tournaient. Il devait rester à l'atelier. »",
      demande: "Quelles options, pour la version que l'on livre ?",
      montre: ["gcc @ tableau.c -o tableau"],
      choix: [
        { t: "-g", non: "Tu gardes de quoi chasser les bugs. Et les textes d'essai avec." },
        { t: "-fsanitize=address", non: "Une surveillante à chaque pas. À l'atelier, oui. Chez les clients, elle ralentit tout le monde." },
        { t: "-O2 -DNDEBUG", oui: true },
        { t: "-Wall -Wextra", non: "Il te fera toutes ses remarques. Et il laissera la phrase où elle est." }
      ],
      preuve: { lang: "bash", dans: ["# tableau.c", "#include <stdio.h>", "int main(void) {", "#ifndef NDEBUG", "    puts(\"ELLE DORMIRA CENT ANS\");", "#endif", "    puts(\"ELLE DORMIRA BIEN\");", "    return 0;", "}", "# terminal", "@", "./tableau"], sortie: "ELLE DORMIRA BIEN" },
      indices: [
        "Deux versions : celle de l'atelier, celle que l'on donne.",
        "Il faut dire au programme qu'on n'est plus à l'atelier.",
        "« Pas de débogage », en anglais, en abrégé, derrière un <code>-D</code>."
      ],
      reussite: "Ce qui servait à l'atelier reste à l'atelier. ELLE DORMIRA BIEN. Malice bâille à s'en décrocher la tête. « Je monte dans la tour, dit-elle. Cinq minutes. »",
      trouve: "<code>-O2 -DNDEBUG</code> : la version livrée, sans les outils de l'atelier. Elle dormira bien."
    },
    {
      type: "ecrire",
      recit: "Un éclair. La lumière baisse. Tu corriges une ligne dans <code>dao.c</code>, très vite. Tout était déjà compilé. Tu relances <code>make</code>.",
      demande: "Combien de fichiers .c va-t-il recompiler ? En chiffres.",
      montre: ["SRC = main.c ui.c services.c dao.c db.c", "OBJ = $(SRC:.c=.o)", "", "app: $(OBJ)", "\tgcc $(OBJ) -o app"],
      reponses: ["1"],
      faux: [
        { t: "5", non: "Il regarde l'heure de chaque fichier. Quatre n'ont pas bougé : il garde ce qu'il a déjà fait." },
        { t: "0", non: "<code>dao.c</code> est plus jeune que <code>dao.o</code>. Il s'en aperçoit." },
        { t: "2", non: "Un seul a changé. Ensuite, il relie le tout, mais relier n'est pas compiler." }
      ],
      preuve: { lang: "bash", dans: ["# Makefile.txt", "@", "# terminal", "mv Makefile.txt Makefile", "for f in ui services dao db; do echo \"int $f(void) { return 0; }\" > $f.c; done; echo \"int main(void) { return 0; }\" > main.c", "make > /dev/null; sleep 1.1; touch dao.c; make | grep -c -- \"-c\""], sortie: "1" },
      indices: [
        "Pour chaque <code>.o</code>, il y a un <code>.c</code>.",
        "Lequel est plus vieux que l'autre ?",
        "Tu n'as touché qu'à un seul."
      ],
      reussite: "Un seul, puis il relie le tout. Dehors, une ombre passe, et la cour devient noire. « FEU ! » crie le capitaine. Douze coups. Il pleut des confettis.",
      trouve: "<code>make</code> ne refait que ce qui a changé."
    },
    {
      type: "toucher",
      recit: "« Qui… », dit le capitaine. Il a une serpentine sur l'épaule. Le roi regarde ses chaussures. Et toi, tu es en panne : <code>Makefile:5: *** missing separator.</code> La ligne 5, c'est la commande.",
      demande: "Par quoi doit-elle commencer ?",
      choix: [
        { t: "Quatre espaces", non: "À l'œil, c'est pareil. Pour <code>make</code>, pas du tout." },
        { t: "Une tabulation", oui: true },
        { t: "Un tiret", non: "C'est pour les listes de courses." },
        { t: "Le nom du programme", non: "Il est au-dessus, avant les deux points." }
      ],
      indices: [
        "Il manque quelque chose qu'on ne voit pas.",
        "Une touche du clavier, à gauche, au-dessus des majuscules.",
        "Elle fait un grand blanc, d'un seul coup."
      ],
      reussite: "Un seul signe, invisible, et tout en dépend. On commence à avoir l'habitude. Là-haut, dans la tour, douze coups de canon ont réveillé quelqu'un.",
      trouve: "Dans un Makefile, une commande commence par une tabulation."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Plus de lumière dans dix secondes. Il faut que la boutique tienne demain, quoi qu'il arrive. Toutes les pièces sont compilées, et rangées dans <code>OBJ</code>. Il ne reste qu'à les relier.",
      demande: "Écris la règle app : elle dépend de $(OBJ). Sa commande relie $(OBJ) en un programme app, avec $(CC), et $(LDLIBS) au bout.",
      montre: ["CC     = gcc", "LDLIBS = -lm", "OBJ    = main.o dao.o", "", "@"],
      reponses: ["app: $(OBJ)\n\t$(CC) $(OBJ) -o app $(LDLIBS)", "app: $(OBJ)\n\t$(CC) -o app $(OBJ) $(LDLIBS)", "app: $(OBJ)\n\t$(CC) $^ -o app $(LDLIBS)"],
      faux: [
        { t: "app:\n\t$(CC) $(OBJ) -o app $(LDLIBS)", non: "De quoi dépend-elle ? Sans le dire, <code>make</code> ne fabrique pas les pièces avant de les relier." },
        { t: "app: $(OBJ)\n\t$(CC) $(OBJ) $(LDLIBS)", non: "Le programme s'appellera <code>a.out</code>, comme tous ceux qui n'ont pas de nom." },
        { t: "$(OBJ): app\n\t$(CC) $(OBJ) -o app $(LDLIBS)", non: "À l'envers : le programme dépend de ses pièces, pas le contraire." }
      ],
      preuve: { lang: "bash", dans: ["# Makefile.txt", "@", "# terminal", "mv Makefile.txt Makefile", "echo 'int prix(void); int main(void) { return prix() == 7 ? 0 : 1; }' > main.c; echo 'int prix(void) { return 7; }' > dao.c", "make app > /dev/null && ./app && echo \"la boutique ouvre\""], sortie: "la boutique ouvre" },
      indices: [
        "Deux lignes. La première : le nom, deux points, ce dont il a besoin.",
        "La seconde commence par une tabulation : la page l'ajoutera si ton téléphone n'en a pas.",
        "Compilateur, pièces, <code>-o</code>, nom, bibliothèques."
      ],
      reussite: "C'est relié. C'est livré. La lumière s'éteint. Dans le noir, tout le monde entend la même chose, très haut, sur les pierres mouillées : des pas qui courent. Des pas en chaussettes."
    }
  ],
  fin: "Elle est à la fenêtre de la tour. « ARRÊTEZ ! » crie-t-elle. Elle se penche. La pierre est mouillée. Elle tombe. Quarante mètres. On n'entend plus rien, pas même la pluie. Elle tourne une fois. Deux fois. Et elle se pose, debout, sur la tête du dragon. <em>Elle tombera toujours sur ses pieds.</em>",
  acquis: "Tu sais fabriquer un programme, et livrer la bonne version.",
  suite: "Lui, de surprise, bascule dans la douve. Il ne sait pas nager. Elle, si. Elle le tire jusqu'au bord, par une oreille. Il tousse : un petit pétard, mouillé. Entre ses griffes, une feuille aux bords brûlés. Elle connaît cette écriture. « Les blagues, dit Malice. C'était toi. »"
};
