/* Leçon 17 — « Le Golem », épisode 17 : lire un fichier ligne à ligne, découper, ajouter sans écraser, écrire et fermer.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Ce qui reste écrit",
  decor: "coeur",
  avant: "Au fond du bras de la main géante, il y a ses archives. Et une tablette de ton écriture : <code>essais.txt</code>.",
  debut: "À chaque fois que tout recommence, les mémoires s'effacent. La tienne aussi. Mais ce qui est gravé reste gravé : voilà pourquoi tu laissais des messages. « Donc, dit Éclat, si on veut se souvenir, il faut l'écrire dans la pierre. » Il a compris les fichiers avant tout le monde.",
  but: "Lis ce que tu as déjà essayé, et laisse une trace au cas où.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "La tablette est longue. Personne ne sait combien de lignes elle porte. Il faut l'ouvrir, lire tant qu'il en reste, et afficher à mesure.",
      demande: "Remets les cinq lignes dans l'ordre.",
      montre: ["@", "} catch (FileNotFoundException e) {", "    System.out.println(\"Rien à lire.\");", "}"],
      morceaux: ["try (Scanner lecteur = new Scanner(new File(\"essais.txt\"))) {", "    while (lecteur.hasNextLine()) {", "        String ligne = lecteur.nextLine();", "        System.out.println(ligne);", "    }"],
      preuve: { lang: "java", sortie: "4;courir;la chute\n9;crier;personne n'entend\n11;prendre la voix de Basalte;tout recommence", dans: ["Files.writeString(Path.of(\"essais.txt\"), \"4;courir;la chute\\n9;crier;personne n'entend\\n11;prendre la voix de Basalte;tout recommence\\n\");", "@"] },
      indices: [
        "On ouvre avant de lire, et on demande s'il reste une ligne avant de la prendre.",
        "La lecture et l'affichage vont ensemble, dans la boucle.",
        "<code>try</code>, puis <code>while</code>, puis lire, puis afficher, puis l'accolade de la boucle."
      ],
      reussite: "Les lignes défilent sur le mur. Courir. Crier. Creuser. Attendre. Chaque fois, une idée, et chaque fois, la même fin. Tison lit par-dessus ton épaule, sans une blague.",
      trouve: "On lit tant qu'il reste une ligne : <code>hasNextLine()</code>, puis <code>nextLine()</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La dernière ligne est la plus nette. Trois morceaux, séparés par des points-virgules. Tu la découpes, pour ne rien lire de travers.",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["String ligne = \"11;prendre la voix;tout recommence\";", "String[] champs = ligne.split(\";\");", "int essai = Integer.parseInt(champs[0]);", "System.out.println(essai + 1);", "System.out.println(champs[2]);"],
      reponses: ["12\ntout recommence"],
      faux: [
        { t: "111\ntout recommence", non: "<code>parseInt</code> en a fait un vrai nombre : ici, <code>+</code> additionne." },
        { t: "12\nprendre la voix", non: "Les morceaux se numérotent depuis 0 : <code>champs[2]</code> est le troisième." },
        { t: "11\ntout recommence", non: "Le programme n'affiche pas <code>essai</code>, mais <code>essai + 1</code>." }
      ],
      preuve: { lang: "java" },
      indices: [
        "<code>split</code> donne trois morceaux, numérotés 0, 1 et 2.",
        "Le premier morceau est converti en nombre avant l'addition.",
        "11 et 1, additionnés. Puis le troisième morceau, tel quel."
      ],
      reussite: "Douze. C'est maintenant. « Prendre la voix, tout recommence », répète Basalte. Il touche sa gorge de pierre. « Et si c'était à cause de ça ? »",
      trouve: "À l'essai 11, on a pris la voix de Basalte, et tout a recommencé."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut ajouter la ligne du douzième essai, sous les autres. Sous les autres, pas à leur place : onze vies de pierre tiennent sur cette tablette.",
      demande: "Quel morceau ajoute une ligne sans rien effacer ?",
      montre: ["try (BufferedWriter burin = new BufferedWriter(@)) {", "    burin.write(\"12;changer l'ordre;?\");", "    burin.newLine();", "}"],
      choix: [
        { t: "new FileWriter(\"essais.txt\")", non: "Tout seul, il repart d'une tablette lisse. Onze essais, effacés d'un coup de burin." },
        { t: "new FileWriter(\"essais.txt\", true)", oui: true },
        { t: "new FileReader(\"essais.txt\")", non: "Celui-là lit. Il n'a jamais tenu un burin." },
        { t: "new FileWriter(\"essais.txt\", false)", non: "<code>false</code> veut dire : pas d'ajout. Tout serait effacé." }
      ],
      preuve: { lang: "java", sortie: "4 lignes", dans: ["Files.writeString(Path.of(\"essais.txt\"), \"4;courir;la chute\\n9;crier;personne n'entend\\n11;prendre la voix;tout recommence\\n\");", "@", "System.out.println(Files.readAllLines(Path.of(\"essais.txt\")).size() + \" lignes\");"] },
      indices: [
        "Écrire dans un fichier l'écrase, sauf si on demande autre chose.",
        "Cette demande est un second paramètre, vrai ou faux.",
        "« Ajouter à la fin ? » Oui : <code>true</code>."
      ],
      reussite: "La douzième ligne se grave sous la onzième. À la place du résultat, un point d'interrogation. Éclat trouve que c'est la plus belle.",
      trouve: "<code>true</code> pour ajouter à la fin. Sans lui, on écrase."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et si ça ne marchait pas ? S'il y avait un treizième essai ? Tu prends une tablette vierge. Cette fois, tu ne laisseras pas un avertissement. Tu laisseras un conseil.",
      demande: "Ouvre un <code>PrintWriter</code> nommé <code>sortie</code> sur \"message.txt\", dans un <code>try</code> qui le fermera tout seul. Écris-y la ligne \"Fais confiance à Basalte.\"",
      montre: ["@", "} catch (IOException e) {", "    System.out.println(\"La pierre est trop dure.\");", "}"],
      reponses: ["try (PrintWriter sortie = new PrintWriter(\"message.txt\")) {\n    sortie.println(\"Fais confiance à Basalte.\");"],
      faux: [
        { t: "try {\n    PrintWriter sortie = new PrintWriter(\"message.txt\");\n    sortie.println(\"Fais confiance à Basalte.\");", non: "Personne ne ferme le fichier : le message reste en l'air, et la tablette est vide. Ouvre-le dans la parenthèse du <code>try</code>." },
        { t: "try (PrintWriter sortie = new PrintWriter(\"message.txt\")) {\n    System.out.println(\"Fais confiance à Basalte.\");", non: "Tu l'as dit à voix haute. Pour le graver, c'est à <code>sortie</code> qu'il faut parler." },
        { t: "try (PrintWriter sortie = \"message.txt\") {\n    sortie.println(\"Fais confiance à Basalte.\");", non: "Un nom n'est pas un burin. Fabrique l'objet, avec <code>new</code>." },
        { t: "PrintWriter sortie = new PrintWriter(\"message.txt\");\nsortie.println(\"Fais confiance à Basalte.\");", non: "Et le <code>try</code> ? Le <code>catch</code> l'attend, juste en dessous, et c'est lui qui ferme la tablette." }
      ],
      preuve: { lang: "java", sortie: "Gravé : Fais confiance à Basalte.", dans: ["Files.deleteIfExists(Path.of(\"message.txt\"));", "@", "System.out.println(\"Gravé : \" + Files.readString(Path.of(\"message.txt\")).trim());"] },
      indices: [
        "Deux lignes : ouvrir, écrire. L'accolade est déjà fermée plus bas.",
        "La ressource se crée dans la parenthèse du <code>try</code>, comme pour lire.",
        "<code>try (PrintWriter sortie = new PrintWriter(…)) {</code>, puis <code>sortie.println(…);</code>"
      ],
      reussite: "Le burin glisse, la poussière tombe, la tablette se referme. Basalte a lu. Il ne dit rien. Il ramasse la poussière, et la garde dans sa main fermée."
    }
  ],
  fin: "Douze lignes, maintenant. Tu les relis encore. Et si toutes ces fois, l'erreur était la même ? Tu avais si peur du mot CHUTE que tu prenais sa voix à Basalte. Alors, au dernier jour, il ne disait rien du tout. Et rien, ça ne réveille personne.",
  acquis: "Tu sais lire un fichier jusqu'au bout, le découper, y ajouter une ligne, et le refermer.",
  suite: "Au bas de la pile, une tablette plus lourde que les autres : pour chaque dragon, le mot qui peut le réveiller. Trois cent quarante lignes. « Il ne faudra pas se tromper, dit Basalte. Suie, réveillée avec le mot de Vieux-Cuivre, mettrait le feu partout. »"
};
