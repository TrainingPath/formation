/* Leçon 3 — « Le Col-qui-Gronde », épisode 3 : le point et le plus, == et ===, ce qui passe pour faux, la division entière.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Zéro grain de sel",
  decor: "cuisine",
  avant: "Trente couverts, puis vingt-neuf. Les bons tombent à sept heures, quand la montagne gronde, et les pièces d'or sont tièdes.",
  debut: "Vingt-huit bons ce soir. Vingt-sept soupes sont parties. Une seule attend : table 12, « avec 0 grain de sel ». Pour le fourneau, zéro et rien, c'est la même chose : il n'a pas bougé. Et la montagne gronde toujours. De la poussière tombe des poutres. « Vite, dit Aldegonde. Elle ne se taira pas comme ça. »",
  but: "Apprends au fourneau la différence entre zéro et rien.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Avant ça, un petit problème de quantité. Il y avait 28 bons, plus 2 en-cas pour Tison. Le fourneau a préparé 282 soupes. Elles sont partout, jusque dans l'évier.",
      demande: "Qu'affiche ce programme ?",
      montre: ["$bons = \"28\";", "echo $bons + 2;", "echo \" ou \";", "echo $bons . 2;"],
      reponses: ["30 ou 282"],
      faux: [
        { t: "282 ou 30", non: "C'est l'inverse : le plus additionne, le point colle." },
        { t: "282 ou 282", non: "Le plus veut des nombres : il transforme le texte « 28 » en 28." },
        { t: "30 ou 30", non: "Le point ne calcule jamais. Il pose le 2 juste derrière le 28." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Deux signes, deux métiers.",
        "Le plus additionne toujours, même quand on lui donne du texte.",
        "Le point colle toujours, même quand on lui donne des nombres."
      ],
      reussite: "Un point à la place d'un plus. « Je peux tout manger, si ça arrange », propose Tison. Il en est à la neuvième.",
      trouve: "Le plus additionne, le point colle."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Revenons au bon de la table 12. Tu demandes au fourneau si zéro et « faux » sont la même chose. Tu poses la question deux fois, avec un signe égal de différence.",
      demande: "Qu'affiche ce programme ? Deux lignes.",
      montre: ["$sel = 0;", "var_dump($sel == false);", "var_dump($sel === false);"],
      reponses: ["bool(true)\nbool(false)"],
      faux: [
        { t: "bool(true)\nbool(true)", non: "Avec trois signes, le type compte aussi. Zéro est un entier, <code>false</code> un booléen." },
        { t: "bool(false)\nbool(false)", non: "Avec deux signes, PHP convertit avant de comparer. Et zéro converti en booléen, ça donne…" },
        { t: "bool(false)\nbool(true)", non: "C'est l'inverse. Le plus sévère des deux, c'est celui qui a le plus de signes." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Deux signes : une comparaison souple. Trois : une comparaison stricte.",
        "La souple convertit d'abord. Zéro passe pour faux.",
        "La stricte regarde aussi le type : un entier n'est pas un booléen."
      ],
      reussite: "Voilà le coupable : deux petits signes au lieu de trois. Au loin, quelque chose craque. Une corniche de neige, espérons-le.",
      trouve: "<code>0 == false</code>, mais pas <code>0 === false</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Combien de clients le fourneau a-t-il ignorés comme ça ? Tison fouille la corbeille. Trois bons en ressortent : un tout blanc, un « 0 », et un qui dit simplement <em>false</em>.",
      demande: "Le fourneau jette ce qu'il juge faux. Qu'affiche ce programme ? Trois lignes.",
      montre: ["// vrai : le bon part à la corbeille", "var_dump(!\"\");", "var_dump(!\"0\");", "var_dump(!\"false\");"],
      reponses: ["bool(true)\nbool(true)\nbool(false)"],
      faux: [
        { t: "bool(true)\nbool(true)\nbool(true)", non: "Le mot <em>false</em> entre guillemets, c'est du texte. Un texte qui n'est pas vide passe pour vrai." },
        { t: "bool(true)\nbool(false)\nbool(true)", non: "Regarde bien les deux derniers : l'un des deux fait partie de la petite liste des faux. Pas celui qu'on croit." },
        { t: "bool(true)\nbool(false)\nbool(false)", non: "C'est le piège : le texte « 0 » passe lui aussi pour faux." },
        { t: "bool(false)\nbool(false)\nbool(true)", non: "Attention au point d'exclamation : il inverse chaque réponse." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Le point d'exclamation inverse : ce qui passe pour faux donne vrai.",
        "Deux textes seulement passent pour faux : le vide, et « 0 ».",
        "Tout autre texte passe pour vrai, même s'il dit le contraire."
      ],
      reussite: "Le bon « 0 » est de la table 12, d'hier. « Il a commandé deux soirs de suite, et il n'a pas osé se plaindre », souffle Aldegonde, bouleversée.",
      trouve: "Le texte « 0 » passe pour faux. Le texte « false », non."
    },
    {
      type: "toucher", code: true,
      recit: "Pendant ce temps, les assiettes sales s'empilent. On les descend par piles de 8, dans le petit monte-charge. Il y en a 28, et il faut le nombre de piles complètes.",
      demande: "Qu'est-ce qui donne le nombre de piles complètes ?",
      montre: ["$assiettes = 28;", "echo @;"],
      choix: [
        { t: "$assiettes / 8", non: "En PHP, la division est une vraie division : 3,5. Le monte-charge refuse les demi-piles." },
        { t: "$assiettes % 8", non: "Ça, c'est ce qui reste sur la table quand les piles sont descendues : quatre assiettes toutes seules." },
        { t: "intdiv($assiettes, 8)", oui: true },
        { t: "ceil($assiettes / 8)", non: "Ça compte aussi la pile qui n'est pas complète." }
      ],
      preuve: { lang: "php", sortie: "3" },
      indices: [
        "On ne veut pas de virgule.",
        "La division de PHP en donne une dès qu'il le faut.",
        "Il existe une fonction faite exprès pour la division entière."
      ],
      reussite: "Trois piles pleines. La montagne gronde si fort que la pile du dessus tinte. « Encore un peu de patience », dit l'ogresse au mur.",
      trouve: "<code>/</code> donne des virgules, <code>intdiv</code> non."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il ne reste que la vraie question. La table 12 a-t-elle vraiment écrit le nombre zéro ? Un bon oublié, un bon vide ou un bon raturé ne doivent pas répondre oui.",
      demande: "Range dans <code>$sansSel</code> la réponse à : est-ce que <code>$sel</code> vaut 0, et du bon type ?",
      reponses: ["$sansSel = $sel === 0;", "$sansSel = ($sel === 0);", "$sansSel = 0 === $sel;", "$sansSel = (0 === $sel);"],
      faux: [
        { t: "$sansSel = $sel == 0;", non: "Avec deux signes, un bon oublié passe pour zéro. C'est exactement ce qui nous a mis dans la soupe." },
        { t: "$sansSel = $sel = 0;", non: "Un seul signe : tu ne compares pas, tu ranges. Tout le monde se retrouve sans sel." },
        { t: "$sansSel === $sel === 0;", non: "Pour ranger la réponse dans <code>$sansSel</code>, un seul signe égal suffit. Pour comparer, trois." },
        { t: "$sansSel = $sel !== 0;", non: "Ça, c'est la question inverse : « est-ce différent de zéro ? »" },
        { t: "$sansSel = !$sel;", non: "Le point d'exclamation dit oui à tout ce qui passe pour faux : zéro, mais aussi rien du tout." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "0 grain : sans sel\nbon oublié : salé\nbon vide : salé\n3 grains : salé", dans: ["foreach ([[\"0 grain\", 0], [\"bon oublié\", false], [\"bon vide\", \"\"], [\"3 grains\", 3]] as [$quoi, $sel]) {", "@", "echo $quoi . \" : \" . ($sansSel ? \"sans sel\" : \"salé\") . \"\\n\"; }"] },
      indices: [
        "Un signe pour ranger la réponse, d'autres pour comparer.",
        "Pour distinguer zéro de rien, il faut la comparaison stricte.",
        "Le nom de la boîte, un signe égal, puis <code>$sel</code> et trois signes égal…"
      ],
      reussite: "Zéro grain, et zéro erreur. La vingt-huitième soupe passe sous le rideau. À l'instant même, la montagne se tait."
    }
  ],
  fin: "Le silence tombe si vite que Tison en a les oreilles qui sonnent. « Vous avez remarqué ? dit-il. Vingt-sept soupes, elle gronde. Vingt-huit, elle se tait. » Aldegonde récure une casserole qui est déjà propre. « Les montagnes, ça n'a pas d'heure, dit-elle. Passe-moi l'éponge. »",
  acquis: "Tu sais comparer sans te faire avoir par les conversions de PHP.",
  suite: "Tu ramasses les vingt-huit bons pour les ranger. Vingt-huit papiers, vingt-huit écritures : des rondes, des penchées, des minuscules. Et pourtant, en les posant côte à côte, quelque chose te gêne. Un mot. Le même mot, partout. Écrit de travers."
};
