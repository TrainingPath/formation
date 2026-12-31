/* Leçon 8 — « Ne vous levez pas », épisode 8 : Bean Validation, @Valid, @RestControllerAdvice et @ExceptionHandler.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Sept jours",
  decor: "bottes-tampon",
  decorFin: "bottes-seules",
  avant: "M. Assez passe aujourd'hui « pour la livraison ». Et tes souliers sont loués jusqu'à ce soir.",
  debut: "Vendredi 11. Depuis l'aube, les hiboux apportent des formulaires : <em>nouvelle paire à mettre en rayon</em>. La première n'a pas de nom. La deuxième coûte zéro écu. La troisième compte moins douze mille exemplaires. « Tout ça est très poli », dit Tison, le tampon en l'air.",
  but: "Ne laisser entrer que de vraies paires.",
  projet: ["// pom : web, validation, data-jpa, flyway, mysql(volontiers)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate", "// V1__etageres.sql", "CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);", "CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);", "CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,", "  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));", "// V2__paires.sql", "INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');", "INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');", "INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES", "('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),", "('Rire', 40, 1, 0, 3203, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),", "('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);", "// Categorie.java", "@Entity @Table(name = \"categorie\") public class Categorie {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;", "public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }", "// Fournisseur.java", "@Entity @Table(name = \"fournisseur\") public class Fournisseur {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;", "public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }", "// Paire.java", "@Entity @Table(name = \"paire\") public class Paire {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;", "private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;", "@ManyToOne @JoinColumn(name = \"id_categorie\") private Categorie categorie;", "@ManyToOne @JoinColumn(name = \"id_fournisseur\") private Fournisseur fournisseur;", "public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }", "}", "// PaireRepository.java", "public interface PaireRepository extends JpaRepository<Paire, Long> { }", "// PaireDTO.java", "public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }", "// CreationPaireDTO.java", "public record CreationPaireDTO(@NotBlank String envie, @Positive BigDecimal prixLocation, @PositiveOrZero int stockLocation) { }", "// CategorieRepository.java", "public interface CategorieRepository extends JpaRepository<Categorie, Long> { }", "// PaireService.java", "@Service public class PaireService { private final PaireRepository paires; private final CategorieRepository categories;", "public PaireService(PaireRepository paires, CategorieRepository categories) { this.paires = paires; this.categories = categories; }", "public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException(\"Paire introuvable\")); }", "public Paire creer(CreationPaireDTO d) { Paire p = new Paire(); p.setEnvie(d.envie()); p.setPrixAchat(BigDecimal.TEN); p.setPrixLocation(d.prixLocation()); p.setStockLocation(d.stockLocation()); p.setCategorie(categories.findById(2L).orElseThrow()); return paires.save(p); } }", "// PaireController.java", "@RestController @RequestMapping(\"/api/paires\") public class PaireController { private final PaireService service; public PaireController(PaireService service) { this.service = service; }", "@PostMapping @ResponseStatus(HttpStatus.CREATED) public PaireDTO creer(@Valid @RequestBody CreationPaireDTO dto) { return PaireDTO.from(service.creer(dto)); }", "@GetMapping(\"/{id}\") public PaireDTO une(@PathVariable Long id) { return PaireDTO.from(service.parId(id)); } }"],
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Première boîte. À la case <em>envie</em>, trois espaces, bien alignés. Dedans, deux pantoufles beiges. « Une paire qui ne donne envie de rien, dit Dame Alinéa. Il essaie de les faire entrer <em>chez nous</em>. »",
      demande: "Écris la contrainte qui refuse un texte vide, même plein d'espaces.",
      montre: ["public record CreationPaireDTO(", "  @ String envie,"],
      reponses: ["@NotBlank"],
      faux: [
        { t: "@NotNull", non: "Trois espaces, ce n'est pas <em>rien</em>. Les pantoufles passent, et elles disent merci." },
        { t: "@Positive", non: "Ça, c'est pour un nombre. Une envie ne se compte pas." },
        { t: "NotBlank", non: "Le bon mot. Mais une étiquette se colle avec une arobase." }
      ],
      preuve: { lang: "spring", dans: ["// CreationPaireDTO.java", "@", "BigDecimal prixLocation, int stockLocation) { }", "// console", "visiter(\"POST /api/paires {\\\"envie\\\":\\\"Nager\\\",\\\"prixLocation\\\":1,\\\"stockLocation\\\":2}\", \"POST /api/paires {\\\"envie\\\":\\\"   \\\",\\\"prixLocation\\\":1,\\\"stockLocation\\\":2}\");"], sortie: "201 {\"id\":12,\"envie\":\"Nager\",\"prixLocation\":1,\"disponible\":true}\n400" },
      indices: [
        "« Pas blanc », en anglais.",
        "Pas <code>Null</code> : son cousin plus sévère.",
        "<code>@Not…</code>, avec un <em>B</em>."
      ],
      reussite: "400. Le hibou repart avec sa boîte et ses pantoufles. Il a l'air soulagé : elles lui donnaient sommeil.",
      trouve: "<code>@NotBlank</code> refuse le vide, et les espaces."
    },
    {
      type: "toucher", code: true,
      recit: "Deuxième boîte : <em>prix, zéro écu</em>. « C'est gentil, non ? dit Tison. — Les pantoufles aussi sont gratuites, dit Dame Alinéa. C'est toujours comme ça que ça commence. »",
      demande: "Quelle contrainte exige un prix d'au moins quelque chose ?",
      montre: ["@", "BigDecimal prixLocation,"],
      choix: [
        { t: "@PositiveOrZero", non: "Zéro lui va très bien. À M. Assez aussi." },
        { t: "@Positive", oui: true },
        { t: "@NotNull", non: "Zéro, ce n'est pas <em>rien</em> : la case est remplie. Ça passe." }
      ],
      preuve: { lang: "spring", dans: ["// CreationPaireDTO.java", "public record CreationPaireDTO(@NotBlank String envie,", "@", "int stockLocation) { }", "// console", "codes(\"POST /api/paires {\\\"envie\\\":\\\"Nager\\\",\\\"prixLocation\\\":1,\\\"stockLocation\\\":2}\", \"POST /api/paires {\\\"envie\\\":\\\"Nager\\\",\\\"prixLocation\\\":0,\\\"stockLocation\\\":2}\");"], sortie: "201\n400" },
      indices: [
        "Zéro ne doit pas passer.",
        "Strictement plus grand.",
        "Le mot est presque français."
      ],
      reussite: "Zéro écu : refusé. Et la case <em>stock</em> reçoit, elle, un <code>@PositiveOrZero</code> : une étagère peut être vide, mais pas <em>moins</em> que vide.",
      trouve: "<code>@Positive</code> : plus grand que zéro, zéro exclu."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Troisième boîte : moins douze mille exemplaires. La règle est écrite, bien lisible. <em>Tchac.</em> Tison a tamponné. « Ah, il fallait les lire ? » Les contraintes attendent. Personne ne leur a dit de se mettre au travail.",
      demande: "Écris l'annotation qui déclenche le contrôle, à l'entrée de la méthode.",
      montre: ["@PostMapping", "@ResponseStatus(HttpStatus.CREATED)", "public PaireDTO creer(", "    @ @RequestBody", "    CreationPaireDTO dto) {", "  return PaireDTO.from(", "    service.creer(dto));", "}"],
      reponses: ["@Valid"],
      faux: [
        { t: "@NotNull", non: "Elle vérifie que le formulaire est là. Elle ne le lit pas." },
        { t: "@Override", non: "Elle ne parle pas de formulaires, celle-là. Java la refuse ici." },
        { t: "Valid", non: "Le mot y est. L'arobase aussi, s'il te plaît." }
      ],
      preuve: { lang: "spring", dans: ["// PaireController.java", "@RestController @RequestMapping(\"/api/paires\") public class PaireController { private final PaireService service; public PaireController(PaireService service) { this.service = service; }", "@", "}", "// console", "codes(\"POST /api/paires {\\\"envie\\\":\\\"Nager\\\",\\\"prixLocation\\\":1,\\\"stockLocation\\\":2}\", \"POST /api/paires {\\\"envie\\\":\\\"Nager\\\",\\\"prixLocation\\\":1,\\\"stockLocation\\\":-12000}\"); sql(\"SELECT COUNT(*) FROM paire WHERE stock_location < 0\");"], sortie: "201\n400\n0" },
      indices: [
        "Cinq lettres, après l'arobase.",
        "« Valide », en anglais.",
        "Elle se met devant <code>@RequestBody</code>."
      ],
      reussite: "Cette fois, chaque formulaire est lu avant d'entrer. Quarante-trois refus en une heure. Les hiboux font demi-tour en vol. Tison garde le tampon, mais il ne tamponne plus que ses pattes.",
      trouve: "Sans <code>@Valid</code>, les contraintes sont là, et personne ne les lit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière lettre du jour : la paire 99. Elle n'existe pas. La maison s'affole et répond <em>500</em>, comme si c'était sa faute. Une seule fiche, valable pour tous les guichets, doit répondre calmement : <em>404</em>.",
      demande: "Écris l'annotation qui attrape <code>NoSuchElementException</code>.",
      montre: ["@RestControllerAdvice", "class GestionErreurs {", "  @", "  @ResponseStatus(HttpStatus.NOT_FOUND)", "  Map<String, String> introuvable() {", "    return Map.of(\"erreur\",", "      \"paire introuvable\");", "  }", "}"],
      reponses: ["@ExceptionHandler(NoSuchElementException.class)", "@ExceptionHandler({NoSuchElementException.class})"],
      faux: [
        { t: "@ExceptionHandler(MethodArgumentNotValidException.class)", non: "Celle-là attrape les mauvais formulaires. Ici, le formulaire est bon : c'est la paire qui manque." },
        { t: "@ExceptionHandler(NoSuchElementException)", non: "Presque. On donne la classe elle-même : il manque quelque chose après le nom." },
        { t: "@GetMapping(\"/erreur\")", non: "Une adresse de plus ? L'alarme ne va nulle part : il faut l'attraper là où elle sonne." }
      ],
      preuve: { lang: "spring", dans: ["// GestionErreurs.java", "@", "// console", "visiter(\"GET /api/paires/99\");"], sortie: "404 {\"erreur\":\"paire introuvable\"}" },
      indices: [
        "« Celui qui s'occupe des exceptions », en anglais.",
        "Entre parenthèses, quelle exception, avec <code>.class</code>.",
        "<code>@Exception…(….class)</code>"
      ],
      reussite: "404, trois mots, pas un de plus. Rien sur la cave, rien sur Mille. « Bien, dit Dame Alinéa. On peut fermer. » Il est presque dix-neuf heures."
    }
  ],
  fin: "Tes lacets se défont tout seuls. Tes souliers reculent, font demi-tour, <em>toc, toc</em>, et traversent la boutique. Ils passent devant l'escalier de la cave sans tourner. Ils s'arrêtent aux pieds de Mme Volontiers. Une main beige les ramasse. « Merci. Comme convenu. Ne vous levez pas. »",
  acquis: "Tu sais refuser les mauvaises données à l'entrée, et répondre calmement aux erreurs.",
  suite: "Elle a des pantoufles, maintenant. « On ferme, madame Volontiers ? — Bof. » Dehors, il neige. Tu es en chaussettes, et plus rien ne t'oblige à rester. Le lendemain matin, à l'ouverture, quelqu'un est pourtant là, à balayer la neige. C'est toi."
};
