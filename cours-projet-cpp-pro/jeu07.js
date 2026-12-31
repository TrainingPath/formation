/* Leçon 7 — « Un mont et une merveille », épisode 7 : l'apostrophe qui casse un ordre collé, la porte qu'on referme même en catastrophe, prêter l'adresse sans la donner, chercher par identifiant.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "La Marche",
  decor: "mont-marche",
  decorFin: "mont-quinze",
  avant: "« Toi a faim », dit la voix. Et la neige fond en rond, au pied de la montagne.",
  debut: "Le dimanche, à Plate-Couture, on monte sur la Marche. C'est la seule du pays. Elle est devant la mairie, et elle fait quatorze centimètres. On s'y tient en famille, on regarde la vue. Mme Niveau la mesure chaque semaine, par tradition. « Quatorze », annonce-t-elle toujours. Ce matin, elle n'annonce rien.",
  but: "Noter tout ce que dit la voix, sans que rien ne casse, et sans rien laisser ouvert.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison note les phrases à sa façon : il les colle dans l'ordre SQL, bout à bout. Pour « Toi a chaud », tout va bien. Pour « C'est qui ? », la base s'étrangle : à l'apostrophe, elle croit que le texte est fini.",
      demande: "Qu'affiche ce programme ? Deux lignes.",
      montre: ["void noter(sql::Statement& stmt, const std::string& texte) {", "    try {", "        stmt.executeUpdate(\"INSERT INTO phrase (texte) VALUES ('\" + texte + \"')\");", "        std::cout << \"noté\\n\";", "    } catch (const sql::SQLException&) {", "        std::cout << \"refusé\\n\";", "    }", "}", "// noter(*stmt, \"Toi a chaud\");", "// noter(*stmt, \"C'est qui ?\");"],
      reponses: ["noté\nrefusé"],
      faux: [
        { t: "noté\nnoté", non: "Écris la seconde en entier : <code>VALUES ('C'est qui ?')</code>. Où s'arrête le texte, pour la base ?" },
        { t: "refusé\nrefusé", non: "La première n'a pas d'apostrophe. Elle passe sans histoire." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "@", "int main() {", "    auto con = ouvrir();", "    std::unique_ptr<sql::Statement> stmt(con->createStatement());", "    noter(*stmt, \"Toi a chaud\");", "    noter(*stmt, \"C'est qui ?\");", "}", "// --- base.sql ---", "CREATE TABLE phrase (id INT AUTO_INCREMENT PRIMARY KEY, texte VARCHAR(200) NOT NULL);"] },
      indices: [
        "Colle la phrase dans l'ordre, et relis-le lentement.",
        "Pour la base, une apostrophe ouvre un texte, et la suivante le ferme.",
        "La première phrase n'en a pas. La seconde en a une."
      ],
      reussite: "« Pourtant, elle n'a rien fait de mal », dit Tison. Non. Mais quelqu'un d'autre, avec la même apostrophe, pourrait dicter ses propres ordres à la base.",
      trouve: "On ne colle jamais un texte dans un ordre SQL : on le lie, à la place d'un <code>?</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Et si l'alarme sonne pendant que la base est ouverte ? En C++, un objet tenu par un <code>unique_ptr</code> range toujours derrière lui, même quand on sort en catastrophe. Il range d'abord. L'alarme n'est lue qu'à l'étage du dessus.",
      demande: "Qu'affiche ce programme ? Deux lignes.",
      montre: ["struct Porte {", "    ~Porte() { std::cout << \"porte fermée\\n\"; }", "};", "", "void lire() {", "    auto porte = std::make_unique<Porte>();", "    throw std::runtime_error(\"au secours\");", "}", "", "int main() {", "    try { lire(); }", "    catch (const std::exception& e) { std::cout << e.what() << \"\\n\"; }", "}"],
      reponses: ["porte fermée\nau secours"],
      faux: [
        { t: "au secours\nporte fermée", non: "L'alarme part la première, mais on ne la lit qu'en haut. Avant de quitter l'étage, on ferme les portes." },
        { t: "au secours", non: "Et la porte ? Un <code>unique_ptr</code> ne s'en va jamais sans ranger." },
        { t: "porte fermée", non: "La porte, oui. Et puis quelqu'un attrape l'alarme, et lit son message." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "<code>throw</code> quitte <code>lire</code> tout de suite.",
        "En quittant <code>lire</code>, tout ce qui y vivait disparaît, et range.",
        "Ensuite seulement, dans <code>main</code>, on affiche le message."
      ],
      reussite: "La porte d'abord, le secours ensuite. « Moi, je ferais l'inverse », dit Tison. C'est pour cela qu'il y a des courants d'air dans la baraque.",
      trouve: "Ce que tient un <code>unique_ptr</code> est rendu, même quand une exception passe."
    },
    {
      type: "toucher", code: true,
      recit: "Pour lire une réponse, <code>mapper</code> demande son adresse. Toi, tu tiens la réponse dans un <code>unique_ptr</code>. Il faut lui montrer l'adresse, sans lui donner la réponse : c'est toi qui rangeras.",
      demande: "Que lui passes-tu ?",
      montre: ["// std::string mapper(sql::ResultSet* r);", "", "std::unique_ptr<sql::ResultSet> r(p->executeQuery());", "r->next();", "std::cout << mapper(@) << \"\\n\";"],
      choix: [
        { t: "r", non: "Ça, c'est toute la boîte. Il ne veut que l'adresse de ce qu'elle tient." },
        { t: "*r", non: "L'étoile montre la chose elle-même. Lui attend son adresse." },
        { t: "r.release()", non: "Tu la lui donnes pour de bon. Il lit, il s'en va, et personne ne range : la mémoire fuit." },
        { t: "r.get()", oui: true }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "std::string mapper(sql::ResultSet* r) { return r->getString(\"texte\"); }", "int main() {", "    auto con = ouvrir();", "    std::unique_ptr<sql::PreparedStatement> p(con->prepareStatement(\"SELECT texte FROM phrase WHERE id = ?\"));", "    p->setInt(1, 2);", "@", "}", "// --- base.sql ---", "CREATE TABLE phrase (id INT AUTO_INCREMENT PRIMARY KEY, texte VARCHAR(200) NOT NULL);", "INSERT INTO phrase (texte) VALUES ('C''est qui ?'), ('Moi !');"], sortie: "Moi !" },
      indices: [
        "Tu prêtes, tu ne donnes pas.",
        "Une des quatre vide la boîte. Deux autres ne passent pas la porte du compilateur.",
        "« Obtenir », en trois lettres, demandé à <code>r</code>."
      ],
      reussite: "« Moi ! » dit la base. Dehors, comme si elle avait entendu son texte, la petite voix répète : « Moi ! Moi ! » Colline répond en agitant sa moufle.",
      trouve: "<code>r.get()</code> prête l'adresse. Le <code>unique_ptr</code> garde la chose, et la range."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à retrouver une phrase par son numéro. Si elle existe, on la rend, toute propre. Si elle n'existe pas, on ne l'invente pas : on sonne l'alarme, et l'étage du dessus décidera.",
      demande: "En deux lignes : s'il n'y a pas de ligne, lance un <code>std::runtime_error</code>, <code>Phrase introuvable</code> ; sinon, rends ce que fait <code>mapper</code>.",
      montre: ["Phrase PhraseRepository::findById(sql::Connection& con, int id) {", "    std::unique_ptr<sql::PreparedStatement> p(con.prepareStatement(", "        \"SELECT id, texte FROM phrase WHERE id = ?\"));", "    p->setInt(1, id);", "    std::unique_ptr<sql::ResultSet> r(p->executeQuery());", "    @", "}"],
      reponses: ["if (!r->next()) throw std::runtime_error(\"Phrase introuvable\");\nreturn mapper(r.get());", "if (!r->next()) { throw std::runtime_error(\"Phrase introuvable\"); }\nreturn mapper(r.get());", "if (r->next()) return mapper(r.get());\nthrow std::runtime_error(\"Phrase introuvable\");"],
      faux: [
        { t: "if (!r) throw std::runtime_error(\"Phrase introuvable\");\nreturn mapper(r.get());", non: "La réponse est toujours là, même vide. C'est la première <em>ligne</em> qu'il faut demander." },
        { t: "if (r->next()) throw std::runtime_error(\"Phrase introuvable\");\nreturn mapper(r.get());", non: "Tu sonnes l'alarme quand on la trouve. Il manque un petit signe devant la question." },
        { t: "return mapper(r.get());", non: "Personne n'a avancé jusqu'à la première ligne, et personne n'a vérifié qu'il y en avait une." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "struct Phrase { int id; std::string texte; };", "struct PhraseRepository { static Phrase findById(sql::Connection& con, int id); };", "static Phrase mapper(sql::ResultSet* r) { return Phrase{r->getInt(\"id\"), r->getString(\"texte\")}; }", "@", "int main() {", "    auto con = ouvrir();", "    for (int id : {1, 99}) {", "        try { std::cout << PhraseRepository::findById(*con, id).texte << \"\\n\"; }", "        catch (const std::runtime_error& e) { std::cout << e.what() << \"\\n\"; }", "    }", "}", "// --- base.sql ---", "CREATE TABLE phrase (id INT AUTO_INCREMENT PRIMARY KEY, texte VARCHAR(200) NOT NULL);", "INSERT INTO phrase (texte) VALUES ('C''est qui ?'), ('Moi !');"], sortie: "C'est qui ?\nPhrase introuvable" },
      indices: [
        "La méthode qui avance d'une ligne dit aussi s'il y en avait une.",
        "« S'il n'y en a pas » : cette méthode, avec un point d'exclamation devant.",
        "Puis <code>return</code>, <code>mapper</code>, et l'adresse que le <code>unique_ptr</code> veut bien prêter."
      ],
      reussite: "« C'est qui ? », la toute première, avec son apostrophe, intacte. Pour la quatre-vingt-dix-neuvième, la base répond qu'elle n'existe pas. « Pas encore », dit Tison."
    }
  ],
  fin: "« Quinze », dit enfin Mme Niveau. Un murmure dans la foule. « Vous avez mal mesuré, dit Galette. — Je mesure cette Marche depuis quarante ans. » Elle recommence. Quinze. Autour de son cou, la bulle a quitté le milieu. D'un rien. Elle la tapote du doigt. La bulle ne revient pas.",
  acquis: "Tu sais lier au lieu de coller, et rendre tout ce que tu ouvres, même en cas d'alarme.",
  suite: "« Toi a chaud ! » crie la petite voix. « Non, pas du tout ! répond Galette. On gèle ! » Mme Niveau ouvre le registre des dimanches. Quarante ans de quatorze, l'un sous l'autre, bien droits. Et un quinze, tout en bas, qui a l'air d'une faute."
};
