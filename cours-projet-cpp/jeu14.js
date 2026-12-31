/* Leçon 14 — « Sans filet », épisode 14 : insister jusqu'au nombre, le flux en panne, prêter la connexion sans la donner, le service lance et le guichet traduit.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Tranquille",
  decor: "filet-guichet",
  decorFin: "filet-pansement",
  avant: "Quinze mètres vingt, le jour de Noël. Et Gérard paie demi-tarif, comme un enfant.",
  debut: "La petite table a rouvert. Désormais, la queue fait deux fois le tour du chapiteau : d'abord pour l'enveloppe, ensuite pour la place. Au guichet, Tison ne dort plus. « Quel siège ? — Le douze. — Quel siège ? — Au fond. — Quel siège ? — À côté de ma tante. » La caisse, elle, n'aime que les nombres.",
  but: "Faire un guichet qui écoute, qui insiste, et qui ne s'étrangle pas.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le guichet demande un siège. Tant qu'on ne lui donne pas un nombre, il recommence, sans se fâcher. Un client tape d'abord <code>au fond</code>. Puis il soupire, et tape <code>12</code>.",
      demande: "Qu'affiche ce programme, en deux lignes ?",
      montre: ["int lireEntier() {", "    while (true) {", "        int x;", "        if (std::cin >> x) return x;", "        std::cin.clear();", "        std::cin.ignore(10000, '\\n');", "        std::cout << \"Un nombre, svp.\\n\";", "    }", "}", "", "int main() {", "    int siege = lireEntier();", "    std::cout << \"Siège \" << siege << \"\\n\";", "}"],
      reponses: ["Un nombre, svp.\nSiège 12"],
      faux: [
        { t: "Siège 12", non: "Au premier essai, il a tapé des lettres. Le guichet a quelque chose à lui dire." },
        { t: "Siège 0", non: "Quand la lecture échoue, on ne rend rien : on recommence." },
        { t: "Un nombre, svp.\nUn nombre, svp.\nSiège 12", non: "« au fond », ce sont deux mots, mais une seule ligne. <code>ignore</code> jette toute la ligne." }
      ],
      preuve: { lang: "cpp", entree: "au fond\n12\n" },
      indices: [
        "Premier tour : ce ne sont pas des chiffres. La lecture échoue.",
        "Il nettoie, il jette la ligne, il réclame. Puis il recommence.",
        "Deuxième tour : c'est un nombre."
      ],
      reussite: "Siège 12. « C'est bien au fond ? demande le client. — C'est tout au fond », dit Tison, qui n'en sait rien. La queue avance d'un chapeau.",
      trouve: "On demande, on vérifie, on recommence. Ce qui vient des gens n'est jamais garanti."
    },
    {
      type: "toucher", code: true,
      recit: "Tison a recopié la fonction de tête. Il a oublié une ligne. Quelqu'un tape <code>au fond</code>, et la caisse s'emballe : <em>un nombre, svp, un nombre, svp, un nombre, svp…</em> On a dû s'asseoir dessus.",
      demande: "Quelle ligne manque ?",
      montre: ["while (true) {", "    int x;", "    if (std::cin >> x) return x;", "    @", "    std::cin.ignore(10000, '\\n');", "    std::cout << \"Un nombre, svp.\\n\";", "}"],
      choix: [
        { t: "std::cout.clear();", non: "Celui-là va très bien : il n'arrête pas de parler. C'est l'autre, qui boude." },
        { t: "x = 0;", non: "La case est propre, mais le clavier est toujours en panne. Au tour suivant, il refuse encore." },
        { t: "std::cin.get();", non: "Tant qu'il est en panne, il ne lit plus rien. Même pas un signe." },
        { t: "std::cin.clear();", oui: true }
      ],
      preuve: { lang: "cpp", entree: "au fond\n12\n", dans: ["int lireEntier() {", "@", "}", "int main() { std::cout << \"Siège \" << lireEntier() << \"\\n\"; }"], sortie: "Siège Un nombre, svp.\n12" },
      indices: [
        "Après un échec, le clavier se met en panne : il refuse tout, même <code>ignore</code>.",
        "Avant de jeter la ligne, il faut le remettre en marche.",
        "Effacer l'erreur, en anglais. Sur <code>std::cin</code>."
      ],
      reussite: "Silence. La caisse reprend ses esprits. « Un nombre, svp », dit-elle une seule fois, tout doucement. Biscoteau se relève, et vérifie qu'il ne l'a pas abîmée.",
      trouve: "Une lecture ratée met <code>std::cin</code> en panne : <code>clear()</code> d'abord, <code>ignore()</code> ensuite."
    },
    {
      type: "toucher", code: true,
      recit: "Le guichet tient la clé de la Malle, dans une boîte qui se referme toute seule. Le Règlement en a besoin, une minute. On la lui prête. On ne la lui donne pas, et on ne la recopie pas.",
      demande: "Comment prêter ce qu'il y a dans <code>con</code> ?",
      montre: ["void louer(sql::Connection& con, int siege);", "", "std::unique_ptr<sql::Connection> con = ouvrir();", "louer(@, 12);"],
      choix: [
        { t: "con", non: "Tu lui tends la boîte. Il attend ce qu'il y a dedans." },
        { t: "&con", non: "L'adresse de la boîte. C'est encore plus loin de la clé." },
        { t: "*con", oui: true },
        { t: "std::move(con)", non: "Celui-là <em>donne</em> la boîte, pour de bon. Et il n'en veut pas : il ne veut qu'emprunter." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "[[maybe_unused]] static int compter(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    std::unique_ptr<sql::ResultSet> r(s->executeQuery(q));", "    r->next();", "    return r->getInt(1);", "}", "[[maybe_unused]] static void ecrire(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    s->executeUpdate(q);", "}", "void louer(sql::Connection& con, int siege);", "int main() {", "@", "    std::cout << compter(*con, \"SELECT siege FROM location\") << \"\\n\";", "}", "void louer(sql::Connection& con, int siege) { ecrire(con, \"INSERT INTO location VALUES (\" + std::to_string(siege) + \")\"); }", "// --- base.sql ---", "CREATE TABLE location (siege INT NOT NULL);"], sortie: "12" },
      indices: [
        "La fonction demande un <code>sql::Connection&amp;</code>, pas un <code>unique_ptr</code>.",
        "Il faut ouvrir la boîte, sans la vider.",
        "Une étoile, devant le nom."
      ],
      reussite: "Le Règlement prend la clé, ouvre, note, referme, et la rend. Il s'essuie même les mains avant. Le guichet la remet dans sa boîte, qui se refermera toute seule, ce soir.",
      trouve: "<code>*con</code> prête ce que tient la boîte. La boîte reste à son propriétaire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste à parler aux gens. Le Règlement lance, quand quelque chose ne va pas. Le guichet, lui, attrape, et le dit avec des mots. Il ne doit jamais tomber : il y a quatre cents personnes derrière.",
      demande: "Essaie <code>louer(*con, siege)</code>. Si une exception arrive, affiche <code>Erreur : </code>, puis son message, et va à la ligne.",
      montre: ["void demander(sql::Connection* con, int siege) {", "    @", "}"],
      reponses: ["try {\n    louer(*con, siege);\n} catch (const std::exception& e) {\n    std::cout << \"Erreur : \" << e.what() << \"\\n\";\n}"],
      faux: [
        { t: "try {\n    louer(*con, siege);\n} catch (const std::exception& e) {\n}", non: "Il attrape, et il cache la quille derrière son dos. Le client attend toujours sa réponse." },
        { t: "louer(*con, siege);\ntry {\n} catch (const std::exception& e) {\n    std::cout << \"Erreur : \" << e.what() << \"\\n\";\n}", non: "Le filet est tendu à côté. Ce qui peut tomber doit être à l'intérieur du <code>try</code>." },
        { t: "try {\n    louer(*con, siege);\n} catch (const std::string& e) {\n    std::cout << \"Erreur : \" << e << \"\\n\";\n}", non: "Personne ne lance de texte, ici. Ce filet-là reste vide, et la caisse tombe." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "[[maybe_unused]] static int compter(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    std::unique_ptr<sql::ResultSet> r(s->executeQuery(q));", "    r->next();", "    return r->getInt(1);", "}", "[[maybe_unused]] static void ecrire(sql::Connection& con, const std::string& q) {", "    std::unique_ptr<sql::Statement> s(con.createStatement());", "    s->executeUpdate(q);", "}", "void louer(sql::Connection& con, int siege) { ecrire(con, \"INSERT INTO location VALUES (\" + std::to_string(siege) + \")\"); if (siege == 1) throw std::runtime_error(\"ce siège est toujours pris\"); }", "@", "int main() {", "    auto con = ouvrir();", "    demander(con.get(), 12);", "    demander(con.get(), 1);", "    std::cout << \"au suivant\\n\";", "}", "// --- base.sql ---", "CREATE TABLE location (siege INT NOT NULL);"], sortie: "Erreur : ce siège est toujours pris\nau suivant" },
      indices: [
        "Deux blocs : ce que l'on tente, puis ce que l'on fait si cela tombe.",
        "Le filet le plus large attrape <code>const std::exception&amp;</code>.",
        "Dedans, on affiche le message de <code>e</code>, celui qu'on lui demande avec <code>what()</code>."
      ],
      reussite: "« Erreur : ce siège est toujours pris », dit le guichet, quand on demande la une. Et il passe au suivant. Toujours pris ? Par qui ? Quatre cents personnes attendent. On verra plus tard."
    }
  ],
  fin: "« Avant, dit une dame, j'avais une peur ! Je me cachais les yeux ! Maintenant, je <em>sais</em>. Il y a un fil. Alors je regarde, tranquille. Je mange mon maïs. » Elle prend le grand cornet. Huit heures. Ce soir-là, Avalanche dit : « Aïe. Merci. » Un mètre quarante.",
  acquis: "Tu sais écrire un guichet qui insiste sans s'énerver, et qui répond au lieu de tomber.",
  suite: "Elle a une égratignure au menton. Maître Sornette y colle un pansement, le seul qu'il ait : il y a des étoiles dessus. « Il faut arrêter, dit Biscoteau. — Non, dit Avalanche. S'il vient, et que je ne saute pas, il croira que je ne veux plus de lui. »"
};
