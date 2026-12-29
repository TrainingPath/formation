/* Leçon 1 — « Le Registre », épisode 1 : lire une table, puis écrire ses deux premières requêtes.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "La nuit des pages blanches",
  decor: "tour",
  debut: "Première nuit à la Ludothèque, la tour des magiciens de Valbraise. Ici, chaque jeu garde un dragon endormi, et un grand registre les retient tous. Minuit. Une boîte tremble, s'ouvre, et un tout petit dragon en jaillit, les moustaches roussies. « Moi, c'est Tison ! Vite, quelqu'un efface le registre. Une ligne qui disparaît, c'est un dragon que tout le monde oublie ! »",
  but: "Découvre quel dragon vient d'être effacé, et retrouve-le avant l'aube.",
  base: `
    CREATE TABLE JEU (idJeu INT, titre TEXT, dragon TEXT);
    INSERT INTO JEU VALUES (3, 'Runes et Ronces', 'Épine'), (1, 'Le Col des Brumes', 'Brumaille'), (5, 'Le Phare noyé', 'Embrun'), (2, 'Sept Tours', 'Dorégueule');
    CREATE TABLE REFUGE (dragon TEXT, grotte TEXT, mot TEXT, garde TEXT);
    INSERT INTO REFUGE VALUES ('Vieux-Givre', 'Dent creuse', 'silence', 'loup de pierre'), ('Brise-Lame', 'Puits des Vents', 'marée', 'hibou de fer'), ('Cendrelune', 'Grotte des Échos', 'braise', 'main grise');`,
  etapes: [
    {
      type: "toucher",
      recit: "Tison pose deux copies du registre sous la lampe : celle d'hier, et celle de cette nuit. L'encre de la deuxième sent encore le brûlé.",
      demande: "Dans la copie <strong>d'hier</strong>, touche l'enregistrement qui n'existe plus cette nuit.",
      compare: {
        titre: "Cette nuit", colonnes: ["idJeu", "titre", "dragon"],
        lignes: [[3, "Runes et Ronces", "Épine"], [1, "Le Col des Brumes", "Brumaille"], [5, "Le Phare noyé", "Embrun"], [2, "Sept Tours", "Dorégueule"]]
      },
      titre: "Hier", colonnes: ["idJeu", "titre", "dragon"],
      choix: [
        { t: [1, "Le Col des Brumes", "Brumaille"], non: "Brumaille dort toujours : sa ligne est dans les deux copies." },
        { t: [2, "Sept Tours", "Dorégueule"], non: "Dorégueule est encore là cette nuit, tout en bas de l'autre copie." },
        { t: [3, "Runes et Ronces", "Épine"], non: "Épine n'a pas bougé : sa ligne ouvre la copie de cette nuit." },
        { t: [4, "La Nuit des Cendres", "Cendrelune"], oui: true },
        { t: [5, "Le Phare noyé", "Embrun"], non: "Embrun est dans les deux copies. Les lignes ont juste changé de place." }
      ],
      indices: [
        "Un enregistrement, c'est une ligne entière. Prends celles d'hier une par une.",
        "Cherche chaque numéro <code>idJeu</code> dans la copie de cette nuit.",
        "Les numéros 1, 2, 3 et 5 y sont encore."
      ],
      reussite: "La ligne 4 ! « La Nuit des Cendres », et sa dragonne, Cendrelune. Tu cours à l'étagère : la boîte est vide, mais encore tiède.",
      trouve: "Effacée cette nuit : Cendrelune, la dragonne de « La Nuit des Cendres »."
    },
    {
      type: "toucher",
      recit: "Le registre note chaque commande qu'il reçoit. Tison ouvre le journal de la nuit et le parcourt, une griffe sur la bouche.",
      demande: "Touche la ligne du journal qui a effacé Cendrelune.",
      titre: "Journal de la nuit", colonnes: ["heure", "commande", "table"],
      choix: [
        { t: ["22:10", "SELECT", "JEU"], non: "SELECT lit sans jamais rien abîmer. Cherche une commande qui supprime." },
        { t: ["23:40", "CREATE", "REFUGE"], non: "CREATE fabrique une table, elle n'efface rien. Tiens… qui a besoin d'une table secrète en pleine nuit ?" },
        { t: ["23:52", "DELETE", "JEU"], oui: true },
        { t: ["23:55", "INSERT", "REFUGE"], non: "INSERT ajoute une ligne : c'est l'inverse de ce qu'on cherche." }
      ],
      indices: [
        "Quatre commandes, quatre effets : lire, créer une table, supprimer des données, en ajouter.",
        "Celle que tu cherches est de la famille DML, qui touche aux données.",
        "Son nom veut dire « supprimer » en anglais."
      ],
      reussite: "DELETE, à 23 h 52. Et regarde juste en dessous : trois minutes plus tard, quelqu'un ajoute une ligne dans une autre table, <code>REFUGE</code>. On n'a pas détruit Cendrelune. On l'a cachée.",
      trouve: "À 23 h 55, une ligne est apparue dans une table secrète : <code>REFUGE</code>."
    },
    {
      type: "requete",
      recit: "Une table secrète, au cœur de notre propre registre ! Personne n'en connaît le contenu, pas même les noms des colonnes. « Demande-lui tout », souffle Tison.",
      demande: "Affiche <strong>toute</strong> la table <code>REFUGE</code> : chaque colonne, chaque ligne.",
      solution: "SELECT * FROM REFUGE;",
      attendu: { colonnes: ["dragon", "grotte", "mot", "garde"], lignes: [["Vieux-Givre", "Dent creuse", "silence", "loup de pierre"], ["Brise-Lame", "Puits des Vents", "marée", "hibou de fer"], ["Cendrelune", "Grotte des Échos", "braise", "main grise"]] },
      faux: [{ t: "SELECT * FROM JEU;" }, { t: "SELECT dragon FROM REFUGE;" }],
      indices: [
        "Lire sans rien modifier, c'est le travail d'une seule commande.",
        "Un signe veut dire « toutes les colonnes » : l'étoile <code>*</code>.",
        "La forme : <code>SELECT * FROM</code>, puis le nom de la table, puis un point-virgule."
      ],
      reussite: "Trois dragons ! Vieux-Givre et Brise-Lame avaient donc disparu, eux aussi. Et personne ne s'en souvenait : leurs lignes n'étaient plus là pour le rappeler. Un frisson te parcourt le dos.",
      trouve: "<code>REFUGE</code> a quatre colonnes : dragon, grotte, mot, garde. Cendrelune est dans la Grotte des Échos."
    },
    {
      type: "requete",
      recit: "Au pied des grottes, des gardiens de pierre tendent l'oreille. Ils n'écoutent qu'une liste très courte : le nom de la grotte, puis le mot de passe. Une colonne de trop, et la roche se referme.",
      demande: "Affiche seulement la grotte et le mot, dans cet ordre, pour toutes les lignes de <code>REFUGE</code>.",
      solution: "SELECT grotte, mot FROM REFUGE;",
      attendu: { colonnes: ["grotte", "mot"], lignes: [["Dent creuse", "silence"], ["Puits des Vents", "marée"], ["Grotte des Échos", "braise"]] },
      faux: [{ t: "SELECT * FROM REFUGE;" }, { t: "SELECT mot, grotte FROM REFUGE;" }, { t: "SELECT grotte mot FROM REFUGE;" }],
      indices: [
        "Cette fois, plus d'étoile : on nomme les colonnes qu'on veut.",
        "Les noms exacts des colonnes sont dans ton carnet. Entre les deux, il faut un signe.",
        "Une virgule entre les deux colonnes, puis <code>FROM</code> et la table."
      ],
      reussite: "Silence, marée, braise… La roche gronde, et trois portes s'ouvrent en même temps."
    }
  ],
  fin: "Au fond de la Grotte des Échos, Cendrelune soulève une paupière. Vivante ! Vieux-Givre et Brise-Lame la rejoignent, un peu perdus : c'est la première fois depuis des mois qu'on prononce leur nom. Mais sur les écailles de Cendrelune, il y a une trace. L'empreinte d'une main, grise comme la cendre.",
  acquis: "Tu sais lire une table, reconnaître l'effet d'une commande, et écrire un <code>SELECT</code>.",
  suite: "Soudain, Tison se fige. Dans la table <code>REFUGE</code>, une quatrième ligne s'écrit toute seule, lettre après lettre : T… I… S… O… Il te faudrait une table à toi, une table que cette main ne pourrait pas ouvrir. Encore faut-il savoir en fabriquer une."
};
