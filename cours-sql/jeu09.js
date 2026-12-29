/* Leçon 9 — « Le Registre », épisode 9 : un calcul par groupe, puis ne garder que certains groupes.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "La nuit qui double",
  decor: "phalenes",
  avant: "Le Conseil te croit : une huitième magicienne a vécu ici, et tout le monde l'a oubliée. Mais les phalènes reviennent chaque nuit, plus nombreuses.",
  debut: "Barnabé déroule la carte de la tour sur le sol. Pour chaque ligne mangée, il pose un caillou blanc. Au bout d'une heure, on ne voit plus la tour. « Par étage ! crie Tison, perché sur le lustre. Et par nuit ! Et par… par gourmandise ! » Dehors, le soleil baisse déjà. Elles vont revenir.",
  but: "Découvre où les phalènes frappent, et combien de temps il reste.",
  base: `
    CREATE TABLE MORSURE (nuit INT, etage INT, sorte TEXT, lignes INT);
    INSERT INTO MORSURE VALUES (1, 3, 'lien', 3), (1, 8, 'lien', 2), (2, 3, 'lien', 5), (2, 12, 'lien', 3), (2, 5, 'portrait', 2), (3, 3, 'lien', 5), (3, 8, 'lien', 8), (3, 12, 'lien', 4), (3, 8, 'nom', 1), (3, 5, 'portrait', 2),
      (4, 3, 'lien', 10), (4, 8, 'lien', 12), (4, 12, 'lien', 11), (4, 3, 'recette', 2), (4, 6, 'portrait', 3), (4, 1, 'portrait', 2), (5, 3, 'lien', 20), (5, 8, 'lien', 19), (5, 12, 'lien', 29), (5, 12, 'nom', 3), (5, 6, 'portrait', 5), (5, 1, 'portrait', 4);`,
  etapes: [
    {
      type: "requete",
      recit: "Commence par les nuits. Eudoxie te tend son carnet : une ligne par attaque, et combien de lignes du registre ont disparu à chaque fois.",
      demande: "Affiche chaque nuit, avec le total des lignes mangées cette nuit-là.",
      tables: "MORSURE (nuit, etage, sorte, lignes)",
      solution: "SELECT nuit, SUM(lignes) FROM MORSURE\nGROUP BY nuit;",
      attendu: { colonnes: ["nuit", "SUM(lignes)"], lignes: [[1, 5], [2, 10], [3, 20], [4, 40], [5, 80]] },
      faux: [
        { t: "SELECT nuit, SUM(lignes) FROM MORSURE;", non: "Un seul total, toutes les nuits mélangées. Dis au registre de faire un tas par nuit." },
        { t: "SELECT nuit, COUNT(*) FROM MORSURE GROUP BY nuit;", non: "Ça, c'est le nombre d'attaques. On veut le nombre de lignes mangées." },
        { t: "SELECT etage, SUM(lignes) FROM MORSURE GROUP BY etage;", non: "C'est un total par étage. Pour l'instant, on compte les nuits." },
        { t: "SELECT nuit, lignes FROM MORSURE;" }
      ],
      indices: [
        "Il faut un total pour chaque nuit, pas un seul pour toutes.",
        "Deux mots, après la table, rangent les lignes en tas : un tas par valeur.",
        "<code>GROUP BY</code>, puis la colonne qui sert à faire les tas."
      ],
      reussite: "Cinq. Dix. Vingt. Quarante. Quatre-vingts. Barnabé lâche son caillou. Chaque nuit, elles en mangent deux fois plus.",
      trouve: "Lignes mangées par nuit : 5, 10, 20, 40, 80. Ça double."
    },
    {
      type: "toucher",
      recit: "Il reste onze cents lignes au registre. Eudoxie taille son crayon, fait trois calculs, et le crayon lui échappe des mains.",
      demande: "Si ça continue de doubler, dans combien de nuits n'y aura-t-il plus une seule ligne ?",
      choix: [
        { t: "Dans deux nuits", non: "160, puis 320 : ça fait 480. Il en resterait encore plus de 600." },
        { t: "Dans trois nuits", oui: true },
        { t: "Dans sept nuits", non: "Ce serait vrai avec 160 lignes chaque nuit. Mais elles doublent." }
      ],
      indices: [
        "La dernière nuit, elles en ont mangé 80. Combien cette nuit ?",
        "Additionne les nuits à venir, l'une après l'autre : 160, puis le double…",
        "Arrête-toi quand le total dépasse 1 100."
      ],
      reussite: "160, 320, 640. Dans trois nuits, la dernière page sera blanche, et Valbraise ne se souviendra plus de rien. Même Fulgence ne trouve rien à dire.",
      trouve: "Dans trois nuits, il ne restera plus une ligne."
    },
    {
      type: "requete",
      recit: "« Elles ne se posent pas partout, dit Barnabé. Ici, trois cailloux. Là, un vrai tas de neige. » Laisse tomber les petites taches. Où frappent-elles pour de bon ?",
      demande: "Affiche les étages où plus de 30 lignes ont disparu en tout, avec ce total.",
      tables: "MORSURE (nuit, etage, sorte, lignes)",
      solution: "SELECT etage, SUM(lignes) FROM MORSURE\nGROUP BY etage\nHAVING SUM(lignes) > 30;",
      attendu: { colonnes: ["etage", "SUM(lignes)"], lignes: [[3, 45], [8, 42], [12, 50]] },
      faux: [
        { t: "SELECT etage, SUM(lignes) FROM MORSURE WHERE SUM(lignes) > 30 GROUP BY etage;", non: "<code>WHERE</code> passe avant les calculs : les totaux n'existent pas encore. Un autre mot, après <code>GROUP BY</code>, filtre les tas." },
        { t: "SELECT etage, SUM(lignes) FROM MORSURE WHERE lignes > 30 GROUP BY etage;", non: "Personne. Aucune attaque n'a mangé plus de 30 lignes à elle seule : c'est le total de l'étage qu'il faut regarder." },
        { t: "SELECT etage, SUM(lignes) FROM MORSURE GROUP BY etage;", non: "Tous les étages y sont. Ne garde que ceux dont le total dépasse 30." },
        { t: "SELECT nuit, SUM(lignes) FROM MORSURE GROUP BY nuit HAVING SUM(lignes) > 30;", non: "Le bon filtre, mais sur les nuits. On cherche les étages." }
      ],
      indices: [
        "D'abord un tas par étage, avec son total. Ensuite, on trie les tas.",
        "Le mot qui filtre les tas n'est pas <code>WHERE</code> : il vient après <code>GROUP BY</code>.",
        "C'est <code>HAVING</code>, suivi d'une condition sur le total."
      ],
      reussite: "Le 3, le 8, le 12. Barnabé gratte sa barbe. « Au 3, les nids. Au 8, la salle des serments. Au 12, les vieux registres. Rien à voir. » Tison plisse les yeux. « Si. Forcément. »",
      trouve: "Trois étages dévorés : le 3, le 8 et le 12."
    },
    {
      type: "requete",
      recit: "Le soleil touche les montagnes. Trois étages, et un seul point commun à trouver. Que viennent-elles y manger ? Les noms ? Les portraits ? Regarde combien de fois elles ont attaqué chaque sorte de ligne.",
      demande: "Sur ces trois étages, affiche les sortes de lignes attaquées au moins 5 fois, avec le nombre d'attaques.",
      tables: "MORSURE (nuit, etage, sorte, lignes)",
      solution: "SELECT sorte, COUNT(*) FROM MORSURE\nWHERE etage IN (3, 8, 12)\nGROUP BY sorte\nHAVING COUNT(*) >= 5;",
      attendu: { colonnes: ["sorte", "COUNT(*)"], lignes: [["lien", 13]] },
      faux: [
        { t: "SELECT sorte, COUNT(*) FROM MORSURE GROUP BY sorte HAVING COUNT(*) >= 5;", non: "Les portraits ont été mangés ailleurs. Ne regarde que les trois étages de ton carnet." },
        { t: "SELECT sorte, COUNT(*) FROM MORSURE WHERE etage IN (3, 8, 12) GROUP BY sorte;", non: "Toutes les sortes y sont. Ne garde que celles attaquées au moins 5 fois." },
        { t: "SELECT sorte, SUM(lignes) FROM MORSURE WHERE etage IN (3, 8, 12) GROUP BY sorte HAVING COUNT(*) >= 5;", non: "La bonne sorte, mais tu as additionné les lignes mangées. On veut le nombre d'attaques." },
        { t: "SELECT sorte, COUNT(*) FROM MORSURE WHERE etage IN (3, 8, 12) AND COUNT(*) >= 5 GROUP BY sorte;" }
      ],
      indices: [
        "Deux filtres. L'un choisit les lignes avant de faire les tas, l'autre choisit les tas.",
        "Les étages se filtrent avec <code>WHERE</code>, le nombre d'attaques avec <code>HAVING</code>.",
        "Dans l'ordre : <code>WHERE</code>, <code>GROUP BY</code>, <code>HAVING</code>. Pour compter les attaques, <code>COUNT(*)</code>."
      ],
      reussite: "Des liens. Treize attaques, et toujours des liens. Pas les noms, pas les portraits : le fil qui rattache un dragon à son magicien. Elles coupent le fil. L'oubli fait le reste."
    }
  ],
  fin: "Cendrelune soulève une patte. Autour de sa griffe, un fil d'or pend dans le vide, rongé net. « J'avais quelqu'un, dit-elle doucement. Je crois. Je ne sais plus qui. » Dans la salle, un à un, les dragons regardent leurs griffes. Tous les fils sont coupés.",
  acquis: "Tu sais faire un calcul par groupe, et ne garder que les groupes qui comptent.",
  suite: "D'un côté, la liste des dragons. De l'autre, celle des magiciens. Entre les deux, plus rien. Sauf, au bout de chaque ligne, un petit numéro que les phalènes n'aiment pas. « Un numéro ? dit Cendrelune. Alors la Fileuse pourra les recoudre. Grimpe ! » Elle ouvre les ailes."
};
