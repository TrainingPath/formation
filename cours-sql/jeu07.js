/* Leçon 7 — « Le Registre », épisode 7 : chercher un texte incomplet, une liste, un intervalle, une case vide.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "Les mangeuses d'encre",
  decor: "phalenes",
  avant: "Au treizième étage, une chambre oubliée. Un portrait montre Isaure à côté d'une magicienne sans visage. Et sur les murs, quelque chose mange les mots.",
  debut: "Tu lèves ta bougie. Le mur respire. Des centaines de papillons de nuit, blancs, larges comme la main, sont collés aux mots et boivent leur encre. Des phalènes. La flamme les réveille. Toutes ensemble, elles se tournent vers toi. L'une d'elles se pose sur la queue de Tison, et le bout devient blanc.",
  but: "Découvre ce que cherchent les phalènes, avant que Tison oublie son propre nom.",
  base: `
    CREATE TABLE NOM (nom TEXT, page INT);
    INSERT INTO NOM VALUES ('Brise-Fer', 14), ('Tisane', 21), ('Petit-Croc', 33), ('Brasier', 88), ('Mistral', 45), ('Tison', 70), ('Brasse-Mer', 52), ('Toison', 61), ('Tintamarre', 66), ('Broussaille', 90), ('Gentille', 37), ('Bruyère', 102);
    CREATE TABLE INVENTAIRE (objet TEXT, page INT, etat TEXT, proprietaire TEXT);
    INSERT INTO INVENTAIRE VALUES ('horloge', 12, 'mangé', 'Anselme'), ('première chaise', 80, 'intact', 'Isaure'), ('deuxième chaise', 81, 'mangé', NULL), ('tapis', 40, 'entamé', 'Eudoxie'), ('tasse bleue', 85, 'intact', 'Isaure'), ('tasse ébréchée', 86, 'entamé', NULL),
      ('balance', 78, 'intact', 'Philomène'), ('grand nid', 89, 'entamé', NULL), ('lunette', 93, 'intact', 'Fulgence'), ('manteau de voyage', 98, 'mangé', NULL), ('échelle', 99, 'entamé', 'Barnabé'), ('plume grise', 120, 'intact', NULL), ('chaudron', 134, 'intact', 'Sidoine');`,
  etapes: [
    {
      type: "requete",
      recit: "Tison vacille. « Je m'appelle… ça commence par Ti. Ti-quelque-chose. » Sur le mur, il reste une liste de noms à peu près lisible. Trouve le sien, vite, et dis-le-lui.",
      demande: "Affiche tous les noms qui commencent par « Ti ».",
      tables: "NOM (nom, page)",
      solution: "SELECT nom FROM NOM\nWHERE nom LIKE 'Ti%';",
      attendu: { colonnes: ["nom"], lignes: [["Tisane"], ["Tison"], ["Tintamarre"]] },
      faux: [
        { t: "SELECT nom FROM NOM WHERE nom LIKE '%Ti%';", non: "Ceux-là contiennent « ti » n'importe où. Le sien commence par ces deux lettres." },
        { t: "SELECT nom FROM NOM WHERE nom LIKE 'Ti';", non: "Personne. Après « Ti », dis au registre que la suite peut être n'importe quoi." },
        { t: "SELECT * FROM NOM WHERE nom LIKE 'Ti%';", non: "Les bons noms ! Mais ne demande que le nom : les pages ne l'aideront pas." }
      ],
      indices: [
        "Le signe égal cherche un texte exact. Pour un texte incomplet, il y a un autre mot.",
        "Ce mot, c'est <code>LIKE</code>. Il accepte un signe qui veut dire « n'importe quelle suite ».",
        "Le signe <code>%</code> se met à la place de ce qu'on ne connaît pas."
      ],
      reussite: "« Tisane ! » crie Tison, ravi. Non. « Tintamarre ? » Non plus. « Tison… Tison ! » Sa queue redevient turquoise, d'un coup. Les phalènes reculent d'un pas.",
      trouve: "Quand un nom est retrouvé, les phalènes reculent."
    },
    {
      type: "requete",
      recit: "Plus haut, un nom troué : <strong>Br•s•er</strong>. Chaque phalène a bu une lettre, une seule. Elles y retournent sans cesse, comme si ce nom-là avait meilleur goût.",
      demande: "Affiche le nom et la page de ce mot. Chaque trou vaut exactement une lettre.",
      tables: "NOM (nom, page)",
      solution: "SELECT nom, page FROM NOM\nWHERE nom LIKE 'Br_s_er';",
      attendu: { colonnes: ["nom", "page"], lignes: [["Brasier", 88]] },
      faux: [
        { t: "SELECT nom, page FROM NOM WHERE nom LIKE 'Br%s%er';", non: "Trop de noms : <code>%</code> accepte n'importe quelle longueur. Ici, chaque trou n'a avalé qu'une lettre." },
        { t: "SELECT nom, page FROM NOM WHERE nom LIKE 'Br%';", non: "Cinq noms commencent ainsi. Sers-toi aussi des lettres qui restent après les trous." },
        { t: "SELECT nom, page FROM NOM WHERE nom = 'Br_s_er';", non: "Avec le signe égal, le registre cherche ce nom-là, tirets compris. Il faut un motif." }
      ],
      indices: [
        "Un autre signe remplace un seul caractère, ni plus ni moins.",
        "C'est le tiret bas, <code>_</code>. Il en faut un par trou.",
        "Recopie les lettres qui restent, et mets un tiret bas à la place de chaque point."
      ],
      reussite: "Brasier, page 88. Encore lui ! Tison fixe le mur, la tête penchée. « C'est drôle. J'ai l'impression d'entendre quelqu'un m'appeler de très loin. »",
      trouve: "Le nom le plus attaqué : Brasier, page 88."
    },
    {
      type: "requete",
      recit: "Les phalènes se massent autour de cette page. Dix avant, dix après. Dans cet inventaire de la chambre, Isaure veut savoir ce qu'elles ont déjà abîmé.",
      demande: "Dix pages avant celle de Brasier, dix pages après, affiche les objets dont l'état est « mangé » ou « entamé ».",
      tables: "INVENTAIRE (objet, page, etat, proprietaire)",
      solution: "SELECT objet FROM INVENTAIRE\nWHERE page BETWEEN 78 AND 98 AND etat IN ('mangé', 'entamé');",
      attendu: { colonnes: ["objet"], lignes: [["deuxième chaise"], ["tasse ébréchée"], ["grand nid"], ["manteau de voyage"]] },
      faux: [
        { t: "SELECT objet FROM INVENTAIRE WHERE etat IN ('mangé', 'entamé');", non: "Tout ce qui est abîmé dans la tour ! Limite-toi aux pages proches de celle de Brasier." },
        { t: "SELECT objet FROM INVENTAIRE WHERE page BETWEEN 78 AND 98;", non: "Les bonnes pages, mais tout y est, même ce qui est intact." },
        { t: "SELECT objet FROM INVENTAIRE WHERE page BETWEEN 78 AND 98 AND etat = 'mangé';", non: "Il manque les objets seulement entamés. Deux états comptent, pas un." },
        { t: "SELECT objet FROM INVENTAIRE WHERE page BETWEEN 88 AND 98 AND etat IN ('mangé', 'entamé');", non: "Dix pages après, d'accord. Et les dix pages d'avant ?" }
      ],
      indices: [
        "La page de Brasier est dans ton carnet. Enlève dix, puis ajoute dix : voilà tes deux bornes.",
        "<code>BETWEEN … AND …</code> garde ce qui est entre deux bornes, bornes comprises.",
        "<code>IN</code>, suivi d'une liste entre parenthèses, accepte plusieurs valeurs d'un coup."
      ],
      reussite: "Une chaise, mais pas l'autre. Une tasse, mais pas l'autre. Tu relis deux fois. Elles ne mangent pas au hasard. Elles choisissent.",
      trouve: "Les phalènes choisissent : une chaise sur deux, une tasse sur deux."
    },
    {
      type: "requete",
      recit: "Pourquoi cette chaise, et pas sa voisine ? Isaure passe un doigt sur la dernière colonne de l'inventaire. Par endroits, il n'y a rien. Pas un mot effacé. Rien.",
      demande: "Affiche les objets qui n'ont <strong>aucun</strong> propriétaire.",
      tables: "INVENTAIRE (objet, page, etat, proprietaire)",
      solution: "SELECT objet FROM INVENTAIRE\nWHERE proprietaire IS NULL;",
      attendu: { colonnes: ["objet"], lignes: [["deuxième chaise"], ["tasse ébréchée"], ["grand nid"], ["manteau de voyage"], ["plume grise"]] },
      faux: [
        { t: "SELECT objet FROM INVENTAIRE WHERE proprietaire = NULL;", non: "Rien ne s'affiche. Une case vide n'est égale à rien, même pas à une autre case vide : elle se teste autrement." },
        { t: "SELECT objet FROM INVENTAIRE WHERE proprietaire IS NOT NULL;", non: "Ceux-là appartiennent tous à quelqu'un. On cherche les autres." },
        { t: "SELECT * FROM INVENTAIRE WHERE proprietaire IS NULL;", non: "Les bonnes lignes ! Ne garde que le nom des objets." }
      ],
      indices: [
        "Une case vide porte un nom, en SQL. Ce n'est ni zéro, ni un texte sans lettres.",
        "Elle ne se compare pas avec le signe égal. On dit qu'elle <strong>est</strong> vide.",
        "« Est », en anglais : <code>IS</code>. Puis le mot qui veut dire « rien »."
      ],
      reussite: "La chaise. La tasse. Le grand nid. Le manteau de voyage. Et une plume grise. Tu te tournes vers le portrait, vers ce visage effacé. La Main grise vivait ici."
    }
  ],
  fin: "Les phalènes fondent sur Tison. Une manche grise s'interpose. Un souffle : la bougie s'éteint, et dans le noir, les ailes se taisent, perdues. Quand tu rallumes, il n'y a plus personne. Par terre, un bout de manche, troué de blanc. La Main grise vient de sauver Tison.",
  acquis: "Tu sais chercher un texte incomplet, une valeur dans une liste ou un intervalle, et une case vide.",
  suite: "Elle ne fuyait donc pas la lumière : elle éteignait ce qui attire les phalènes ! Mais qui est-elle ? En bas, Isaure vide le placard de la cuisine, et pâlit. « Nous sommes sept magiciens. » Sur la table, il y a trop de tasses. Il va falloir compter. Vraiment compter."
};
