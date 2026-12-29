/* Leçon 10 — « Le Golem », épisode 10 : créer une ArrayList, ajouter, retirer, supprimer en boucle, faire l'appel.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "L'appel",
  decor: "vallee1",
  avant: "Les pics ont reçu un ordre : « serrez-les bien ». Il faut sortir les dragons de la vallée, et d'abord en dresser la liste.",
  debut: "« Une liste, c'est simple », dit Grès, et il prend un burin. Au dixième nom, un dragon roule dans le nid d'à côté. Au vingtième, une pierre en forme de dragon s'est couchée dans le rang : Basalte la salue poliment. Grès regarde son tableau gravé, déjà faux. « Il me faudrait de la pierre molle. »",
  but: "Dresse une liste qui s'allonge et se raccourcit, et fais l'appel des 340 dragons.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Une liste qui grandit toute seule, à chaque nouveau nom : voilà la pierre molle. Au départ, elle est vide. Et elle n'accepte que du texte.",
      demande: "Crée <code>noms</code>, une <code>ArrayList</code> de <code>String</code>, vide.",
      montre: ["@", "noms.add(\"Suie\");", "noms.add(\"Première\");", "System.out.println(noms.size() + \" dragons sur la liste\");"],
      reponses: ["ArrayList<String> noms = new ArrayList<>();", "ArrayList<String> noms = new ArrayList<String>();", "List<String> noms = new ArrayList<>();", "List<String> noms = new ArrayList<String>();"],
      faux: [
        { t: "ArrayList noms = new ArrayList();", non: "Sans rien entre chevrons, tout peut entrer. Même une pierre. Dis ce que la liste accepte.", marche: true },
        { t: "String[] noms = new String[340];", non: "Un tableau est figé pour toujours : c'est ce que Grès a déjà, et c'est déjà faux." },
        { t: "ArrayList<String> noms;", non: "Tu as l'étiquette, pas la liste. Rien n'a été fabriqué : il manque <code>new</code>." },
        { t: "ArrayList<String> noms = new ArrayList<>;", non: "Fabriquer un objet demande des parenthèses, même vides." }
      ],
      preuve: { lang: "java", sortie: "2 dragons sur la liste" },
      indices: [
        "Même forme que l'oreille de Basalte : le type, le nom, puis <code>new</code>.",
        "Le type des éléments se met entre chevrons, juste après <code>ArrayList</code>.",
        "À droite, les chevrons peuvent rester vides. Pas les parenthèses : elles sont vides, mais obligatoires."
      ],
      reussite: "Grès caresse la liste, qui s'allonge sous ses doigts. « Elle respire », dit-il. Et il ajoute un nom, juste pour voir.",
      trouve: "Une <code>ArrayList</code> grandit avec <code>add</code>, et <code>size()</code> dit où elle en est."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Ambrette a roulé hors de la vallée, Ronfleur a changé de nom dans son sommeil. Grès corrige. Quand un nom s'en va, les autres se serrent.",
      demande: "Qui est là, maintenant ? Écris ce qui s'affiche.",
      montre: ["// noms contient : Suie, Ambrette, Ronfleur, Griselle", "noms.remove(1);", "noms.set(1, \"Vieux-Cuivre\");", "System.out.println(noms.get(1));", "System.out.println(noms.get(2));"],
      reponses: ["Vieux-Cuivre\nGriselle"],
      faux: [
        { t: "Ronfleur\nGriselle", non: "Ronfleur a bien glissé en 1, puis <code>set</code> a écrit un autre nom à sa place." },
        { t: "Vieux-Cuivre\nRonfleur", non: "Après <code>remove(1)</code>, tout le monde se décale : Ronfleur est déjà en 1 quand <code>set</code> arrive." },
        { t: "Suie\nVieux-Cuivre", non: "Les places se numérotent à partir de 0 : Suie est en 0." }
      ],
      preuve: { lang: "java", dans: ["List<String> noms = new ArrayList<>(List.of(\"Suie\", \"Ambrette\", \"Ronfleur\", \"Griselle\"));", "@"] },
      indices: [
        "Récris la liste après chaque ligne.",
        "<code>remove(1)</code> enlève Ambrette, et ceux de droite avancent d'une place.",
        "Il reste Suie, Ronfleur, Griselle. Puis la place 1 change de nom."
      ],
      reussite: "Quatre noms, puis trois, sans un trou. Grès est ému. « Quand quelqu'un part, dit-il, la liste se resserre. » Un silence. « Moi aussi, je ferais ça. »",
      trouve: "Après un <code>remove</code>, tous les suivants reculent d'une place."
    },
    {
      type: "toucher", code: true,
      recit: "Restent les pierres couchées dans le rang. Basalte parcourt la liste et retire chaque « pierre ». Quand deux se suivent, la seconde lui échappe toujours.",
      demande: "Quelle ligne ajouter pour n'en oublier aucune ?",
      montre: ["// noms : Suie, pierre, Ambrette, pierre, pierre", "for (int i = 0; i < noms.size(); i++) {", "    if (noms.get(i).equals(\"pierre\")) {", "        noms.remove(i);", "        @", "    }", "}", "System.out.println(noms);"],
      choix: [
        { t: "i++;", non: "Il avançait déjà trop vite : maintenant, il en saute deux." },
        { t: "break;", non: "Il s'arrête à la première. L'autre se rendort, rassurée." },
        { t: "i--;", oui: true },
        { t: "noms.remove(i);", non: "Il retire aussi la suivante, sans regarder qui c'est. Adieu, Ambrette." }
      ],
      preuve: { lang: "java", sortie: "[Suie, Ambrette]", dans: ["List<String> noms = new ArrayList<>(List.of(\"Suie\", \"pierre\", \"Ambrette\", \"pierre\", \"pierre\"));", "@"] },
      indices: [
        "Après un retrait, qui a pris la place qui vient de se vider ?",
        "La seconde pierre a glissé à la place <code>i</code>. Et la boucle, elle, passe à la suivante.",
        "Il faut rester sur place : reculer d'un pas, avant que la boucle n'avance."
      ],
      reussite: "Un pas en arrière à chaque retrait, et plus une pierre ne passe. Les dernières roulent hors du rang, vexées.",
      trouve: "Quand on retire en avançant, on recule d'un pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La nuit est claire. Basalte prend sa plus belle voix. L'un après l'autre, il va dire tous les noms, et chacun remuera la queue en dormant.",
      demande: "Avec un for-each sur <code>noms</code>, affiche chaque <code>nom</code>, un par ligne.",
      montre: ["// noms contient : Suie, Griselle, Première", "@"],
      reponses: ["for (String nom : noms) {\n    System.out.println(nom);\n}", "for (String nom : noms)\n    System.out.println(nom);"],
      faux: [
        { t: "for (nom : noms) {\n    System.out.println(nom);\n}", non: "De quel type est <code>nom</code> ? Dis-le en le créant." },
        { t: "for (String noms : nom) {\n    System.out.println(nom);\n}", non: "À l'envers : d'abord celui que tu tiens, puis les deux-points, puis la liste." },
        { t: "for (String nom : noms) {\n    System.out.println(noms);\n}", non: "Il crie la liste entière, trois fois de suite. Dans le bloc, c'est <code>nom</code> qu'on affiche." },
        { t: "for (String nom in noms) {\n    System.out.println(nom);\n}", non: "Java met deux-points entre les deux, là où d'autres langages écrivent <code>in</code>." },
        { t: "for (int i = 0; i < noms.size(); i++) {\n    System.out.println(noms.get(i));\n}", non: "Ça marche ! Mais ici, le numéro ne sert à rien. Essaie sans : un for-each.", marche: true }
      ],
      preuve: { lang: "java", affiche: true, sortie: "Suie\nGriselle\nPremière", dans: ["List<String> noms = new ArrayList<>(List.of(\"Suie\", \"Griselle\", \"Première\"));", "@"] },
      indices: [
        "Un for-each n'a pas besoin de numéro : il te tend les éléments un par un.",
        "Dans la parenthèse : le type, le nom de celui que tu tiens, deux-points, la liste.",
        "Puis un bloc qui affiche celui que tu tiens. Lui seul."
      ],
      reussite: "Suie. Griselle. Première. Les noms descendent la vallée, et partout des queues remuent dans la paille. Tison compte sur ses griffes, puis sur celles de Grès."
    }
  ],
  fin: "« Trois cent trente-neuf », dit Tison. Il recompte. Trois cent trente-neuf. Basalte touche son casier verrouillé : 340. Il manque quelqu'un. Tout au bout de la vallée, derrière les autres, il y a un nid que personne n'a chauffé. Le plus grand de tous. Vide, et froid depuis longtemps.",
  acquis: "Tu sais tenir une liste vivante : ajouter, retirer sans rien sauter, et faire l'appel.",
  suite: "Sous la paille gelée du grand nid, un rouleau. Pas si vieux que ça. Il n'est pas écrit en Java, mais avec des mots de tous les jours : POUR, SI, TANT QUE. « L'écriture des Sculpteurs, dit Basalte. Leurs plans, avant de tailler. » Quelqu'un l'a mis là pour qu'on le trouve."
};
