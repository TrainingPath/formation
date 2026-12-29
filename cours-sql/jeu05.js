/* Leçon 5 — « Le Registre », épisode 5 : ne garder que certaines lignes, avec une ou plusieurs conditions.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "La ligne à l'encre grise",
  decor: "tour",
  avant: "Prise au piège des miroirs, la Main grise a écrit : « Rends-moi ce qu'on m'a pris. » Puis elle s'est enfuie, en laissant tomber une page du registre.",
  debut: "Cent lignes, cent dragons, l'écriture d'un autre siècle. Et quelque part, un seul nom à l'encre grise. L'encre est encore humide. « Elle l'a touché cette nuit », murmure Isaure. Mais la page s'effrite. Des miettes de papier tombent sur le museau de Tison. Dans une heure, il n'en restera rien.",
  but: "Retrouve la ligne grise, et suis sa piste avant que la page tombe en poussière.",
  base: `
    CREATE TABLE PAGE (numero INT, dragon TEXT, etage INT, taille INT, feu TEXT, encre TEXT);
    INSERT INTO PAGE
      WITH debut(i, d) AS (VALUES (0, 'Noire'), (1, 'Haute'), (2, 'Longue'), (3, 'Rouge'), (4, 'Vieille'), (5, 'Double'), (6, 'Claire'), (7, 'Sourde'), (8, 'Belle'), (9, 'Rousse')),
        fin(j, f) AS (VALUES (0, '-Griffe'), (1, '-Aile'), (2, '-Flamme'), (3, '-Corne'), (4, '-Écaille'), (5, '-Queue'), (6, '-Braise'), (7, '-Gueule'), (8, '-Crête'), (9, '-Dent'))
      SELECT i * 10 + j + 1, d || f, (i * 5 + j * 7) % 12 + 1, 20 + (i * 17 + j * 11) % 36, CASE (i + j / 2) % 4 WHEN 0 THEN 'rouge' WHEN 1 THEN 'vert' WHEN 2 THEN 'bleu' ELSE 'doré' END, CASE (i + j) % 3 WHEN 0 THEN 'brune' ELSE 'noire' END FROM debut, fin;
    UPDATE PAGE SET dragon = 'Brasier', etage = 13, taille = 90, feu = 'doré', encre = 'grise' WHERE numero = 64;
    UPDATE PAGE SET dragon = 'Vieux-Givre', taille = 58, feu = 'blanc' WHERE numero = 39;
    UPDATE PAGE SET taille = 50 WHERE numero = 50;
    UPDATE PAGE SET dragon = 'Cendrelune', feu = 'bleu' WHERE numero = 87;
    CREATE TABLE PORTE (numero INT, etage INT, couleur TEXT, poignee TEXT);
    INSERT INTO PORTE
      WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 100)
      SELECT i, (i - 1) * 12 / 100 + 1, CASE i % 5 WHEN 0 THEN 'rouge' WHEN 1 THEN 'verte' WHEN 2 THEN 'noire' WHEN 3 THEN 'blanche' ELSE 'bleue' END, CASE WHEN i % 7 = 6 OR i IN (93, 95) THEN 'non' ELSE 'oui' END FROM n;`,
  etapes: [
    {
      type: "requete",
      recit: "Lire cent lignes une par une ? Pas le temps. Demande au registre de faire le tri, et de ne te montrer que la bonne.",
      demande: "Affiche toutes les colonnes de la ligne écrite à l'encre grise.",
      tables: "PAGE (numero, dragon, etage, taille, feu, encre)",
      solution: "SELECT * FROM PAGE\nWHERE encre = 'grise';",
      attendu: { colonnes: ["numero", "dragon", "etage", "taille", "feu", "encre"], lignes: [[64, "Brasier", 13, 90, "doré", "grise"]] },
      faux: [
        { t: "SELECT dragon FROM PAGE WHERE encre = 'grise';", non: "C'est bien elle ! Mais montre la ligne entière : chaque colonne peut cacher un indice." },
        { t: "SELECT * FROM PAGE;" },
        { t: "SELECT * FROM PAGE WHERE encre = grise;" },
        { t: "SELECT * FROM PAGE WHERE encre = 'gris';" }
      ],
      indices: [
        "Un mot-clé, placé après la table, ne garde que les lignes qui passent un test.",
        "Le test compare une colonne à une valeur, avec le signe égal.",
        "<code>WHERE</code>, la colonne <code>encre</code>, et la couleur entre apostrophes."
      ],
      reussite: "« Brasier. Quatre-vingt-dix pas de long. Treizième étage. » Tison ricane : la tour n'en a que douze ! Pourtant, toutes ses écailles se sont dressées.",
      trouve: "La ligne grise : Brasier, 90 pas de long, étage 13. La tour n'a que 12 étages."
    },
    {
      type: "requete",
      recit: "Un géant pareil, on l'entendait ronfler. Qui dormait juste au-dessous ? Les petits dragons ont le sommeil lourd. Les grands, eux, s'en souviennent peut-être.",
      demande: "Affiche le nom des dragons de l'étage 12 qui mesurent plus de 50 pas.",
      tables: "PAGE (numero, dragon, etage, taille, feu, encre)",
      solution: "SELECT dragon FROM PAGE\nWHERE etage = 12 AND taille > 50;",
      attendu: { colonnes: ["dragon"], lignes: [["Vieux-Givre"], ["Rousse-Flamme"]] },
      faux: [
        { t: "SELECT dragon FROM PAGE WHERE etage = 12 OR taille > 50;", non: "Avec <code>OR</code>, un seul des deux tests suffit : tu as réveillé la moitié de la tour." },
        { t: "SELECT dragon FROM PAGE WHERE etage = 12 AND taille >= 50;", non: "« Plus de 50 » : celle qui mesure 50 pas tout juste ne compte pas." },
        { t: "SELECT dragon FROM PAGE WHERE etage = 12;", non: "Tout l'étage 12, même les petits ! Il manque la condition sur la taille." },
        { t: "SELECT dragon FROM PAGE WHERE taille > 50;", non: "Tous les grands dragons, mais à tous les étages. Il manque une condition." }
      ],
      indices: [
        "Deux conditions, et les deux doivent être vraies pour une même ligne.",
        "Un petit mot relie deux conditions quand il faut les deux : <code>AND</code>.",
        "Un nombre s'écrit sans apostrophes. « Plus de », c'est le signe <code>&gt;</code>."
      ],
      reussite: "Deux noms. Rousse-Flamme est partie il y a cent ans. Mais Vieux-Givre ronfle en bas, dans ton coffre. « Une porte, grogne-t-il. À mon étage. Une porte sans poignée. »",
      trouve: "Vieux-Givre : l'escalier est derrière une porte de l'étage 12, sans poignée."
    },
    {
      type: "requete",
      recit: "Il n'en sait pas plus : la nuit, il n'y voit rien. « Demande à un dragon au feu bleu. Eux voient dans le noir. Il en dormait aux deux derniers étages, le 11 et le 12. »",
      demande: "Affiche le nom et l'étage des dragons au feu bleu qui dorment à l'étage 11 ou à l'étage 12.",
      tables: "PAGE (numero, dragon, etage, taille, feu, encre)",
      solution: "SELECT dragon, etage FROM PAGE\nWHERE feu = 'bleu' AND (etage = 11 OR etage = 12);",
      attendu: { colonnes: ["dragon", "etage"], lignes: [["Noire-Queue", 12], ["Longue-Griffe", 11], ["Double-Corne", 11], ["Cendrelune", 11], ["Rousse-Flamme", 12]] },
      faux: [
        { t: "SELECT dragon, etage FROM PAGE WHERE feu = 'bleu' AND etage = 11 OR etage = 12;", non: "Tout l'étage 12 est là, quelle que soit la couleur du feu ! <code>AND</code> passe avant <code>OR</code> : il manque des parenthèses." },
        { t: "SELECT dragon, etage FROM PAGE WHERE etage = 11 OR etage = 12 AND feu = 'bleu';", non: "Tout l'étage 11 est là, quelle que soit la couleur du feu ! <code>AND</code> passe avant <code>OR</code> : il manque des parenthèses." },
        { t: "SELECT dragon, etage FROM PAGE WHERE feu = 'bleu' AND etage = 11 AND etage = 12;", non: "Personne ! Aucun dragon ne dort à deux étages en même temps : c'est l'un <strong>ou</strong> l'autre." },
        { t: "SELECT dragon, etage FROM PAGE WHERE etage = 11 OR etage = 12;", non: "Les bons étages, mais tous les feux. Il ne faut que les bleus." }
      ],
      indices: [
        "Le feu bleu est obligatoire. Pour l'étage, il y a deux possibilités.",
        "Quand <code>AND</code> et <code>OR</code> se rencontrent, <code>AND</code> passe toujours en premier.",
        "Mets les deux étages ensemble, entre parenthèses, avec <code>OR</code> au milieu."
      ],
      reussite: "Cinq noms, et tu en connais un : Cendrelune ! Elle ouvre un œil bleu comme une flamme. « Cette porte ? Je l'ai vue, une nuit. Elle était bleue. Ou noire. »",
      trouve: "Cendrelune : cette porte est bleue, ou noire."
    },
    {
      type: "requete",
      recit: "La page tombe en poussière entre tes doigts. Il te reste ton carnet, la liste des cent portes de la tour… et des pas, à l'étage du dessous.",
      demande: "Affiche le numéro de la porte qui correspond à tout ton carnet. La colonne <code>poignee</code> contient 'oui' ou 'non'.",
      tables: "PORTE (numero, etage, couleur, poignee)",
      solution: "SELECT numero FROM PORTE\nWHERE etage = 12 AND poignee = 'non' AND (couleur = 'bleue' OR couleur = 'noire');",
      attendu: { colonnes: ["numero"], lignes: [[97]] },
      faux: [
        { t: "SELECT numero FROM PORTE WHERE etage = 12 AND poignee = 'non' AND couleur = 'bleue' OR couleur = 'noire';", non: "Toutes les portes noires de la tour ! Sans parenthèses, <code>OR</code> oublie l'étage et la poignée." },
        { t: "SELECT numero FROM PORTE WHERE etage = 12 AND poignee = 'non';", non: "Trois portes sans poignée. Cendrelune, elle, se souvenait d'une couleur. Ou de deux." },
        { t: "SELECT numero FROM PORTE WHERE poignee = 'non' AND (couleur = 'bleue' OR couleur = 'noire');", non: "Il y en a aussi plus bas. À quel étage Vieux-Givre dormait-il ?" },
        { t: "SELECT numero FROM PORTE WHERE etage = 12 AND (couleur = 'bleue' OR couleur = 'noire');", non: "Trois portes, et deux ont une poignée. Relis ce qu'a grogné Vieux-Givre." },
        { t: "SELECT numero FROM PORTE WHERE etage = 13 AND poignee = 'non' AND (couleur = 'bleue' OR couleur = 'noire');", non: "Aucune porte au treizième étage, bien sûr : il n'existe pas. L'escalier part de plus bas." }
      ],
      indices: [
        "Chaque témoin t'a donné une condition : l'étage, la poignée, la couleur.",
        "Toutes doivent être vraies ensemble. Seule la couleur a deux possibilités.",
        "Des <code>AND</code> entre les conditions, et des parenthèses autour des deux couleurs."
      ],
      reussite: "La 97. Noire, lisse, sans poignée. Cent fois par jour, on passe devant sans la voir. Tison y pose la patte pour regarder de plus près. Elle s'ouvre toute seule."
    }
  ],
  fin: "Un souffle glacé descend de là-haut. Avant de monter, Isaure sert le thé. Trois tasses. Puis une quatrième, qu'elle pose devant une chaise vide. « Tu attends quelqu'un ? » demande Tison. Elle regarde la tasse, étonnée. « Non. Je fais ça tous les soirs. Je ne sais pas pourquoi. »",
  acquis: "Tu sais ne garder que les lignes qui comptent, et combiner plusieurs conditions.",
  suite: "Derrière la porte 97, il y avait un escalier. Il n'en reste que les marches : elles tournent au-dessus du vide, dans le désordre, comme des feuilles mortes. Cendrelune plisse les yeux. « Elles obéissent, je crois. Appelle-les de la plus basse à la plus haute. Surtout pas l'inverse. »"
};
