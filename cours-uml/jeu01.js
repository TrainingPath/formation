/* Jour 1 — « Il ne manque rien », épisode 1 : un modèle pour une question, le coût d'une erreur, MOA et MOE.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Un crayon avant un marteau",
  decor: "voeux-piege",
  decorFin: "voeux-feuille",
  debut: "Mercredi 26 avril. À la Banque des Vœux, on écrit, on plie, on glisse dans la fente. Personne ne lit jamais rien : un vœu lu est un vœu perdu. Ce matin encore, six cent quarante tiroirs sont mal refermés. « Il ne manque rien », dit Mlle Pie, qui compte. C'est bien ce qui l'inquiète.",
  but: "Dessiner la banque avant d'y poser quoi que ce soit.",
  etapes: [
    {
      type: "toucher",
      recit: "Quelqu'un crie, dans le hall. C'est la directrice, pendue par un pied : le piège du dernier mage a marché. Accourent deux gardiens, un facteur, un petit garçon, une dame à parapluie. « Les plans, c'est vous ? » dit-elle, à l'envers.",
      demande: "Qu'avait-on oublié, avant de poser ce piège ?",
      choix: [
        { t: "De prendre une corde plus solide", non: "Elle est très solide. Demande à la directrice." },
        { t: "De se demander qui passe par là, et de le dessiner", oui: true },
        { t: "D'en poser six cent quarante, un par tiroir", non: "Il faudrait six cent quarante directrices." },
        { t: "De régler le ressort un peu plus fort", non: "Elle serait au premier étage." }
      ],
      indices: [
        "Le piège marche. Ce n'est donc pas lui qu'il faut revoir.",
        "Qui traverse ce hall tous les matins, à huit heures ?",
        "Un crayon coûte moins cher qu'une cheville."
      ],
      reussite: "On la décroche. <em>P. Decolle, directrice</em>, dit la plaque qu'elle redresse sur son bureau. « Un crayon avant un marteau. En trente ans, c'est la première fois. » Et elle te sert du thé.",
      trouve: "Modéliser : comprendre et dessiner d'abord, construire ensuite."
    },
    {
      type: "ecrire",
      recit: "Dans l'armoire, les plans de la banque : quatorze rouleaux, tous faux. Le dernier mage avait tout mis sur le même, les vœux, les rondes et les machines. Cela ressemble à un plat de nouilles. Tison a même trouvé une nouille.",
      demande: "Quel modèle répond à chaque question ? D : données. T : traitements. A : architecture.",
      montre: ["# 1  qui fait la ronde,", "#    et dans quel ordre ?", "# 2  que garde-t-on, d'un vœu ?", "# 3  quel logiciel tourne", "#    sur quelle machine ?", "# 4  un tiroir est ouvert :", "#    qui fait quoi ?"],
      reponses: ["TDAT", "T D A T", "T, D, A, T"],
      faux: [
        { t: "TDAD", non: "« Qui fait quoi » : ce n'est pas une chose qu'on garde. Ce sont des gestes." },
        { t: "DTAT", non: "Une ronde, c'est quelqu'un qui marche. Une date sur un vœu, c'est quelque chose qu'on garde." }
      ],
      preuve: { lang: "python", dans: ["import re", "questions = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"A\" if \"machine\" in q else \"D\" if \"garde-t-on\" in q else \"T\" for q in questions))"], sortie: "TDAT" },
      indices: [
        "Les données : ce qu'on retient. Les traitements : ce qui se passe.",
        "L'architecture parle de logiciels, et des machines où ils tournent.",
        "Deux questions sur quatre commencent par la même chose : quelqu'un qui agit."
      ],
      reussite: "Trois sortes de questions, trois sortes de plans. Aucun n'est « le vrai ». Une carte de métro ment sur toutes les rues, et c'est grâce à elle qu'on arrive.",
      trouve: "Un bon modèle n'est pas complet : il est utile, pour une question."
    },
    {
      type: "ordonner",
      recit: "Blindé se présente : un tatou, gardien-chef, à cheval sur les ordres. « J'ai vissé ce qu'on m'a dit de visser. » Il tient la facture. Une corde, un lustre, une cheville.",
      demande: "Quand aurait-il fallu voir l'erreur ? Range, du moins cher au plus cher.",
      morceaux: ["À l'analyse : un coup de gomme", "Au codage : un ressort à refaire", "Aux tests : tout le mécanisme à repenser", "En production : une directrice au plafond"],
      indices: [
        "Sur le papier, on se trompe pour le prix d'une gomme.",
        "Avant d'essayer un piège, il faut l'avoir fabriqué.",
        "La production, c'est quand de vrais pieds passent dessus."
      ],
      reussite: "Blindé relit la dernière ligne. Il rougit sous ses écailles, puis il se met en boule. On lui a expliqué que c'est sa façon de demander pardon. Il faut attendre que cela passe.",
      trouve: "Plus une erreur est trouvée tard, plus elle coûte cher."
    },
    {
      type: "ecrire",
      recit: "« Très bien, dit la directrice. Et qui fait quoi ? » Il y a ceux qui veulent retrouver des nuits tranquilles, et ceux qui vont bâtir de quoi y arriver. Le dernier mage avait tout décidé seul. On a vu.",
      demande: "Pour chaque ligne : A, c'est à la MOA, maîtrise d'ouvrage ; E, à la MOE, maîtrise d'œuvre.",
      montre: ["# 1  dire ce qui ne va pas,", "#    la nuit", "# 2  programmer l'alarme", "# 3  dire si c'est bien", "#    ce qu'on voulait", "# 4  choisir le langage", "# 5  fixer la règle : personne", "#    ne lit un vœu"],
      reponses: ["AEAEA", "A E A E A", "A, E, A, E, A"],
      faux: [
        { t: "AEEEA", non: "Celui qui construit ne se donne pas la note lui-même. C'est la cliente qui valide." },
        { t: "EAEAE", non: "À l'envers. L'ouvrage, c'est ce qu'on veut. L'œuvre, c'est le travail pour y arriver." }
      ],
      preuve: { lang: "python", dans: ["import re", "lignes = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"E\" if re.search(\"programmer|langage\", l) else \"A\" for l in lignes))"], sortie: "AEAEA" },
      indices: [
        "La MOA est l'entité cliente : elle a un besoin, et elle connaît le métier.",
        "La MOE réalise : tout ce qui est technique est pour elle.",
        "Exprimer le besoin, et valider : c'est la même personne, au début et à la fin."
      ],
      reussite: "« Et vous, demandes-tu, que voulez-vous ? » Elle réfléchit, plus longtemps que prévu. « Que quelqu'un m'explique, dit-elle, ce qu'on peut bien chercher chez moi. »"
    }
  ],
  fin: "Le soir, tu épingles ta première feuille : un hall, un comptoir, des tiroirs. Le lendemain matin, elle est toujours là. Mais dans un coin, au crayon, il y a quelque chose de plus. Un rond, quatre traits. Un tout petit bonhomme. « C'est toi ? » demande Tison. Non.",
  acquis: "Tu sais choisir un modèle d'après la question qu'on se pose.",
  suite: "Mlle Pie a fait le calcul. Il reste 19 840 tiroirs que personne n'a touchés. À six cent quarante par nuit, cela fait trente et une nuits. La dernière sera celle du 26 mai. « Et après ? » Après, dit-elle, il n'y a plus de tiroirs."
};
