/* Leçon 11 — « Personne au numéro 47 », épisode 11 : la sous-requête, IN, EXISTS, WITH.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Ce qu'il y a dedans",
  decor: "veilleuse-fourgon",
  decorFin: "veilleuse-nid",
  moteur: "mysql",
  avant: "Le numéro 47 n'est pas dans la liste des passagers, mais il a un bagage : une valise rouge, tiède, sans propriétaire. Vous venez de l'ouvrir, Oncle Praline et toi. Dedans, il y a une couverture, et un carton à chapeaux.",
  base: "CREATE TABLE OBJET (idObjet INT PRIMARY KEY, dit VARCHAR(40) NOT NULL, dans INT, degres DECIMAL(4,1) NOT NULL);\nINSERT INTO OBJET VALUES (1, 'valise rouge', NULL, 34.0), (2, 'couverture', 1, 36.0), (3, 'carton à chapeaux', 1, 36.0), (4, 'couvre-théière', 3, 37.5), (5, 'bouillotte', 3, 41.0), (6, 'nid de laine', 4, 38.0), (7, 'contrebasse', NULL, 12.0), (8, 'malle du docteur', NULL, 10.0);",
  debut: "Dans le carton, un couvre-théière. À côté, une bouillotte. Quelqu'un a fait cela avec beaucoup de soin : chaque chose en tient une autre au chaud. Flâne, qui passait par là, note tout. « Ce qu'il y a dans quoi. Ça peut servir. »",
  but: "Va jusqu'au fond de la valise.",
  etapes: [
    {
      type: "requete",
      recit: "Oncle Praline promène un thermomètre sur les étagères. « Et si l'on prenait d'abord ce qui est plus chaud que le reste ? » Plus chaud que la moyenne, donc. Encore faut-il la connaître.",
      demande: "Montre le <code>dit</code> des objets dont les <code>degres</code> dépassent la moyenne de tous les objets.",
      tables: "OBJET (idObjet, dit, dans, degres)",
      solution: "SELECT dit FROM OBJET WHERE degres > (SELECT AVG(degres) FROM OBJET);",
      faux: [
        { t: "SELECT dit FROM OBJET WHERE degres > AVG(degres);", non: "<code>WHERE</code> regarde une ligne à la fois : il ne sait pas faire une moyenne. Calcule-la à part, dans une petite requête." },
        { t: "SELECT dit FROM OBJET WHERE degres > SELECT AVG(degres) FROM OBJET;", non: "La petite requête a besoin de parenthèses, pour qu'on sache où elle finit." },
        { t: "SELECT dit FROM OBJET WHERE degres < (SELECT AVG(degres) FROM OBJET);", non: "Ça, c'est ce qui est froid. Une contrebasse, une malle…" }
      ],
      indices: [
        "Il y a deux questions : quelle est la moyenne, puis qui la dépasse.",
        "La première se glisse dans la seconde.",
        "Elle prend la place du nombre, entre parenthèses."
      ],
      reussite: "Six objets. Tous dans la valise, et la valise avec. Le reste du fourgon est froid comme un fourgon. « Continuons », dit Oncle Praline, très vite.",
      trouve: "Une sous-requête entre parenthèses prend la place d'une valeur : <code>&gt; (SELECT AVG(…) …)</code>."
    },
    {
      type: "requete",
      recit: "La colonne <code>dans</code> dit le numéro de ce qui contient. Mais le numéro de la valise, tu ne le connais pas par cœur. Tu n'as que son nom.",
      demande: "Montre le <code>dit</code> de ce qui est rangé directement dans les objets dont le nom commence par <code>valise</code> ou par <code>carton</code>.",
      tables: "OBJET (idObjet, dit, dans, degres)",
      solution: "SELECT dit FROM OBJET WHERE dans IN (SELECT idObjet FROM OBJET WHERE dit LIKE 'valise%' OR dit LIKE 'carton%');",
      faux: [
        { t: "SELECT dit FROM OBJET WHERE dans = (SELECT idObjet FROM OBJET WHERE dit LIKE 'valise%' OR dit LIKE 'carton%');", non: "La petite requête rend deux numéros. Le signe égal n'en veut qu'un ; un autre mot accepte une liste." },
        { t: "SELECT dit FROM OBJET WHERE dans IN (SELECT dit FROM OBJET WHERE dit LIKE 'valise%' OR dit LIKE 'carton%');", non: "<code>dans</code> est un numéro. La petite requête doit rendre des numéros, pas des noms." },
        { t: "SELECT dit FROM OBJET WHERE dit LIKE 'valise%' OR dit LIKE 'carton%';", non: "Ça, ce sont les boîtes. On veut ce qu'il y a dedans." }
      ],
      indices: [
        "D'abord, une petite requête : les numéros des boîtes, d'après leur nom.",
        "Ensuite, la grande : ce dont la colonne <code>dans</code> est l'un de ces numéros.",
        "« Est l'un de », en anglais, tient en deux lettres."
      ],
      reussite: "Une couverture, un carton, un couvre-théière, une bouillotte. « C'est une couveuse », dit Flâne, sans lever les yeux de son carnet. Personne ne relève. Oncle Praline transpire. Il fait chaud.",
      trouve: "<code>IN (SELECT …)</code> : la petite requête rend une liste, on regarde si la valeur y est."
    },
    {
      type: "requete",
      recit: "« Combien de choses dans chaque boîte ? » Flâne a une méthode : elle compte d'abord, elle donne un nom à son compte, puis elle s'en sert comme d'une table. « C'est mon brouillon. »",
      demande: "Dans un <code>WITH</code> nommé <code>plein</code>, compte les objets par <code>dans</code>. Puis montre le <code>dit</code> de chaque boîte, et ce compte.",
      tables: "OBJET (idObjet, dit, dans, degres)",
      solution: "WITH plein AS (\n  SELECT dans, COUNT(*) AS nb FROM OBJET GROUP BY dans\n)\nSELECT o.dit, p.nb FROM plein AS p INNER JOIN OBJET AS o ON o.idObjet = p.dans;",
      faux: [
        { t: "WITH plein AS (\n  SELECT dans, COUNT(*) AS nb FROM OBJET GROUP BY dans\n)\nSELECT o.dit, p.nb FROM plein AS p INNER JOIN OBJET AS o ON o.dans = p.dans;", non: "Tu montres ce qui est dedans, pas la boîte. Relie le numéro de la boîte à la colonne <code>dans</code> du brouillon." },
        { t: "WITH plein AS (\n  SELECT dans, COUNT(*) FROM OBJET GROUP BY dans\n)\nSELECT o.dit, p.nb FROM plein AS p INNER JOIN OBJET AS o ON o.idObjet = p.dans;", non: "Dans le brouillon, le compte n'a pas de nom. Donne-lui un surnom, sinon on ne peut pas le citer." },
        { t: "SELECT o.dit, p.nb FROM plein AS p INNER JOIN OBJET AS o ON o.idObjet = p.dans;", non: "<code>plein</code> n'existe pas encore. Déclare ton brouillon en tête." }
      ],
      exige: { motif: "^\\s*with\\b", non: "C'est juste ! Mais Flâne attend son brouillon, déclaré tout en haut." },
      indices: [
        "Deux morceaux : le brouillon, puis la question.",
        "Le brouillon : un mot, son nom, <code>AS</code>, et une requête entre parenthèses.",
        "La question relie le brouillon à la table : le numéro d'un objet est le <code>dans</code> du brouillon."
      ],
      reussite: "Deux dans la valise, deux dans le carton, un dans le couvre-théière. Trois boîtes. Tu relis. Il devrait y en avoir une de plus. Tout au fond, il y a un nid.",
      trouve: "<code>WITH nom AS (SELECT …)</code> : un brouillon qui a un nom, et qu'on relit comme une table."
    },
    {
      type: "requete",
      recit: "Oncle Praline a retiré ses gants. Il a les mains qui tremblent. Un nid de laine, dans un couvre-théière, dans un carton, dans une valise. Et le nid n'est pas dans la liste.",
      demande: "Montre le <code>dit</code> des objets <em>dans</em> lesquels il n'y a rien, et dont les <code>degres</code> dépassent 37. Sers-toi de <code>EXISTS</code>.",
      tables: "OBJET (idObjet, dit, dans, degres)",
      solution: "SELECT dit FROM OBJET AS o WHERE degres > 37 AND NOT EXISTS (SELECT 1 FROM OBJET AS d WHERE d.dans = o.idObjet);",
      faux: [
        { t: "SELECT dit FROM OBJET AS o WHERE degres > 37 AND EXISTS (SELECT 1 FROM OBJET AS d WHERE d.dans = o.idObjet);", non: "Tu cherches les boîtes pleines. On veut celles où il n'existe rien." },
        { t: "SELECT dit FROM OBJET AS o WHERE NOT EXISTS (SELECT 1 FROM OBJET AS d WHERE d.dans = o.idObjet);", non: "Il y a aussi une contrebasse et une malle, là-dedans. Garde ce qui est chaud." },
        { t: "SELECT dit FROM OBJET AS o WHERE degres > 37 AND NOT EXISTS (SELECT 1 FROM OBJET AS d WHERE o.dans = d.idObjet);", non: "Tu demandes si l'objet est rangé quelque part. On demande si quelque chose est rangé dedans." }
      ],
      exige: { motif: "\\bexists\\b", non: "C'est juste. Dis-le avec <code>EXISTS</code> : c'est lui qu'on apprivoise." },
      indices: [
        "Pour chaque objet, une petite requête cherche ce qui est rangé dedans.",
        "On veut que cette petite requête ne ramène rien : « il n'existe pas ».",
        "Dans la petite, la colonne <code>dans</code> est égale au numéro de l'objet de la grande."
      ],
      reussite: "La bouillotte. Et le nid de laine. Trente-huit degrés, un creux bien rond, bien lisse, grand comme deux mains. Et rien dedans."
    }
  ],
  fin: "Personne ne parle. C'est un creux d'œuf. Le voyageur sans nom, la couchette chaude, les vingt et une nuits : le 47 n'est pas un homme, ni une dame. C'est un œuf de dragon. L'œuf de Vesprée. Et il n'est plus là. « Quelqu'un est passé avant nous », dit Oncle Praline, d'une voix blanche.",
  acquis: "Tu sais glisser une requête dans une autre, lui demander une valeur, une liste, ou juste si quelque chose existe.",
  suite: "Tison revient enfin, à petits pas. Il serre un gros coussin contre son ventre. « Où étais-tu ? — Aux biscuits. » Il s'assied dessus, dans un coin, et il ne bouge plus. « Qu'est-ce que j'ai manqué ? »"
};
