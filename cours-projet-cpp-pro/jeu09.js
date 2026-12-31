/* Leçon 9 — « Un mont et une merveille », épisode 9 : la première question à la porte, deux empreintes du même mot, la porte qui se ferme après trois erreurs, la fin d'une connexion.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Non",
  decor: "mont-non",
  decorFin: "mont-pigeon",
  avant: "On a poussé la montagne tout un lundi. Elle n'a pas bougé. Le pain de Galette, si.",
  debut: "Mardi, la petite voix a découvert un mot. « Bonjour ! » crie Colline. « …jour ! » dit la montagne. « Non », dit l'autre. « Tu as bien dormi ? — Non. — Tu veux une histoire ? — Non. — Tu veux que je m'en aille ? — NON ! » Elle a l'air de s'amuser énormément. « C'est un réglage », dit Mme Merveille.",
  but: "Savoir qui frappe à la porte, et ne rien apprendre aux autres.",
  etapes: [
    {
      type: "toucher",
      recit: "Depuis lundi, Tison note toutes les questions qu'on pose, dessous et dessus. À la porte de ton programme aussi, il en faut. Mais il y en a une qui doit venir avant toutes les autres.",
      demande: "Laquelle ?",
      choix: [
        { t: "« C'est quoi ? »", non: "Elle regarde la chose. À la porte, on regarde d'abord la personne." },
        { t: "« Tu as le droit ? »", non: "C'est la deuxième. Pour savoir si quelqu'un a le droit, il faut savoir qui c'est." },
        { t: "« C'est qui ? »", oui: true },
        { t: "« Tu veux quoi ? »", non: "C'est poli. Mais tu ne sais toujours pas à qui tu parles." }
      ],
      indices: [
        "Que faut-il savoir, avant même de parler de droits ?",
        "La toute première chose qu'on ait entendue, la nuit de lundi.",
        "Elle parle d'une personne."
      ],
      reussite: "« C'est qui ? » La toute première, encore elle. Et il ne suffit pas de répondre : il faut le prouver. « Moi ! » crie la petite voix, au loin, comme si on l'avait appelée.",
      trouve: "S'authentifier : dire qui l'on est, et le prouver. Les droits viennent après."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Mme Merveille a choisi « edelweiss ». Mme Névé aussi : là-haut, les mots sont rares. La base ne garde jamais le mot, mais son empreinte, faite avec un grain de sel tiré au hasard. Il y en a donc deux.",
      demande: "Qu'affiche ce programme ? Pour lui, vrai s'écrit 1, et faux s'écrit 0.",
      montre: ["std::string a = hacher(\"edelweiss\");", "std::string b = hacher(\"edelweiss\");", "", "std::cout << (a == b) << \" \"", "          << verifierMotDePasse(\"edelweiss\", a) << \" \"", "          << verifierMotDePasse(\"edelweiss\", b) << \"\\n\";"],
      reponses: ["0 1 1"],
      faux: [
        { t: "1 1 1", non: "Le même mot, oui. Mais pas le même sel : les deux empreintes ne se ressemblent pas." },
        { t: "0 1 0", non: "Le mot est le bon, les deux fois. Chaque empreinte se souvient de son sel." },
        { t: "0 0 0", non: "Les empreintes diffèrent, c'est vrai. Mais la vérification, elle, sait retrouver le sel." }
      ],
      preuve: { lang: "cpp", dans: ["#include <sodium.h>", "#include <iostream>", "#include <string>", "static std::string hacher(const std::string& mdp) {", "    char h[crypto_pwhash_STRBYTES];", "    if (crypto_pwhash_str(h, mdp.c_str(), mdp.size(), crypto_pwhash_OPSLIMIT_MIN, crypto_pwhash_MEMLIMIT_MIN)) throw std::bad_alloc();", "    return h;", "}", "static bool verifierMotDePasse(const std::string& mdp, const std::string& hash) {", "    return crypto_pwhash_str_verify(hash.c_str(), mdp.c_str(), mdp.size()) == 0;", "}", "int main() {", "    if (sodium_init() < 0) return 1;", "@", "}"] },
      indices: [
        "Le sel est tiré au hasard, une fois pour chaque empreinte.",
        "Deux empreintes du même mot ne sont donc jamais égales.",
        "Mais le sel est rangé dans l'empreinte : la vérification s'y retrouve, chaque fois."
      ],
      reussite: "Zéro, un, un. Qui volerait la base ne saurait même pas que deux personnes ont eu la même idée. « Moi, j'ai mis <em>Tison</em> », dit Tison.",
      trouve: "Un mot de passe se hache lentement, avec un sel. On le vérifie, on ne le compare jamais."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La nuit, quelqu'un essaie des mots, l'un après l'autre. « Flocon. » « Sapin. » « Marmotte. » La porte compte. À la troisième erreur, elle tire le verrou, et elle n'écoute plus personne.",
      demande: "Qu'affiche ce programme ? Quatre chiffres, séparés par des espaces.",
      montre: ["int echecs = 0;", "", "bool entrer(const std::string& mdp) {", "    if (echecs >= 3) return false;          // verrou tiré", "    if (bonMot(mdp)) return true;           // le bon mot : edelweiss", "    echecs++;", "    return false;", "}", "", "int main() {", "    for (std::string mdp : {\"flocon\", \"sapin\", \"marmotte\", \"edelweiss\"})", "        std::cout << entrer(mdp) << \" \";", "}"],
      reponses: ["0 0 0 0"],
      faux: [
        { t: "0 0 0 1", non: "C'est le bon mot ! Mais c'est le quatrième. Le verrou est déjà tiré." },
        { t: "0 0 0", non: "Il y a quatre essais, donc quatre réponses." },
        { t: "0 0 1 1", non: "« Marmotte » n'est pas le bon mot non plus. Compte les erreurs." }
      ],
      preuve: { lang: "cpp", dans: ["#include <iostream>", "#include <string>", "static bool bonMot(const std::string& mdp) { return mdp == \"edelweiss\"; }", "@"] },
      indices: [
        "Trois mauvais mots : <code>echecs</code> passe à 1, à 2, à 3.",
        "Au quatrième appel, lis la première ligne de la fonction.",
        "Elle répond non avant même d'avoir écouté."
      ],
      reussite: "Quatre fois non, même au bon mot. Dehors, on entend quelqu'un soupirer, puis des petits pas de pigeon qui s'éloignent.",
      trouve: "Après quelques échecs, on n'écoute plus : essayer mille mots devient trop long."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La fin de la connexion, maintenant. Le nom existe, on a son empreinte. Si le mot est faux, on répond exactement comme si le nom n'existait pas. Rien. Personne. Sinon, on rend la personne, avec son rôle.",
      demande: "En deux lignes : si <code>mdp</code> ne va pas avec <code>hash</code>, ne rends personne ; sinon, rends l'<code>Utilisateur</code>, fait avec <code>id</code>, <code>login</code> et <code>role</code>.",
      montre: ["// bool verifierMotDePasse(mdp, hash)", "std::optional<Utilisateur> finir(int id, const std::string& login, Role role,", "                                 const std::string& mdp, const std::string& hash) {", "    @", "}"],
      reponses: ["if (!verifierMotDePasse(mdp, hash)) return std::nullopt;\nreturn Utilisateur(id, login, role);", "if (!verifierMotDePasse(mdp, hash)) { return std::nullopt; }\nreturn Utilisateur(id, login, role);", "if (verifierMotDePasse(mdp, hash)) return Utilisateur(id, login, role);\nreturn std::nullopt;"],
      faux: [
        { t: "if (mdp != hash) return std::nullopt;\nreturn Utilisateur(id, login, role);", non: "Un mot et son empreinte ne se ressemblent jamais. Tu laisses tout le monde dehors." },
        { t: "if (!verifierMotDePasse(mdp, hash)) throw std::runtime_error(\"Mot de passe faux\");\nreturn Utilisateur(id, login, role);", non: "Tu lui dis que c'est le <em>mot</em> qui est faux. Il sait maintenant que le nom existe." },
        { t: "if (!verifierMotDePasse(mdp, hash)) return nullptr;\nreturn Utilisateur(id, login, role);", non: "Ce n'est pas une adresse, c'est une boîte qui peut être vide. Le vide a son nom à lui." }
      ],
      preuve: { lang: "cpp", dans: ["#include <iostream>", "#include <optional>", "#include <string>", "enum class Role { Client = 0, Vendeur = 1, Admin = 2 };", "class Utilisateur {", "    int id_;", "    std::string login_;", "    Role role_;", "public:", "    Utilisateur(int id, std::string login, Role r) : id_(id), login_(std::move(login)), role_(r) {}", "    int id() const { return id_; }", "    const std::string& login() const { return login_; }", "    Role role() const { return role_; }", "};", "static bool verifierMotDePasse(const std::string& mdp, const std::string& hash) { return \"h:\" + mdp == hash; }", "@", "int main() {", "    for (std::string mdp : {\"sapin\", \"edelweiss\"}) {", "        auto u = finir(1, \"neve\", Role::Vendeur, mdp, \"h:edelweiss\");", "        std::cout << (u ? \"bonjour, \" + u->login() : std::string(\"personne\")) << \"\\n\";", "    }", "}"], sortie: "personne\nbonjour, neve" },
      indices: [
        "Une question, avec un point d'exclamation devant, et ce qu'on rend quand c'est non.",
        "Une boîte vide, en C++ : <code>std::nullopt</code>.",
        "Sinon, on construit la personne sur place, dans l'ordre : <code>id</code>, <code>login</code>, <code>role</code>."
      ],
      reussite: "« Personne », répond la porte au faux mot. « Bonjour, neve », répond-elle au vrai. Mme Névé entre, essuie ses pattes, et repart : elle voulait seulement essayer."
    }
  ],
  fin: "Un pigeon se pose, avec un télégramme. « VEUX MONTAGNE. STOP. LA PLUS HAUTE. STOP. PAIE TROIS FOIS LE PRIX. STOP. PRINCE POINTU. » Mme Merveille le lit deux fois. Elle le plie en quatre, et le range dans un tiroir de son chapeau. « C'est quoi ? demande Colline. — Rien. »",
  acquis: "Tu sais ouvrir à la bonne personne, et ne rien laisser deviner aux autres.",
  suite: "« Non », dit la petite voix, toute seule, dans le noir. « Non, non, non, non. » Elle chantonne. Devant la mairie, il n'y a plus de neige du tout. À la place, sur l'herbe, une pâquerette. On est le onze janvier."
};
