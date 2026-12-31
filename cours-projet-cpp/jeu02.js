/* Leçon 2 — « Sans filet », épisode 2 : relier une bibliothèque avec CMake, next() avant de lire, i++ et ++i, la réponse de la base dans un unique_ptr.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Une affiche pareille",
  decor: "filet-pelles",
  decorFin: "filet-douze",
  avant: "Lundi soir, Avalanche a sauté, et personne ne l'a rattrapée.",
  debut: "Mardi matin. Huit cents personnes montent du village, avec des pelles. « On vient vous déterrer ! » Personne n'est enterré. Un vieux monsieur montre l'affiche du doigt : <em>CE SOIR, À VINGT HEURES : AVALANCHE.</em> « On a passé la soirée à la cave. — Mais c'est son <em>nom</em>, dit la directrice. — Eh bien ! Avec une affiche pareille… »",
  but: "Assembler la caisse, et lui faire ouvrir la Malle.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Chaque ligne compile. Au moment d'assembler, l'outil se plaint pourtant : <em>undefined reference to get_driver_instance</em>. Il cherche le connecteur, celui qui sait parler à la Malle. Personne ne le lui a présenté.",
      demande: "Quelle ligne le branche au programme ?",
      montre: ["cmake_minimum_required(VERSION 3.16)", "project(Patatras CXX)", "set(CMAKE_CXX_STANDARD 17)", "add_executable(caisse main.cpp)", "@"],
      choix: [
        { t: "target_link_libraries(caisse mysqlcppconn)", oui: true },
        { t: "target_compile_options(caisse PRIVATE mysqlcppconn)", non: "Ce sont des réglages pour le compilateur. Lui n'a rien à redire : c'est l'assemblage qui coince." },
        { t: "add_executable(mysqlcppconn main.cpp)", non: "Tu viens de fabriquer un second programme. Il ne s'assemble pas non plus." },
        { t: "set(mysqlcppconn caisse)", non: "Un nom, une valeur. Personne ne s'en sert." }
      ],
      preuve: { lang: "bash", dans: ["# CMakeLists.txt", "@", "// main.cpp", "#include <mysql_driver.h>", "#include <iostream>", "int main() { sql::mysql::get_mysql_driver_instance(); std::cout << \"la Malle répond\\n\"; }", "# terminal", "cmake -S . -B build > /dev/null 2>&1 && cmake --build build > /dev/null 2>&1 && ./build/caisse || echo \"rien ne s'assemble\""], sortie: "la Malle répond" },
      indices: [
        "Le code est bon. Il manque une pièce, à l'assemblage.",
        "Cette pièce est une bibliothèque : du code déjà écrit, qu'on vient visser au nôtre.",
        "Relier se dit <em>link</em>."
      ],
      reussite: "Clac. Au fond de la caravane, la Malle a remué. Elle date de 2007, elle a trois serrures, et elle ne parle qu'au connecteur. « Bonjour », dit Tison. Elle ne répond pas.",
      trouve: "Compiler traduit. Lier assemble : une bibliothèque se branche avec <code>target_link_libraries</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Première question : combien de places, ce soir ? La Malle répond par un tableau. Et là, l'alarme : <em>can't fetch because not on result set</em>. Le programme a voulu lire avant d'avoir posé le doigt sur une ligne.",
      demande: "Quelle instruction manque ?",
      montre: ["std::unique_ptr<sql::ResultSet> res(", "    stmt->executeQuery(\"SELECT places FROM spectacle WHERE id = 1\"));", "@", "std::cout << res->getInt(\"places\") << \"\\n\";"],
      reponses: ["res->next();"],
      faux: [
        { t: "res->first();", non: "Elle marcherait aussi. Mais la nôtre sert à toutes les lignes, une par une : c'est celle-là qu'il faut connaître.", marche: true },
        { t: "res.next();", non: "<code>res</code> est une boîte. Pour parler à ce qu'il y a dedans, on prend la flèche." },
        { t: "stmt->next();", non: "<code>stmt</code> pose les questions. C'est la réponse qui a des lignes." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "int main() {", "    auto con = ouvrir();", "    std::unique_ptr<sql::Statement> stmt(con->createStatement());", "@", "}", "// --- base.sql ---", "CREATE TABLE spectacle (id INT PRIMARY KEY, places INT NOT NULL);", "INSERT INTO spectacle VALUES (1, 800), (2, 120);"], sortie: "800" },
      indices: [
        "Au départ, le doigt est posé <em>avant</em> la première ligne.",
        "Il faut le faire avancer d'une ligne. Une seule fois suffit.",
        "« Suivant », en anglais, demandé à <code>res</code>."
      ],
      reussite: "Huit cents. Le doigt avance, et la ligne se laisse lire. « Huit cents places, répète Tison. C'est beaucoup de maïs soufflé. » Il met la grande casserole sur sa propre tête, pour l'essayer.",
      trouve: "<code>next()</code> avance d'une ligne. Avant lui, il n'y a rien à lire."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Place aux billets. Ding les numérotait à sa façon : un coup avant, un coup après. Tu as recopié ses deux lignes. Le premier client lit son numéro. Le deuxième aussi.",
      demande: "Que lisent-ils ? Les deux numéros, séparés par un espace.",
      montre: ["int suivant = 1;", "int premier = suivant++;", "int deuxieme = ++suivant;", "std::cout << premier << \" \" << deuxieme << \"\\n\";"],
      reponses: ["1 3"],
      faux: [
        { t: "1 2", non: "Après le premier billet, le compteur vaut déjà 2. Le deuxième le fait encore grandir, et seulement ensuite, il le lit." },
        { t: "2 3", non: "<code>suivant++</code> donne sa valeur, puis grandit. Le premier reçoit donc l'ancienne." },
        { t: "2 2", non: "Regarde où sont les deux petits plus : une fois après, une fois avant." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Les plus sont après : il donne d'abord, il grandit ensuite.",
        "Les plus sont avant : il grandit d'abord.",
        "Entre les deux billets, le compteur est passé par un nombre que personne n'a lu."
      ],
      reussite: "Un, puis trois. Le billet numéro 2 n'existe pas. « Il y a donc une place que personne ne peut louer », dit Tison. On met les plus au même endroit partout, et chacun a la sienne.",
      trouve: "<code>i++</code> donne, puis grandit. <code>++i</code> grandit, puis donne."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La directrice veut savoir qui manquait, lundi. Elle ouvre la liste du personnel. « Comptez-les ! » L'outil qui pose les questions s'appelle <code>stmt</code>. La réponse, on la garde dans une boîte qui se referme toute seule.",
      demande: "Déclare <code>res</code>, un <code>unique_ptr</code> : la réponse de <code>stmt</code> à <code>SELECT COUNT(*) AS n FROM artiste</code>.",
      montre: ["@", "res->next();", "std::cout << res->getInt(\"n\") << \"\\n\";"],
      reponses: ["std::unique_ptr<sql::ResultSet> res(stmt->executeQuery(\"SELECT COUNT(*) AS n FROM artiste\"));"],
      faux: [
        { t: "sql::ResultSet* res = stmt->executeQuery(\"SELECT COUNT(*) AS n FROM artiste\");", non: "Elle répond, et personne ne range derrière elle. Une boîte, elle, se referme toute seule." },
        { t: "std::unique_ptr<sql::ResultSet> res = stmt->executeQuery(\"SELECT COUNT(*) AS n FROM artiste\");", non: "On ne remplit pas cette boîte-là avec un signe égal. Le contenu va entre parenthèses, derrière son nom." },
        { t: "std::unique_ptr<sql::ResultSet> res(stmt->executeUpdate(\"SELECT COUNT(*) AS n FROM artiste\"));", non: "<code>executeUpdate</code>, c'est pour changer. Ici, on ne fait que demander." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "int main() {", "    auto con = ouvrir();", "    std::unique_ptr<sql::Statement> stmt(con->createStatement());", "@", "}", "// --- base.sql ---", "CREATE TABLE artiste (id INT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(50) NOT NULL);", "INSERT INTO artiste (nom) VALUES ('Zéphyrine'), ('Avalanche'), ('Biscoteau'), ('Sornette'), ('Lance'), ('Rattrape'), ('Baguette'), ('Mme Louche'), ('Clou'), ('Pinceau'), ('Bobine'), ('Seau');"], sortie: "12" },
      indices: [
        "Trois morceaux : la sorte de boîte, son nom, et entre parenthèses, ce qu'on met dedans.",
        "La boîte tient un <code>sql::ResultSet</code>, écrit entre chevrons.",
        "Dedans : <code>stmt</code>, une flèche, et la méthode qui pose une question."
      ],
      reussite: "Douze. Et lundi soir, chacun à son poste, ils étaient douze. Il ne manquait personne. « Alors, dit la directrice, ce n'est pas quelqu'un de chez nous. »"
    }
  ],
  fin: "Huit heures. Six cents personnes, cette fois. Du guichet, on ne voit rien : on entend. Le tambour. Puis plus rien. Puis une voix, très haut : « Merci ! » Et un tonnerre de bravos. Lance sort en courant. « Douze… — …mètres ! » finit Rattrape. On l'a rattrapée ! À douze mètres du sol !",
  acquis: "Tu sais relier un connecteur avec CMake, et lire la réponse d'une base sans rien laisser ouvert.",
  suite: "« Et alors, vous l'avez vu ? — Qui ça ? demandent les jumelles. — Celui qui rattrape ! — Ah, non. On… — …regardait nos quilles. » Avalanche redescend l'échelle, à reculons, barreau par barreau. « Il avait dû avoir un empêchement, dit-elle. Je ne lui en veux pas du tout. »"
};
