/* Leçon 31 — « Le Col-qui-Gronde », épisode 31, le dernier : fonctions, tableaux, constantes, redirection, contrat, return.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Trente couverts",
  decor: "couverts3",
  avant: "Il a signé de son vrai nom, Borborygme, et dépensé ses deux dernières pièces. Ce soir, l'inspecteur vient compter les clients.",
  debut: "31 décembre. Rogaton s'est assis dans la salle vide, sa montre dans une main, son tampon dans l'autre. « Un client, un seul, et je m'en vais. » Aldegonde a mis trente couverts. 18 h 59. Rien. 19 heures. Pas un bon. Et soudain, dehors, tout contre la grande porte, quelque chose gronde.",
  but: "Ramène-le à table avant minuit.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« C'est lui, souffle Tison. Il est là, dans la neige. Il n'ose pas : il n'a plus de quoi payer. » Dans la salle, l'inspecteur fait tourner sa règle une dernière fois.",
      demande: "Qu'affiche ce programme ?",
      montre: ["function verdict(int $clients): string {", "    return $clients === 0 ? \"FERMÉ\" : \"OUVERT\";", "}", "$salle = [];", "echo verdict(count($salle));", "$salle[] = \"quelqu'un\";", "echo \", \" . verdict(count($salle));"],
      reponses: ["FERMÉ, OUVERT"],
      faux: [
        { t: "OUVERT, OUVERT", non: "Une salle vide compte zéro client. Et zéro, avec trois signes égal, c'est zéro." },
        { t: "FERMÉ, FERMÉ", non: "Entre les deux, quelqu'un est entré : des crochets vides ajoutent une case." },
        { t: "OUVERT, FERMÉ", non: "C'est l'inverse. La fonction rend FERMÉ quand il n'y a personne." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Combien de cases dans un tableau vide ?",
        "<code>verdict(0)</code> rend le premier texte.",
        "Ensuite, on ajoute une case, et on recommence."
      ],
      reussite: "Un seul. Il n'en faut qu'un. Il est à six pas, de l'autre côté du bois, avec de la neige jusqu'au ventre. Et il a honte.",
      trouve: "Zéro ferme tout. Un seul suffit."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Deux pièces le plat, c'est gravé », dit Aldegonde. Une constante ne change pas. Puis elle regarde les tonneaux qu'il a refusé de reprendre. Elle compte. Elle recompte. Elle se met à sourire.",
      demande: "Qu'affiche ce programme ?",
      montre: ["const PRIX = 2;", "$tonneaux = 218250;", "$soiree = 30 * PRIX;", "echo intdiv($tonneaux, $soiree) . \" soirs payés d'avance\";"],
      reponses: ["3637 soirs payés d'avance"],
      faux: [
        { t: "3637.5 soirs payés d'avance", non: "<code>intdiv</code> jette ce qui suit la virgule. On ne dîne pas un demi-soir." },
        { t: "7275 soirs payés d'avance", non: "Trente soupes, à deux pièces chacune : une soirée coûte soixante pièces." },
        { t: "109125 soirs payés d'avance", non: "Ça, c'est le nombre de soupes. Il en mange trente par soir." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Une soirée : trente fois deux.",
        "218 250 divisé par 60.",
        "Et on ne garde que la partie entière."
      ],
      reussite: "Dix ans. Tout l'or est encore là : il a payé dix ans de dîners d'avance. Et il attend dehors, le ventre vide, parce qu'il croit qu'il doit partir.",
      trouve: "Il n'a pas de dette. Il a dix ans d'avance."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Il faut aller le chercher », dit Tison. C'est elle qu'on regarde. En dix ans, elle n'a jamais passé cette porte. « Envoie-moi, demande-t-elle au fourneau. Et arrête tout derrière. Sinon, je fais demi-tour. »",
      demande: "Redirige vers <code>salle.php</code>, puis arrête le script.",
      montre: ["@", "echo \"Aldegonde reste en cuisine\";"],
      reponses: ["header(\"Location: salle.php\");\nexit;", "header(\"Location: salle.php\");\nexit();", "header(\"Location: salle.php\");\ndie();", "header(\"Location: salle.php\");\ndie;"],
      faux: [
        { t: "header(\"Location: salle.php\");", non: "La porte est grande ouverte, et elle est toujours dans sa cuisine. Il faut arrêter derrière." },
        { t: "exit;\nheader(\"Location: salle.php\");", non: "Tu arrêtes tout avant de lui avoir montré la porte." },
        { t: "header(\"salle.php\");\nexit;", non: "Le navigateur ne comprend pas ce qu'on lui veut. Il manque le mot qui dit : va là." },
        { t: "echo \"Location: salle.php\";\nexit;", non: "Tu lui lis l'adresse à voix haute. Il faut l'y envoyer, dans un en-tête." }
      ],
      preuve: { lang: "php", sortie: "→ salle.php", requetes: ["GET"] },
      indices: [
        "Le portier du biscuit faisait exactement cela.",
        "Un en-tête qui commence par <code>Location</code>, avec deux-points et l'adresse.",
        "Et sur la ligne suivante, un seul mot, qui veut dire « sortie »."
      ],
      reussite: "Elle pose sa louche. Elle ôte son tablier, le remet, l'ôte. Elle baisse la tête, et elle passe la porte. Dans la cuisine, pour la première fois, il n'y a plus personne.",
      trouve: "<code>exit</code>, en anglais, veut dire « sortie »."
    },
    {
      type: "toucher", code: true,
      recit: "Elle a ouvert la grande porte. Quelqu'un d'immense s'est essuyé les pieds, longtemps. « Un dragon n'est pas un client, dit Rogaton. C'est écrit. — Sur notre porte, dit Tison, c'est écrit autrement. »",
      demande: "Quel test reconnaît ceux qui ont signé la planche de la porte ?",
      montre: ["foreach ($salle as $x) {", "    if (@) { echo $x->nom . \" : client. \"; }", "}"],
      choix: [
        { t: "$x instanceof Humain", non: "Celui que tu trouves ainsi, c'est Rogaton. Et lui n'a rien commandé." },
        { t: "$x !== null", non: "Tu comptes tout le monde, même Rogaton. Or il n'a jamais dit merci à personne." },
        { t: "$x instanceof Convive", oui: true },
        { t: "$x === \"merci\"", non: "Celui qui le dit n'est pas égal au mot. C'est ce qu'il a promis qui compte." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Borborygme : client.", dans: ["interface Convive { public function direMerci(): string; } class Humain { public string $nom = \"Rogaton\"; } class Dragon implements Convive { public string $nom = \"Borborygme\"; public function direMerci(): string { return \"Merci\"; } }", "$salle = [new Humain(), new Dragon()];", "@"] },
      indices: [
        "Que disait la planche ? Pas ce qu'on est. Ce qu'on sait faire.",
        "C'était un contrat, avec une seule promesse.",
        "Souviens-toi du nom de l'interface."
      ],
      reussite: "« Un client », compte Miette. « Zéro, dit Rogaton. Votre planche n'est pas le règlement. » Il ouvre son encrier. En bas, au clocher de la vallée, minuit commence à sonner.",
      trouve: "Un convive, c'est quelqu'un qui sait dire merci."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Article 1, lit Rogaton, le tampon levé. Est une auberge toute maison où l'on <em>passe</em>. — Mais lui, dit Aldegonde, il ne passe pas. Il revient. » Le tampon s'arrête en l'air. « Ce n'est pas prévu. Écrivez-le. »",
      demande: "Écris la fonction <code>enseigne</code> : elle reçoit <code>$retours</code>. Si <code>$retours</code> est plus grand que 0, elle rend <code>maison</code>. Sinon, <code>auberge</code>.",
      reponses: ["function enseigne($retours) {\n    if ($retours > 0) {\n        return \"maison\";\n    }\n    return \"auberge\";\n}", "function enseigne(int $retours): string {\n    if ($retours > 0) {\n        return \"maison\";\n    }\n    return \"auberge\";\n}", "function enseigne($retours) {\n    if ($retours > 0) {\n        return \"maison\";\n    } else {\n        return \"auberge\";\n    }\n}", "function enseigne(int $retours): string {\n    if ($retours > 0) {\n        return \"maison\";\n    } else {\n        return \"auberge\";\n    }\n}", "function enseigne($retours) {\n    return $retours > 0 ? \"maison\" : \"auberge\";\n}", "function enseigne(int $retours): string {\n    return $retours > 0 ? \"maison\" : \"auberge\";\n}", "function enseigne($retours) {\n    return ($retours > 0) ? \"maison\" : \"auberge\";\n}", "function enseigne(int $retours): string {\n    return ($retours > 0) ? \"maison\" : \"auberge\";\n}"],
      faux: [
        { t: "function enseigne($retours) {\n    if ($retours > 0) {\n        echo \"maison\";\n    } else {\n        echo \"auberge\";\n    }\n}", non: "Tu le cries, mais l'inspecteur tend la main : il veut qu'on le lui rende. Il manque le mot qui rend." },
        { t: "function enseigne($retours) {\n    if ($retours > 0) {\n        return \"auberge\";\n    }\n    return \"maison\";\n}", non: "C'est l'inverse. Là où l'on revient, c'est…" },
        { t: "function enseigne($retours) {\n    if ($retours >= 0) {\n        return \"maison\";\n    }\n    return \"auberge\";\n}", non: "Zéro retour, ce n'est pas encore revenir." },
        { t: "function enseigne() {\n    if ($retours > 0) {\n        return \"maison\";\n    }\n    return \"auberge\";\n}", non: "La fonction ne voit que ce qu'on lui donne. Et on ne lui a rien donné." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Quelqu'un passe une fois : auberge\nQuelqu'un revient 3652 fois : maison", dans: ["@", "echo \"Quelqu'un passe une fois : \" . enseigne(0) . \"\\nQuelqu'un revient 3652 fois : \" . enseigne(3652);"] },
      indices: [
        "Une fonction, un paramètre, une question.",
        "Chaque réponse est rendue avec le même mot.",
        "<code>if ($retours > 0) { return …; }</code>, puis l'autre cas."
      ],
      reussite: "« Maison », lit Rogaton. Il feuillette son règlement, dans un sens, puis dans l'autre. Cent douze articles pour fermer une auberge. Pas un seul pour fermer une maison."
    }
  ],
  decorFin: "passeplat",
  fin: "Le tampon redescend, sans avoir servi. Et dans le silence, un ventre gronde. Ce n'est pas celui du dragon. L'inspecteur devient cramoisi. « On ne m'a jamais proposé de… », commence-t-il. Aldegonde pose une assiette devant lui. « Il me restait vingt-neuf couverts. » Il prend la cuillère. Et, tout bas, il dit merci.",
  acquis: "Tu sais écrire du PHP, du premier <code>echo</code> à une application entière. Et tu sais que <code>return</code>, en anglais, veut dire « revenir ».",
  suite: "On a décroché le rideau : il fait une belle nappe. La montagne se tait. Dans la vallée, quelqu'un lève la tête, écoute, et prend son manteau. « Et demain ? » demande Aldegonde. Borborygme a de la soupe sur le menton. « Demain, dit-il, je reviens. »"
};
