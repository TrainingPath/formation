/* Leçon 16 — « Le Registre », épisode 16 : changer une table sans la détruire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "Sans réveiller personne",
  decor: "tour",
  avant: "Sept mages sont enchaînés à leurs dragons, à l'abri. Mais leur table a été refaite pour sept, et la grande sœur d'Isaure n'y a pas sa place.",
  debut: "La salle des noms est ronde, noire, silencieuse. Sous sept cloches de verre, sept noms endormis respirent doucement. « Si l'un d'eux se réveille, toutes les chaînes sonneront, souffle Isaure. Et elles sauront où nous sommes. » Vous avancez sur la pointe des pieds. Tison se pince le museau. Il a envie d'éternuer.",
  but: "Fais une place à la huitième, sans détruire la table ni réveiller un seul nom.",
  base: `
    CREATE TABLE MAGE (idMage INT PRIMARY KEY, nom VARCHAR(40) NOT NULL, brouillon VARCHAR(40), CONSTRAINT chk_sept CHECK (idMage <= 7));
    INSERT INTO MAGE VALUES (1, 'Isaure', NULL), (2, 'Fulgence', 'œufs'), (3, 'Eudoxie', NULL), (4, 'Anselme', 'œufs'), (5, 'Philomène', NULL), (6, 'Barnabé', NULL), (7, 'Sidoine', 'œufs');`,
  etapes: [
    {
      type: "toucher",
      recit: "Isaure approche sa lampe du socle. Les règles de la table y sont gravées, de sa propre écriture, une écriture de vingt ans, toute tremblée. « Je ne me souviens même plus de les avoir posées. »",
      demande: "Touche la règle qui refusera toujours une magicienne numéro 8.",
      titre: "Les règles de MAGE", colonnes: ["règle", "ce qu'elle impose"],
      choix: [
        { t: ["clé primaire", "idMage, jamais vide, jamais en double"], non: "Elle refuse un numéro vide ou déjà pris. Le 8 est libre : elle le laisserait passer." },
        { t: ["obligatoire", "nom, jamais vide"], non: "Elle réclamera un nom, le moment venu. Mais ce n'est pas elle qui refuse le numéro 8." },
        { t: ["chk_sept", "idMage <= 7"], oui: true },
        { t: ["aucune", "brouillon, n'importe quoi"], non: "Cette colonne accepte tout. Un peu trop, même. Mais elle ne refuse personne." }
      ],
      indices: [
        "Essaie de faire entrer le numéro 8 en pensée, règle après règle.",
        "Trois règles sur quatre se moquent bien de la taille du numéro.",
        "8 est-il plus petit ou égal à 7 ?"
      ],
      reussite: "<code>chk_sept</code>. Sept, et pas un de plus. « Je l'ai posée cette nuit-là, dit Isaure tout bas. Pour être sûre de n'oublier personne. »",
      trouve: "La contrainte <code>chk_sept</code> refuse tout numéro au-dessus de 7."
    },
    {
      type: "requete",
      recit: "Protège d'abord ceux qui dorment. « Un voile de fumée sur chaque ligne, propose Tison, le museau pincé. Sur celles d'aujourd'hui, et sur celles qui viendront. » Une phalène tourne déjà autour des cloches.",
      demande: "Ajoute à <code>MAGE</code> la colonne <code>fumee</code> : un entier, obligatoire, 50 par défaut.",
      tables: "MAGE (idMage, nom, brouillon)",
      solution: "ALTER TABLE MAGE\nADD fumee INT NOT NULL DEFAULT 50;",
      ensuite: { titre: "Pendant ce temps", ordres: [{ nom: "une phalène vide la case fumee d'Isaure", t: "UPDATE MAGE SET fumee = NULL WHERE idMage = 1;" }] },
      voir: "SELECT idMage, nom, fumee FROM MAGE;",
      attendu: { colonnes: ["idMage", "nom", "fumee"], lignes: [[1, "Isaure", 50], [2, "Fulgence", 50], [3, "Eudoxie", 50], [4, "Anselme", 50], [5, "Philomène", 50], [6, "Barnabé", 50], [7, "Sidoine", 50]] },
      faux: [
        { t: "ALTER TABLE MAGE ADD fumee INT DEFAULT 50;", non: "Le voile est là… et la phalène a vidé celui d'Isaure. Rien ne l'en a empêchée : la colonne doit être obligatoire." },
        { t: "ALTER TABLE MAGE ADD fumee INT NOT NULL;" },
        { t: "CREATE TABLE MAGE (idMage INT, nom VARCHAR(40), fumee INT NOT NULL DEFAULT 50);" },
        { t: "ALTER TABLE MAGE ADD fumee INT NOT NULL DEFAULT 5;", non: "Un voile bien mince : 5 au lieu de 50. On voit encore les noms à travers." }
      ],
      indices: [
        "La table existe déjà : on ne la crée pas, on la modifie. C'est une autre commande.",
        "<code>ALTER TABLE</code>, le nom de la table, puis le mot qui veut dire « ajouter ».",
        "Après <code>ADD</code>, écris la colonne comme dans un <code>CREATE TABLE</code> : son nom, son type, ses règles."
      ],
      reussite: "Une brume grise se couche sur chaque cloche. La phalène s'y cogne, tousse, et tombe. Sept noms, sept voiles, et pas un ronflement de travers.",
      trouve: "<code>ALTER TABLE</code> change une table sans toucher à ses lignes."
    },
    {
      type: "requete",
      recit: "Un grattement, tout près. Il vient de la colonne <code>brouillon</code>, que personne n'a jamais vraiment remplie. Isaure soulève le couvercle, et recule. Des œufs. Elles ont pondu là-dedans.",
      demande: "Retire de <code>MAGE</code> la colonne <code>brouillon</code>, avec tout ce qu'elle contient.",
      tables: "MAGE (idMage, nom, brouillon, fumee)",
      base: "ALTER TABLE MAGE ADD fumee INT NOT NULL DEFAULT 50;",
      solution: "ALTER TABLE MAGE\nDROP COLUMN brouillon;",
      voir: "SELECT * FROM MAGE;",
      attendu: { colonnes: ["idMage", "nom", "fumee"], lignes: [[1, "Isaure", 50], [2, "Fulgence", 50], [3, "Eudoxie", 50], [4, "Anselme", 50], [5, "Philomène", 50], [6, "Barnabé", 50], [7, "Sidoine", 50]] },
      faux: [
        { t: "DROP TABLE MAGE;", non: "Un fracas de verre. Plus de cloches, plus de table, plus un seul nom : <code>DROP TABLE</code> détruit tout. Tu ne veux retirer qu'une colonne." },
        { t: "UPDATE MAGE SET brouillon = NULL;", non: "Les œufs ont disparu, mais la colonne est toujours là, bien au chaud. Elles reviendront pondre." },
        { t: "ALTER TABLE MAGE DROP COLUMN nom;", non: "Les noms ! Tu as retiré les noms ! Isaure rattrape ton poignet. C'est <code>brouillon</code>, la colonne aux œufs." },
        { t: "DELETE FROM MAGE WHERE brouillon IS NOT NULL;", non: "Trois mages ont disparu avec les œufs ! <code>DELETE</code> supprime des lignes. Ici, c'est une colonne." }
      ],
      indices: [
        "Encore un changement de table : la commande commence comme tout à l'heure.",
        "Le mot qui détruit une table sait aussi détruire une colonne. Il faut lui dire laquelle.",
        "<code>ALTER TABLE</code>, la table, <code>DROP COLUMN</code>, la colonne."
      ],
      reussite: "La colonne se replie comme un vieux parapluie, œufs compris, et disparaît. Barnabé marmonne dans son sommeil : « …encore un peu de soupe… »",
      trouve: "<code>DROP COLUMN</code> retire une colonne, <code>DROP TABLE</code> détruit la table entière."
    },
    {
      type: "ecrire",
      recit: "Dernier geste, le plus délicat : détacher la règle qui bloque, elle, et rien d'autre. Heureusement, elle porte un nom. Tison est devenu violet. Il ne tiendra plus très longtemps.",
      demande: "Écris l'ordre qui supprime de <code>MAGE</code> la contrainte notée dans ton carnet.",
      tables: "MAGE (idMage, nom, fumee)",
      comme: "sql",
      reponses: ["ALTER TABLE MAGE DROP CONSTRAINT chk_sept;"],
      preuve: { lang: "sql", moteur: "mysql", voir: "INSERT INTO MAGE (idMage, nom) VALUES (8, '?'); SELECT idMage, nom FROM MAGE WHERE idMage > 7;", attendu: { colonnes: ["idMage", "nom"], lignes: [[8, "?"]] } },
      faux: [
        { t: "DROP CONSTRAINT chk_sept;", non: "De quelle table ? Le registre ne le devine pas : commence par dire quelle table tu changes." },
        { t: "ALTER TABLE MAGE DROP COLUMN chk_sept;", non: "<code>chk_sept</code> n'est pas une colonne, c'est une contrainte. Il y a un mot pour ça." },
        { t: "ALTER TABLE MAGE DROP chk_sept;", non: "Presque. Dis au registre quelle sorte de chose tu retires : une contrainte." },
        { t: "DROP TABLE MAGE;", non: "Surtout pas ! Tu détruirais la table, et les sept noms avec." }
      ],
      indices: [
        "Même début que pour la colonne : tu changes toujours la même table.",
        "À la place de <code>COLUMN</code>, il faut le mot anglais pour « contrainte ».",
        "<code>ALTER TABLE</code>, la table, <code>DROP CONSTRAINT</code>, puis le nom de la règle."
      ],
      reussite: "La règle se détache sans un bruit. Et Tison éternue. Une boule de feu, énorme. Les sept cloches tintent. Sept noms ouvrent un œil… et se rendorment."
    }
  ],
  fin: "Vous attendez, sans respirer. Rien. Elles n'ont pas entendu. Dans la table, il y a maintenant une place libre, propre, voilée de fumée. La grande sœur s'approche de la huitième cloche, vide, et y cherche son reflet. Toujours pas de visage. Il manque l'essentiel : son nom.",
  acquis: "Tu sais ajouter ou retirer une colonne, et détacher une contrainte, sans perdre une ligne.",
  suite: "Un choc sourd, au-dessus de vos têtes. Un autre, du côté des serres. Un autre encore, aux cuisines. Elles attaquent partout à la fois ! Eudoxie court d'une table à l'autre, échevelée. « Il me faudrait une fenêtre, une seule, où tout voir ! Et qui dise toujours la vérité ! »"
};
