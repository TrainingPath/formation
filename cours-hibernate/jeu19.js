/* Leçon 19 — « Séance tenante », épisode 19 : le cache de premier niveau, une ligne = un objet, deux contextes, clear.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Deux Hortense",
  decor: "manoir-allumette",
  decorFin: "manoir-roule",
  avant: "Sous la plaque de Tison, il y en avait une autre, plus petite : FEU ALLUMETTE.",
  debut: "La porte s'ouvre toute seule. Une toute petite dragonne, une couronne en papier sur la tête. On voit le lit à travers. « C'est moi qui ai éteint la lumière, dit Allumette. C'était mon anniversaire. J'ai soufflé mes bougies, j'ai fait un vœu. Et quand j'ai rouvert les yeux, je les avais tous <em>tués</em>. »",
  but: "Trouver de quelle séance ils sont, et comment les y rejoindre.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "}", "// Cave.java", "public class Cave {", "public static void compter() throws Exception { Console__.lire(\"SELECT COUNT(*) FROM occupant WHERE id < 13\"); }", "public static List<Occupant> famille(EntityManager em) { return em.createQuery(\"SELECT o FROM Occupant o WHERE o.id < 13 ORDER BY o.id\", Occupant.class).getResultList(); }", "}", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02'), (2, 'Feu', 'Hortense', '1792-10-19'), (3, 'Feu', 'Gontran', '1801-01-06'), (4, 'Feu', 'Ernestine', '1803-07-14'), (5, 'Feu', 'Théodule', '1810-03-21'), (6, 'Feu', 'Mathurin', '1811-11-11'), (7, 'Feu', 'Léontine', '1820-02-29'), (8, 'Feu', 'Zélie', '1833-05-05'), (9, 'Feu', 'Zoé', '1833-05-05'), (10, 'Feu', 'Gaspard', '1840-09-30'), (11, 'Feu', 'Victorine', '1872-06-12'), (12, 'Feu', 'Achille', '1899-12-24');"],
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Derrière toi, douze fantômes. « On te croyait <em>vivante</em>, dit Victorine. On te croyait vieille, avec des petits-enfants. On n'osait pas en parler. » Elle la serre si fort que leurs deux brumes n'en font qu'une.",
      demande: "Hortense renifle. « Du calme. Vérifions qui est qui. » On l'appelle deux fois, dans la même séance. Qu'est-ce qui s'affiche ?",
      montre: ["Occupant a = em.find(Occupant.class, 2L);", "Occupant b = em.find(Occupant.class, 2L);", "System.out.println(a == b);"],
      reponses: ["true"],
      faux: [
        { t: "false", non: "Il ne fabrique pas une seconde Hortense. Elle est déjà dans la pièce : il te la montre." }
      ],
      preuve: { lang: "spring", dans: ["@"] },
      indices: [
        "La première fois, Perséverin descend.",
        "La seconde, elle est déjà là.",
        "Une ligne du registre, une seule personne dans la pièce."
      ],
      reussite: "<code>true</code>. La même, deux fois. Au second appel, il n'est même pas descendu : elle était déjà à table. « Une seule Hortense par séance, dit Perséverin. C'est la règle. Et c'est bien assez. »",
      trouve: "Dans une même séance, une ligne n'est qu'un seul objet : le deuxième <code>find</code> ne coûte rien."
    },
    {
      type: "toucher",
      recit: "« Mais alors, pourquoi on voit à travers <em>nous</em> ? » demande Allumette. Perséverin déboutonne sa veste. Dans la poche, il y a une plume. Violette. « Parce que vous n'êtes pas de cette séance-ci, dit-il. Vous êtes de l'autre. »",
      demande: "On appelle le numéro 2 dans les deux séances : la tienne, et celle de 1926. Qu'affiche ce programme ?",
      montre: ["Occupant ici = em.find(Occupant.class, 2L);", "Occupant ailleurs =", "    seance1926.find(Occupant.class, 2L);", "System.out.println(ici == ailleurs);"],
      choix: [
        { t: "true", non: "Même numéro, même ligne. Mais chaque séance a sa propre pièce, et ses propres chaises." },
        { t: "false", oui: true },
        { t: "null", non: "On compare deux objets. La réponse est un oui, ou un non." }
      ],
      preuve: { lang: "spring", dans: ["EntityManager seance1926 = emf.createEntityManager();", "@"], sortie: "false" },
      indices: [
        "La mémoire d'une séance ne sort pas de la pièce.",
        "Chacune descend chercher la sienne.",
        "Deux séances, deux Hortense."
      ],
      reussite: "<code>false</code>. Sur la chaise, une Hortense toute neuve, en couleurs. À la porte, la nôtre, transparente. Elles se toisent. « Qui est cette <em>vieille</em> ? » disent-elles, exactement en même temps.",
      trouve: "Deux séances ont chacune leur copie. Ce qui change dans l'une, l'autre n'en sait rien."
    },
    {
      type: "toucher",
      recit: "« Ce soir-là, je l'ai ramassée dans le noir, dit Perséverin. Il allait valider. Depuis, je la tiens. » Tison a une idée : réinscrire tout le monde ici, dans ta séance à toi. Et tant pis pour 1926.",
      demande: "On réinscrit les douze ici. Mais 1926 finit quand même par valider. Des douze, combien en reste-t-il ?",
      montre: ["em.getTransaction().begin();", "for (Occupant o : Cave.famille(em))", "    em.persist(o);", "em.getTransaction().commit();", "", "plume.getTransaction().commit();", "Cave.compter();"],
      choix: [
        { t: "12", non: "Dans ta séance, ils étaient déjà bien portants : tu n'as rien changé du tout." },
        { t: "0", oui: true },
        { t: "24", non: "Une ligne reste une ligne. On ne dédouble personne au registre." }
      ],
      preuve: { lang: "spring", dans: ["EntityManager plume = emf.createEntityManager(); plume.getTransaction().begin(); plume.persist(new Occupant(\"Allumette\"));", "List<Occupant> famille = Cave.famille(plume); for (Occupant o : famille) plume.remove(o);", "@"], sortie: "0" },
      indices: [
        "Ta séance ne connaît pas les condamnations de l'autre.",
        "Celles-là attendent toujours, à l'encre violette.",
        "Et la dernière validation arrive après la tienne."
      ],
      reussite: "Zéro. Et au registre, une seule ligne : elle. Allumette, toute seule, dans une maison vide. « Non », dit-elle. C'est à peine un souffle. Alors c'est <em>là-bas</em> qu'il faut écrire, avec la violette.",
      trouve: "Pour défaire ce qu'une séance prépare, il faut agir dans cette séance-là."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Avant d'aller en 1926, on range ici, dit Léontine. Je ne veux pas de deux Hortense à table. Une, c'est déjà du travail. » Les deux Hortense ouvrent la bouche. « <em>Merci</em> », dit Léontine.",
      demande: "Renvoie d'un coup tous ceux que ta séance surveille, <em>sans la fermer</em>.",
      montre: ["Occupant ici = em.find(Occupant.class, 2L);", "@"],
      reponses: ["em.clear();"],
      faux: [
        { t: "em.close();", non: "Là, tu fermes la porte. On a dit : sans la fermer." },
        { t: "em.detach(ici);", non: "Celle-ci, oui. Et les onze autres ? Un seul mot vide toute la pièce." },
        { t: "plume.clear();", non: "<strong>Pas celle-là !</strong> Celle de 1926, on n'y touche pas encore." }
      ],
      preuve: { lang: "spring", dans: ["EntityManager plume = emf.createEntityManager(); plume.getTransaction().begin(); plume.persist(new Occupant(\"Allumette\"));", "List<Occupant> famille = Cave.famille(plume); for (Occupant o : famille) plume.remove(o);", "Occupant autre = em.find(Occupant.class, 3L);", "@", "System.out.println(em.isOpen() + \" \" + em.contains(ici) + \" \" + em.contains(autre) + \" \" + plume.contains(famille.get(0))); Object[] tout = plume.createQuery(\"SELECT COUNT(o) FROM Occupant o\").getResultList().toArray(); System.out.println(tout[0]);"], sortie: "true false false false\n1" },
      indices: [
        "Trois façons de détacher : quelqu'un, tout le monde, ou en fermant la porte.",
        "Il te faut celle du milieu.",
        "« Vider », « débarrasser », en anglais, comme une table."
      ],
      reussite: "La pièce est vide, et la porte reste ouverte. Tu tends la main. Perséverin regarde la plume, puis toi. Il ouvre les doigts, un par un. Ça craque. En cent ans, ils n'avaient pas bougé."
    }
  ],
  fin: "« Tant que je la tenais, personne ne pouvait valider. Mais si je dors, je la lâche. Alors je ne dors pas. — Depuis <em>cent ans</em> ? » Il te la donne. Il regarde sa patte vide, longtemps. « Alors, dit Perséverin… bonne nuit. » Et il tombe, d'un bloc.",
  acquis: "Tu sais qu'une séance ne connaît que ses propres objets, et la vider sans la fermer.",
  suite: "Vous le rattrapez de justesse, tous ensemble. La plume, non. Elle roule. Elle traverse le vestibule, passe sous la porte, et s'arrête sur le paillasson. Dehors, une main gantée la ramasse. « <em>Merci</em>, dit M. Lambris. Cent ans que je la cherche. »"
};
