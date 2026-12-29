/* Leçon 26 — « Le Col-qui-Gronde », épisode 26 : beginTransaction, commit, rollBack, JOIN et LEFT JOIN.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Le bocal de sel",
  decor: "cuisine",
  avant: "Dix ans de soupes : 218 220 pièces d'or, que l'ogresse n'a jamais dépensées. Elle veut tout rendre au dragon, en une seule fois, sans rien perdre.",
  debut: "Cinq couverts, le 26. Les tonneaux attendent, en rang, devant le passe-plat. Le registre doit suivre : tant de pièces en moins au cellier, tant de pièces en plus dans la salle. « Et si on se trompe entre les deux ? » demande Tison. « Alors, dit Aldegonde, il ne faut pas qu'il y ait d'entre les deux. »",
  but: "Rends l'or au dragon. Et trouve quel nom écrire sur le paquet.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "D'abord, une répétition, avec un seul tonneau. On ouvre une parenthèse dans le registre, on vide le cellier… et on change d'avis.",
      demande: "Qu'affiche ce programme ?",
      montre: ["// au départ, le cellier contient 100 pièces", "$pdo->beginTransaction();", "$pdo->exec(\"UPDATE cellier SET pieces = 0\");", "$pdo->rollBack();", "$l = $pdo->query(\"SELECT pieces FROM cellier\")->fetchAll();", "echo $l[0][\"pieces\"];"],
      reponses: ["100"],
      faux: [
        { t: "0", non: "<code>rollBack</code> annule tout ce qui s'est passé depuis l'ouverture. Le cellier n'a rien senti." },
        { t: "200", non: "Annuler, ce n'est pas rembourser : on revient exactement à l'état d'avant." }
      ],
      preuve: { lang: "php", dans: ["$pdo = new PDO(\"sqlite::memory:\", null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]); $pdo->exec(\"CREATE TABLE cellier (pieces INT)\"); $pdo->exec(\"INSERT INTO cellier VALUES (100)\");", "@"] },
      indices: [
        "Entre l'ouverture et la validation, rien n'est définitif.",
        "Ici, on ne valide pas.",
        "<code>rollBack</code> : on revient en arrière."
      ],
      reussite: "Cent pièces, comme si de rien n'était. « J'aimerais bien avoir ça pour mes sauces », dit l'ogresse.",
      trouve: "<code>rollBack</code> annule tout depuis <code>beginTransaction</code>."
    },
    {
      type: "ordonner", code: true,
      recit: "Maintenant, le vrai geste. Deux écritures, qui doivent réussir ensemble ou ne pas exister. Tison a déjà renversé une brouette ce matin : il faut prévoir le pire.",
      demande: "Remets la livraison dans l'ordre. Au moindre accident, tout doit revenir au cellier.",
      morceaux: ["try { $pdo->beginTransaction();", "    retirer(); deposer();", "    $pdo->commit();", "} catch (Exception $e) { $pdo->rollBack(); }"],
      preuve: { lang: "php", affiche: true, sortie: "La brouette verse : cellier 100, salle 0\nLa brouette arrive : cellier 0, salle 100", dans: ["$pdo = new PDO(\"sqlite::memory:\", null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]); $pdo->exec(\"CREATE TABLE lieu (nom TEXT, pieces INT)\"); $pdo->exec(\"INSERT INTO lieu VALUES ('cellier', 100), ('salle', 0)\");", "function retirer() { global $pdo; $pdo->exec(\"UPDATE lieu SET pieces = pieces - 100 WHERE nom = 'cellier'\"); } function deposer() { global $pdo, $verse; if ($verse) throw new Exception(\"la brouette verse\"); $pdo->exec(\"UPDATE lieu SET pieces = pieces + 100 WHERE nom = 'salle'\"); }", "function etat($quoi) { global $pdo; if ($pdo->inTransaction()) echo \"(rien n'est validé) \"; $l = $pdo->query(\"SELECT pieces FROM lieu\")->fetchAll(); echo \"$quoi : cellier {$l[0][\"pieces\"]}, salle {$l[1][\"pieces\"]}\\n\"; }", "$verse = true;", "@", "etat(\"La brouette verse\"); $verse = false;", "@", "etat(\"La brouette arrive\");"] },
      indices: [
        "On ouvre la transaction avant la première écriture.",
        "On valide après la dernière.",
        "Le filet vient tout à la fin : c'est lui qui annule."
      ],
      reussite: "La brouette verse : tout est encore au cellier. La brouette arrive : tout est dans la salle. Jamais entre les deux. Aldegonde pousse le dernier tonneau, les yeux fermés.",
      trouve: "Une transaction : tout, ou rien."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il manque l'étiquette. « Pour qui ? » Il a trente noms, et pas un vrai. Aldegonde les récite en rangeant ses bocaux. Cannelle, Persil… Elle s'arrête, un bocal dans chaque main.",
      demande: "Un <code>LEFT JOIN</code> garde tous les bocaux, même ceux qui n'ont prêté leur nom à personne. Qu'affiche ce programme ?",
      montre: ["// bocaux  : Cannelle, Persil, Sel", "// clients : Cannelle, Persil", "$sql = \"SELECT bocaux.etiquette, clients.nom FROM bocaux", "        LEFT JOIN clients ON clients.nom = bocaux.etiquette\";", "foreach ($pdo->query($sql) as $l) {", "    echo $l[\"etiquette\"] . \" : \" . ($l[\"nom\"] ?? \"personne\") . \" / \";", "}"],
      reponses: ["Cannelle : Cannelle / Persil : Persil / Sel : personne /"],
      faux: [
        { t: "Cannelle : Cannelle / Persil : Persil /", non: "Ça, ce serait un <code>JOIN</code> tout simple. Avec <code>LEFT</code>, aucun bocal n'est oublié." },
        { t: "Cannelle : personne / Persil : personne / Sel : personne /", non: "Deux de ces bocaux ont bien un client du même nom." },
        { t: "Cannelle : Cannelle / Persil : Persil / Sel : Sel /", non: "Aucun client ne s'appelle Sel : la colonne de droite est vide." }
      ],
      preuve: { lang: "php", dans: ["$pdo = new PDO(\"sqlite::memory:\", null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]); $pdo->exec(\"CREATE TABLE bocaux (etiquette TEXT)\"); $pdo->exec(\"CREATE TABLE clients (nom TEXT)\"); $pdo->exec(\"INSERT INTO bocaux VALUES ('Cannelle'), ('Persil'), ('Sel')\"); $pdo->exec(\"INSERT INTO clients VALUES ('Cannelle'), ('Persil')\");", "@"] },
      indices: [
        "Tous les bocaux seront là : trois lignes.",
        "Quand il n'y a pas de client du même nom, la case est vide.",
        "Et une case vide prend la valeur de secours."
      ],
      reussite: "Seul le sel n'a prêté son nom à personne. Le sel est rangé derrière le gros moulin. De la porte, on le voit. Du passe-plat, on ne le voit pas.",
      trouve: "<code>LEFT JOIN</code> garde tout le côté gauche."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Ça ne peut pas être un hasard. Il faut le vérifier sur toute l'étagère, et sur tous les clients. Aldegonde n'a pas lâché ses deux bocaux.",
      demande: "Complète la requête : relie la table <code>bocaux</code>, là où <code>clients.nom</code> est égal à <code>bocaux.etiquette</code>.",
      montre: ["$sql = \"SELECT clients.nom FROM clients", "        @ \";", "$n = count($pdo->query($sql)->fetchAll());", "echo \"$n clients sur 30 portent un nom de bocal\";"],
      reponses: ["JOIN bocaux ON clients.nom = bocaux.etiquette", "INNER JOIN bocaux ON clients.nom = bocaux.etiquette", "JOIN bocaux ON bocaux.etiquette = clients.nom", "INNER JOIN bocaux ON bocaux.etiquette = clients.nom", "join bocaux on clients.nom = bocaux.etiquette", "join bocaux on bocaux.etiquette = clients.nom"],
      faux: [
        { t: "JOIN bocaux", non: "Sans condition, chaque client est collé à chaque bocal. Ça fait neuf cents couples." },
        { t: "JOIN bocaux WHERE clients.nom = bocaux.etiquette", marche: true, non: "Ça passe ici, mais pour dire comment on relie deux tables, le mot est <code>ON</code>." },
        { t: "JOIN clients ON clients.nom = bocaux.etiquette", non: "Tu y es déjà, dans <code>clients</code>. La table à ajouter, c'est l'étagère." },
        { t: "JOIN bocaux ON clients.nom = etiquettes", non: "La colonne s'appelle <code>etiquette</code>, au singulier, et elle est dans <code>bocaux</code>." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "30 clients sur 30 portent un nom de bocal", dans: ["$pdo = new PDO(\"sqlite::memory:\", null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]); $pdo->exec(\"CREATE TABLE bocaux (etiquette TEXT)\"); $pdo->exec(\"CREATE TABLE clients (nom TEXT)\"); for ($i = 1; $i <= 30; $i++) { $pdo->exec(\"INSERT INTO bocaux VALUES ('bocal $i')\"); $pdo->exec(\"INSERT INTO clients VALUES ('bocal $i')\"); }", "@"] },
      indices: [
        "Un mot pour ajouter une table, un autre pour dire comment la relier.",
        "La table d'abord, la condition ensuite.",
        "La condition compare une colonne de chaque table."
      ],
      reussite: "Trente sur trente. Cannelle, Vinaigre, Muscade, Persil : il n'a inventé aucun nom. Il les a lus. Sur vos bocaux. Donc, de là où il est, il voit l'étagère."
    }
  ],
  fin: "Tison monte sur le passe-plat et colle l'œil au rideau. Il y a un trou de mite, minuscule. Et derrière le trou, un éclat doré, qui cligne. « Il m'a vue ? » dit Aldegonde, toute blanche. « Depuis dix ans. — Telle que je suis ? Et… il est revenu ? — Tous les soirs », dit Tison.",
  acquis: "Tu sais grouper des écritures en un seul geste, et relier deux tables.",
  suite: "Au matin, les tonneaux sont revenus. Tous, du bon côté du rideau, bien alignés, époussetés. Dessus, un papier : « Vous avez oublié ceci. » Il ne reprendra rien. Aldegonde regarde le trou de mite. « Ça suffit, les petits papiers, dit-elle. Il faut lui parler. »"
};
