/* Leçon 9 — « Sans filet », épisode 9 : chercher un rôle inconnu, le cas par défaut d'un switch, comparer un enum class, static_cast.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Rôle numéro trois",
  decor: "filet-badges",
  decorFin: "filet-banderole",
  moteur: "mysql",
  avant: "« Juste avant, il y a un silence, dit Baguette. Et il rétrécit. »",
  base: "CREATE TABLE utilisateur (id INT PRIMARY KEY, login VARCHAR(50) UNIQUE NOT NULL, role TINYINT NOT NULL DEFAULT 0, inscrit DATE NOT NULL);\nINSERT INTO utilisateur VALUES (1, 'zephyrine', 2, '2007-12-01'), (2, 'gerard', 3, '2007-12-13'), (3, 'tison', 1, '2027-12-13'), (4, 'biscoteau', 1, '2011-03-02'), (5, 'o.moufle', 0, '2027-12-18'), (6, 'toutvu', 0, '2027-12-18');",
  debut: "Dans la Malle, chacun a un rôle. Zéro : le public. Un : ceux qui travaillent ici. Deux : la directrice. C'est écrit sur la porte du guichet. Et sur la dernière ligne de la liste, il y a un trois. Tison regarde la porte. Il n'y a pas de trois. « Un rôle secret », murmure-t-il.",
  but: "Donner un nom à chaque rôle, et trouver celui qui n'en a pas.",
  etapes: [
    {
      type: "requete",
      recit: "On interroge la Malle directement. Les rôles que l'on connaît s'arrêtent à deux.",
      demande: "Affiche <code>login</code> et <code>inscrit</code>, pour les comptes dont le rôle est plus grand que 2.",
      tables: "utilisateur (id, login, role, inscrit)",
      solution: "SELECT login, inscrit FROM utilisateur WHERE role > 2;",
      faux: [
        { t: "SELECT login, inscrit FROM utilisateur WHERE role >= 2;", non: "La directrice s'est glissée dans la réponse. Son rôle, on le connaît : il vaut 2." },
        { t: "SELECT login, inscrit FROM utilisateur;", non: "Tout le monde est là. On ne cherche que celui dont le numéro dépasse 2." },
        { t: "SELECT login FROM utilisateur WHERE role > 2;", non: "C'est lui. Il manque sa date d'inscription : elle va compter." }
      ],
      indices: [
        "Deux colonnes, une table, une condition.",
        "La condition porte sur <code>role</code>.",
        "Plus grand que 2, et pas égal à 2."
      ],
      reussite: "<em>gerard</em>. Inscrit le 13 décembre 2007. « Le premier soir ! crie Tison. Le tout premier soir ! C'est <em>lui</em> ! » Avalanche s'assied, et les gradins tremblent. « Gérard », répète-t-elle tout bas.",
      trouve: "Le rôle d'un compte vient de la base. Jamais de ce que quelqu'un prétend."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On demande à la machine ce que veut dire trois. Elle a appris trois noms, en commençant à zéro, et pas un de plus. Mais quelqu'un de prudent a prévu une dernière ligne.",
      demande: "Qu'affiche ce programme ?",
      montre: ["enum class Role { Client = 0, Vendeur = 1, Admin = 2 };", "", "std::string libelle(Role r) {", "    switch (r) {", "        case Role::Client:  return \"public\";", "        case Role::Vendeur: return \"de la maison\";", "        case Role::Admin:   return \"directrice\";", "        default:            return \"inconnu\";", "    }", "}", "", "int main() {", "    std::cout << libelle(static_cast<Role>(3)) << \"\\n\";", "}"],
      reponses: ["inconnu"],
      faux: [
        { t: "directrice", non: "Elle porte le numéro 2 : on compte à partir de zéro. Aucun nom ne porte le 3." },
        { t: "3", non: "La fonction rend un texte, toujours. Lequel, quand aucun cas ne va ?" },
        { t: "public", non: "Le public porte le zéro. Un numéro que personne ne connaît ne devient pas zéro pour autant." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Les noms valent 0, 1 et 2.",
        "Le 3 n'est à personne. Le <code>switch</code> passe tous les cas, sans s'arrêter.",
        "Il reste une ligne, pour ceux qui ne sont prévus nulle part."
      ],
      reussite: "« Inconnu », dit la machine. Vingt ans qu'il vient, et vingt ans qu'elle répond cela. Avalanche trouve que ce n'est pas poli.",
      trouve: "<code>default</code> attrape la valeur que personne n'avait prévue."
    },
    {
      type: "toucher", code: true,
      recit: "La vieille Ding comparait des nombres : <code>role == 2</code>. Un jour, elle a laissé entrer une oie au bureau, parce qu'elle avait deux pattes. Avec <code>enum class</code>, un rôle n'est plus un nombre.",
      demande: "Comment demander si c'est la directrice ?",
      montre: ["if (u.role() == @) std::cout << \"Madame.\\n\";"],
      choix: [
        { t: "2", non: "Un rôle, à gauche. Un nombre, à droite. Le compilateur ne les compare plus : c'est tout l'intérêt." },
        { t: "Admin", non: "Admin de quoi ? Le nom vit à l'intérieur de <code>Role</code>. Il faut le dire." },
        { t: "Role::Admin", oui: true },
        { t: "\"Admin\"", non: "Un texte, maintenant. Ce n'est pas un rôle non plus." }
      ],
      preuve: { lang: "cpp", dans: ["enum class Role { Client = 0, Vendeur = 1, Admin = 2 };", "class Utilisateur {", "    int id_;", "    std::string login_;", "    Role role_;", "public:", "    Utilisateur(int id, std::string login, Role r) : id_(id), login_(login), role_(r) {}", "    int id() const { return id_; }", "    const std::string& login() const { return login_; }", "    Role role() const { return role_; }", "};", "int main() {", "    Utilisateur u(1, \"zephyrine\", Role::Admin);", "@", "}"], sortie: "Madame." },
      indices: [
        "Les deux côtés du <code>==</code> doivent être de la même sorte.",
        "La sorte, c'est <code>Role</code>.",
        "La sorte, deux fois deux points, et le nom."
      ],
      reussite: "L'oie est repartie dignement. Elle s'appelait Capucine, et elle a tenu la comptabilité pendant une semaine. « Les meilleurs comptes qu'on ait eus », dit la directrice.",
      trouve: "Un <code>enum class</code> ne se mélange pas aux nombres. On écrit <code>Role::Admin</code>, en entier."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On charge la fiche de Gérard. La Malle rend un entier. Le programme, lui, attend un rôle. Entre les deux, il faut une conversion, écrite noir sur blanc : que personne ne puisse dire qu'il ne savait pas.",
      demande: "Range dans <code>role</code>, de type <code>Role</code>, la colonne <code>role</code> de <code>res</code>, convertie.",
      montre: ["res->next();", "@", "Utilisateur u(res->getInt(\"id\"), res->getString(\"login\"), role);"],
      reponses: ["Role role = static_cast<Role>(res->getInt(\"role\"));", "auto role = static_cast<Role>(res->getInt(\"role\"));", "const Role role = static_cast<Role>(res->getInt(\"role\"));"],
      faux: [
        { t: "Role role = res->getInt(\"role\");", non: "Un entier ne devient pas un rôle tout seul. Le compilateur veut que tu le dises." },
        { t: "Role role = Role::res->getInt(\"role\");", non: "<code>Role::</code> ne convertit rien : il ouvre la liste des noms. Il te faut le mot de la conversion." },
        { t: "int role = res->getInt(\"role\");", non: "Celui-là reste un nombre. La fiche, deux lignes plus bas, n'en veut pas." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "enum class Role { Client = 0, Vendeur = 1, Admin = 2 };", "class Utilisateur {", "    int id_;", "    std::string login_;", "    Role role_;", "public:", "    Utilisateur(int id, std::string login, Role r) : id_(id), login_(login), role_(r) {}", "    int id() const { return id_; }", "    const std::string& login() const { return login_; }", "    Role role() const { return role_; }", "};", "int main() {", "    auto con = ouvrir();", "    std::unique_ptr<sql::Statement> stmt(con->createStatement());", "    std::unique_ptr<sql::ResultSet> res(stmt->executeQuery(\"SELECT id, login, role FROM utilisateur WHERE id = 1\"));", "@", "    std::cout << u.login() << \" \" << (u.role() == Role::Admin ? \"directrice\" : \"autre\") << \"\\n\";", "}", "// --- base.sql ---", "CREATE TABLE utilisateur (id INT PRIMARY KEY, login VARCHAR(50) UNIQUE NOT NULL, role TINYINT NOT NULL DEFAULT 0);", "INSERT INTO utilisateur VALUES (1, 'zephyrine', 2), (2, 'gerard', 3);"], sortie: "zephyrine directrice" },
      indices: [
        "À droite, on lit un entier dans la base. Mais il faut l'envelopper.",
        "La conversion s'écrit en deux mots collés, avec un tiret du bas. Entre chevrons, ce que l'on veut obtenir.",
        "Entre parenthèses, ce que l'on convertit : la colonne, lue avec <code>getInt</code>."
      ],
      reussite: "La fiche s'ouvre. Nom : Gérard. Rôle : inconnu. Adresse : aucune. Et tout en bas, une petite tache, comme de la barbe à papa. « Il n'a pas changé ! » dit la directrice, qui ne l'a jamais vu."
    }
  ],
  fin: "En une heure, tout le cirque le sait. Biscoteau peint une banderole : MERCI, GÉRARD. Avalanche s'entraîne devant la glace. « Merci, Gérard. Non. Merci, <em>Gérard</em>. » Le soir, elle saute dans son plus beau tutu, et elle le dit tout haut, pour la première fois. Quatre mètres.",
  acquis: "Tu sais donner un nom à chaque rôle, et convertir ce que rend la base.",
  suite: "« Il n'a pas répondu, dit-elle. C'est un timide. » Devant sa petite table, Monsieur Toutvu regarde la banderole. Il la regarde longtemps. Il a rendu trop de monnaie à trois personnes de suite, et il ne s'en est pas aperçu."
};
