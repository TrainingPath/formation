/* Leçon 11 — « Le Registre », épisode 11 : garder ce qui n'a pas de correspondance, et le retrouver.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "Celui qu'on n'a pas cousu",
  decor: "ciel",
  avant: "La Fileuse a recousu sept dragons à leurs sept magiciens. Mais il y avait huit dragons. Dans ton résultat, il manquait quelqu'un.",
  debut: "« Recommence, dit Tison tout bas. Tu as dû te tromper. » La grande toile frémit. Au-dessus des montagnes, un nuage blanc éteint les étoiles une par une. Ce n'est pas un nuage. Les phalènes ont vu briller les fils d'or, et elles arrivent. La Fileuse remonte ses lunettes. « Dépêche-toi. Je peux les retenir, mais pas toute la nuit. »",
  but: "Retrouve celui que la couture a laissé de côté, et suis son fil jusqu'au bout.",
  base: `
    CREATE TABLE MAGE (idMage INT PRIMARY KEY, nom TEXT);
    INSERT INTO MAGE VALUES (1, 'Isaure'), (2, 'Fulgence'), (3, 'Eudoxie'), (4, 'Anselme'), (5, 'Philomène'), (6, 'Barnabé'), (7, 'Sidoine');
    CREATE TABLE DRAGON (idDragon INT PRIMARY KEY, nom TEXT, idMage INT);
    INSERT INTO DRAGON VALUES (11, 'Vieux-Givre', 6), (12, 'Brumaille', 4), (13, 'Cendrelune', 1), (14, 'Dorégueule', 2), (15, 'Brise-Lame', 5), (16, 'Tison', 8), (17, 'Embrun', 3), (18, 'Épine', 7);
    CREATE TABLE VISITE (idVisite INT PRIMARY KEY, idDragon INT, heure TEXT);
    INSERT INTO VISITE VALUES (1, 16, '23:10'), (2, 13, '23:40'), (3, 16, '23:55'), (4, 16, '00:20'), (5, 11, '00:35'), (6, 16, '01:05'), (7, 15, '01:30'), (8, 16, '02:15'), (9, 16, '03:00'), (10, 16, '04:40');
    CREATE TABLE SIGNATURE (idSignature INT PRIMARY KEY, idMage INT, objet TEXT);
    INSERT INTO SIGNATURE VALUES (1, 3, 'le livre des comptes'), (2, 8, 'le grand nid du treizième étage'), (3, 2, 'le paratonnerre'), (4, 8, 'la table REFUGE'), (5, 1, 'la table FORTERESSE'), (6, 8, 'la boîte de Tison'), (7, 5, 'la recette du bouillon');`,
  etapes: [
    {
      type: "requete",
      recit: "La jointure ordinaire jette ceux qui n'ont pas de correspondance, sans même le dire. Cette fois, tu veux tout le monde, y compris celui pour qui il n'y a rien en face.",
      demande: "Affiche <strong>tous</strong> les dragons, avec le nom de leur magicien quand ils en ont un.",
      tables: "DRAGON (idDragon, nom, idMage), MAGE (idMage, nom)",
      solution: "SELECT d.nom, m.nom FROM DRAGON d\nLEFT JOIN MAGE m ON d.idMage = m.idMage;",
      attendu: { colonnes: ["nom", "nom"], lignes: [["Vieux-Givre", "Barnabé"], ["Brumaille", "Anselme"], ["Cendrelune", "Isaure"], ["Dorégueule", "Fulgence"], ["Brise-Lame", "Philomène"], ["Tison", null], ["Embrun", "Eudoxie"], ["Épine", "Sidoine"]] },
      faux: [
        { t: "SELECT d.nom, m.nom FROM DRAGON d JOIN MAGE m ON d.idMage = m.idMage;", non: "Sept lignes, comme la première fois. Il faut une couture qui garde toute une table, et que cette table soit celle des dragons." },
        { t: "SELECT d.nom, m.nom FROM DRAGON d LEFT JOIN MAGE m;" }
      ],
      indices: [
        "Un seul mot change, juste avant <code>JOIN</code>.",
        "Ce mot dit de quel côté on garde tout. La gauche, c'est la table écrite en premier.",
        "« Gauche », en anglais : <code>LEFT</code>."
      ],
      reussite: "Huit lignes. Et en face d'un seul nom, rien. Une case vide. Tison lit son propre nom, puis le vide à côté, longtemps. « Ah », dit-il.",
      trouve: "Tison est le seul dragon sans magicien en face de lui."
    },
    {
      type: "requete",
      recit: "Il renifle. « Ça m'est égal. J'ai toujours été seul. C'est très bien, seul. » De la fumée lui sort des oreilles. Isaure fronce les sourcils : son fil porte pourtant un numéro.",
      demande: "N'affiche que le dragon resté sans magicien : son nom, et le numéro <code>idMage</code> qu'il porte.",
      tables: "DRAGON (idDragon, nom, idMage), MAGE (idMage, nom)",
      solution: "SELECT d.nom, d.idMage FROM DRAGON d\nLEFT JOIN MAGE m ON d.idMage = m.idMage\nWHERE m.idMage IS NULL;",
      attendu: { colonnes: ["nom", "idMage"], lignes: [["Tison", 8]] },
      faux: [
        { t: "SELECT d.nom, d.idMage FROM DRAGON d LEFT JOIN MAGE m ON d.idMage = m.idMage WHERE d.idMage IS NULL;", non: "Personne : Tison porte bien un numéro. C'est de l'autre côté, chez les magiciens, qu'il n'y a rien." },
        { t: "SELECT d.nom, m.idMage FROM DRAGON d LEFT JOIN MAGE m ON d.idMage = m.idMage WHERE m.idMage IS NULL;", non: "C'est le bon dragon ! Mais tu montres le numéro du côté des magiciens, et ce côté-là est vide." },
        { t: "SELECT d.nom, d.idMage FROM DRAGON d LEFT JOIN MAGE m ON d.idMage = m.idMage;", non: "Tout le monde est là. Ne garde que celui pour qui il n'y a rien à droite." }
      ],
      indices: [
        "La même couture, puis un filtre sur ce qui est vide.",
        "Le vide est à droite, du côté des magiciens. Une case vide se teste avec <code>IS NULL</code>.",
        "Filtre sur <code>m.idMage</code>, mais affiche <code>d.idMage</code>."
      ],
      reussite: "Le numéro 8. Comme sur la liste des gardiens. Comme les livres, comme la tasse. Il a donc quelqu'un ! Mais au bout de son fil, à la place du 8, il y a un trou.",
      trouve: "Le fil de Tison mène au numéro 8, et ce numéro n'existe plus."
    },
    {
      type: "requete",
      recit: "Isaure sort le carnet des gardes. La nuit dernière, la Main grise a rendu visite à certains dragons. À d'autres, non. « Combien de fois chacun ? N'oublie pas ceux qu'elle n'est pas allée voir. »",
      demande: "Pour chaque dragon, affiche son nom et son nombre de visites, même si c'est zéro.",
      tables: "DRAGON (idDragon, nom, idMage), VISITE (idVisite, idDragon, heure)",
      solution: "SELECT d.nom, COUNT(v.idVisite) FROM DRAGON d\nLEFT JOIN VISITE v ON v.idDragon = d.idDragon\nGROUP BY d.nom;",
      attendu: { colonnes: ["nom", "COUNT(v.idVisite)"], lignes: [["Brise-Lame", 1], ["Brumaille", 0], ["Cendrelune", 1], ["Dorégueule", 0], ["Embrun", 0], ["Tison", 7], ["Vieux-Givre", 1], ["Épine", 0]] },
      faux: [
        { t: "SELECT d.nom, COUNT(*) FROM DRAGON d LEFT JOIN VISITE v ON v.idDragon = d.idDragon GROUP BY d.nom;", non: "Embrun n'a eu aucune visite, et tu lui en donnes une. <code>COUNT(*)</code> compte sa ligne, même vide à droite." },
        { t: "SELECT d.nom, COUNT(v.idVisite) FROM DRAGON d JOIN VISITE v ON v.idDragon = d.idDragon GROUP BY d.nom;", non: "Ceux qui n'ont eu aucune visite ont disparu. Il faut garder tous les dragons." },
        { t: "SELECT d.nom, v.idVisite FROM DRAGON d LEFT JOIN VISITE v ON v.idDragon = d.idDragon;" }
      ],
      indices: [
        "Garde tous les dragons, puis fais un tas par dragon.",
        "Pour que zéro reste zéro, compte une colonne de la table de droite.",
        "<code>COUNT(v.idVisite)</code> saute les cases vides. L'étoile, elle, compterait la ligne."
      ],
      reussite: "Sept visites en une nuit. Elle est venue devant la boîte de Tison, encore et encore. Et pas une seule fois elle ne l'a ouverte.",
      trouve: "En une nuit, la Main grise est venue sept fois voir Tison, sans ouvrir sa boîte."
    },
    {
      type: "requete",
      recit: "Les premières phalènes touchent la toile. Isaure déplie un dernier papier, d'une main qui tremble : chaque objet de la tour y porte le numéro de celui qui l'a fait.",
      demande: "Affiche les objets signés par un numéro qui n'existe plus chez les magiciens.",
      tables: "SIGNATURE (idSignature, idMage, objet), MAGE (idMage, nom)",
      solution: "SELECT s.objet FROM SIGNATURE s\nLEFT JOIN MAGE m ON s.idMage = m.idMage\nWHERE m.idMage IS NULL;",
      attendu: { colonnes: ["objet"], lignes: [["le grand nid du treizième étage"], ["la table REFUGE"], ["la boîte de Tison"]] },
      faux: [
        { t: "SELECT s.objet FROM SIGNATURE s JOIN MAGE m ON s.idMage = m.idMage;", non: "Ceux-là ont tous un magicien bien vivant. On cherche les autres." },
        { t: "SELECT s.objet FROM SIGNATURE s LEFT JOIN MAGE m ON s.idMage = m.idMage;", non: "Tous les objets y sont. Il manque le filtre : à droite, plus personne." },
        { t: "SELECT s.objet FROM SIGNATURE s JOIN MAGE m ON s.idMage = m.idMage WHERE m.idMage IS NULL;", non: "Rien : sans <code>LEFT</code>, les orphelins sont jetés avant même que tu les cherches." }
      ],
      indices: [
        "C'est le geste qui t'a fait trouver Tison, sur deux autres tables.",
        "Mets à gauche la table dont tu veux tout garder : les signatures.",
        "Puis garde les lignes où, à droite, il n'y a rien : <code>IS NULL</code>."
      ],
      reussite: "Le grand nid. La table REFUGE. La boîte de Tison. Trois objets, une seule signature. La Main grise, la huitième magicienne, celle de Tison : c'est la même personne."
    }
  ],
  fin: "« Elle ne venait pas me voler, dit Tison. Elle venait me chercher. » Au même instant, les phalènes crèvent la toile. Il se dresse, minuscule, et il a si peur qu'il fume, qu'il fume, un énorme nuage noir et chaud. Les ailes blanches s'écartent en sifflant. La fumée ! Elles détestent la fumée !",
  acquis: "Tu sais garder les lignes sans correspondance, les compter, et retrouver les orphelins.",
  suite: "« Où est-elle ? » crie Tison à travers son nuage. La Fileuse tend une patte vers les cimes. « Dans une grotte plus profonde que la moyenne. » Et c'est quoi, la moyenne ? Elle rit. « Ça, c'est une autre question. À toi de poser les deux d'un coup. »"
};
