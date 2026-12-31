/* Leçon 13 — « Dragon méchant », épisode 13 : ce qui s'écrit dans un journal, ce qui doit alerter, lire le journal du guet, une ligne qui dit qui, quoi, et rien de trop.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "Trois mille",
  decor: "frousse-guet",
  decorFin: "frousse-colline",
  avant: "Dimanche, pendant une heure, la tour est restée muette. Derrière la haie, trois mille hommes ont attendu. Puis ils ont soupiré.",
  debut: "Lundi. En haut de la tour, il y a un guetteur, et le guetteur a un journal. Tous les soirs, de neuf heures à deux heures du matin, il note ce qui passe derrière la haie. Trois mille soldats. « Trois mille ! » répète le général Estoc, les yeux brillants. Personne n'a jamais lu ce journal. On compte les lignes.",
  but: "Écrire un journal qui serve, et savoir le lire.",
  etapes: [
    {
      type: "toucher",
      recit: "On commence par le nôtre. À la grille, un visiteur s'est trompé de mot de passe. Primo a écrit quelque chose dans le journal de la tour. Ce journal, on le recopie, on l'archive, on le prête.",
      demande: "Quelle ligne devait-il écrire ?",
      choix: [
        { t: "échec de connexion, nom=fumiste, mot=clous12", non: "Le bon mot est sans doute <code>clous13</code>. Tu viens de le donner à tous ceux qui liront." },
        { t: "quelque chose ne va pas", non: "C'est vrai. Qui ? Où ? Quand ? On ne saura jamais." },
        { t: "échec de connexion, nom=fumiste, adresse=10.0.0.7", oui: true },
        { t: "rien : un échec, ce n'est pas grave", non: "Un, non. Quatre cents dans la nuit, c'est autre chose. Encore faut-il les avoir notés." }
      ],
      indices: [
        "Un journal dit qui, quoi, et quand. Il ne dit pas de secret.",
        "Un mot de passe raté ressemble beaucoup au vrai.",
        "L'événement, oui. Ce qui a été tapé, non."
      ],
      reussite: "Primo raye <code>mot=clous12</code>, très fort, dix-neuf fois. Dans la cour, Fumiste passe en sifflotant. Il ne saura jamais. Enfin, si : il faudra bien qu'il en change.",
      trouve: "On journalise l'événement, jamais le secret : ni mot de passe, ni jeton, ni cookie."
    },
    {
      type: "ecrire",
      recit: "Un journal qu'on ne lit pas ne sert qu'à pleurer, après. Voici trois soirs, à la grille et au vestiaire. Rien n'a été volé. Pas encore. Tu lis quand même.",
      demande: "Lesquels devaient réveiller quelqu'un ? Écris leurs lettres.",
      montre: ["# A  08:02 tison, mot faux", "#    08:03 tison, mot faux", "#    08:04 tison, entré", "# B  23:10:01 casier 40 refusé", "#    23:10:02 casier 42 refusé", "#    23:10:03 casier 43 refusé", "# C  de 02:00 à 02:01,", "#    bravache, 400 mots faux"],
      reponses: ["BC", "B C", "B, C", "B et C", "CB"],
      faux: [
        { t: "ABC", non: "Tison s'est trompé deux fois, un matin, avant son chocolat. Laisse dormir les gens." },
        { t: "C", non: "Quatre cents en une minute, oui. Mais regarde aussi celui qui essaie les portes, l'une après l'autre." },
        { t: "B", non: "Celui qui compte les casiers, oui. Et la régente a-t-elle vraiment des doigts si rapides ?" }
      ],
      preuve: { lang: "python", dans: ["import re", "soirs, courant = {}, None", "for l in \"\"\"", "@", "\"\"\".strip().split(\"\\n\"):", "    m = re.match(r\"# ([ABC])  \", l); courant = m[1] if m else courant", "    soirs.setdefault(courant, []).append(l[5:])", "def alerte(lignes):", "    casiers = [int(n) for l in lignes for n in re.findall(r\"casier (\\d+) refusé\", l)]", "    rafale = sum(int(n) for l in lignes for n in re.findall(r\"(\\d+) mots faux\", l)) + sum(\"mot faux\" in l for l in lignes)", "    return len(casiers) >= 3 or rafale > 5", "print(\"\".join(k for k, v in soirs.items() if alerte(v)))"], sortie: "BC" },
      indices: [
        "Une personne qui se trompe, cela arrive. Une machine qui insiste, cela se voit.",
        "Des numéros qui se suivent, à une seconde d'écart.",
        "Et quatre cents essais en une minute, c'est six par seconde."
      ],
      reussite: "Deux cloches, donc. Une pour les rafales, une pour ceux qui comptent les portes. On les règle : elles sonneront pendant, et plus après. Le guetteur a sursauté. Il dormait.",
      trouve: "Détecter : une rafale d'échecs, des numéros qui se suivent. L'alerte part pendant, pas après."
    },
    {
      type: "ecrire",
      recit: "« Et le mien ? » demande le guetteur. Il te tend son journal à lui. Hier soir, derrière la haie. Il y a trois mille lignes. Tu lis les quinze premières. Puis tu les relis, avec un doigt dessous.",
      demande: "Combien de soldats différents sont passés, là ? En chiffres.",
      montre: ["# 21:00:00  un très grand casque", "# 21:00:02  un tout petit casque", "# 21:00:04  un qui boite", "# 21:00:06  casserole en casque", "# 21:00:08  un tambour", "# 21:00:10  une lance tordue", "# 21:00:12  un drapeau recousu", "# 21:00:14  un qui tousse", "# 21:00:16  des moustaches", "# 21:00:18  un qui bâille", "# 21:00:20  une marmite sur le dos", "# 21:00:22  celle qui ferme", "# 21:01:12  un très grand casque", "# 21:01:14  un tout petit casque", "# 21:01:16  un qui boite"],
      reponses: ["12"],
      faux: [
        { t: "15", non: "Quinze lignes, oui. Mais relis la treizième. Tu ne l'as pas déjà vue ?" },
        { t: "3000", non: "C'est ce que tout le monde répond, depuis cent ans. On a compté les lignes." },
        { t: "3", non: "Trois sont passés deux fois. Compte aussi ceux qu'on n'a pas encore revus." }
      ],
      preuve: { lang: "python", dans: ["journal = \"\"\"", "@", "\"\"\"", "print(len({l[12:] for l in journal.strip().split(\"\\n\")}))"], sortie: "12" },
      indices: [
        "Ne regarde pas les heures. Regarde les gens.",
        "Il y a un moment où la liste recommence.",
        "Compte-les jusqu'à celle qui ferme."
      ],
      reussite: "Douze. Toujours les mêmes, toujours dans le même ordre. Ils font le tour de la colline, et ils repassent. Deux cent cinquante fois par nuit. « Douze fois deux cent cinquante », dit la régente. Elle s'assied.",
      trouve: "Un journal se lit. Compter les lignes ne dit pas ce qu'il y a dedans."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu finis le nôtre, avant d'aller dormir. Au vestiaire, quand on refuse un casier à quelqu'un, il faut que cela se sache : un avertissement, avec le numéro du casier et le nom. Rien d'autre.",
      demande: "Écris la ligne, au niveau <code>warning</code> : <code>accès refusé casier=… nom=…</code>, avec deux <code>%s</code>, puis <code>pk</code> et <code>nom</code>.",
      montre: ["def refuser(pk, nom, bracelet):", "    @", "    return 404"],
      reponses: ['logger.warning("accès refusé casier=%s nom=%s", pk, nom)'],
      faux: [
        { t: 'logger.info("accès refusé casier=%s nom=%s", pk, nom)', non: "<code>info</code>, c'est pour les jours normaux. Personne ne se réveillera." },
        { t: 'logger.warning("accès refusé casier=%s nom=%s bracelet=%s", pk, nom, bracelet)', non: "Et voilà son bracelet dans le journal. Celui qui le lira pourra le porter." },
        { t: 'logger.warning("accès refusé")', non: "À qui ? Pour quel casier ? Demain, tu te poseras la question." }
      ],
      preuve: { lang: "python", dans: ["import logging, sys", "logger = logging.getLogger(\"tour\"); logger.handlers = [logging.StreamHandler(sys.stdout)]; logger.setLevel(logging.INFO); logger.propagate = False", "logger.handlers[0].setFormatter(logging.Formatter(\"%(levelname)s %(message)s\"))", "@", "refuser(42, \"lui\", \"7k2m\")", "refuser(43, \"lui\", \"7k2m\")"], sortie: "WARNING accès refusé casier=42 nom=lui\nWARNING accès refusé casier=43 nom=lui" },
      indices: [
        "<code>logger</code>, un point, le niveau.",
        "D'abord la phrase, avec ses deux trous. Puis ce qui va dedans, dans l'ordre.",
        "Le bracelet, lui, reste où il est."
      ],
      reussite: "Qui, quoi, quand, et pas un mot de trop. La régente, elle, n'a pas bougé. Elle rit tout doucement. Et puis elle ne rit plus. « Cent ans, dit-elle. Ils doivent être si fatigués. »"
    }
  ],
  fin: "Derrière la haie, le très grand casque repasse. Le petit. Celui qui boite. Tu les entends respirer, maintenant que tu sais. Une dame compte les oiseaux, au pied de la tour, avec des jumelles. Elle a pâli en voyant le journal ouvert. « Beau temps pour les mésanges », dit-elle.",
  acquis: "Tu sais ce qu'un journal doit dire, ce qu'il doit taire, et tu sais le lire.",
  suite: "La porte s'ouvre d'un coup. Le général Estoc. « Alors, ce journal ? Trois mille ? » Ses médailles tintent. S'il apprend qu'ils sont douze, demain matin, il passe la haie. Tu regardes la régente. Elle regarde le général. « Trois mille », dit-elle. Et pour une fois, elle n'est pas sous la table."
};
