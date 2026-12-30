/* Leçon 1 — « La Langue fourchue », épisode 1 : deux mondes, l'ORM traduit ; filter et son SQL.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "Cent pas de pierre",
  decor: "table-vide",
  decorFin: "table-face",
  base: "CREATE TABLE paix_delegue (id INTEGER PRIMARY KEY, nom TEXT, camp TEXT, rang INTEGER); INSERT INTO paix_delegue VALUES (1, 'Madame Un', 'fond', 1), (2, 'la reine Cinabre', 'ciel', 1), (3, 'Suie', 'ciel', 4), (4, 'Monsieur Deux', 'fond', 2), (5, 'Monsieur Neuf', 'fond', 9), (6, 'Tison', 'ciel', 12);",
  debut: "Au bout du monde, il y a une table. Cent pas de long, taillée dans la pierre, une moitié au soleil, l'autre dans le noir. Côté soleil, les dragons. Côté noir, les Alignés, qui vivent sous la terre, en rangs, et portent des numéros. Ils ne se sont pas parlé depuis cent ans.",
  but: "Fais passer une première phrase d'un bout à l'autre de la table.",
  etapes: [
    {
      type: "toucher",
      recit: "On t'a confié la plume, et Tison a mis une cravate. « Eux, ils parlent en tableaux, dit-il. Nous, en objets. J'ai recopié le dictionnaire. » Il l'a recopié avec les pattes. Une entrée est fausse.",
      demande: "Laquelle ?",
      choix: [
        { t: "Chez nous une classe, chez eux une table", non: "C'est juste : le moule d'un côté, le grand tableau de l'autre." },
        { t: "Chez nous un objet, chez eux une ligne", non: "C'est juste : un délégué, une ligne." },
        { t: "Chez nous un attribut, chez eux une table", oui: true },
        { t: "Chez nous une référence vers un objet, chez eux une clé étrangère", non: "C'est juste. Eux, pour montrer quelqu'un, ils écrivent son numéro." }
      ],
      indices: [
        "Du plus grand au plus petit : la classe, l'objet, puis ce que l'objet sait de lui-même.",
        "Un délégué a un nom, un camp, un rang.",
        "Dans un tableau, le nom de tout le monde est rangé l'un sous l'autre."
      ],
      reussite: "Un attribut, c'est une <em>colonne</em>. Tison corrige, et met de l'encre sur sa cravate. « S'ils avaient lu ça, dit-il, on repartait pour cent ans. »",
      trouve: "Classe ↔ table, objet ↔ ligne, attribut ↔ colonne, référence ↔ clé étrangère."
    },
    {
      type: "requete",
      recit: "L'interprète est là, mais il dort, enroulé sur son coussin. Tant pis. Tu connais un peu leur langue, celle où l'on parle en capitales. En face, dans le noir, quelqu'un allume une lampe bleue, et attend.",
      demande: "Demande-leur, en SQL, le <code>nom</code> des délégués du camp <code>fond</code> dont le <code>rang</code> est 3 au plus.",
      tables: "paix_delegue (id, nom, camp, rang)",
      solution: "SELECT nom FROM paix_delegue WHERE camp = 'fond' AND rang <= 3;",
      attendu: { colonnes: ["nom"], lignes: [["Madame Un"], ["Monsieur Deux"]] },
      faux: [
        { t: "SELECT nom FROM paix_delegue WHERE camp = 'fond';", non: "Ils se lèvent tous, même le neuvième rang. Tu n'en voulais que les trois premiers." },
        { t: "SELECT nom FROM paix_delegue WHERE camp = 'ciel' AND rang <= 3;", non: "De ton côté de la table, la reine se retourne : on l'a appelée ? C'est ceux d'en face qu'il te faut." },
        { t: "SELECT * FROM paix_delegue WHERE camp = 'fond' AND rang <= 3;" }
      ],
      indices: [
        "Trois morceaux : ce qu'on veut, où c'est rangé, à quelle condition.",
        "Deux conditions, reliées par le mot anglais pour « et ».",
        "« Trois au plus » s'écrit avec un signe plus petit, suivi d'un égal."
      ],
      reussite: "« MADAME UN. MONSIEUR DEUX. » Deux silhouettes grises s'inclinent, exactement ensemble. « Pourquoi ils crient ? souffle Tison. — Ils ne crient pas. C'est leur politesse. »",
      trouve: "Eux parlent SQL : <code>SELECT … FROM … WHERE …</code>. Une question précise, une réponse en lignes."
    },
    {
      type: "toucher", code: true,
      recit: "L'interprète ouvre un œil. Une vieille salamandre, la langue fendue en deux : une pointe rouge, une pointe bleue. « Truchement, à votre service depuis cent ans. Ne vous fatiguez pas à crier. Dites-le dans <em>votre</em> langue. »",
      demande: "Quelle phrase Python pose exactement la même question ?",
      montre: ["for d in @:", "    print(d.nom)"],
      choix: [
        { t: "Delegue.objects.filter(camp=\"fond\", rang__lte=3)", oui: true },
        { t: "Delegue.objects.filter(camp=\"fond\", rang__gte=3)", non: "<code>gte</code> : trois <em>ou plus</em>. Le neuvième rang se lève, très flatté." },
        { t: "Delegue.objects.filter(camp=\"fond\", rang=3)", non: "Exactement trois ? Personne. Un silence gêné, des deux côtés." }
      ],
      preuve: { lang: "django", sortie: "Madame Un\nMonsieur Deux", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "    camp = models.CharField(max_length=10)", "    rang = models.IntegerField()", "# console", "from paix.models import Delegue", "for n, c, r in [(\"Madame Un\", \"fond\", 1), (\"la reine Cinabre\", \"ciel\", 1), (\"Suie\", \"ciel\", 4), (\"Monsieur Deux\", \"fond\", 2), (\"Monsieur Neuf\", \"fond\", 9)]: Delegue.objects.create(nom=n, camp=c, rang=r)", "@"] },
      indices: [
        "Deux conditions, séparées par une virgule.",
        "« Plus petit ou égal » : <em>less than or equal</em>.",
        "Trois lettres, après un double tiret bas."
      ],
      reussite: "La pointe rouge écoute, la pointe bleue parle. En face, les deux mêmes silhouettes s'inclinent. Et toi, tu as reçu des <em>objets</em> : <code>d.nom</code>, <code>d.rang</code>. Pas une ligne de tableau.",
      trouve: "L'ORM traduit : <code>filter(camp=…, rang__lte=3)</code> devient un <code>WHERE</code>, et les lignes reviennent en objets."
    },
    {
      type: "ecrire", comme: "code",
      recit: "C'est ton tour. Il faut dire à ceux d'en face qui parlera, de notre côté. Seulement les grands : Tison a le rang douze, et il bavarde. Truchement tire la langue, les deux pointes prêtes.",
      demande: "Demande les délégués du camp <code>ciel</code> dont le <code>rang</code> est 5 au plus.",
      montre: ["orateurs = @"],
      reponses: ["Delegue.objects.filter(camp=\"ciel\", rang__lte=5)", "Delegue.objects.filter(rang__lte=5, camp=\"ciel\")"],
      faux: [
        { t: "Delegue.objects.filter(camp=\"ciel\")", non: "Tison se lève, radieux, et ouvre la bouche. Vite, la seconde condition." },
        { t: "Delegue.objects.filter(camp=\"ciel\", rang<=5)", non: "Entre ces parenthèses, le signe <code>&lt;=</code> n'a pas sa place. On l'écrit en trois lettres, collées au nom." },
        { t: "Delegue.filter(camp=\"ciel\", rang__lte=5)", non: "Truchement attend sur son coussin, et tu ne l'as pas appelé. Il se tient dans <code>objects</code>." },
        { t: "SELECT * FROM paix_delegue WHERE camp = 'ciel' AND rang <= 5", non: "Ça, c'est leur langue. Il est vexé : c'est son métier. Dis-le en Python." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "la reine Cinabre, rang 1\nSuie, rang 4", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "    camp = models.CharField(max_length=10)", "    rang = models.IntegerField()", "# console", "from paix.models import Delegue", "for n, c, r in [(\"Madame Un\", \"fond\", 1), (\"la reine Cinabre\", \"ciel\", 1), (\"Suie\", \"ciel\", 4), (\"Tison\", \"ciel\", 12)]: Delegue.objects.create(nom=n, camp=c, rang=r)", "@", "for o in orateurs: print(f\"{o.nom}, rang {o.rang}\")"] },
      indices: [
        "La classe, l'interprète, le verbe : <code>Delegue</code>, <code>objects</code>, <code>filter</code>.",
        "Entre les parenthèses, deux conditions et une virgule.",
        "Le camp se compare avec un simple égal. Le rang, avec un double tiret bas et trois lettres."
      ],
      reussite: "La reine Cinabre se lève. Quatre mètres d'écailles rouges, et une couronne qui a connu des guerres. En face, la lampe bleue s'incline un peu."
    }
  ],
  fin: "« Dis à ce ver de terre, gronde la reine, que sa table est froide, et qu'il sent la cave. » Truchement déplie sa langue. Il a l'air très fatigué. Puis il parle, en capitales, longuement. En face, Madame Un incline la tête. Elle semble… touchée.",
  acquis: "Tu sais ce que fait un ORM : il traduit des objets en SQL, et des lignes en objets.",
  suite: "Touchée ? Par <em>ça</em> ? Tu te penches vers Truchement. « Qu'est-ce que vous lui avez dit, exactement ? — Ce que Sa Majesté a dit. » Sa langue tremble, à peine, du côté bleu. Tison te regarde. Tu regardes Tison. Il existe un moyen de savoir."
};
