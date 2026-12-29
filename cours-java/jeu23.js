/* Leçon 23 — « Le Golem », épisode 23 : null qui explose, Optional plein ou vide, orElse, ifPresent.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Le nid vide",
  decor: "vallee3",
  avant: "Les dragons attendent un mot, toujours le même. Mais il en manque un : au bout de la vallée, le plus grand nid est vide.",
  debut: "On y tiendrait à vingt. La paille est gelée, et personne ne sait plus qui dormait là. Ni Basalte, ni Première, ni les tablettes. Tison grimpe sur le bord, glisse, et roule jusqu'au milieu. On ne le voit presque plus. « C'est confortable », dit une petite voix, tout au fond.",
  but: "Cherche qui dormait dans le grand nid, sans que le vide fasse tout s'écrouler.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Grès interroge la table des nids, sûr de lui. Le grand nid n'y est pas. La table ne prévient personne. Elle répond quand même : elle répond le vide.",
      demande: "Tout compile. Touche la ligne qui fera tout s'écrouler.",
      choix: [
        { t: "HashMap<String, String> nids = new HashMap<>();", non: "Une table, vide pour l'instant. Rien de dangereux." },
        { t: "nids.put(\"nid zéro\", \"Première\");", non: "Un nid, un nom. Tout va bien." },
        { t: "String nom = nids.get(\"grand nid\");", non: "Voilà le vide qui entre, sur la pointe des pieds. Mais il ne fait encore aucun bruit." },
        { t: "System.out.println(nom.toUpperCase());", oui: true },
        { t: "System.out.println(\"Trouvé !\");", non: "Le programme s'est arrêté juste avant." }
      ],
      preuve: { lang: "java", sortie: "", exception: "NullPointerException" },
      indices: [
        "Que vaut <code>nom</code>, quand la table ne connaît pas la clé ?",
        "Le vide ne gêne personne, tant qu'on ne lui demande rien.",
        "Cherche la première ligne qui met un point juste après <code>nom</code>."
      ],
      reussite: "NullPointerException. Grès tombe à la renverse. « Elle savait qu'il n'y avait rien, dit-il depuis le sol. Elle aurait pu le dire. »",
      trouve: "Appeler une méthode sur <code>null</code> arrête tout."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Éclat apporte deux boîtes fermées. Sur chacune, il a écrit : « peut-être vide ». Au moins, elles, elles préviennent.",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["Optional<String> zero = Optional.ofNullable(\"Première\");", "Optional<String> grand = Optional.ofNullable(null);", "System.out.println(zero.isPresent());", "System.out.println(grand.isPresent());", "System.out.println(grand.orElse(\"inconnu\"));"],
      reponses: ["true\nfalse\ninconnu"],
      faux: [
        { t: "true\nfalse\nnull", non: "<code>orElse</code> donne une valeur de secours quand la boîte est vide. C'est tout son intérêt." },
        { t: "Première\nnull\ninconnu", non: "<code>isPresent()</code> ne sort rien de la boîte. Elle répond : oui, non." },
        { t: "true\ntrue\ninconnu", non: "La boîte existe, d'accord. Mais dedans, il n'y a rien." }
      ],
      preuve: { lang: "java" },
      indices: [
        "<code>isPresent()</code> demande : y a-t-il quelque chose dedans ?",
        "<code>ofNullable(null)</code> fabrique une boîte vide, sans rien casser.",
        "Vrai pour la pleine, faux pour la vide. Et la vide donne sa valeur de secours."
      ],
      reussite: "« Inconnu », dit la boîte. C'est peu. Mais c'est une réponse, et personne n'est tombé à la renverse.",
      trouve: "<code>orElse</code> donne la valeur, ou une réponse de secours."
    },
    {
      type: "toucher", code: true,
      recit: "« Ouvre-la, dit Tison du fond du nid. On verra bien. » Il y a quatre façons d'ouvrir une boîte peut-être vide. Une seule ne fait de mal à personne.",
      demande: "La boîte <code>grand</code> est vide. Comment lire sans que tout s'arrête ?",
      montre: ["String nom = grand.@;", "System.out.println(nom);"],
      choix: [
        { t: "get()", non: "Sur une boîte vide, <code>get()</code> lève une exception. On retombe à la renverse." },
        { t: "orElseThrow()", non: "Celle-là fait exprès de lever une exception quand il n'y a rien." },
        { t: "isPresent()", non: "Vrai ou faux : ça ne rentre pas dans un <code>String</code>." },
        { t: "orElse(\"un très grand dragon\")", oui: true }
      ],
      preuve: { lang: "java", sortie: "un très grand dragon", dans: ["Optional<String> grand = Optional.empty();", "@"] },
      indices: [
        "Il faut que <code>nom</code> reçoive un texte, même si la boîte est vide.",
        "Deux de ces façons lèvent une exception. Une autre ne rend pas un texte.",
        "« La valeur, ou sinon… » : <code>orElse</code>."
      ],
      reussite: "« Un très grand dragon », lit Basalte. On n'en sait pas plus. Au fond du nid, Tison ne dit rien. C'est tellement rare que tout le monde se tourne vers lui.",
      trouve: "Dans le grand nid dormait un très grand dragon."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dans la vallée, on dit bonsoir à chaque nid avant la nuit. S'il y a quelqu'un, on dit son nom. S'il n'y a personne, on ne dit rien, et on passe.",
      demande: "Si <code>habitant</code> contient un nom, affiche <code>\"Bonsoir, \" + nom</code>. Sinon, rien. Avec <code>ifPresent</code>, et <code>nom</code> dans la lambda.",
      montre: ["// habitant : un Optional<String>, un par nid", "@"],
      reponses: ["habitant.ifPresent(nom -> System.out.println(\"Bonsoir, \" + nom));", "habitant.ifPresent((nom) -> System.out.println(\"Bonsoir, \" + nom));", "habitant.ifPresent(nom -> { System.out.println(\"Bonsoir, \" + nom); });"],
      faux: [
        { t: "System.out.println(\"Bonsoir, \" + habitant.get());", non: "Très bien, jusqu'au premier nid vide. Et là, tout s'arrête." },
        { t: "System.out.println(\"Bonsoir, \" + habitant);", non: "« Bonsoir, Optional[Suie]. » Tu salues la boîte, pas le dragon." },
        { t: "habitant.ifPresent(\"Bonsoir, \" + nom);", non: "<code>ifPresent</code> attend un geste. Où est la flèche ?" },
        { t: "if (habitant.isPresent()) {\n    System.out.println(\"Bonsoir, \" + habitant.get());\n}", marche: true, non: "Ça marche, et c'est prudent. Mais on peut le dire en une fois : donne le geste à la boîte." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "Bonsoir, Suie\nBonsoir, Première", dans: ["for (Optional<String> habitant : List.of(Optional.of(\"Suie\"), Optional.<String>empty(), Optional.of(\"Première\"))) {", "@", "}"] },
      indices: [
        "Demande-le à la boîte : <code>habitant</code>, un point, la méthode.",
        "Entre les parenthèses, une lambda : <code>nom</code>, la flèche, l'affichage.",
        "<code>habitant.ifPresent(nom -> System.out.println(…));</code>"
      ],
      reussite: "« Bonsoir, Suie. Bonsoir, Première. » Et devant le grand nid, rien. Tison s'est endormi au milieu. Autour de lui, tout doucement, la paille dégèle."
    }
  ],
  fin: "« Laisse-le dormir », dit Basalte. Vous restez là un moment, sans parler. Dans son casier fermé à clé, il garde 340, pas 339. « Une place vide, dit-il, ce n'est pas rien. C'est une boîte où il y a eu un nom. » Et il souffle sur la paille, pour qu'elle ne regèle pas.",
  acquis: "Tu sais annoncer qu'il n'y a peut-être rien, et continuer quand même.",
  suite: "En redescendant, Éclat tapote la base d'un doigt de pierre. Toc, toc. Ça sonne creux. Sous la mousse, un sceau rond, grand comme un bouclier, couvert de signes très serrés. Il y en a un par doigt. Et celui de l'index est déjà fendu."
};
