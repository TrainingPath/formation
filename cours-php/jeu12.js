/* Leçon 12 — « Le Col-qui-Gronde », épisode 12 : GET et POST, $_POST, tout arrive en texte, le champ absent et le champ vide.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Une question très polie",
  decor: "cuisine",
  avant: "Le grondement vient de la grande salle. La Bête du col dîne donc avec les clients, et ils ne le savent peut-être pas.",
  debut: "Aldegonde a dessiné le questionnaire elle-même, avec une bordure de petits poireaux. « Votre nom. Votre âge. Avez-vous remarqué quelque chose, ces temps-ci ? » Dix-neuf exemplaires passent sous le rideau. « Et si la Bête sait lire ? » demande Tison. Un silence. « Alors, dit l'ogresse, il faut des enveloppes. »",
  but: "Interroge les clients sans que la Bête tombe sur leurs réponses.",
  etapes: [
    {
      type: "toucher",
      recit: "Deux façons d'envoyer un formulaire. Dans l'une, les réponses s'écrivent dans l'adresse, bien en vue. Dans l'autre, elles voyagent à l'intérieur.",
      demande: "Quelle balise envoie les réponses à l'abri des regards, dans le corps de la requête ?",
      choix: [
        { t: "<code>&lt;form action=\"reponse.php\" method=\"get\"></code>", non: "Avec <code>get</code>, tout s'écrit dans l'adresse : <em>reponse.php?age=40&amp;peur=oui</em>. La Bête n'a plus qu'à lire l'enveloppe." },
        { t: "<code>&lt;form action=\"reponse.php\" method=\"post\"></code>", oui: true },
        { t: "<code>&lt;form action=\"reponse.php\"></code>", non: "Sans méthode, le navigateur choisit <code>get</code>. C'est une carte postale." },
        { t: "<code>&lt;form name=\"secret\"></code>", non: "L'appeler « secret » ne cache rien, et on ne sait même pas où ça part." }
      ],
      indices: [
        "Deux méthodes : l'une pour consulter, l'autre pour envoyer.",
        "Celle qui se voit dans l'adresse, c'est <code>get</code>.",
        "Il reste l'autre."
      ],
      reussite: "Dix-neuf enveloppes bien fermées. Tison les lèche toutes, et reste collé à la dernière.",
      trouve: "<code>get</code> écrit dans l'adresse, <code>post</code> dans le corps."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Première réponse. Elle est de Monsieur Persil, qui a l'air ravi qu'on lui demande enfin son avis.",
      demande: "Qu'affiche la page ?",
      montre: ["// l'enveloppe contient : nom=Persil&age=300", "$nom = $_POST[\"nom\"] ?? \"?\";", "$age = (int) ($_POST[\"age\"] ?? 0);", "echo \"$nom fêtera ses \" . ($age + 1) . \" ans\";"],
      reponses: ["Persil fêtera ses 301 ans"],
      faux: [
        { t: "Persil fêtera ses 1 ans", non: "Le 0 ne sert que si l'âge manque. Ici, il est dans l'enveloppe." },
        { t: "Persil fêtera ses 3001 ans", non: "Le plus additionne, toujours. Et <code>(int)</code> a fait du texte « 300 » un vrai nombre." },
        { t: "? fêtera ses 301 ans", non: "Le nom est bien arrivé : le remplaçant ne sert pas." }
      ],
      preuve: { lang: "php", requetes: ["POST nom=Persil&age=300"] },
      indices: [
        "Chaque champ se retrouve dans <code>$_POST</code>, sous son nom.",
        "Tout arrive en texte. <code>(int)</code> en fait un entier.",
        "Le nom, puis l'âge plus un."
      ],
      reussite: "Trois cents ans. « Il a dû ajouter un zéro », dit Aldegonde. L'enveloppe suivante est de Mademoiselle Radis. Elle a 300 ans. Celle d'après aussi.",
      trouve: "Un formulaire n'envoie que du texte : on convertit avec <code>(int)</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Certains ont laissé la dernière question en blanc. D'autres ont renvoyé la feuille déchirée, sans la question du tout. Dans les deux cas, ce n'est pas une réponse.",
      demande: "Quel test ne dit oui que pour une vraie réponse ?",
      montre: ["if (@) {", "    echo \"a répondu\";", "} else {", "    echo \"n'a rien dit\";", "}"],
      choix: [
        { t: "isset($_POST[\"vu\"])", non: "Un champ laissé vide arrive quand même, avec un texte vide. <code>isset</code> le trouve très bien." },
        { t: "$_POST[\"vu\"] !== \"\"", non: "Et si le champ n'est pas là du tout ? Le fourneau proteste, et compte la feuille déchirée comme une réponse." },
        { t: "isset($_POST[\"vu\"]) && trim($_POST[\"vu\"]) !== \"\"", oui: true },
        { t: "isset($_POST[\"vu\"]) || trim($_POST[\"vu\"]) !== \"\"", non: "Avec un OU, il suffit que le champ existe. Il faut les deux." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Radis : a répondu\nVinaigre, champ vide : n'a rien dit\nCumin, trois espaces : n'a rien dit\nLaurier, feuille déchirée : n'a rien dit", requetes: ["POST nom=Radis&vu=oui", "POST nom=Vinaigre, champ vide&vu=", "POST nom=Cumin, trois espaces&vu=+++", "POST nom=Laurier, feuille déchirée"], dans: ["echo $_POST[\"nom\"] . \" : \";", "@"] },
      indices: [
        "Deux pièges : le champ qui n'existe pas, et le champ vide.",
        "Il faut donc vérifier deux choses, et les deux à la fois.",
        "D'abord que la clé existe, ensuite qu'il reste quelque chose après <code>trim</code>."
      ],
      reussite: "Il en reste seize, avec une vraie réponse. Tison les empile, et s'assoit dessus pour que rien ne s'envole.",
      trouve: "Le champ existe, et il n'est pas vide : deux tests."
    },
    {
      type: "ordonner", code: true,
      recit: "La même page sert à tout : quand on vient la voir, elle montre le questionnaire ; quand une réponse arrive, elle remercie. Encore faut-il qu'elle fasse la différence.",
      demande: "Remets la page dans l'ordre : une réponse envoyée d'abord, sinon la simple visite.",
      morceaux: ["if ($_SERVER[\"REQUEST_METHOD\"] === \"POST\") {", "    echo \"Merci, \" . ($_POST[\"nom\"] ?? \"vous\");", "} else {", "    echo \"Voici le questionnaire\";", "}"],
      preuve: { lang: "php", sortie: "Voici le questionnaire\nMerci, Laurier", requetes: ["GET", "POST nom=Laurier"] },
      indices: [
        "La question porte sur la façon dont la page est appelée.",
        "Juste après la question : ce qu'on fait quand un formulaire est envoyé.",
        "Une simple visite passe par le <code>else</code>."
      ],
      reussite: "La page remercie chacun par son nom. De l'autre côté du rideau, on entend une chaise tomber. Puis on la relève, très doucement.",
      trouve: "<code>$_SERVER[\"REQUEST_METHOD\"]</code> dit comment on est appelé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il est temps de lire la question 3, la seule qui compte. Aldegonde préfère se retourner vers le fourneau. « Lis, dit-elle. Moi, je remue. »",
      demande: "Range dans <code>$reponse</code> le champ <code>vu</code> envoyé par POST, ou un texte vide s'il manque, et sans les espaces du bord.",
      reponses: ["$reponse = trim($_POST[\"vu\"] ?? \"\");", "$reponse = trim(($_POST[\"vu\"] ?? \"\"));", "$reponse = isset($_POST[\"vu\"]) ? trim($_POST[\"vu\"]) : \"\";", "$reponse = $_POST[\"vu\"] ?? \"\";\n$reponse = trim($reponse);"],
      faux: [
        { t: "$reponse = trim($_POST[\"vu\"]);", non: "Et si le champ manque ? Le fourneau proteste. Prévois un remplaçant." },
        { t: "$reponse = trim($_GET[\"vu\"] ?? \"\");", non: "Tu cherches dans l'adresse. Les réponses sont dans l'enveloppe : c'est l'autre tableau." },
        { t: "$reponse = $_POST[\"vu\"] ?? \"\";", non: "Il reste les espaces du bord." },
        { t: "$reponse = trim($_POST[\"vu\"]) ?? \"\";", non: "Trop tard : <code>trim</code> a déjà ouvert la feuille déchirée. Le remplaçant doit être à l'intérieur." },
        { t: "$reponse = trim($_POST[vu] ?? \"\");", non: "Le nom du champ est un texte : il lui faut ses guillemets." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Radis : « Oui. J'entends la Bête tous les soirs. »\nPersil : « Oui ! J'ai très peur d'elle. »\nLaurier : « »\nCumin : « Je l'entends surtout quand j'ai faim. »", requetes: ["POST nom=Radis&vu=  Oui. J'entends la Bête tous les soirs. ", "POST nom=Persil&vu=Oui ! J'ai très peur d'elle. ", "POST nom=Laurier", "POST nom=Cumin&vu= Je l'entends surtout quand j'ai faim."], dans: ["@", "echo $_POST[\"nom\"] . \" : « \" . $reponse . ($reponse === \"\" ? \"»\" : \" »\");"] },
      indices: [
        "Trois choses : le tableau des envois, le remplaçant, le nettoyage.",
        "Le remplaçant se met avec les deux points d'interrogation.",
        "Et <code>trim</code> entoure le tout."
      ],
      reussite: "Ils l'entendent tous. Ils en ont peur, tous. Aldegonde remue de plus en plus vite. Ses épaules tremblent. Impossible de dire si elle rit ou si elle pleure."
    }
  ],
  fin: "« Je l'entends surtout quand j'ai faim. » Tu relis la phrase trois fois. Elle a quelque chose. « Pauvres gens, dit Tison. Prisonniers avec un monstre, et bien élevés jusqu'au bout. » L'ogresse se mouche dans un torchon. Le torchon ne s'en remet pas.",
  acquis: "Tu sais recevoir un formulaire, et ne jamais supposer qu'il est rempli.",
  suite: "Tu comptes les enveloppes, pour ranger. Dix-huit, dix-neuf. Vingt. Il y a dix-neuf clients. La vingtième est pliée au carré, sans une tache. L'encre est violette. Pas une seule faute d'orthographe. Et à l'intérieur, quelque chose gratte."
};
