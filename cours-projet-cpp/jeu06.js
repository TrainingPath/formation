/* Leçon 6 — « Sans filet », épisode 6 : ce qu'une saisie collée peut faire dire à une requête, une donnée liée reste une donnée, executeUpdate, lier et exécuter.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Tout voir",
  decor: "filet-toutvu",
  decorFin: "filet-carte",
  avant: "Le premier soir, on l'a rattrapée à deux centimètres. Et hier, un grain de maïs a fait <em>pop</em>.",
  debut: "Samedi. Huit cents places, et la queue jusqu'au village. Au guichet, Tison demande un nom, et le Carnet cherche si la place est prête. « Nom ? — Toutvu. » Il n'y a rien à ce nom. Monsieur Toutvu reprend la plume, et il sourit. « Alors, écrivez plutôt ceci. »",
  but: "Refermer la Malle, devant quelqu'un qui veut tout voir.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Le Carnet colle ce qu'on lui tape au milieu de sa phrase, entre deux apostrophes. Monsieur Toutvu l'a remarqué. Il n'a donc pas tapé un nom.",
      demande: "Qu'a-t-il tapé, pour voir défiler toute la troupe ?",
      montre: ["std::string nom = @;", "std::string q = \"SELECT nom FROM artiste WHERE nom = '\" + nom + \"'\";", "std::unique_ptr<sql::ResultSet> res(stmt->executeQuery(q));"],
      choix: [
        { t: "\"tout le monde\"", non: "La base cherche un artiste qui s'appelle comme cela. Il n'y en a pas." },
        { t: "\"%\"", non: "Le <code>%</code> ne remplace tout que derrière <code>LIKE</code>. Avec un égal, ce n'est qu'un signe." },
        { t: "\"x' OR '1'='1\"", oui: true },
        { t: "\"x' OR\"", non: "La phrase s'arrête en plein milieu. La base refuse tout net." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "int main() {", "    auto con = ouvrir();", "    std::unique_ptr<sql::Statement> stmt(con->createStatement());", "@", "    int n = 0;", "    while (res->next()) n++;", "    std::cout << n << \"\\n\";", "}", "// --- base.sql ---", "CREATE TABLE artiste (id INT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(50) NOT NULL);", "INSERT INTO artiste (nom) VALUES ('Zéphyrine'), ('Avalanche'), ('Biscoteau'), ('Sornette');"], sortie: "4" },
      indices: [
        "Il faut d'abord refermer l'apostrophe que le Carnet avait ouverte.",
        "Ensuite, on peut ajouter ce qu'on veut à la phrase. Quelque chose de toujours vrai, par exemple.",
        "Et la phrase doit encore tenir debout, avec la dernière apostrophe."
      ],
      reussite: "Toute la troupe défile à l'écran. « Pas de porteur, dit-il. C'est bien ce que je pensais. » Tison saute sur l'écran, et le cache avec son ventre. Cela ne cache pas grand-chose.",
      trouve: "Un texte collé dans une requête peut en devenir un morceau."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On change la phrase : un trou, et la valeur voyage à part. Il recommence, avec le même texte, exactement. Cette fois, c'est pour réserver.",
      demande: "Sous quel nom est-il inscrit dans la Malle ?",
      montre: ["std::string nom = \"x' OR '1'='1\";", "std::unique_ptr<sql::PreparedStatement> p(", "    con->prepareStatement(\"INSERT INTO location (nom) VALUES (?)\"));", "p->setString(1, nom);", "p->executeUpdate();", "// puis on relit la seule ligne de la table, et on l'affiche"],
      reponses: ["x' OR '1'='1"],
      faux: [
        { t: "x", non: "Rien n'a coupé le texte. Une apostrophe, dans une valeur liée, n'est qu'une apostrophe." },
        { t: "1", non: "Il n'y a plus rien à calculer. La base a reçu un nom, et elle l'a rangé." },
        { t: "?", non: "Le point d'interrogation, c'est le trou. Regarde ce qu'on a mis dedans." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "int main() {", "    auto con = ouvrir();", "@", "    std::unique_ptr<sql::Statement> s(con->createStatement());", "    std::unique_ptr<sql::ResultSet> r(s->executeQuery(\"SELECT nom FROM location\"));", "    while (r->next()) std::cout << r->getString(\"nom\") << \"\\n\";", "}", "// --- base.sql ---", "CREATE TABLE location (nom VARCHAR(100) NOT NULL);"] },
      indices: [
        "La phrase est partie devant, toute seule, avec son trou.",
        "Ce qui arrive ensuite n'est plus lu comme du SQL.",
        "Il a tapé un nom bizarre. Eh bien, il s'appelle comme cela."
      ],
      reussite: "« Bonsoir, Monsieur x apostrophe OR apostrophe un, lit Tison, très poli. Rang douze. » Toute la queue se retourne. Monsieur Toutvu remonte son col.",
      trouve: "Une valeur liée reste une valeur, même quand elle a l'air d'un ordre."
    },
    {
      type: "toucher", code: true,
      recit: "Catastrophe : sur les billets, on lit « La Grande <em>Volige</em> ». Le Carnet corrige la Malle, d'un seul ordre, et l'on voudrait savoir combien de billets il a changés.",
      demande: "Quelle méthode envoie l'ordre, et rend ce nombre ?",
      montre: ["std::unique_ptr<sql::PreparedStatement> p(", "    con->prepareStatement(\"UPDATE billet SET titre = ? WHERE titre = ?\"));", "p->setString(1, \"La Grande Voltige\");", "p->setString(2, \"La Grande Volige\");", "int combien = p->@();"],
      choix: [
        { t: "executeQuery", non: "Elle rend un tableau de réponses. Un tableau n'entre pas dans un entier : le compilateur refuse." },
        { t: "execute", non: "Elle répond vrai ou faux : « y a-t-il un tableau ? » Non. Ton entier vaut zéro." },
        { t: "commit", non: "Ce n'est pas à la question de valider. Le compilateur ne connaît pas." },
        { t: "executeUpdate", oui: true }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "int main() {", "    auto con = ouvrir();", "@", "    std::cout << combien << \"\\n\";", "}", "// --- base.sql ---", "CREATE TABLE billet (id INT AUTO_INCREMENT PRIMARY KEY, titre VARCHAR(100) NOT NULL);", "INSERT INTO billet (titre) VALUES ('La Grande Volige'), ('Le Chapeau'), ('La Grande Volige'), ('La Grande Volige');"], sortie: "3" },
      indices: [
        "On ne demande rien à la Malle : on la change.",
        "Un des deux noms de la leçon sert à lire. L'autre sert à modifier.",
        "« Mettre à jour », en anglais."
      ],
      reussite: "« Une volige, dit Biscoteau, c'est une planche. » Tout le monde le regarde. « Ben quoi ? C'est moi qui monte les gradins. » Les billets sont corrigés. Il y en avait beaucoup.",
      trouve: "<code>executeQuery</code> pour lire. <code>executeUpdate</code> pour changer : elle rend le nombre de lignes touchées."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une vraie réservation, enfin, d'un bout à l'autre. Le modèle est prêt, dans <code>p</code>. Le nom vient d'un client : il n'entrera donc jamais dans la phrase.",
      demande: "En trois lignes : lie <code>nom</code>, un texte ; lie <code>siege</code>, un entier ; exécute <code>p</code>.",
      montre: ["std::unique_ptr<sql::PreparedStatement> p(con->prepareStatement(", "    \"INSERT INTO location (nom, siege) VALUES (?, ?)\"));", "@"],
      reponses: ["p->setString(1, nom);\np->setInt(2, siege);\np->executeUpdate();", "p->setInt(2, siege);\np->setString(1, nom);\np->executeUpdate();"],
      faux: [
        { t: "p->setString(0, nom);\np->setInt(1, siege);\np->executeUpdate();", non: "Les trous se comptent à partir de 1. Le numéro 0, il ne le trouve pas." },
        { t: "p->setString(1, nom);\np->setInt(2, siege);", non: "Tout est lié, et rien n'est parti. Il manque l'ordre." },
        { t: "p->setString(1, nom);\np->setInt(2, siege);\np->executeQuery();", non: "Celle-là attend un tableau de réponses, et personne ne le rangera. Ici, on ajoute une ligne." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "int main() {", "    auto con = ouvrir();", "    std::string nom = \"O'Moufle\";", "    int siege = 12;", "@", "    std::unique_ptr<sql::Statement> s(con->createStatement());", "    std::unique_ptr<sql::ResultSet> r(s->executeQuery(\"SELECT nom, siege FROM location\"));", "    while (r->next()) std::cout << r->getString(\"nom\") << \", siège \" << r->getInt(\"siege\") << \"\\n\";", "}", "// --- base.sql ---", "CREATE TABLE location (nom VARCHAR(100) NOT NULL, siege INT NOT NULL);"], sortie: "O'Moufle, siège 12" },
      indices: [
        "Un trou, une ligne. Le premier trou porte le numéro 1.",
        "Le texte se lie avec <code>setString</code>, l'entier avec <code>setInt</code>.",
        "Et l'ordre part avec la méthode qui change la base."
      ],
      reussite: "O'Moufle, siège 12, apostrophe comprise. La queue avance. Tison ne lit même plus les noms, il fait confiance au trou. « C'est un très bon trou », dit-il."
    }
  ],
  fin: "« Vous avez fermé la Malle, constate Monsieur Toutvu. Vous cachez donc quelque chose. C'est tout vu. » Il glisse une vieille carte dans une fente, à gauche de la porte, et il entre. Ce soir, six mètres et demi. « Il fatigue », dit Avalanche. Elle ne parle pas de Monsieur Toutvu. Elle parle de l'autre.",
  acquis: "Tu sais lier ce qui vient des gens, pour qu'il ne devienne jamais un ordre.",
  suite: "En rangeant le vieux code de Ding, tu trouves une règle. Une seule ligne, barrée au crayon rouge. L'écriture est violette, comme dans le Carnet. « Ça, c'est Grand-mère », dit la directrice. Elle lève les yeux au ciel. « Elle était près de ses sous. »"
};
