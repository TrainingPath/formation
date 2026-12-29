/* Leçon 19 — « Le Registre », épisode 19 : tout ou rien.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "Tout ou rien",
  decor: "ciel",
  avant: "Le nom de la grande sœur a huit lettres, et plus aucune trace écrite. Pour tenir jusqu'à l'aube, il faut ramener les cent dragons du refuge.",
  debut: "La porte du refuge s'ouvre sur cent paires d'yeux. « On rentre à la maison », leur dit Tison, et sa voix déraille. Pour un dragon du registre, déménager, c'est quitter une table et s'inscrire dans une autre. Deux gestes. Et entre les deux, un instant minuscule où il n'est plus nulle part.",
  but: "Ramène tous les dragons à la tour, sans en perdre un seul en route.",
  base: `
    CREATE TABLE REFUGE (idDragon INT PRIMARY KEY, nom TEXT);
    INSERT INTO REFUGE VALUES (1, 'Fumerolle'), (2, 'Mordorée'), (3, 'Petit-Tonnerre'), (4, 'Sans-Souci');
    CREATE TABLE TOUR (idDragon INT PRIMARY KEY, nom TEXT);
    INSERT INTO TOUR VALUES (13, 'Cendrelune');`,
  etapes: [
    {
      type: "toucher",
      recit: "Premier essai, quatre dragons. En plein vol, une rafale de phalènes coupe les ordres en deux. Quand la neige retombe, tu comptes les museaux, au refuge et à la tour. Il en manque un.",
      demande: "Touche le dragon qui n'est plus nulle part.",
      titre: "Après la rafale", colonnes: ["dragon", "dans REFUGE", "dans TOUR"],
      choix: [
        { t: ["Fumerolle", "oui", "non"], non: "Elle n'est même pas partie. Elle se cache derrière Isaure." },
        { t: ["Mordorée", "non", "oui"], non: "Bien arrivée ! Ses deux ordres sont passés avant la rafale." },
        { t: ["Petit-Tonnerre", "non", "non"], oui: true },
        { t: ["Sans-Souci", "oui", "non"], non: "Il dort encore au refuge. Il n'a rien remarqué du tout." }
      ],
      indices: [
        "Un voyage, c'est quitter REFUGE, puis entrer dans TOUR.",
        "Cherche celui qui a fait le premier geste, mais pas le second.",
        "Deux « non » sur la même ligne."
      ],
      reussite: "Petit-Tonnerre ! Effacé d'un côté, pas encore inscrit de l'autre. Tison fonce dans la tempête et le ramène par la queue, de justesse. « Plus jamais ça », halète-t-il.",
      trouve: "Un voyage, ce sont deux ordres. S'il s'arrête entre les deux, le dragon est perdu."
    },
    {
      type: "requete",
      recit: "Isaure réfléchit à toute vitesse. « Il faut que les deux ordres n'en fassent plus qu'un. Tout, ou rien du tout. » Fumerolle s'avance la première, les ailes tremblantes.",
      demande: "Dans une transaction que tu valides : supprime le dragon 1 de <code>REFUGE</code>, puis ajoute 'Fumerolle' dans <code>TOUR</code>, avec ce même numéro.",
      tables: "REFUGE (idDragon, nom), TOUR (idDragon, nom)",
      solution: "START TRANSACTION;\nDELETE FROM REFUGE WHERE idDragon = 1;\nINSERT INTO TOUR (idDragon, nom) VALUES (1, 'Fumerolle');\nCOMMIT;",
      exige: { motif: "\\b(begin|start\\s+transaction)\\b", non: "Fumerolle est arrivée… mais ses deux ordres sont partis séparément, sans filet. Une rafale entre les deux, et elle disparaissait. Ouvre d'abord une transaction." },
      ensuite: { titre: "La rafale", ordres: [{ nom: "les phalènes défont tout ce qui n'est pas validé", t: "ROLLBACK;" }] },
      voir: "SELECT 'REFUGE' AS lieu, nom FROM REFUGE UNION ALL SELECT 'TOUR', nom FROM TOUR;",
      attendu: { colonnes: ["lieu", "nom"], lignes: [["REFUGE", "Mordorée"], ["REFUGE", "Petit-Tonnerre"], ["REFUGE", "Sans-Souci"], ["TOUR", "Cendrelune"], ["TOUR", "Fumerolle"]] },
      faux: [
        { t: "START TRANSACTION; DELETE FROM REFUGE WHERE idDragon = 1; INSERT INTO TOUR (idDragon, nom) VALUES (1, 'Fumerolle');", non: "La rafale a tout défait : Fumerolle est de retour au refuge, très surprise. Il manque le mot qui valide." },
        { t: "START TRANSACTION; DELETE FROM REFUGE WHERE idDragon = 1; COMMIT;", non: "Fumerolle n'est plus nulle part, et c'est validé ! Il fallait aussi l'inscrire à la tour, dans la même transaction." },
        { t: "DELETE FROM REFUGE WHERE idDragon = 1; INSERT INTO TOUR (idDragon, nom) VALUES (1, 'Fumerolle');" },
        { t: "START TRANSACTION; DELETE FROM REFUGE; INSERT INTO TOUR (idDragon, nom) VALUES (1, 'Fumerolle'); COMMIT;", non: "Fumerolle est arrivée, et le refuge est vide : tu as effacé les trois autres. Encore ce <code>WHERE</code>." }
      ],
      indices: [
        "Quatre lignes : ouvrir, supprimer, ajouter, valider.",
        "On ouvre avec <code>START TRANSACTION</code>. Chaque ligne finit par un point-virgule.",
        "Le mot qui valide pour de bon : <code>COMMIT</code>."
      ],
      reussite: "La rafale frappe, et ne défait rien : c'était validé. Fumerolle se pose à la tour, éternue une étincelle, et réclame à manger. Elle va très bien.",
      trouve: "Entre <code>START TRANSACTION</code> et <code>COMMIT</code>, tout passe, ou rien ne passe."
    },
    {
      type: "requete",
      recit: "« Laissez-moi aider ! » crie Fulgence dans son coquillage. Trop tard. Il a ouvert une transaction, et lancé <code>DELETE FROM REFUGE;</code> Sans condition. La caverne devient silencieuse. Les nids sont vides.",
      demande: "Il n'a encore rien validé. Écris l'ordre, d'un seul mot, qui défait tout.",
      tables: "REFUGE (idDragon, nom)",
      base: "BEGIN; DELETE FROM REFUGE;",
      solution: "ROLLBACK;",
      ensuite: { titre: "Une seconde plus tard", ordres: [{ nom: "Fulgence appuie sur « valider »", t: "COMMIT;" }] },
      voir: "SELECT idDragon, nom FROM REFUGE;",
      attendu: { colonnes: ["idDragon", "nom"], lignes: [[1, "Fumerolle"], [2, "Mordorée"], [3, "Petit-Tonnerre"], [4, "Sans-Souci"]] },
      faux: [
        { t: "COMMIT;", non: "Validé. Définitif. Les nids resteront vides pour toujours… Isaure a cessé de respirer. Recommence, vite : c'était l'autre mot." },
        { t: "INSERT INTO REFUGE VALUES (1, 'Fumerolle');", non: "Un seul dragon est revenu. Tu ne vas pas tous les réécrire de mémoire : c'est comme ça qu'on oublie quelqu'un." }
      ],
      indices: [
        "La transaction est encore ouverte : rien n'est définitif.",
        "Une transaction se termine de deux façons. L'une valide, l'autre annule.",
        "« Revenir en arrière », en anglais : <code>ROLL…</code>"
      ],
      reussite: "Les nids se remplissent d'un coup. Les dragons clignent des yeux, sans rien comprendre. Isaure, elle, s'est assise dans la neige. « Un mot, dit-elle. Si j'avais connu ce mot-là. »",
      trouve: "<code>ROLLBACK</code> défait tout ce qui n'est pas encore validé."
    },
    {
      type: "requete",
      recit: "Dernier voyage. Cent dragons sur la neige, les ailes ouvertes. À la tour, Philomène a préparé cent places, pas une de plus. Le nombre de dragons et le nombre de places doivent changer ensemble.",
      demande: "En une transaction validée : fais passer les dragons du lieu 'refuge' au lieu 'tour', et retire 100 aux places libres de la tour.",
      tables: "DRAGON (idDragon, lieu), NID (lieu, libres)",
      base: `CREATE TABLE DRAGON (idDragon INT PRIMARY KEY, lieu TEXT);
        INSERT INTO DRAGON WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 108) SELECT i, CASE WHEN i <= 100 THEN 'refuge' ELSE 'tour' END FROM n;
        CREATE TABLE NID (lieu TEXT, libres INT);
        INSERT INTO NID VALUES ('tour', 100), ('refuge', 0);`,
      solution: "START TRANSACTION;\nUPDATE DRAGON SET lieu = 'tour' WHERE lieu = 'refuge';\nUPDATE NID SET libres = libres - 100 WHERE lieu = 'tour';\nCOMMIT;",
      exige: { motif: "\\b(begin|start\\s+transaction)\\b", non: "Tout le monde est arrivé, mais sans filet : une rafale entre tes deux ordres, et cent dragons tournaient sans place au-dessus de la tour. Ouvre une transaction." },
      ensuite: { titre: "La rafale", ordres: [{ nom: "les phalènes défont tout ce qui n'est pas validé", t: "ROLLBACK;" }] },
      voir: "SELECT lieu, (SELECT COUNT(*) FROM DRAGON d WHERE d.lieu = n.lieu) AS dragons, libres AS places_libres FROM NID n;",
      attendu: { colonnes: ["lieu", "dragons", "places_libres"], lignes: [["tour", 108, 0], ["refuge", 0, 0]] },
      faux: [
        { t: "START TRANSACTION; UPDATE DRAGON SET lieu = 'tour' WHERE lieu = 'refuge'; UPDATE NID SET libres = libres - 100 WHERE lieu = 'tour';", non: "La rafale a tout défait. Cent dragons se retrouvent dans la neige, assis, vexés. Il manque le mot qui valide." },
        { t: "START TRANSACTION; UPDATE DRAGON SET lieu = 'tour' WHERE lieu = 'refuge'; COMMIT;", non: "Cent dragons sont arrivés, et cent places sont encore marquées libres. Philomène en attend cent de plus, et panique." },
        { t: "START TRANSACTION; UPDATE DRAGON SET lieu = 'tour' WHERE lieu = 'refuge'; UPDATE NID SET libres = libres - 100; COMMIT;", non: "Le refuge a maintenant moins cent places. Même Eudoxie n'a jamais vu ça. Le deuxième ordre a besoin de sa condition." },
        { t: "UPDATE DRAGON SET lieu = 'tour' WHERE lieu = 'refuge'; UPDATE NID SET libres = libres - 100 WHERE lieu = 'tour';" }
      ],
      indices: [
        "Ouvrir, modifier une table, modifier l'autre, valider.",
        "Déménager, ici, c'est changer la colonne <code>lieu</code>. Un <code>UPDATE</code> par table.",
        "Pour les places, pars de la valeur actuelle : <code>libres - 100</code>. Et une condition à chaque fois."
      ],
      reussite: "Cent ombres passent devant la lune, d'un seul battement d'ailes. La rafale arrive, frappe, et ne défait rien. C'est validé. Pas un dragon ne manque."
    }
  ],
  fin: "Sur les remparts, cent huit dragons se mettent à fumer. Une fumée épaisse, tiède, qui sent la cannelle et le charbon. Tout autour, le blanc recule, tourbillonne, cherche une brèche. Au premier rang, Tison fume plus fort que les autres. Il n'essaie même plus de cacher qu'il a peur.",
  acquis: "Tu sais grouper des ordres en une transaction, la valider, ou tout annuler.",
  suite: "La fumée tiendra une heure. Peut-être moins. « Alors, demande Isaure, qui se souvient de quoi ? » Un à un, les dragons ferment les yeux. Chacun n'a gardé d'elle qu'une miette, une seule lettre. Il va falloir fouiller tout le registre, et te servir de tout ce que tu sais."
};
