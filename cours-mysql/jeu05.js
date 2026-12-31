/* Leçon 5 — « Personne au numéro 47 », épisode 5 : WHERE, AND, IS NULL, LIKE sans regarder les majuscules, BETWEEN.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Des gants en pleine nuit",
  decor: "veilleuse-couchette",
  moteur: "mysql",
  avant: "Le numéro 47 n'existe pas, et pourtant sa couchette est faite, avec une bouillotte dedans. Quelqu'un est attendu. Oncle Praline t'aide à chercher. Une porte vient de se refermer : tu as vu une boîte, et des gants.",
  base: "CREATE TABLE PASSAGER (idPassager INT PRIMARY KEY, nom VARCHAR(60) NOT NULL, wagon INT NOT NULL, descente VARCHAR(40));\nINSERT INTO PASSAGER VALUES (1, 'Oncle Praline', 3, 'Aube-Haute'), (2, 'Hector Sourdine', 2, 'Val-Muet'), (3, 'Zéphirine', 5, 'Trois-Soupirs'), (21, 'Capitaine Ficelle', 5, 'Aube-Haute'), (45, 'Docteur Ouate', 5, 'Col-Blanc'), (46, 'Mademoiselle Virgule', 1, 'Aube-Haute'), (48, 'Madame Tiède', 5, NULL);\nCREATE TABLE VOYAGE (nuit INT PRIMARY KEY, nom VARCHAR(60), gare VARCHAR(40));\nINSERT INTO VOYAGE VALUES (3, 'MME TIÈDE', 'Val-Muet'), (5, 'Fernand Boulon', 'Col-Blanc'), (9, 'Tiède, veuve', 'Trois-Soupirs'), (14, 'madame tiède', 'Pont-de-Paille'), (18, 'Ursule Tisane', 'Val-Muet'), (30, 'Mme Tiède', 'Gué-Noir');",
  debut: "Oncle Praline baisse la voix. « On raconte qu'un voleur voyage la nuit. Il ne prend ni l'or ni les montres. Il prend les œufs de dragon. On l'appelle le Gobeur. » Il frissonne, reprend un caramel, et t'en tend un. « Alors, moi, une boîte et des gants, à minuit… »",
  but: "Découvre qui dort à côté de la porte 47.",
  etapes: [
    {
      type: "requete",
      recit: "La porte 47 est au wagon 5, tout au bout : là où dorment les derniers arrivés. Il y a des dizaines de passagers à bord. On ne va pas tous les réveiller.",
      demande: "Qui dort au wagon 5 <em>et</em> porte un numéro plus grand que 40 ? Montre leurs noms.",
      tables: "PASSAGER (idPassager, nom, wagon, descente)",
      solution: "SELECT nom FROM PASSAGER WHERE wagon = 5 AND idPassager > 40;",
      faux: [
        { t: "SELECT nom FROM PASSAGER WHERE wagon = 5;", non: "Tout le wagon ! Il faut une seconde condition, et que les deux soient vraies." },
        { t: "SELECT nom FROM PASSAGER WHERE wagon = 5 OR idPassager > 40;", non: "Avec <code>OR</code>, une seule condition suffit : Mademoiselle Virgule n'a rien à faire là, elle dort au 1." },
        { t: "SELECT nom WHERE wagon = 5 AND idPassager > 40 FROM PASSAGER;", non: "D'abord la table, ensuite le tamis : <code>WHERE</code> vient après <code>FROM</code>." }
      ],
      indices: [
        "On choisit la colonne, la table, puis on filtre.",
        "Deux conditions, reliées par « et », en anglais.",
        "« Plus grand que » s'écrit d'un seul signe."
      ],
      reussite: "Deux noms. Le docteur Ouate ronfle si fort que les vitres répondent. Il reste Madame Tiède, la dame qui a couru sur le quai.",
      trouve: "<code>WHERE … AND …</code> : les deux conditions doivent être vraies."
    },
    {
      type: "requete",
      recit: "Chaque billet dit où l'on descend. « Quelqu'un qui prépare un mauvais coup ne le dit pas », souffle Oncle Praline. Un voyageur a laissé la case vide. Tison pense que c'est lui. Il n'a pas de billet.",
      demande: "Montre le nom de qui n'a pas de <code>descente</code>.",
      tables: "PASSAGER (idPassager, nom, wagon, descente)",
      solution: "SELECT nom FROM PASSAGER WHERE descente IS NULL;",
      faux: [
        { t: "SELECT nom FROM PASSAGER WHERE descente = NULL;", non: "<code>NULL</code> veut dire « on ne sait pas ». Et « on ne sait pas » n'est égal à rien, pas même à lui. Il y a une autre façon de le demander." },
        { t: "SELECT nom FROM PASSAGER WHERE descente IS NOT NULL;", non: "Tu as ceux qui l'ont écrite. On cherche l'inverse." }
      ],
      indices: [
        "Une case vide n'est ni un zéro, ni un texte vide.",
        "Le signe égal ne marche pas avec elle.",
        "Deux mots : « est », puis « rien », en anglais."
      ],
      reussite: "Madame Tiède. Pas de gare d'arrivée. Elle entrouvre sa porte, voit Oncle Praline derrière toi, et la referme. Elle n'a pas eu l'air méchante. Elle a eu l'air inquiète.",
      trouve: "Une case vide se cherche avec <code>IS NULL</code>, jamais avec <code>= NULL</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Les vieux carnets du train. Une nuit après l'autre, on y a noté les voyageurs, comme on voulait : en majuscules, à l'envers, à moitié. « Elle est là-dedans, je le sens », dit Oncle Praline.",
      demande: "Quel motif la retrouve partout, sans en oublier ?",
      montre: ["SELECT nuit, nom FROM VOYAGE", "WHERE nom LIKE @;"],
      choix: [
        { t: "'Tiède%'", non: "« Commence par Tiède » : il ne reste que la nuit où l'on a écrit son nom à l'envers." },
        { t: "'%tiède'", non: "« Finit par tiède ». La veuve du neuf t'échappe." },
        { t: "'%tiède%'", oui: true },
        { t: "'tiède'", non: "Sans joker, il faut que tout le texte soit celui-là, et rien d'autre." }
      ],
      preuve: { lang: "mysql" },
      indices: [
        "Le joker <code>%</code> remplace n'importe quelle suite de lettres, même vide.",
        "Il peut y avoir quelque chose avant son nom, et quelque chose après.",
        "Les majuscules, ici, ne comptent pas."
      ],
      reussite: "Quatre fois. Tu as écrit « tiède », et le registre a trouvé « TIÈDE » : pour lui, c'est la même. Elle a pris ce train quatre nuits. Elle, elle n'en a rien dit.",
      trouve: "<code>LIKE '%mot%'</code> cherche partout dans le texte. Majuscules ou minuscules : MySQL n'y regarde pas."
    },
    {
      type: "requete",
      recit: "« Et où descendait-elle ? » Oncle Praline a posé son sachet. C'est la première fois. « Pas la nuit 30, elle est trop vieille. Les trois autres. »",
      demande: "Montre les gares où elle est descendue, entre la nuit 1 et la nuit 21.",
      tables: "VOYAGE (nuit, nom, gare)",
      solution: "SELECT gare FROM VOYAGE WHERE nom LIKE '%tiède%' AND nuit BETWEEN 1 AND 21;",
      faux: [
        { t: "SELECT gare FROM VOYAGE WHERE nom LIKE '%tiède%';", non: "La nuit 30 est restée. Il faut aussi un intervalle." },
        { t: "SELECT gare FROM VOYAGE WHERE nuit BETWEEN 1 AND 21;", non: "Voilà tout le monde. On ne cherche qu'elle." },
        { t: "SELECT gare FROM VOYAGE WHERE nom = 'Madame Tiède' AND nuit BETWEEN 1 AND 21;", non: "Une seule nuit. Les autres fois, on l'avait notée autrement : reprends le motif." }
      ],
      indices: [
        "Deux conditions, reliées par « et ».",
        "La première, tu viens de la trouver.",
        "La seconde dit « compris entre », en anglais, avec les deux bornes."
      ],
      reussite: "Trois villages. Tison devient tout pâle. « À chaque fois, il y avait un œuf de dragon. — Et après son passage ? » Tison avale sa salive. « Après, il n'y en avait plus. »"
    }
  ],
  fin: "Oncle Praline hoche la tête, très triste. « Trois villages. Trois œufs. » Derrière la porte, on n'entend rien. Puis, tout bas, une voix qui chantonne. Une berceuse. Elle s'arrête net quand le parquet craque.",
  acquis: "Tu sais filtrer des lignes, chercher une case vide, un morceau de nom, un intervalle.",
  suite: "« Il faut savoir ce qu'il y a dans cette boîte, dit Oncle Praline. Sans la toucher, bien sûr. On est polis. » Tison lève une patte. « On peut la peser ? »"
};
