/* Leçon 4 — « Le Col-qui-Gronde », épisode 4 : trim, strtolower, substr, explode, str_contains, et le piège de strpos.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "La même faute partout",
  decor: "cuisine",
  avant: "La montagne gronde à sept heures, et se tait quand le dernier plat est servi. Ce soir, il y a vingt-sept bons, et quelque chose cloche dans leur écriture.",
  debut: "Vingt-sept bons étalés sur la table, entre la farine et les oignons. Vingt-sept écritures différentes. L'une est ronde, l'autre pointue, la troisième tremble. Aldegonde les regarde comme des photos de famille. « Ils ont tous leur caractère », dit-elle. Tison plisse les yeux : « Ils ont surtout tous un truc bizarre. Au même endroit. »",
  but: "Trouve ce que les vingt-sept bons ont en commun.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le premier bon a reçu de la soupe. Des espaces partout, des majuscules au hasard : l'écriture de quelqu'un qui s'applique énormément.",
      demande: "Qu'affiche ce programme ?",
      montre: ["$bon = \"  Soupe D'ORTIES \";", "$propre = strtolower(trim($bon));", "echo $propre . \" : \" . strlen($propre);"],
      reponses: ["soupe d'orties : 14"],
      faux: [
        { t: "Soupe D'ORTIES : 14", non: "<code>trim</code> a fait son travail. Et <code>strtolower</code> ?" },
        { t: "soupe d'orties : 17", non: "Tu comptes le bon d'origine. Ici, on mesure <code>$propre</code>, sans les espaces du bord." },
        { t: "soupe d'orties : 13", non: "L'espace du milieu compte, et l'apostrophe aussi." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Deux fonctions l'une dans l'autre : celle de l'intérieur travaille la première.",
        "<code>trim</code> enlève les espaces des deux bords, <code>strtolower</code> met en minuscules.",
        "Compte ensuite chaque signe du résultat, espace et apostrophe compris."
      ],
      reussite: "Propre et lisible. « Il ne sait pas où mettre les majuscules, remarque Tison. Comme si on lui avait raconté comment on écrit, sans jamais lui montrer. »",
      trouve: "<code>trim</code> et <code>strtolower</code> : une saisie propre."
    },
    {
      type: "toucher", code: true,
      recit: "Deuxième bon : « Moi, un humin très ordinaire, voudrais une soupe. » Aldegonde sourit. Tison, lui, a posé la griffe sur le mot, et ne la lève plus.",
      demande: "Quelle expression découpe exactement ce mot-là ?",
      montre: ["$bon = \"Moi, un humin tout simple\";", "echo @;"],
      choix: [
        { t: "substr($bon, 8, 13)", non: "Le second nombre est une longueur, pas une fin : tu emportes la moitié de la phrase." },
        { t: "substr($bon, 9, 5)", non: "Les places se comptent à partir de 0 : tu arrives une lettre trop tard." },
        { t: "substr($bon, 8, 5)", oui: true },
        { t: "$bon[8]", non: "Entre crochets, on n'a qu'une seule lettre." }
      ],
      preuve: { lang: "php", sortie: "humin" },
      indices: [
        "Compte à partir de 0 : le M est à la place 0, la virgule à la place 3.",
        "Le mot commence juste après l'espace qui suit « un ».",
        "D'abord la place de départ, puis le nombre de lettres."
      ],
      reussite: "« Humin ». Pas « humain ». Une faute d'orthographe, ça arrive à tout le monde. Tison attrape le bon suivant.",
      trouve: "<code>substr(texte, départ, longueur)</code>, à partir de 0."
    },
    {
      type: "toucher", code: true,
      recit: "Troisième bon : il commence par « humin », justement. Pourtant, le fourneau jure que le mot n'y est pas. <code>strpos</code> l'a trouvé à la place 0. Et zéro, tu sais comment il le prend.",
      demande: "Quel test répond non, puisque le mot n'est pas absent ?",
      montre: ["$bon = \"humin fatigué cherche soupe\";", "$absent = @;", "var_dump($absent);"],
      choix: [
        { t: "strpos($bon, \"humin\") == false", non: "Zéro passe pour faux : le mot est là, tout au début, et tu le déclares absent." },
        { t: "strpos($bon, \"humin\") === false", oui: true },
        { t: "!strpos($bon, \"humin\")", non: "Le point d'exclamation change zéro en vrai : le mot du début devient invisible." },
        { t: "strpos(\"humin\", $bon) === false", non: "Tu cherches la phrase entière dans le petit mot. Elle n'y tient pas." }
      ],
      preuve: { lang: "php", sortie: "bool(false)" },
      indices: [
        "<code>strpos</code> rend une place, ou <code>false</code>.",
        "La place 0 est une vraie place. Il ne faut pas la confondre avec <code>false</code>.",
        "Trois signes égal, et le long texte en premier."
      ],
      reussite: "Trouvé, à la place 0. « Trois bons, trois « humin », compte Tison. Il en reste vingt-quatre. » Sa voix a un peu baissé.",
      trouve: "Après <code>strpos</code>, on compare avec <code>=== false</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Pour aller vite, Aldegonde a recopié trois bons sur une seule ligne, séparés par des tirets. Il faut les redécouper, puis les recoller proprement pour le registre.",
      demande: "Qu'affiche ce programme ?",
      montre: ["$ligne = \"cannelle-vinaigre-muscade\";", "$noms = explode(\"-\", $ligne);", "echo ucfirst($noms[1]) . \" / \" . implode(\", \", $noms);"],
      reponses: ["Vinaigre / cannelle, vinaigre, muscade"],
      faux: [
        { t: "Cannelle / cannelle, vinaigre, muscade", non: "Les cases se comptent à partir de 0. La case 1 est donc la deuxième." },
        { t: "Vinaigre / cannelle-vinaigre-muscade", non: "<code>implode</code> recolle avec ce qu'on lui donne : une virgule et une espace." },
        { t: "vinaigre / cannelle, vinaigre, muscade", non: "<code>ucfirst</code> met la première lettre en majuscule." },
        { t: "Vinaigre / Cannelle, Vinaigre, Muscade", non: "La majuscule n'est que sur le mot affiché. Dans le tableau, rien n'a changé." }
      ],
      preuve: { lang: "php" },
      indices: [
        "<code>explode</code> découpe à chaque tiret, et numérote les morceaux.",
        "Le premier morceau porte le numéro 0.",
        "<code>implode</code> fait l'inverse, avec le séparateur qu'on lui donne."
      ],
      reussite: "Madame Cannelle, Monsieur Vinaigre, le docteur Muscade. « Ils ont de si jolis noms », soupire l'ogresse, en rangeant ses bocaux.",
      trouve: "<code>explode</code> découpe, <code>implode</code> recolle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Vingt-sept bons à vérifier. Tu ne vas pas les lire un par un. Le fourneau s'en charge, si tu lui poses la bonne question, une fois pour toutes.",
      demande: "Range dans <code>$faute</code> la réponse à : est-ce que <code>$bon</code> contient le mot <code>humin</code> ?",
      reponses: ["$faute = str_contains($bon, \"humin\");", "$faute = (str_contains($bon, \"humin\"));", "$faute = strpos($bon, \"humin\") !== false;", "$faute = (strpos($bon, \"humin\") !== false);"],
      faux: [
        { t: "$faute = strpos($bon, \"humin\") != false;", non: "Encore lui ! Un bon qui commence par « humin » donne la place 0, et tu le perds." },
        { t: "$faute = str_contains(\"humin\", $bon);", non: "Dans l'autre sens : d'abord le long texte, ensuite ce qu'on y cherche." },
        { t: "$faute = str_starts_with($bon, \"humin\");", non: "Celle-là ne regarde que le début. La faute se promène." },
        { t: "$faute = strpos($bon, \"humin\");", non: "Tu ranges une place, pas une réponse. Et la place 0 passe pour non." },
        { t: "str_contains($bon, \"humin\");", non: "La réponse est bonne… et personne ne la garde. Range-la dans <code>$faute</code>." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Madame Cannelle : oui\nMonsieur Vinaigre : oui\nLe docteur Muscade : oui\nEn tout : 27 sur 27", dans: ["$combien = 0; $noms = [\"Madame Cannelle\", \"Monsieur Vinaigre\", \"Le docteur Muscade\"]; $debuts = [\"Moi, un humin\", \"humin affamé\", \"Bonsoir de la part d'un humin\"];", "for ($i = 0; $i < 28; $i++) { $faute = false; $bon = $i < 27 ? $debuts[$i % 3] : \"une humeur massacrante\";", "@", "if ($faute) $combien++; if ($i < 3) echo $noms[$i] . \" : \" . ($faute ? \"oui\" : \"non\") . \"\\n\"; }", "echo \"En tout : $combien sur 27\";"] },
      indices: [
        "PHP a une fonction dont le nom dit « le texte contient ».",
        "Elle commence par <code>str_</code>, et rend vrai ou faux.",
        "D'abord <code>$bon</code>, puis le mot cherché, entre guillemets."
      ],
      reussite: "Vingt-sept sur vingt-sept. Des rondes, des pointues, des tremblées. Et pas un seul client, dans toute la salle, qui sache écrire « humain »."
    }
  ],
  fin: "« Ils ont dû aller à la même école », dit Aldegonde, un peu trop vite. Elle ramasse les bons et les glisse dans la poche de son tablier, tous, avec précaution. « Ou alors, dit Tison, aucun d'eux n'a jamais vu un humain de sa vie. »",
  acquis: "Tu sais nettoyer un texte, le découper, et y chercher un mot sans tomber dans le piège du zéro.",
  suite: "Toc. Toc. Toc. Ça ne vient pas du passe-plat. Ça vient de la porte de la cuisine, celle qui donne sur la neige, celle où personne n'a frappé depuis des années. Aldegonde plonge derrière les sacs de farine. Il en dépasse beaucoup."
};
