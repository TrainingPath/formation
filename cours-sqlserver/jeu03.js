/* Leçon 3 — « Où tombe la fièvre », épisode 3 : INSERT sans la colonne IDENTITY, SCOPE_IDENTITY(), OUTPUT inserted, INSERT … SELECT.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "Un numéro au poignet",
  decor: "fievre-file",
  decorFin: "fievre-brisquard",
  moteur: "sqlserver",
  avant: "Au-dessus de la porte, six points d'interrogation : le nom de quelqu'un, en six lettres, que le registre n'a pas su lire. « C'est bien, six lettres », a dit Bouillotte. Et dans l'entrée, la page des arrivées est prête.",
  base: "CREATE TABLE PATIENT (idPatient INT IDENTITY(1,1) PRIMARY KEY, nom NVARCHAR(40), lit INT, fievre SMALLINT NOT NULL);\nSET IDENTITY_INSERT PATIENT ON;\nINSERT INTO PATIENT (idPatient, nom, lit, fievre) VALUES (1, NULL, 0, 32767), (10961, N'Brisquard', 1, 0), (10994, N'Pépite', 7, 4), (10997, N'Grêlon', 9, 5), (11002, N'Tubercule', 12, 2);\nSET IDENTITY_INSERT PATIENT OFF;\nCREATE TABLE DEPART (nom NVARCHAR(40));",
  debut: "La file fait trois fois le tour de la maison. Elle suit le chemin d'herbe verte, parce qu'il est au sec. « Un par un, dit la Doyenne. Un nom, un lit, un bracelet. Et l'on ne mélange pas : la dernière fois, un troll a reçu le lait d'un bébé dragon. Il en a redemandé pendant un an. »",
  but: "Inscris tout le monde, et trouve un lit de plus.",
  etapes: [
    {
      type: "requete",
      recit: "Le premier est un grand magicien maigre, très poli. Il ouvre la bouche pour dire son nom, et il éternue. Ta manche droite devient violette. « Zinzolin, dit-il. Pardon. C'est mon nom, et c'est aussi la couleur. »",
      demande: "Ajoute <code>Zinzolin</code> dans <code>PATIENT</code> : lit 3, fièvre 4. Pour le numéro, laisse faire le registre.",
      tables: "PATIENT (idPatient, nom, lit, fievre)",
      solution: "INSERT INTO PATIENT (nom, lit, fievre)\nVALUES (N'Zinzolin', 3, 4);",
      voir: "SELECT * FROM PATIENT;",
      faux: [
        { t: "INSERT INTO PATIENT (idPatient, nom, lit, fievre)\nVALUES (12, N'Zinzolin', 3, 4);", non: "Le registre numérote tout seul, et il y tient. Ne parle pas du numéro : ni dans la liste, ni dans les valeurs." },
        { t: "INSERT INTO PATIENT (nom, lit, fievre)\nVALUES (N'Zinzolin', 4, 3);", non: "Lit 4, trois degrés… Tu as croisé les deux nombres. Les valeurs suivent l'ordre des colonnes." },
        { t: "INSERT INTO PATIENT (nom, lit, fievre)\nVALUES (N'Zinzolin', 3);", non: "Trois colonnes annoncées, deux valeurs données. Le registre recompte sur ses doigts." }
      ],
      indices: [
        "La table, les colonnes entre parenthèses, puis les valeurs.",
        "Trois colonnes seulement : celle du numéro se remplit sans toi.",
        "Un texte se met entre apostrophes, avec un <code>N</code> devant."
      ],
      reussite: "Numéro 11 003. Onze mille deux personnes sont donc passées ici avant lui. Zinzolin s'excuse encore, et éternue. Tison devient violet. Il se regarde dans une cuillère, et trouve que ça lui va.",
      trouve: "On ne donne jamais la colonne <code>IDENTITY</code> : le registre la remplit."
    },
    {
      type: "ecrire", comme: "code",
      base: "INSERT INTO PATIENT (nom, lit, fievre) VALUES (N'Zinzolin', 3, 4);",
      recit: "Il faut un bracelet par poignet, avec le numéro dessus. Seulement, ce numéro, c'est le registre qui l'a choisi, et il ne te l'a pas dit. La sorcière à la luge s'est déjà endormie. Elle ronfle des recettes.",
      demande: "Écris la fonction qui rend le numéro que tu viens de faire créer.",
      montre: ["INSERT INTO PATIENT (nom, lit, fievre)", "VALUES (N'Bergamote', 5, 3);", "SELECT @ AS bracelet;"],
      reponses: ["SCOPE_IDENTITY()"],
      faux: [
        { t: "LAST_INSERT_ID()", non: "Celle-là habite chez MySQL. Ici, elle ne connaît personne." },
        { t: "MAX(idPatient)", non: "Il manque un <code>FROM</code>. Et même avec : si quelqu'un d'autre inscrit au même moment, le plus grand numéro n'est plus le tien." },
        { t: "SCOPE_IDENTITY", non: "C'est elle ! Mais une fonction s'appelle avec ses parenthèses, même vides." }
      ],
      exige: { motif: "\\(\\s*\\)", non: "C'est le bon numéro, cette nuit. Demande-le plutôt à la fonction de la leçon : elle le rendra aussi demain." },
      preuve: { lang: "sqlserver" },
      indices: [
        "Deux mots collés par un trait bas.",
        "Le second est celui qui numérote les lignes.",
        "Le premier veut dire « portée » : le numéro né <em>ici</em>, pas chez le voisin."
      ],
      reussite: "11 004. Tu noues le bracelet sans la réveiller. « Trop de sel », dit-elle. Son lit est déjà tiède : Bouillotte s'y est assis une minute, « pour enlever le froid ».",
      trouve: "<code>SCOPE_IDENTITY()</code> : le numéro que <em>tu</em> viens de faire créer."
    },
    {
      type: "requete",
      base: "INSERT INTO PATIENT (nom, lit, fievre) VALUES (N'Zinzolin', 3, 4);\nINSERT INTO PATIENT (nom, lit, fievre) VALUES (N'Bergamote', 5, 3);",
      recit: "Les trois frères Marmotin partagent un chandail, une fièvre et un avis sur tout. Pour le registre, cela fait une ligne. « Vite, dit le premier. — Le numéro, dit le deuxième. — Tout de suite », dit le troisième.",
      demande: "Ajoute <code>Marmotin</code>, lit 10, fièvre 3 ; et que le <em>même</em> ordre te rende son <code>idPatient</code> et son <code>nom</code>.",
      tables: "PATIENT (idPatient, nom, lit, fievre)",
      solution: "INSERT INTO PATIENT (nom, lit, fievre)\nOUTPUT inserted.idPatient, inserted.nom\nVALUES (N'Marmotin', 10, 3);",
      faux: [
        { t: "INSERT INTO PATIENT (nom, lit, fievre)\nVALUES (N'Marmotin', 10, 3);", non: "Ils sont inscrits, mais le registre n'a rien répondu. Trois pieds tapent par terre." },
        { t: "INSERT INTO PATIENT (nom, lit, fievre)\nVALUES (N'Marmotin', 10, 3)\nOUTPUT inserted.idPatient, inserted.nom;", non: "Trop tard : à cet endroit, la phrase est finie. Il se glisse entre les colonnes et les valeurs." },
        { t: "INSERT INTO PATIENT (nom, lit, fievre)\nOUTPUT idPatient, nom\nVALUES (N'Marmotin', 10, 3);", non: "Le numéro de qui ? Dis au registre que tu parles de la ligne qu'il vient d'ajouter." }
      ],
      exige: { motif: "\\boutput\\b", non: "Le résultat y est, en deux phrases. Les Marmotin n'ont pas cette patience : un seul ordre, qui ajoute <em>et</em> qui répond." },
      indices: [
        "Un mot de plus, entre les colonnes et les valeurs.",
        "<code>OUTPUT</code> : « renvoie-moi ».",
        "La ligne ajoutée s'appelle <code>inserted</code>. Un point, et sa colonne."
      ],
      reussite: "11 005. Trois poignets, un seul bracelet, très long : ils sont enchantés. La Doyenne compte les lits du bout du doigt. Quinze. Elle arrive trop vite au bout.",
      trouve: "<code>INSERT … OUTPUT inserted.col VALUES …</code> : l'ordre ajoute, et répond."
    },
    {
      type: "requete",
      recit: "Plus un lit, et ça frappe encore. « Ceux qui n'ont pas de fièvre rentrent chez eux. Recopie leurs noms sur la page des départs. Tous, d'un seul geste. » Au lit 1, une couverture se met à trembler.",
      demande: "Ajoute dans <code>DEPART</code> (colonne <code>nom</code>) le nom de tous les patients dont la <code>fievre</code> vaut 0.",
      tables: "PATIENT (idPatient, nom, lit, fievre) · DEPART (nom)",
      solution: "INSERT INTO DEPART (nom)\nSELECT nom FROM PATIENT WHERE fievre = 0;",
      voir: "SELECT nom FROM DEPART;",
      faux: [
        { t: "INSERT INTO DEPART (nom)\nVALUES (SELECT nom FROM PATIENT WHERE fievre = 0);", non: "<code>VALUES</code> attend des valeurs écrites à la main. Une requête prend sa place, elle ne se met pas dedans." },
        { t: "INSERT INTO DEPART (nom)\nSELECT nom FROM PATIENT;", non: "Tout le monde dehors, dans la neige ! Même Pépite. Il manque la condition." },
        { t: "SELECT nom FROM PATIENT WHERE fievre = 0;", non: "Tu as regardé, sans rien recopier. La page des départs est toujours blanche." }
      ],
      indices: [
        "Deux morceaux : où l'on range, puis ce que l'on range.",
        "Pas de <code>VALUES</code> : une requête donne les lignes.",
        "La fin de la phrase choisit : là où la fièvre vaut zéro."
      ],
      reussite: "Un seul nom : Brisquard. « Non ! » Il s'accroche au matelas des quatre pattes. Il ne gémit plus. Il n'a pas l'air malade, il a l'air d'avoir peur. « Je ne peux pas m'en aller. Pas maintenant. »"
    }
  ],
  fin: "« Laissez-le », dit Bouillotte. C'est la première fois qu'on l'entend donner un avis. Il remonte la couverture sur le gros dragon. « Ça va ? — Ça va, chuchote Brisquard. <em>Et toi ?</em> » Bouillotte sourit, et reprend son plateau. Il n'a pas répondu. Tu te dis que ce n'est rien.",
  acquis: "Tu sais ajouter des lignes, récupérer le numéro qu'elles reçoivent, et en recopier d'une table à l'autre.",
  suite: "Au matin, tout le monde a faim. Quinze lits, quinze bols de soupe, quinze étiquettes : la machine se met en route. Elle en imprime seize."
};
