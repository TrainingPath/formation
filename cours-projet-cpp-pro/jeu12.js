/* Leçon 12 — « Un mont et une merveille », épisode 12 : tout couvert et tout faux, l'essai qui voit la faute, demander la couverture à CMake, les trois chemins d'un achat.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Deux et deux",
  decor: "mont-fume",
  decorFin: "mont-guichet",
  avant: "La terre a eu le hoquet. Et tout roule, mais pas du côté qu'on croit.",
  debut: "Vendredi, elle fume. Un petit nuage blanc monte tout droit, devant la mairie, là où la neige a fondu. « C'est du brouillard, dit Mme Merveille. — Il sort du sol. — C'est du brouillard de sol. » Galette a lu un livre, autrefois. Il prononce un mot que personne n'avait jamais dit ici. « Volcan. »",
  but: "Vendre en figeant le prix, et savoir ce que les essais regardent vraiment.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "En attendant, on vend des boules à neige, à cinq écus. La règle a son essai. Il est vert. Elle est couverte à cent pour cent. « Parfaite », dit Mme Merveille. Une dame en prend trois. Elle compte sa monnaie, étonnée.",
      demande: "Combien a-t-elle payé ? Qu'affiche ce programme ?",
      montre: ["double total(double prix, int q) { return prix + q; }", "", "// l'essai :  EXPECT_DOUBLE_EQ(total(2, 2), 4);     vert", "", "int main() {", "    std::cout << total(5, 3) << \"\\n\";", "}"],
      reponses: ["8"],
      faux: [
        { t: "15", non: "C'est ce qu'elle aurait dû payer. Regarde le signe, dans la règle." },
        { t: "4", non: "Ça, c'est l'essai : deux boules à deux écus. Elle en a pris trois, à cinq." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Ne calcule pas ce qui serait juste. Calcule ce que fait la règle.",
        "Quel signe y a-t-il entre <code>prix</code> et <code>q</code> ?",
        "Cinq <em>et</em> trois."
      ],
      reussite: "Huit écus, au lieu de quinze. Deux et deux font quatre. Deux <em>fois</em> deux aussi ! L'essai avait choisi le seul exemple qui ne voit rien.",
      trouve: "Couvert ne veut pas dire juste. La couverture dit où l'on est passé, pas ce qu'on a vérifié."
    },
    {
      type: "toucher", code: true,
      recit: "La règle est toujours fausse. On voudrait un essai qui le crie. Il ne suffit pas de passer dessus : il faut regarder, et choisir des nombres qui ne trichent pas.",
      demande: "Lequel devient rouge ?",
      montre: ["double total(double prix, int q) { return prix + q; }", "", "TEST(Achat, Total) {", "    @", "}"],
      choix: [
        { t: "EXPECT_DOUBLE_EQ(total(2, 2), 4);", non: "C'est celui qu'on avait. Il est vert, et il en est fier." },
        { t: "total(5, 3);", non: "Tu passes devant sans rien regarder. La ligne est couverte. La faute aussi." },
        { t: "EXPECT_DOUBLE_EQ(total(5, 3), 15);", oui: true },
        { t: "EXPECT_NO_THROW(total(5, 3));", non: "Elle ne tombe pas. Elle se trompe, sans faire de bruit." }
      ],
      preuve: { lang: "cpp", dans: ["#include <gtest/gtest.h>", "#include <iostream>", "@", "int main(int argc, char** argv) {", "    ::testing::InitGoogleTest(&argc, argv);", "    auto& l = ::testing::UnitTest::GetInstance()->listeners();", "    delete l.Release(l.default_result_printer());", "    int r = RUN_ALL_TESTS();", "    std::cout << (r ? \"rouge\" : \"vert\") << \"\\n\";", "}"], sortie: "rouge" },
      indices: [
        "Un essai doit dire ce qu'il attend.",
        "Et l'attendre avec des nombres où « plus » et « fois » ne donnent pas la même chose.",
        "Trois boules à cinq écus."
      ],
      reussite: "Rouge ! Enfin. On remplace un petit signe, et il passe au vert. La dame revient payer ses sept écus. Elle est très honnête. Elle vient de loin.",
      trouve: "Un bon essai est un essai qui peut devenir rouge."
    },
    {
      type: "toucher", code: true,
      recit: "Pour savoir par où passent les essais, le compilateur peut glisser un compteur sous chaque ligne. C'est une de ses options. On ne lui parle pas directement : c'est CMake qui fait passer les messages.",
      demande: "Que dit-on à CMake ?",
      montre: ["cmake -S . -B build @", "cmake --build build", "ctest --test-dir build"],
      choix: [
        { t: "--coverage", non: "CMake ne connaît pas ce mot. Il faut lui dire que c'est un message pour le compilateur." },
        { t: "-DCMAKE_CXX_FLAGS=\"--coverage\"", oui: true },
        { t: "-DCMAKE_BUILD_TYPE=Coverage", non: "Une tenue que personne n'a cousue. Il ne dit rien, et il ne compte rien." },
        { t: "-DCMAKE_CXX_FLAGS=\"-Wall\"", non: "Des remarques, oui. Des compteurs, non." }
      ],
      preuve: { lang: "bash", dans: ["# CMakeLists.txt", "cmake_minimum_required(VERSION 3.16)", "project(Monts CXX)", "enable_testing()", "add_executable(tests tests.cpp)", "add_test(NAME unit COMMAND tests)", "# tests.cpp", "int main() { return 0; }", "# terminal", "{", "@", "} > /dev/null 2>&1 || true", "find build -name '*.gcda' 2> /dev/null | grep -q . && echo \"compté\" || echo \"rien de compté\""], sortie: "compté" },
      indices: [
        "Deux des quatre s'adressent au compilateur. Une seule parle de compter.",
        "Les options du compilateur C++ se rangent dans une case de CMake, dont le nom finit par <code>FLAGS</code>.",
        "« Couverture », en anglais, avec deux tirets, bien au chaud entre des guillemets."
      ],
      reussite: "Un compteur sous chaque ligne. Celle qui refuse les commandes trop grosses : zéro passage. Jamais. Personne n'avait jamais commandé mille boules à neige.",
      trouve: "<code>--coverage</code> compte les passages. Les lignes à zéro, personne ne les a jamais essayées."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un achat a trois chemins : la quantité est absurde ; il n'y en a plus assez ; ou bien l'on vend. Les deux refus, personne n'y passe. Sauf le jour où cela compte. Il reste douze boules à neige.",
      demande: "En trois lignes : <code>acheter(0)</code> doit lancer <code>SaisieInvalide</code> ; <code>acheter(999)</code>, <code>StockInsuffisant</code> ; <code>acheter(1)</code> ne doit rien lancer.",
      montre: ["TEST(Achat, TroisChemins) {", "    @", "}"],
      reponses: ["EXPECT_THROW(acheter(0), SaisieInvalide);\nEXPECT_THROW(acheter(999), StockInsuffisant);\nEXPECT_NO_THROW(acheter(1));"],
      faux: [
        { t: "EXPECT_NO_THROW(acheter(1));", non: "C'est le beau chemin, celui que tout le monde essaie. Il en reste deux, dans l'ombre." },
        { t: "EXPECT_THROW(acheter(0), std::exception);\nEXPECT_THROW(acheter(999), std::exception);\nEXPECT_NO_THROW(acheter(1));", non: "N'importe quelle erreur te va. Exige la bonne : chacune a son nom." },
        { t: "EXPECT_THROW(SaisieInvalide, acheter(0));\nEXPECT_THROW(StockInsuffisant, acheter(999));\nEXPECT_NO_THROW(acheter(1));", non: "À l'envers : d'abord ce qu'on fait, ensuite ce qui doit tomber." }
      ],
      preuve: { lang: "cpp", dans: ["#include <gtest/gtest.h>", "#include <iostream>", "class SaisieInvalide : public std::runtime_error { using std::runtime_error::runtime_error; };", "class StockInsuffisant : public std::runtime_error { using std::runtime_error::runtime_error; };", "class AccesRefuse : public std::runtime_error { using std::runtime_error::runtime_error; };", "static int panne = 0;", "static void acheter(int q) {", "    if (q <= 0) { if (panne == 1) return; if (panne == 3) throw StockInsuffisant(\"?\"); throw SaisieInvalide(\"Quantité ?\"); }", "    if (q > 12) { if (panne == 2) return; if (panne == 4) throw SaisieInvalide(\"?\"); throw StockInsuffisant(\"Plus assez\"); }", "}", "@", "int main(int argc, char** argv) {", "    ::testing::InitGoogleTest(&argc, argv);", "    auto& l = ::testing::UnitTest::GetInstance()->listeners();", "    delete l.Release(l.default_result_printer());", "    for (panne = 0; panne < 5; panne++) std::cout << (RUN_ALL_TESTS() ? \"rouge \" : \"vert \");", "}"], sortie: "vert rouge rouge rouge rouge" },
      indices: [
        "Deux vérifications qui attendent une chute, une qui n'en attend pas.",
        "<code>EXPECT_THROW</code> reçoit l'appel, puis le nom de l'exception.",
        "La troisième ne reçoit que l'appel."
      ],
      reussite: "Trois chemins, trois lampes. « Et si l'on veut acheter <em>autre chose</em> ? demande Mme Merveille, sans lever les yeux. Quelque chose de très gros. Le prix reste celui du jour ? » Toujours."
    }
  ],
  fin: "Le soir, Mme Merveille reste seule au guichet. Elle sort de son chapeau un télégramme plié en quatre. Elle le déplie. Elle le replie. Puis elle tape quelque chose, très vite, avec un seul doigt. L'imprimante fait <em>tic, tic, tic</em>. « C'était quoi ? demande Tison. — Une boule à neige », dit-elle.",
  acquis: "Tu sais lire une couverture, t'en méfier, et poser une lampe sur les chemins où personne ne passe.",
  suite: "« Raconte », dit la petite voix, dans le noir. C'est ainsi, chaque soir. Colline s'assied sur sa luge, et raconte. L'école, les vaches, le boulanger. À quoi ressemble un chien. Ce que c'est que bleu. La voix ne l'interrompt jamais. À la fin, elle dit toujours la même chose. « Encore. »"
};
