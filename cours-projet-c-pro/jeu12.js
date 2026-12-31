/* Leçon 12 — « Le client d'en bas », épisode 12 : l'essai qui visite la ligne oubliée, les ##### de gcov, le seuil de couverture, gcc --coverage.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Le plafond",
  decor: "bas-plafond",
  decorFin: "bas-corde",
  avant: "La Cocotte s'est retournée. On a croisé un autre sous-marin, qui montait. Une dame y tenait un arrosoir.",
  debut: "1 200 brasses. On vit au plafond. C'est un pays neuf : personne n'y avait jamais mis le pied. On y trouve une fourchette, un nid, un bouton de culotte, et une plaque vissée : <em>Haut. Ne pas marcher dessus.</em> Le capitaine y plante un petit drapeau. « 10 h 20. Exploré le plafond. »",
  but: "Trouver les lignes où personne n'est jamais allé.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Ton programme aussi a des plafonds. <code>gcov</code> compte, ligne par ligne, combien de fois les essais y sont passés. Ici, l'une n'a jamais servi : <code>return ERR_STOCK;</code>. On n'a jamais essayé d'acheter ce qu'il n'y a pas.",
      demande: "Quel essai va la visiter, et regarder ce qui s'y passe ?",
      montre: ["Code service_acheter(Parapluie *p) {", "    if (p->stock_vente <= 0)", "        return ERR_STOCK;", "    p->stock_vente--;", "    return OK;", "}", "", "/* plein : trois en stock ; vide : zéro */", "CHECK(service_acheter(&plein) == OK);", "@"],
      choix: [
        { t: "CHECK(service_acheter(&plein) == OK);", non: "Encore le même chemin. Tu l'as déjà pris, et il marche." },
        { t: "service_acheter(&vide);", non: "Tu y passes, et tu ne regardes rien. La ligne est visitée ; elle n'est pas vérifiée." },
        { t: "CHECK(service_acheter(&vide) == ERR_STOCK);", oui: true },
        { t: "CHECK(plein.stock_vente == 2);", non: "C'est vrai, et c'est bon à savoir. Mais tu restes du côté où l'on a déjà marché." }
      ],
      preuve: { lang: "bash", dans: ["cat > services.c <<'FIN'", "#include <stdio.h>", "typedef enum { OK, ERR_STOCK } Code;", "typedef struct { int stock_vente; } Parapluie;", "static int faits;", "#define CHECK(cond) do { if (cond) faits++; else puts(\"raté\"); } while (0)", "#define essais() int main(void) { static Parapluie plein = { 3 }, vide = { 0 }; (void)vide;", "FIN", "cat > tout.txt <<'FIN'", "@", "FIN", "sed 's|^/\\* plein.*|essais()|' tout.txt >> services.c", "echo 'printf(\"%d essais, \", faits); }' >> services.c", "gcc --coverage services.c -o tests && ./tests", "gcov services.c > /dev/null 2>&1 || gcov tests-services.gcda > /dev/null", "echo \"$(grep -c '#####.*ERR_STOCK' services.c.gcov || true) ligne oubliée\""], sortie: "2 essais, 0 ligne oubliée" },
      indices: [
        "Pour passer par cette ligne, il faut un stock à zéro.",
        "Il y a justement un parapluie comme cela, dans les essais.",
        "Et il ne suffit pas d'y aller : dis ce que tu t'attends à y trouver."
      ],
      reussite: "Visitée, et vérifiée. Les lignes qu'on oublie sont presque toujours celles des ennuis : plus de stock, base en panne. C'est là qu'on marche le jour où tout va mal.",
      trouve: "La couverture montre les lignes jamais visitées. Ce sont souvent celles des erreurs."
    },
    {
      type: "ecrire",
      recit: "Le capitaine veut une carte du plafond. <code>gcov</code> en fait une : un nombre devant chaque ligne visitée, et cinq dièses, <code>#####</code>, devant celles où personne n'est allé. Voici la fonction, et ses deux essais.",
      demande: "Devant combien de lignes voit-on des dièses ? En chiffres.",
      montre: ["const char *code_message(Code c) {", "    switch (c) {", "    case OK:         return \"C'est fait\";", "    case ERR_STOCK:  return \"Il n'y en a plus\";", "    case ERR_SAISIE: return \"Saisie invalide\";", "    case ERR_DROIT:  return \"Pas à vous\";", "    default:         return \"Erreur\";", "    }", "}", "", "/* essais : code_message(OK), code_message(ERR_STOCK) */"],
      reponses: ["3"],
      faux: [
        { t: "2", non: "Deux, c'est le nombre d'essais. Compte ceux qui restent." },
        { t: "4", non: "<code>ERR_STOCK</code> a eu sa visite. Relis la dernière ligne." },
        { t: "5", non: "Deux de ces cinq réponses ont déjà servi." }
      ],
      preuve: { lang: "bash", dans: ["cat > messages.c <<'FIN'", "#include <stdio.h>", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "@", "int main(void) { puts(code_message(OK)); puts(code_message(ERR_STOCK)); }", "FIN", "gcc --coverage messages.c -o tests && ./tests > /dev/null", "gcov messages.c > /dev/null 2>&1 || gcov tests-messages.gcda > /dev/null", "grep -c '#####' messages.c.gcov"], sortie: "3" },
      indices: [
        "Il y a cinq réponses possibles.",
        "Deux essais, donc deux réponses visitées.",
        "Le reste n'a jamais servi, <code>default</code> compris."
      ],
      reussite: "Trois. « Il reste trois endroits à explorer », dit le capitaine en taillant de petits drapeaux. Tison le suit, par en dessous. Enfin, par au-dessus.",
      trouve: "<code>#####</code> : une ligne que les essais n'ont jamais traversée."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On donne un seuil à Tourteau. En dessous, il lève la rouge. <code>gcovr</code> fait le calcul. Dans <code>services.c</code>, les essais passent par quatre lignes sur cinq. Tu essaies deux seuils.",
      demande: "Qu'est-ce qui s'affiche, en deux lignes ?",
      montre: ["gcovr --fail-under-line 70 > rapport.txt && echo \"vert\" || echo \"rouge\"", "gcovr --fail-under-line 90 > rapport.txt && echo \"vert\" || echo \"rouge\""],
      reponses: ["vert\nrouge"],
      faux: [
        { t: "vert\nvert", non: "Quatre sur cinq, cela fait quatre-vingts pour cent. Et on lui en demande quatre-vingt-dix." },
        { t: "rouge\nvert", non: "Il échoue quand on est <em>sous</em> la barre : « fail under »." },
        { t: "rouge\nrouge", non: "Quatre-vingts pour cent, c'est plus que soixante-dix." }
      ],
      preuve: { lang: "bash", dans: ["cat > services.c <<'FIN'", "int service_stock(int n) {", "    if (n <= 0)", "        return -1;", "    n = n - 1;", "    return n; }", "FIN", "cat > tests.c <<'FIN'", "int service_stock(int n);", "int main(void) { return service_stock(3) == 2 ? 0 : 1; }", "FIN", "gcc --coverage services.c tests.c -o tests && ./tests", "printf 'filter = services.c\\n' > gcovr.cfg", "@"] },
      indices: [
        "Quatre lignes sur cinq : combien pour cent ?",
        "Au-dessus de soixante-dix ? Oui. De quatre-vingt-dix ?",
        "« Fail under » : il échoue si l'on est en dessous."
      ],
      reussite: "Un seuil empêche de reculer : du code neuf sans essai, et la barre se rapproche. Mais il compte les lignes, pas l'intelligence. On peut traverser tout le plafond les yeux fermés.",
      trouve: "Un seuil de couverture fait échouer la CI. Il mesure ce qui est traversé, pas ce qui est vérifié."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Pour compter, <code>gcc</code> doit poser ses compteurs : une option, à la compilation. Ensuite on lance les essais comme d'habitude, et les chiffres se rangent tout seuls.",
      demande: "Compile <code>tests.c</code> et <code>services.c</code>, avec la mesure de couverture, en un programme nommé <code>tests</code>.",
      reponses: ["gcc --coverage tests.c services.c -o tests", "gcc --coverage -o tests tests.c services.c", "gcc tests.c services.c --coverage -o tests", "gcc tests.c services.c -o tests --coverage", "gcc --coverage services.c tests.c -o tests", "gcc --coverage -Wall tests.c services.c -o tests", "gcc --coverage -Wall -Wextra tests.c services.c -o tests", "gcc -Wall --coverage tests.c services.c -o tests"],
      faux: [
        { t: "gcc tests.c services.c -o tests", non: "Il compile, et les essais passent. Mais rien ne compte." },
        { t: "gcc --coverage tests.c -o tests", non: "Les essais appellent des fonctions qui ne sont pas là. Il manque un fichier." },
        { t: "gcc --coverage tests.c services.c", non: "Sans nom, il l'appellera <code>a.out</code>." }
      ],
      preuve: { lang: "bash", dans: ["echo 'int un(void) { return 1; }' > services.c", "echo 'int un(void); int main(void) { return un() == 1 ? 0 : 1; }' > tests.c", "@", "./tests", "ls *.gcda | wc -l"], sortie: "2" },
      indices: [
        "L'option porte le nom de ce qu'on mesure, en anglais, avec deux tirets.",
        "Deux fichiers à compiler, l'un après l'autre.",
        "Et <code>-o</code>, puis le nom du programme."
      ],
      reussite: "Deux fichiers, deux compteurs. On lance, on lit, on explore. À la fin de la journée, il ne reste au plafond qu'un seul endroit sans drapeau : celui où dort Gontran."
    }
  ],
  fin: "Midi. La corde tire. Un grand coup, par le bas. Non : par le haut. Enfin, par là-bas. Tout le monde glisse d'un côté. Puis plus rien. La corde est molle. Le capitaine la prend entre deux doigts. Elle vient. Elle vient toute seule. « Cassée », dit-il. Il ne l'écrit pas.",
  acquis: "Tu sais trouver les lignes jamais visitées, et envoyer un essai les voir.",
  suite: "Sans corde, on ne rentre pas. Personne ne le dit. Mme Embellie va jusqu'au hublot, et regarde le noir, longtemps. « Ça va se couvrir », dit-elle, comme tous les matins. Et elle ouvre un parapluie, pour le principe. Cela fait du bien à tout le monde."
};
