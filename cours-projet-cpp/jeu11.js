/* Leçon 11 — « Sans filet », épisode 11 : la règle qui laisse passer l'inconnu, dire qui a le droit, cacher n'est pas interdire, la garde en tête du service.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Interdit au public",
  decor: "filet-echelle",
  decorFin: "filet-maille",
  avant: "Le gâteau, c'était le lapin. Il reste à monter voir, tout en haut.",
  debut: "L'échelle a cent barreaux. En bas, une pancarte : <em>INTERDIT AU PUBLIC.</em> À côté, une serrure, qui demande ton rôle, et qui obéit au Règlement. Tison a son badge du guichet. Derrière lui, Monsieur Toutvu a un carnet, un crayon, et une grande envie de monter. « Après vous », dit-il.",
  but: "Dire qui a le droit, une seule fois, et au bon étage.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "La vieille règle dit : tout le monde, sauf le public. Elle a l'air juste. Essayons-la avec le seul dont personne ne connaît le rôle.",
      demande: "Qu'affiche ce programme ?",
      montre: ["bool peutMonter(const Utilisateur& u) {", "    return u.role() != Role::Client;", "}", "", "int main() {", "    Utilisateur gerard(2, \"gerard\", static_cast<Role>(3));", "    std::cout << (peutMonter(gerard) ? \"il monte\" : \"il reste en bas\") << \"\\n\";", "}"],
      reponses: ["il monte"],
      faux: [
        { t: "il reste en bas", non: "La règle ne lui demande pas s'il a le droit. Elle lui demande s'il est du public. Et 3, ce n'est pas le public." },
        { t: "inconnu", non: "Personne ne demande son nom à son rôle, ici. On le compare, et on répond oui ou non." }
      ],
      preuve: { lang: "cpp", dans: ["enum class Role { Client = 0, Vendeur = 1, Admin = 2 };", "class Utilisateur {", "    int id_;", "    std::string login_;", "    Role role_;", "public:", "    Utilisateur(int id, std::string login, Role r) : id_(id), login_(login), role_(r) {}", "    int id() const { return id_; }", "    const std::string& login() const { return login_; }", "    Role role() const { return role_; }", "};", "@"] },
      indices: [
        "Le public porte le numéro 0. Et lui ?",
        "Trois est différent de zéro.",
        "La question est donc vraie."
      ],
      reussite: "Il monte. N'importe quel rôle oublié passe cette porte. « C'est par là qu'il entre ! » dit Tison. Peut-être. Mais Capucine en ferait autant.",
      trouve: "Une règle qui dit « tous, sauf un » laisse passer tous ceux qu'on a oubliés."
    },
    {
      type: "toucher", code: true,
      recit: "On ne dit plus qui est interdit. On dit qui a le droit : ceux de la maison, et la directrice. Pour tous les autres, connus ou pas, la réponse est non.",
      demande: "Que rend la règle ?",
      montre: ["bool peutMonter(const Utilisateur& u) {", "    return @;", "}"],
      choix: [
        { t: "u.role() == Role::Vendeur && u.role() == Role::Admin", non: "Les deux à la fois ? Personne n'a deux badges. L'échelle resterait vide, directrice comprise." },
        { t: "u.role() == Role::Vendeur || u.role() == Role::Admin", oui: true },
        { t: "u.role() >= Role::Vendeur", non: "Au moins 1. Mais 3, c'est au moins 1 : l'inconnu passe encore." },
        { t: "!(u.role() == Role::Client)", non: "C'est la vieille règle, retournée comme un gant. Elle a les mêmes trous." }
      ],
      preuve: { lang: "cpp", dans: ["enum class Role { Client = 0, Vendeur = 1, Admin = 2 };", "class Utilisateur {", "    int id_;", "    std::string login_;", "    Role role_;", "public:", "    Utilisateur(int id, std::string login, Role r) : id_(id), login_(login), role_(r) {}", "    int id() const { return id_; }", "    const std::string& login() const { return login_; }", "    Role role() const { return role_; }", "};", "@", "int main() {", "    for (int r : {0, 1, 2, 3}) std::cout << (peutMonter(Utilisateur(1, \"x\", static_cast<Role>(r))) ? \"oui \" : \"non \");", "    std::cout << \"\\n\";", "}"], sortie: "non oui oui non" },
      indices: [
        "Essaie chaque règle avec les rôles 0, 1, 2, et surtout 3.",
        "Deux rôles ont le droit. L'un, ou l'autre.",
        "Nomme-les tous les deux."
      ],
      reussite: "Zéro : non. Un : oui. Deux : oui. Trois : non. La serrure fait un petit bruit content. « Pardon, Gérard, dit Avalanche. C'est le règlement. »",
      trouve: "On nomme ceux qui ont le droit. Pour les autres, c'est non, par défaut."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison a eu une idée : dans le menu du public, la ligne « Monter » n'apparaît plus. Monsieur Toutvu ne lit pas le menu. Il pose le pied sur le premier barreau.",
      demande: "Qu'affiche ce programme, en deux lignes ?",
      montre: ["void menu(const Utilisateur& u) {", "    std::cout << \"1) Louer\\n\";", "    if (peutMonter(u)) std::cout << \"2) Monter\\n\";", "}", "void monter(const Utilisateur& u) {", "    std::cout << u.login() << \" monte\\n\";", "}", "", "int main() {", "    Utilisateur t(6, \"toutvu\", Role::Client);", "    menu(t);", "    monter(t);", "}"],
      reponses: ["1) Louer\ntoutvu monte"],
      faux: [
        { t: "1) Louer", non: "Le menu ne montre qu'une ligne, c'est vrai. Mais <code>monter</code> est appelée quand même, et elle ne demande rien à personne." },
        { t: "1) Louer\n2) Monter\ntoutvu monte", non: "Il est du public : la deuxième ligne du menu reste cachée." }
      ],
      preuve: { lang: "cpp", dans: ["enum class Role { Client = 0, Vendeur = 1, Admin = 2 };", "class Utilisateur {", "    int id_;", "    std::string login_;", "    Role role_;", "public:", "    Utilisateur(int id, std::string login, Role r) : id_(id), login_(login), role_(r) {}", "    int id() const { return id_; }", "    const std::string& login() const { return login_; }", "    Role role() const { return role_; }", "};", "bool peutMonter(const Utilisateur& u) { return u.role() == Role::Vendeur || u.role() == Role::Admin; }", "@"] },
      indices: [
        "D'abord, ce que le menu montre à quelqu'un du public.",
        "Puis <code>monter</code>. Pose-t-elle une question avant ?",
        "Elle ne vérifie rien. Elle fait."
      ],
      reussite: "Il est déjà au troisième barreau. « Ce n'était pas écrit qu'on ne pouvait pas », dit-il. Au contraire : on avait seulement caché que c'était possible.",
      trouve: "Cacher une ligne du menu n'interdit rien. C'est le service qui doit refuser."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On le fait redescendre, et l'on met la question où elle doit être : dans le service, tout en haut, avant le premier barreau.",
      demande: "Si <code>u</code> n'a pas le droit de monter, lance <code>AccesRefuse</code>, avec le message <code>Interdit au public</code>.",
      montre: ["void EchelleService::monter(const Utilisateur& u) {", "    @", "    std::cout << u.login() << \" monte\\n\";", "}"],
      reponses: ["if (!peutMonter(u)) throw AccesRefuse(\"Interdit au public\");", "if (!peutMonter(u)) { throw AccesRefuse(\"Interdit au public\"); }"],
      faux: [
        { t: "if (!peutMonter(u)) return;", non: "Il ne monte pas, et personne ne sait pourquoi. Le guichet attend un mot." },
        { t: "if (peutMonter(u)) throw AccesRefuse(\"Interdit au public\");", non: "Tu viens de faire tomber Tison, et de tenir l'échelle à Monsieur Toutvu." },
        { t: "if (u.role() == Role::Client) throw AccesRefuse(\"Interdit au public\");", non: "Encore « tous, sauf un ». Et l'inconnu passe. Il y a déjà une règle : sers-t'en." }
      ],
      preuve: { lang: "cpp", dans: ["class SaisieInvalide : public std::runtime_error { using std::runtime_error::runtime_error; };", "class StockInsuffisant : public std::runtime_error { using std::runtime_error::runtime_error; };", "class AccesRefuse : public std::runtime_error { using std::runtime_error::runtime_error; };", "enum class Role { Client = 0, Vendeur = 1, Admin = 2 };", "class Utilisateur {", "    int id_;", "    std::string login_;", "    Role role_;", "public:", "    Utilisateur(int id, std::string login, Role r) : id_(id), login_(login), role_(r) {}", "    int id() const { return id_; }", "    const std::string& login() const { return login_; }", "    Role role() const { return role_; }", "};", "bool peutMonter(const Utilisateur& u) { return u.role() == Role::Vendeur || u.role() == Role::Admin; }", "struct EchelleService { static void monter(const Utilisateur& u); };", "@", "int main() {", "    for (Utilisateur u : {Utilisateur(6, \"toutvu\", Role::Client), Utilisateur(3, \"tison\", Role::Vendeur), Utilisateur(2, \"gerard\", static_cast<Role>(3))}) {", "        try { EchelleService::monter(u); }", "        catch (const AccesRefuse& e) { std::cout << e.what() << \"\\n\"; }", "    }", "}"], sortie: "Interdit au public\ntison monte\nInterdit au public" },
      indices: [
        "Une question, et une seule chose à faire si la réponse est non.",
        "La question existe déjà : elle s'appelle <code>peutMonter</code>.",
        "Refuser, cela se lance. L'erreur porte un nom, et son message va entre parenthèses."
      ],
      reussite: "« Interdit au public », dit l'échelle, et elle replie ses trois premiers barreaux. Monsieur Toutvu reste en bas, un pied en l'air. Tison monte. Il compte tout haut, les yeux fermés."
    }
  ],
  fin: "Sous la toile, tout en haut, il n'y a personne. Rien qu'une araignée, toute petite, un dé à coudre sur la tête. Elle s'appelle Maille. Vingt ans qu'elle tisse un filet. Il est grand comme un mouchoir. « C'est pour la dame, dit-elle. Au cas où. » Il tient à la poutre par un fil.",
  acquis: "Tu sais dire qui a le droit, et faire refuser le service, quel que soit le chemin.",
  suite: "« Un fil ! » crie Monsieur Toutvu, tout en bas, les jumelles sur les yeux. « Je le <em>savais</em> ! C'est tout vu ! Il y a un fil ! » Il court à sa table. Ce soir-là, quatre cent soixante personnes achètent l'enveloppe. Deux mètres quatre-vingts. Maille n'ose plus descendre."
};
