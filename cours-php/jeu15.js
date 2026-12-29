/* Leçon 15 — « Le Col-qui-Gronde », épisode 15 : ajouter sans écraser, lire ligne par ligne, découper, JSON.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "La page arrachée",
  decor: "cellier",
  avant: "Un seul biscuit, dix-sept noms. Il n'y a qu'un client, qui mange pour tous les autres. Et Aldegonde n'a pas eu l'air surprise.",
  debut: "Le journal est au cellier, derrière les tonneaux de farine. Dix ans de soirées, une ligne par soir. Aldegonde a fini par lâcher la clé. « Ne l'abîme pas, a-t-elle dit. C'est tout ce que j'ai. » Tison descend devant, le ventre allumé, en répétant qu'il n'a pas peur des caves. Il a peur des caves.",
  but: "Retrouve dans le journal le premier soir de ce client-là.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "D'abord, la ligne de ce soir : seize couverts. Un faux mouvement, et dix ans de journal disparaissent d'un coup de plume.",
      demande: "Quelle instruction ajoute la ligne à la fin, sans toucher au reste ?",
      montre: ["@", "echo file_get_contents(\"journal.txt\");"],
      choix: [
        { t: "file_put_contents(\"journal.txt\", \"15/12;16\");", non: "Dix ans de soirées remplacés par une seule ligne. Sans l'option d'ajout, on écrase tout." },
        { t: "file_put_contents(\"journal.txt\", \"15/12;16\", FILE_APPEND);", oui: true },
        { t: "file_get_contents(\"journal.txt\", \"15/12;16\");", non: "<code>get</code>, c'est pour lire. Elle n'écrira jamais rien." },
        { t: "unlink(\"journal.txt\");", non: "Ça, c'est pour jeter le journal au feu. Aldegonde ne t'adresserait plus jamais la parole." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "13/12;18\n14/12;17\n15/12;16", dans: ["file_put_contents(\"journal.txt\", \"13/12;18\\n14/12;17\\n\");", "@"] },
      indices: [
        "Une fonction met dans un fichier, l'autre en sort le contenu.",
        "Par défaut, écrire, c'est remplacer.",
        "Une option, en troisième, dit d'ajouter à la fin."
      ],
      reussite: "Dix-huit, dix-sept, seize. La colonne descend comme un escalier. Tison tourne les pages à l'envers, vers le début.",
      trouve: "Sans <code>FILE_APPEND</code>, on écrase tout le fichier."
    },
    {
      type: "ordonner", code: true,
      recit: "Trois mille six cents lignes : le fourneau s'étouffe si on lui donne tout d'un coup. On ouvre le journal, et on le lit une ligne à la fois.",
      demande: "Remets la lecture dans l'ordre.",
      morceaux: ["$f = fopen(\"journal.txt\", \"r\");", "while (($ligne = fgets($f)) !== false) {", "    echo rtrim($ligne) . \" / \";", "}", "fclose($f);"],
      preuve: { lang: "php", sortie: "31/12/2016;30 / 02/01/2017;30 /", dans: ["file_put_contents(\"journal.txt\", \"31/12/2016;30\\n02/01/2017;30\\n\");", "@", "echo fclose_oubli($f);", "function fclose_oubli($f) { return is_resource($f) ? \"(resté ouvert)\" : \"\"; }"] },
      indices: [
        "On ouvre, on lit, on ferme.",
        "La boucle prend une ligne à chaque tour, jusqu'à la fin du fichier.",
        "On ne ferme qu'une fois la boucle terminée."
      ],
      reussite: "Le 31 décembre 2016. Puis le 2 janvier. Tison recule d'une page, avance d'une page. « Et le 1er janvier ? » Il n'en reste qu'un petit bord de papier. Quelqu'un l'a arraché.",
      trouve: "On ouvre avec <code>fopen</code>, on ferme avec <code>fclose</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le tout premier soir, alors. L'encre a pâli, mais les champs sont encore bien séparés, par des points-virgules.",
      demande: "Qu'affiche ce programme ?",
      montre: ["$ligne = \"31/12/2016;30;personne\";", "[$date, $mis, $venus] = explode(\";\", $ligne);", "echo \"$mis couverts mis, $venus\";"],
      reponses: ["30 couverts mis, personne"],
      faux: [
        { t: "31/12/2016 couverts mis, 30", non: "Les trois variables prennent les trois morceaux, dans l'ordre. La date est la première." },
        { t: "30 couverts mis, 30", non: "Le troisième morceau est après le deuxième point-virgule." }
      ],
      preuve: { lang: "php" },
      indices: [
        "<code>explode</code> fait trois morceaux.",
        "Les crochets les rangent dans trois variables, dans le même ordre.",
        "La date n'est pas affichée."
      ],
      reussite: "Trente couverts, et personne. Pour l'ouverture. Un soir de réveillon. Tison ne fait pas de blague. Il pose juste sa patte sur la ligne.",
      trouve: "Une ligne, un enregistrement ; <code>explode</code> sépare les champs."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Entre deux pages, une fiche plus récente, en JSON. Aldegonde a fait ses comptes, un jour, toute seule. Elle n'en a parlé à personne.",
      demande: "Qu'affiche ce programme ?",
      montre: ["$texte = '{\"clients\":1,\"soupes\":30}';", "$fiche = json_decode($texte, true);", "echo $fiche[\"soupes\"] / $fiche[\"clients\"];", "echo \" soupes par client\";"],
      reponses: ["30 soupes par client"],
      faux: [
        { t: "1 soupes par client", non: "Trente divisé par un. Le calcul est juste, c'est la réponse qui est étrange." },
        { t: "{\"clients\":1,\"soupes\":30} soupes par client", non: "<code>json_decode</code> a transformé le texte en tableau : on lit une case à la fois." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Avec <code>true</code>, <code>json_decode</code> rend un tableau associatif.",
        "Deux cases : <code>soupes</code> et <code>clients</code>.",
        "Trente, divisé par le nombre de clients."
      ],
      reussite: "« Clients : un. » C'est daté d'il y a neuf ans. Tison relit la date, puis le chiffre. « Elle le savait ? — Chut, dis-tu. Elle est en haut de l'escalier. »",
      trouve: "<code>json_decode(…, true)</code> rend un tableau associatif."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tout au fond, une boîte à biscuits, et dans la boîte, un fichier : <code>premier_soir.json</code>. Une seule fiche, pliée et dépliée mille fois.",
      demande: "Lis <code>premier_soir.json</code>, et range son contenu dans <code>$soir</code>, en tableau associatif.",
      reponses: ["$soir = json_decode(file_get_contents(\"premier_soir.json\"), true);", "$texte = file_get_contents(\"premier_soir.json\");\n$soir = json_decode($texte, true);", "$json = file_get_contents(\"premier_soir.json\");\n$soir = json_decode($json, true);", "$soir = json_decode(file_get_contents(\"premier_soir.json\"), true) ?? [];"],
      faux: [
        { t: "$soir = json_decode(\"premier_soir.json\", true);", non: "Tu décodes le nom du fichier. Il faut d'abord en lire le contenu." },
        { t: "$soir = file_get_contents(\"premier_soir.json\");", non: "C'est encore du texte. Il reste à le décoder." },
        { t: "$soir = json_decode(file_get_contents(\"premier_soir.json\"));", non: "Sans <code>true</code>, tu reçois un objet, et les crochets ne marchent pas." },
        { t: "$soir = json_encode(file_get_contents(\"premier_soir.json\"), true);", non: "<code>encode</code> fabrique du JSON. Toi, tu veux le relire." },
        { t: "$soir = file_get_contents(json_decode(\"premier_soir.json\", true));", non: "Dans l'autre sens : lire d'abord, décoder ensuite." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "date : 31 décembre 2016\ndix-huit heures : trente assiettes, personne\ndix-huit heures trente : toujours personne, j'ai un peu pleuré\ndix-huit heures cinquante-neuf : trente bons, d'un seul coup", dans: ["file_put_contents(\"premier_soir.json\", json_encode([\"date\" => \"31 décembre 2016\", \"dix-huit heures\" => \"trente assiettes, personne\", \"dix-huit heures trente\" => \"toujours personne, j'ai un peu pleuré\", \"dix-huit heures cinquante-neuf\" => \"trente bons, d'un seul coup\"]));", "@", "echo \"date : \" . $soir[\"date\"] . \"\\n\"; unset($soir[\"date\"]);", "foreach ($soir as $cle => $valeur) echo \"$cle : $valeur\\n\";"] },
      indices: [
        "Deux gestes : lire le fichier, puis décoder le texte.",
        "L'un entre dans les parenthèses de l'autre.",
        "Et n'oublie pas le second argument, celui qui demande un tableau."
      ],
      reussite: "Trente bons, d'un seul coup, une demi-heure après qu'elle a pleuré. Tison compte sur ses griffes. Ça fait dix ans dans seize jours."
    }
  ],
  fin: "Au fond de la boîte, elle a gardé les trente premiers bons. Tu en retournes un. Au dos, il y a une trace de suie : quelqu'un s'est appuyé là, sans faire attention. Cinq doigts. Au bout de chaque doigt, une griffe. Ta main entière tient dans le pouce.",
  acquis: "Tu sais garder des données d'un soir à l'autre, et les relire.",
  suite: "« Personne n'a le droit de regarder de l'autre côté, répète Tison. C'est la règle. — Personne, oui. » Tu regardes la boîte à biscuits. Elle est en fer-blanc. Il y a aussi un ressort de pendule, deux boutons, une petite clé. La règle ne dit rien des souris mécaniques."
};
