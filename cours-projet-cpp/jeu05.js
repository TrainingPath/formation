/* Leçon 5 — « Sans filet », épisode 5 : tourner les lignes jusqu'au bout, le numéro du trou et sa valeur, lancer quand il n'y a rien, une ligne devient un objet.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Deux centimètres",
  decor: "filet-carnet",
  decorFin: "filet-pop",
  avant: "Biscoteau croyait que c'était lui. Mais lundi, il était à son poste, les bras ouverts.",
  debut: "On ouvre le Carnet. C'est un gros livre à fermoir, qui grince, et le seul de la maison à savoir parler à la Malle. Une ligne par soir. « Douze mètres quarante. Quinze. Treize. » La directrice bâille. « Il la rattrape où il veut, voilà tout. — Et le tout premier soir ? » demande Tison.",
  but: "Changer chaque ligne de la base en un objet que les autres étages comprennent.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Il faut tout lire, de la première ligne à la dernière. On ne sait pas d'avance combien il y en a. La Malle, elle, sait dire quand c'est fini : <code>next()</code> répond vrai tant qu'il reste une ligne.",
      demande: "Comment tourner les pages jusqu'au bout ?",
      montre: ["std::unique_ptr<sql::ResultSet> res(", "    stmt->executeQuery(\"SELECT hauteur FROM carnet\"));", "int soirs = 0;", "@ {", "    soirs++;", "}", "std::cout << soirs << \"\\n\";"],
      choix: [
        { t: "if (res->next())", non: "Il tourne une page, une seule, et il referme le livre." },
        { t: "while (res->next())", oui: true },
        { t: "while (res)", non: "La réponse est bien là. Elle sera là aussi demain. Il ne s'arrêtera jamais." },
        { t: "while (!res->next())", non: "Tant qu'il n'y a <em>pas</em> de ligne ? Il y en a une : il s'arrête avant d'avoir commencé." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "int main() {", "    auto con = ouvrir();", "    std::unique_ptr<sql::Statement> stmt(con->createStatement());", "@", "}", "// --- base.sql ---", "CREATE TABLE carnet (id INT AUTO_INCREMENT PRIMARY KEY, hauteur DECIMAL(4,2) NOT NULL);", "INSERT INTO carnet (hauteur) VALUES (0.02), (0.04), (0.06), (0.10), (0.14);"], sortie: "5" },
      indices: [
        "Une fois ne suffit pas. Il faut recommencer.",
        "Et s'arrêter quand il n'y a plus rien.",
        "Tant qu'il y a une ligne suivante."
      ],
      reussite: "Les pages tournent toutes seules, dans un petit bruit de feuilles mortes. Sept mille trois cent cinq. Tison en a compté cent, puis il s'est endormi dessus.",
      trouve: "<code>while (res->next())</code> : une ligne à la fois, jusqu'à la dernière."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Et le premier soir ? » répète Tison, réveillé. C'est la ligne numéro 1. La question a un trou. <code>setInt</code> demande deux choses : quel trou, puis quoi mettre dedans.",
      demande: "Que lit-on, pour le premier soir ?",
      montre: ["// dans la Malle, table carnet :", "//   id    jour          hauteur", "//   1     13/12/2007    0.02", "//   2     14/12/2007    0.04", "//   3     15/12/2007    0.06", "std::unique_ptr<sql::PreparedStatement> p(", "    con->prepareStatement(\"SELECT hauteur FROM carnet WHERE id = ?\"));", "p->setInt(1, 1);", "std::unique_ptr<sql::ResultSet> res(p->executeQuery());", "res->next();", "std::cout << res->getDouble(\"hauteur\") << \"\\n\";"],
      reponses: ["0.02"],
      faux: [
        { t: "1", non: "1, c'est le numéro de la ligne. On n'a demandé que sa hauteur." },
        { t: "0.04", non: "Celle-là est la deuxième. Le dernier nombre, dans <code>setInt</code>, dit laquelle on cherche." },
        { t: "2", non: "En centimètres, oui ! Mais la machine l'écrit en mètres, comme dans la table." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "int main() {", "    auto con = ouvrir();", "@", "}", "// --- base.sql ---", "CREATE TABLE carnet (id INT AUTO_INCREMENT PRIMARY KEY, jour DATE, hauteur DECIMAL(4,2) NOT NULL);", "INSERT INTO carnet (jour, hauteur) VALUES ('2007-12-13', 0.02), ('2007-12-14', 0.04), ('2007-12-15', 0.06);"] },
      indices: [
        "Le premier 1 dit quel trou. Le second dit quelle ligne.",
        "La ligne numéro 1, et une seule de ses colonnes.",
        "Suis-la du doigt, jusqu'au bout."
      ],
      reussite: "Deux centimètres. Le premier soir, on l'a rattrapée à <em>deux centimètres</em> du sol. « C'était juste, dit Avalanche en regardant le bout de ses pattes. Je m'en souviens. J'ai cru que j'étais déjà en bas. »",
      trouve: "<code>setInt(1, 5)</code> : dans le trou numéro 1, mets 5. Les trous se comptent à partir de 1."
    },
    {
      type: "toucher", code: true,
      recit: "« Cherche-le, <em>lui</em> ! dit Tison. Le porteur. Il a peut-être un numéro. Quatorze, par exemple. » Le Carnet cherche l'artiste 14. Il n'y a pas d'artiste 14. Il ne va tout de même pas en inventer un.",
      demande: "Que fait-il, s'il n'y a pas de ligne ?",
      montre: ["if (!res->next())", "    @", "return Artiste(res->getInt(\"id\"), res->getString(\"nom\"));"],
      choix: [
        { t: "return Artiste(0, \"\");", non: "Un artiste numéro zéro, sans nom, qui n'existe pas. Et demain, la directrice voudra le payer." },
        { t: "std::cout << \"Introuvable\\n\";", non: "Il le crie, puis il lit quand même une ligne qui n'existe pas. Et le Carnet ne parle pas au public." },
        { t: "throw std::runtime_error(\"Artiste introuvable\");", oui: true },
        { t: "return nullptr;", non: "On attend un artiste, pas l'adresse de rien. Le compilateur refuse." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "struct Artiste { int id; std::string nom; Artiste(int i, std::string n) : id(i), nom(n) {} };", "Artiste findById(sql::Connection& con, int id) {", "    std::unique_ptr<sql::PreparedStatement> p(con.prepareStatement(\"SELECT id, nom FROM artiste WHERE id = ?\"));", "    p->setInt(1, id);", "    std::unique_ptr<sql::ResultSet> res(p->executeQuery());", "@", "}", "int main() {", "    auto con = ouvrir();", "    try { Artiste a = findById(*con, 14); std::cout << \"on embauche [\" << a.nom << \"]\\n\"; }", "    catch (const std::exception& e) { std::cout << e.what() << \"\\n\"; }", "}", "// --- base.sql ---", "CREATE TABLE artiste (id INT PRIMARY KEY, nom VARCHAR(50) NOT NULL);", "INSERT INTO artiste VALUES (12, 'Seau'), (13, 'Biscotin');"], sortie: "Artiste introuvable" },
      indices: [
        "Il ne peut pas rendre un artiste : il n'en a pas.",
        "Il doit s'arrêter là, et le faire savoir à l'étage du dessus.",
        "Une alarme, cela se lance."
      ],
      reussite: "« Artiste introuvable », dit le Carnet, et il se referme, un peu vexé. « Je sais, dit Tison. C'est pour ça qu'on le cherche. »",
      trouve: "Rien trouvé ? Le dépôt n'invente pas, et ne parle pas au public : il lance une exception."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On recopie les vingt ans dans une liste, <code>soirs</code>, pour les autres étages. « Il y a aussi les places, dit la directrice, et une colonne de notes, presque toujours vide. Laissez : c'est pour les courses. »",
      demande: "Tant qu'il reste une ligne, ajoute à <code>soirs</code> un <code>Soir</code> fait sur place : son <code>jour</code>, un texte, puis sa <code>hauteur</code>, un <code>double</code>.",
      montre: ["std::vector<Soir> soirs;", "@", "return soirs;"],
      reponses: ["while (res->next())\n    soirs.emplace_back(res->getString(\"jour\"), res->getDouble(\"hauteur\"));", "while (res->next()) {\n    soirs.emplace_back(res->getString(\"jour\"), res->getDouble(\"hauteur\"));\n}", "while (res->next()) {\n    soirs.push_back(Soir(res->getString(\"jour\"), res->getDouble(\"hauteur\")));\n}"],
      faux: [
        { t: "while (res->next())\n    soirs.emplace_back(res->getDouble(\"hauteur\"), res->getString(\"jour\"));", non: "Un <code>Soir</code> commence par son jour. Dans l'autre sens, le moule ne le reconnaît pas." },
        { t: "while (res->next())\n    soirs.emplace_back(res->getString(\"jour\"), res->getInt(\"hauteur\"));", non: "Douze mètres quarante deviennent douze. Et le premier soir, zéro : elle se serait fait très mal." },
        { t: "soirs.emplace_back(res->getString(\"jour\"), res->getDouble(\"hauteur\"));", non: "Personne n'a tourné la page. Il lit avant la première ligne, et l'alarme sonne." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "struct Soir { std::string jour; double hauteur; Soir(std::string j, double h) : jour(j), hauteur(h) {} };", "std::vector<Soir> findAll(sql::Connection& con) {", "    std::unique_ptr<sql::Statement> stmt(con.createStatement());", "    std::unique_ptr<sql::ResultSet> res(stmt->executeQuery(\"SELECT jour, hauteur, places, note FROM carnet ORDER BY jour\"));", "@", "}", "int main() {", "    auto con = ouvrir();", "    for (const Soir& s : findAll(*con)) std::cout << s.jour << \" \" << s.hauteur << \"\\n\";", "}", "// --- base.sql ---", "CREATE TABLE carnet (jour DATE, hauteur DECIMAL(4,2) NOT NULL, places INT NOT NULL DEFAULT 0, note VARCHAR(200));", "INSERT INTO carnet VALUES ('2027-12-14', 12.00, 600, NULL), ('2007-12-13', 0.02, 1, 'x'), ('2027-12-13', 0.00, 0, NULL);"], sortie: "2007-12-13 0.02\n2027-12-13 0\n2027-12-14 12" },
      indices: [
        "La même boucle qu'au début, et une seule chose à faire dedans.",
        "<code>emplace_back</code> construit l'objet directement au bout de la liste.",
        "Entre ses parenthèses : la colonne texte, puis la colonne à virgule, chacune lue par son nom."
      ],
      reussite: "Vingt ans de soirs, bien rangés. Le plus haut : quinze mètres quatre-vingts, un jour de Noël. Le plus bas, c'était le premier. Avant lundi."
    }
  ],
  fin: "Huit heures. Le tambour se tait. Au guichet, Tison surveille sa casserole : du maïs, pour l'entracte. Plus un bruit. Et dans ce silence, un grain, un seul : <em>pop</em>. Toute la salle éclate de rire. « Huit… », commence Lance. « …non. Sept », finit Rattrape. Avalanche se frotte la patte.",
  acquis: "Tu sais lire une table ligne à ligne, et rendre des objets à ceux qui n'ont jamais vu la base.",
  suite: "« C'est ma faute ? demande Tison. — Un grain de maïs, contre onze tonnes ? dit la directrice. Voyons. » Il range quand même la casserole, sans faire de bruit. Dehors, Monsieur Toutvu a vendu trois cents enveloppes. Il tourne autour du guichet. Il regarde la Malle."
};
