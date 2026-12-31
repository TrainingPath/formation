/* Leçon 10 — « Sans filet », épisode 10 : une valeur ou rien, la même réponse pour deux échecs, vérifier une empreinte salée, tester la boîte.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Peut-Être",
  decor: "filet-chapeau",
  decorFin: "filet-gateau",
  avant: "Il s'appelle Gérard. Il est inscrit depuis le premier soir. C'est tout ce qu'on sait.",
  debut: "Avant de sauter, Avalanche laisse toujours une part de gâteau, tout en haut, sur la planche. « Pour celui qui me rattrape. » Et chaque matin, depuis vingt ans, l'assiette est vide. « Donc, il y a quelqu'un ! » dit Tison. Il veut ouvrir le compte de Gérard. Il ne manque que le mot de passe.",
  but: "Vérifier un mot de passe sans jamais le garder, et savoir répondre « rien ».",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Maître Sornette explique les boîtes. « Dans mon chapeau, il y a un lapin, ou rien. On ne le sait qu'en regardant. » Son lapin s'appelle Peut-Être. « Y a-t-il un lapin ? — Peut-Être ! » Il est seul à rire.",
      demande: "Qu'affiche ce programme ?",
      montre: ["std::optional<std::string> fouiller(int mains) {", "    if (mains > 1) return \"Peut-Être\";", "    return std::nullopt;", "}", "", "int main() {", "    auto lapin = fouiller(1);", "    if (lapin) std::cout << \"Voilà \" << *lapin << \" !\\n\";", "    else       std::cout << \"Rien du tout.\\n\";", "}"],
      reponses: ["Rien du tout."],
      faux: [
        { t: "Voilà Peut-Être !", non: "On n'a mis qu'une main dans le chapeau. Il en faut plus d'une." },
        { t: "Voilà !", non: "La boîte est vide : elle vaut faux. On passe donc par l'autre porte." }
      ],
      preuve: { lang: "cpp", dans: ["#include <iostream>", "#include <optional>", "#include <string>", "@"] },
      indices: [
        "Avec une seule main, que rend <code>fouiller</code> ?",
        "<code>std::nullopt</code>, c'est la boîte vide.",
        "Une boîte vide vaut faux."
      ],
      reussite: "Rien du tout. « Et pourtant, je l'ai nourri ce matin », dit Maître Sornette, le bras dans le chapeau jusqu'à l'épaule. Le lapin est assis derrière lui. Il a des miettes plein les moustaches.",
      trouve: "Un <code>std::optional</code> contient une valeur, ou rien. Vide, il vaut faux."
    },
    {
      type: "toucher", code: true,
      recit: "Monsieur Toutvu est revenu. Il tape des noms au hasard. Il ne veut pas entrer : il veut savoir <em>qui existe</em>. La réponse doit être la même, que le nom soit inconnu ou que le mot de passe soit faux.",
      demande: "Que faire, si le nom n'existe pas ?",
      montre: ["if (!res->next())", "    @", "if (!verifierMotDePasse(mdp, res->getString(\"mot_de_passe_hash\")))", "    return std::nullopt;", "return Utilisateur(res->getInt(\"id\"), login, Role::Client);"],
      choix: [
        { t: "throw std::runtime_error(\"Ce nom n'existe pas\");", non: "Merci pour le renseignement. Il sait maintenant quels noms n'existent pas, donc aussi lesquels existent." },
        { t: "return Utilisateur(0, login, Role::Client);", non: "Un inconnu tape n'importe quoi, et le voilà entré." },
        { t: "return std::nullopt;", oui: true },
        { t: "return Utilisateur();", non: "Un compte sans nom, sans rôle, sans rien ? Le constructeur ne fabrique pas les gens à moitié." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "enum class Role { Client = 0, Vendeur = 1, Admin = 2 };", "class Utilisateur {", "    int id_;", "    std::string login_;", "    Role role_;", "public:", "    Utilisateur(int id, std::string login, Role r) : id_(id), login_(login), role_(r) {}", "    int id() const { return id_; }", "    const std::string& login() const { return login_; }", "    Role role() const { return role_; }", "};", "bool verifierMotDePasse(const std::string& mdp, const std::string& hash) { return \"h:\" + mdp == hash; }", "std::optional<Utilisateur> seConnecter(sql::Connection& con, const std::string& login, const std::string& mdp) {", "    std::unique_ptr<sql::PreparedStatement> p(con.prepareStatement(\"SELECT id, mot_de_passe_hash FROM utilisateur WHERE login = ?\"));", "    p->setString(1, login);", "    std::unique_ptr<sql::ResultSet> res(p->executeQuery());", "@", "}", "int main() {", "    auto con = ouvrir();", "    for (std::string qui : {\"capucine\", \"gerard\"}) {", "        try { std::cout << (seConnecter(*con, qui, \"gateau\") ? \"Bonsoir\" : \"Identifiants invalides\") << \"\\n\"; }", "        catch (const std::exception& e) { std::cout << e.what() << \"\\n\"; }", "    }", "}", "// --- base.sql ---", "CREATE TABLE utilisateur (id INT PRIMARY KEY, login VARCHAR(50) UNIQUE NOT NULL, mot_de_passe_hash VARCHAR(255) NOT NULL);", "INSERT INTO utilisateur VALUES (2, 'gerard', 'h:un tout autre mot');"], sortie: "Identifiants invalides\nIdentifiants invalides" },
      indices: [
        "Deux échecs, et une seule réponse.",
        "Se tromper de mot de passe n'a rien d'exceptionnel. Pas besoin d'alarme.",
        "Regarde ce que rend l'autre échec, juste en dessous."
      ],
      reussite: "« Identifiants invalides », « Identifiants invalides », « Identifiants invalides ». Au bout d'une heure, Monsieur Toutvu referme son carnet. Il n'a rien appris. Il a pourtant tapé <em>gerard</em>, une fois, et il s'est arrêté net.",
      trouve: "Nom inconnu ou mot de passe faux : la même réponse, mot pour mot."
    },
    {
      type: "toucher", code: true,
      recit: "À côté de <em>gerard</em>, la Malle ne garde pas le mot de passe. Elle garde son empreinte, longue comme le bras, avec un grain de sel différent à chaque fois. Tison essaie « gateau ».",
      demande: "Comment savoir si c'est le bon mot ?",
      montre: ["bool bon = @;"],
      choix: [
        { t: "mdp == hash", non: "Un mot, et une empreinte. Ils ne se ressemblent jamais, même quand c'est le bon." },
        { t: "hacher(mdp) == hash", non: "Le sel change à chaque fois : le même mot, haché deux fois, donne deux empreintes différentes." },
        { t: "verifierMotDePasse(mdp, hash)", oui: true },
        { t: "!hash.empty()", non: "Il y a une empreinte, donc tout le monde entre ? Même Capucine ?" }
      ],
      preuve: { lang: "cpp", dans: ["#include <sodium.h>", "#include <iostream>", "#include <string>", "std::string hacher(const std::string& mdp) {", "    char h[crypto_pwhash_STRBYTES];", "    if (crypto_pwhash_str(h, mdp.c_str(), mdp.size(), crypto_pwhash_OPSLIMIT_MIN, crypto_pwhash_MEMLIMIT_MIN)) throw std::bad_alloc();", "    return h;", "}", "[[maybe_unused]] static bool verifierMotDePasse(const std::string& mdp, const std::string& hash) {", "    return crypto_pwhash_str_verify(hash.c_str(), mdp.c_str(), mdp.size()) == 0;", "}", "int main() {", "    if (sodium_init() < 0) return 1;", "    const std::string hash = hacher(\"un bon mot\");", "    for (std::string mdp : {\"un bon mot\", \"gateau\"}) {", "@", "        std::cout << (bon ? \"oui\" : \"non\") << \" \";", "    }", "    std::cout << \"\\n\";", "}"], sortie: "oui non" },
      indices: [
        "On ne revient jamais de l'empreinte au mot.",
        "Et hacher une seconde fois donne autre chose, à cause du sel.",
        "Il faut quelqu'un qui sache lire le sel dans l'empreinte, et refaire le calcul avec."
      ],
      reussite: "Ce n'est pas « gateau ». Ni « gerard ». Ni « avalanche ». « Il faudrait savoir ce qu'il aime », dit-elle. Personne ne le sait. En vingt ans, on ne le lui a jamais demandé.",
      trouve: "Une empreinte salée ne se compare pas : elle se vérifie."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Au guichet, maintenant. <code>u</code> contient quelqu'un, ou rien. Si la boîte est vide, on le dit poliment, toujours de la même façon, et l'on n'ouvre rien.",
      demande: "Si <code>u</code> est vide, affiche <code>Identifiants invalides</code>, va à la ligne, et sors de la fonction.",
      montre: ["void entrer(const std::optional<Utilisateur>& u) {", "    @", "    std::cout << \"Bonsoir, \" << u->login() << \"\\n\";", "}"],
      reponses: ["if (!u) {\n    std::cout << \"Identifiants invalides\\n\";\n    return;\n}", "if (!u.has_value()) {\n    std::cout << \"Identifiants invalides\\n\";\n    return;\n}", "if (u == std::nullopt) {\n    std::cout << \"Identifiants invalides\\n\";\n    return;\n}"],
      faux: [
        { t: "if (!u) std::cout << \"Identifiants invalides\\n\";", non: "Tu le dis, et puis tu entres quand même. Il faut sortir de la fonction." },
        { t: "if (u) {\n    std::cout << \"Identifiants invalides\\n\";\n    return;\n}", non: "Pleine, la boîte vaut vrai. Tu mets dehors ceux qui ont le bon mot de passe." },
        { t: "if (!u) return;", non: "Il sort, sans un mot. La personne attend devant un écran vide." }
      ],
      preuve: { lang: "cpp", dans: ["#include <iostream>", "#include <optional>", "#include <string>", "enum class Role { Client = 0, Vendeur = 1, Admin = 2 };", "class Utilisateur {", "    int id_;", "    std::string login_;", "    Role role_;", "public:", "    Utilisateur(int id, std::string login, Role r) : id_(id), login_(login), role_(r) {}", "    int id() const { return id_; }", "    const std::string& login() const { return login_; }", "    Role role() const { return role_; }", "};", "@", "int main() {", "    entrer(std::nullopt);", "    entrer(Utilisateur(3, \"tison\", Role::Vendeur));", "}"], sortie: "Identifiants invalides\nBonsoir, tison" },
      indices: [
        "Une boîte se teste comme une question : pleine, c'est oui.",
        "Deux choses à faire quand elle est vide : il faut donc des accolades.",
        "Afficher. Puis partir."
      ],
      reussite: "Le guichet dit non, gentiment, à tout le monde pareil. Il reste une façon de rencontrer Gérard : attendre qu'il vienne manger son gâteau."
    }
  ],
  fin: "Minuit. On se cache sous les gradins, sans bouger. Là-haut, sur la planche, une ombre. Deux longues oreilles. C'est le lapin. Vingt ans, tous les soirs. « Alors, qui mange mon gâteau ? demande Avalanche, au matin. — Peut-Être, dit Tison. — Comment ça, peut-être ? »",
  acquis: "Tu sais ouvrir une session sans rien apprendre à ceux qui essaient, et rendre « quelqu'un, ou rien ».",
  suite: "Trois mètres quarante. Il ne reste qu'une chose à faire : monter voir, tout là-haut, sous la toile. C'est interdit, il y a une pancarte. Tison lit la pancarte. Il regarde l'échelle, jusqu'en haut. Il relit la pancarte, avec beaucoup d'intérêt. « C'est interdit, dit-il. Quel dommage. »"
};
