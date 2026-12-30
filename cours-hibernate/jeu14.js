/* Leçon 14 — « Séance tenante », épisode 14 : JOIN sur une association, COUNT, LEFT JOIN, projection.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Treize parts",
  decor: "manoir-table",
  decorFin: "manoir-cadeau",
  avant: "Le soir du 21 novembre 1926, ils étaient douze, à table, pour un anniversaire. On n'en parle pas.",
  debut: "La porte grince. La table est mise. En cent ans, personne n'a rien touché : ni les verres, ni les serviettes, ni, au milieu, sous une cloche de verre, le gâteau. Il est coupé. Et, à côté, il y a le cahier de Gaspard. Il y notait tout : chaque part, et pour qui.",
  but: "Faire parler le cahier : qui était là, et qui manque.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "@OneToMany(mappedBy = \"occupant\") private List<Part> parts = new ArrayList<>();", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "public List<Part> getParts() { return parts; }", "}", "// Part.java", "@Entity @Table(name = \"part\") public class Part {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = \"occupant_id\") private Occupant occupant;", "protected Part() { }", "public Long getId() { return id; }", "public Occupant getOccupant() { return occupant; }", "}", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02'), (2, 'Feu', 'Hortense', '1792-10-19'), (3, 'Feu', 'Gontran', '1801-01-06'), (4, 'Feu', 'Ernestine', '1803-07-14'), (5, 'Feu', 'Théodule', '1810-03-21'), (6, 'Feu', 'Mathurin', '1811-11-11'), (7, 'Feu', 'Léontine', '1820-02-29'), (8, 'Feu', 'Zélie', '1833-05-05'), (9, 'Feu', 'Zoé', '1833-05-05'), (10, 'Feu', 'Gaspard', '1840-09-30'), (11, 'Feu', 'Victorine', '1872-06-12'), (12, 'Feu', 'Achille', '1899-12-24'), (14, NULL, 'Tison', '2026-11-01'), (15, NULL, 'Moi', '2026-11-01');", "CREATE TABLE part (id BIGINT PRIMARY KEY AUTO_INCREMENT, occupant_id BIGINT, FOREIGN KEY (occupant_id) REFERENCES occupant(id));", "INSERT INTO part (occupant_id) VALUES (1), (1), (2), (3), (4), (5), (7), (8), (9), (10), (11), (12), (NULL);"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Chaque <code>Part</code> connaît son <code>occupant</code>. On commence simple : les parts d'Anatole. En JPQL, on ne joint pas des tables. On suit un lien que les classes connaissent déjà.",
      demande: "Comment suit-on le lien, depuis <code>p</code> ?",
      montre: ["List<Part> l = em.createQuery(", "    \"SELECT p FROM Part p JOIN @\"", "    + \" WHERE o.prenom = :n\", Part.class)", "    .setParameter(\"n\", \"Anatole\")", "    .getResultList();", "System.out.println(l.size());"],
      choix: [
        { t: "occupant o ON p.occupant_id = o.id", non: "C'est la façon du SQL, avec ses tables et ses colonnes. Le lien est déjà écrit dans la classe." },
        { t: "p.occupant o", oui: true },
        { t: "p.occupant_id o", non: "La colonne, c'est en bas. En haut, l'attribut s'appelle autrement, sans <code>_id</code>." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["@"], sortie: "2" },
      indices: [
        "Pars de <code>p</code>, et prends son attribut.",
        "Puis donne-lui un petit nom : <code>o</code>.",
        "Pas de <code>ON</code> : Hibernate connaît la clé."
      ],
      reussite: "Deux parts. « Plaît-il ? » dit Anatole. « On a <em>dit</em> une seule part chacun, Anatole », dit Léontine. Cela fait cent ans qu'elle attendait de le dire.",
      trouve: "En JPQL, on joint une association : <code>JOIN p.occupant o</code>, sans <code>ON</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Gaspard avait coupé treize parts. En face de chacune, dans le cahier, il a noté un nom. Sauf en face d'une. La plus grosse.",
      demande: "Qu'affiche ce programme ?",
      montre: ["long a = em.createQuery(", "    \"SELECT COUNT(p) FROM Part p\",", "    Long.class).getSingleResult();", "long b = em.createQuery(", "    \"SELECT COUNT(p) FROM Part p\"", "    + \" JOIN p.occupant o\",", "    Long.class).getSingleResult();", "System.out.println(a + \" parts, \" + b + \" noms\");"],
      reponses: ["13 parts, 12 noms"],
      faux: [
        { t: "13 parts, 13 noms", non: "La part sans nom n'a personne au bout de son lien. Un <code>JOIN</code> tout court la laisse tomber." },
        { t: "12 parts, 12 noms", non: "La première question ne joint rien : elle compte toutes les parts, même celle qui n'a pas de nom." }
      ],
      preuve: { lang: "spring", dans: ["@"] },
      indices: [
        "La première question compte tout.",
        "La seconde ne garde que les parts qui ont quelqu'un au bout.",
        "Une seule n'a personne."
      ],
      reussite: "Treize parts, douze noms. Le silence est si épais qu'on entend fondre la glace, qui n'est plus là depuis 1926. « J'ai dû me tromper en coupant », dit Gaspard. Il ne s'est jamais trompé en coupant.",
      trouve: "Un <code>JOIN</code> ne garde que ce qui a quelqu'un au bout du lien."
    },
    {
      type: "toucher", code: true,
      recit: "« Et moi ? grogne Mathurin. On ne parle jamais de moi. Je n'ai pas eu de gâteau. Je boudais. » Dans la liste, il n'apparaît même pas. Pour le voir, il faut garder aussi ceux qui n'ont rien.",
      demande: "Qui n'a rien mangé ? Choisis la bonne jointure.",
      montre: ["em.createQuery(\"SELECT o.prenom, COUNT(p)\"", "    + \" FROM Occupant o @ o.parts p\"", "    + \" GROUP BY o.prenom ORDER BY o.prenom\",", "    Object[].class).getResultList()", "    .forEach(l -> {", "        if ((Long) l[1] == 0)", "            System.out.println(l[0]);", "    });"],
      choix: [
        { t: "JOIN", non: "Lui oublie ceux qui n'ont aucune part. Mathurin boude de plus belle." },
        { t: "JOIN FETCH", non: "Ça, ce sera pour remplir des objets. Ici, on compte." },
        { t: "LEFT JOIN", oui: true }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["@"], sortie: "Mathurin\nMoi\nTison" },
      indices: [
        "On veut tous les occupants, même sans rien à droite.",
        "À droite, il n'y a rien. À gauche, il y a Mathurin.",
        "« Gauche », en anglais."
      ],
      reussite: "Mathurin, zéro. « Voilà, dit-il. C'est écrit. » Il a presque l'air content. Tison et toi aussi, vous avez zéro. « Ça, c'est une injustice », dit Tison, le nez sur la cloche.",
      trouve: "<code>LEFT JOIN</code> garde tout le monde, même ceux qui comptent pour zéro."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Relisez-moi la table, dit Hortense. Les prénoms, seulement les prénoms. Dans l'ordre du cahier. » Sa voix n'est plus tout à fait celle d'une enquêtrice.",
      demande: "Écris la requête entre guillemets : le <code>prenom</code> seul, en partant de <code>Part p</code>, et en joignant son occupant <code>o</code>.",
      montre: ["List<String> noms = em.createQuery(", "    @,", "    String.class).getResultList();"],
      reponses: ["\"SELECT o.prenom FROM Part p JOIN p.occupant o\"", "\"select o.prenom from Part p join p.occupant o\""],
      faux: [
        { t: "\"SELECT o FROM Part p JOIN p.occupant o\"", non: "Là, tu ramènes les occupants tout entiers. Elle ne veut que les prénoms." },
        { t: "\"SELECT o.prenom FROM Part p\"", non: "Qui est <code>o</code> ? Personne ne l'a présenté : il manque la jointure." },
        { t: "\"SELECT prenom FROM part JOIN occupant\"", non: "Ça, ce sont les tables. Prends les entités, et suis le lien depuis <code>p</code>." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["@", "System.out.println(noms.size() + \" prénoms\");"], sortie: "12 prénoms" },
      indices: [
        "Ce qu'on veut : un seul attribut de <code>o</code>.",
        "D'où l'on part : <code>Part p</code>. Puis on suit le lien, comme pour Anatole.",
        "<code>\"SELECT o.… FROM Part p JOIN …\"</code>"
      ],
      reussite: "Anatole, Anatole, Hortense, Gontran… Victorine, Achille. Tu lis, et ils hochent la tête, l'un après l'autre. Au dernier nom, personne ne bouge. Ils attendent. Il n'y a pas de treizième nom."
    }
  ],
  fin: "Tison a mis ses lunettes de détective, qui n'ont pas de verres. Dans le cahier, en face de la plus grosse part, il n'y a pas de nom. Il y a un dessin : une petite étoile. « C'est ma plus belle étoile », dit Gaspard, et il se mouche bruyamment.",
  acquis: "Tu sais joindre une association, compter sans oublier les zéros, et ne ramener que ce qu'il faut.",
  suite: "Tison est passé sous la nappe. Il en ressort à reculons, avec un paquet. Le papier a jauni, le ruban est intact. Personne ne l'a jamais ouvert. Il y a une étiquette, et une écriture ronde, celle de Victorine : <em>Pour tes huit ans.</em>"
};
