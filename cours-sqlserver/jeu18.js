/* Leçon 18 — « Où tombe la fièvre », épisode 18 : les tables deleted et inserted d'un déclencheur, DISABLE TRIGGER, et un déclencheur à soi.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "J'ai choisi où",
  decor: "fievre-mecanique",
  decorFin: "fievre-tison",
  moteur: "sqlserver",
  avant: "Pépite a refusé de guérir : « C'est à lui que je la donne ? Rends-la-moi. » Et la formule sait maintenant dire « pas sur lui ». Reste à trouver ce qui, depuis cent ans, envoie toutes les fièvres au lit 0.",
  base: "CREATE TABLE PATIENT (idPatient INT PRIMARY KEY, nom NVARCHAR(40), lit INT, fievre INT NOT NULL);\nINSERT INTO PATIENT VALUES (1, NULL, 0, 32792), (10961, N'Brisquard', 1, 0), (10994, N'Pépite', 7, 8), (11004, N'Bergamote', 5, 0), (11006, N'Μέλι', 8, 0);\nCREATE TABLE BOCAL (degres INT NOT NULL);",
  debut: "Tu la trouves à deux heures du matin, sous la table des patients, comme un piège à souris. C'est un déclencheur. Personne ne l'appelle jamais : il part tout seul, chaque fois qu'une fièvre change. Le métal est usé, mais bien huilé. Et dedans, il y a une phrase, écrite à la main.",
  but: "Comprends la mécanique, et arrête-la.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Il travaille avec deux tables qu'on ne voit que chez lui : <code>deleted</code>, les lignes d'avant, et <code>inserted</code>, les lignes d'après. Un seul morceau est effacé, à force de servir.",
      demande: "Que faut-il additionner, pour savoir ce qui vient de <em>tomber</em> ?",
      montre: ["CREATE TRIGGER trg_Fievre ON PATIENT", "AFTER UPDATE AS", "BEGIN", "  -- Elle va toujours quelque part.", "  -- J'ai choisi où. Λύχνος", "  UPDATE PATIENT SET fievre = fievre +", "    (SELECT SUM(@)", "     FROM deleted AS d", "     INNER JOIN inserted AS i", "       ON i.idPatient = d.idPatient)", "  WHERE nom IS NULL;", "END;"],
      choix: [
        { t: "i.fievre - d.fievre", non: "À l'envers : chaque malade soigné le soulagerait. Ce serait trop beau." },
        { t: "d.fievre", non: "Toute l'ancienne fièvre, même quand on n'en ôte qu'un degré ? Il n'est pas si gourmand." },
        { t: "d.fievre - i.fievre", oui: true },
        { t: "i.fievre", non: "C'est ce qui <em>reste</em> au malade. On cherche ce qui vient de le quitter." }
      ],
      preuve: { lang: "sqlserver", dans: ["@", "GO", "UPDATE PATIENT SET fievre = 6 WHERE lit = 7;", "SELECT fievre FROM PATIENT WHERE lit = 0;"], sortie: "32794" },
      indices: [
        "<code>d</code>, c'est avant. <code>i</code>, c'est après.",
        "Ce qui est tombé, c'est la différence.",
        "Avant, moins après."
      ],
      reussite: "Avant, moins après : ce qui tombe. Et tout va à la ligne sans nom. Voilà ta réponse, Tison. Au-dessus, à la main : « Elle va toujours quelque part. J'ai choisi où. » Et une signature.",
      trouve: "Après un <code>UPDATE</code>, <code>deleted</code> garde les lignes d'avant, <code>inserted</code> celles d'après."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Λύχνος. Le registre garde le texte de ses mécaniques dans un beau tissu, où aucune lettre ne se perd. Mais toi, tu te souviens d'un autre tissu, moins bon. Tu comptes les lettres. Puis tu lèves la tête.",
      demande: "Que devient cette signature, dans un <code>VARCHAR</code> ?",
      montre: ["SELECT CAST(N'Λύχνος' AS VARCHAR(6))", "  AS signature;"],
      reponses: ["??????"],
      faux: [
        { t: "NULL", non: "Rien ne disparaît tout à fait. Chaque lettre inconnue laisse quelque chose à sa place." },
        { t: "Λύχνος", non: "Dans un <code>NVARCHAR</code>, oui. Celui-ci ne connaît que l'alphabet d'ici." },
        { t: "?", non: "Une lettre perdue, un signe. Et il y a combien de lettres ?" }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "Souviens-toi de la première nuit de neige, et du nom de Μέλι.",
        "Chaque lettre devient le même signe.",
        "Tu l'as vu mille fois, au-dessus de la porte."
      ],
      reussite: "Six points d'interrogation : la plaque. Μέλι se hisse sur la table, et lit : « Lychnos. Chez moi, ça veut dire <em>la lampe</em>. » Le fondateur de la maison n'est pas parti. Il vous sert le thé.",
      trouve: "Le texte d'un déclencheur se garde en Unicode, avec ses commentaires. Tout y reste."
    },
    {
      type: "requete",
      base: "GO\nCREATE TRIGGER trg_Fievre ON PATIENT AFTER UPDATE AS\nBEGIN\n  SET NOCOUNT ON;\n  UPDATE PATIENT SET fievre = fievre + (SELECT SUM(d.fievre - i.fievre) FROM deleted AS d INNER JOIN inserted AS i ON i.idPatient = d.idPatient) WHERE nom IS NULL;\nEND;\nGO",
      recit: "« On l'arrête, dit la Doyenne. Pour une nuit. » Pépite veut bien prêter un degré, un seul, pour voir. Bouillotte s'est assis. Personne ne l'avait jamais vu assis.",
      demande: "Désactive <code>trg_Fievre</code> sur la table <code>PATIENT</code>, sans le supprimer.",
      tables: "PATIENT (idPatient, nom, lit, fievre)",
      solution: "DISABLE TRIGGER trg_Fievre ON PATIENT;",
      ensuite: { titre: "Un degré, pour voir", ordres: [{ nom: "ôter un degré à Pépite", t: "UPDATE PATIENT SET fievre = fievre - 1 WHERE lit = 7;" }] },
      voir: "SELECT nom, lit, fievre FROM PATIENT WHERE lit IN (0, 7);",
      faux: [
        { t: "DISABLE trg_Fievre ON PATIENT;", non: "Désactiver quoi ? Dis d'abord que c'est un déclencheur." },
        { t: "DISABLE TRIGGER trg_Fievre;", non: "Une mécanique est toujours vissée quelque part. Dis sur quelle table." },
        { t: "DELETE TRIGGER trg_Fievre ON PATIENT;", non: "<code>DELETE</code> ôte des lignes. Et l'on a dit : sans le supprimer. On veut seulement qu'il dorme." }
      ],
      exige: { motif: "disable\\s+trigger", non: "C'est radical : il n'existe plus, et demain, on ne pourrait pas le réveiller. On voulait seulement l'endormir." },
      indices: [
        "Le premier mot veut dire « rendre incapable ».",
        "Puis : c'est un déclencheur. Puis son nom.",
        "Et sur quelle table."
      ],
      reussite: "Pépite : 7. Et lui, toujours 32 792. Pour la première fois en cent ans, un degré est tombé, et ce n'est pas sur Bouillotte. Derrière vous, quelqu'un tousse. Une vraie toux, très laide.",
      trouve: "<code>DISABLE TRIGGER t ON table</code> l'endort. <code>ENABLE</code> le réveille. <code>DROP TRIGGER t</code> le supprime."
    },
    {
      type: "requete",
      recit: "C'est Tison. « Elle est tombée là », dit-il. Il était le plus près. La Doyenne tape sur la table. « Pas sur lui, et pas sur toi. Il faut un récipient. » Μέλι tend son bocal de miel. Il est vide, forcément.",
      demande: "Crée <code>trg_Bocal</code> : après chaque <code>UPDATE</code> de <code>PATIENT</code>, il ajoute dans <code>BOCAL</code> (colonne <code>degres</code>) les degrés tombés.",
      tables: "PATIENT (idPatient, nom, lit, fievre) · BOCAL (degres)",
      solution: "CREATE TRIGGER trg_Bocal ON PATIENT\nAFTER UPDATE AS\nBEGIN\n  INSERT INTO BOCAL (degres)\n  SELECT d.fievre - i.fievre\n  FROM deleted AS d\n  INNER JOIN inserted AS i ON i.idPatient = d.idPatient;\nEND;",
      ensuite: { titre: "Un degré de plus, le dernier", ordres: [{ nom: "ôter un degré à Pépite", t: "UPDATE PATIENT SET fievre = fievre - 1 WHERE lit = 7;" }] },
      voir: "SELECT degres FROM BOCAL;",
      faux: [
        { t: "CREATE TRIGGER trg_Bocal ON PATIENT\nAFTER UPDATE AS\nBEGIN\n  INSERT INTO BOCAL (degres)\n  SELECT i.fievre - d.fievre\n  FROM deleted AS d\n  INNER JOIN inserted AS i ON i.idPatient = d.idPatient;\nEND;", non: "Moins un degré, au fond du bocal. Le miel a gelé. Avant, moins après : pas l'inverse." },
        { t: "CREATE TRIGGER trg_Bocal ON PATIENT\nAFTER UPDATE AS\nBEGIN\n  INSERT INTO BOCAL (degres)\n  SELECT fievre FROM inserted;\nEND;", non: "Voilà ce qui reste à Pépite, versé dans le bocal. On veut seulement ce qui l'a quittée." },
        { t: "CREATE TRIGGER trg_Bocal ON PATIENT\nAFTER INSERT AS\nBEGIN\n  INSERT INTO BOCAL (degres)\n  SELECT d.fievre - i.fievre\n  FROM deleted AS d\n  INNER JOIN inserted AS i ON i.idPatient = d.idPatient;\nEND;", non: "Il attend une ligne <em>ajoutée</em>. On n'en ajoute pas, on en change une. Il dort toujours." }
      ],
      indices: [
        "Il ressemble à l'autre : même table, même moment, même différence.",
        "Mais au lieu de changer une ligne, il en ajoute une dans <code>BOCAL</code>.",
        "<code>INSERT INTO … SELECT … FROM deleted … INNER JOIN inserted …</code>"
      ],
      reussite: "<em>Ploc.</em> Un degré, au fond d'un bocal. Il luit doucement, comme une braise. Il n'est tombé sur personne. Cela n'était jamais arrivé, depuis que la maison existe."
    }
  ],
  fin: "Tison a gardé le sien toute la nuit. Un degré, un vrai. Il n'a pas réclamé de gâteau, et c'est ce qui t'a fait peur. Il s'est plaint, bien sûr. Beaucoup. Mais il l'a gardé. Au matin, il demande, d'une drôle de voix : « Et lui, il en a combien, déjà ? »",
  acquis: "Tu sais lire un déclencheur, l'endormir, et en écrire un qui prend soin des gens.",
  suite: "« C'est trop pour un seul, dit Pépite. Faut la porter à plusieurs. » La Doyenne la regarde. « Un demi-degré, dit-elle lentement, cela passe en éternuant. » Il faudrait seulement du monde. Beaucoup, beaucoup de monde."
};
