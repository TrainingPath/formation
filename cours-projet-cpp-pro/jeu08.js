/* Leçon 8 — « Un mont et une merveille », épisode 8 : refuser aux deux bords, vérifier avant de noter, l'essai qui voit une barre de trop, deux refus de deux sortes.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Toi pousse",
  decor: "mont-pousser",
  decorFin: "mont-pain",
  avant: "La Marche a pris un centimètre. En quarante ans, cela n'était jamais arrivé.",
  debut: "Lundi, huit heures. Ce matin, la voix est très claire. « Toi pousse ! » On se regarde. « Elle veut qu'on pousse ? dit Tison. — Pousser quoi ? — Ben… elle. » À neuf heures, tout le village est là, les deux mains contre la montagne. Trois cents personnes. On pousse. On pousse encore. Elle ne bouge pas.",
  but: "Refuser tout de suite ce qui n'a pas de sens, et dire pourquoi.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Galette voudrait garder la montagne cent jours. Un monsieur la voudrait zéro jour, « juste pour voir ». Une location dure de un à trente jours. Le service doit refuser ces deux-là, et personne d'autre.",
      demande: "Dans quel cas refuse-t-il ?",
      montre: ["void validerDuree(int jours) {", "    if (@)", "        throw SaisieInvalide(\"Entre 1 et 30 jours\");", "}"],
      choix: [
        { t: "jours < 1 && jours > 30", non: "Plus petit que un, et plus grand que trente, à la fois ? Aucun nombre n'est comme cela. On ne refuserait jamais." },
        { t: "jours < 1 || jours > 30", oui: true },
        { t: "jours <= 1 || jours >= 30", non: "Un jour, c'est permis. Trente aussi. Tu mets dehors ceux qui sont pile au bord." },
        { t: "jours < 30", non: "Vingt et un, c'est moins que trente : tu viens de renvoyer Plate-Couture." }
      ],
      preuve: { lang: "cpp", dans: ["class SaisieInvalide : public std::runtime_error { using std::runtime_error::runtime_error; };", "class StockInsuffisant : public std::runtime_error { using std::runtime_error::runtime_error; };", "class AccesRefuse : public std::runtime_error { using std::runtime_error::runtime_error; };", "@", "int main() {", "    for (int j : {0, 1, 21, 30, 31}) {", "        try { validerDuree(j); std::cout << \"oui \"; }", "        catch (const SaisieInvalide&) { std::cout << \"non \"; }", "    }", "}"], sortie: "non oui oui oui non" },
      indices: [
        "Essaie avec 0, 1, 30 et 31. Seuls le premier et le dernier doivent sortir.",
        "Il suffit qu'une des deux choses soit fausse pour refuser.",
        "« L'un <em>ou</em> l'autre », cela s'écrit avec deux barres droites."
      ],
      reussite: "Zéro, dehors. Cent, dehors. « Trente et un ? propose Galette. — Dehors. — Trente et demi ? » Le compilateur le regarde, et ne répond pas.",
      trouve: "On refuse si c'est trop petit <em>ou</em> trop grand. Les deux bords, eux, sont permis."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison a écrit la location de Galette. « D'abord je note, ensuite je vérifie. C'est plus rapide. » Cent jours : le service refuse, évidemment. Il lance <code>SaisieInvalide</code>, le guichet l'attrape, et s'excuse. Au départ, il n'y avait aucune location.",
      demande: "Et maintenant, combien ? Qu'affiche ce programme ?",
      montre: ["void louer(sql::Connection& con, int jours) {", "    LocationRepository::inserer(con, jours);", "    validerDuree(jours);                      // de 1 à 30, sinon : exception", "}", "", "void demander(sql::Connection& con) {", "    try { louer(con, 100); }", "    catch (const SaisieInvalide&) { }", "    std::cout << LocationRepository::compter(con) << \"\\n\";", "}"],
      reponses: ["1"],
      faux: [
        { t: "0", non: "Elle est refusée. Mais elle était déjà écrite : on avait noté avant de vérifier." },
        { t: "100", non: "Ça, c'est le nombre de jours. On compte les locations." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "class SaisieInvalide : public std::runtime_error { using std::runtime_error::runtime_error; };", "class StockInsuffisant : public std::runtime_error { using std::runtime_error::runtime_error; };", "class AccesRefuse : public std::runtime_error { using std::runtime_error::runtime_error; };", "static void validerDuree(int jours) { if (jours < 1 || jours > 30) throw SaisieInvalide(\"Entre 1 et 30 jours\"); }", "struct LocationRepository {", "    static void inserer(sql::Connection& con, int jours) {", "        std::unique_ptr<sql::PreparedStatement> p(con.prepareStatement(\"INSERT INTO location (jours) VALUES (?)\"));", "        p->setInt(1, jours);", "        p->executeUpdate();", "    }", "    static int compter(sql::Connection& con) {", "        std::unique_ptr<sql::Statement> s(con.createStatement());", "        std::unique_ptr<sql::ResultSet> r(s->executeQuery(\"SELECT COUNT(*) FROM location\"));", "        r->next();", "        return r->getInt(1);", "    }", "};", "@", "int main() { auto con = ouvrir(); demander(*con); }", "// --- base.sql ---", "CREATE TABLE location (id INT AUTO_INCREMENT PRIMARY KEY, jours INT NOT NULL);"] },
      indices: [
        "Suis <code>louer</code> du doigt, ligne par ligne, avec 100.",
        "La première ligne a déjà fini quand la seconde se fâche.",
        "Rien, ici, n'efface ce qui a été écrit."
      ],
      reussite: "Une. On a dit non à Galette, et il a quand même la montagne pour cent jours. Il trouve que le service est très bien fait.",
      trouve: "On vérifie à la porte, avant de toucher à la base."
    },
    {
      type: "toucher", code: true,
      recit: "Quelqu'un est passé par là cette nuit. La règle dit maintenant <code>&lt;= 1</code>. Une toute petite barre de trop. Il y a quatre essais. Trois restent verts, et n'ont rien remarqué.",
      demande: "Lequel devient rouge ?",
      montre: ["void validerDuree(int jours) {", "    if (jours <= 1 || jours > 30)", "        throw SaisieInvalide(\"Entre 1 et 30 jours\");", "}", "TEST(Duree, Bords) {", "    @", "}"],
      choix: [
        { t: "EXPECT_THROW(validerDuree(0), SaisieInvalide);", non: "Zéro est refusé, avec la barre ou sans." },
        { t: "EXPECT_NO_THROW(validerDuree(15));", non: "Quinze est au milieu. Il ne voit jamais rien, quinze." },
        { t: "EXPECT_THROW(validerDuree(31), SaisieInvalide);", non: "Trente et un est de l'autre côté. Il n'a rien senti." },
        { t: "EXPECT_NO_THROW(validerDuree(1));", oui: true }
      ],
      preuve: { lang: "cpp", dans: ["#include <gtest/gtest.h>", "#include <iostream>", "class SaisieInvalide : public std::runtime_error { using std::runtime_error::runtime_error; };", "class StockInsuffisant : public std::runtime_error { using std::runtime_error::runtime_error; };", "class AccesRefuse : public std::runtime_error { using std::runtime_error::runtime_error; };", "@", "int main(int argc, char** argv) {", "    ::testing::InitGoogleTest(&argc, argv);", "    auto& l = ::testing::UnitTest::GetInstance()->listeners();", "    delete l.Release(l.default_result_printer());", "    int r = RUN_ALL_TESTS();", "    std::cout << (r ? \"rouge\" : \"vert\") << \"\\n\";", "}"], sortie: "rouge" },
      indices: [
        "La règle abîmée refuse quelqu'un qu'elle devrait laisser passer.",
        "Qui est à la fois permis, et touché par la petite barre ?",
        "Un seul jour."
      ],
      reussite: "Un jour, tout pile. C'est le seul qui l'a vue. On enlève la barre. On cherche qui l'a mise. Tison a de l'encre au bout du museau.",
      trouve: "On essaie aussi ce qui est <em>permis</em>, juste au bord : <code>EXPECT_NO_THROW</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Quinze heures. On pousse depuis six heures. Mme Merveille veut une règle, pour la prochaine fois. Il faut au moins une personne. Et il ne faut pas en demander plus que le village n'en a.",
      demande: "En deux lignes : si <code>n</code> est nul ou négatif, <code>SaisieInvalide</code>, message <code>Personne</code> ; s'il dépasse <code>habitants</code>, <code>StockInsuffisant</code>, message <code>Trop petit</code>.",
      montre: ["void validerPousseurs(int n, int habitants) {", "    @", "}"],
      reponses: ["if (n <= 0) throw SaisieInvalide(\"Personne\");\nif (n > habitants) throw StockInsuffisant(\"Trop petit\");", "if (n < 1) throw SaisieInvalide(\"Personne\");\nif (n > habitants) throw StockInsuffisant(\"Trop petit\");", "if (n <= 0) { throw SaisieInvalide(\"Personne\"); }\nif (n > habitants) { throw StockInsuffisant(\"Trop petit\"); }", "if (n <= 0) throw SaisieInvalide(\"Personne\");\nelse if (n > habitants) throw StockInsuffisant(\"Trop petit\");"],
      faux: [
        { t: "if (n <= 0 || n > habitants) throw SaisieInvalide(\"Personne\");", non: "Deux ennuis différents, et un seul nom. L'étage du dessus ne saura pas quoi répondre." },
        { t: "if (n < 0) throw SaisieInvalide(\"Personne\");\nif (n > habitants) throw StockInsuffisant(\"Trop petit\");", non: "Zéro n'est pas négatif : il passe. Une montagne poussée par personne." },
        { t: "if (n <= 0) throw SaisieInvalide(\"Personne\");\nif (n >= habitants) throw StockInsuffisant(\"Trop petit\");", non: "Tout le village à la fois, c'est permis. On vient de le faire." }
      ],
      preuve: { lang: "cpp", dans: ["class SaisieInvalide : public std::runtime_error { using std::runtime_error::runtime_error; };", "class StockInsuffisant : public std::runtime_error { using std::runtime_error::runtime_error; };", "class AccesRefuse : public std::runtime_error { using std::runtime_error::runtime_error; };", "@", "int main() {", "    for (int n : {0, 1, 300, 301}) {", "        try { validerPousseurs(n, 300); std::cout << \"on pousse\\n\"; }", "        catch (const SaisieInvalide& e) { std::cout << \"saisie : \" << e.what() << \"\\n\"; }", "        catch (const StockInsuffisant& e) { std::cout << \"stock : \" << e.what() << \"\\n\"; }", "    }", "}"], sortie: "saisie : Personne\non pousse\non pousse\nstock : Trop petit" },
      indices: [
        "Deux questions, l'une après l'autre. Chacune finit par un <code>throw</code>.",
        "« Nul ou négatif » : un seul signe suffit, avec une petite barre dessous.",
        "Après <code>throw</code>, le nom de l'exception, et son message entre parenthèses."
      ],
      reussite: "Zéro, trop peu. Trois cent un, trop. Trois cents, exactement : cela n'a servi à rien, mais c'était dans les règles."
    }
  ],
  fin: "M. Mont revient de la forêt, un sapin sous chaque bras. Il découvre le village entier, rouge, en sueur, appuyé contre la montagne. « Qu'est-ce que vous faites ? — On pousse ! dit Galette. C'est elle qui l'a demandé. » Le géant réfléchit longtemps. « Ah bon », dit-il.",
  acquis: "Tu sais refuser à la porte, donner un nom à chaque refus, et vérifier que tu ne refuses personne de trop.",
  suite: "Le soir, trop fatigué pour ranger, Galette oublie un bol de pâte par terre, devant la mairie. Au matin, il y a quelque chose de rond dans le bol. De rond, de doré, de gonflé. Il n'a jamais fait que du plat. Il recule d'un pas. « C'est quoi, ça ? »"
};
