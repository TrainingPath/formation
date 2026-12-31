/* Leçon 21 — « Dragons à louer », épisode 21 : tout le trajet d'une fonctionnalité, @NotBlank, findByDragon, une affirmation vérifiable, louer.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "À louer",
  decor: "relais-defile",
  decorFin: "relais-centimetre",
  avant: "Louer, c'est dire du bien, en face, et que ce soit vrai. Privé de cela, un dragon rapetisse. Flatté, il gonfle, et il est creux.",
  debut: "Mercredi 21 avril, onze heures. La fanfare, les fanions, vingt dragons immenses qui tintent. Le docteur ouvre la marche. « Sublimes ! Uniques ! » Au bout de la route, la frontière. Et en travers de la route, assis, quelqu'un que personne n'avait regardé depuis trois semaines. « Je ne bouge pas », dit Moyen.",
  but: "Livrer une dernière version, et dire ce qu'on avait oublié de dire.",
  etapes: [
    {
      type: "ordonner",
      recit: "Il est <em>immense</em>. Et il pèse, lui : Mirabelle le loue tous les jours, à quatre heures. On a une heure. Il faut une page de plus : <em>Qu'a-t-il fait pour vous ?</em> Même pressé, on ne saute pas une marche.",
      demande: "Range le trajet de cette page, jusqu'au village.",
      morceaux: [
        "Une branche, avec le code et son test",
        "La CI verte, et une relecture",
        "Fusionner : la répétition se met à jour",
        "Coller une étiquette de version",
        "Un accord humain : la production",
        "La santé répond UP"
      ],
      intrus: [
        { t: "Pousser tout droit dans main, vu l'heure", non: "« COUAC ! » Surtout <em>vu l'heure</em>." }
      ],
      indices: [
        "Le code et son test naissent ensemble, à l'écart.",
        "La répétition d'abord. L'étiquette ensuite.",
        "On finit toujours par aller voir."
      ],
      reussite: "Huit minutes. Maître Barème a relu <em>chaque</em> ligne, à voix haute. Dans tout le village, un écran s'allume : « Vous avez connu Bouillon le 12 janvier. Qu'a-t-il fait pour vous ? »",
      trouve: "Branche, CI, relecture, répétition, étiquette, accord, santé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Les premières réponses tombent. « Rien. » « Pas mal. » Et trois espaces, de la part d'Esquive. Trois espaces, ça ne pèse rien. Bouillon attend, une oreille dressée.",
      demande: "Refuse les <code>termes</code> vides, ou faits d'espaces.",
      montre: ["public record MerciForm(", "    @NotNull Long dragonId,", "    @ String termes) { }"],
      reponses: ["@NotBlank"],
      faux: [
        { t: "@NotNull", non: "Trois espaces, ce n'est pas <em>rien</em>. Ce n'est pas un mot non plus." },
        { t: "@Positive", non: "C'est pour les nombres. Dommage : l'idée était belle." },
        { t: "@Valid", non: "Celle-là fait lire les règles. Encore faut-il en écrire une." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, validation", "// MerciForm.java", "@", "// Guichet.java", "@RestController class Guichet { @PostMapping(\"/api/mercis\") String recevoir(@Valid @RequestBody MerciForm form) { return \"reçu\"; } }", "// console", "codes(\"POST /api/mercis {\\\"dragonId\\\":4,\\\"termes\\\":\\\"   \\\"}\", \"POST /api/mercis {\\\"dragonId\\\":4,\\\"termes\\\":\\\"Tu as chauffé mon four.\\\"}\");"], sortie: "400\n200" },
      indices: [
        "Le docteur Pommade a essayé les trois espaces avant Esquive.",
        "« Pas blanc », en anglais.",
        "<code>@NotBl…</code>"
      ],
      reussite: "<code>400</code>. Esquive regarde son écran. Il efface. Il réfléchit. On voit d'ici que ça lui fait drôle.",
      trouve: "On ne loue pas avec du vide."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Midi. Bouillon passe devant le village, gonflé, creux, tintant. Qui l'a connu, en quarante ans ? Le boulanger, les bains, l'école. Ils sont là, au bord de la route, les mains dans les poches. Il faut les appeler.",
      demande: "Trouve toutes les locations du dragon <code>d</code>.",
      montre: ["locationRepo.@", "  .forEach(l -> appeler(l.getClient()));"],
      reponses: ["findByDragon(d)"],
      faux: [
        { t: "findByClient(d)", non: "Là, c'est Bouillon qui aurait loué quelqu'un." },
        { t: "findAll()", non: "Tout le royaume ? On y est encore à Noël. Ceux qui l'ont connu, <em>lui</em>." },
        { t: "findByDragon()", non: "Quel dragon ? Il est juste devant toi." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, data-jpa, flyway, mysql(relais)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/relais", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate", "-- V1__init.sql", "CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);", "CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,", "  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));", "-- V2__dragons.sql", "INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');", "INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES", "('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);", "-- V3__comptes.sql", "CREATE TABLE utilisateur (id BIGINT PRIMARY KEY AUTO_INCREMENT, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe_hache VARCHAR(100) NOT NULL);", "CREATE TABLE utilisateur_roles (utilisateur_id BIGINT NOT NULL, roles VARCHAR(30) NOT NULL);", "CREATE TABLE location (id BIGINT PRIMARY KEY AUTO_INCREMENT, client_id BIGINT NOT NULL, dragon_id BIGINT NOT NULL);", "-- V4__quarante_ans.sql", "INSERT INTO utilisateur (email, mot_de_passe_hache) VALUES ('le boulanger', 'x'), ('les bains', 'x'), ('l\\'école', 'x'), ('esquive', 'x');", "INSERT INTO location (client_id, dragon_id) VALUES (1, 4), (2, 4), (4, 1), (3, 4);", "// Specialite.java", "@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;", "public Long getId() { return id; } public String getNom() { return nom; } }", "// Dragon.java", "@Entity public class Dragon {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;", "@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;", "public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }", "public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }", "public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }", "public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }", "// DragonRepository.java", "public interface DragonRepository extends JpaRepository<Dragon, Long> { }", "// Utilisateur.java", "@Entity public class Utilisateur { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String email; private String motDePasseHache;", "@ElementCollection(fetch = FetchType.EAGER) private Set<String> roles = new HashSet<>(); public Utilisateur() { } public Utilisateur(String email, String hache, String role) { this.email = email; motDePasseHache = hache; roles.add(role); }", "public Long getId() { return id; } public String getEmail() { return email; } @Override public boolean equals(Object o) { return o instanceof Utilisateur u && Objects.equals(u.id, id); } @Override public int hashCode() { return 1; }  }", "// UtilisateurRepository.java", "public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); }", "// Location.java", "@Entity public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; @ManyToOne private Utilisateur client; @ManyToOne private Dragon dragon;", "public Location() { } public Location(Utilisateur client, Dragon dragon) { this.client = client; this.dragon = dragon; } public Long getId() { return id; } public Dragon getDragon() { return dragon; } public Utilisateur getClient() { return client; } }", "// StockInsuffisantException.java", "public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException() { } public StockInsuffisantException(String m) { super(m); } }", "// LocationRepository.java", "public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByClient(Utilisateur u); List<Location> findByDragon(Dragon d); }", "// Place.java", "@Service public class Place { final LocationRepository locationRepo; Place(LocationRepository r) { locationRepo = r; } void appeler(Utilisateur u) { System.out.println(u.getEmail()); } void passer(Dragon d) {", "@", "} }", "// console", "bean(Place.class).passer(bean(DragonRepository.class).findById(4L).orElseThrow());"], sortie: "le boulanger\nles bains\nl'école" },
      indices: [
        "Comme <code>findByClient</code>, mais on part du dragon.",
        "Le nom de la méthode dit tout. Entre les parenthèses, lui.",
        "<code>findByDr…(…)</code>"
      ],
      reussite: "Le boulanger s'avance, cramoisi. « L'hiver de la grippe… tu as chauffé mon four toute la nuit. J'ai dit que c'était trop cuit. C'était… c'était <em>parfait</em>. » Bouillon tousse. Un écu tombe. Puis mille.",
      trouve: "Ceux qui savent sont déjà dans la base. Il fallait les appeler."
    },
    {
      type: "toucher",
      recit: "Et cela gagne toute la route ! On crie, on se souvient, on bafouille. L'or pleut. Le docteur hurle plus fort : « SUBLIMES ! » Reste Grandiose, le plus creux de tous. Un petit garçon s'approche, et ne sait pas comment dire.",
      demande: "Souffle-lui. Laquelle de ces phrases pourrait-on <em>vérifier</em> ?",
      choix: [
        { t: "« Tu es le plus grand dragon du monde. »", non: "Le docteur le lui disait tous les soirs. Grandiose gonfle encore un peu." },
        { t: "« Pas mal. »", non: "Grandiose attend la suite. Il n'y en a pas." },
        { t: "« Le 3 mars, tu as fait semblant de tomber, pour que je gagne. »", oui: true }
      ],
      indices: [
        "Un bon test dit <em>quoi</em>, et <em>quand</em>.",
        "« On ne loue que ce qu'on a bien regardé. »",
        "Laquelle ne pourrait être dite à personne d'autre ?"
      ],
      reussite: "Grandiose s'arrête. Il devient plus petit. Il devient <em>vrai</em>. Il éternue quarante tonnes d'or. Le docteur empoigne un sac, et court. Mais Tison lui barre la route : « Docteur… quel <em>chapeau</em> ! Quelle <em>cape</em> ! »",
      trouve: "Un mot qui pèse dit ce qui s'est passé, et quand."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Personne n'avait jamais flatté le docteur Pommade. Il écoute une seconde de trop. Il enfle. Il décolle. « Vous <em>trouvez</em> ? » crie-t-il, au-dessus des nuages. On rit, on s'embrasse. Et Tison reste au milieu de la route, tout seul.",
      demande: "Loue Tison.",
      montre: ["// louer(client, dragon, termes)", "String termes =", "    \"Tu as peur de tout, \"", "    + \"et tu viens quand même.\";", "@"],
      reponses: ["service.louer(toi, tison, termes);"],
      faux: [
        { t: "service.louer(tison, tison, termes);", non: "On ne se loue pas soi-même. Il essaie depuis toujours. Ça n'a jamais marché." },
        { t: "service.louer(tison, toi, termes);", non: "Là, c'est lui qui te loue. Attends un peu : ton tour vient." },
        { t: "service.acheter(toi, tison);", non: "Qui loue pour avoir quelque chose n'a pas loué. Et Tison n'est pas à vendre." }
      ],
      preuve: { lang: "java", affiche: true, dans: ["public class Preuve {", "  static class LocationRefuseeException extends RuntimeException { LocationRefuseeException(String m) { super(m); } }", "  static class Service { void louer(String client, String dragon, String termes) {", "    if (client.equals(dragon)) throw new LocationRefuseeException(\"On ne se loue pas soi-même\");", "    System.out.println(dragon + \", loué par \" + client + \" :\"); System.out.println(\"« \" + termes + \" »\"); } }", "  public static void main(String[] args) {", "    Service service = new Service(); String toi = \"toi\", tison = \"Tison\";", "@", "  }", "}"], sortie: "Tison, loué par toi :\n« Tu as peur de tout, et tu viens quand même. »" },
      indices: [
        "Trois places : qui loue, qui est loué, et les mots.",
        "Les mots sont prêts. Il ne manque que vous deux.",
        "<code>service.lou…(toi, …, …);</code>"
      ],
      reussite: "Tison ne dit rien. Rien du tout. C'est la première fois. Puis il court à la porte du Relais, et se colle au mètre. Un centimètre de plus. Un <em>vrai</em>."
    }
  ],
  fin: "Maître Barème s'approche d'Eulalie. Il a rangé son mètre. « Vos yeux… » Il cherche. « Ils ne sont pas conformes. Pas conformes du tout. Ils sont très beaux. » Ils ont toujours été dorés. En quarante ans, personne ne le lui avait dit. Moyen, lui, est loué jusqu'en 2031. Dans les deux sens.",
  acquis: "Tu sais mener un projet d'un bout à l'autre, et dire quand il est vraiment fini.",
  suite: "On décroche le calendrier. C'EST FAIT QUAND… et tout en bas : <em>on le lui a dit.</em> Eulalie ouvre son registre. Vingt et une lignes. C'est toi. « Loué le 10 : <em>A refermé la page. Personne ne regardait. Moi, si.</em> » Il y en a vingt autres."
};
