/* Leçon 17 — « Séance tenante », épisode 17 : begin, commit, rollback, une transaction restée ouverte, try / catch / finally.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Tout, ou rien",
  decor: "manoir-cave",
  decorFin: "manoir-non",
  avant: "« Libre de tout occupant » : à la signature, tous ceux du registre seront effacés. Ça s'est déjà fait.",
  debut: "Perséverin ouvre enfin la porte de la cave. « Vous auriez fini par y venir », dit-il. Tout en bas, sur un pupitre, le grand registre est ouvert à la page du 21 novembre 1926. C'est de là que venait la lueur. L'encre est violette. Elle brille. En cent ans, elle n'a jamais séché.",
  but: "Comprendre ce qui s'est passé ce soir-là, à 19 h 26.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "}", "// Cave.java", "public class Cave {", "public static void compter() throws Exception { Console__.lire(\"SELECT COUNT(*) FROM occupant WHERE id < 13\"); }", "public static List<Occupant> famille(EntityManager em) { return em.createQuery(\"SELECT o FROM Occupant o WHERE o.id < 13 ORDER BY o.id\", Occupant.class).getResultList(); }", "}", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02'), (2, 'Feu', 'Hortense', '1792-10-19'), (3, 'Feu', 'Gontran', '1801-01-06'), (4, 'Feu', 'Ernestine', '1803-07-14'), (5, 'Feu', 'Théodule', '1810-03-21'), (6, 'Feu', 'Mathurin', '1811-11-11'), (7, 'Feu', 'Léontine', '1820-02-29'), (8, 'Feu', 'Zélie', '1833-05-05'), (9, 'Feu', 'Zoé', '1833-05-05'), (10, 'Feu', 'Gaspard', '1840-09-30'), (11, 'Feu', 'Victorine', '1872-06-12'), (12, 'Feu', 'Achille', '1899-12-24'), (14, NULL, 'Tison', '2026-11-01'), (15, NULL, 'Moi', '2026-11-01');"],
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "L'écriture est élégante, pressée. Une seule transaction. Quelqu'un l'a ouverte, a condamné toute la famille, et allait valider. Puis la phrase s'arrête, avec un grand trait de travers.",
      demande: "<code>Cave.compter()</code> compte les Feu, au registre. Vu d'aujourd'hui, quel nombre affiche-t-il ?",
      montre: ["// 21 novembre 1926", "seance1926.getTransaction().begin();", "// … ici, une ligne illisible : ça brille trop", "for (Occupant o : famille)", "    seance1926.remove(o);", "// … et la lumière s'éteint.", "", "Cave.compter();"],
      reponses: ["12"],
      faux: [
        { t: "0", non: "Il les a condamnés, tous. Mais il n'a pas eu le temps de valider : au registre, rien n'a bougé." },
        { t: "11", non: "C'est <em>tout, ou rien</em>. Une transaction ne s'exécute pas à moitié." }
      ],
      preuve: { lang: "spring", dans: ["EntityManager seance1926 = emf.createEntityManager(); List<Occupant> famille = Cave.famille(seance1926);", "@"] },
      indices: [
        "Combien étaient-ils, avant ?",
        "Cherche le <code>commit</code>.",
        "Il n'y en a pas."
      ],
      reussite: "Douze. Toujours là. Personne n'a jamais validé cette page. « Encore là, récite Tison tout bas. Mais plus pour longtemps. Dès qu'on valide… » Gontran regarde sa patte. <em>J'ai déjà senti ça.</em>",
      trouve: "Tant que rien n'est validé, le reste du monde ne voit aucun changement."
    },
    {
      type: "toucher",
      recit: "Hortense a compris la première. Elle ne dit rien. Elle referme son carnet, celui où il est écrit <em>Suspects</em>. Puis elle te regarde, pour que ce soit toi qui le dises.",
      demande: "Ni commit, ni rollback. Alors, depuis cent ans, que sont-ils ?",
      choix: [
        { t: "Morts", non: "Il aurait fallu que quelqu'un valide. Personne ne l'a fait." },
        { t: "Détachés", non: "Leur séance n'a jamais été fermée. C'est même pour ça qu'ils te répondent." },
        { t: "Condamnés, en attente", oui: true }
      ],
      indices: [
        "Quelqu'un a écrit <code>remove</code> devant leurs noms.",
        "Et la page n'est pas finie.",
        "C'est la quatrième façon d'être là."
      ],
      reussite: "« Pas morts, dit Hortense. <em>En suspens.</em> » Léontine a posé ses aiguilles. Anatole pleure, et il trouve que c'est très agréable. « Alors on peut encore… » commence Zoé. « … nous rattraper ? » finit Zélie.",
      trouve: "Une transaction ni validée ni annulée laisse tout en suspens, et garde ses verrous."
    },
    {
      type: "toucher", code: true,
      recit: "« Voilà ce qui arrive, dit Perséverin, quand on interrompt une transaction et que personne ne ramasse les morceaux. » Un accident au milieu, ça doit se prévoir. Ici, un occupant sans prénom : le registre refuse tout net.",
      demande: "Quelle ligne, dans le <code>catch</code>, ne laisse rien en suspens ?",
      montre: ["try {", "    tx.begin();", "    em.persist(new Occupant(null));", "    tx.commit();", "} catch (RuntimeException e) {", "    @", "    throw e;", "} finally {", "    System.out.println(tx.isActive());", "    em.close();", "}"],
      choix: [
        { t: "tx.begin();", non: "En ouvrir une deuxième, par-dessus celle qui vient de casser ? Il refuse, et la première reste ouverte." },
        { t: "if (tx.isActive()) tx.rollback();", oui: true },
        { t: "em.clear();", non: "Tu vides la table, mais la transaction reste ouverte. C'est justement ce qu'on reproche à 1926." }
      ],
      preuve: { lang: "spring", dans: ["@"], sortie: "false", exception: "not-null property" },
      indices: [
        "Il faut défaire tout ce qui a été commencé.",
        "« Revenir en arrière », en anglais.",
        "Et seulement si elle est encore ouverte."
      ],
      reussite: "Annulé, fermé, propre. L'erreur continue sa route, et rien ne traîne derrière elle. « C'est exactement ce qu'il aurait fallu », dit Perséverin. Il regarde la page violette. « Enfin. Presque. »",
      trouve: "Le motif complet : <code>try</code>, <code>commit</code>, <code>rollback</code> dans le <code>catch</code>, <code>close</code> dans le <code>finally</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Mais alors c'est <em>facile</em> ! crie Tison. On annule la page ! Toute la page ! Et ils sont sauvés ! » Douze fantômes retiennent leur souffle. Perséverin a ouvert la bouche. Il cherche un mot.",
      demande: "<code>page</code> est la transaction de 1926. Écris ce qui l'annule tout entière.",
      montre: ["EntityTransaction page =", "    seance1926.getTransaction();", "if (page.isActive())", "    @"],
      reponses: ["page.rollback();"],
      faux: [
        { t: "page.commit();", non: "<strong>Surtout pas !</strong> C'est le mot qu'il allait écrire. Les douze disparaîtraient." },
        { t: "tx.rollback();", non: "Ça, c'est ta transaction à toi. C'est la page de 1926 qu'il faut annuler." },
        { t: "page.close();", non: "Une transaction ne se ferme pas. Elle se valide, ou elle s'annule." }
      ],
      preuve: { lang: "spring", dans: ["EntityManager seance1926 = emf.createEntityManager(); seance1926.getTransaction().begin(); for (Occupant o : Cave.famille(seance1926)) seance1926.remove(o);", "@", "System.out.println(page.isActive()); Cave.compter();"], sortie: "false\n12" },
      indices: [
        "Le même mot que dans le <code>catch</code>.",
        "Mais sur l'autre transaction.",
        "<code>page.r…();</code>"
      ],
      reussite: "Tout serait défait, comme si rien n'avait été écrit. Ta main descend vers la page. « <strong>NON !</strong> » En cent ans, Perséverin n'a jamais élevé la voix. Une ampoule éclate."
    }
  ],
  fin: "« Tout, ou rien, dit-il, à bout de souffle. <em>Tout</em>, ou rien. Et cette page n'a pas commencé avec les douze. » Il pose la patte sur la première ligne, celle qui brille trop. « Quelqu'un venait de signer, juste avant. Si vous annulez, vous annulez aussi… »",
  acquis: "Tu sais ce que protègent begin, commit et rollback, et ce qu'on risque à laisser une page ouverte.",
  suite: "Valider, et les douze disparaissent. Annuler, et quelqu'un d'autre n'aura jamais existé. « <em>Qui ?</em> » demandent-ils, tous ensemble. Perséverin lutte. Il s'accroche au pupitre. Il articule. « La… pe… tite… A… » Boum."
};
