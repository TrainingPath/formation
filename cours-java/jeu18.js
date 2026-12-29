/* Leçon 18 — « Le Golem », épisode 18 : HashMap : associer, remplacer, valeur de repli, compter, parcourir les clés.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Un mot pour chacun",
  decor: "vallee2",
  decorFin: "vallee3",
  avant: "Dans les archives, une tablette donne, pour chaque dragon, le mot qui peut le réveiller. Il ne faut surtout pas se tromper.",
  debut: "« Suie, c'est quel mot ? » Grès relit la tablette depuis le début. Trois cent quarante lignes. Là-haut, Quartz crie que son doigt glisse. « Et Griselle ? » Grès recommence depuis le début. Tison se cache les yeux derrière une aile. À ce rythme, vous aurez fini au printemps. Pas le prochain.",
  but: "Retrouve le mot d'un dragon du premier coup, et réveille-le.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une table où l'on demande un nom, et qui répond un mot, sans rien relire : c'est ce qu'il faut. Éclat a commencé à la remplir. Il s'est trompé une fois, et s'est corrigé.",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["HashMap<String, String> mots = new HashMap<>();", "mots.put(\"Suie\", \"miette\");", "mots.put(\"Griselle\", \"orage\");", "mots.put(\"Suie\", \"braise\");", "System.out.println(mots.get(\"Suie\"));", "System.out.println(mots.size());", "System.out.println(mots.get(\"Tison\"));"],
      reponses: ["braise\n2\nnull"],
      faux: [
        { t: "miette\n3\nnull", non: "Une clé n'a qu'une place : le second <code>put</code> sur « Suie » a <strong>remplacé</strong> le premier." },
        { t: "braise\n3\nnull", non: "Trois <code>put</code>, mais deux noms différents : « Suie » ne compte qu'une fois." },
        { t: "braise\n2\nTison", non: "« Tison » n'est pas dans la table. On ne reçoit pas la clé : on reçoit le vide." }
      ],
      preuve: { lang: "java" },
      indices: [
        "Une clé est unique. La reprendre, c'est changer sa valeur.",
        "Combien de noms différents dans la table ?",
        "Quand la clé n'existe pas, <code>get</code> répond <code>null</code>."
      ],
      reussite: "« Braise », pour Suie, d'un seul coup d'œil. Grès pose sa tablette, la regarde, et la range sous un pied de l'établi qui penchait.",
      trouve: "Une clé donne sa valeur tout de suite. Une clé absente donne <code>null</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tison n'est pas dans la table. Il fait semblant de ne pas avoir regardé. Quand un nom manque, mieux vaut une vraie réponse que le vide.",
      demande: "Range dans <code>mot</code>, un texte, le mot de \"Tison\". S'il n'est pas dans <code>mots</code>, que ce soit \"aucun\".",
      montre: ["@", "System.out.println(mot.toUpperCase());"],
      reponses: ["String mot = mots.getOrDefault(\"Tison\", \"aucun\");"],
      faux: [
        { t: "String mot = mots.get(\"Tison\");", non: "<code>null</code>. Et à la ligne suivante, on demande au vide de parler plus fort : tout s'écroule." },
        { t: "String mot = mots.getOrDefault(\"Tison\");", non: "Il faut deux choses entre les parenthèses : la clé, et la réponse de secours." },
        { t: "String mot = mots.getOrDefault(\"aucun\", \"Tison\");", non: "À l'envers : tu cherches un dragon nommé « aucun ». D'abord la clé." },
        { t: "String mot = mots.put(\"Tison\", \"aucun\");", non: "Tu viens de l'inscrire dans la table. Et <code>put</code> te rend l'ancienne valeur : le vide." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "AUCUN", dans: ["HashMap<String, String> mots = new HashMap<>(Map.of(\"Suie\", \"braise\", \"Griselle\", \"orage\"));", "@"] },
      indices: [
        "Une méthode ressemble à <code>get</code>, avec une réponse de secours.",
        "Son nom veut dire « prends, ou sinon par défaut ».",
        "<code>getOrDefault</code>, la clé, une virgule, la valeur de repli."
      ],
      reussite: "« AUCUN. » Tison hausse les épaules. « Normal. Moi, je suis déjà réveillé. » Mais il relit la liste jusqu'au bout, en croyant que personne ne le voit.",
      trouve: "Tison n'est pas dans la table des dragons."
    },
    {
      type: "toucher", code: true,
      recit: "En dormant, les dragons marmonnent toujours les mêmes mots. Lequel revient le plus ? Basalte écoute, et compte. Un compteur par mot, créé quand il en a besoin.",
      demande: "Quelle ligne compte chaque mot entendu ?",
      montre: ["// murmures : envol, braise, envol, orage, envol", "HashMap<String, Integer> compte = new HashMap<>();", "for (String m : murmures) {", "    @", "}", "System.out.println(\"envol : \" + compte.get(\"envol\"));"],
      choix: [
        { t: "compte.put(m, 1);", non: "À chaque fois, le compte repart à 1." },
        { t: "compte.put(m, compte.get(m) + 1);", non: "La première fois, <code>get</code> rend le vide, et on n'ajoute pas 1 au vide. NullPointerException." },
        { t: "compte.put(m, compte.getOrDefault(m, 0) + 1);", oui: true },
        { t: "compte.add(m);", non: "<code>add</code>, c'est pour les listes. Une table a besoin d'une clé et d'une valeur." }
      ],
      preuve: { lang: "java", sortie: "envol : 3", dans: ["String[] murmures = {\"envol\", \"braise\", \"envol\", \"orage\", \"envol\"};", "@"] },
      indices: [
        "Il faut lire l'ancien compte, ajouter un, et le remettre.",
        "La première fois, il n'y a pas d'ancien compte. Il en faut un par défaut.",
        "Ton carnet a déjà servi à éviter le vide. Même idée, avec 0."
      ],
      reussite: "« Envol », trois fois sur cinq. Le mot du pont, celui du tout premier jour. Tu échanges un regard avec Basalte. Pourquoi rêvent-ils tous de celui-là ?",
      trouve: "Le mot que les dragons répètent en dormant : envol."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il est temps d'essayer. Tu vas dire les noms, un par un, et le mot juste après. Doucement. La vallée retient son souffle.",
      demande: "Avec un for-each sur les clés de <code>mots</code>, avec <code>nom</code>, affiche le nom, puis <code>\" : \"</code>, puis son mot.",
      montre: ["// mots associe un nom de dragon à son mot", "@"],
      reponses: ["for (String nom : mots.keySet()) {\n    System.out.println(nom + \" : \" + mots.get(nom));\n}", "for (String nom : mots.keySet())\n    System.out.println(nom + \" : \" + mots.get(nom));"],
      faux: [
        { t: "for (String nom : mots) {\n    System.out.println(nom + \" : \" + mots.get(nom));\n}", non: "Une table ne se parcourt pas directement. Demande-lui d'abord l'ensemble de ses clés." },
        { t: "for (String nom : mots.keySet()) {\n    System.out.println(nom + \" : \" + mots.get(\"nom\"));\n}", non: "Entre guillemets, tu cherches un dragon qui s'appelle « nom ». Il n'y en a pas." },
        { t: "for (String nom : mots.values()) {\n    System.out.println(nom + \" : \" + mots.get(nom));\n}", non: "<code>values()</code> donne les mots, pas les noms. Et un mot n'est pas une clé." },
        { t: "for (String nom : mots.keySet()) {\n    System.out.println(nom);\n}", non: "Tu dis le nom, et rien après. Le dragon attend son mot." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "Suie : braise\nGriselle : orage", dans: ["Map<String, String> mots = new LinkedHashMap<>(); mots.put(\"Suie\", \"braise\"); mots.put(\"Griselle\", \"orage\");", "@"] },
      indices: [
        "Une table sait donner l'ensemble de ses clés : <code>keySet()</code>.",
        "La boucle te tend un nom. Avec lui, demande le mot.",
        "Dans le bloc : <code>nom</code>, le texte entre guillemets, puis <code>mots.get(nom)</code>."
      ],
      reussite: "« Suie : braise. » Un œil s'ouvre. La petite éternue, se redresse, et regarde le monde comme si on venait de le lui offrir. Le premier dragon réveillé depuis mille ans."
    }
  ],
  fin: "Suie vole en rond au-dessus des nids, un peu de travers. Il a fallu une heure pour qu'elle ouvre l'autre œil. « Un dragon par heure », calcule Basalte. Personne n'a le temps de compter plus loin : un cri, là-haut, puis un craquement. Schiste a lâché.",
  acquis: "Tu sais associer, retrouver sans chercher, éviter le vide, et compter mot par mot.",
  suite: "Le quatrième pic se couche lentement vers la vallée. Trois doigts pliés. « Combien de jours ? » demande Ardoise. Le casier de Basalte fait tic, tac, mais il s'est fêlé dans le couloir. On n'y lit plus aucun nombre. Il va falloir le calculer."
};
