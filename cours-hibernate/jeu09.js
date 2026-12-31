/* Leçon 9 — « Séance tenante », épisode 9 : @OneToMany, mappedBy, le côté qui écrit et le côté qui reflète.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Le miroir du vestibule",
  decor: "manoir-miroir",
  decorFin: "manoir-reflets",
  avant: "Chaque apparition a son fantôme. Sauf une : trois heures, petits pas, un rire.",
  debut: "Dans le vestibule, il y a un grand miroir. Les fantômes l'adorent : c'est le seul endroit où ils se voient. « D'une apparition, dit Hortense, je sais remonter au fantôme. Je veux l'inverse. De moi, toutes mes apparitions. Certaines étaient <em>très</em> réussies. »",
  but: "Donner à chaque fantôme la liste de ses apparitions, sans rien ajouter au registre.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "@OneToMany(mappedBy = \"occupant\") private List<Apparition> apparitions = new ArrayList<>();", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "public List<Apparition> getApparitions() { return apparitions; }", "}", "// Apparition.java", "@Entity @Table(name = \"apparition\") public class Apparition {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String lieu;", "@ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = \"occupant_id\", nullable = false) private Occupant occupant;", "protected Apparition() { }", "public Apparition(String lieu) { this.lieu = lieu; }", "public Long getId() { return id; }", "public String getLieu() { return lieu; }", "public Occupant getOccupant() { return occupant; }", "public void setOccupant(Occupant occupant) { this.occupant = occupant; }", "}", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE, humeur VARCHAR(40));", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02', 'distrait'), (2, 'Feu', 'Hortense', '1792-10-19', 'soupçonneuse'), (3, 'Feu', 'Gontran', '1801-01-06', 'nerveux'), (4, 'Feu', 'Ernestine', '1803-07-14', 'en voix'), (5, 'Feu', 'Théodule', '1810-03-21', 'ponctuel'), (6, 'Feu', 'Mathurin', '1811-11-11', 'boudeur'), (7, 'Feu', 'Léontine', '1820-02-29', 'glaciale'), (8, 'Feu', 'Zélie', '1833-05-05', 'joyeuse'), (9, 'Feu', 'Zoé', '1833-05-05', 'joyeuse'), (10, 'Feu', 'Gaspard', '1840-09-30', 'inquiet'), (11, 'Feu', 'Victorine', '1872-06-12', 'absente'), (12, 'Feu', 'Achille', '1899-12-24', 'absent'), (14, NULL, 'Tison', '2026-11-01', 'fier'), (15, NULL, 'Moi', '2026-11-01', 'fatigué');", "CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));", "INSERT INTO apparition (lieu, occupant_id) VALUES ('cuisine', 10), ('baignoire', 4), ('miroir', 2), ('escalier', 1), ('escalier', 2);"],
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Le lien existe déjà, une fois, en bas, dans <code>occupant_id</code>. Il n'y a rien à ajouter. La liste d'Hortense n'est qu'un reflet : elle montre, à l'envers, ce que le champ <code>occupant</code> d'<code>Apparition</code> a écrit.",
      demande: "Colle sur la liste l'étiquette « une vers plusieurs », et dis de quel champ elle est le miroir.",
      montre: ["@", "private List<Apparition> apparitions", "        = new ArrayList<>();"],
      reponses: ["@OneToMany(mappedBy = \"occupant\")"],
      faux: [
        { t: "@OneToMany(mappedBy = \"occupant_id\")", non: "Ça, c'est la colonne. Le miroir reflète un champ Java, celui d'<code>Apparition</code>." },
        { t: "@OneToMany", non: "Sans dire ce qu'elle reflète, il croit à une deuxième relation, et cherche une table qui n'existe pas." },
        { t: "@ManyToOne(mappedBy = \"occupant\")", non: "« Plusieurs vers un », c'est l'autre bout. Ici : une Hortense, plusieurs apparitions." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant { @Id private Long id; protected Occupant() { } public List<Apparition> getApparitions() { return apparitions; }", "@", "}", "// console", "for (Apparition a : em.find(Occupant.class, 2L).getApparitions()) System.out.println(a.getLieu());"], sortie: "miroir\nescalier" },
      indices: [
        "« Un vers plusieurs », en anglais.",
        "<code>mappedBy</code>, puis le nom d'un champ Java, entre guillemets.",
        "Ce champ est de type <code>Occupant</code>, dans la classe <code>Apparition</code>."
      ],
      reussite: "« <em>Miroir. Escalier.</em> » Hortense relit la liste avec tendresse. « Le miroir, c'était moi. J'ai fait hurler un notaire. » Elle soupire. « On ne fait plus de notaires comme ça. »",
      trouve: "<code>@OneToMany(mappedBy = \"champ\")</code> : la liste reflète ce que l'autre côté écrit."
    },
    {
      type: "toucher", code: true,
      recit: "« L'escalier du premier, minuit, c'est <em>moi</em> ! dit Hortense. Pas Anatole. Corrigez. » C'est l'apparition numéro 4, et le registre la donne à son frère.",
      demande: "Quelle ligne la lui rend <em>vraiment</em>, jusque dans le registre ?",
      montre: ["tx.begin();", "Occupant hortense = em.find(Occupant.class, 2L);", "Apparition a = em.find(Apparition.class, 4L);", "@", "tx.commit();"],
      choix: [
        { t: "a.setOccupant(hortense);", oui: true },
        { t: "hortense.getApparitions().add(a);", non: "Tu as peint sur le miroir. C'est joli, mais dans la pièce, rien n'a changé." },
        { t: "hortense.setOccupant(a);", non: "Hortense n'a pas d'occupant. C'est l'apparition qui en a un." }
      ],
      preuve: { lang: "spring", dans: ["@", "lire(\"SELECT occupant_id FROM apparition WHERE id = 4\");"], sortie: "2" },
      indices: [
        "Un côté écrit. L'autre reflète.",
        "Celui qui écrit porte la clé étrangère.",
        "C'est l'apparition qu'il faut changer, pas la liste."
      ],
      reussite: "« <em>Merci.</em> » Anatole, plié dans l'escalier, met la patte derrière l'oreille. « Plaît-il ? — Rien, Anatole. — Ah. Moi aussi », dit-il.",
      trouve: "Seul le côté <code>@ManyToOne</code> écrit la clé. Changer le reflet ne change rien en base."
    },
    {
      type: "toucher",
      recit: "Tison s'entraîne sur une copie, et il oublie <code>mappedBy</code>. Cette fois, Hibernate a le droit de créer les tables. Il voit deux liens différents, là où il n'y en a qu'un. Alors il fait du zèle.",
      demande: "Que fabrique-t-il, en plus des deux tables prévues ?",
      montre: ["@OneToMany", "private List<Apparition> apparitions", "        = new ArrayList<>();"],
      choix: [
        { t: "Une colonne dans occupant", non: "Une seule case pour une liste entière ? Ça ne tiendrait pas." },
        { t: "Rien du tout", non: "Il a compris qu'il y avait une relation de plus. Il faut bien qu'il la range quelque part." },
        { t: "Une troisième table", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/><property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "<property name=\"hibernate.hbm2ddl.auto\" value=\"create\"/>", "</properties></persistence-unit>", "// registre.sql", "", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant { @Id private Long id; protected Occupant() { }", "@", "}", "// console", "lire(\"SELECT IF(COUNT(*) = 3, 'Une troisième table', COUNT(*)) FROM information_schema.tables WHERE table_schema = DATABASE()\");"], sortie: "Une troisième table" },
      indices: [
        "Pour lui, ce lien-là n'est rangé nulle part.",
        "Une liste ne tient pas dans une case.",
        "Quand un lien n'a pas sa place, on lui bâtit…"
      ],
      reussite: "Une table entière, pour ranger ce qui l'était déjà. « C'est comme acheter une deuxième maison pour y mettre le miroir », dit Perséverin. Tison ne voit pas le problème.",
      trouve: "Sans <code>mappedBy</code>, Hibernate invente une table de jointure de trop."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Si on change le reflet et pas la personne, on ne s'y retrouve plus, dit Léontine sans cesser de tricoter. Faites les deux d'un coup, et qu'on n'en parle plus. » C'est la phrase la plus aimable de sa semaine.",
      demande: "Dans <code>Occupant</code>, complète la méthode : la liste est à jour, reste à prévenir l'apparition.",
      montre: ["public void ajouter(Apparition a) {", "    apparitions.add(a);", "    @", "}"],
      reponses: ["a.setOccupant(this);"],
      faux: [
        { t: "a.setOccupant(occupant);", non: "Ici, il n'y a pas de variable <code>occupant</code>. L'occupant, c'est l'objet où l'on se trouve." },
        { t: "this.setOccupant(a);", non: "À l'envers : c'est l'apparition qui reçoit un occupant." },
        { t: "a.getOccupant();", non: "Tu lui demandes qui elle est. Il faut le lui dire." }
      ],
      preuve: { lang: "spring", dans: ["// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant { @Id private Long id; @OneToMany(mappedBy = \"occupant\") private List<Apparition> apparitions = new ArrayList<>(); protected Occupant() { } public List<Apparition> getApparitions() { return apparitions; }", "@", "}", "// console", "tx.begin(); Occupant h = em.find(Occupant.class, 2L); Apparition a = new Apparition(\"grenier\"); h.ajouter(a); em.persist(a); tx.commit(); System.out.println(h.getApparitions().size()); lire(\"SELECT occupant_id FROM apparition WHERE lieu = 'grenier'\");"], sortie: "3\n2" },
      indices: [
        "C'est l'apparition qui porte la clé. Il faut donc lui parler, à elle.",
        "Le même setter que pour l'escalier.",
        "Et l'occupant à lui donner, c'est l'objet lui-même : quatre lettres."
      ],
      reussite: "Un seul appel, et les deux côtés sont d'accord. La personne et son reflet lèvent la patte en même temps. « Enfin », dit Léontine. Clic, clic, font les aiguilles."
    }
  ],
  fin: "Le miroir a du succès. Ils se pressent tous devant, à douze, pour se recoiffer, se tirer la langue, vérifier qu'ils sont là. « Ne poussez pas ! » Tison, assis sur le guéridon, s'amuse à compter les reflets. Un. Deux. Cinq. Onze. Douze…",
  acquis: "Tu sais refléter une relation avec mappedBy, et savoir quel côté écrit pour de vrai.",
  suite: "« … Treize ! » dit-il. Tu recomptes : douze. Tison, lui, ne quitte pas le miroir des yeux. Un coin, en bas, près du rideau. Il ouvre la bouche. Il la referme. « Non, dit-il enfin. Douze. J'ai mal compté. » C'est la première fois qu'il l'avoue."
};
