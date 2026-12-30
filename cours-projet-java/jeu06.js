/* Leçon 6 — « Ne vous levez pas », épisode 6 : la couche service, l'injection par le constructeur, orElseThrow, @Transactional.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Au milieu du lac",
  decor: "bottes-lac",
  decorFin: "bottes-hibou",
  avant: "Une paire se loue sept jours. Cette année, 312 sont parties, 4 sont rentrées. On regarde Mille de travers.",
  debut: "Mercredi. Un lac gelé barre la route. Dame Alinéa consulte ses règles, page <em>lacs</em>. « Une traversée, c'est comme un compte : entière, ou pas du tout. » PONG. La glace chante. « Et si elle craque au milieu ? » demande Tison. Personne ne répond. PONG.",
  but: "Passer le lac. Et comprendre pourquoi les paires ne rentrent pas.",
  projet: ["// pom : web, data-jpa, flyway, mysql(volontiers)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate", "// V1__etageres.sql", "CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);", "CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);", "CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,", "  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));", "// V2__paires.sql", "INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');", "INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');", "INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES", "('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),", "('Rire', 40, 1, 0, 3203, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),", "('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);", "// Categorie.java", "@Entity @Table(name = \"categorie\") public class Categorie {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;", "public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }", "// Fournisseur.java", "@Entity @Table(name = \"fournisseur\") public class Fournisseur {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;", "public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }", "// Paire.java", "@Entity @Table(name = \"paire\") public class Paire {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;", "private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;", "@ManyToOne @JoinColumn(name = \"id_categorie\") private Categorie categorie;", "@ManyToOne @JoinColumn(name = \"id_fournisseur\") private Fournisseur fournisseur;", "public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }", "}", "// PaireRepository.java", "public interface PaireRepository extends JpaRepository<Paire, Long> { }"],
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Dame Alinéa ne descend jamais. Elle a Mille. Mais elle ne l'a pas fabriqué elle-même : le premier jour, on le lui a présenté, à l'entrée de sa fiche.",
      demande: "Écris ce que reçoit son constructeur.",
      montre: ["@Service", "class PaireService {", "  private final PaireRepository paires;", "", "  PaireService(@) {", "    this.paires = paires;", "  }"],
      reponses: ["PaireRepository paires", "final PaireRepository paires"],
      faux: [
        { t: "paires", non: "Un nom, oui. Mais on présente quelqu'un avec son métier : son type d'abord." },
        { t: "PaireRepository", non: "Le métier, oui. Et comment l'appelle-t-on, à l'intérieur ?" },
        { t: "new PaireRepository()", non: "Elle ne le fabrique pas : on le lui amène. Et puis, un contrat, ça ne se fabrique pas." }
      ],
      preuve: { lang: "spring", dans: ["// PaireService.java", "@", "String qui() { return paires.findById(3L).get().getEnvie(); } }", "// console", "System.out.println(bean(PaireService.class).qui());"], sortie: "Danser" },
      indices: [
        "Regarde le champ, juste au-dessus.",
        "Un paramètre, c'est un type et un nom.",
        "Le même nom qu'après <code>this.</code>"
      ],
      reussite: "Elle ouvre son grand livre. <em>Une paire se loue sept jours. Au bout de sept jours, elle rentre chez elle.</em> « C'est la règle depuis trente ans. Or elles ne rentrent pas », dit-elle.",
      trouve: "Un service reçoit ses outils par son constructeur. Il ne les fabrique pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« La paire 99, je vous prie. » Il n'y en a pas. Mille remonte avec une boîte fermée : peut-être pleine, peut-être vide. C'est sa façon de ne pas faire de peine.",
      demande: "Ouvre la boîte. Et si elle est vide, sonne l'alarme.",
      montre: ["return paires.findById(id)", "  .@(() ->", "    new NoSuchElementException(", "      \"Paire introuvable\"));"],
      reponses: ["orElseThrow"],
      faux: [
        { t: "get", non: "Ouvrir sans regarder ? Si elle est vide, tout s'arrête, et personne ne sait pourquoi." },
        { t: "orElse", non: "« Sinon, prends ça. » Mais ici, on n'a rien à donner à la place : on crie." },
        { t: "throw", non: "L'idée y est. La boîte connaît un mot plus long : « ou sinon, lance »." }
      ],
      preuve: { lang: "spring", dans: ["// PaireService.java", "@Service public class PaireService { private final PaireRepository paires; public PaireService(PaireRepository paires) { this.paires = paires; } public Paire parId(Long id) {", "@", "} }", "// console", "var s = bean(PaireService.class); System.out.println(s.parId(3L).getEnvie()); try { s.parId(99L); } catch (NoSuchElementException e) { System.out.println(e.getMessage()); }"], sortie: "Danser\nPaire introuvable" },
      indices: [
        "Trois mots anglais collés : « ou », « sinon », et le verbe qui lance.",
        "Il commence par <code>or</code>.",
        "Il finit comme <code>throw new…</code>, avec une majuscule."
      ],
      reussite: "« Paire introuvable ! » La cloche sonne. Trois cent huit fois, si l'on cherchait les trois cent huit autres. Dame Alinéa y pense aussi. Elle pince les lèvres.",
      trouve: "<code>findById</code> rend une boîte, un <code>Optional</code> : pleine ou vide."
    },
    {
      type: "toucher", code: true,
      recit: "PONG, un pas. PONG, deux. PONG, trois. Au quatrième : CRAC. L'eau noire, et une botte dedans. « Tout ou rien ! crie Dame Alinéa. Arrivés, ou jamais partis ! »",
      demande: "Que faut-il au-dessus de la méthode, pour que les trois premiers pas n'aient jamais eu lieu ?",
      montre: ["@", "public void traverser() {", "  for (int pas = 1; pas <= 5; pas++) {", "    if (pas == 4)", "      throw new IllegalStateException(", "        \"CRAC\");", "    traces.save(new Trace(pas));", "  }", "}"],
      choix: [
        { t: "// rien : on verra bien", non: "Trois traces sur la glace, et la maison au milieu, un pied dans l'eau. On a vu." },
        { t: "@Service", non: "Ça se met sur une classe. Sur une méthode, Java la refuse avant même le premier pas." },
        { t: "@Transactional", oui: true }
      ],
      preuve: { lang: "spring", dans: ["-- V3__traces.sql", "CREATE TABLE trace (id BIGINT AUTO_INCREMENT PRIMARY KEY, pas INT NOT NULL);", "// Trace.java", "@Entity @Table(name = \"trace\") public class Trace { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private int pas; public Trace() { } public Trace(int pas) { this.pas = pas; } }", "// TraceRepository.java", "public interface TraceRepository extends JpaRepository<Trace, Long> { }", "// Maison.java", "@Service public class Maison { private final TraceRepository traces; public Maison(TraceRepository traces) { this.traces = traces; }", "@", "}", "// console", "try { bean(Maison.class).traverser(); } catch (IllegalStateException e) { System.out.println(e.getMessage()); } System.out.println(\"traces sur la glace : \" + bean(TraceRepository.class).count());"], sortie: "CRAC\ntraces sur la glace : 0" },
      indices: [
        "Tout réussit, ou tout s'annule.",
        "C'est le mot des virements bancaires.",
        "Une « transaction »."
      ],
      reussite: "Plus de botte mouillée, plus de traces. La maison est sur la rive, comme si de rien n'était. « Rien vaut mieux que la moitié », dit Dame Alinéa, un peu verte. Deuxième essai. La glace tient.",
      trouve: "<code>@Transactional</code> : tout est validé, ou tout est annulé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Sur l'autre rive, sept paires attendent dans la neige, bien alignées, encore tièdes. Quelqu'un vient de les laisser là. Toutes les sept : <em>Rire</em>. Mille les prend dans ses bras.",
      demande: "Ajoute la quantité au stock de location, sans perdre ce qu'il y avait déjà.",
      montre: ["@Transactional", "public void ajouterStockLocation(", "    Long idPaire, int quantite) {", "  Paire p = parId(idPaire);", "  @", "  paires.save(p);", "}"],
      reponses: ["p.setStockLocation(p.getStockLocation() + quantite);", "p.setStockLocation(quantite + p.getStockLocation());"],
      faux: [
        { t: "p.setStockLocation(quantite);", non: "Tu viens d'en jeter trois mille deux cent trois. Il faut <em>ajouter</em> à ce qui est là." },
        { t: "p.setStockVente(p.getStockVente() + quantite);", non: "Mauvaise étagère : celles-là, on les loue. On ne les vend pas." },
        { t: "p.getStockLocation() + quantite;", non: "Le compte est juste, mais personne ne l'écrit. Range-le dans la paire." }
      ],
      preuve: { lang: "spring", dans: ["// PaireService.java", "@Service public class PaireService { private final PaireRepository paires; public PaireService(PaireRepository paires) { this.paires = paires; } public Paire parId(Long id) { return paires.findById(id).orElseThrow(); }", "@", "}", "// console", "bean(PaireService.class).ajouterStockLocation(5L, 7); sql(\"SELECT envie, stock_location, stock_vente FROM paire WHERE id_paire = 5\");"], sortie: "Rire | 3210 | 0" },
      indices: [
        "On lit l'ancien nombre, on ajoute, on range le nouveau.",
        "Un <code>get</code> à l'intérieur d'un <code>set</code>.",
        "<code>p.setStock…(p.getStock…() + …);</code>"
      ],
      reussite: "3 210. Sept personnes, sans doute une famille. Elles sont assises quelque part, tout près, et elles sont <em>bien</em>. Pour une fois, Tison ne trouve rien à dire."
    }
  ],
  fin: "Le soir, Dame Alinéa relit la page. <em>Elle rentre chez elle.</em> « C'est clair. Donc, quelqu'un les vole. Trois cent huit. » Elle regarde l'escalier de la cave. En bas, Mille a entendu. On ne perçoit plus une seule chaussette.",
  acquis: "Tu sais écrire un service : ses outils reçus, ses alarmes, et ses gestes entiers ou annulés.",
  suite: "Toc, toc, à la vitre. Un hibou, une enveloppe au bec. La première demande venue du dehors : « Montrez-moi <em>tout</em> ce que vous avez en cave. » Signé : <em>un admirateur</em>. Et dessous, en tout petit : « Surtout, ne vous levez pas. »"
};
