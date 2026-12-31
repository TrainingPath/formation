/* Leçon 13 — « Séance tenante », épisode 13 : JPQL, la classe et l'attribut, les paramètres nommés, getSingleResult.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Où étiez-vous à 19 h 26 ?",
  decor: "manoir-pendules",
  decorFin: "manoir-cle",
  avant: "Une séance n'a jamais été refermée. Et il y a une lueur violette sous la porte de la cave.",
  debut: "Toutes les pendules de la maison disent 19 h 26. Théodule, qui les collectionne, a une théorie. « Elles sont d'accord », dit-il. C'est l'heure où la lumière s'est éteinte, le 21 novembre 1926. Et cette fois, Hortense ne veut plus lire les fiches une à une. « Interrogez-les <em>tous</em>. Ensemble. »",
  but: "Poser une question au registre entier, dans la langue des objets.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "private String alibi;", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "public String getAlibi() { return alibi; }", "}", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE, alibi VARCHAR(40));", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02', 'à table'), (2, 'Feu', 'Hortense', '1792-10-19', 'à table'), (3, 'Feu', 'Gontran', '1801-01-06', 'à table'), (4, 'Feu', 'Ernestine', '1803-07-14', 'à table'), (5, 'Feu', 'Théodule', '1810-03-21', 'à table'), (6, 'Feu', 'Mathurin', '1811-11-11', 'à table'), (7, 'Feu', 'Léontine', '1820-02-29', 'à table'), (8, 'Feu', 'Zélie', '1833-05-05', 'à table'), (9, 'Feu', 'Zoé', '1833-05-05', 'à table'), (10, 'Feu', 'Gaspard', '1840-09-30', 'à table'), (11, 'Feu', 'Victorine', '1872-06-12', 'à table'), (12, 'Feu', 'Achille', '1899-12-24', 'à table'), (14, NULL, 'Tison', '2026-11-01', NULL), (15, NULL, 'Moi', '2026-11-01', NULL);"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Le JPQL ressemble au SQL, mais il ne connaît ni tables ni colonnes. Il ne parle que de ce que tu as écrit en Java. Première question : combien étaient <em>à table</em>, à 19 h 26 ?",
      demande: "Que met-on après <code>FROM</code> ?",
      montre: ["List<Occupant> l = em.createQuery(", "    \"SELECT o FROM @ o WHERE o.alibi = :a\",", "    Occupant.class)", "    .setParameter(\"a\", \"à table\")", "    .getResultList();", "System.out.println(l.size());"],
      choix: [
        { t: "occupant", non: "Ça, c'est la table, en bas. Ici, une majuscule de moins, et il ne connaît plus personne." },
        { t: "Occupant", oui: true },
        { t: "Occupant.class", non: "Le nom de la classe suffit. Le <code>.class</code>, c'est pour dire ce que tu attends, plus loin." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["@"], sortie: "12" },
      indices: [
        "Tout ce qui suit <code>FROM</code> doit exister dans ton code Java.",
        "C'est le nom de l'entité.",
        "Les classes commencent par une majuscule."
      ],
      reussite: "Douze. Douze suspects, un seul alibi : <em>à table</em>. « Tous ? dit Hortense. Ensemble ? Mais alors, chacun a vu les autres. » Elle taille son crayon. « Ça ne m'arrange pas du tout. »",
      trouve: "En JPQL, on interroge l'entité (<code>Occupant</code>), pas la table (<code>occupant</code>)."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Commençons par les anciens. Ceux qui étaient déjà là avant 1800. Ils ont une meilleure mémoire. — Plaît-il ? » dit Anatole.",
      demande: "Complète la condition avec l'attribut de la date d'arrivée, vu depuis <code>o</code>.",
      montre: ["em.createQuery(", "    \"SELECT o FROM Occupant o WHERE @ < :d\",", "    Occupant.class)", "    .setParameter(\"d\", LocalDate.of(1800, 1, 1))", "    .getResultList()", "    .forEach(o -> System.out.println(o.getPrenom()));"],
      reponses: ["o.dateArrivee"],
      faux: [
        { t: "o.date_arrivee", non: "C'est la colonne, avec son tiret. Le JPQL veut le nom d'en haut, celui du champ Java." },
        { t: "occupant.dateArrivee", non: "Le bon attribut. Mais dans cette phrase, l'occupant a un petit nom, donné juste après <code>FROM</code>." },
        { t: "o.getDateArrivee()", non: "Pas de méthode ici : le nom du champ, tout simplement." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["@"], sortie: "Anatole\nHortense" },
      indices: [
        "Dans la classe, le champ est écrit en un seul mot, avec une majuscule au milieu.",
        "On part du petit nom choisi après <code>FROM</code>, puis un point.",
        "<code>o.date…</code>"
      ],
      reussite: "Anatole et Hortense. « Ce soir-là ? dit Anatole. J'étais à table. J'ai repris du gâteau. Et puis, pouf. » Il regarde Hortense. « On fêtait quoi, déjà ? » Hortense lui marche sur la queue.",
      trouve: "Après un point, c'est l'attribut Java qu'on écrit : <code>o.dateArrivee</code>."
    },
    {
      type: "toucher",
      recit: "Zélie et Zoé sont arrivées le même jour, dans le même panier : le 5 mai 1833. Tison veut <em>la</em> personne née ce jour-là. Une seule. Il insiste.",
      demande: "On exige un résultat unique. Qu'obtient-on ?",
      montre: ["Occupant o = em.createQuery(", "    \"SELECT o FROM Occupant o\"", "    + \" WHERE o.dateArrivee = :d\", Occupant.class)", "    .setParameter(\"d\", LocalDate.of(1833, 5, 5))", "    .getSingleResult();"],
      choix: [
        { t: "La première des deux", non: "Il ne choisit pas à ta place. Tu as dit <em>une seule</em>, et il y en a deux." },
        { t: "Une exception", oui: true },
        { t: "null", non: "<code>getSingleResult</code> ne rend jamais <code>null</code>. Avec zéro résultat non plus, d'ailleurs." }
      ],
      preuve: { lang: "spring", dans: ["@"], sortie: "", exception: "NonUniqueResultException" },
      indices: [
        "« Single » : un, et un seul.",
        "Combien sont arrivées ce jour-là ?",
        "Il préfère s'arrêter que deviner."
      ],
      reussite: "<em>NonUniqueResultException</em>. « On nous l'a toujours dit », soupirent les jumelles, ensemble. Avec <code>getResultList</code>, on aurait eu les deux, sans dispute.",
      trouve: "<code>getSingleResult</code> exige exactement un résultat ; dans le doute, <code>getResultList</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On sonne. M. Lambris, sur le paillasson, tend un petit papier. « Cherchez donc ce nom pour moi. » Dessus : <code>x' OR '1' = '1</code>. Collé dans la requête, ce drôle de nom ferait sortir <em>tout le monde</em>.",
      demande: "Écris la requête, entre guillemets : l'occupant <code>o</code> dont le <code>prenom</code> vaut le paramètre <code>:p</code>.",
      montre: ["// saisie : le papier de M. Lambris", "List<Occupant> l = em.createQuery(", "    @,", "    Occupant.class)", "    .setParameter(\"p\", saisie)", "    .getResultList();", "System.out.println(l.size());"],
      reponses: ["\"SELECT o FROM Occupant o WHERE o.prenom = :p\"", "\"select o from Occupant o where o.prenom = :p\"", "\"FROM Occupant o WHERE o.prenom = :p\"", "\"from Occupant o where o.prenom = :p\""],
      faux: [
        { t: "\"SELECT o FROM Occupant o WHERE o.prenom = '\" + saisie + \"'\"", non: "<strong>Surtout pas !</strong> Son papier devient un morceau de ta question. C'est exactement ce qu'il espère." },
        { t: "\"SELECT * FROM occupant WHERE prenom = :p\"", non: "C'est du SQL. En JPQL : l'entité, son petit nom, et <code>o.</code> devant l'attribut." },
        { t: "\"SELECT o FROM Occupant o WHERE prenom = p\"", non: "Un paramètre commence par deux points, et l'attribut se lit depuis <code>o</code>." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["String saisie = \"x' OR '1' = '1\";", "@"], sortie: "0" },
      indices: [
        "Trois morceaux : ce qu'on veut, dans quelle entité, à quelle condition.",
        "Le paramètre reste un trou : <code>:p</code>. C'est <code>setParameter</code> qui le remplira.",
        "<code>\"SELECT o FROM Occupant o WHERE …\"</code>"
      ],
      reussite: "Zéro. Personne ne s'appelle comme ça. M. Lambris reprend son papier. « Dommage, dit-il. Je voulais seulement savoir… combien vous êtes. » Ses deux pieds n'ont pas bougé du paillasson."
    }
  ],
  fin: "« À table, tous les douze, relit Hortense. Pour un… » Elle s'arrête. « Pour un anniversaire, dit Gaspard. J'avais fait un gâteau. — L'anniversaire de qui ? » demande Tison. Douze fantômes regardent leurs pattes. Victorine sort de la pièce sans passer par la porte.",
  acquis: "Tu sais interroger les entités en JPQL, avec des paramètres, et choisir entre un résultat et une liste.",
  suite: "La salle à manger est fermée à clé depuis cent ans. Perséverin a la clé. Il la regarde. Il te regarde. « Je voulais vous dire, commence-t-il, le treizième couvert, c'est celui de la… » Il dort. Tu prends la clé, tout doucement."
};
