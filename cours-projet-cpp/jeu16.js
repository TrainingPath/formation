/* Leçon 16 — « Sans filet », épisode 16 : un rôle sans cas, le compilateur qui le remarque, un droit que personne n'a gagné, l'espace de l'abonné.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Dix-neuf heures cinquante-huit",
  decor: "filet-fente",
  decorFin: "filet-gant",
  avant: "Lundi soir, à 19 h 58, la fente des abonnés a fait <em>clic</em>.",
  debut: "On glisse une carte, la porte s'ouvre, et la Malle note tout. Des abonnés, il n'y en a qu'un, depuis vingt ans : <em>gerard</em>. Il passe donc à deux pas du guichet, chaque soir, à la même minute. Et personne ne l'a jamais vu passer. « Ce soir, dit Tison, on ouvre l'œil. »",
  but: "Ouvrir à chacun la bonne porte, selon son rôle.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Quand il entre, un petit écran s'allume pour lui. Qu'est-ce qu'il y lit, depuis vingt ans ? On rejoue la scène, avec son rôle.",
      demande: "Qu'affiche ce programme ?",
      montre: ["enum class Role { Client = 0, Vendeur = 1, Admin = 2 };", "", "void accueillir(Role r) {", "    switch (r) {", "        case Role::Client:  std::cout << \"Par ici, le public !\\n\"; break;", "        case Role::Vendeur: std::cout << \"Au travail !\\n\"; break;", "        case Role::Admin:   std::cout << \"Madame la directrice.\\n\"; break;", "    }", "    std::cout << \"Bonne soirée.\\n\";", "}", "", "int main() { accueillir(static_cast<Role>(3)); }"],
      reponses: ["Bonne soirée."],
      faux: [
        { t: "Madame la directrice.\nBonne soirée.", non: "La directrice porte le 2. Aucun cas ne porte le 3 : on n'entre dans aucun." },
        { t: "Par ici, le public !\nBonne soirée.", non: "On ne tombe pas dans le premier cas par défaut. Sans cas qui convienne, on passe tout droit." },
        { t: "Par ici, le public !\nAu travail !\nMadame la directrice.\nBonne soirée.", non: "Ils ont chacun leur <code>break</code>. Et surtout, aucun ne le concerne." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Trois cas : 0, 1 et 2. Et lui, c'est 3.",
        "Le <code>switch</code> ne trouve rien pour lui, et passe son chemin.",
        "Après l'accolade, il reste une ligne, pour tout le monde."
      ],
      reussite: "« Bonne soirée », tout court. Vingt ans qu'on ne sait pas comment l'appeler. Avalanche se mouche dans le rideau. « On ne lui a même pas dit <em>bonsoir</em>. »",
      trouve: "Un <code>switch</code> sans cas qui convienne ne fait rien, et ne prévient pas."
    },
    {
      type: "toucher", code: true,
      recit: "On ajoute un quatrième nom à la liste : <code>Abonne = 3</code>. Aussitôt, le compilateur lève la main : « Abonne n'est pas prévu dans ce <code>switch</code>. » Il relit mieux que nous.",
      demande: "Quelle ligne faut-il ajouter ?",
      montre: ["switch (r) {", "    @", "    case Role::Client:  std::cout << \"Par ici, le public !\\n\"; break;", "    case Role::Vendeur: std::cout << \"Au travail !\\n\"; break;", "    case Role::Admin:   std::cout << \"Madame la directrice.\\n\"; break;", "}"],
      choix: [
        { t: "case 3: std::cout << \"Bonsoir, Gérard !\\n\"; break;", non: "Un nombre, dans une histoire de rôles. Le compilateur refuse de les mélanger." },
        { t: "case Role::Abonne: std::cout << \"Bonsoir, Gérard !\\n\";", non: "Bonsoir, Gérard, et par ici le public ! Il manque de quoi s'arrêter." },
        { t: "case Role::Abonne: std::cout << \"Bonsoir, Gérard !\\n\"; break;", oui: true },
        { t: "if (r == Role::Abonne) std::cout << \"Bonsoir, Gérard !\\n\";", non: "Posée là, avant le premier cas, cette ligne n'est jamais lue. Le compilateur te le dit aussi." }
      ],
      preuve: { lang: "cpp", options: { averti: true }, dans: ["enum class Role { Client = 0, Vendeur = 1, Admin = 2, Abonne = 3 };", "void accueillir(Role r) {", "@", "}", "int main() { accueillir(Role::Abonne); }"], sortie: "Bonsoir, Gérard !" },
      indices: [
        "Regarde ses trois voisines : elles se ressemblent beaucoup.",
        "Le nom du rôle, en entier. Et ce qu'on fait.",
        "Et un mot, au bout, pour ne pas continuer chez le voisin."
      ],
      reussite: "« Bonsoir, Gérard ! », dit l'écran. Avalanche l'a relu douze fois. Elle a demandé si l'on pouvait l'écrire plus grand. On l'a écrit plus grand.",
      trouve: "Avec un <code>enum class</code>, le compilateur signale le cas qu'on a oublié."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Un rôle de plus dans la maison, et personne n'a touché à la règle de l'échelle. A-t-il gagné le droit d'y monter, au passage ? On pose la question pour les quatre rôles, dans l'ordre.",
      demande: "Qu'affiche ce programme ? Quatre mots, séparés par des espaces.",
      montre: ["enum class Role { Client = 0, Vendeur = 1, Admin = 2, Abonne = 3 };", "", "bool peutMonter(Role r) {", "    return r == Role::Vendeur || r == Role::Admin;", "}", "", "int main() {", "    for (Role r : {Role::Client, Role::Vendeur, Role::Admin, Role::Abonne})", "        std::cout << (peutMonter(r) ? \"oui\" : \"non\") << \" \";", "}"],
      reponses: ["non oui oui non"],
      faux: [
        { t: "non oui oui oui", non: "La règle nomme deux rôles. Il n'en fait pas partie : pour lui, c'est non, sans qu'on ait rien eu à écrire." },
        { t: "oui oui oui oui", non: "Le public non plus n'est pas nommé. Relis la règle : l'un, ou l'autre." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "La règle ne nomme que deux rôles.",
        "Pour ceux qu'elle ne nomme pas, la réponse est non.",
        "Dans l'ordre : le public, la maison, la directrice, l'abonné."
      ],
      reussite: "Non. Un nouveau rôle n'a droit à rien, tant qu'on ne l'a pas dit. L'échelle est restée fermée toute seule. « Elle réfléchit », dit Tison, et il lui tapote un barreau.",
      trouve: "Quand on nomme ceux qui ont le droit, un nouveau rôle commence avec aucun droit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il mérite mieux qu'une ligne. On lui prépare une page à lui, avec tous ses soirs. Pas besoin de lui demander qui il est : sa carte l'a déjà dit, et il est dans <code>u</code>.",
      demande: "Affiche ce que rend <code>LocationService::compter</code>, pour <code>con</code> et l'identifiant de <code>u</code>, puis <code> soirs</code>, et va à la ligne.",
      montre: ["void espaceAbonne(sql::Connection& con, const Utilisateur& u) {", "    std::cout << \"Bonsoir, \" << u.login() << \" !\\n\";", "    @", "}"],
      reponses: ["std::cout << LocationService::compter(con, u.id()) << \" soirs\\n\";"],
      faux: [
        { t: "int id; std::cin >> id;\nstd::cout << LocationService::compter(con, id) << \" soirs\\n\";", non: "Tu lui demandes son numéro ? Il peut taper celui d'un autre. Sa carte a déjà répondu." },
        { t: "std::cout << LocationService::compter(con, 3) << \" soirs\\n\";", non: "3, c'est son rôle, pas son numéro. Et demain, il y aura peut-être un autre abonné." },
        { t: "std::cout << LocationService::compter(con, u.id());", non: "Un nombre tout seul, et le reste collé derrière. Il manque un mot, et la fin de la ligne." }
      ],
      preuve: { lang: "cpp", entree: "5\n", dans: ["#include \"base.h\"", "[[maybe_unused]] static int compter(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    std::unique_ptr<sql::ResultSet> r(s->executeQuery(q));", "    r->next();", "    return r->getInt(1);", "}", "[[maybe_unused]] static void ecrire(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    s->executeUpdate(q);", "}", "enum class Role { Client = 0, Vendeur = 1, Admin = 2 };", "class Utilisateur {", "    int id_;", "    std::string login_;", "    Role role_;", "public:", "    Utilisateur(int id, std::string login, Role r) : id_(id), login_(login), role_(r) {}", "    int id() const { return id_; }", "    const std::string& login() const { return login_; }", "    Role role() const { return role_; }", "};", "struct LocationService { static int compter(sql::Connection& con, int uid) { return ::compter(con, \"SELECT COUNT(*) FROM location WHERE utilisateur_id = \" + std::to_string(uid)); } };", "@", "int main() {", "    auto con = ouvrir();", "    espaceAbonne(*con, Utilisateur(2, \"gerard\", static_cast<Role>(3)));", "}", "// --- base.sql ---", "CREATE TABLE location (utilisateur_id INT NOT NULL);", "INSERT INTO location VALUES (2), (5), (2), (2), (5), (3);"], sortie: "Bonsoir, gerard !\n3 soirs" },
      indices: [
        "Une seule ligne, qui commence par <code>std::cout</code>.",
        "Au milieu, l'appel au service : sa classe, deux fois deux points, la méthode, et les deux choses qu'elle demande.",
        "L'identifiant vient de la personne connectée : <code>u.id()</code>."
      ],
      reussite: "<em>Bonsoir, gerard ! 7319 soirs.</em> Tison a voulu ajouter un cœur. La caisse ne sait pas faire les cœurs. Il en a collé un sur l'écran, avec de la confiture."
    }
  ],
  fin: "Mardi, 19 h 57. On est tous derrière le guichet, sans lumière, les yeux sur la fente. 19 h 58. Une main gantée. Une carte. <em>Clic.</em> On bondit ! La toile retombe. Dehors, il neige. Il n'y a personne. Rien que Monsieur Toutvu, qui remet son gant.",
  acquis: "Tu sais aiguiller chacun selon son rôle, et laisser le compilateur vérifier que tu n'oublies personne.",
  suite: "« Vous avez vu passer Gérard ? » Il met longtemps à répondre. « Qui ça ? — Gérard ! Celui qui la rattrape ! — Non », dit-il enfin. Il vend tout ce soir-là, et il oublie son chapeau sur la table. Soixante-dix centimètres."
};
