/* Leçon 13 — « Personne au numéro 47 », épisode 13 : UNION, UNION ALL, INTERSECT, EXCEPT, trier un résultat combiné.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Entrés, jamais sortis",
  decor: "veilleuse-couloir",
  decorFin: "veilleuse-tunnel",
  moteur: "mysql",
  avant: "L'œuf de Vesprée a disparu du fourgon. Il vit quatre heures hors du nid, pas une de plus. Agrafe savait qu'il était là, et ne veut rien dire « tant qu'il est là ». Derrière toi, il y avait Oncle Praline, et Tison sur son coussin.",
  base: "CREATE TABLE ENTREE (nom VARCHAR(40) PRIMARY KEY);\nINSERT INTO ENTREE VALUES ('Agrafe'), ('Hector Sourdine'), ('Madame Tiède'), ('Oncle Praline'), ('Tison');\nCREATE TABLE SORTIE (nom VARCHAR(40) PRIMARY KEY);\nINSERT INTO SORTIE VALUES ('Agrafe'), ('Hector Sourdine'), ('Madame Tiède');\nCREATE TABLE BAR (nom VARCHAR(40) PRIMARY KEY);\nINSERT INTO BAR VALUES ('Docteur Ouate'), ('Hector Sourdine'), ('Oncle Praline'), ('Zéphirine');",
  debut: "Trois heures moins cinq. Le carnet de Flâne dit ce que Flâne a vu. Mais la porte du fourgon, elle, a une poinçonneuse : un coup quand on tourne la poignée, un coup quand on ressort. « Elle ne sait pas mentir, dit Agrafe. Elle n'a pas d'imagination. »",
  but: "Compare les listes, et trouve qui n'est pas ressorti.",
  etapes: [
    {
      type: "requete", trie: true,
      recit: "On commence large. Qui était debout, à cette heure-là ? Ceux qui ont touché la porte du fourgon, et ceux qui étaient au bar. Il y en a qui ont fait les deux : les noctambules bougent beaucoup.",
      demande: "Réunis les noms d'<code>ENTREE</code> et de <code>BAR</code> en une seule liste sans doublon, rangée de A à Z.",
      tables: "ENTREE (nom), BAR (nom)",
      solution: "SELECT nom FROM ENTREE\nUNION\nSELECT nom FROM BAR\nORDER BY nom;",
      faux: [
        { t: "SELECT nom FROM ENTREE\nUNION ALL\nSELECT nom FROM BAR\nORDER BY nom;", non: "Hector et Oncle Praline sortent deux fois. Avec <code>ALL</code>, on garde tout ; sans lui, MySQL enlève les doublons." },
        { t: "SELECT nom FROM ENTREE\nORDER BY nom\nUNION\nSELECT nom FROM BAR;", non: "Un seul tri, et tout à la fin : c'est la liste entière qu'on range." },
        { t: "SELECT nom FROM ENTREE, BAR\nORDER BY nom;", non: "Deux tables côte à côte, et deux colonnes du même nom. On veut les empiler l'une sur l'autre." }
      ],
      indices: [
        "Deux requêtes toutes simples, et un mot entre les deux.",
        "Ce mot veut dire « réunion ».",
        "Le tri vient après la seconde, et vaut pour tout le monde."
      ],
      reussite: "Sept personnes debout. Cela fait beaucoup de monde pour trois heures du matin. « Personne ne dort jamais, dans ce train », soupire Agrafe. Au fond du couloir, le docteur Ouate la contredit en ronflant.",
      trouve: "<code>UNION</code> empile deux listes et enlève les doublons ; un seul <code>ORDER BY</code>, à la fin."
    },
    {
      type: "toucher", code: true,
      recit: "« J'étais au bar toute la nuit », dit Oncle Praline. C'est vrai, son nom y est. Mais être sur une liste n'empêche pas d'être sur l'autre.",
      demande: "Quel mot ne garde que ceux qui sont sur les <em>deux</em> listes ?",
      montre: ["SELECT nom FROM BAR", "@", "SELECT nom FROM ENTREE;"],
      choix: [
        { t: "UNION", non: "Celui-là réunit tout le monde : sur une liste, ou sur l'autre." },
        { t: "EXCEPT", non: "« Sauf » : il reste ceux du bar qui n'ont jamais touché la porte." },
        { t: "INTERSECT", oui: true },
        { t: "UNION ALL", non: "Tout le monde, et les répétitions avec." }
      ],
      preuve: { lang: "mysql" },
      indices: [
        "On cherche ce que les deux listes ont en commun.",
        "En français, deux rues qui se croisent forment une…",
        "Le mot anglais commence de la même façon."
      ],
      reussite: "Hector Sourdine, et Oncle Praline. « J'ai tourné la poignée, dit-il, c'était fermé. Je cherchais les toilettes. » Il l'a dit très simplement. Le carnet de Flâne, lui, n'en disait rien.",
      trouve: "<code>INTERSECT</code> : seulement ce qui est dans les deux."
    },
    {
      type: "requete", trie: true,
      recit: "Agrafe veut le ruban entier de la poinçonneuse, coup par coup, dans un seul tableau : chaque nom, et si c'est une entrée ou une sortie. Là, surtout, ne rien enlever.",
      demande: "Empile <code>nom</code> et le mot <code>entrée</code> pour <code>ENTREE</code>, puis <code>nom</code> et le mot <code>sortie</code> pour <code>SORTIE</code>, sans rien enlever. Range par nom.",
      tables: "ENTREE (nom), SORTIE (nom)",
      solution: "SELECT nom, 'entrée' AS sens FROM ENTREE\nUNION ALL\nSELECT nom, 'sortie' FROM SORTIE\nORDER BY nom, sens;",
      faux: [
        { t: "SELECT nom, 'entrée' AS sens FROM ENTREE\nUNION ALL\nSELECT nom FROM SORTIE\nORDER BY nom;", non: "Deux colonnes en haut, une seule en bas. Les deux listes doivent avoir la même forme." },
        { t: "SELECT nom, 'entrée' AS sens FROM ENTREE\nORDER BY nom;", non: "Il manque les sorties. Empile la seconde liste sous la première." },
        { t: "SELECT nom FROM ENTREE\nUNION ALL\nSELECT nom FROM SORTIE\nORDER BY nom;", non: "Huit noms, et on ne sait plus lesquels entrent. Ajoute le mot, comme une colonne." }
      ],
      indices: [
        "Un mot entre apostrophes peut être une colonne : il sera le même sur chaque ligne.",
        "Même nombre de colonnes en haut et en bas.",
        "Pour ne rien enlever, la réunion prend un mot de plus."
      ],
      exige: { motif: "union\\s+all", non: "Le résultat est le bon. Mais on a dit : sans rien enlever. Il y a un mot pour cela, et il va plus vite." },
      reussite: "Huit coups de poinçon. Entrée, sortie. Entrée, sortie. Entrée, sortie. Entrée. Entrée. Agrafe pose le doigt sur le ruban, et le retire aussitôt.",
      trouve: "<code>UNION ALL</code> garde tout. Les deux requêtes ont le même nombre de colonnes."
    },
    {
      type: "requete",
      recit: "Le jour où l'on ment, il reste souvent un bout de ruban. Tison, sur son coussin, demande si l'on ne pourrait pas parler d'autre chose. De météo, par exemple.",
      demande: "Qui est dans <code>ENTREE</code>, mais pas dans <code>SORTIE</code> ?",
      tables: "ENTREE (nom), SORTIE (nom)",
      solution: "SELECT nom FROM ENTREE\nEXCEPT\nSELECT nom FROM SORTIE;",
      faux: [
        { t: "SELECT nom FROM SORTIE\nEXCEPT\nSELECT nom FROM ENTREE;", non: "Personne n'est sorti sans être entré, heureusement. L'ordre compte : la première liste, <em>sauf</em> la seconde." },
        { t: "SELECT nom FROM ENTREE\nINTERSECT\nSELECT nom FROM SORTIE;", non: "Ceux-là sont entrés et ressortis. Tout va bien pour eux." },
        { t: "SELECT nom FROM ENTREE\nUNION\nSELECT nom FROM SORTIE;", non: "Tu les as tous. Enlève ceux qui sont ressortis." }
      ],
      indices: [
        "On prend une liste, et on en retire une autre.",
        "Le mot veut dire « sauf ».",
        "D'abord ceux qui sont entrés."
      ],
      reussite: "Deux noms. Oncle Praline, qui dit n'avoir que tourné la poignée. Et Tison, qui est entré, et qui n'est jamais ressorti. Tison est là, devant toi. « Elle est cassée, votre machine », dit-il."
    }
  ],
  fin: "« Par où es-tu passé ? » demande Agrafe. Tison ouvre la bouche. À ce moment, la dragonne siffle, longuement, et tout devient noir. Le tunnel du Sommeil : quatre minutes sans une étoile. On entend des pas. Un froissement. Un tout petit bruit de papier.",
  acquis: "Tu sais réunir deux listes, garder ce qu'elles ont en commun, ou retirer l'une de l'autre.",
  suite: "La lumière revient. Tout le monde est à sa place. Oncle Praline mâche. Tison n'a pas bougé de son coussin. Mais le carnet de Flâne est ouvert sur la table, à la page des visites. Et la page est blanche."
};
