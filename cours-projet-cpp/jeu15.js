/* Leçon 15 — « Sans filet », épisode 15 : le % dans la valeur liée, les trois plus hauts soirs, un tri qui ne se répète pas, une page de recherche.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Sept mille soirs",
  decor: "filet-pages",
  decorFin: "filet-clic",
  moteur: "mysql",
  avant: "Un mètre quarante. Avalanche ne veut pas arrêter : et s'il venait pour rien ?",
  base: "CREATE TABLE carnet (jour DATE PRIMARY KEY, hauteur DECIMAL(4,2) NOT NULL, note VARCHAR(100));\nINSERT INTO carnet VALUES ('2009-05-04', 11.20, NULL), ('2012-07-14', 15.60, 'Première fois à Moufles. On ne nous connaissait pas.'), ('2012-07-15', 14.10, NULL), ('2015-02-03', 6.40, 'Tout le monde a le rhume. On éternue partout.'), ('2019-12-25', 15.80, 'Noël. Rien que des enfants.'), ('2021-11-08', 12.30, 'On nous a prêté un éléphant.'), ('2023-08-30', 15.40, 'Panne de lampes, au plus mauvais moment.'), ('2026-03-19', 9.80, 'Un monsieur dort au troisième rang. Il ronfle.'), ('2027-12-20', 5.00, NULL);",
  debut: "On relit tout le Carnet. Sept mille soirs, dix par page. Dans la marge, Grand-mère notait parfois un mot, à l'encre violette. <em>Panne de lampes. Noël. On nous a prêté un éléphant.</em> Si on la rattrape très haut certains soirs, et très bas d'autres soirs, il y a une raison.",
  but: "Chercher un mot, et tourner les pages sans en perdre une.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "On cherche les soirs où quelqu'un a éternué. Les notes le disent de mille façons : « on éternue partout », « il a éternué, elle est tombée ». Le début du mot, <code>éternu</code>, est dans <code>mot</code>.",
      demande: "Que lier au trou, pour trouver le mot n'importe où dans la note ?",
      montre: ["std::unique_ptr<sql::PreparedStatement> p(con->prepareStatement(", "    \"SELECT COUNT(*) AS n FROM carnet WHERE note LIKE ?\"));", "p->setString(1, @);"],
      choix: [
        { t: "mot", non: "Il cherche les notes où il n'y a <em>que</em> ce mot. Aucune n'est aussi courte." },
        { t: "\"%mot%\"", non: "Tu cherches le mot « mot ». La variable est restée sur la table." },
        { t: "\"'%\" + mot + \"%'\"", non: "Les apostrophes font partie de la valeur, maintenant : il les cherche dans la note." },
        { t: "\"%\" + mot + \"%\"", oui: true }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "int main() {", "    auto con = ouvrir();", "    std::string mot = \"éternu\";", "@", "    std::unique_ptr<sql::ResultSet> res(p->executeQuery());", "    res->next();", "    std::cout << res->getInt(\"n\") << \"\\n\";", "}", "// --- base.sql ---", "CREATE TABLE carnet (note VARCHAR(100));", "INSERT INTO carnet VALUES (NULL), ('Tout le monde a le rhume. On éternue partout.'), ('Noël.'), ('Le maire a éternué. Elle est tombée de deux mètres.'), ('Un monsieur ronfle.');"], sortie: "2" },
      indices: [
        "<code>LIKE</code> connaît un joker, qui remplace n'importe quoi.",
        "Il en faut un avant le mot, et un après.",
        "Le mot est dans une variable : on colle les trois morceaux. Sans apostrophes, elles ne servent plus."
      ],
      reussite: "Quatre soirs d'éternuements. Et chaque fois, deux mètres de moins. « Il a peur des microbes », dit Tison, et il se met une écharpe sur le nez.",
      trouve: "Le <code>%</code> va dans la valeur, jamais dans la phrase."
    },
    {
      type: "requete",
      recit: "Et les plus hauts ? On n'en veut que trois. « Mesdames et messieurs, annonce la directrice : le podium ! »",
      demande: "Affiche <code>jour</code>, <code>hauteur</code> et <code>note</code> des trois soirs où on l'a rattrapée le plus haut, du plus haut au moins haut.",
      tables: "carnet (jour, hauteur, note)",
      solution: "SELECT jour, hauteur, note FROM carnet ORDER BY hauteur DESC LIMIT 3;",
      trie: true,
      faux: [
        { t: "SELECT jour, hauteur, note FROM carnet ORDER BY hauteur LIMIT 3;", non: "Ce sont les trois plus bas. Un podium, dans l'autre sens, cela s'appelle un trou." },
        { t: "SELECT jour, hauteur, note FROM carnet LIMIT 3;", non: "Trois soirs, pris au hasard. Il faut les ranger avant de couper." },
        { t: "SELECT jour, hauteur, note FROM carnet ORDER BY hauteur DESC;", non: "Bien rangé. Mais tout le Carnet monte sur le podium. Coupe." }
      ],
      indices: [
        "On range d'abord. On coupe ensuite.",
        "Le plus haut en premier : à l'envers de l'ordre habituel.",
        "<code>LIMIT</code>, tout au bout."
      ],
      reussite: "Des enfants. Un village qui ne nous connaissait pas. Une panne de lampes. « Quel rapport ? — Ces soirs-là, dit Baguette, ou bien on n'y voyait rien, ou bien on n'y connaissait rien. »",
      trouve: "On trie, puis on coupe : <code>ORDER BY</code>, puis <code>LIMIT</code>."
    },
    {
      type: "toucher",
      recit: "Page 12, un soir d'été. Page 13, le <em>même</em> soir d'été, et un autre a disparu. On avait rangé par hauteur, et il y a deux cents soirs à douze mètres : la Malle les sort dans l'ordre qui lui plaît.",
      demande: "Par quoi ranger, pour que chaque soir ait sa page, et une seule ?",
      choix: [
        { t: "<code>ORDER BY note</code>", non: "Presque toutes les notes sont vides. Des milliers de soirs pareils : c'est encore pire." },
        { t: "<code>ORDER BY jour</code>", oui: true },
        { t: "<code>ORDER BY hauteur DESC</code>", non: "Dans l'autre sens, ils sont toujours deux cents à douze mètres." },
        { t: "Rien : la Malle garde l'ordre d'arrivée", non: "Elle ne promet rien. Tant qu'on ne demande pas d'ordre, elle fait comme elle veut." }
      ],
      indices: [
        "Il faut une colonne où deux lignes ne sont jamais à égalité.",
        "Combien de fois arrive un même jour ?",
        "Une seule. On ne vit pas deux fois un mardi."
      ],
      reussite: "Un jour n'arrive qu'une fois. Les pages se remettent en ordre, dans un bruit de cartes. « Dommage, dit Tison. J'aimais bien ce soir d'été. »",
      trouve: "On découpe en pages sur une colonne qui ne se répète jamais."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On met tout ensemble, pour la caisse : le mot cherché, et la page demandée. Trois trous, trois valeurs. La première page ne saute rien.",
      demande: "En trois lignes, remplis les trous : le motif qui contient <code>mot</code>, puis <code>taille</code>, puis le nombre de lignes à sauter pour la page <code>page</code>.",
      montre: ["std::unique_ptr<sql::PreparedStatement> p(con->prepareStatement(", "    \"SELECT jour FROM carnet WHERE note LIKE ? \"", "    \"ORDER BY jour LIMIT ? OFFSET ?\"));", "@"],
      reponses: ["p->setString(1, \"%\" + mot + \"%\");\np->setInt(2, taille);\np->setInt(3, (page - 1) * taille);", "p->setString(1, \"%\" + mot + \"%\");\np->setInt(2, taille);\np->setInt(3, taille * (page - 1));"],
      faux: [
        { t: "p->setString(1, \"%\" + mot + \"%\");\np->setInt(2, taille);\np->setInt(3, page * taille);", non: "La page 1 saute déjà toute une page. Personne ne lira jamais la première." },
        { t: "p->setString(1, \"%\" + mot + \"%\");\np->setInt(2, (page - 1) * taille);\np->setInt(3, taille);", non: "Tu as échangé la taille et le saut. Regarde dans quel ordre viennent les trous." },
        { t: "p->setString(1, mot);\np->setInt(2, taille);\np->setInt(3, (page - 1) * taille);", non: "Il manque les jokers : aucune note n'est faite de ce seul mot." }
      ],
      preuve: { lang: "cpp", dans: ["#include \"base.h\"", "void chercher(sql::Connection* con, const std::string& mot, int page, int taille) {", "@", "    std::unique_ptr<sql::ResultSet> res(p->executeQuery());", "    while (res->next()) std::cout << res->getString(\"jour\").asStdString().substr(8) << \" \";", "    std::cout << \"/ \";", "}", "int main() {", "    auto con = ouvrir();", "    chercher(con.get(), \"lampe\", 1, 2);", "    chercher(con.get(), \"lampe\", 2, 2);", "    std::cout << \"\\n\";", "}", "// --- base.sql ---", "CREATE TABLE carnet (jour DATE PRIMARY KEY, note VARCHAR(100));", "INSERT INTO carnet VALUES ('2010-01-01', 'Panne de lampes.'), ('2010-01-02', NULL), ('2010-01-03', 'Une lampe neuve.'), ('2010-01-04', 'Plus une lampe.'), ('2010-01-05', 'Noël.');"], sortie: "01 03 / 04 /" },
      indices: [
        "Le premier trou est un texte, avec ses deux jokers. Les deux autres sont des entiers.",
        "<code>LIMIT</code> vient avant <code>OFFSET</code> : combien on en prend, puis combien on en saute.",
        "Page 1 : zéro. Page 2 : une fois la taille. On compte donc une page de moins."
      ],
      reussite: "Sept cent trente et une pages. On tourne, on lit, on note. Des lampes, des enfants, un éléphant. Il ne manque que la dernière page, celle du tout premier soir. Elle est collée au dos."
    }
  ],
  fin: "« Il y a une note, là-dessous, dit Tison. En tout petit. — On la connaît, cette soirée-là, dit la directrice. Deux centimètres. » Elle éteint la lampe. Un mètre, ce soir. Un seul. Même Biscoteau aurait pu l'attraper. Il a essayé, d'ailleurs. Il a un très gros pansement.",
  acquis: "Tu sais chercher sans danger, trier, et découper une longue liste en pages.",
  suite: "Au guichet, à gauche de la porte, il y a une fente. C'est pour les abonnés. On y glisse une carte, et l'on entre, sans déranger personne. On l'avait oubliée. Ce soir, à dix-neuf heures cinquante-huit, dans le silence, elle a fait <em>clic</em>."
};
