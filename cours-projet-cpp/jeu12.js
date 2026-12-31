/* Leçon 12 — « Sans filet », épisode 12 : une panne au milieu de deux écritures, le commit oublié, la copie du garde qui annule tout, le destructeur.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Dans le noir",
  decor: "filet-reveillon",
  decorFin: "filet-noir",
  avant: "Tout en haut, il n'y a que Maille, et son filet grand comme un mouchoir. Lundi, elle tissait, comme tous les soirs.",
  debut: "Vingt-quatre décembre. Huit cents places, toutes promises. Il neige si fort que les lampes baissent. « Si le courant saute, on continue ! » dit la directrice. La Malle n'aime pas du tout cela. Il ne faut pas l'interrompre au milieu d'une phrase. Et louer une place, pour elle, c'est deux phrases.",
  but: "Faire de deux écritures une seule : les deux, ou aucune.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Premier essai, en pleine tempête. On note la location. Et clac, plus de courant. Il revient une seconde plus tard. Au départ, il y avait 0 location, et 800 places.",
      demande: "Et maintenant ? Le nombre de locations, puis le nombre de places.",
      montre: ["void louer(sql::Connection& con) {", "    ecrire(con, \"INSERT INTO location (siege) VALUES (12)\");", "    throw std::runtime_error(\"plus de courant\");", "    ecrire(con, \"UPDATE spectacle SET places = places - 1\");", "}"],
      reponses: ["1 800"],
      faux: [
        { t: "1 799", non: "Pour arriver à la seconde phrase, il aurait fallu du courant." },
        { t: "0 800", non: "Rien n'a annulé la première. Elle est écrite, et elle y reste." },
        { t: "0 799", non: "C'est l'inverse : la première phrase est passée, pas la seconde." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "[[maybe_unused]] static int compter(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    std::unique_ptr<sql::ResultSet> r(s->executeQuery(q));", "    r->next();", "    return r->getInt(1);", "}", "[[maybe_unused]] static void ecrire(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    s->executeUpdate(q);", "}", "@", "int main() {", "    auto con = ouvrir();", "    try { louer(*con); } catch (const std::exception&) { }", "    std::cout << compter(*con, \"SELECT COUNT(*) FROM location\") << \" \" << compter(*con, \"SELECT places FROM spectacle\") << \"\\n\";", "}", "// --- base.sql ---", "CREATE TABLE location (siege INT NOT NULL);", "CREATE TABLE spectacle (places INT NOT NULL);", "INSERT INTO spectacle VALUES (800);"] },
      indices: [
        "Suis les lignes, jusqu'à la panne.",
        "La première a eu le temps de s'écrire, pour de bon.",
        "La seconde, jamais."
      ],
      reussite: "Le siège 12 est loué, et il est encore à louer. Deux personnes vont se rencontrer, ce soir, sur la même chaise. « C'est peut-être le début d'une histoire », dit Tison. « Non », dit la directrice.",
      trouve: "Deux écritures qui vont ensemble doivent réussir ensemble, ou pas du tout."
    },
    {
      type: "toucher", code: true,
      recit: "On met un garde devant la Malle. Il ouvre la transaction en arrivant. Si on ne lui dit rien, il annule tout en partant. Cette fois, le courant tient bon. Et pourtant : 0 location, 800 places.",
      demande: "Qu'a-t-on oublié de lui dire ?",
      montre: ["void louer(sql::Connection& con) {", "    TransactionGuard tx(con);", "    ecrire(con, \"INSERT INTO location (siege) VALUES (12)\");", "    ecrire(con, \"UPDATE spectacle SET places = places - 1\");", "    @", "}"],
      choix: [
        { t: "con.rollback();", non: "« Annule tout. » Il l'aurait fait sans toi." },
        { t: "return;", non: "Partir, il sait. Mais il part en annulant : personne ne lui a dit que c'était bon." },
        { t: "tx.commit();", oui: true },
        { t: "con.setAutoCommit(false);", non: "C'est ce qu'il a fait en arrivant. On n'est pas plus avancé." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "[[maybe_unused]] static int compter(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    std::unique_ptr<sql::ResultSet> r(s->executeQuery(q));", "    r->next();", "    return r->getInt(1);", "}", "[[maybe_unused]] static void ecrire(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    s->executeUpdate(q);", "}", "class TransactionGuard {", "    sql::Connection& con_;", "    bool valide_ = false;", "public:", "    explicit TransactionGuard(sql::Connection& con) : con_(con) { con_.setAutoCommit(false); }", "    void commit() { con_.commit(); valide_ = true; }", "    ~TransactionGuard() { if (!valide_) con_.rollback(); con_.setAutoCommit(true); }", "};", "@", "int main() {", "    auto con = ouvrir();", "    try { louer(*con); } catch (const std::exception&) { }", "    std::cout << compter(*con, \"SELECT COUNT(*) FROM location\") << \" \" << compter(*con, \"SELECT places FROM spectacle\") << \"\\n\";", "}", "// --- base.sql ---", "CREATE TABLE location (siege INT NOT NULL);", "CREATE TABLE spectacle (places INT NOT NULL);", "INSERT INTO spectacle VALUES (800);"], sortie: "1 799" },
      indices: [
        "Les deux écritures sont faites, mais au crayon.",
        "Il faut un mot, pour qu'elles deviennent définitives. Et c'est au garde qu'on le dit.",
        "Valider, en anglais."
      ],
      reussite: "Une location, sept cent quatre-vingt-dix-neuf places. Le garde claque des talons. C'est un tout petit garde, avec une très grande casquette, et il ne sourit que lorsqu'on valide.",
      trouve: "Tant qu'on n'a pas validé, rien n'est fait. Le garde annule en partant."
    },
    {
      type: "toucher", code: true,
      recit: "Biscoteau veut aider. On lui passe le garde, pour qu'il note la location. Il note, il le repose. Résultat : 0 location, 799 places. On ne lui avait passé qu'une copie, et elle a tout annulé en partant.",
      demande: "Comment lui passer le vrai ?",
      montre: ["void noter(@ garde, sql::Connection& con) {", "    ecrire(con, \"INSERT INTO location (siege) VALUES (12)\");", "}", "", "void louer(sql::Connection& con) {", "    TransactionGuard tx(con);", "    noter(tx, con);", "    ecrire(con, \"UPDATE spectacle SET places = places - 1\");", "    tx.commit();", "}"],
      choix: [
        { t: "TransactionGuard", non: "C'est ce qui vient d'arriver. À la fin de <code>noter</code>, la copie s'en va, et elle annule." },
        { t: "const TransactionGuard", non: "Une copie qu'on n'a pas le droit de changer. C'est encore une copie." },
        { t: "TransactionGuard*", non: "Il attend une adresse, et on lui tend le garde. Le compilateur refuse." },
        { t: "TransactionGuard&", oui: true }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "[[maybe_unused]] static int compter(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    std::unique_ptr<sql::ResultSet> r(s->executeQuery(q));", "    r->next();", "    return r->getInt(1);", "}", "[[maybe_unused]] static void ecrire(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    s->executeUpdate(q);", "}", "class TransactionGuard {", "    sql::Connection& con_;", "    bool valide_ = false;", "public:", "    explicit TransactionGuard(sql::Connection& con) : con_(con) { con_.setAutoCommit(false); }", "    void commit() { con_.commit(); valide_ = true; }", "    bool valide() const { return valide_; }", "    ~TransactionGuard() { if (!valide_) con_.rollback(); con_.setAutoCommit(true); }", "};", "#pragma GCC diagnostic ignored \"-Wunused-parameter\"", "@", "int main() {", "    auto con = ouvrir();", "    louer(*con);", "    std::cout << compter(*con, \"SELECT COUNT(*) FROM location\") << \" \" << compter(*con, \"SELECT places FROM spectacle\") << \"\\n\";", "}", "// --- base.sql ---", "CREATE TABLE location (siege INT NOT NULL);", "CREATE TABLE spectacle (places INT NOT NULL);", "INSERT INTO spectacle VALUES (800);"], sortie: "1 799" },
      indices: [
        "Sans rien de plus, C++ recopie ce qu'on donne à une fonction.",
        "Il faut un autre nom pour le même garde, pas un second garde.",
        "Un seul signe à ajouter, derrière la sorte."
      ],
      reussite: "Un seul garde, une seule casquette. On interdira la copie, tout à l'heure, d'un <code>= delete</code>. « Je peux garder celui-là ? » demande Biscoteau. Il parle du faux.",
      trouve: "Ce qui range derrière soi ne se copie pas : chaque copie rangerait à son tour."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il neige de plus en plus. Par la porte, par la fenêtre ou en catastrophe, il y a toujours un moment où l'on sort. C'est là que tout se joue. C++ appelle cette méthode tout seul.",
      demande: "Écris le destructeur : si <code>valide_</code> est faux, il annule la transaction de <code>con_</code>. Puis, toujours, il y remet la validation automatique.",
      montre: ["class TransactionGuard {", "    sql::Connection& con_;", "    bool valide_ = false;", "public:", "    explicit TransactionGuard(sql::Connection& con) : con_(con) { con_.setAutoCommit(false); }", "    void commit() { con_.commit(); valide_ = true; }", "    @", "};"],
      reponses: ["~TransactionGuard() {\n    if (!valide_) con_.rollback();\n    con_.setAutoCommit(true);\n}", "~TransactionGuard() {\n    if (!valide_) { con_.rollback(); }\n    con_.setAutoCommit(true);\n}"],
      faux: [
        { t: "~TransactionGuard() {\n    con_.setAutoCommit(true);\n    if (!valide_) con_.rollback();\n}", non: "Remettre l'automatique valide tout ce qui attendait. Il ne reste plus rien à annuler. Dans l'autre ordre." },
        { t: "~TransactionGuard() {\n    con_.rollback();\n}", non: "Et la validation automatique ? Tu laisses la Malle au crayon. La prochaine personne écrira pour rien." },
        { t: "void fin() {\n    if (!valide_) con_.rollback();\n    con_.setAutoCommit(true);\n}", non: "Celle-là, il faut penser à l'appeler. En pleine panne, personne n'y pense. Le destructeur, lui, vient tout seul." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "[[maybe_unused]] static int compter(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    std::unique_ptr<sql::ResultSet> r(s->executeQuery(q));", "    r->next();", "    return r->getInt(1);", "}", "[[maybe_unused]] static void ecrire(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    s->executeUpdate(q);", "}", "@", "int main() {", "    auto con = ouvrir();", "    try { TransactionGuard tx(*con); ecrire(*con, \"INSERT INTO location (siege) VALUES (12)\"); throw std::runtime_error(\"plus de courant\"); } catch (const std::exception&) { }", "    std::cout << compter(*con, \"SELECT COUNT(*) FROM location\") << \" \";", "    { TransactionGuard tx(*con); ecrire(*con, \"INSERT INTO location (siege) VALUES (13)\"); tx.commit(); }", "    ecrire(*con, \"INSERT INTO location (siege) VALUES (14)\");", "    con = ouvrir();", "    std::cout << compter(*con, \"SELECT COUNT(*) FROM location\") << \"\\n\";", "}", "// --- base.sql ---", "CREATE TABLE location (siege INT NOT NULL);"], sortie: "0 2" },
      indices: [
        "Il porte le nom de la classe, avec un petit signe devant : une vague.",
        "Deux instructions. La première dépend de <code>valide_</code>. La seconde se fait toujours.",
        "On annule <em>avant</em> de remettre l'automatique, avec <code>rollback()</code>, puis <code>setAutoCommit(true)</code>."
      ],
      reussite: "Le garde passe toujours le dernier, et il remet tout en place. La directrice le suit des yeux, avec envie. « Et les loges, demande-t-elle, il les fait aussi ? »"
    }
  ],
  fin: "Huit heures. Le tambour. Avalanche lâche la barre. Au même instant : clac. Plus une lampe. Le noir complet, et huit cents personnes dedans. Pas un bruit. On attend le choc. On l'attend longtemps. Et puis, très haut : « Merci ! » La lumière revient. « Neuf mètres… — …quarante ! »",
  acquis: "Tu sais écrire un garde qui annule tout si l'on s'arrête au milieu.",
  suite: "« Il voit dans le noir ! » dit Tison. On cherche Gérard dans les locations. Il y est. Il prend une place, comme tout le monde. Tous les soirs, sans exception, depuis vingt ans. Une seule ligne manque : lundi 13. « C'est lui, dit la directrice. Cette fois, mesdames et messieurs, c'est lui. »"
};
