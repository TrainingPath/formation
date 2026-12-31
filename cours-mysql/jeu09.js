/* Leçon 9 — « Personne au numéro 47 », épisode 9 : GROUP BY, HAVING, WHERE avant et HAVING après, ONLY_FULL_GROUP_BY.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Le toit sans neige",
  decor: "veilleuse-neige",
  moteur: "mysql",
  avant: "Neuf tasses de thé, huit noms, et un message gratté dessous : « Au fourgon ». Quelqu'un porte du thé brûlant dans un wagon fermé à clé, où il n'y a que des bagages. Oncle Praline a lu le message en même temps que toi.",
  base: "CREATE TABLE MESURE (idMesure INT PRIMARY KEY, wagon INT NOT NULL, heure INT NOT NULL, degres DECIMAL(4,1) NOT NULL);\nINSERT INTO MESURE VALUES (1, 1, 0, 19.0), (2, 2, 0, 18.0), (3, 3, 0, 17.0), (4, 5, 0, 20.0), (5, 6, 0, 38.0), (6, 1, 1, 15.0), (7, 2, 1, 14.0), (8, 3, 1, 11.0), (9, 5, 1, 41.0), (10, 6, 1, 38.0), (11, 1, 2, 11.0), (12, 2, 2, 10.0), (13, 3, 2, 5.0), (14, 5, 2, 14.0), (15, 6, 2, 38.0);",
  debut: "Deux heures. Il neige. Le givre dessine des fougères sur les vitres. Hector joue avec des gants, et cela s'entend. « Le chauffage est tombé, dit Agrafe. J'ai un thermomètre dans chaque wagon, une mesure par heure. Trouve-moi lequel fuit. »",
  but: "Trouve ce qui chauffe, et ce qui ne chauffe pas.",
  etapes: [
    {
      type: "requete",
      recit: "Quinze mesures en vrac. Un nombre pour tout le train, cela ne dit rien : il en faut un par wagon. Tison propose de chauffer le train lui-même. Agrafe refuse avant la fin de la phrase.",
      demande: "Pour chaque <code>wagon</code>, montre son numéro et la moyenne de ses <code>degres</code>.",
      tables: "MESURE (idMesure, wagon, heure, degres)",
      solution: "SELECT wagon, AVG(degres) AS moyenne FROM MESURE GROUP BY wagon;",
      faux: [
        { t: "SELECT AVG(degres) AS moyenne FROM MESURE;", non: "Une seule moyenne pour tout le train. Il en faut une par wagon." },
        { t: "SELECT wagon, AVG(degres) AS moyenne FROM MESURE;", non: "Une moyenne d'un côté, plusieurs wagons de l'autre : MySQL ne sait pas lequel écrire. Dis-lui de regrouper." },
        { t: "SELECT wagon, degres FROM MESURE GROUP BY wagon, degres;", non: "Tu as gardé les mesures une par une. On veut leur moyenne." }
      ],
      indices: [
        "Deux colonnes : le wagon, et un calcul.",
        "Après la table, une phrase dit d'après quoi on fait les tas.",
        "Deux mots anglais : « regrouper par »."
      ],
      reussite: "Il fait froid partout. Au wagon 3, chez Oncle Praline, il gèle presque : « J'ai ouvert ma fenêtre. Pour mes pralines. » Et au fourgon, il fait trente-huit.",
      trouve: "<code>GROUP BY wagon</code> : un résultat par wagon."
    },
    {
      type: "requete",
      recit: "« Un chiffre bizarre, cela arrive, dit Oncle Praline. Regarde le wagon 5, à une heure : quarante et un ! » C'est vrai. Tison a éternué juste à côté du thermomètre.",
      demande: "Garde seulement les wagons dont la <em>moyenne</em> dépasse 30 degrés. Montre leur numéro et cette moyenne.",
      tables: "MESURE (idMesure, wagon, heure, degres)",
      solution: "SELECT wagon, AVG(degres) AS moyenne FROM MESURE GROUP BY wagon HAVING AVG(degres) > 30;",
      faux: [
        { t: "SELECT wagon, AVG(degres) AS moyenne FROM MESURE WHERE degres > 30 GROUP BY wagon;", non: "L'éternuement est revenu ! <code>WHERE</code> trie les mesures, une par une, avant les tas. On veut trier les tas." },
        { t: "SELECT wagon, AVG(degres) AS moyenne FROM MESURE WHERE AVG(degres) > 30 GROUP BY wagon;", non: "Quand <code>WHERE</code> passe, les moyennes n'existent pas encore." },
        { t: "SELECT wagon, AVG(degres) AS moyenne FROM MESURE HAVING AVG(degres) > 30 GROUP BY wagon;", non: "On regroupe d'abord, on filtre les groupes ensuite. Échange les deux." }
      ],
      indices: [
        "Un filtre sur les groupes, pas sur les lignes.",
        "Il vient après le regroupement.",
        "Son nom veut dire « ayant »."
      ],
      reussite: "Un seul wagon : le 6. Le 5 a disparu de la liste, avec son éternuement. « Ce n'était pas un gros éternuement », dit Tison, vexé.",
      trouve: "<code>WHERE</code> filtre les lignes avant, <code>HAVING</code> filtre les groupes après."
    },
    {
      type: "toucher", code: true,
      recit: "Agrafe reprend le papier. « Tu t'es trompé d'instrument, voilà tout. » Elle est rouge. « Ajoute donc l'heure de la dernière mesure, et range-moi ça. »",
      demande: "Que mettre dans le trou, pour que MySQL accepte une heure par wagon ?",
      montre: ["SELECT wagon, @ AS derniere", "FROM MESURE", "GROUP BY wagon;"],
      choix: [
        { t: "heure", non: "Il y a trois heures par wagon. Laquelle ? MySQL refuse de choisir au hasard." },
        { t: "MAX(heure)", oui: true },
        { t: "DISTINCT heure", non: "<code>DISTINCT</code> se met juste après <code>SELECT</code>, pas devant une colonne au milieu." },
        { t: "ORDER BY heure", non: "Ça, c'est pour ranger, et c'est à la fin." }
      ],
      preuve: { lang: "mysql" },
      indices: [
        "Chaque colonne montrée est dans le <code>GROUP BY</code>, ou dans un calcul.",
        "La dernière heure, c'est la plus grande.",
        "Il y a une fonction pour la plus grande valeur."
      ],
      reussite: "Deux heures, partout. Les instruments marchent très bien. Agrafe le sait. Elle dit : « Bon », elle dit : « Bien », et elle tâte la clé qu'elle porte au cou.",
      trouve: "Avec <code>GROUP BY</code>, toute colonne montrée est regroupée ou calculée. Sinon, MySQL refuse."
    },
    {
      type: "requete",
      recit: "Quelque chose te gêne dans ces chiffres. Partout, la température tombe d'heure en heure. Un poêle s'éteint, un dragon se fatigue. Mais là-bas, dans le fourgon…",
      demande: "Quels wagons ont une température qui n'a pas bougé ? Montre le wagon, sa plus petite et sa plus grande valeur, quand elles sont égales.",
      tables: "MESURE (idMesure, wagon, heure, degres)",
      solution: "SELECT wagon, MIN(degres) AS mini, MAX(degres) AS maxi FROM MESURE GROUP BY wagon HAVING MIN(degres) = MAX(degres);",
      faux: [
        { t: "SELECT wagon, MIN(degres) AS mini, MAX(degres) AS maxi FROM MESURE GROUP BY wagon;", non: "Les voilà tous. Ne garde que les groupes où les deux nombres sont égaux." },
        { t: "SELECT wagon, MIN(degres) AS mini, MAX(degres) AS maxi FROM MESURE WHERE MIN(degres) = MAX(degres) GROUP BY wagon;", non: "Trop tôt : avant le regroupement, il n'y a ni plus petite ni plus grande valeur." },
        { t: "SELECT MIN(degres) AS mini, MAX(degres) AS maxi FROM MESURE GROUP BY wagon HAVING MIN(degres) = MAX(degres);", non: "C'est le bon, mais lequel est-ce ? Montre aussi son numéro." }
      ],
      indices: [
        "Trois colonnes : le wagon, et deux calculs.",
        "Un groupe par wagon.",
        "Puis on garde les groupes où les deux calculs disent la même chose."
      ],
      reussite: "Le 6. Trente-huit à minuit, trente-huit à une heure, trente-huit à deux. Au dixième près. Ce n'est pas un poêle qui fuit. C'est quelqu'un qui tient quelque chose au chaud. Exprès."
    }
  ],
  fin: "Tu ouvres la fenêtre, et tu te penches. Cinq toits blancs. Et le sixième, noir, luisant, qui fume doucement dans la nuit. À la fenêtre d'à côté, Madame Tiède le regarde aussi. Elle compte sur ses doigts. Elle sourit. Puis elle te voit, et elle ferme le rideau.",
  acquis: "Tu sais faire un calcul par groupe, et ne garder que les groupes qui t'intéressent.",
  suite: "« Il faut la clé, dit Oncle Praline. — Laquelle ? demande Flâne. La vraie, c'est ma sœur qui l'a. Moi, j'en ai fait faire des copies. Pour tout le monde. C'est plus pratique. » Elle fouille ses poches. « Tenez. »"
};
