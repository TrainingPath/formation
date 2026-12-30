/* Leçon 6 — « Personne au numéro 47 », épisode 6 : ORDER BY, LIMIT, OFFSET, la forme abrégée, NULL dans un tri.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "La pesée du viaduc",
  decor: "veilleuse-viaduc",
  moteur: "mysql",
  avant: "Un voleur d'œufs de dragon voyage la nuit : le Gobeur. Madame Tiède a des gants, une boîte, pas de gare d'arrivée, et partout où elle est passée, un œuf a disparu. Il faut savoir ce que contient cette boîte, sans la toucher.",
  base: "CREATE TABLE BAGAGE (idBagage INT PRIMARY KEY, dit VARCHAR(40), kilos DECIMAL(5,1));\nINSERT INTO BAGAGE VALUES (1, 'glacière de pralines', 38.0), (2, 'contrebasse', 42.0), (3, 'carton à chapeaux', 4.5), (4, 'malle du docteur', 38.0), (5, 'cage sans oiseau', 6.0), (6, 'sac de virgules', 9.5), (7, 'valise rouge', NULL), (8, 'coffre à ficelle', 21.0), (9, 'parapluie', 2.5), (10, 'boîte de Mme Tiède', 1.5);",
  debut: "Une heure moins vingt. Le train ralentit : un viaduc, très vieux, très haut. « Trop lourd, on s'arrête ! crie Agrafe. Tous les bagages sur la balance ! » Dehors, la dragonne respire fort. Elle ne regarde pas en bas. Elle, elle vole, d'habitude.",
  but: "Allège le train, et trouve le poids de la boîte.",
  etapes: [
    {
      type: "requete", trie: true,
      recit: "Le pont gémit. On n'a pas le temps de tout sortir : les trois plus lourds iront au milieu du train, et vite. Deux bagages pèsent pareil ; Agrafe veut alors l'ordre des lettres.",
      demande: "Montre <code>dit</code> et <code>kilos</code> des trois bagages les plus lourds, du plus lourd au moins lourd. À poids égal : de A à Z.",
      tables: "BAGAGE (idBagage, dit, kilos)",
      solution: "SELECT dit, kilos FROM BAGAGE ORDER BY kilos DESC, dit LIMIT 3;",
      faux: [
        { t: "SELECT dit, kilos FROM BAGAGE ORDER BY kilos, dit LIMIT 3;", non: "Voilà les plus légers. Le tri monte, si on ne lui dit pas de descendre." },
        { t: "SELECT dit, kilos FROM BAGAGE ORDER BY kilos DESC, dit;", non: "Dans le bon ordre, mais tous. On n'en déplace que trois." },
        { t: "SELECT dit, kilos FROM BAGAGE LIMIT 3;", non: "Trois au hasard. Il faut d'abord les ranger, et ensuite couper." }
      ],
      indices: [
        "On range d'abord, on coupe ensuite.",
        "Deux critères de tri : le poids, puis le nom, séparés par une virgule.",
        "Le poids descend : quatre lettres le disent, juste après lui."
      ],
      reussite: "Une contrebasse, une glacière, une malle. « Trente-huit kilos de pralines ? » dit Tison, plein d'admiration. « Je suis gourmand », dit Oncle Praline. Il la porte lui-même. Il refuse qu'on l'aide.",
      trouve: "<code>ORDER BY a DESC, b LIMIT 3</code> : ranger, départager, puis garder les trois premiers."
    },
    {
      type: "toucher", code: true,
      recit: "Les étiquettes sortent par pages de quatre. Flâne tourne la machine en sifflotant. « Il me faut la page trois », dit Agrafe. Avec la forme courte, celle où l'on se trompe toujours.",
      demande: "Que mettre après <code>LIMIT</code>, pour la page 3 ?",
      montre: ["SELECT idBagage, dit FROM BAGAGE", "ORDER BY idBagage", "LIMIT @;"],
      choix: [
        { t: "3, 4", non: "Tu sautes trois lignes, et non deux pages. Combien y a-t-il de lignes avant la troisième page ?" },
        { t: "4, 8", non: "C'est à l'envers : le premier nombre dit combien on saute, le second combien on prend." },
        { t: "8, 4", oui: true },
        { t: "12, 4", non: "Trois pages sautées : te voilà à la quatrième, et elle est vide." }
      ],
      preuve: { lang: "mysql" },
      indices: [
        "Le premier nombre : combien de lignes on saute.",
        "Avant la page trois, il y a deux pages.",
        "Le second nombre : combien de lignes par page."
      ],
      reussite: "Le parapluie, et la boîte de Madame Tiède. La troisième page n'est pas pleine : il n'y a que dix bagages. Dix ? Agrafe replie vite la page deux.",
      trouve: "<code>LIMIT 8, 4</code>, c'est <code>LIMIT 4 OFFSET 8</code> : on saute huit lignes, on en prend quatre."
    },
    {
      type: "requete", trie: true,
      recit: "« Et les plus légers ? » demande Oncle Praline, comme si de rien n'était. Le vent siffle entre les arches. Tison ferme les yeux, pour ne pas voir le vide. Il oublie qu'il a des ailes.",
      demande: "Montre <code>dit</code> et <code>kilos</code> des deux premiers bagages, du plus léger au plus lourd.",
      tables: "BAGAGE (idBagage, dit, kilos)",
      solution: "SELECT dit, kilos FROM BAGAGE ORDER BY kilos LIMIT 2;",
      faux: [
        { t: "SELECT dit, kilos FROM BAGAGE ORDER BY kilos DESC LIMIT 2;", non: "Tu as repris les plus lourds. Cette fois, on monte." },
        { t: "SELECT dit, kilos FROM BAGAGE LIMIT 2 ORDER BY kilos;", non: "<code>LIMIT</code> est toujours le dernier mot : on coupe quand tout est rangé." }
      ],
      indices: [
        "Le même ordre que tout à l'heure, en plus court.",
        "Un tri qui monte n'a besoin d'aucun mot de plus.",
        "Et deux lignes seulement."
      ],
      reussite: "Un kilo et demi : le poids d'une boîte, et rien d'autre. Et avant elle, une valise rouge, sans poids du tout. Personne ne l'a pesée. Dans un tri, le vide passe devant.",
      trouve: "Une case <code>NULL</code> compte comme la plus petite : elle sort la première quand on monte."
    },
    {
      type: "requete", trie: true, nomme: true,
      recit: "Une balance se trompe, deux balances se vantent. Agrafe veut le supplément à payer, deux pièces par kilo, pour les bagages suivants : ceux qui viennent <em>après</em> les trois plus chers.",
      demande: "Montre <code>dit</code>, puis <code>kilos * 2</code> nommé <code>supplement</code>. Du plus cher au moins cher, saute les trois premiers, prends les trois suivants.",
      tables: "BAGAGE (idBagage, dit, kilos)",
      solution: "SELECT dit, kilos * 2 AS supplement FROM BAGAGE ORDER BY supplement DESC LIMIT 3 OFFSET 3;",
      faux: [
        { t: "SELECT dit, kilos * 2 AS supplement FROM BAGAGE ORDER BY supplement DESC LIMIT 3;", non: "Ceux-là, on les a déjà déplacés. Il faut les sauter." },
        { t: "SELECT dit, kilos * 2 AS supplement FROM BAGAGE ORDER BY supplement LIMIT 3 OFFSET 3;", non: "Tu pars du moins cher. On descend." },
        { t: "SELECT dit, kilos * 2 FROM BAGAGE ORDER BY kilos DESC LIMIT 3 OFFSET 3;", non: "Les nombres y sont. La colonne calculée attend son surnom : <code>supplement</code>." }
      ],
      indices: [
        "Une colonne calculée, avec un surnom.",
        "MySQL accepte qu'on range d'après ce surnom.",
        "Tout à la fin : combien on prend, puis combien on saute."
      ],
      reussite: "Le coffre à ficelle, le sac de virgules, la cage sans oiseau. Le train est équilibré. On repart, mètre par mètre. La dragonne pose chaque patte comme si le pont dormait."
    }
  ],
  fin: "De l'autre côté, tout le monde applaudit. Sauf toi : tu regardes la page deux. Une valise rouge. Pas de poids. Tu demandes à qui elle est. « À quelqu'un », dit Flâne. « À personne », dit Agrafe. Elles l'ont dit exactement en même temps.",
  acquis: "Tu sais ranger, départager, garder les premiers, et tourner les pages.",
  suite: "Et la boîte de Madame Tiède est vide. « Donc, elle n'a encore rien pris, dit Oncle Praline. Elle attend. » Il sourit. Tison, lui, a trouvé quelque chose sous une banquette. Un billet. Il est vieux, il est roussi, et il porte une date."
};
