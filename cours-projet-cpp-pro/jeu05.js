/* Leçon 5 — « Un mont et une merveille », épisode 5 : lire un constructeur, la colonne lue deux fois, la bibliothèque qui fournit le main des essais, un essai qui doit rester rouge.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Encore !",
  decor: "mont-luges",
  decorFin: "mont-rire",
  avant: "Merveilles en stock : zéro. Et la soupe de Tison penche d'un cheveu.",
  debut: "Vendredi, la neige est parfaite. En haut de la première pente, tous les enfants de Plate-Couture attendent, assis sur leurs luges. Ils attendent qu'il se passe quelque chose. Personne ne leur a jamais dit qu'il fallait se lancer. Colline, la première, donne un petit coup de talon. Et le monde se met à glisser.",
  but: "Écrire la fiche d'une montagne, la lire dans la base, et l'essayer le jour même.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "La fiche du Grand Mont finit par deux nombres qui se ressemblent : combien il en reste à louer, puis combien à vendre. Il est ici, chez nous. À louer, il n'en reste donc pas.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Article {", "    std::string nom_;", "    int stockLocation_, stockVente_;", "public:", "    Article(std::string nom, int sl, int sv)", "        : nom_(std::move(nom)), stockLocation_(sl), stockVente_(sv) {}", "    bool disponibleLocation() const { return stockLocation_ > 0; }", "};", "", "int main() {", "    Article mont(\"Grand Mont\", /*stockLoc*/ 0, /*stockVente*/ 1);", "    std::cout << (mont.disponibleLocation() ? \"libre\" : \"sorti\") << \"\\n\";", "}"],
      reponses: ["sorti"],
      faux: [
        { t: "libre", non: "Le 1 est à la dernière place : c'est le stock de vente. Pour la location, il n'en reste plus." },
        { t: "Grand Mont", non: "Son nom est rangé dans la fiche. On ne l'a pas demandé." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Le constructeur range chaque valeur à sa place, dans l'ordre.",
        "Les petits mots entre barres et étoiles disent à quoi sert chaque nombre.",
        "Zéro, est-ce plus grand que zéro ?"
      ],
      reussite: "Sorti. Et comment ! Il est au bout de la rue, avec quarante enfants dessus. « Et ce 1, à vendre ? » demande Tison. « Oh, ça, dit Mme Merveille. C'est pour faire joli. »",
      trouve: "Une petite règle sans base ni écran, <code>disponibleLocation()</code>, s'essaie en une ligne."
    },
    {
      type: "toucher", code: true,
      recit: "Dans la base, la fiche dit bien : zéro à louer. Dans le programme, la montagne est libre, et quelqu'un essaie déjà de la réserver pour demain. Entre la ligne et l'objet, on a lu deux fois la même colonne.",
      demande: "Touche la ligne qui se trompe.",
      montre: ["Article ArticleRepository::mapper(sql::ResultSet* r) {", "    return Article(", "        r->getString(\"nom\"),", "        r->getInt(\"stock_vente\"),        // combien à louer", "        r->getInt(\"stock_vente\"));       // combien à vendre", "}"],
      choix: [
        { t: "        r->getString(\"nom\"),", non: "« Grand Mont ». Le nom est juste, et il est à sa place." },
        { t: "        r->getInt(\"stock_vente\"),        // combien à louer", oui: true },
        { t: "        r->getInt(\"stock_vente\"));       // combien à vendre", non: "À vendre : la colonne de la vente. Celle-ci fait ce qu'elle dit." }
      ],
      preuve: { lang: "cpp", corrige: "        r->getInt(\"stock_location\"),     // combien à louer", dans: ["#include \"base.h\"", "class Article {", "    std::string nom_;", "    int stockLocation_, stockVente_;", "public:", "    Article(std::string nom, int sl, int sv) : nom_(std::move(nom)), stockLocation_(sl), stockVente_(sv) {}", "    bool disponibleLocation() const { return stockLocation_ > 0; }", "    bool aVendre() const { return stockVente_ > 0; }", "    const std::string& nom() const { return nom_; }", "};", "struct ArticleRepository { static Article mapper(sql::ResultSet* r); };", "@", "int main() {", "    auto con = ouvrir();", "    std::unique_ptr<sql::Statement> stmt(con->createStatement());", "    std::unique_ptr<sql::ResultSet> r(stmt->executeQuery(\"SELECT * FROM article\"));", "    r->next();", "    Article a = ArticleRepository::mapper(r.get());", "    std::cout << a.nom() << \" : \" << (a.disponibleLocation() ? \"libre\" : \"sorti\") << (a.aVendre() ? \", à vendre\" : \"\") << \"\\n\";", "}", "// --- base.sql ---", "CREATE TABLE article (id INT PRIMARY KEY, nom VARCHAR(100) NOT NULL, stock_location INT NOT NULL, stock_vente INT NOT NULL);", "INSERT INTO article VALUES (1, 'Grand Mont', 0, 1);"], sortie: "Grand Mont : sorti, à vendre" },
      indices: [
        "Compare ce que dit la note, au bout de la ligne, et le nom de la colonne.",
        "Une des deux lignes promet « à louer », et va lire ailleurs.",
        "La bonne colonne s'appelle <code>stock_location</code>. Laquelle devait la lire ?"
      ],
      reussite: "Un mot pour un autre, et l'on louait une montagne déjà partie. C'est le seul endroit du programme qui connaît les noms des colonnes. Au moins, on sait où chercher.",
      trouve: "Le mapper est le seul à connaître les colonnes. C'est là que ligne et objet se trompent de case."
    },
    {
      type: "toucher", code: true,
      recit: "Un essai naît le même jour que la règle. Pour GoogleTest, on fabrique un second programme, celui des essais, et l'on y visse la bibliothèque. Une de ses pièces fait un cadeau : elle fournit aussi le <code>main</code>.",
      demande: "Laquelle visser ?",
      montre: ["find_package(GTest REQUIRED)", "enable_testing()", "add_executable(tests tests.cpp)", "target_link_libraries(tests PRIVATE @)", "add_test(NAME unit COMMAND tests)"],
      choix: [
        { t: "GTest::gtest", non: "Celle-là, sans le cadeau. Il n'y a pas de <code>main</code> dans tes essais : l'assemblage s'arrête." },
        { t: "tests", non: "Un programme vissé à lui-même. CMake refuse, et on le comprend." },
        { t: "GTest::gtest_main", oui: true },
        { t: "GoogleTest", non: "C'est son nom de famille. Dans l'atelier, elle porte un autre nom, en deux morceaux." }
      ],
      preuve: { lang: "bash", dans: ["# CMakeLists.txt", "cmake_minimum_required(VERSION 3.16)", "project(Monts CXX)", "set(CMAKE_CXX_STANDARD 17)", "@", "# tests.cpp", "#include <gtest/gtest.h>", "TEST(Mont, Existe) { EXPECT_TRUE(2100 > 0); }", "# terminal", "{ cmake -S . -B build && cmake --build build; } > /dev/null 2>&1 && ctest --test-dir build 2>&1 | grep -o '100% tests passed' || echo \"rien à essayer\""], sortie: "100% tests passed" },
      indices: [
        "Dans <code>tests.cpp</code>, il n'y a que des <code>TEST(…)</code>.",
        "Il faut donc quelqu'un pour les lancer.",
        "Le nom de la pièce le dit, à la fin."
      ],
      reussite: "Un essai lancé, un essai vert. Il vérifiait que la montagne mesure plus de zéro mètre. Il faut bien commencer quelque part.",
      trouve: "<code>GTest::gtest_main</code> : la bibliothèque, et le <code>main</code> qui lance les essais."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On pèse la montagne, pour sa fiche. M. Mont la soulève d'une main, doucement, et la repose. Le catalogue dit neuf mille. M. Mont ne dit rien. Il la soulève encore, un tout petit peu, comme on berce.",
      demande: "En une ligne : exige que <code>mont.poids()</code> soit égal à 9000, en laissant GoogleTest dire ce qu'il a trouvé.",
      montre: ["TEST(Mont, Poids) {", "    Mont mont = peser();", "    @", "}"],
      reponses: ["EXPECT_EQ(mont.poids(), 9000);", "EXPECT_EQ(9000, mont.poids());"],
      faux: [
        { t: "EXPECT_TRUE(mont.poids() == 9000);", non: "Il dirait non, sans dire combien. Il existe une vérification faite pour l'égalité : elle montre les deux nombres." },
        { t: "EXPECT_EQ(mont.poids(), 9021);", non: "Tu recopies ce que dit la balance. Un essai qui dit toujours oui ne sert à personne." },
        { t: "mont.poids() == 9000;", non: "Tu compares, et tu gardes la réponse pour toi. Il faut l'exiger." }
      ],
      preuve: { lang: "cpp", dans: ["#include <gtest/gtest.h>", "#include <iostream>", "#include <sstream>", "struct Mont { int poids_; int poids() const { return poids_; } };", "static Mont peser() { return Mont{9021}; }", "@", "struct Dire : ::testing::EmptyTestEventListener {", "    void OnTestPartResult(const ::testing::TestPartResult& r) override { std::cout << (std::string(r.message()).find(\"9021\") != std::string::npos ? \"rouge, trouvé 9021\\n\" : \"rouge, sans dire pourquoi\\n\"); }", "};", "int main(int argc, char** argv) {", "    ::testing::InitGoogleTest(&argc, argv);", "    auto& l = ::testing::UnitTest::GetInstance()->listeners();", "    delete l.Release(l.default_result_printer());", "    l.Append(new Dire);", "    if (RUN_ALL_TESTS() == 0) std::cout << \"vert\\n\";", "}"], sortie: "rouge, trouvé 9021" },
      indices: [
        "Toutes ces vérifications commencent par <code>EXPECT_</code>.",
        "Deux lettres, pour <em>equal</em> : égal.",
        "Entre parenthèses, ce qu'on a mesuré, puis ce qu'on attendait."
      ],
      reussite: "Rouge. Attendu : 9000. Trouvé : 9021. « C'est la neige », dit Mme Merveille. M. Mont secoue la tête. « Elle est plus lourde que d'habitude », dit-il, tout bas."
    }
  ],
  fin: "Le soir, Colline fait une dernière descente, toute seule, à plat ventre. Elle arrive en bas la tête dans la neige, et elle rit. La montagne répète son rire. Et puis la petite voix rit, elle aussi. C'est un rire tout neuf, un peu grinçant, qui n'avait jamais servi.",
  acquis: "Tu sais changer une ligne de la base en objet, et écrire l'essai le même jour que la règle.",
  suite: "« …C'est quoi, ça ? demande la voix. — C'est rire », dit Colline, essoufflée. Un silence. On dirait que quelqu'un range le mot quelque part, avec soin. Et puis, si fort qu'un paquet de neige dégringole d'un sapin : « ENCORE ! »"
};
