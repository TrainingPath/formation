/* Leçon 19 — « Ça vient d'en haut », épisode 19 : les types, une contrainte CHECK, un index utile, une vraie table, dans un vrai MySQL.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "Le physique",
  decor: "cases-peignes",
  decorFin: "cases-tiroir",
  moteur: "mysql",
  avant: "Quatre cent douze fiches, et quelqu'un tient à chacune. Le tampon ne tombera que sur les fiches libres. Reste le dernier niveau de la Méthode.",
  debut: "Dimanche. On pousse l'armoire. Troisième niveau : <em>le physique</em>. Il y a un silence. Puis treize chefs se recoiffent. La Licorne polit sa corne. L'Hydre a besoin de sept peignes. « Mais que faites-vous ? dit la vieille dame. Ah. Non. Pas ce physique-là. »",
  but: "Donner à chaque colonne un type, une règle, et du solide.",
  etapes: [
    {
      type: "ecrire",
      recit: "« Physique, cela veut dire : pour de vrai, dit-elle. Dans un vrai logiciel. » Elle dicte des colonnes. L'une d'elles est bizarre. « Pourquoi une planche ? » demande Tison. Elle compte sur ses doigts. « Il en faudra. »",
      demande: "Quel type pour chacune ? V, <code>VARCHAR</code> ; I, <code>INT</code> ; D, <code>DATE</code> ; M, <code>DECIMAL</code>.",
      montre: ["# 1  le nom", "# 2  le jour d'arrivée", "# 3  le nombre de parapluies", "# 4  le prix d'une planche,", "#    au centime près"],
      reponses: ["VDIM", "V D I M", "V, D, I, M"],
      faux: [
        { t: "VDII", non: "Des pièces entières ? La planche est à trois pièces quarante." },
        { t: "VVIM", non: "Dans un texte, le 2 avril vient après le 12 mars, et après le 11 décembre aussi. Une date a son type à elle." }
      ],
      preuve: { lang: "python", dans: ["import re", "sens = [(\"jour\", \"D\"), (\"nombre\", \"I\"), (\"centime\", \"M\"), (\"\", \"V\")]", "print(\"\".join(next(t for mot, t in sens if mot in c) for c in re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]))"], sortie: "VDIM" },
      indices: [
        "Un texte, une date, un nombre entier, un nombre avec des centimes.",
        "Combien de parapluies ? Trois. Jamais trois et demi.",
        "Pour de l'argent, il faut être exact : pas de <code>FLOAT</code>, qui arrondit."
      ],
      reussite: "Trois pièces quarante, tout rond, et pour toujours. « Il en faudra combien, de planches ? » demande le Kraken. « Vous n'avez pas lu l'ordre ? » dit la vieille dame. Si. Mille fois.",
      trouve: "Texte : <code>VARCHAR(n)</code>. Entier : <code>INT</code>. Date : <code>DATE</code>. Argent : <code>DECIMAL</code>, jamais <code>FLOAT</code>."
    },
    {
      type: "toucher", code: true,
      recit: "« Maintenant, les portes », dit-elle. On ne demande plus pourquoi. Autre mesure sa propre tête avec un crayon. « Il y en aura des grandes, et des toutes petites. Mais une porte de zéro centimètre, cela s'appelle un mur. »",
      demande: "Que faut-il ajouter à cette colonne ?",
      montre: ["CREATE TABLE PORTE (", "  idPorte INT PRIMARY KEY AUTO_INCREMENT,", "  hauteur INT NOT NULL @", ");"],
      choix: [
        { t: "DEFAULT 0", non: "Si l'on oublie de mesurer, on obtient un mur." },
        { t: "CHECK (hauteur > 0)", oui: true },
        { t: "UNIQUE", non: "Jamais deux portes de la même taille. Ce serait une jolie rue. Mais les Gaspard sont trois." }
      ],
      preuve: { lang: "mysql", exception: "Check constraint", voir: "INSERT INTO PORTE (hauteur) VALUES (210), (95), (95); INSERT INTO PORTE (hauteur) VALUES (0);" },
      indices: [
        "C'est une règle sur la valeur elle-même.",
        "Il faut que la base vérifie, à chaque fois, toute seule.",
        "« Vérifier », en anglais."
      ],
      reussite: "La base accepte deux mètres dix, accepte quatre-vingt-quinze centimètres, et refuse zéro. On n'a pas eu à le lui rappeler. « Quatre-vingt-quinze, dit Autre, c'est moi. »",
      trouve: "Une contrainte, la base la vérifie toute seule : <code>NOT NULL</code>, <code>UNIQUE</code>, <code>DEFAULT</code>, <code>CHECK</code>."
    },
    {
      type: "toucher",
      recit: "On cherche Flamberge, par son nom. La base relit les quatre cent douze lignes, une à une, depuis le début. « Et si l'on mettait des onglets ? dit la Sphinge. Comme à la fin d'un livre. »",
      demande: "Sur quelle colonne pose-t-on l'index ?",
      choix: [
        { t: "<code>nom</code> : c'est par là qu'on cherche", oui: true },
        { t: "<code>billet</code> : c'est la clé primaire", non: "Elle en a déjà un, toute seule, depuis sa naissance." },
        { t: "Toutes, pour être tranquille", non: "Chaque nouvelle ligne devrait ensuite se ranger dans tous les onglets. Le Kraken demande grâce. De ses huit bras." },
        { t: "Aucune : relire, cela fait de l'exercice", non: "À quatre cent douze, passe encore. À soixante mille hiboux, on y passe la nuit." }
      ],
      indices: [
        "Un index accélère une recherche. Laquelle fait-on, ici ?",
        "Les clés primaires sont servies d'office.",
        "On n'indexe que ce qui sert."
      ],
      reussite: "« Flamberge ? » Il est là avant la fin de la question. « Trois ! » dit la Sphinge. Elle aussi, elle a changé de façon de travailler.",
      trouve: "Un index accélère les recherches et ralentit un peu les écritures : on indexe utile."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et maintenant, celle qui compte », dit-elle. Pas un modèle. Pas un plan. Une vraie table, dans un vrai logiciel, avec de vraies gens dedans. On retient son souffle. L'Hydre retient sept souffles.",
      demande: "Ajoute trois colonnes obligatoires : <code>nom</code>, un texte de 60 signes au plus ; <code>arrivee</code>, une date ; <code>parapluies</code>, un entier, 0 par défaut.",
      montre: ["CREATE TABLE CREATURE (", "  billet INT PRIMARY KEY,", "  @", ");"],
      reponses: ["nom VARCHAR(60) NOT NULL,\narrivee DATE NOT NULL,\nparapluies INT NOT NULL DEFAULT 0"],
      faux: [
        { t: "nom VARCHAR(60),\narrivee DATE,\nparapluies INT DEFAULT 0", non: "Obligatoires : il manque deux mots, trois fois. Sinon, quelqu'un arrivera sans nom." },
        { t: "nom VARCHAR(60) NOT NULL,\narrivee VARCHAR(10) NOT NULL,\nparapluies INT NOT NULL DEFAULT 0", non: "La date en texte : elle se rangerait par ordre alphabétique." },
        { t: "nom VARCHAR(60) NOT NULL,\narrivee DATE NOT NULL,\nparapluies INT NOT NULL", non: "Et ceux qui n'en ont pas ? Il faudrait qu'ils le disent. Ils n'osent pas toujours." }
      ],
      preuve: { lang: "mysql", voir: "DESCRIBE CREATURE;" },
      indices: [
        "Une colonne par ligne : son nom, son type, ses contraintes. Une virgule entre deux.",
        "Obligatoire : <code>NOT NULL</code>.",
        "La dernière n'a pas de virgule après elle, et finit par <code>DEFAULT 0</code>."
      ],
      reussite: "<em>Query OK.</em> C'est petit, c'est gris, et c'est pour de vrai : il y a quelque chose, là où il n'y avait que des idées. Personne ne pense plus à ses cheveux."
    }
  ],
  fin: "Le soir, la vieille dame s'assied derrière ton bureau. « Il est toujours coincé, ce tiroir ? » Elle passe la main dessous. « C'est là qu'il faut taper. » Un coup sec, du plat de la main. Le tiroir s'ouvre. Tison en reste la patte en l'air. Il essayait depuis dix-neuf jours.",
  acquis: "Tu sais passer d'une table dessinée à une table qui existe.",
  suite: "Dedans, une seule feuille. L'ordre n° 1 : l'original. <em>Que personne ne reste sans case.</em> En dessous, la petite flèche. Mais ici, elle est plus grande que sur les tampons. Et en couleurs. On voit très bien la fumée."
};
