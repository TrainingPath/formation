/* Leçon 8 — « Le client d'en bas », épisode 8 : ce qui déborde chez le voisin, %19[^\n], le surveillant de mémoire, valider_nom.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Chez le voisin",
  decor: "bas-soupe",
  decorFin: "bas-manche",
  avant: "« Vous, là en bas », écrit le client d'en bas. Et il fait humide, à bord. Tison dit que ça va.",
  debut: "Huit cents brasses. Soupe. L'assiette du capitaine est trop pleine : elle déborde. « Attention, vous en mettez partout ! » Mais non. Pas une goutte sur la table. Tout est passé dans l'assiette de Cresson. « C'est mon jour de chance », dit Cresson. « Ce qui déborde ne tombe pas dans le vide », dit Tison.",
  but: "Ne jamais lire plus que ce qui tient. Et vérifier que cela a du sens.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans la mémoire, c'est pareil. Une étagère, deux cases côte à côte, huit signes chacune. Dans la première, on range un mot qui en compte dix. Rien ne craque. Personne ne crie.",
      demande: "Que lit-on chez le voisin ?",
      montre: ["typedef struct {", "    char nom[8];", "    char voisin[8];", "} Etagere;", "", "int main(void) {", "    Etagere e = { \"\", \"sec\" };", "    strcpy(e.nom, \"PARAPLUIES\");", "    printf(\"%s\\n\", e.voisin);", "}"],
      reponses: ["ES"],
      faux: [
        { t: "sec", non: "Il l'était. Compte les lettres du mot qu'on vient de ranger à côté." },
        { t: "PARAPLUIES", non: "Le début est resté dans la première case. Seul ce qui dépasse a passé la cloison." },
        { t: "ESc", non: "Presque. Mais derrière le mot, il y a toujours la marque de la fin, et elle est passée aussi." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "#include <string.h>", "@"] },
      indices: [
        "PARAPLUIES compte dix lettres. Il y a huit places.",
        "Les huit premières restent chez elles : P, A, R, A, P, L, U, I.",
        "Et les deux dernières ? Elles vont chez le voisin."
      ],
      reussite: "<code>ES</code>. Le voisin était au sec, il ne l'est plus. Et le programme continue, content de lui. Le capitaine éloigne son assiette, de deux doigts.",
      trouve: "Ce qui déborde n'est pas perdu : c'est tombé chez le voisin."
    },
    {
      type: "ecrire",
      recit: "Sur le contrat, il faut un nom, tapé au clavier. La case fait vingt signes. <code>scanf</code> veut bien s'arrêter à temps, si on lui dit combien de lettres prendre.",
      demande: "Quel nombre écrire à la place du crayon ?",
      montre: ["char nom[20];", "printf(\"Nom ? \");", "scanf(\" %@[^\\n]\", nom);"],
      comme: "code",
      reponses: ["19"],
      faux: [
        { t: "20", non: "Vingt lettres, et où mets-tu la marque de la fin ? Chez le voisin." },
        { t: "18", non: "Rien ne déborde. Mais tu refuses une lettre qui avait sa place." }
      ],
      preuve: { lang: "c", entree: "Le client du fond de la mer", dans: ["#include <stdio.h>", "#include <string.h>", "int main(void) {", "@", "printf(\"\\n%zu lettres\\n\", strlen(nom));", "}"], sortie: "Nom ? \n19 lettres" },
      indices: [
        "Vingt cases, en tout.",
        "La dernière est prise d'avance, par quelque chose qui ne se voit pas.",
        "Vingt moins une."
      ],
      reussite: "Dix-neuf lettres, et la marque de la fin. Tout ce qui dépasse reste dehors, au clavier. « Et les noms plus longs ? demande Tison. — On agrandit la case. On ne pousse pas le voisin. »",
      trouve: "On borne chaque lecture : la taille de la case, moins un."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le même programme fautif, compilé deux fois. D'abord comme tout le monde. Puis avec un surveillant, <code>-fsanitize=address</code>. On demande à chacun son code de sortie : 0 s'il est content.",
      demande: "Qu'est-ce qui s'affiche, en deux lignes ?",
      montre: ["# case.c réserve 4 cases, y range « Cresson », et rend 0", "gcc -g case.c -o sans", "gcc -g -fsanitize=address case.c -o avec", "./sans; echo \"code $?\"", "./avec 2> /dev/null; echo \"code $?\""],
      reponses: ["code 0\ncode 1"],
      faux: [
        { t: "code 1\ncode 1", non: "Le premier déborde aussi. Mais il n'en sait rien, et il ne dit rien." },
        { t: "code 0\ncode 0", non: "Le surveillant regarde chaque case. À la première lettre de trop, il arrête tout." }
      ],
      preuve: { lang: "bash", dans: ["cat > case.c <<'FIN'", "#include <stdlib.h>", "#include <string.h>", "int main(void) {", "    char *nom = malloc(4);", "    if (!nom) return 2;", "    strcpy(nom, \"Cresson\");", "    free(nom);", "    return 0;", "}", "FIN", "set +e", "@", "true"] },
      indices: [
        "Les deux font la même bêtise.",
        "Un seul des deux s'en aperçoit.",
        "Quand on arrête un programme de force, il ne rend pas zéro."
      ],
      reussite: "Zéro, puis un. Sans surveillant, le débordement passe inaperçu, et abîme ce qu'il y a à côté. Avec lui, tout s'arrête net, à la ligne près. Tourteau l'engage aussitôt.",
      trouve: "<code>-fsanitize=address</code> : un débordement discret devient un échec franc."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une saisie peut tenir dans sa case, et n'avoir aucun sens. Un client sans nom, on en a déjà un. Le service vérifie donc, avant tout le reste. La longueur est dans <code>n</code>.",
      demande: "En deux lignes : si <code>n</code> vaut 0 ou dépasse 100, rends <code>ERR_SAISIE</code> ; sinon, rends <code>OK</code>.",
      montre: ["Code valider_nom(const char *nom) {", "    size_t n = strlen(nom);", "    @", "}"],
      reponses: ["if (n == 0 || n > 100) return ERR_SAISIE;\nreturn OK;", "if (n < 1 || n > 100) return ERR_SAISIE;\nreturn OK;", "if (n == 0 || n > 100) { return ERR_SAISIE; }\nreturn OK;", "if (n > 100 || n == 0) return ERR_SAISIE;\nreturn OK;", "if (n == 0 || n >= 101) return ERR_SAISIE;\nreturn OK;", "if (!n || n > 100) return ERR_SAISIE;\nreturn OK;"],
      faux: [
        { t: "if (n == 0 && n > 100) return ERR_SAISIE;\nreturn OK;", non: "Vide <em>et</em> trop long, à la fois ? Personne ne sera jamais refusé." },
        { t: "if (n == 0 || n >= 100) return ERR_SAISIE;\nreturn OK;", non: "Cent lettres tout juste, c'est permis. Tu t'arrêtes une lettre trop tôt." },
        { t: "if (n > 100) return ERR_SAISIE;\nreturn OK;", non: "Un nom vide passe. Encore un passager sans nom." },
        { t: "if (n == 0 || n > 100) return OK;\nreturn ERR_SAISIE;", non: "À l'envers : tu souris à ceux qui n'ont pas de nom, et tu chasses les autres." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "#include <string.h>", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "@", "int main(void) {", "    char cent[101], plus[102]; memset(cent, 'a', 100); cent[100] = 0; memset(plus, 'a', 101); plus[101] = 0;", "    const char *essais[] = { \"\", \"x\", \"le client d'en bas\", cent, plus };", "    for (int i = 0; i < 5; i++) printf(\"%s \", valider_nom(essais[i]) == OK ? \"oui\" : \"non\");", "}"], sortie: "non oui oui oui non" },
      indices: [
        "Deux raisons de refuser. L'une <em>ou</em> l'autre suffit.",
        "« Ou », en C : deux barres droites.",
        "« Dépasse cent » : cent, lui, a encore le droit."
      ],
      reussite: "Deux dangers, deux défenses : ce qui ne tient pas, et ce qui n'a pas de sens. <em>Le client d'en bas</em> passe les deux. Son contrat aussi."
    }
  ],
  fin: "Cresson a fini les deux assiettes. Il en reste sur la table, tout de même : une petite flaque. Maître Beaufixe la pousse, d'un coup de manche. « Voilà. C'est propre. — Où est-elle passée ? demande Cresson. — Dehors. » Cresson se penche. Elle est sur les genoux du capitaine. « Dehors », répète le capitaine, trempé.",
  acquis: "Tu sais borner une lecture, faire crier un débordement, et refuser ce qui n'a pas de sens.",
  suite: "La nuit, un craquement. Un rivet a bougé, d'un rien, au-dessus de la soupière. « 2 h 12, écrit le capitaine. Le bateau a craqué. » Il attend un peu. « 2 h 13. Rien. » Et, plus bas, en plus petit : « Je n'aime pas quand il ne se passe rien. »"
};
