/* Leçon 6 — « Le Registre », épisode 6 : trier, départager les égalités, ne garder qu'un morceau du résultat.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "L'escalier en morceaux",
  decor: "escalier",
  avant: "Une ligne grise parle de Brasier, un dragon géant du treizième étage. La tour n'en compte que douze. Derrière la porte 97, un escalier brisé flotte au-dessus du vide.",
  debut: "Les marches volent. De gros blocs de pierre tournoient au-dessus d'un puits sans fond, et sur chacun brille une lettre. Tison plante ses griffes dans ton épaule. « Je n'ai pas peur du vide. C'est lui qui a peur de moi. » Un caillou tombe. Tu comptes jusqu'à vingt. Aucun bruit.",
  but: "Remets l'escalier en ordre, et monte jusqu'à cet étage qui n'existe pas.",
  base: `
    CREATE TABLE MARCHE (lettre TEXT, hauteur INT);
    INSERT INTO MARCHE VALUES ('N', 150), ('E', 45), ('S', 180), ('I', 95), ('R', 20), ('E', 120), ('V', 70);
    CREATE TABLE DALLE (gravure TEXT, solidite INT, largeur INT);
    INSERT INTO DALLE VALUES ('serpent', 35, 80), ('couronne', 88, 40), ('hache', 52, 95), ('tasse', 95, 35), ('crâne', 12, 90), ('nid', 91, 60), ('lion', 40, 75), ('lune', 63, 50);
    CREATE TABLE LIVRE (titre TEXT, siecle INT, pages INT);
    INSERT INTO LIVRE VALUES ('Traité des plumes', 12, 470), ('Entretien du dragon', 14, 150), ('Un œuf en hiver', 11, 320), ('Invisible, mode d''emploi', 13, 700), ('Îles sans ombre', 12, 510), ('Mille nœuds d''encre', 14, 390), ('Herbes qui parlent', 11, 640), ('Écailles et secrets', 13, 280);
    CREATE TABLE CADRAN (symbole TEXT, eclat INT);
    INSERT INTO CADRAN VALUES ('lune', 30), ('plume', 63), ('soleil', 99), ('corbeau', 12), ('main', 71), ('couronne', 84), ('braise', 58), ('clé', 44), ('épée', 90);`,
  etapes: [
    {
      type: "requete",
      recit: "Sept marches pour commencer. Si tu les appelles de la plus basse à la plus haute, elles se poseront une à une. Lis leurs lettres en montant.",
      demande: "Affiche la lettre des marches, de la plus basse à la plus haute.",
      tables: "MARCHE (lettre, hauteur)",
      solution: "SELECT lettre FROM MARCHE\nORDER BY hauteur;",
      trie: true,
      attendu: { colonnes: ["lettre"], lignes: [["R"], ["E"], ["V"], ["I"], ["E"], ["N"], ["S"]] },
      faux: [
        { t: "SELECT lettre FROM MARCHE;", non: "Les marches se posent n'importe comment, et te jettent dehors. Rien ne dit encore dans quel ordre les appeler." },
        { t: "SELECT lettre FROM MARCHE ORDER BY hauteur DESC;", non: "« SNEIVER » ? Tu les as appelées en partant du haut : la première s'est posée au plafond." },
        { t: "SELECT lettre FROM MARCHE ORDER BY lettre;", non: "Elles se rangent par ordre alphabétique. C'est joli, mais personne ne peut monter là-dessus." },
        { t: "SELECT hauteur FROM MARCHE ORDER BY hauteur;", non: "Le bon ordre ! Mais ce sont les lettres qu'il faut lire, pas les hauteurs." }
      ],
      indices: [
        "Sans consigne, le registre montre les lignes dans n'importe quel ordre.",
        "Deux mots, à la fin de l'ordre, choisissent la colonne qui sert à trier.",
        "<code>ORDER BY</code>, puis la colonne. Du plus petit au plus grand, il n'y a rien à ajouter."
      ],
      reussite: "Les pierres claquent, l'une après l'autre. Les lettres s'allument sous tes pieds : R, E, V, I, E, N, S. Quelqu'un a gravé ce mot. Quelqu'un attendait ici.",
      trouve: "Gravé dans l'escalier : REVIENS."
    },
    {
      type: "requete",
      recit: "Crac. Le palier se fend sous toi. Il faut traverser en trois bonds, et seules les dalles les plus solides tiendront. « Je peux voler, moi », rappelle Tison, utile comme toujours.",
      demande: "Affiche la gravure et la solidité des trois dalles les plus solides, la meilleure en premier.",
      tables: "DALLE (gravure, solidite, largeur)",
      solution: "SELECT gravure, solidite FROM DALLE\nORDER BY solidite DESC\nLIMIT 3;",
      trie: true,
      attendu: { colonnes: ["gravure", "solidite"], lignes: [["tasse", 95], ["nid", 91], ["couronne", 88]] },
      faux: [
        { t: "SELECT gravure, solidite FROM DALLE ORDER BY solidite LIMIT 3;", non: "Tu sautes sur les trois plus fragiles ! Tison te rattrape par le col. Il faut trier dans l'autre sens." },
        { t: "SELECT gravure, solidite FROM DALLE ORDER BY solidite DESC;", non: "Bien triées ! Mais tu n'as que trois bonds à faire : garde seulement le début de la liste." },
        { t: "SELECT gravure, solidite FROM DALLE LIMIT 3;", non: "Trois dalles, oui, mais prises au hasard. Il faut trier avant de couper." },
        { t: "SELECT gravure, solidite FROM DALLE ORDER BY largeur DESC LIMIT 3;", non: "Les plus larges ne sont pas les plus solides. Tu viens d'en faire l'expérience." }
      ],
      indices: [
        "D'abord trier, ensuite couper.",
        "Du plus grand au plus petit, il faut le dire : un mot de quatre lettres, après la colonne.",
        "<code>DESC</code> pour descendre, puis <code>LIMIT</code> et le nombre de lignes à garder."
      ],
      reussite: "Une tasse, un nid, une couronne. Trois bonds, et le palier s'effondre derrière toi. « Jolie, la couronne, dit Tison en touchant la sienne. On dirait la mienne. »",
      trouve: "Gravés dans la pierre : une tasse, un nid, et une couronne qui ressemble à celle de Tison."
    },
    {
      type: "requete",
      recit: "Des livres éboulés barrent le passage. Une voix de poussière récite : « Du siècle le plus ancien au plus récent. Et dans un même siècle, le plus épais d'abord. »",
      demande: "Affiche les titres dans l'ordre que la voix réclame.",
      tables: "LIVRE (titre, siecle, pages)",
      solution: "SELECT titre FROM LIVRE\nORDER BY siecle, pages DESC;",
      trie: true,
      attendu: { colonnes: ["titre"], lignes: [["Herbes qui parlent"], ["Un œuf en hiver"], ["Îles sans ombre"], ["Traité des plumes"], ["Invisible, mode d'emploi"], ["Écailles et secrets"], ["Mille nœuds d'encre"], ["Entretien du dragon"]] },
      faux: [
        { t: "SELECT titre FROM LIVRE ORDER BY siecle, pages;", non: "Les siècles sont bien rangés. Mais dans chacun, le plus mince passe devant : c'est l'inverse." },
        { t: "SELECT titre FROM LIVRE ORDER BY pages DESC;", non: "Tu as rangé par épaisseur d'abord, et les siècles se mélangent. C'est le siècle qui commande." },
        { t: "SELECT titre FROM LIVRE ORDER BY siecle DESC, pages DESC;", non: "Tu commences par le siècle le plus récent. La voix tousse : « L'ancien d'abord. »" }
      ],
      indices: [
        "Il y a deux critères. Le deuxième ne sert qu'à départager les égalités du premier.",
        "Après <code>ORDER BY</code>, on peut écrire deux colonnes, séparées par une virgule.",
        "Le sens se choisit pour chaque colonne : <code>DESC</code> ne vaut que pour celle qui le précède."
      ],
      reussite: "Les livres se rangent en claquant. Lis leurs initiales, de haut en bas : H, U, I, T, I, E, M, E. « Huitième quoi ? » demande Isaure. Sa voix tremble un peu.",
      trouve: "Les initiales des livres : HUITIEME. Comme le numéro vide, sur la liste des gardiens."
    },
    {
      type: "requete",
      recit: "La dernière porte porte un cadran, et une règle : « Du plus brillant au plus sombre. Les trois premiers mentent. Les trois suivants ouvrent. » Derrière toi, l'escalier recommence à tomber.",
      demande: "Affiche les trois symboles qui ouvrent la porte, dans l'ordre du cadran.",
      tables: "CADRAN (symbole, eclat)",
      solution: "SELECT symbole FROM CADRAN\nORDER BY eclat DESC\nLIMIT 3 OFFSET 3;",
      trie: true,
      attendu: { colonnes: ["symbole"], lignes: [["main"], ["plume"], ["braise"]] },
      faux: [
        { t: "SELECT symbole FROM CADRAN ORDER BY eclat DESC LIMIT 3;", non: "Ce sont les trois premiers, et ils mentent. Le cadran te mord le doigt." },
        { t: "SELECT symbole FROM CADRAN ORDER BY eclat DESC LIMIT 3 OFFSET 4;", non: "Un de trop : tu en as sauté quatre. Seuls les trois premiers mentent." },
        { t: "SELECT symbole FROM CADRAN ORDER BY eclat LIMIT 3 OFFSET 3;", non: "Ta liste commence par le plus sombre. Le cadran, lui, veut le plus brillant d'abord." },
        { t: "SELECT symbole FROM CADRAN ORDER BY eclat DESC;", non: "Bien rangés. Mais il faut sauter les trois premiers, et n'en garder que trois." }
      ],
      indices: [
        "Trois choses à dire, dans l'ordre : comment trier, combien garder, combien sauter.",
        "Pour sauter des lignes, un mot se place après <code>LIMIT</code> et son nombre.",
        "Ce mot, c'est <code>OFFSET</code>, suivi du nombre de lignes à ignorer."
      ],
      reussite: "Une main. Une plume. Une braise. Clac, clac, clac. La porte s'ouvre sur un air tiède. Derrière toi, la dernière marche disparaît dans le puits."
    }
  ],
  fin: "Une chambre ronde, sous le toit. Deux chaises, deux tasses, et un nid si vaste que Cendrelune y danserait. Vingt ans de poussière. Au mur, un portrait : deux jeunes magiciennes qui rient aux éclats. La première, c'est Isaure. La seconde n'a pas de visage.",
  acquis: "Tu sais trier un résultat, départager les égalités, et ne garder que le morceau voulu.",
  suite: "« Je ne suis jamais montée ici », souffle Isaure. Ment-elle ? Tout autour, les murs sont couverts de mots, et à chacun, il manque un morceau. Tu t'approches. Une lettre disparaît sous tes yeux. Puis une autre. Ici, quelque chose mange les mots."
};
