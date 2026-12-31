/* Leçon 5 — « Le Col-qui-Gronde », épisode 5 : if, elseif, match, ??, la syntaxe alternative.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "C'est écrit",
  decor: "cuisine",
  avant: "Vingt-sept bons, vingt-sept écritures, et partout la même faute : « humin ». Puis on a frappé à la porte de la cuisine.",
  debut: "Entre un homme mince comme un marque-page, avec un tampon à la ceinture. « Inspecteur Rogaton, Office des Auberges. » Il regarde la farine. La farine éternue. « Depuis dix ans, personne n'a vu un voyageur monter à ce col. Une auberge sans clients, ça se ferme. C'est écrit. » Sur le tampon, tu lis à l'envers : FERMÉ.",
  but: "Réponds aux règles de l'inspecteur avant qu'il sorte son tampon.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Il déroule son règlement et le pose devant le fourneau. Ce soir, il y a vingt-six couverts. « Nous allons voir ce que vous êtes », dit-il en croquant un biscuit sec.",
      demande: "Qu'affiche le règlement de l'inspecteur ?",
      montre: ["$clients = 26;", "if ($clients >= 1) {", "    echo \"Petite auberge\";", "} elseif ($clients >= 20) {", "    echo \"Grande auberge\";", "} else {", "    echo \"Ruine\";", "}"],
      reponses: ["Petite auberge"],
      faux: [
        { t: "Grande auberge", non: "26 dépasse bien 20… mais le premier test était déjà vrai, et les suivants ne sont même pas lus." },
        { t: "Petite aubergeGrande auberge", non: "Une seule branche s'exécute : la première qui dit vrai." },
        { t: "Ruine", non: "Le <code>else</code> ne sert que si rien d'autre n'est vrai." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Le fourneau pose les questions de haut en bas.",
        "Au premier oui, il s'arrête.",
        "26 est-il plus grand ou égal à 1 ?"
      ],
      reussite: "« Vos seuils sont à l'envers », fais-tu remarquer. L'inspecteur relit. Son oreille gauche rosit. « C'est écrit », répète-t-il, moins fort.",
      trouve: "Dans une cascade, la première condition vraie gagne."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Article 2 : le plan de table. Le docteur Muscade, table 4, se plaint d'un courant d'air. Pourtant, la table 4 est contre la cheminée. Tu vas voir ce qu'en pense le fourneau.",
      demande: "Où le fourneau place-t-il le docteur Muscade ?",
      montre: ["$table = \"4\";       // recopié du bon : du texte", "echo match($table) {", "    4 => \"près du feu\",", "    5, 6 => \"près de la fenêtre\",", "    default => \"près de la porte\"", "};"],
      reponses: ["près de la porte"],
      faux: [
        { t: "près du feu", non: "<code>match</code> compare avec trois signes égal. Le texte « 4 » n'est pas l'entier 4." },
        { t: "près de la fenêtre", non: "Cette branche est pour 5 ou 6. Regarde plutôt de quel type est <code>$table</code>." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Regarde les guillemets autour du 4.",
        "<code>match</code> est strict, comme <code>===</code>.",
        "Quand rien ne correspond, c'est la branche <code>default</code>."
      ],
      reussite: "Dix ans que le docteur Muscade mange dans un courant d'air, à cause de deux guillemets. Il n'a jamais rien dit. Il a juste écrit : « Un peu frais, mais charmant. »",
      trouve: "<code>match</code> compare avec <code>===</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Article 3 : la profession de chacun. Tu tries les bons à toute vitesse. Beaucoup n'ont rien écrit. Derrière les sacs, la farine te souffle : « Mets quelque chose d'ordinaire ! »",
      demande: "Que faut-il pour garder le métier s'il existe, et sinon écrire <code>humain</code> ?",
      montre: ["echo \"$nom : \" . (@);"],
      choix: [
        { t: "$metier == \"humain\"", non: "Ça pose une question, et ça affiche la réponse. L'inspecteur veut un métier." },
        { t: "\"humain\" ?? $metier", non: "À l'envers : « humain » existe toujours, donc tout le monde l'est. Même le boulanger." },
        { t: "$metier ?? \"humain\"", oui: true },
        { t: "isset($metier) ?? \"humain\"", non: "<code>isset</code> répond toujours quelque chose, vrai ou faux : le remplaçant ne sert jamais." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Cannelle : boulangère\nVinaigre : humain", dans: ["foreach ([[\"Cannelle\", \"boulangère\"], [\"Vinaigre\", null]] as [$nom, $metier]) {", "@", "echo \"\\n\"; }"] },
      indices: [
        "PHP a un signe pour dire « ceci, ou sinon cela ».",
        "Deux points d'interrogation. À gauche, ce qu'on espère.",
        "À droite, le remplaçant, si la variable n'existe pas."
      ],
      reussite: "« Humain, humain, humain, humain, lit l'inspecteur. C'est un métier, ça ? — Par ici, oui », dit Tison, depuis le foyer.",
      trouve: "<code>$a ?? \"b\"</code> : <code>$a</code>, ou à défaut « b »."
    },
    {
      type: "ordonner", code: true,
      recit: "Article 4 : l'écriteau de la porte. Il doit changer tout seul, selon le nombre de clients. Un peu de PHP, un peu de HTML, tissés ensemble.",
      demande: "Remets l'écriteau dans l'ordre : Ouvert s'il y a des clients, sinon Fermé.",
      morceaux: ["<?php if ($clients > 0): ?>", "    <p>Ouvert</p>", "<?php else: ?>", "    <p>Fermé</p>", "<?php endif; ?>"],
      preuve: { lang: "php", sortie: "26 clients :\n    <p>Ouvert</p>\n0 clients :\n    <p>Fermé</p>", dans: ["<?php foreach ([26, 0] as $clients): ?>", "<?= $clients ?> clients :", "@", "<?php endforeach; ?>"] },
      indices: [
        "La question d'abord, <code>endif</code> tout à la fin.",
        "Juste après la question, ce qu'on montre quand la réponse est oui.",
        "<code>else</code> sépare les deux écriteaux."
      ],
      reussite: "L'écriteau tourne sur son clou : OUVERT. L'inspecteur le pousse du doigt. L'écriteau se remet en place, tout seul, avec un petit bruit satisfait.",
      trouve: "<code>if (…): … else: … endif;</code> pour tisser du HTML."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Bien, dit Rogaton. Voici ma vraie règle. Elle est courte. Écrivez-la vous-même, et on la gravera au-dessus de la porte. » Il a déjà la main sur son tampon.",
      demande: "Affiche <code>Ouverte</code> si <code>$clients</code> vaut au moins 1, sinon <code>Fermée</code>.",
      reponses: ["if ($clients >= 1) {\n    echo \"Ouverte\";\n} else {\n    echo \"Fermée\";\n}", "if ($clients > 0) {\n    echo \"Ouverte\";\n} else {\n    echo \"Fermée\";\n}", "echo ($clients >= 1) ? \"Ouverte\" : \"Fermée\";", "echo ($clients > 0) ? \"Ouverte\" : \"Fermée\";", "echo $clients >= 1 ? \"Ouverte\" : \"Fermée\";", "echo $clients > 0 ? \"Ouverte\" : \"Fermée\";", "if ($clients >= 1) echo \"Ouverte\"; else echo \"Fermée\";", "if ($clients < 1) {\n    echo \"Fermée\";\n} else {\n    echo \"Ouverte\";\n}"],
      faux: [
        { t: "if ($clients > 1) {\n    echo \"Ouverte\";\n} else {\n    echo \"Fermée\";\n}", non: "Et s'il ne reste qu'un seul client ? Tu fermes la porte devant lui." },
        { t: "if ($clients = 1) {\n    echo \"Ouverte\";\n} else {\n    echo \"Fermée\";\n}", non: "Un seul signe : tu ranges 1 dans <code>$clients</code>, et l'auberge n'est jamais fermée. Joli, mais c'est tricher." },
        { t: "if $clients >= 1 {\n    echo \"Ouverte\";\n} else {\n    echo \"Fermée\";\n}", non: "La question se met entre parenthèses." },
        { t: "if ($clients >= 1) {\n    echo \"Ouverte\";\n}", non: "Et sinon ? L'inspecteur attend sa seconde moitié." },
        { t: "if ($clients >= 1) {\n    echo \"Ouverte\";\n} else ($clients < 1) {\n    echo \"Fermée\";\n}", non: "Un <code>else</code> ne pose pas de question : il prend tout ce qui reste." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "26 clients : Ouverte\n1 client : Ouverte\n0 client : Fermée", dans: ["foreach ([26, 1, 0] as $clients) { echo $clients . \" client\" . ($clients > 1 ? \"s\" : \"\") . \" : \";", "@", "echo \"\\n\"; }"] },
      indices: [
        "Une question, deux réponses possibles.",
        "« Au moins 1 » : 1 compris.",
        "<code>if (…) { … } else { … }</code>, avec un <code>echo</code> dans chaque bloc."
      ],
      reussite: "Vingt-six, ouverte. Un, ouverte. Zéro, fermée. L'inspecteur range son tampon à regret. « Très bien. Alors je compterai. »"
    }
  ],
  fin: "« Le 31 décembre, à minuit, je serai dans la salle, dit Rogaton. S'il y a un client, un seul, je m'en vais. S'il n'y en a pas… » Il tapote le tampon. Personne ne lui propose de soupe. Il attend un peu, comme s'il y pensait, puis ressort dans la neige.",
  acquis: "Tu sais faire choisir le fourneau : une cascade, un <code>match</code>, une valeur de secours.",
  suite: "Trente, vingt-neuf, vingt-huit, vingt-sept, vingt-six. Tison compte sur ses griffes. Il recommence. Puis il s'arrête, une griffe en l'air. « Dites. Le 31. Ça fera combien, le 31 ? »"
};
