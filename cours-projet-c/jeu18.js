/* Leçon 18 — « Le vingt et unième don », épisode 18 : ce qu'affiche CHECK, un essai qui se trompe, le code de sortie, deux essais pour le tarif.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Ligne 18",
  decor: "don-mouchoirs",
  decorFin: "don-oubliette",
  avant: "Elle épousera qui elle voudra, ou personne. La nuit, quelque chose de très grand passe devant les étoiles.",
  debut: "<code>FAIL: heureuse == 1 (ligne 18)</code>. C'est ce que dit le Tableau, lettre pour lettre. « <em>Fail</em>, c'est de l'anglais, explique le roi. Raté. » Raté : heureuse. Depuis, on la regarde avec des yeux mouillés. On lui parle tout bas. On lui tient la porte. « C'est épuisant », dit Malice.",
  but: "Vérifier ce qu'on a écrit, et vérifier la vérification.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans l'ancien programme, tu retrouves ces quatre lettres. Ce n'est pas un don. C'est une petite machine à vérifier : on lui donne une condition, et elle dit ce qui ne va pas. Tu l'essaies sur les chaises.",
      demande: "Qu'affiche ce programme ?",
      montre: ["#define CHECK(cond) do { \\", "    if (cond) ok++; \\", "    else { printf(\"FAIL: %s\\n\", #cond); ko++; } \\", "} while (0)", "", "int chaises = 3;", "CHECK(chaises == 3);", "CHECK(chaises > 5);", "printf(\"%d reussis, %d echoues\\n\", ok, ko);"],
      reponses: ["FAIL: chaises > 5\n1 reussis, 1 echoues"],
      faux: [
        { t: "FAIL: 3 > 5\n1 reussis, 1 echoues", non: "<code>#cond</code> recopie ce qui est écrit, pas ce que cela vaut." },
        { t: "FAIL: cond\n1 reussis, 1 echoues", non: "<code>cond</code>, c'est le nom du trou. On y a mis quelque chose." },
        { t: "FAIL: chaises == 3\nFAIL: chaises > 5\n0 reussis, 2 echoues", non: "Il y a bien trois chaises. Celui-là réussit, et ne dit rien." },
        { t: "FAIL: chaises > 5", non: "Et le bilan, à la dernière ligne ?" }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "static int ok = 0, ko = 0;", "int main(void) {", "@", "}"] },
      indices: [
        "Deux conditions : une vraie, une fausse. La vraie ne fait pas de bruit.",
        "Le petit dièse devant <code>cond</code> en fait un texte : l'expression, telle qu'on l'a tapée.",
        "Puis le bilan : combien de chaque."
      ],
      reussite: "Il recopie la condition, lettre pour lettre. La ligne 18 du Tableau n'était donc pas une malédiction. C'était un essai. Un essai raté.",
      trouve: "<code>CHECK</code> affiche la condition qui a raté. La ligne 18 était un essai."
    },
    {
      type: "toucher", code: true,
      recit: "Raté, mais pourquoi ? Page 18 : <em>Elle sera heureuse. Trois fois par jour, au moins.</em> La fonction <code>heureuse</code> rend donc 3. L'essai, lui, exigeait que ce soit égal à 1.",
      demande: "Quelle condition écrire ?",
      montre: ["/* heureuse(&p) rend 3 */", "CHECK(@);", "printf(\"%d reussis, %d echoues\\n\", ok, ko);"],
      choix: [
        { t: "heureuse(&p) == 1", non: "C'est ce qu'il y avait. Trois n'est pas égal à un. Et alors ?" },
        { t: "heureuse(&p)", oui: true },
        { t: "!heureuse(&p)", non: "Tu exiges qu'elle ne le soit pas." },
        { t: "heureuse(&p) < 1", non: "Moins d'une fois par jour ? On vise plus haut." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef struct { int fois_par_jour; } Princesse;", "static int heureuse(const Princesse *p) { return p->fois_par_jour; }", "static int ok = 0, ko = 0;", "#define CHECK(cond) do { if (cond) ok++; else { printf(\"FAIL: %s\\n\", #cond); ko++; } } while (0)", "int main(void) {", "const Princesse p = { 3 };", "@", "}"], sortie: "1 reussis, 0 echoues" },
      indices: [
        "En C, qu'est-ce qui est vrai ?",
        "Pas seulement 1.",
        "Tout ce qui n'est pas zéro. Il n'y a donc rien à comparer."
      ],
      reussite: "En C, tout ce qui n'est pas zéro est vrai. Trois, c'est vrai. Elle n'avait rien raté du tout. C'est l'essai qui se trompait.",
      trouve: "Un essai peut se tromper, lui aussi. Elle sera heureuse."
    },
    {
      type: "ecrire",
      recit: "Désormais, la machine passera ses essais toute seule, chaque nuit. Au matin, il faut savoir si l'on ouvre. Celle qui décide ne lit pas les phrases. Elle regarde un nombre, celui que rend <code>main</code>.",
      demande: "Quel nombre rend-il, ce matin ? En chiffres.",
      montre: ["/* douze essais réussis, trois ratés */", "int ok = 12, ko = 3;", "", "return ko == 0 ? 0 : 1;"],
      reponses: ["1"],
      faux: [
        { t: "3", non: "Il ne compte pas les ratés. Il dit seulement s'il y en a." },
        { t: "0", non: "Zéro veut dire : tout va bien, on ouvre. Avec trois ratés ?" },
        { t: "12", non: "Personne ne se vante, à cette ligne-là." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "static int bilan(void) {", "@", "(void)ok;", "}", "int main(void) { printf(\"%d\\n\", bilan()); }"], sortie: "1" },
      indices: [
        "Une question, un point d'interrogation, deux réponses possibles.",
        "Les ratés sont-ils au nombre de zéro ?",
        "Non. On prend donc ce qui vient après les deux points."
      ],
      reussite: "Il y a des ratés : on n'ouvre pas. Pour la machine, zéro veut dire « tout va bien », et n'importe quoi d'autre, « viens voir ».",
      trouve: "<code>main</code> rend 0 si tout va bien, 1 sinon. Une machine le lira."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu ajoutes tes propres essais. Le tapis volant, c'est dix écus par jour : vingt pour deux jours, vingt-sept pour trois, avec la remise. Si quelqu'un y touche un jour, on le saura dès le matin.",
      demande: "Écris deux CHECK : service_tarif(&tapis, 2) vaut 20.0 ; service_tarif(&tapis, 3) vaut 27.0.",
      reponses: ["CHECK(service_tarif(&tapis, 2) == 20.0);\nCHECK(service_tarif(&tapis, 3) == 27.0);"],
      faux: [
        { t: "CHECK(service_tarif(&tapis, 2));\nCHECK(service_tarif(&tapis, 3));", non: "Vingt, c'est vrai. Trente aussi. Cet essai-là réussira toujours : dis ce que tu attends." },
        { t: "CHECK(service_tarif(&tapis, 2) = 20.0);\nCHECK(service_tarif(&tapis, 3) = 27.0);", non: "Un seul égal, c'est ranger. Pour comparer, il en faut deux." },
        { t: "CHECK(service_tarif(tapis, 2) == 20.0);\nCHECK(service_tarif(tapis, 3) == 27.0);", non: "Elle attend l'adresse du tapis, pas le tapis." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef struct { double prix_location; } Meuble;", "static double bon(const Meuble *m, int jours) { double t = m->prix_location * jours; return jours >= 3 ? t * 0.9 : t; }", "static double sans_remise(const Meuble *m, int jours) { return m->prix_location * jours; }", "static int ok, ko;", "#define CHECK(cond) do { if (cond) ok++; else { printf(\"FAIL: %s\\n\", #cond); ko++; } } while (0)", "static void essais(double (*service_tarif)(const Meuble *, int)) {", "ok = ko = 0;", "Meuble tapis = { 10.0 };", "@", "printf(\"%d reussis, %d echoues\\n\", ok, ko);", "}", "int main(void) { essais(bon); printf(\"et si l'on oublie la remise :\\n\"); essais(sans_remise); }"], sortie: "2 reussis, 0 echoues\net si l'on oublie la remise :\nFAIL: service_tarif(&tapis, 3) == 27.0\n1 reussis, 1 echoues" },
      indices: [
        "Une condition par essai : l'appel, une comparaison, le nombre attendu.",
        "Deux signes égal.",
        "Et chaque ligne finit par un point-virgule."
      ],
      reussite: "Deux réussis. Puis tu enlèves la remise, pour voir : le second crie aussitôt. C'est à cela qu'on reconnaît un bon essai. Il sait rater."
    }
  ],
  fin: "ELLE SERA HEUREUSE. Au fond de la salle, quelqu'un se mouche. C'est Maître Oubliette, le magicien du château. « C'était moi, dit-il. Le dix-huitième. J'ai dit : <em>elle sera heureuse</em>. Le lendemain, je ne savais plus. » Il pleure dans son chapeau. « C'est joli, non ? — C'est mon préféré », dit Malice.",
  acquis: "Tu sais écrire un essai qui sait rater, et lire ce qu'il dit.",
  suite: "Sous la fenêtre : « Pas de blague aujourd'hui. Désolé. » Malice repose son crayon rouge. Il est malade ? Elle écrit quand même, dessous : <em>Ce n'est pas grave. Revenez.</em> Elle guette jusqu'à minuit. Sur le toit, une ardoise glisse. Puis une autre. Comme si, là-haut, quelqu'un tremblait."
};
