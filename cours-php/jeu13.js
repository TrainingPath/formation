/* Leçon 13 — « Le Col-qui-Gronde », épisode 13 : filter_var, htmlspecialchars, collecter les erreurs, valider et échapper.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "L'enveloppe de trop",
  decor: "cuisine",
  avant: "Dix-neuf clients ont répondu : ils entendent la Bête, et ils en ont peur. Mais il y a vingt enveloppes, et la vingtième gratte.",
  debut: "Encre violette, écriture droite, pas une faute. Tison la renifle : « Biscuit sec. » Dedans, une réservation. À la place du nom, il n'y a pas un nom. Il y a des chevrons, des barres, un mot qui bouge. « On dirait un sort, dit Aldegonde. — C'en est un, dit Tison. Surtout, ne le lis pas à voix haute. »",
  but: "Désamorce l'enveloppe piégée sans jamais exécuter ce qu'elle contient.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Commençons par ce qui est simple : le nombre de couverts. Le formulaire accepte n'importe quoi, alors c'est au fourneau de trier. Il a un tamis pour ça.",
      demande: "Qu'affiche ce programme ? Trois lignes.",
      montre: ["var_dump(filter_var(\"12\", FILTER_VALIDATE_INT));", "var_dump(filter_var(\"douze\", FILTER_VALIDATE_INT));", "var_dump(filter_var(\"0\", FILTER_VALIDATE_INT));"],
      reponses: ["int(12)\nbool(false)\nint(0)"],
      faux: [
        { t: "int(12)\nbool(false)\nbool(false)", non: "Zéro est un entier tout à fait valable. C'est encore notre histoire de grain de sel." },
        { t: "string(2) \"12\"\nbool(false)\nstring(1) \"0\"", non: "Le tamis rend un vrai entier, plus un texte." },
        { t: "bool(true)\nbool(false)\nbool(true)", non: "Quand c'est bon, il ne répond pas « vrai » : il rend le nombre." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Quand le format est bon, <code>filter_var</code> rend la valeur, convertie.",
        "Quand il est mauvais, il rend <code>false</code>.",
        "Et « 0 » est un entier."
      ],
      reussite: "Le tamis fonctionne. Dans l'enveloppe violette, au nombre de couverts, on lit : <em>zéro</em>, en toutes lettres. Très élégant. Refusé.",
      trouve: "<code>filter_var</code> rend la valeur, ou <code>false</code> : on teste avec <code>===</code>."
    },
    {
      type: "ordonner", code: true,
      recit: "« Ne lui dites pas une erreur à la fois, conseille Tison. Il reviendrait dix fois. Dites-lui tout d'un coup. » On fait donc une liste.",
      demande: "Remets le contrôle dans l'ordre. On vérifie le nom, puis les couverts.",
      morceaux: ["$erreurs = [];", "if ($nom === \"\") { $erreurs[] = \"nom manquant\"; }", "if ($couverts === false) { $erreurs[] = \"nombre refusé\"; }", "if (count($erreurs) === 0) { echo \"Table réservée\"; }", "else { echo implode(\", \", $erreurs); }"],
      preuve: { lang: "php", affiche: true, sortie: "Un client normal : Table réservée\nLe bon violet : nom manquant, nombre refusé", dans: ["foreach ([\"Un client normal\" => [\"Persil\", 2], \"Le bon violet\" => [\"\", false]] as $qui => [$nom, $couverts]) { echo \"$qui : \";", "@", "echo \"\\n\"; }"] },
      indices: [
        "La liste commence vide.",
        "On la remplit d'abord, on la compte ensuite.",
        "Le <code>else</code> doit suivre tout de suite la question sur le nombre d'erreurs."
      ],
      reussite: "Deux erreurs d'un coup. Mais Tison secoue l'enveloppe : le vrai problème n'est pas là. Il est dans ce nom qui n'en est pas un.",
      trouve: "On collecte toutes les erreurs, puis on décide."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Avant de toucher au sort, un essai sur quelque chose d'inoffensif : une petite balise qui met en gras. On la passe dans le bouclier du fourneau.",
      demande: "Qu'est-ce qui part vraiment vers le navigateur ?",
      montre: ["echo htmlspecialchars(\"<b>\");"],
      reponses: ["&lt;b&gt;"],
      faux: [
        { t: "<b>", non: "Ça, c'est ce que le client <em>verra</em>. Ce qui part, ce sont des codes à la place des chevrons." },
        { t: "b", non: "Le bouclier n'enlève rien. Il remplace." },
        { t: "&lt;b>", non: "Le chevron fermant est remplacé, lui aussi." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Chaque chevron devient un petit code, qui commence par <code>&amp;</code> et finit par un point-virgule.",
        "Le premier est <code>&amp;lt;</code>, pour « plus petit que ».",
        "Le second est son frère : « greater than »."
      ],
      reussite: "Le navigateur montrera les chevrons, au lieu de leur obéir. Une épée dessinée ne coupe pas.",
      trouve: "<code>htmlspecialchars</code> change les chevrons en texte."
    },
    {
      type: "toucher",
      recit: "Aldegonde se gratte la tête avec une louche. « Si le nom est bien rempli et pas trop long, il est valide. Alors pourquoi se méfier encore au moment de l'afficher ? »",
      demande: "Que lui réponds-tu ?",
      choix: [
        { t: "« C'est vrai : une fois validé, c'est sans danger. »", non: "Un texte peut avoir la bonne longueur et cacher un sort. Valider ne l'empêche pas de mordre à l'affichage." },
        { t: "« On n'a qu'à refuser tous les noms avec des signes bizarres. »", non: "Et Madame d'Aneth & Fils ? L'apostrophe et l'esperluette sont parfaitement honnêtes." },
        { t: "« On valide en entrant, on échappe en sortant. Deux portes, deux gardiens. »", oui: true },
        { t: "« On échappe dès l'arrivée, comme ça c'est fait. »", non: "On trie à l'entrée. Le bouclier, lui, sert au moment précis de l'<code>echo</code>." }
      ],
      indices: [
        "Il y a deux moments : l'arrivée, et l'affichage.",
        "Chaque moment a son outil. Aucun ne remplace l'autre.",
        "Cherche la réponse qui parle des deux."
      ],
      reussite: "« Deux portes, deux gardiens », répète l'ogresse. Elle le brode aussitôt sur un torchon.",
      trouve: "On valide à l'entrée, on échappe à la sortie."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le tableau noir de la salle affiche les réservations du soir. Trois noms y attendent, dont le nom violet. S'il est recopié tel quel, il s'exécutera devant tout le monde.",
      demande: "Pour chaque <code>$nom</code> de <code>$noms</code>, envoie une ligne <code>&lt;li>…&lt;/li></code> qui contient le nom, échappé.",
      reponses: ["foreach ($noms as $nom) {\n    echo \"<li>\" . htmlspecialchars($nom) . \"</li>\";\n}", "foreach ($noms as $nom) echo \"<li>\" . htmlspecialchars($nom) . \"</li>\";", "foreach ($noms as $nom) {\n    echo \"<li>\", htmlspecialchars($nom), \"</li>\";\n}", "foreach ($noms as $nom) {\n    $nom = htmlspecialchars($nom);\n    echo \"<li>$nom</li>\";\n}", "foreach ($noms as $nom) {\n    echo \"<li>\" . htmlspecialchars($nom, ENT_QUOTES, \"UTF-8\") . \"</li>\";\n}"],
      faux: [
        { t: "foreach ($noms as $nom) {\n    echo \"<li>\" . $nom . \"</li>\";\n}", non: "Le sort s'exécute en plein milieu du dessert. Il manque le bouclier." },
        { t: "foreach ($noms as $nom) {\n    echo \"<li>$nom</li>\";\n}", non: "Le sort s'exécute en plein milieu du dessert. Il manque le bouclier." },
        { t: "foreach ($noms as $nom) {\n    echo htmlspecialchars(\"<li>$nom</li>\");\n}", non: "Tu as désarmé aussi tes propres balises : la salle lit des chevrons partout. Seulement le nom !" },
        { t: "foreach ($noms as $nom) {\n    echo \"<li>htmlspecialchars($nom)</li>\";\n}", non: "Entre guillemets, le fourneau ne voit que du texte. La fonction doit être dehors, collée avec des points." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "<li>Persil</li>\n<li>Aneth &amp; Fils</li>\n<li>&lt;script&gt;fermer()&lt;/script&gt;</li>", dans: ["ob_start(fn($t) => str_replace(\"</li><li>\", \"</li>\\n<li>\", $t));", "$noms = [\"Persil\", \"Aneth & Fils\", \"<script>fermer()</script>\"];", "@"] },
      indices: [
        "Une boucle, et dans la boucle, trois morceaux à coller.",
        "La balise ouvrante, le nom protégé, la balise fermante.",
        "Le bouclier n'entoure que <code>$nom</code>."
      ],
      reussite: "Sur le tableau noir, on peut enfin lire le sort, tout plat, tout bête : <code>&lt;script>fermer()&lt;/script></code>. Il voulait retourner l'écriteau de la porte."
    }
  ],
  fin: "Fermer. Il n'y a qu'une personne, à dix lieues à la ronde, qui rêve de voir cette auberge fermée, et qui sent le biscuit sec. « L'inspecteur triche », conclut Tison. Aldegonde plie l'enveloppe en quatre. « Il doit être bien seul, pour écrire des choses pareilles », dit-elle.",
  acquis: "Tu sais trier ce qui entre, et désarmer ce qui sort.",
  suite: "« N'importe qui peut écrire un bon, dit Tison. Comment savoir qui est qui ? La cuisine oublie tout d'un papier à l'autre. » Aldegonde sort un rouleau à pâtisserie. « Chez ma grand-mère, on donnait un biscuit à chaque client. Avec un numéro. Le lendemain, il le montrait. »"
};
