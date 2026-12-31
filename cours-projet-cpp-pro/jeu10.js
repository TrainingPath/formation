/* Leçon 10 — « Un mont et une merveille », épisode 10 : lire le contrat d'un autre, d'où vient l'identité, la fonction qui ne demande pas qui parle, le client du contrat ou l'administration.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Quarante-trois fois",
  decor: "mont-pourquoi",
  decorFin: "mont-bille",
  avant: "Une pâquerette, un onze janvier. Et un prince qui veut la montagne la plus haute.",
  debut: "« Pourquoi ? » C'est le mot du jour. « Il neige, dit Colline. — Pourquoi ? — Parce qu'il fait froid. — Pourquoi ? — Parce que c'est l'hiver. — Pourquoi ? » À midi, Tison en a compté quarante-trois. Il a essayé de répondre à tous. Il est assis dans un coin, et il regarde un caillou.",
  but: "Demander à chacun s'il a le droit, et vérifier que la chose est bien à lui.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le prince Pointu est déjà client. Il a un contrat, le numéro 2. Sur la page des contrats, on tape un numéro. Il tape 1, pour voir. Personne ne vérifie que le 1 est à lui.",
      demande: "Que lit-il ? Écris le résumé du contrat.",
      montre: ["// contrat 1, client 4 : « Grand Mont, à Plate-Couture »", "// contrat 2, client 9 : « Mont Joli, sous verre »", "", "std::string voirContrat(sql::Connection& con, int id) {", "    std::unique_ptr<sql::PreparedStatement> p(con.prepareStatement(", "        \"SELECT resume FROM contrat WHERE id = ?\"));", "    p->setInt(1, id);", "    std::unique_ptr<sql::ResultSet> r(p->executeQuery());", "    if (!r->next()) return \"rien\";", "    return r->getString(\"resume\");", "}", "", "// le prince, client 9, tape : 1"],
      reponses: ["Grand Mont, à Plate-Couture"],
      faux: [
        { t: "Mont Joli, sous verre", non: "Ça, c'est le sien, le numéro 2. Il a tapé 1." },
        { t: "rien", non: "La requête est préparée, bien propre. Mais elle ne demande jamais à qui est le contrat." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "@", "int main() { auto con = ouvrir(); std::cout << voirContrat(*con, 1) << \"\\n\"; }", "// --- base.sql ---", "CREATE TABLE contrat (id INT PRIMARY KEY, client_id INT NOT NULL, resume VARCHAR(100) NOT NULL);", "INSERT INTO contrat VALUES (1, 4, 'Grand Mont, à Plate-Couture'), (2, 9, 'Mont Joli, sous verre');"] },
      indices: [
        "Cherche, dans la fonction, l'endroit où l'on parle de la personne.",
        "Il n'y en a pas. Elle prend un numéro, et elle répond.",
        "Il a tapé 1. Lis la première ligne."
      ],
      reussite: "Il lit tout : quelle montagne, et où. « Ce n'est qu'un petit renseignement, dit Mme Merveille. Qu'est-ce qu'il pourrait bien en faire ? » Elle se mord les lèvres.",
      trouve: "Un numéro ne prouve rien. Il faut vérifier que la chose est à la personne."
    },
    {
      type: "toucher", code: true,
      recit: "On ajoute une condition : le contrat doit être à la personne connectée. Reste à dire qui c'est. On ne le lui demande surtout pas : elle répondrait ce qui l'arrange. On le sait déjà, depuis la porte.",
      demande: "D'où vient le second numéro ?",
      montre: ["// … WHERE id = ? AND client_id = ?", "// u : la personne connectée", "p->setInt(1, id);", "p->setInt(2, @);"],
      choix: [
        { t: "id", non: "C'est le numéro du contrat. Il est déjà dans le premier trou." },
        { t: "u.id()", oui: true },
        { t: "lireEntier(\"Votre numéro ? \")", non: "Il tapera 4, et il lira tout. Ce qui vient du clavier ne prouve rien." },
        { t: "4", non: "C'est le numéro de Plate-Couture. Alors tout le monde lirait son contrat." }
      ],
      preuve: { lang: "cpp", entree: "4\n4\n", dans: ["#include \"base.h\"", "enum class Role { Client = 0, Vendeur = 1, Admin = 2 };", "class Utilisateur {", "    int id_;", "    std::string login_;", "    Role role_;", "public:", "    Utilisateur(int id, std::string login, Role r) : id_(id), login_(std::move(login)), role_(r) {}", "    int id() const { return id_; }", "    const std::string& login() const { return login_; }", "    Role role() const { return role_; }", "};", "[[maybe_unused]] static int lireEntier(const std::string&) { int x = 0; std::cin >> x; return x; }", "static std::string voirContrat(sql::Connection& con, [[maybe_unused]] const Utilisateur& u, int id) {", "    std::unique_ptr<sql::PreparedStatement> p(con.prepareStatement(\"SELECT resume FROM contrat WHERE id = ? AND client_id = ?\"));", "@", "    std::unique_ptr<sql::ResultSet> r(p->executeQuery());", "    if (!r->next()) return \"rien\";", "    return r->getString(\"resume\");", "}", "int main() {", "    auto con = ouvrir();", "    std::cout << voirContrat(*con, Utilisateur(9, \"pointu\", Role::Client), 1) << \"\\n\" << voirContrat(*con, Utilisateur(4, \"mairie\", Role::Client), 1) << \"\\n\";", "}", "// --- base.sql ---", "CREATE TABLE contrat (id INT PRIMARY KEY, client_id INT NOT NULL, resume VARCHAR(100) NOT NULL);", "INSERT INTO contrat VALUES (1, 4, 'Grand Mont, à Plate-Couture'), (2, 9, 'Mont Joli, sous verre');"], sortie: "rien\nGrand Mont, à Plate-Couture" },
      indices: [
        "Pas du clavier. Pas de la page. De la connexion.",
        "On tient déjà la personne : elle s'appelle <code>u</code>.",
        "Demande-lui son identifiant."
      ],
      reussite: "« Rien », répond maintenant la page au prince. À Mme Niveau, elle montre son contrat. Il était temps. Il était même un peu trop tard : le prince sait lire vite.",
      trouve: "L'identité vient de la connexion, <code>u.id()</code>, jamais de ce que la personne tape."
    },
    {
      type: "toucher",
      recit: "Il y a quatre fonctions dans le service. Sans même lire leur contenu, on en repère une qui croit tout ce qu'on lui dit. Regarde ce qu'elles reçoivent, entre les parenthèses. Et surtout ce qui manque.",
      demande: "Laquelle est dangereuse ?",
      choix: [
        { t: "<code>lire(con, const Utilisateur&amp; u, int id)</code>", non: "Elle sait qui demande. Elle peut vérifier." },
        { t: "<code>mesContrats(con, const Utilisateur&amp; u)</code>", non: "Elle ne prend même pas de numéro : elle rend les tiens, et c'est tout." },
        { t: "<code>annuler(con, int id)</code>", oui: true },
        { t: "<code>tarif(const Article&amp; a, int jours)</code>", non: "Un prix, c'est public. Il n'y a rien à cacher." }
      ],
      indices: [
        "L'une calcule un prix. Celle-là ne risque rien.",
        "Les autres touchent à des contrats. Savent-elles qui leur parle ?",
        "Cherche celle qui reçoit un numéro, et personne."
      ],
      reussite: "« Annuler le contrat numéro tant. » De la part de qui ? Elle ne demande pas. N'importe qui pourrait renvoyer la montagne. On lui apprend à dire : « C'est qui ? »",
      trouve: "Une fonction sensible reçoit toujours la personne, en plus du numéro."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Qui peut annuler un contrat ? Mme Merveille, qui est l'<code>Admin</code> de la maison. Et le client du contrat, puisque c'est le sien. Personne d'autre. Même en insistant. Même avec un chapeau très haut.",
      demande: "En une ligne : rends vrai si <code>u</code> est <code>Admin</code>, ou si <code>c.clientId()</code> est son identifiant.",
      montre: ["bool peutAnnuler(const Utilisateur& u, const Contrat& c) {", "    @", "}"],
      reponses: ["return u.role() == Role::Admin || c.clientId() == u.id();", "return u.role() == Role::Admin || u.id() == c.clientId();", "return c.clientId() == u.id() || u.role() == Role::Admin;", "return u.id() == c.clientId() || u.role() == Role::Admin;"],
      faux: [
        { t: "return u.role() == Role::Admin && c.clientId() == u.id();", non: "Il faudrait être la patronne <em>et</em> le client. Plus personne ne pourrait annuler." },
        { t: "return u.role() == Role::Admin;", non: "Et Plate-Couture ? C'est pourtant son contrat." },
        { t: "return u.role() == Role::Admin || c.clientId();", non: "« Le contrat a un client. » Oui, toujours. Alors tout le monde a le droit." }
      ],
      preuve: { lang: "cpp", dans: ["#include <iostream>", "#include <string>", "enum class Role { Client = 0, Vendeur = 1, Admin = 2 };", "class Utilisateur {", "    int id_;", "    std::string login_;", "    Role role_;", "public:", "    Utilisateur(int id, std::string login, Role r) : id_(id), login_(std::move(login)), role_(r) {}", "    int id() const { return id_; }", "    const std::string& login() const { return login_; }", "    Role role() const { return role_; }", "};", "class Contrat { int clientId_; public: explicit Contrat(int c) : clientId_(c) {} int clientId() const { return clientId_; } };", "@", "int main() {", "    Contrat c(4);", "    for (const Utilisateur& u : {Utilisateur(1, \"merveille\", Role::Admin), Utilisateur(4, \"mairie\", Role::Client), Utilisateur(9, \"pointu\", Role::Client)})", "        std::cout << u.login() << (peutAnnuler(u, c) ? \" oui\\n\" : \" non\\n\");", "}"], sortie: "merveille oui\nmairie oui\npointu non" },
      indices: [
        "<code>return</code>, puis deux questions, reliées par « ou ».",
        "La première compare un rôle : <code>u.role()</code>, et <code>Role::Admin</code>.",
        "La seconde compare deux numéros : celui du contrat, et celui de la personne."
      ],
      reussite: "Mme Merveille, oui. La mairie, oui. Le prince, non. La règle tient en une ligne, et elle n'est écrite qu'une fois. Mme Merveille la relit, longtemps. Elle, elle peut."
    }
  ],
  fin: "Nouveau pigeon. « SAIS OÙ ELLE EST. STOP. TRÈS BELLE. STOP. PAIE DIX FOIS. STOP. » Mme Merveille relit le chiffre. La maison n'a plus un écu, depuis des années. Elle regarde la montagne. « Pourquoi ? » demande la petite voix, tout près. Elle sursaute. « Parce que », dit-elle.",
  acquis: "Tu sais vérifier le rôle, puis à qui est la chose, sans jamais croire un numéro tapé.",
  suite: "La nuit, dans son lit, Mme Niveau entend un petit bruit. C'est une bille, oubliée sur le parquet. Elle roule. Toute seule. Elle traverse la chambre, sans se presser, et elle s'arrête contre le mur. <em>Toc.</em> Plate-Couture est le village le plus plat du monde."
};
