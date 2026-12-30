/* Leçon 13 — « Le client d'en bas », épisode 13 : fgets et la taille de la case, le retour à la ligne qui reste, sizeof d'un pointeur, lire_ligne.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Cassé",
  decor: "bas-manometre",
  decorFin: "bas-ruban",
  avant: "On marche au plafond, la corde est molle, et un autre sous-marin est passé, un arrosoir au hublot.",
  debut: "1 300 brasses. Le capitaine tapote le manomètre. Avant-hier, il marquait 1 050. Ce matin, 800. « On descend, et la pression baisse. — Il est cassé », dit Maître Beaufixe. Le capitaine sort de sa boîte un manomètre tout neuf, et le pose à côté. « 8 h 02. Cassé aussi. » Il les tapote tous les deux.",
  but: "Lire tout ce qu'on nous envoie, et pas un signe de trop.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Jeudi, à 0 h 17, l'autre sous-marin a fait clignoter sa lampe. La machine a tout noté, sur un ruban de papier. Ton programme lit le ruban. Il n'a prévu qu'une toute petite case.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["/* sur le ruban : BONJOUR. et encore quarante signes */", "char ligne[8];", "if (!fgets(ligne, sizeof(ligne), stdin)) return 1;", "printf(\"[%s]\\n\", ligne);"],
      reponses: ["[BONJOUR]"],
      faux: [
        { t: "[BONJOUR.]", non: "Huit signes, le point compris. Et la marque de la fin, où la mets-tu ?" },
        { t: "[BONJOUR. et encore quarante signes]", non: "La case en a huit. <code>fgets</code> le sait, et il s'arrête à temps." },
        { t: "[]", non: "Il lit ce qui tient. Et il y a de la place pour un mot." }
      ],
      preuve: { lang: "c", entree: "BONJOUR. C'EST VRAI QU'IL FAIT SEC, CHEZ VOUS ?", dans: ["#include <stdio.h>", "int main(void) {", "@", "}"] },
      indices: [
        "Huit places. L'une est prise d'avance.",
        "Il en reste sept, pour les lettres.",
        "Un mot de sept lettres, tout juste."
      ],
      reussite: "Rien n'a débordé. Rien n'est tombé chez le voisin. Mais la suite est restée sur le ruban. « Ils ont dit bonjour, note le capitaine. C'est déjà bien. »",
      trouve: "<code>fgets(ligne, sizeof(ligne), stdin)</code> : jamais plus que la case, moins un."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Lire la suite ? » demande la machine. Le capitaine tape <em>oui</em>, puis Entrée. Il attend, le doigt en l'air. Voici ce que fait le programme de sa réponse.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["char rep[10];", "if (!fgets(rep, sizeof(rep), stdin)) return 1;", "if (strcmp(rep, \"oui\") == 0)", "    printf(\"la voici\\n\");", "else", "    printf(\"tant pis\\n\");"],
      reponses: ["tant pis"],
      faux: [
        { t: "la voici", non: "<code>fgets</code> garde tout ce qu'on a tapé. Tout. Même la dernière touche." },
        { t: "oui", non: "Personne ne recopie sa réponse. On la compare, c'est tout." }
      ],
      preuve: { lang: "c", entree: "oui\n", dans: ["#include <stdio.h>", "#include <string.h>", "int main(void) {", "@", "}"] },
      indices: [
        "Il a tapé quatre touches, pas trois.",
        "La quatrième laisse un signe, elle aussi : <code>'\\n'</code>.",
        "« oui » et « oui, à la ligne », ce n'est pas le même texte."
      ],
      reussite: "« J'ai pourtant dit oui », dit le capitaine. Il a dit oui, et il est allé à la ligne. Il faut couper le <code>'\\n'</code> avant de comparer quoi que ce soit.",
      trouve: "<code>fgets</code> garde le <code>'\\n'</code>. On l'enlève tout de suite."
    },
    {
      type: "toucher", code: true,
      recit: "On écrit donc une bonne fois une fonction qui lit une ligne, et que tout le programme appellera. Elle reçoit la case, et sa taille. La grande case du ruban fait soixante-quatre signes. Celle du menu, huit.",
      demande: "Combien de signes demander à <code>fgets</code> ?",
      montre: ["int lire_ligne(char *buf, size_t taille) {", "    if (!fgets(buf, @, stdin)) return 0;"],
      choix: [
        { t: "sizeof(buf)", non: "Ici, <code>buf</code> est une adresse : huit, quelle que soit la case. La grande serait coupée comme la petite." },
        { t: "taille", oui: true },
        { t: "strlen(buf)", non: "La longueur de ce qu'il y a dedans avant de lire ? Rien, ou n'importe quoi." },
        { t: "4096", non: "Dans une case de huit ? Le voisin a déjà eu sa part de soupe." }
      ],
      preuve: { lang: "c", entree: "BONJOUR. C'EST VRAI QU'IL FAIT SEC, CHEZ VOUS ?\nune reponse beaucoup trop longue", dans: ["#include <stdio.h>", "#include <string.h>", "@", "return 1;", "}", "int main(void) {", "    char ruban[64] = \"\", menu[8] = \"\";", "    lire_ligne(ruban, sizeof ruban); lire_ligne(menu, sizeof menu);", "    printf(\"%zu %zu\\n\", strlen(ruban), strlen(menu)); (void)strlen;", "}"], sortie: "48 7" },
      indices: [
        "La fonction ne voit pas la case : on ne lui donne qu'une adresse.",
        "Quelqu'un lui dit combien il y a de place.",
        "C'est son second paramètre."
      ],
      reussite: "Elle ne devine pas : on lui dit. Dans une fonction, <code>sizeof</code> ne voit plus la case, seulement l'adresse. Voilà pourquoi l'on passe toujours les deux, main dans la main.",
      trouve: "Un tableau passé à une fonction perd sa taille : on la donne à côté."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et maintenant, le ruban en entier. <code>strcspn(buf, \"\\n\")</code> donne la place du retour à la ligne : c'est là qu'il faut poser la marque de la fin.",
      demande: "En trois lignes : lis dans <code>buf</code>, ou rends 0 ; coupe au retour à la ligne ; rends 1.",
      montre: ["int lire_ligne(char *buf, size_t taille) {", "    @", "}"],
      reponses: ["if (!fgets(buf, taille, stdin)) return 0;\nbuf[strcspn(buf, \"\\n\")] = '\\0';\nreturn 1;", "if (!fgets(buf, taille, stdin)) return 0;\nbuf[strcspn(buf, \"\\n\")] = 0;\nreturn 1;", "if (fgets(buf, taille, stdin) == NULL) return 0;\nbuf[strcspn(buf, \"\\n\")] = '\\0';\nreturn 1;", "if (fgets(buf, taille, stdin) == NULL) return 0;\nbuf[strcspn(buf, \"\\n\")] = 0;\nreturn 1;", "if (!fgets(buf, taille, stdin)) { return 0; }\nbuf[strcspn(buf, \"\\n\")] = '\\0';\nreturn 1;"],
      faux: [
        { t: "if (!fgets(buf, taille, stdin)) return 0;\nreturn 1;", non: "Le retour à la ligne est toujours là. Le capitaine n'aura jamais sa réponse." },
        { t: "if (!fgets(buf, sizeof(buf), stdin)) return 0;\nbuf[strcspn(buf, \"\\n\")] = '\\0';\nreturn 1;", non: "<code>sizeof(buf)</code>, ici, vaut huit. BONJOUR, et c'est tout." },
        { t: "scanf(\"%s\", buf);\nreturn 1;", non: "Sans limite, et arrêté à la première espace. Deux ennuis pour le prix d'un." },
        { t: "if (!fgets(buf, taille, stdin)) return 0;\nbuf[taille] = '\\0';\nreturn 1;", non: "La case <code>taille</code> n'existe pas : elles vont de 0 à <code>taille - 1</code>. C'est celle du voisin." }
      ],
      preuve: { lang: "c", affiche: true, entree: "BONJOUR. C'EST VRAI QU'IL FAIT SEC, CHEZ VOUS ?\n", dans: ["#include <stdio.h>", "#include <string.h>", "@", "int main(void) {", "    char ruban[64]; (void)strcspn;", "    if (!lire_ligne(ruban, sizeof ruban)) return 1;", "    printf(\"%s\\n\", ruban);", "    printf(\"%s\\n\", lire_ligne(ruban, sizeof ruban) ? \"?\" : \"fin du ruban\");", "}"], sortie: "BONJOUR. C'EST VRAI QU'IL FAIT SEC, CHEZ VOUS ?\nfin du ruban" },
      indices: [
        "Première ligne : <code>fgets</code>, avec un point d'exclamation devant pour repérer l'échec.",
        "Deuxième : une case de <code>buf</code>, à la place que donne <code>strcspn</code>, reçoit <code>'\\0'</code>.",
        "Troisième : tout s'est bien passé."
      ],
      reussite: "« Sec ? » répète Mme Embellie. « Chez nous ? » Elle relit le ruban, à l'endroit, puis à l'envers. « Comment des gens du fond de la mer savent-ils le temps qu'il fait chez nous ? »"
    }
  ],
  fin: "« Ils vont chez nous, dit Cresson. Avec mon arrosoir. » Le capitaine compte sur ses doigts. « Il y a du monde, en bas. Ils ont un bateau, des lampes. Ils demandent s'il fait sec. — C'est poli, dit Mme Embellie. — C'est surtout bizarre », dit Tison. Le manomètre perd encore dix. Personne ne dit que c'est la pression.",
  acquis: "Tu sais lire une ligne entière, sans jamais dépasser, et sans rien laisser traîner.",
  suite: "Cette nuit-là, la corde molle glisse le long du hublot. Toute seule, doucement, mètre après mètre. On la laisse faire. Au matin, il y en a un tas devant le sas, haut comme Cresson. Et dans le tas, tenu par une pince, quelque chose de rayé."
};
