/* Leçon 11 — « Un mont et une merveille », épisode 11 : le garde arrivé trop tard, le mot explicit, la base jetable du robot, louer en quatre lignes.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Hic",
  decor: "mont-hic",
  decorFin: "mont-berceuse",
  avant: "Une bille a traversé une chambre, toute seule, dans le village le plus plat du monde.",
  debut: "« Hic. » Jeudi, quatre heures du matin. Tout Plate-Couture saute de dix centimètres, et retombe. Les bols, les lits, la mairie. « Hic. » On sort en chemise. « Elle a le hoquet ? » demande Tison. M. Mont pose sa grande main sur la montagne. Il attend. « Non, dit-il. Pas elle. »",
  but: "De deux écritures, n'en faire qu'une, même quand la terre tremble.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Hic. » Ça secoue, et le programme s'arrête en plein milieu. Il fallait un garde : tout, ou rien. Tison en a mis un. Mais il l'a mis après la première écriture. Au départ : 0 location, 3 monts en rayon.",
      demande: "Et maintenant ? Le nombre de locations, puis de monts en rayon, séparés par un espace.",
      montre: ["void louer(sql::Connection& con) {", "    LocationRepository::inserer(con);", "    TransactionGuard tx(con);              // annule tout, sauf si l'on valide", "    ArticleRepository::retirer(con);", "    throw std::runtime_error(\"hic\");", "    tx.commit();", "}"],
      reponses: ["1 3"],
      faux: [
        { t: "0 3", non: "Le garde annule ce qu'il a vu passer. La location, elle, était déjà écrite quand il est arrivé." },
        { t: "1 2", non: "Le retrait s'est fait sous ses yeux. Celui-là, il l'annule." },
        { t: "0 2", non: "C'est tout le contraire : regarde qui est passé avant lui, et qui après." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "[[maybe_unused]] static int compter(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    std::unique_ptr<sql::ResultSet> r(s->executeQuery(q));", "    r->next();", "    return r->getInt(1);", "}", "[[maybe_unused]] static void ecrire(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    s->executeUpdate(q);", "}", "class TransactionGuard {", "    sql::Connection& con_;", "    bool valide_ = false;", "public:", "    explicit TransactionGuard(sql::Connection& con) : con_(con) { con_.setAutoCommit(false); }", "    void commit() { con_.commit(); valide_ = true; }", "    ~TransactionGuard() { if (!valide_) con_.rollback(); con_.setAutoCommit(true); }", "};", "struct LocationRepository { static void inserer(sql::Connection& con) { ecrire(con, \"INSERT INTO location (article_id) VALUES (1)\"); } };", "struct ArticleRepository { static void retirer(sql::Connection& con) { ecrire(con, \"UPDATE article SET stock = stock - 1 WHERE id = 1\"); } };", "@", "int main() {", "    auto con = ouvrir();", "    try { louer(*con); } catch (const std::exception&) { }", "    std::cout << compter(*con, \"SELECT COUNT(*) FROM location\") << \" \" << compter(*con, \"SELECT stock FROM article\") << \"\\n\";", "}", "// --- base.sql ---", "CREATE TABLE article (id INT PRIMARY KEY, stock INT NOT NULL);", "CREATE TABLE location (id INT AUTO_INCREMENT PRIMARY KEY, article_id INT NOT NULL);", "INSERT INTO article VALUES (1, 3);"] },
      indices: [
        "Avant le garde, chaque écriture est définitive, tout de suite.",
        "Après lui, tout reste au crayon, jusqu'à <code>commit</code>.",
        "Une location écrite pour de bon, et un retrait effacé."
      ],
      reussite: "Une montagne louée, et toujours en rayon. Le garde n'a rien vu : il est arrivé après. Il se met au garde-à-vous quand même.",
      trouve: "Le garde s'ouvre avant la première écriture, et valide après la dernière."
    },
    {
      type: "toucher", code: true,
      recit: "Devant le constructeur du garde, il y a un mot : <code>explicit</code>. Il veut dire : on ne me fabrique pas par accident. Avec une <code>Duree</code>, cela se voit mieux. « Cinq », dit quelqu'un. Cinq quoi ? Cinq jours ? Cinq sapins ?",
      demande: "Quelle ligne le compilateur accepte-t-il ?",
      montre: ["struct Duree {", "    int jours;", "    explicit Duree(int j) : jours(j) {}", "};", "void louer(Duree d) { std::cout << d.jours << \" jours\\n\"; }", "", "int main() {", "    @", "}"],
      choix: [
        { t: "louer(5);", non: "Cinq quoi ? Il refuse de deviner. C'est <code>explicit</code> qui parle." },
        { t: "Duree d = 5; louer(d);", non: "Un signe égal, et la même devinette. Il refuse encore." },
        { t: "louer(\"5 jours\");", non: "Un texte. Il n'en fera jamais une durée, même en plissant les yeux." },
        { t: "louer(Duree(5));", oui: true }
      ],
      preuve: { lang: "cpp", sortie: "5 jours" },
      indices: [
        "Il veut qu'on lui dise en toutes lettres ce qu'on lui donne.",
        "Le nom du type, puis sa valeur entre parenthèses.",
        "C'est la seule où l'on lit le mot <code>Duree</code> autour du 5, sans signe égal."
      ],
      reussite: "Une durée de cinq. En toutes lettres. « Hic », fait la terre. Le compilateur attend que cela passe, et recommence.",
      trouve: "<code>explicit</code> : l'objet ne se fabrique que si on le demande."
    },
    {
      type: "toucher",
      recit: "Pour les essais d'intégration, il faut un vrai MySQL. Le robot en démarre un, y charge le plan, essaie, et jette tout. Mme Niveau lit sa consigne, et pâlit. Le mot de passe y est écrit en clair : <code>test</code>.",
      demande: "Que lui réponds-tu ?",
      choix: [
        { t: "« On mettra le vrai à la place »", non: "Surtout pas ! Celui-là ouvre la vraie base, et tout le monde lit ce fichier." },
        { t: "« Cette base est vide, et dans cinq minutes elle n'existe plus »", oui: true },
        { t: "« On n'a qu'à essayer sur la vraie base »", non: "Il louerait la montagne pour de bon, à chaque envoi. Trente fois par jour." },
        { t: "« Personne ne lit ces fichiers »", non: "Mme Niveau vient de le lire." }
      ],
      indices: [
        "Que garde un mot de passe ? Ce qu'il y a derrière la porte.",
        "Derrière cette porte-là, qu'est-ce qu'il y a ?",
        "Rien, et pas pour longtemps."
      ],
      reussite: "Une porte sur une pièce vide, qu'on démolit après. Mme Niveau respire. « Je voudrais bien une montagne comme cela », dit-elle.",
      trouve: "En intégration : une vraie base, jetable, sans données ni secret de la vraie maison."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Hic ! » De plus en plus vite. Chacun a son idée : lui faire peur, lui boucher le nez, la faire boire à l'envers. Où est son nez ? Toi, entre deux secousses, tu récris <code>louer</code>, comme il faut.",
      demande: "En quatre lignes : ouvre le garde <code>tx</code> ; insère la location ; retire l'article ; valide.",
      montre: ["// LocationRepository::inserer(con, id, jours)", "// ArticleRepository::retirer(con, id)", "void louer(sql::Connection& con, int id, int jours) {", "    @", "}"],
      reponses: ["TransactionGuard tx(con);\nLocationRepository::inserer(con, id, jours);\nArticleRepository::retirer(con, id);\ntx.commit();", "TransactionGuard tx(con);\nArticleRepository::retirer(con, id);\nLocationRepository::inserer(con, id, jours);\ntx.commit();"],
      faux: [
        { t: "TransactionGuard tx(con);\nLocationRepository::inserer(con, id, jours);\nArticleRepository::retirer(con, id);", non: "Tout est fait, et personne n'a dit au garde que c'était bon. Il efface tout en partant." },
        { t: "LocationRepository::inserer(con, id, jours);\nArticleRepository::retirer(con, id);\nTransactionGuard tx(con);\ntx.commit();", non: "Il arrive quand tout est fini. Au prochain hoquet, il ne pourra rien annuler." },
        { t: "TransactionGuard tx(con);\nLocationRepository::inserer(con, id, jours);\ntx.commit();\nArticleRepository::retirer(con, id);", non: "Tu valides au milieu. S'il se passe quelque chose ensuite, la location reste, et l'article aussi." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "[[maybe_unused]] static int compter(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    std::unique_ptr<sql::ResultSet> r(s->executeQuery(q));", "    r->next();", "    return r->getInt(1);", "}", "[[maybe_unused]] static void ecrire(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    s->executeUpdate(q);", "}", "class TransactionGuard {", "    sql::Connection& con_;", "    bool valide_ = false;", "public:", "    explicit TransactionGuard(sql::Connection& con) : con_(con) { con_.setAutoCommit(false); }", "    void commit() { con_.commit(); valide_ = true; }", "    ~TransactionGuard() { if (!valide_) con_.rollback(); con_.setAutoCommit(true); }", "};", "struct LocationRepository {", "    static void inserer(sql::Connection& con, int id, int jours) { ecrire(con, \"INSERT INTO location (article_id, jours) VALUES (\" + std::to_string(id) + \", \" + std::to_string(jours) + \")\"); }", "};", "struct ArticleRepository {", "    static bool hoquet;", "    static void retirer(sql::Connection& con, int id) {", "        ecrire(con, \"UPDATE article SET stock = stock - 1 WHERE id = \" + std::to_string(id));", "        if (hoquet) throw std::runtime_error(\"hic\");", "    }", "};", "bool ArticleRepository::hoquet = false;", "@", "int main() {", "    auto con = ouvrir();", "    auto dire = [&] { std::cout << compter(*con, \"SELECT COUNT(*) FROM location\") << \" \" << compter(*con, \"SELECT stock FROM article\") << \"\\n\"; };", "    louer(*con, 1, 21);", "    con->rollback();", "    dire();", "    ArticleRepository::hoquet = true;", "    try { louer(*con, 1, 5); } catch (const std::exception&) { }", "    dire();", "}", "// --- base.sql ---", "CREATE TABLE article (id INT PRIMARY KEY, stock INT NOT NULL);", "CREATE TABLE location (id INT AUTO_INCREMENT PRIMARY KEY, article_id INT NOT NULL, jours INT NOT NULL);", "INSERT INTO article VALUES (1, 3);"], sortie: "1 2\n1 2" },
      indices: [
        "Le garde a un type, un nom, et la connexion entre parenthèses. Il vient en premier.",
        "Puis les deux écritures, avec ce qu'elles demandent.",
        "La dernière ligne parle au garde : <code>tx</code>, un point, et le mot qui valide."
      ],
      reussite: "« Hic ! » en plein milieu. Et rien : ni location, ni retrait. Comme si l'on n'avait pas commencé. La base n'a même pas eu le temps d'avoir peur."
    }
  ],
  fin: "Vingt heures. Rien n'a marché. Colline arrive, s'assied dans la neige, et chante. C'est une chanson pour dormir, la seule qu'elle sache. « Hic… » Un peu moins fort. « …hic. » Et puis plus rien. M. Mont retire sa main. Il s'en va sur la pointe des pieds, ce qui fait tomber trois sapins.",
  acquis: "Tu sais tenir deux écritures ensemble, et les essayer dans une vraie base qu'on jette.",
  suite: "« Elle est trop lourde ! dit Mme Niveau. Elle écrase le village, tout penche vers elle ! » Galette regarde sa boutique. Les œufs, les pommes, les billes : tout a roulé contre le mur du fond. Il compte sur ses doigts. Le mur du fond, c'est celui qui est <em>loin</em> de la montagne."
};
