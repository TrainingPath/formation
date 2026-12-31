/* Leçon 19 — « On livre demain », épisode 19 : l'ancien code sur la base neuve, renommer en deux versions, essayer son retour en arrière à froid, une colonne facultative.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Deux vendredis",
  decor: "demain-plaintes",
  decorFin: "demain-vendredi",
  moteur: "mysql",
  avant: "Vous avez répété le 14 mars, dans la vallée. Il y faisait noir, et il n'y avait rien. M. Hier comptait sur ses doigts, à l'envers.",
  base: "CREATE TABLE JOUR (nom VARCHAR(20) PRIMARY KEY, duree INT NOT NULL);\nINSERT INTO JOUR VALUES ('jeudi', 24), ('vendredi', 24), ('samedi', 24);",
  debut: "Samedi soir. La boîte aux lettres déborde. « Où est passé mon samedi ? » « J'ai eu école deux fois ! » Le monde a eu deux vendredis de suite. Tout le monde regarde M. Hier, assis très droit dans un coin. « Si l'on recule d'un jour toutes les nuits, dit-il, on n'arrivera jamais au 14. »",
  but: "Revenir en arrière sans se mentir sur ce qui ne revient pas.",
  etapes: [
    {
      type: "toucher",
      recit: "Remettre la version d'avant, c'est facile : elle est à la Réserve, elle n'a pas bougé. Mais samedi était déjà un peu commencé. Il avait rebaptisé une colonne du registre. Et vendredi, en revenant, a voulu lire l'ancienne.",
      demande: "Que lui a répondu le registre ?",
      montre: ["-- samedi, version 1.8.0", "ALTER TABLE JOUR RENAME COLUMN duree TO heures;", "", "-- on remet vendredi, version 1.7.0", "SELECT duree FROM JOUR WHERE nom = 'vendredi';"],
      choix: [
        { t: "24, comme avant", non: "Le programme est revenu. Le registre, lui, est resté comme samedi l'a laissé." },
        { t: "« Colonne inconnue » : et vendredi s'est arrêté net", oui: true },
        { t: "Rien : une case vide", non: "Il faudrait que la case existe. Elle a changé de nom." }
      ],
      preuve: { lang: "mysql", dans: ["@"], sortie: "", exception: "Unknown column 'duree' in 'field list'" },
      indices: [
        "Qu'est-ce qui revient en arrière ? L'image, et rien d'autre.",
        "Quel nom porte la colonne, maintenant ?",
        "Vendredi en cherche une qui n'existe plus."
      ],
      reussite: "Un vendredi sans durée. Il s'est arrêté à onze heures, a toussé, et a recommencé au début. « Je n'ai pas osé aller voir », dit M. Hier.",
      trouve: "On remet l'ancienne image en une minute. La base, elle, garde ce qu'on lui a fait."
    },
    {
      type: "ordonner",
      recit: "« On ne pourra donc plus jamais rien renommer ? » dit Mlle Virgule, qui n'aime pas <code>duree</code>. Si. Mais en deux fois. À tout moment, la version d'avant doit pouvoir revenir, et se sentir chez elle.",
      demande: "Range ce changement, sur deux versions.",
      morceaux: ["1.8 : ajouter la colonne heures, facultative", "1.8 : écrire dans les deux colonnes", "1.9 : ne plus lire que la neuve", "1.9 : effacer l'ancienne, que plus personne ne lit"],
      intrus: [
        { t: "1.8 : renommer duree en heures", non: "Et si l'on revient à la 1.7 ? On sort d'en prendre. Il y a encore des lettres dans l'escalier." }
      ],
      indices: [
        "D'abord ajouter, sans rien enlever.",
        "Pendant toute une version, les deux colonnes disent la même chose.",
        "On n'efface que lorsque plus personne ne regarde."
      ],
      reussite: "Ajouter, doubler, basculer, effacer. Il y faut deux versions, et un peu de patience. M. Hier trouve que c'est une très belle façon de se quitter.",
      trouve: "La version <em>N</em> doit laisser à la version d'avant de quoi vivre. On casse en deux fois, jamais en une."
    },
    {
      type: "toucher",
      recit: "« Mais vous aviez l'air de savoir faire, dit Rosée. Vous l'aviez déjà fait, avant ? — Jamais, dit M. Hier. C'était la première fois. En pleine nuit. J'avais très peur, et je n'avais rien relu. »",
      demande: "Quand essaie-t-on un retour en arrière pour la première fois ?",
      choix: [
        { t: "Un soir tranquille, dans la vallée, avant d'en avoir besoin", oui: true },
        { t: "Le jour où tout va mal : avant, cela ne sert à rien", non: "Ce jour-là, on a les mains qui tremblent. On remet vendredi." },
        { t: "Jamais : si l'on vérifie bien, on n'en aura pas besoin", non: "Tout le monde dit cela. La semaine d'avant." }
      ],
      indices: [
        "Apprend-on à nager pendant le naufrage ?",
        "Il y a un endroit fait pour répéter.",
        "Et un moment, aussi : quand rien ne presse."
      ],
      reussite: "On l'écrit au mur : « On répète aussi les retours. » On le fait tout de suite, dans la vallée, avancer, reculer, avancer. Quatre minutes. Personne n'a peur.",
      trouve: "On essaie son retour en arrière à froid. Le jour venu, c'est un geste, pas une aventure."
    },
    {
      type: "requete",
      recit: "Il faut rendre son samedi au monde. On le livrera cette nuit, avec sa colonne neuve. Mais cette fois, vendredi doit pouvoir revenir sans se faire mal. On ajoute donc, et l'on n'enlève rien.",
      demande: "Ajoute à <code>JOUR</code> une colonne <code>heures</code> : un entier, qui a le droit d'être vide.",
      tables: "JOUR (nom, duree)",
      solution: "ALTER TABLE JOUR ADD COLUMN heures INT NULL;",
      voir: "SELECT * FROM JOUR ORDER BY nom;",
      faux: [
        { t: "ALTER TABLE JOUR RENAME COLUMN duree TO heures;", non: "Les lettres vont recommencer. L'ancienne doit rester là." },
        { t: "ALTER TABLE JOUR ADD COLUMN heures INT NOT NULL;", non: "Obligatoire ? Vendredi ne sait même pas qu'elle existe. Il ne pourra plus rien écrire." },
        { t: "ALTER TABLE JOUR DROP COLUMN duree;", non: "Tu as enlevé celle que vendredi lit. C'est exactement ce qu'il ne fallait pas." }
      ],
      indices: [
        "On change la forme de la table : <code>ALTER TABLE</code>, et son nom.",
        "<code>ADD COLUMN</code>, le nom de la colonne, son type.",
        "« Qui a le droit d'être vide » : <code>NULL</code>."
      ],
      reussite: "Trois cases vides, à droite. Vendredi peut revenir quand il veut : il ne les verra même pas. Samedi, lui, sait quoi en faire. On le roule. On le livre. Avec des excuses, brodées dans l'ourlet."
    }
  ],
  fin: "La copie de vendredi est revenue. M. Hier veut la lire lui-même, debout. « Celui-là, je l'avais déjà fait, dit l'encre jaune. Je l'ai refait. J'ai cru que ce serait pareil. Mais le boulanger a dit autre chose, et le chat avait changé de muret. On ne fait jamais deux fois le même. »",
  acquis: "Tu sais revenir en arrière, et préparer une base pour qu'elle le supporte.",
  suite: "M. Hier replie la feuille. Il regarde ses étagères, tout le million. « Je croyais que je les gardais », dit-il. Puis : « Livrons-le. Le 14. Même vide. » Il mouche son nez dans un petit nuage. « Il reste demain, et après-demain. Et puis, on verra bien. »"
};
