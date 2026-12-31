/* Leçon 16 — « Un mont et une merveille », épisode 16 : relire toutes les phrases d'une même voix, le service qui dit non à tout le monde, un menu n'est pas une porte, vérifier puis agir.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "C'est moi",
  decor: "mont-portes",
  decorFin: "mont-oui",
  avant: "La petite voix se tait depuis dimanche. Cette nuit, Colline a compris quelque chose.",
  debut: "Mardi, six heures. Colline tambourine à toutes les portes. « On a tout compris à l'envers ! Quand la voix a demandé <em>c'est qui ?</em>, j'ai répondu : <em>c'est moi !</em> Alors <em>Moi</em>, pour elle, c'est mon nom ! Et quand j'ai dit : <em>et toi ?</em>… » Elle reprend sa respiration. « <em>Toi</em>, c'est le sien. »",
  but: "Donner à chacun son espace, et laisser les services garder la porte.",
  moteur: "mysql",
  base: "CREATE TABLE phrase (id INT AUTO_INCREMENT PRIMARY KEY, jour DATE NOT NULL, texte VARCHAR(200) NOT NULL);\nINSERT INTO phrase (jour, texte) VALUES ('2028-01-03', 'C''est qui ?'), ('2028-01-04', 'Moi !'), ('2028-01-04', 'Toi.'), ('2028-01-05', 'C''est quoi, jour ?'), ('2028-01-07', 'Encore !'), ('2028-01-08', 'Toi a faim.'), ('2028-01-09', 'Toi a chaud.'), ('2028-01-10', 'Toi pousse.'), ('2028-01-11', 'Non.'), ('2028-01-12', 'Pourquoi ?'), ('2028-01-13', 'Hic.'), ('2028-01-14', 'Raconte.'), ('2028-01-15', 'Toi est trop grand pour ici.'), ('2028-01-15', 'Encore.'), ('2028-01-16', 'Moi reste ?');",
  etapes: [
    {
      type: "requete",
      recit: "Un silence. On entend la neige fondre. « Tison, dit Mme Niveau, tout bas. La liste. » Il court la chercher. On veut toutes les phrases où la voix parle d'elle-même. Celles où elle dit <em>Toi</em>, pour <em>je</em>.",
      demande: "Affiche <code>texte</code>, pour les phrases qui contiennent <code>Toi</code>, rangées par <code>id</code>.",
      tables: "phrase (id, jour, texte)",
      solution: "SELECT texte FROM phrase WHERE texte LIKE '%Toi%' ORDER BY id;",
      trie: true,
      faux: [
        { t: "SELECT texte FROM phrase WHERE texte = 'Toi' ORDER BY id;", non: "Aucune n'est exactement cela. Elles <em>contiennent</em> le mot, avec autre chose autour." },
        { t: "SELECT texte FROM phrase WHERE texte LIKE '%Moi%' ORDER BY id;", non: "Celles-là parlent de Colline. On cherche celles où la voix parle d'elle-même." },
        { t: "SELECT texte FROM phrase WHERE texte LIKE 'Toi %' ORDER BY id;", non: "Il manque la toute première : « Toi. » Il n'y avait qu'un point derrière, et tu exiges un blanc." }
      ],
      indices: [
        "« Contient », en SQL, c'est <code>LIKE</code>, avec un joker.",
        "Le joker veut dire « n'importe quoi ». Il en faut un de chaque côté.",
        "Et l'on range par <code>id</code>, pour garder l'ordre."
      ],
      reussite: "« J'ai faim. J'ai chaud. Je… » Tison s'arrête. « <em>Je pousse.</em> » On a poussé cette montagne pendant six heures. Personne n'ose se regarder. « Je suis trop grand pour ici. »",
      trouve: "Avant de répondre, il faut savoir qui parle, et de qui."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Et dimanche, « Moi reste ? », c'était : <em>Colline, tu restes ?</em> On lui a dit non. Mme Niveau s'assied. Dire non à tout le monde, c'est facile. Ce service-là le fait très bien, lui aussi.",
      demande: "Un de ces deux essais devient rouge. Écris son nom.",
      montre: ["void StockService::reappro(const Utilisateur&, int) {", "    throw AccesRefuse(\"Non.\");", "}", "", "TEST(Acces, ClientRefuse) {", "    Utilisateur client(1, \"colline\", Role::Client);", "    EXPECT_THROW(StockService::reappro(client, 5), AccesRefuse);", "}", "TEST(Acces, VendeurAccepte) {", "    Utilisateur vendeur(2, \"mont\", Role::Vendeur);", "    EXPECT_NO_THROW(StockService::reappro(vendeur, 5));", "}"],
      reponses: ["VendeurAccepte"],
      faux: [
        { t: "ClientRefuse", non: "Le client doit être refusé, et il l'est. Cet essai est très content." },
        { t: "AccesRefuse", non: "C'est le nom de l'exception. On cherche celui d'un essai." }
      ],
      preuve: { lang: "cpp", dans: ["#include <gtest/gtest.h>", "#include <iostream>", "class SaisieInvalide : public std::runtime_error { using std::runtime_error::runtime_error; };", "class StockInsuffisant : public std::runtime_error { using std::runtime_error::runtime_error; };", "class AccesRefuse : public std::runtime_error { using std::runtime_error::runtime_error; };", "enum class Role { Client = 0, Vendeur = 1, Admin = 2 };", "class Utilisateur {", "    int id_;", "    std::string login_;", "    Role role_;", "public:", "    Utilisateur(int id, std::string login, Role r) : id_(id), login_(std::move(login)), role_(r) {}", "    int id() const { return id_; }", "    const std::string& login() const { return login_; }", "    Role role() const { return role_; }", "};", "struct StockService { static void reappro(const Utilisateur& u, int n); };", "@", "struct Rouges : ::testing::EmptyTestEventListener {", "    void OnTestEnd(const ::testing::TestInfo& t) override { if (t.result()->Failed()) std::cout << t.name() << \"\\n\"; }", "};", "int main(int argc, char** argv) {", "    ::testing::InitGoogleTest(&argc, argv);", "    auto& l = ::testing::UnitTest::GetInstance()->listeners();", "    delete l.Release(l.default_result_printer());", "    l.Append(new Rouges);", "    return RUN_ALL_TESTS() * 0;", "}"] },
      indices: [
        "Ce service refuse absolument tout le monde.",
        "Lequel des deux essais exigeait qu'on laisse passer quelqu'un ?",
        "M. Mont a le droit. Et pourtant, on l'a refusé."
      ],
      reussite: "Un service qui refuse tout le monde a l'air très sûr. Il l'est. Il ne sert à rien. « Je n'ai pas écouté la question », dit Mme Niveau.",
      trouve: "Deux essais pour une garde : quelqu'un qu'elle refuse, et quelqu'un qu'elle laisse passer."
    },
    {
      type: "toucher",
      recit: "Dans l'espace de la mairie, on a retiré le bouton « Rendre la montagne ». Colline demande si cela suffit. Un menu, c'est du confort. Quelqu'un qui connaît le chemin passe par-derrière, sans jamais voir le bouton.",
      demande: "Où faut-il poser la garde ?",
      choix: [
        { t: "Dans le menu : pas de bouton, pas de danger", non: "Il n'y a pas de poignée devant. Mais la porte de derrière est grande ouverte." },
        { t: "Dans l'aiguillage : chacun va dans son espace", non: "Il envoie les gens au bon endroit. Il ne regarde pas ce qu'ils y font." },
        { t: "Dans le service, tout en haut de la méthode", oui: true },
        { t: "Dans la base : la table est trop loin pour eux", non: "La table fait ce qu'on lui dit. C'est avant elle qu'il faut demander." }
      ],
      indices: [
        "Quel est l'endroit par où tout le monde passe forcément ?",
        "Menu, page, raccourci : tous finissent par appeler la même méthode.",
        "C'est elle qui doit demander qui l'on est."
      ],
      reussite: "Tous les chemins passent par le service. C'est donc là qu'on s'assied, avec une chaise, une lampe, et une question. Mme Névé propose de prêter son balai.",
      trouve: "Le menu guide. Le service vérifie. Tous les chemins passent par lui."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le client, le vendeur, la patronne : tous les trois se servent du même service pour remettre des articles en rayon. Le menu a déjà trié. Le service vérifie quand même. Il ne croit aucun menu sur parole.",
      demande: "En deux lignes : si <code>peutGererStock(u)</code> dit non, lance <code>AccesRefuse</code>, message <code>Réservé à la maison</code> ; puis ajoute les <code>n</code> articles.",
      montre: ["// bool peutGererStock(const Utilisateur& u)", "// ArticleRepository::ajouter(con, id, n)", "void StockService::reappro(const Utilisateur& u, sql::Connection& con, int id, int n) {", "    @", "}"],
      reponses: ["if (!peutGererStock(u)) throw AccesRefuse(\"Réservé à la maison\");\nArticleRepository::ajouter(con, id, n);", "if (!peutGererStock(u)) { throw AccesRefuse(\"Réservé à la maison\"); }\nArticleRepository::ajouter(con, id, n);"],
      faux: [
        { t: "ArticleRepository::ajouter(con, id, n);\nif (!peutGererStock(u)) throw AccesRefuse(\"Réservé à la maison\");", non: "Tu ajoutes, et tu demandes ensuite. C'est fait, et c'est refusé." },
        { t: "if (peutGererStock(u)) throw AccesRefuse(\"Réservé à la maison\");\nArticleRepository::ajouter(con, id, n);", non: "Tu mets la maison dehors, et tu laisses entrer les autres. Il manque un petit signe." },
        { t: "if (!peutGererStock(u)) return;\nArticleRepository::ajouter(con, id, n);", non: "Il refuse, et il ne le dit à personne. On croira que c'est fait." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "[[maybe_unused]] static int compter(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    std::unique_ptr<sql::ResultSet> r(s->executeQuery(q));", "    r->next();", "    return r->getInt(1);", "}", "[[maybe_unused]] static void ecrire(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    s->executeUpdate(q);", "}", "class SaisieInvalide : public std::runtime_error { using std::runtime_error::runtime_error; };", "class StockInsuffisant : public std::runtime_error { using std::runtime_error::runtime_error; };", "class AccesRefuse : public std::runtime_error { using std::runtime_error::runtime_error; };", "enum class Role { Client = 0, Vendeur = 1, Admin = 2 };", "class Utilisateur {", "    int id_;", "    std::string login_;", "    Role role_;", "public:", "    Utilisateur(int id, std::string login, Role r) : id_(id), login_(std::move(login)), role_(r) {}", "    int id() const { return id_; }", "    const std::string& login() const { return login_; }", "    Role role() const { return role_; }", "};", "static bool peutGererStock(const Utilisateur& u) { return u.role() == Role::Vendeur || u.role() == Role::Admin; }", "struct ArticleRepository { static void ajouter(sql::Connection& con, int id, int n) { ecrire(con, \"UPDATE article SET stock = stock + \" + std::to_string(n) + \" WHERE id = \" + std::to_string(id)); } };", "struct StockService { static void reappro(const Utilisateur& u, sql::Connection& con, int id, int n); };", "@", "int main() {", "    auto con = ouvrir();", "    for (const Utilisateur& u : {Utilisateur(1, \"galette\", Role::Client), Utilisateur(2, \"mont\", Role::Vendeur)}) {", "        try { StockService::reappro(u, *con, 1, 5); std::cout << \"fait\"; }", "        catch (const AccesRefuse& e) { std::cout << e.what(); }", "        std::cout << \", stock \" << compter(*con, \"SELECT stock FROM article\") << \"\\n\";", "    }", "}", "// --- base.sql ---", "CREATE TABLE article (id INT PRIMARY KEY, stock INT NOT NULL);", "INSERT INTO article VALUES (1, 12);"], sortie: "Réservé à la maison, stock 12\nfait, stock 17" },
      indices: [
        "La question d'abord, avec un point d'exclamation devant.",
        "Si c'est non : <code>throw</code>, l'exception, et son message.",
        "L'action ensuite, sur la seconde ligne, telle qu'elle est écrite dans la note."
      ],
      reussite: "Galette voulait remettre des boules à neige en rayon, « pour aider ». Réservé à la maison. M. Mont, lui, peut. La même question à tout le monde, et chacun sa réponse."
    }
  ],
  fin: "Tout le village court au pied de la montagne, en pantoufles. « OUI ! crie Colline, de toutes ses forces. MOI RESTE ! » Silence. Le vent. « MOI RESTE ! TOUJOURS ! » La montagne répète : « …jours. » Et puis, tout petit, tout enroué, comme quelqu'un qui a beaucoup pleuré : « …Moi ? »",
  acquis: "Tu sais aiguiller chacun, et poser la garde là où tous les chemins passent.",
  suite: "La terre fait un bond. Un seul. De joie. Toutes les assiettes de Plate-Couture se cassent en même temps, et personne ne proteste. « Résumons, dit Mme Niveau. Quelqu'un vit là-dessous. Quelqu'un grandit. Et quelqu'un est trop grand pour ici. » Elle regarde la Marche. « <em>Qui ?</em> »"
};
