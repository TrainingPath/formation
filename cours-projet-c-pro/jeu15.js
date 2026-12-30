/* Leçon 15 — « Le client d'en bas », épisode 15 : ce que voient les essais, le surveillant et cppcheck, la fuite du chemin d'erreur, --error-exitcode=1, chercher dans les lettres.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  moteur: "mysql",
  titre: "Relire",
  decor: "bas-relire",
  decorFin: "bas-tourne",
  base: "CREATE TABLE lettre (id INT PRIMARY KEY, jour DATE NOT NULL, texte VARCHAR(100) NOT NULL);\nINSERT INTO lettre VALUES (1, '2026-03-17', 'La gouttière a lâché. Je voudrais louer un parapluie.'), (2, '2025-05-02', 'Je ne suis pas sorti depuis mardi. Je voudrais louer un parapluie.'), (3, '2027-11-21', 'Bonjour. Je voudrais louer un parapluie. Merci.'), (4, '2024-11-12', 'Bonjour. Depuis cette nuit, il me faudrait un parapluie.'), (5, '2025-11-12', 'Un an déjà. Ça tombe toujours.'), (6, '2026-08-30', 'Ma lettre est-elle bien arrivée ?'), (7, '2024-12-01', 'Ça tombe jour et nuit. Quand cela va-t-il finir ?'), (8, '2027-06-14', 'Même en été, ça tombe. Les enfants ne savent plus jouer dehors.'), (9, '2025-02-19', 'La route est coupée. On passe en barque.');",
  avant: "Dimanche, Mme Embellie avait fermé sa boutique. Lundi, la bouteille est tombée. Et Gontran se tourne vers le fond.",
  debut: "1 500 brasses. « On a lu ces lettres trente-sept fois, dit Mme Embellie. — On les a lues en sachant déjà ce qu'elles voulaient dire, dit Tison. Relisons comme si l'on ne savait rien. » <em>La route est coupée. On passe en barque.</em> Une barque. Au fond de la mer. « Une façon de parler », dit Maître Beaufixe, tout seul.",
  but: "Trouver ce qui cloche rien qu'en lisant.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une fonction copie un nom. Trop long, elle s'en va sans rendre la mémoire. Mais aucun essai n'a de nom trop long. Trois gardiens passent. Le dernier, <code>cppcheck</code>, ne lance rien : il lit. Zéro veut dire « content ».",
      demande: "Qu'est-ce qui s'affiche, en trois lignes ?",
      montre: ["./essais; echo \"essais : $?\"", "./essais-surveilles; echo \"surveillant : $?\"", "cppcheck -q --error-exitcode=1 copier.c 2> /dev/null", "echo \"cppcheck : $?\""],
      reponses: ["essais : 0\nsurveillant : 0\ncppcheck : 1"],
      faux: [
        { t: "essais : 0\nsurveillant : 1\ncppcheck : 1", non: "Le surveillant regarde le programme tourner. Et personne, dans les essais, ne passe par ce chemin." },
        { t: "essais : 1\nsurveillant : 1\ncppcheck : 1", non: "Les essais n'ont que des noms courts. Ils sont ravis." },
        { t: "essais : 0\nsurveillant : 0\ncppcheck : 0", non: "Il a tout lu, lui, y compris le chemin où personne ne va." }
      ],
      preuve: { lang: "bash", dans: ["cat > copier.c <<'FIN'", "#include <stdlib.h>", "#include <string.h>", "char *copier(const char *nom) {", "    char *copie = malloc(21);", "    if (!copie) return NULL;", "    if (strlen(nom) > 20) return NULL;", "    strcpy(copie, nom);", "    return copie;", "}", "FIN", "cat > essais.c <<'FIN'", "#include <stdlib.h>", "#include <string.h>", "char *copier(const char *nom);", "int main(void) { char *c = copier(\"Cresson\"); int r = strcmp(c, \"Cresson\") != 0; free(c); return r; }", "FIN", "gcc copier.c essais.c -o essais; gcc -g -fsanitize=address,undefined copier.c essais.c -o essais-surveilles", "set +e", "@", "true"] },
      indices: [
        "Les essais ne prennent que des noms courts. Sont-ils contents ?",
        "Le surveillant ne voit que ce qui se passe quand le programme tourne.",
        "Le dernier n'a pas besoin que cela tourne. Il lit tous les chemins."
      ],
      reussite: "Zéro, zéro, un. Trois gardiens, trois façons de regarder. Il en faut trois : chacun voit ce que les deux autres ne verront jamais.",
      trouve: "Essais : ce qui se passe. Surveillant : la mémoire. Lint : ce qui pourrait se passer, rien qu'en lisant."
    },
    {
      type: "toucher", code: true,
      recit: "« Je lis, je ne fais rien d'autre », dit <code>cppcheck</code>. Il pose le doigt sur une ligne. <em>Memory leak: copie.</em>",
      demande: "Quelle ligne s'en va les mains pleines ?",
      choix: [
        { t: "char *copie = malloc(21);", non: "Elle emprunte. C'est normal : il faudra rendre, plus loin." },
        { t: "if (!copie) return NULL;", non: "Elle s'en va parce qu'on ne lui a rien prêté. Elle n'a rien à rendre." },
        { t: "if (strlen(nom) > 20) return NULL;", oui: true },
        { t: "strcpy(copie, nom);", non: "Vingt lettres au plus, dans vingt et une cases. Elle est sage." }
      ],
      preuve: { lang: "bash", corrige: "if (strlen(nom) > 20) { free(copie); return NULL; }", dans: ["cat > copier.c <<'FIN'", "#include <stdlib.h>", "#include <string.h>", "char *copier(const char *nom) {", "@", "return copie;", "}", "FIN", "cppcheck -q --error-exitcode=1 copier.c 2> /dev/null && echo \"rien à dire\""], sortie: "rien à dire" },
      indices: [
        "Deux lignes quittent la fonction avant la fin.",
        "À la première, on n'a rien en main. À la seconde…",
        "Un nom trop long, et l'on part avec les clés."
      ],
      reussite: "Elle part sans rendre la place. On écrit donc : <code>{ free(copie); return NULL; }</code>. Personne n'était jamais passé par là. Il a suffi que quelqu'un lise, sans rien supposer.",
      trouve: "Les fuites se cachent sur les chemins d'erreur. Un lint les voit sans y passer."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On met <code>cppcheck</code> dans le sas. Il trouve la faute, il la dit très bien. Et Tourteau lève la pince verte. Le crabe hausse les épaules : le nombre était zéro. Trouvé ou pas, c'est toujours zéro.",
      demande: "Écris l'option qui lui fait rendre 1 quand il trouve quelque chose.",
      montre: ["cppcheck --enable=warning @ src/"],
      reponses: ["--error-exitcode=1"],
      faux: [
        { t: "--error-exitcode=0", non: "C'est déjà ce qu'il fait. Et pour Tourteau, zéro, c'est vert." },
        { t: "--enable=error", non: "Cela choisit ce qu'il cherche. Pas ce qu'il rend." },
        { t: "--exit=1", non: "L'idée est là. Son nom est plus long : le code de sortie, en cas d'erreur, en anglais." }
      ],
      preuve: { lang: "bash", dans: ["mkdir src", "printf '#include <stdlib.h>\\nchar *f(int n) { char *p = malloc(4); if (n) return NULL; return p; }\\n' > src/fuite.c", "set +e", "gardien() {", "@", "}", "gardien > /dev/null 2>&1; echo \"code $?\"", "rm src/fuite.c; echo 'int g(void) { return 0; }' > src/sage.c", "gardien > /dev/null 2>&1; echo \"code $?\""], sortie: "code 1\ncode 0" },
      indices: [
        "Deux tirets, trois mots, un nombre.",
        "« Erreur », puis « code de sortie », en anglais.",
        "<code>--error-exitcode=</code>, et le nombre qui veut dire « viens voir »."
      ],
      reussite: "Pince rouge quand il trouve, pince verte quand il n'y a rien. « Il fallait le dire », dit Tourteau. Tison trouve qu'on devrait mettre cette option à tout le monde.",
      trouve: "<code>--error-exitcode=1</code> : le lint qui trouve quelque chose arrête la CI."
    },
    {
      type: "requete",
      recit: "Et les lettres ? « Il y a un mot qui revient, dit Cresson. <em>Ça tombe.</em> Mais il ne dit pas <em>quoi</em>. » Tout le monde regarde la boîte à biscuits. On avait lu ce mot trente fois, sans s'arrêter.",
      demande: "Montre <code>jour</code> et <code>texte</code> des lettres qui contiennent « tombe », de la plus ancienne à la plus récente.",
      tables: "lettre (id, jour, texte)",
      solution: "SELECT jour, texte FROM lettre WHERE texte LIKE '%tombe%' ORDER BY jour;",
      trie: true,
      faux: [
        { t: "SELECT jour, texte FROM lettre WHERE texte LIKE 'tombe' ORDER BY jour;", non: "Tu cherches des lettres qui ne diraient que ce mot. Il faut un joker de chaque côté." },
        { t: "SELECT jour, texte FROM lettre WHERE texte LIKE '%tombe%';", non: "Les bonnes lettres, dans l'ordre de la boîte. Range-les par date." },
        { t: "SELECT jour, texte FROM lettre WHERE texte LIKE '%tombe%' ORDER BY jour DESC;", non: "À l'envers : la plus récente d'abord." }
      ],
      indices: [
        "« Contient » : <code>LIKE</code>, avec un joker avant, et un joker après.",
        "Le joker, c'est <code>%</code>.",
        "Et de la plus ancienne à la plus récente : <code>ORDER BY jour</code>."
      ],
      reussite: "Trois lettres, trois années. <em>Jour et nuit. Toujours. Même en été.</em> « Jusqu'à ce que <em>ça</em> s'arrête », murmure Mme Embellie. C'est le même « ça ». Elle pose la main sur le Grand-Pépin."
    }
  ],
  fin: "Qu'est-ce qui tombe, au fond de la mer, jour et nuit, depuis trois ans ? Des poissons, dit le capitaine. Des assiettes, dit Mme Embellie. La nuit, dit Tison. Cresson ne dit rien. Il regarde Gontran. Gontran regarde en l'air. Du côté où l'on descend.",
  acquis: "Tu sais ce que chaque gardien voit, et faire lire ton code par quelqu'un qui ne suppose rien.",
  suite: "« Il cherche le soleil », dit enfin Cresson. « Il n'y a pas de soleil au fond de la mer », dit Maître Beaufixe. Gontran n'a pas écouté. Une feuille après l'autre, tout doucement, il s'ouvre."
};
