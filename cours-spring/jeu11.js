/* Leçon 11 — « Le Bureau du printemps », épisode 11 : @ManyToOne, la clé étrangère, la boucle infinie du JSON, mappedBy.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "Le couloir sans fin",
  decor: "bureau-couloir",
  decorFin: "bureau-courant",
  avant: "Dehors, quelqu'un grave sur la vitre le nom de chaque employé. Et Capucine est descendue dans le tunnel, toute seule.",
  debut: "Vous la suivez à quatre pattes. Le tunnel débouche derrière un mur, dans un couloir que personne ne connaît. Sur la première porte : <em>Équipe des Bleus</em>. Tison ouvre. Derrière, il y a une photo de Véronique, et une autre porte.",
  but: "Traverse le couloir, et rattrape Capucine.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Chaque employé a une équipe, une seule. Une équipe a plusieurs employés. C'était expliqué au-dessus de la porte, mais la plaque est tombée.",
      demande: "Quelle étiquette va sur le champ <code>equipe</code> ?",
      montre: ["@Entity", "public class Employe {", "    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)", "    private Long id;", "    private String nom;", "", "    @", "    @JoinColumn(name = \"equipe_id\")", "    private Equipe equipe;", "}"],
      choix: [
        { t: "@OneToMany", non: "À l'envers : ça dirait « un employé, plusieurs équipes »." },
        { t: "@Column", non: "Une équipe n'est pas un texte ni un nombre : c'est une autre entité." },
        { t: "@ManyToOne", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// pom : data-jpa, h2", "// Equipe.java", "@Entity public class Equipe { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom = \"les Bleus\"; public String getNom() { return nom; } }", "// EquipeRepository.java", "public interface EquipeRepository extends JpaRepository<Equipe, Long> { }", "// EmployeRepository.java", "public interface EmployeRepository extends JpaRepository<Employe, Long> { }", "// Employe.java", "@", "// console", "Equipe bleus = bean(EquipeRepository.class).save(new Equipe());", "Employe v = new Employe(); java.lang.reflect.Field f = Employe.class.getDeclaredField(\"equipe\"); f.setAccessible(true); f.set(v, bleus); bean(EmployeRepository.class).save(v);", "System.out.println(\"Elle travaille chez \" + ((Equipe) f.get(bean(EmployeRepository.class).findAll().get(0))).getNom() + \".\");"], sortie: "Elle travaille chez les Bleus." },
      indices: [
        "Lis de gauche à droite : le côté où tu es, puis le côté d'en face.",
        "Combien d'employés pour une équipe ? Combien d'équipes pour un employé ?",
        "Plusieurs vers une. En anglais, tout collé."
      ],
      reussite: "La plaque remise, la porte s'ouvre. Une équipe, des photos, d'autres portes. Vous courez. Gauche, droite, gauche. Loin devant, on entend de petits pas.",
      trouve: "Plusieurs employés, une équipe : <code>@ManyToOne</code>, sur le champ qui tient l'objet."
    },
    {
      type: "toucher",
      recit: "Tison veut comprendre. Il y a deux registres, celui des employés et celui des équipes. Quelque part, un petit numéro relie les deux. Il faut savoir où il est écrit.",
      demande: "Dans quelle table se trouve la colonne <code>equipe_id</code> ?",
      montre: ["// dans Employe", "@ManyToOne(optional = false)", "@JoinColumn(name = \"equipe_id\")", "private Equipe equipe;", "", "// dans Equipe", "@OneToMany(mappedBy = \"equipe\")", "private List<Employe> employes;"],
      choix: [
        { t: "EMPLOYE", oui: true },
        { t: "EQUIPE", non: "Une équipe a des dizaines d'employés. Il lui faudrait des dizaines de colonnes ! Et <code>mappedBy</code> n'en crée aucune." },
        { t: "EMPLOYE et EQUIPE", non: "Une seule fois suffit. L'autre côté n'est qu'un reflet." }
      ],
      preuve: { lang: "spring", dans: ["// pom : data-jpa, h2", "// Equipe.java", "@Entity public class Equipe { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; @OneToMany(mappedBy = \"equipe\") private List<Employe> employes; protected Equipe() { } public Equipe(String nom) { this.nom = nom; } public Long getId() { return id; } public String getNom() { return nom; } public List<Employe> getEmployes() { return employes; } }", "// Employe.java", "@Entity public class Employe { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; @ManyToOne(optional = false) @JoinColumn(name = \"equipe_id\") private Equipe equipe; protected Employe() { } public Employe(String nom, Equipe equipe) { this.nom = nom; this.equipe = equipe; } public String getNom() { return nom; } public Equipe getEquipe() { return equipe; } }", "// console", "var l = new TreeSet<String>(); try (var c = bean(javax.sql.DataSource.class).getConnection(); var r = c.createStatement().executeQuery(\"SELECT table_name FROM information_schema.columns WHERE column_name = 'EQUIPE_ID' AND table_schema = 'PUBLIC'\")) { while (r.next()) l.add(r.getString(1)); }", "System.out.println(String.join(\" et \", l));"], sortie: "EMPLOYE" },
      indices: [
        "De quel côté n'y a-t-il qu'<em>une</em> chose à retenir ?",
        "<code>@JoinColumn</code> crée la colonne là où il est écrit.",
        "Chaque employé retient le numéro de son équipe."
      ],
      reussite: "« Donc, dit Tison, chacun a l'adresse de son équipe dans la poche. » Il ouvre une porte. L'équipe des Bleus. Encore ? Vous êtes déjà passés ici.",
      trouve: "La clé étrangère est du côté <code>@ManyToOne</code>. L'autre côté n'est qu'un miroir."
    },
    {
      type: "toucher", code: true,
      recit: "Une équipe montre ses employés. Chaque employé montre son équipe, qui montre ses employés, qui… Vous marchez depuis trois heures. Tison a fait une marque sur le mur : c'est la quatrième fois que vous la voyez.",
      demande: "Que rendre au visiteur, pour ne pas tourner en rond ?",
      montre: ["@GetMapping(\"/equipes/{id}\")", "public Object voir(@PathVariable Long id) {", "    Equipe equipe = repo.findById(id).orElseThrow();", "    return @;", "}"],
      choix: [
        { t: "equipe", non: "L'équipe, ses employés, leur équipe, ses employés… Le JSON ne finit jamais, et le visiteur reçoit un 500." },
        { t: "new EquipeDto(equipe.getNom())", oui: true },
        { t: "equipe.getEmployes()", non: "Chaque employé porte encore son équipe. Et l'on repart pour un tour." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, data-jpa, h2", "// Equipe.java", "@Entity public class Equipe { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; @OneToMany(mappedBy = \"equipe\") private List<Employe> employes; protected Equipe() { } public Equipe(String nom) { this.nom = nom; } public Long getId() { return id; } public String getNom() { return nom; } public List<Employe> getEmployes() { return employes; } }", "// Employe.java", "@Entity public class Employe { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; @ManyToOne(optional = false) @JoinColumn(name = \"equipe_id\") private Equipe equipe; protected Employe() { } public Employe(String nom, Equipe equipe) { this.nom = nom; this.equipe = equipe; } public String getNom() { return nom; } public Equipe getEquipe() { return equipe; } }", "// EquipeRepository.java", "public interface EquipeRepository extends JpaRepository<Equipe, Long> { }", "// EmployeRepository.java", "public interface EmployeRepository extends JpaRepository<Employe, Long> { }", "// EquipeDto.java", "public class EquipeDto { private final String nom; public EquipeDto(String nom) { this.nom = nom; } public String getNom() { return nom; } }", "// Guichet.java", "@RestController public class Guichet { private final EquipeRepository repo; public Guichet(EquipeRepository repo) { this.repo = repo; }", "@", "}", "// console", "Equipe bleus = bean(EquipeRepository.class).save(new Equipe(\"les Bleus\")); bean(EmployeRepository.class).save(new Employe(\"Véronique\", bleus));", "visiter(\"GET /equipes/1\");"], sortie: "{\"nom\":\"les Bleus\"}" },
      indices: [
        "Une entité entraîne toutes celles qu'elle connaît.",
        "Pour sortir, il faut une fiche plate, sans aucune porte dedans.",
        "Tu en as fabriqué une pour le formulaire 12."
      ],
      reussite: "Une fiche, un nom, pas de porte. Le couloir s'arrête net. Au bout, il n'y a qu'un mur, avec vous deux dessus. Un mur qui vous regarde.",
      trouve: "Deux entités qui se connaissent font un JSON sans fin. On rend un DTO, plat."
    },
    {
      type: "ecrire", comme: "code",
      recit: "C'est un miroir ! Du côté de l'équipe, la liste des employés n'est qu'un reflet : le vrai lien est en face, dans le champ <code>equipe</code> de l'employé. Encore faut-il le dire au miroir.",
      demande: "Écris l'étiquette : une équipe, plusieurs employés, reliés par leur champ <code>equipe</code>.",
      montre: ["@Entity", "public class Equipe {", "    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)", "    private Long id;", "", "    @", "    private List<Employe> employes;", "}"],
      reponses: ["@OneToMany(mappedBy = \"equipe\")"],
      faux: [
        { t: "@OneToMany", non: "Sans rien préciser, JPA croit que le lien n'existe pas, et il invente une troisième table." },
        { t: "@OneToMany(mappedBy = \"employes\")", non: "Ça, c'est le nom de <em>ce</em> champ. On veut celui d'en face." },
        { t: "@ManyToOne(mappedBy = \"equipe\")", non: "D'ici, c'est <em>une</em> équipe vers <em>plusieurs</em> employés." }
      ],
      preuve: { lang: "spring", dans: ["// pom : data-jpa, h2", "// Employe.java", "@Entity public class Employe { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; @ManyToOne @JoinColumn(name = \"equipe_id\") private Equipe equipe; }", "// Equipe.java", "@", "// console", "var l = new TreeSet<String>(); try (var c = bean(javax.sql.DataSource.class).getConnection(); var r = c.createStatement().executeQuery(\"SELECT table_name FROM information_schema.tables WHERE table_schema = 'PUBLIC'\")) { while (r.next()) l.add(r.getString(1)); }", "System.out.println(String.join(\", \", l));"], sortie: "EMPLOYE, EQUIPE" },
      indices: [
        "L'inverse de l'étiquette d'en face.",
        "<code>mappedBy</code> donne le nom du champ, de l'autre côté.",
        "<code>@OneTo…(mappedBy = \"…\")</code>"
      ],
      reussite: "Le miroir pivote. Un courant d'air glacé te saute au visage. Et là, de l'autre côté, assise par terre, il y a Capucine."
    }
  ],
  fin: "Elle ne pleure pas. Devant elle, il y a une paire de chaussures blanches, bien rangées, tournées vers la sortie. « C'est les siennes, dit-elle. Elle les a enlevées. Exprès. » À côté, dans la boue, des empreintes toutes rondes. Celles d'un chat.",
  acquis: "Tu sais relier deux entités, dire qui porte la clé, et sortir d'une boucle.",
  suite: "Au bout du tunnel, une grille. Derrière la grille, la nuit, la vraie, avec du vent dedans. Capucine tend la main vers dehors. Et soudain, quelque chose passe, tout près. Quelque chose de blanc, de lent, d'immense. Toutes vos lanternes s'éteignent."
};
