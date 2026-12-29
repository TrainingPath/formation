/* Leçon 12 — « Le Registre », épisode 12 : une question à l'intérieur d'une autre.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "Une lumière sous la neige",
  decor: "refuge",
  avant: "La Main grise est la huitième magicienne, celle que tous ont oubliée. Tison est son dragon. Elle se cache dans une grotte « plus profonde que la moyenne ».",
  debut: "Plus que deux nuits. Cendrelune vole si bas que la neige te fouette le visage. La montagne est trouée comme un vieux fromage, et une seule grotte est la bonne. Tison s'est assis tout devant, entre les cornes de Cendrelune, la couronne au vent. Il n'a pas dit une seule fois qu'il n'avait pas peur.",
  but: "Trouve la bonne grotte avant les phalènes.",
  base: `
    CREATE TABLE GROTTE (idGrotte INT PRIMARY KEY, nom TEXT, profondeur INT);
    INSERT INTO GROTTE VALUES (1, 'Dent creuse', 40), (2, 'Puits des Vents', 95), (3, 'Grotte des Échos', 60), (4, 'Gueule d''Ombre', 130), (5, 'Trou du Merle', 15), (6, 'Salle aux Cristaux', 110), (7, 'Ventre du Géant', 150), (8, 'Petite-Soif', 20), (9, 'Puits Sans-Lune', 120), (10, 'Fente du Renard', 30);
    CREATE TABLE EMPREINTE (idEmpreinte INT PRIMARY KEY, idGrotte INT, couleur TEXT);
    INSERT INTO EMPREINTE VALUES (1, 3, 'grise'), (2, 10, 'rousse'), (3, 9, 'grise'), (4, 5, 'rousse'), (5, 6, 'grise'), (6, 9, 'grise'), (7, 4, 'noire'), (8, 2, 'grise');
    CREATE TABLE ESSAIM (idEssaim INT PRIMARY KEY, idGrotte INT);
    INSERT INTO ESSAIM VALUES (1, 6), (2, 2), (3, 7), (4, 5);`,
  etapes: [
    {
      type: "requete",
      recit: "« Une grotte plus profonde que la moyenne », a dit la Fileuse. Pour répondre, il faut d'abord connaître cette moyenne. Deux questions, donc. Mais Cendrelune n'aura pas la force de revenir pour la deuxième.",
      demande: "En un seul ordre, affiche le nom des grottes plus profondes que la profondeur moyenne.",
      tables: "GROTTE (idGrotte, nom, profondeur)",
      solution: "SELECT nom FROM GROTTE\nWHERE profondeur > (SELECT AVG(profondeur) FROM GROTTE);",
      attendu: { colonnes: ["nom"], lignes: [["Puits des Vents"], ["Gueule d'Ombre"], ["Salle aux Cristaux"], ["Ventre du Géant"], ["Puits Sans-Lune"]] },
      faux: [
        { t: "SELECT nom FROM GROTTE WHERE profondeur > AVG(profondeur);", non: "La moyenne se calcule sur toutes les grottes à la fois. Donne-lui sa propre question, entière, entre parenthèses." },
        { t: "SELECT nom FROM GROTTE WHERE profondeur > 100;", non: "Cent ? D'où sort ce nombre ? Ne devine pas : demande la vraie moyenne au registre, entre parenthèses." },
        { t: "SELECT nom FROM GROTTE WHERE profondeur < (SELECT AVG(profondeur) FROM GROTTE);", non: "La question est bien posée, mais ce sont les moins profondes." },
        { t: "SELECT nom FROM GROTTE WHERE profondeur > SELECT AVG(profondeur) FROM GROTTE;" }
      ],
      indices: [
        "Écris d'abord, à part, l'ordre qui affiche la profondeur moyenne.",
        "Cet ordre-là devient une valeur : tu peux le mettre à la place d'un nombre.",
        "Il va juste après le signe <code>&gt;</code>, tout entier, entre parenthèses."
      ],
      reussite: "Cinq grottes s'allument sur la neige. Cinq, sur dix. Cendrelune souffle un peu. Pas longtemps : derrière vous, le nuage blanc a passé la première crête.",
      trouve: "Première condition : plus profonde que la moyenne de toutes les grottes."
    },
    {
      type: "requete",
      recit: "Isaure se penche au-dessus du vide. « Des traces ! » Des pas dans la neige, devant plusieurs grottes. Beaucoup viennent des renards. Quelques-unes sont grises comme la cendre.",
      demande: "Affiche le nom des grottes où l'on a relevé des empreintes grises.",
      tables: "GROTTE (idGrotte, nom, profondeur), EMPREINTE (idEmpreinte, idGrotte, couleur)",
      solution: "SELECT nom FROM GROTTE\nWHERE idGrotte IN (SELECT idGrotte FROM EMPREINTE WHERE couleur = 'grise');",
      attendu: { colonnes: ["nom"], lignes: [["Puits des Vents"], ["Grotte des Échos"], ["Salle aux Cristaux"], ["Puits Sans-Lune"]] },
      faux: [
        { t: "SELECT nom FROM GROTTE WHERE idGrotte = (SELECT idGrotte FROM EMPREINTE WHERE couleur = 'grise');", non: "Une seule grotte : avec le signe égal, le registre s'arrête à la première empreinte. Ici, il y a toute une liste." },
        { t: "SELECT nom FROM GROTTE WHERE idGrotte IN (SELECT idGrotte FROM EMPREINTE);", non: "Tu viens de déranger une famille de renards. Ne garde que les empreintes grises." },
        { t: "SELECT nom FROM GROTTE WHERE idGrotte IN (SELECT idEmpreinte FROM EMPREINTE WHERE couleur = 'grise');", non: "Tu compares le numéro des grottes à celui des empreintes. Il faut le même numéro des deux côtés." }
      ],
      indices: [
        "La question entre parenthèses donne une liste : les numéros des grottes marquées de gris.",
        "Un mot de deux lettres veut dire « fait partie de cette liste ».",
        "<code>WHERE idGrotte IN (…)</code>, et entre les parenthèses, un ordre complet sur <code>EMPREINTE</code>."
      ],
      reussite: "Quatre grottes. Elle brouille les pistes, celle-là. « C'est tout elle », dit Tison, très fier. Puis il s'arrête net. « Comment je le sais, moi ? »",
      trouve: "Deuxième condition : la grotte porte des empreintes grises."
    },
    {
      type: "toucher",
      recit: "Certaines grottes sont déjà blanches de phalènes. Tout le monde parle en même temps, même Fulgence, dans son coquillage. Quatre conseils, et un seul est bon.",
      demande: "Quel ordre donne toutes les grottes qui n'ont <strong>aucun</strong> essaim ?",
      tables: "GROTTE (idGrotte, nom, profondeur), ESSAIM (idEssaim, idGrotte)",
      code: true,
      choix: [
        { t: "SELECT nom FROM GROTTE WHERE idGrotte IN (SELECT idGrotte FROM ESSAIM);", non: "Celui de Tison. Ce sont exactement les grottes où il y a un essaim : tout droit dans la gueule du loup." },
        { t: "SELECT nom FROM GROTTE WHERE idGrotte <> (SELECT idGrotte FROM ESSAIM);", non: "Celui de Fulgence. Il n'écarte que le premier essaim de la liste, et vous envoie dans les autres." },
        { t: "SELECT nom FROM GROTTE WHERE idGrotte NOT IN (SELECT idGrotte FROM ESSAIM);", oui: true },
        { t: "SELECT nom FROM GROTTE WHERE EXISTS (SELECT 1 FROM ESSAIM);", non: "Celui de Cendrelune. « Existe-t-il un essaim quelque part ? » Oui. Donc toutes les grottes passent." }
      ],
      preuve: { lang: "sql", attendu: { colonnes: ["nom"], lignes: [["Dent creuse"], ["Grotte des Échos"], ["Gueule d'Ombre"], ["Petite-Soif"], ["Puits Sans-Lune"], ["Fente du Renard"]] } },
      indices: [
        "La liste entre parenthèses contient les grottes envahies. Tu veux toutes les autres.",
        "Pour une liste, « fait partie » se dit <code>IN</code>. Il y a aussi son contraire.",
        "Son contraire commence par <code>NOT</code>."
      ],
      reussite: "Celui d'Isaure. Cendrelune vire sur l'aile, évite une gueule toute blanche, et remonte dans la tempête.",
      trouve: "Troisième condition : la grotte n'est pas dans la liste des essaims."
    },
    {
      type: "requete",
      recit: "Cendrelune n'en peut plus. Une dernière descente, une seule. Tison ferme les yeux et tend le cou, comme s'il écoutait. « Par là, dit-il. Je crois. Mais vérifie. »",
      demande: "Affiche le nom de la seule grotte qui remplit les trois conditions de ton carnet.",
      tables: "GROTTE (idGrotte, nom, profondeur), EMPREINTE (idEmpreinte, idGrotte, couleur), ESSAIM (idEssaim, idGrotte)",
      solution: "SELECT nom FROM GROTTE\nWHERE profondeur > (SELECT AVG(profondeur) FROM GROTTE)\n  AND idGrotte IN (SELECT idGrotte FROM EMPREINTE WHERE couleur = 'grise')\n  AND idGrotte NOT IN (SELECT idGrotte FROM ESSAIM);",
      attendu: { colonnes: ["nom"], lignes: [["Puits Sans-Lune"]] },
      faux: [
        { t: "SELECT nom FROM GROTTE WHERE profondeur > (SELECT AVG(profondeur) FROM GROTTE) AND idGrotte IN (SELECT idGrotte FROM EMPREINTE WHERE couleur = 'grise');", non: "Trois grottes, dont deux grouillent de phalènes. Il manque la troisième condition." },
        { t: "SELECT nom FROM GROTTE WHERE idGrotte IN (SELECT idGrotte FROM EMPREINTE WHERE couleur = 'grise') AND idGrotte NOT IN (SELECT idGrotte FROM ESSAIM);", non: "La Grotte des Échos ? C'est là que dormait Cendrelune, la première nuit. Elle n'est pas assez profonde." },
        { t: "SELECT nom FROM GROTTE WHERE profondeur > (SELECT AVG(profondeur) FROM GROTTE) AND idGrotte NOT IN (SELECT idGrotte FROM ESSAIM);", non: "Devant la Gueule d'Ombre, les empreintes sont noires, et elles ont des griffes. Fais demi-tour." }
      ],
      indices: [
        "Trois conditions, et les trois doivent être vraies : tu sais les relier.",
        "Chaque condition a sa propre question entre parenthèses.",
        "Une moyenne avec <code>&gt;</code>, une liste avec <code>IN</code>, une autre avec <code>NOT IN</code>, et des <code>AND</code> entre elles."
      ],
      reussite: "Le Puits Sans-Lune. Une simple fente dans la roche, à peine plus large que tes épaules. Et tout en bas, là où il devrait faire noir, une lumière chaude qui bouge."
    }
  ],
  fin: "Des nids. Des dizaines de nids garnis de laine, des lampes, et les bûches de la tour qui crépitent. Des dragons que tout le monde a oubliés dorment là, bien au chaud. Au-dessus de chacun, un nom brodé, pour que quelqu'un, au moins, s'en souvienne. Ce n'était pas une prison.",
  acquis: "Tu sais poser une question à l'intérieur d'une autre, avec une valeur ou avec une liste.",
  suite: "Au fond, une silhouette grise se lève. Elle ouvre la bouche, et rien ne sort : sans nom, pas de voix. Alors elle te tend un vieux journal. Une page sur deux a été arrachée. Les autres, Isaure les porte sur elle depuis vingt ans, sans savoir d'où elles viennent."
};
