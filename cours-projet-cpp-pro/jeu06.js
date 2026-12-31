/* Leçon 6 — « Un mont et une merveille », épisode 6 : une règle qui rend toujours la même chose, la semaine commencée, faire parler ctest, poser deux essais au bord.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Toi a faim",
  decor: "mont-galettes",
  decorFin: "mont-rond",
  avant: "La montagne pèse vingt et un de trop. Et quelqu'un, là-dedans, a ri pour la première fois.",
  debut: "Samedi, grand monde. On vient de tout le pays plat pour voir une pente. La petite voix est de bonne humeur. « Toi a faim ! » crie-t-elle à neuf heures. « C'est gentil de demander, dit Galette. Un peu, oui. » Et il distribue ses galettes. Elles sont plates. Tout est plat, chez Galette.",
  but: "Écrire les règles de la maison une seule fois, et les faire garder par des essais.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Mme Merveille a quatre façons de calculer un prix. L'une change d'avis à chaque fois. L'une raconte sa vie. L'une regarde d'abord l'heure. Le service n'en garde qu'une : celle qui, à la même question, rend toujours la même réponse.",
      demande: "Laquelle garde-t-il ?",
      montre: ["static double tarif(double prix, int jours) {", "    @", "}"],
      choix: [
        { t: "static int n = 0; return prix * jours + n++;", non: "Un écu de plus à chaque fois qu'on demande. À la fin, plus personne ne demande." },
        { t: "std::cout << \"Affaire !\\n\"; return prix * jours;", non: "Le prix est bon. Mais elle parle au public, et ce n'est pas son étage." },
        { t: "return prix * jours * (heure() < 12 ? 1 : 2);", non: "Le matin, un prix. L'après-midi, le double. Comment veux-tu l'essayer ?" },
        { t: "return prix * jours;", oui: true }
      ],
      preuve: { lang: "cpp", dans: ["#include <iostream>", "[[maybe_unused]] static int heure() { static int h = 11; return h++; }", "@", "int main() {", "    double matin = tarif(12.0, 3), soir = tarif(12.0, 3);", "    std::cout << (matin == soir ? \"pareil\" : \"change\") << \", \" << matin << \"\\n\";", "}"], sortie: "pareil, 36" },
      indices: [
        "Pose-lui deux fois la même question.",
        "Elle ne doit ni compter les visites, ni parler, ni regarder la pendule.",
        "C'est la plus courte."
      ],
      reussite: "La plus courte. Mme Merveille est un peu déçue : elle aimait bien « Affaire ! ». On lui laisse, pour l'affiche.",
      trouve: "Une règle du service ne dépend que de ce qu'on lui donne. Elle s'essaie en une ligne."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Un mont se loue à la semaine, et toute semaine commencée est due. « C'est dans le contrat, dit Mme Merveille. En petit. » Entre deux entiers, la division laisse tomber le reste. Pour une fois, on s'en sert exprès.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int semaines(int jours) { return (jours + 6) / 7; }", "", "int main() {", "    std::cout << semaines(7) << \" \" << semaines(8) << \"\\n\";", "}"],
      reponses: ["1 2"],
      faux: [
        { t: "1 1", non: "8 et 6 font 14. Combien de fois 7, dans 14 ?" },
        { t: "2 2", non: "7 et 6 font 13. Il n'y a qu'un seul 7 entier, dans 13." },
        { t: "1.8 2", non: "Deux entiers : le reste tombe, et la virgule avec." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Fais d'abord la parenthèse, puis la division.",
        "13 divisé par 7 : on ne garde que la partie entière.",
        "14 divisé par 7, en revanche, tombe juste."
      ],
      reussite: "Sept jours, une semaine. Huit jours, deux. « Et la montagne, elle est à nous jusqu'à quand ? » demande Colline. Le dimanche vingt-trois, à midi. Elle compte sur ses moufles.",
      trouve: "<code>(jours + 6) / 7</code> : toute semaine commencée compte pour une."
    },
    {
      type: "toucher", code: true,
      recit: "Le robot lance les essais à chaque envoi. Hier, il a répondu : <em>unit, Failed</em>. Et plus un mot. Un essai était rouge, mais lequel ? Et de combien ? On a cherché une heure, avec des lampes.",
      demande: "Quelle option lui fait dire ce qui n'allait pas ?",
      montre: ["ctest --test-dir build @"],
      choix: [
        { t: "--quiet", non: "Encore plus discret ? Il ne dirait même plus qu'un essai est rouge." },
        { t: "--output-on-failure", oui: true },
        { t: "--stop-on-failure", non: "Il s'arrêterait au premier rouge. Toujours sans dire pourquoi." },
        { t: "--show-only", non: "Il récite la liste des essais, très poliment, et n'en lance aucun." }
      ],
      preuve: { lang: "bash", dans: ["# CMakeLists.txt", "cmake_minimum_required(VERSION 3.16)", "project(Monts CXX)", "set(CMAKE_CXX_STANDARD 17)", "find_package(GTest REQUIRED)", "enable_testing()", "add_executable(tests tests.cpp)", "target_link_libraries(tests PRIVATE GTest::gtest_main)", "add_test(NAME unit COMMAND tests)", "# tests.cpp", "#include <gtest/gtest.h>", "static int peser() { return 9021; }", "TEST(Mont, Poids) { EXPECT_EQ(peser(), 9000); }", "# terminal", "{ cmake -S . -B build && cmake --build build; } > /dev/null 2>&1", "{", "@", "} > journal 2>&1 || true", "grep -q 'Which is: 9021' journal && echo \"trouvé : 9021\" || echo \"on ne sait pas\""], sortie: "trouvé : 9021" },
      indices: [
        "On ne veut du bruit que lorsqu'un essai échoue.",
        "« Ce qui s'affiche », puis « en cas d'échec », en anglais.",
        "Quatre mots, reliés par des tirets, et « failure » à la fin."
      ],
      reussite: "<em>Mont.Poids. Attendu : 9000. Trouvé : 9021.</em> Encore elle. Le robot est devenu très bavard. Tison lui répond.",
      trouve: "<code>--output-on-failure</code> : un essai rouge dit ce qu'il attendait, et ce qu'il a trouvé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une règle se casse toujours au bord. Sept jours, c'est encore une semaine. Huit, ce n'en est plus une. Il faut poser les deux essais là, exactement. Au milieu, tout le monde a raison.",
      demande: "En deux lignes : exige que <code>semaines(7)</code> soit égal à 1, puis <code>semaines(8)</code> à 2.",
      montre: ["TEST(Tarif, SemaineCommencee) {", "    @", "}"],
      reponses: ["EXPECT_EQ(semaines(7), 1);\nEXPECT_EQ(semaines(8), 2);", "EXPECT_EQ(1, semaines(7));\nEXPECT_EQ(2, semaines(8));"],
      faux: [
        { t: "EXPECT_EQ(semaines(3), 1);\nEXPECT_EQ(semaines(10), 2);", non: "C'est vrai, et c'est au milieu. La règle peut se casser au bord sans que tes essais le voient." },
        { t: "EXPECT_EQ(semaines(7), 2);\nEXPECT_EQ(semaines(8), 2);", non: "Sept jours, c'est une semaine tout juste. Tu en fais payer une de trop." },
        { t: "semaines(7) == 1;\nsemaines(8) == 2;", non: "Tu compares, et personne n'écoute la réponse. Il faut l'exiger." }
      ],
      preuve: { lang: "cpp", dans: ["#include <gtest/gtest.h>", "#include <iostream>", "static int panne = 0;", "static int semaines(int jours) { return panne == 0 ? (jours + 6) / 7 : panne == 1 ? jours / 7 + 1 : jours / 7; }", "@", "int main(int argc, char** argv) {", "    ::testing::InitGoogleTest(&argc, argv);", "    auto& l = ::testing::UnitTest::GetInstance()->listeners();", "    delete l.Release(l.default_result_printer());", "    for (panne = 0; panne < 3; panne++) std::cout << (RUN_ALL_TESTS() ? \"rouge \" : \"vert \");", "}"], sortie: "vert rouge rouge" },
      indices: [
        "Deux fois la même vérification, celle de l'égalité.",
        "Entre parenthèses : l'appel, une virgule, ce qu'on attend.",
        "La première avec 7, la seconde avec 8. Chacune finit par un point-virgule."
      ],
      reussite: "Une barrière de chaque côté du bord. Mme Merveille essaie de compter huit jours pour une semaine, « pour voir ». Le robot rougit. Elle aussi."
    }
  ],
  fin: "« Toi a faim », répète la voix, le soir. « Mais on a déjà mangé ! » dit Galette. Colline ne dit rien. Quand tout le monde est rentré, elle revient. Elle pose une galette dans la neige, au pied de la montagne, et repart sur la pointe des pieds.",
  acquis: "Tu sais écrire une règle qui ne dépend de rien, et poser les essais là où elle peut casser.",
  suite: "Au matin, la galette est toujours là, dure comme une assiette. Mais tout autour, la neige a fondu. Un rond parfait, large comme une roue, avec de l'herbe dedans. « C'est quand, qu'on a faim ? demande Colline à sa mère. — Surtout quand on grandit. »"
};
