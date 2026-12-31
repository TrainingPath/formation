/* Leçon 21 — « Un mont et une merveille », épisode 21 : ce qui repart à l'accolade et ce qui reste, louer sans jamais vendre, le trajet d'un changement, la promesse qu'on vérifie.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Bonjour, toi",
  decor: "mont-depart",
  decorFin: "mont-colline",
  avant: "Une colline est née à Plate-Couture, à six heures du matin. Elle voulait savoir ce que c'est que le jour.",
  debut: "Dimanche, midi. C'est l'heure de rendre la montagne. M. Mont met son coussin. Il la soulève, doucement. Il s'arrête. Il sourit. « Neuf mille tout rond », dit-il. L'essai, au rouge depuis seize jours, passe au vert. Le prince est monté sur la colline. Il se cramponne à son chapeau. « C'est <em>haut</em> », dit-il.",
  but: "Refermer le chantier, et laisser derrière soi quelque chose qui tient debout.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "M. Mont s'éloigne, à tout petits pas. Dans ton programme aussi, ce qui est loué repart tout seul, dès qu'on ferme l'accolade. Mais ce qu'on a posé au village, pendant ce temps-là, est au village.",
      demande: "Qu'affiche ce programme ? Trois lignes.",
      montre: ["struct Location {", "    Location()  { std::cout << \"livré\\n\"; }", "    ~Location() { std::cout << \"rendu\\n\"; }", "};", "", "int main() {", "    std::vector<std::string> village{\"la mairie\", \"la Marche\"};", "    {", "        Location mont;", "        village.push_back(\"une colline\");", "    }", "    std::cout << village.size() << \"\\n\";", "}"],
      reponses: ["livré\nrendu\n3"],
      faux: [
        { t: "livré\nrendu\n2", non: "Elle est partie sans rien reprendre. Compte ce qu'il y a au village, maintenant." },
        { t: "livré\n3\nrendu", non: "L'accolade se ferme avant. Quand on compte, la montagne est déjà loin." },
        { t: "rendu\n3", non: "Pour la rendre, il a bien fallu la livrer." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "<code>mont</code> vit entre les deux petites accolades, et pas plus longtemps.",
        "<code>village</code>, lui, est né dehors.",
        "Deux choses au début. Une de plus, en chemin."
      ],
      reussite: "Livré. Rendu. Et trois choses au village, au lieu de deux. Tout le monde regarde la dernière ligne. Même le prince. Il a retiré son chapeau.",
      trouve: "Ce qu'on loue, on le rend. Ce qu'il a laissé, on le garde."
    },
    {
      type: "toucher", code: true,
      recit: "Le prince a repris son argent, au prix du jour où il avait signé. Reste la fiche. Personne ne doit plus pouvoir <em>acheter</em> la montagne. Mais la louer, si : une lettre est arrivée, d'un autre pays plat.",
      demande: "Que change-t-on ?",
      montre: ["UPDATE article SET @", "WHERE nom = 'Grand Mont';"],
      choix: [
        { t: "prix_achat = 0", non: "Gratuite ! Tu entends ces chevaux ? C'est le prince qui revient." },
        { t: "stock_location = 0", non: "Plus personne ne pourrait la louer. Et il reste encore tant de pays plats." },
        { t: "stock_vente = 0", oui: true },
        { t: "nom = 'Pas à vendre'", non: "C'est clair. Mais le service ne lit pas les noms, il lit les stocks." }
      ],
      preuve: { lang: "mysql", dans: ["CREATE TABLE article (id INT PRIMARY KEY, nom VARCHAR(100) NOT NULL, prix_achat INT NOT NULL, stock_location INT NOT NULL, stock_vente INT NOT NULL);", "INSERT INTO article VALUES (1, 'Grand Mont', 9000, 1, 1);", "@", "SELECT IF(stock_vente > 0, 'à vendre', 'pas à vendre') AS vente, IF(stock_location > 0, 'à louer', 'pas à louer') AS location FROM article;"], sortie: "pas à vendre | à louer" },
      indices: [
        "Deux nombres se ressemblent, dans cette fiche. L'un dit combien il en reste à louer.",
        "L'autre dit combien il en reste à vendre.",
        "C'est celui qui était là « pour faire joli »."
      ],
      reussite: "« Avons enfants. Avons luges. N'avons pas de pente. » Mme Merveille plie la lettre, avec soin. Elle ne promet rien. Elle regarde le calendrier, et elle écrit : <em>lundi</em>.",
      trouve: "À louer, oui. À vendre, jamais : elle a encore du travail."
    },
    {
      type: "ordonner",
      recit: "Avant de partir, tu laisses ta méthode, épinglée dans la baraque. Pour la personne qui viendra après toi. Trois semaines qui tiennent en cinq lignes.",
      demande: "Range le trajet d'un changement, de ton clavier jusqu'au prochain village.",
      morceaux: [
        "Une branche, avec le code et son essai, nés le même jour",
        "Tout au vert, une relecture, et l'on fusionne",
        "Une étiquette de version, posée exprès",
        "La salle de répétition, et son contrôle de santé",
        "La vraie maison, avec un contrôle qui sait dire non"
      ],
      indices: [
        "On commence tout petit, à côté de <code>main</code>.",
        "L'étiquette se pose sur ce qui est déjà fusionné.",
        "On répète toujours avant le grand jour."
      ],
      reussite: "Cinq lignes. Tison en ajoute une sixième, au crayon : <em>et l'on s'encorde</em>. Il n'a plus le vertige. Enfin, moins. Enfin, il monte.",
      trouve: "Le « pro », ce n'est pas plus de choses. C'est chaque chose vérifiée."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste un papier : le bon de livraison. Cent ans qu'on y écrit la même phrase, et personne n'avait jamais vérifié. Une promesse, on peut la croire. On peut aussi en faire un essai. C'est le dernier.",
      demande: "En deux lignes : exige que <code>bon.monts()</code> soit égal à 1, et que <code>bon.merveilles()</code> le soit aussi.",
      montre: ["TEST(Bon, PlateCouture) {", "    Bon bon = livrer(\"Plate-Couture\");", "    @", "}"],
      reponses: ["EXPECT_EQ(bon.monts(), 1);\nEXPECT_EQ(bon.merveilles(), 1);", "EXPECT_EQ(1, bon.monts());\nEXPECT_EQ(1, bon.merveilles());"],
      faux: [
        { t: "EXPECT_EQ(bon.monts(), 1);", non: "Le mont, oui. Et la merveille ? C'est elle qu'on n'avait jamais vérifiée." },
        { t: "EXPECT_EQ(bon.monts() + bon.merveilles(), 2);", non: "Deux monts, et pas de merveille : ton essai serait content. Exige chaque chose." },
        { t: "bon.monts() == 1;\nbon.merveilles() == 1;", non: "Tu le dis pour toi. Il faut l'<em>exiger</em>." }
      ],
      preuve: { lang: "cpp", dans: ["#include <gtest/gtest.h>", "#include <iostream>", "#include <string>", "static int panne = 0;", "struct Bon { int m, w; int monts() const { return m; } int merveilles() const { return w; } };", "static Bon livrer(const std::string&) { return panne == 0 ? Bon{1, 1} : panne == 1 ? Bon{1, 0} : panne == 2 ? Bon{0, 1} : Bon{2, 0}; }", "@", "int main(int argc, char** argv) {", "    ::testing::InitGoogleTest(&argc, argv);", "    auto& l = ::testing::UnitTest::GetInstance()->listeners();", "    delete l.Release(l.default_result_printer());", "    for (panne = 0; panne < 4; panne++) std::cout << (RUN_ALL_TESTS() ? \"rouge \" : \"vert \");", "}"], sortie: "vert rouge rouge rouge" },
      indices: [
        "Deux fois la même vérification, celle de l'égalité.",
        "Ce qu'on a livré, puis ce qu'on avait promis.",
        "Une ligne pour le mont. Une ligne pour la merveille."
      ],
      reussite: "Vert. Mme Merveille prend le bon, et coche la première case. Puis la seconde. Elle n'avait jamais fait cela. Sa main tremble un peu. <em>Un mont, et une merveille.</em>"
    }
  ],
  fin: "On regarde partir la montagne. Cela dure longtemps : dans ce pays, on voit s'en aller les gens pendant trois jours. Colline est montée tout en haut, seule, avec sa luge. Elle remplit ses poumons, pour crier la première. Trop tard. « Bonjour, toi ! » dit la colline.",
  acquis: "Tu sais mener un projet du premier commit jusqu'au grand jour, et vérifier chaque promesse en chemin.",
  suite: "C'est bien la première fois qu'un écho commence. Colline éclate de rire, et la pente rit avec elle. Et tout au bout du pays, si loin qu'il faut trois jours pour y aller, quelqu'un de très grand répond, tout bas : « …jour ! »"
};
