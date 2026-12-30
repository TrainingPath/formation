/* Leçon 4 — « Personne au numéro 47 », épisode 4 : SELECT, la projection, DISTINCT, CONCAT, les alias.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "La bouillotte",
  decor: "veilleuse-couloir",
  moteur: "mysql",
  avant: "La Veilleuse roule. Quarante-sept passagers sont montés, et la dernière porte le numéro 48. Le 47 manque, et un numéro donné n'est jamais redonné. Agrafe s'en va dès qu'on lui en parle. Oncle Praline, le gros monsieur aux bonbons, propose de t'aider.",
  base: "CREATE TABLE PASSAGER (idPassager INT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(60) NOT NULL, wagon INT NOT NULL, prix DECIMAL(6,2) NOT NULL);\nINSERT INTO PASSAGER VALUES (1, 'Oncle Praline', 3, 12.50), (2, 'Hector Sourdine', 2, 12.50), (3, 'Zéphirine', 5, 9.00), (45, 'Docteur Ouate', 5, 12.50), (46, 'Mademoiselle Virgule', 1, 9.00), (48, 'Madame Tiède', 5, 12.50);",
  debut: "Minuit cinq. Tout le monde cherche son lit. On se cogne, on s'excuse, on ouvre la mauvaise porte. « Des étiquettes ! dit Agrafe. Un nom sur chaque porte, et qu'on n'en parle plus. » Elle te donne la première page du registre, et la dernière. Elle garde les clés du fourgon.",
  but: "Mets un nom sur chaque porte.",
  etapes: [
    {
      type: "requete",
      recit: "Sur une porte, il faut savoir qui dort là, et dans quel wagon. Rien d'autre. Le prix du billet, c'est entre le passager et sa bourse.",
      demande: "Montre seulement le nom et le wagon de chaque passager, dans cet ordre.",
      tables: "PASSAGER (idPassager, nom, wagon, prix)",
      solution: "SELECT nom, wagon FROM PASSAGER;",
      faux: [
        { t: "SELECT * FROM PASSAGER;", non: "L'étoile prend tout, le prix compris. Nomme les deux colonnes que tu veux." },
        { t: "SELECT nom wagon FROM PASSAGER;", non: "Sans virgule, <code>wagon</code> devient un surnom de <code>nom</code>. Regarde : il n'y a qu'une colonne." },
        { t: "SELECT wagon, nom FROM PASSAGER;", non: "Les colonnes sortent dans l'ordre où tu les nommes. Le nom d'abord." }
      ],
      indices: [
        "On nomme les colonnes, puis on dit de quelle table elles viennent.",
        "Une virgule sépare deux colonnes.",
        "Et pas de virgule après la dernière."
      ],
      reussite: "Six portes, six noms. Le docteur Ouate dort déjà, debout. Mademoiselle Virgule demande s'il est bien utile de dormir, et si oui, pourquoi.",
      trouve: "<code>SELECT colonne, colonne FROM table</code> : on ne montre que ce qu'on nomme."
    },
    {
      type: "requete",
      recit: "« Et les lampes ? On n'éclaire que les wagons où quelqu'un dort », dit Agrafe. Le registre répète trois fois le wagon 5. Tison propose d'y allumer trois lampes. Il aime beaucoup les lampes.",
      demande: "Quels wagons sont occupés ? Chacun une seule fois.",
      tables: "PASSAGER (idPassager, nom, wagon, prix)",
      solution: "SELECT DISTINCT wagon FROM PASSAGER;",
      faux: [
        { t: "SELECT wagon FROM PASSAGER;", non: "Le wagon 5 sort trois fois. Un mot de plus enlève les répétitions." },
        { t: "SELECT DISTINCT nom, wagon FROM PASSAGER;", non: "Avec le nom, chaque ligne est différente : il n'y a plus rien à enlever." }
      ],
      indices: [
        "Une seule colonne suffit.",
        "Juste après <code>SELECT</code>, un mot dit : « sans doublon ».",
        "En anglais, il veut dire « différent »."
      ],
      reussite: "1, 2, 3 et 5. Personne au wagon 6 : c'est le fourgon, on n'y met que des bagages. « Alors pourquoi y a-t-il de la lumière sous la porte ? » demande Tison.",
      trouve: "<code>SELECT DISTINCT</code> : chaque valeur une seule fois."
    },
    {
      type: "toucher", code: true,
      recit: "L'imprimante à étiquettes attend un seul texte par porte : le nom, un tiret, le wagon. Flâne a déjà essayé, avec des <code>+</code>. Les étiquettes disent toutes : 3, 2, 5…",
      demande: "Comment coller les morceaux bout à bout ?",
      montre: ["SELECT @ AS etiquette", "FROM PASSAGER;"],
      choix: [
        { t: "nom + ' - ' + wagon", non: "Avec un <code>+</code>, MySQL additionne. Un nom, pour lui, vaut zéro : il ne reste que le wagon." },
        { t: "CONCAT(nom, ' - ', wagon)", oui: true },
        { t: "CONCAT(nom ' - ' wagon)", non: "Trois morceaux, donc deux virgules : il faut les séparer." },
        { t: "DISTINCT(nom, wagon)", non: "Ça, c'était pour les lampes." }
      ],
      preuve: { lang: "mysql" },
      indices: [
        "En MySQL, <code>+</code> ne sert qu'aux nombres.",
        "Pour du texte, il y a une fonction.",
        "Ses morceaux sont entre parenthèses, séparés par des virgules."
      ],
      reussite: "« Oncle Praline - 3 ». Il la caresse du pouce, il est ému. « C'est la première fois qu'on m'écrit sur une porte. » Tison en veut une aussi. Il l'a.",
      trouve: "<code>CONCAT(a, b, c)</code> colle des morceaux. <code>+</code>, lui, additionne."
    },
    {
      type: "requete", nomme: true,
      recit: "Dernière série : Agrafe veut le numéro d'un côté, l'étiquette de l'autre, et des titres propres en haut des colonnes. « Le registre a ses noms. Nous, on a des yeux. »",
      demande: "Montre <code>idPassager</code> sous le nom <code>numero</code>, puis <code>etiquette</code> : le nom, « <code>, wagon </code> », et le wagon.",
      tables: "PASSAGER (idPassager, nom, wagon, prix)",
      solution: "SELECT idPassager AS numero, CONCAT(nom, ', wagon ', wagon) AS etiquette FROM PASSAGER;",
      faux: [
        { t: "SELECT idPassager, CONCAT(nom, ', wagon ', wagon) AS etiquette FROM PASSAGER;", non: "La première colonne porte encore son nom de registre. Donne-lui un surnom." },
        { t: "SELECT idPassager AS numero, CONCAT(nom, wagon) AS etiquette FROM PASSAGER;", non: "« Zéphirine5 » ? Il manque les mots entre les deux." },
        { t: "SELECT idPassager AS numero, nom AS etiquette FROM PASSAGER;", non: "L'étiquette dit qui, mais pas où. Colle le wagon derrière." }
      ],
      indices: [
        "Deux colonnes, chacune avec son surnom, séparées par une virgule.",
        "Le mot du surnom a deux lettres.",
        "La seconde se fabrique : trois morceaux collés, dont celui du milieu entre apostrophes."
      ],
      reussite: "1, 2, 3… 45, 46, 48. Les étiquettes tombent dans ta main, encore chaudes. Il y en a une par porte. Il te reste une porte."
    }
  ],
  fin: "Tout au bout du wagon 5, il y a une plaque de cuivre, et pas de nom : 47. Tison frappe. Personne. Vous poussez la porte. Le lit est fait, la couverture bien tirée. Tison glisse une patte dessous et la retire. « C'est chaud. » C'est une bouillotte.",
  acquis: "Tu sais choisir tes colonnes, enlever les doublons, coller du texte, et donner un surnom.",
  suite: "« Un lit chaud, et personne dedans ! » Oncle Praline choisit un caramel, longuement. « Donc, quelqu'un est attendu. » Au fond du couloir, une porte se referme sans bruit. Tu as eu le temps de voir une boîte. Et des gants."
};
