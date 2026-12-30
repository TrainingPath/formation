/* Leçon 7 — « Ne vous levez pas », épisode 7 : l'API REST, les verbes, @PathVariable, le DTO plutôt que l'entité.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Un admirateur",
  decor: "bottes-guichet",
  decorFin: "bottes-assez",
  avant: "Un admirateur veut voir tout ce que nous avons en cave. Il demande qu'on ne se lève pas.",
  debut: "Jeudi. Pour répondre de loin, la maison ouvre un guichet : des adresses, des verbes, des hiboux. Tison a déjà écrit à l'admirateur. « J'ai <em>tout</em> envoyé ! Les fiches entières ! Il a dit merci ! » Dame Alinéa lit le double. Elle enlève ses lunettes.",
  but: "Répondre au dehors, sans tout lui raconter.",
  projet: ["// pom : web, data-jpa, flyway, mysql(volontiers)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate", "// V1__etageres.sql", "CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);", "CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);", "CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,", "  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));", "// V2__paires.sql", "INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');", "INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');", "INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES", "('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),", "('Rire', 40, 1, 0, 3203, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),", "('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);", "// Categorie.java", "@Entity @Table(name = \"categorie\") public class Categorie {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;", "public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }", "// Fournisseur.java", "@Entity @Table(name = \"fournisseur\") public class Fournisseur {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;", "public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }", "// Paire.java", "@Entity @Table(name = \"paire\") public class Paire {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;", "private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;", "@ManyToOne @JoinColumn(name = \"id_categorie\") private Categorie categorie;", "@ManyToOne @JoinColumn(name = \"id_fournisseur\") private Fournisseur fournisseur;", "public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }", "}", "// PaireRepository.java", "public interface PaireRepository extends JpaRepository<Paire, Long> { }", "// PaireService.java", "@Service public class PaireService {", "private final PaireRepository paires;", "public PaireService(PaireRepository paires) { this.paires = paires; }", "public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException(\"Paire introuvable\")); }", "public List<Paire> toutes() { return paires.findAllById(List.of(3L, 4L)); }", "}", "// PaireDTO.java", "public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }"],
  etapes: [
    {
      type: "toucher",
      recit: "« Combien de paires <em>Danser</em>, ce monsieur vous a-t-il livrées ? — Cinquante-deux », souffle Mme Volontiers. Tu relis la fiche que Tison vient de lui poster, telle quelle, sortie de la cave.",
      demande: "Touche la ligne qui lui apprend que des paires sont sorties.",
      choix: [
        { t: "\"envie\" : \"Danser\"", non: "Ça, il le sait. C'est lui qui les a livrées." },
        { t: "\"prixLocation\" : 1.00", non: "Un écu. Tout le monde le sait, c'est écrit dans la vitrine." },
        { t: "\"stockLocation\" : 40", oui: true }
      ],
      indices: [
        "Il a de la mémoire, et il sait compter.",
        "Cinquante-deux, moins ce qu'il lit ici…",
        "Cherche un nombre qui n'aurait pas dû bouger."
      ],
      reussite: "Cinquante-deux moins quarante. Il sait. Et la fiche disait aussi le prix d'achat, le fournisseur, tout. « On ne tend pas son cahier au client, dit Dame Alinéa. On lui écrit une étiquette. »",
      trouve: "On n'envoie jamais l'entité brute : on choisit ce qui sort, dans un DTO."
    },
    {
      type: "ecrire", comme: "code",
      recit: "L'étiquette dira trois choses : le numéro, l'envie, et si la paire est disponible. Oui ou non. <em>Combien</em>, ça ne regarde personne.",
      demande: "Écris la dernière valeur : vraie s'il reste au moins une paire à louer.",
      montre: ["public record PaireDTO(Long id,", "    String envie, boolean disponible) {", "  static PaireDTO from(Paire p) {", "    return new PaireDTO(p.getIdPaire(),", "      p.getEnvie(),", "      @);", "  }", "}"],
      reponses: ["p.getStockLocation() > 0", "p.getStockLocation() >= 1", "p.getStockLocation() != 0"],
      faux: [
        { t: "p.getStockLocation()", non: "C'est encore le nombre. L'admirateur adore les nombres. Réponds par oui ou par non." },
        { t: "true", non: "Toujours oui ? On retomberait vite sur des coups de parapluie." },
        { t: "p.getStockVente() > 0", non: "Mauvaise étagère : celle-là est à vendre, et elle est vide depuis trente ans." }
      ],
      preuve: { lang: "spring", dans: ["// PaireDTO.java", "@", "// console", "bean(PaireRepository.class).findAllById(List.of(2L, 3L)).forEach(p -> System.out.println(PaireDTO.from(p).disponible()));"], sortie: "false\ntrue" },
      indices: [
        "Une comparaison donne un vrai ou un faux.",
        "Compare le stock de location à zéro.",
        "<code>p.getStock…() … 0</code>"
      ],
      reussite: "Oui, ou non. Dame Alinéa remet ses lunettes. « Voilà. Une étiquette, c'est poli, et ça ne dit rien. Comme lui », ajoute-t-elle.",
      trouve: "Un DTO montre le résultat d'un calcul, pas les chiffres qui l'ont donné."
    },
    {
      type: "toucher", code: true,
      recit: "Un deuxième hibou, tout crotté : « <code>GET /api/paires/4</code> ». Il en veut une seule, la quatrième. Le numéro est dans l'adresse elle-même, entre deux barres.",
      demande: "Quelle étiquette va le chercher là ?",
      montre: ["@GetMapping(\"/{id}\")", "public PaireDTO une(@ Long id) {", "  return PaireDTO.from(", "    service.parId(id));", "}"],
      choix: [
        { t: "@RequestBody", non: "Elle ouvre l'enveloppe et lit la lettre. Un GET n'a pas de lettre : le hibou secoue la tête." },
        { t: "@RequestParam", non: "Elle cherche après un point d'interrogation, <code>?id=4</code>. Ici, il n'y en a pas." },
        { t: "@PathVariable", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// PaireController.java", "@RestController @RequestMapping(\"/api/paires\") public class PaireController { private final PaireService service; public PaireController(PaireService service) { this.service = service; }", "@", "}", "// console", "visiter(\"GET /api/paires/4\");"], sortie: "{\"id\":4,\"envie\":\"Voler plus vite que le vent\",\"prixLocation\":1.00,\"disponible\":true}" },
      indices: [
        "Le numéro fait partie du chemin.",
        "« Chemin », en anglais : <em>path</em>.",
        "C'est une <em>variable</em> du chemin, entre accolades."
      ],
      reussite: "Le hibou repart avec une étiquette, une seule, bien propre. Il a un peu honte de ses pattes.",
      trouve: "<code>@PathVariable</code> lit un morceau de l'adresse."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Troisième hibou, <code>GET /api/paires</code>. Il les veut toutes. Dans la maison, elles passent l'une derrière l'autre devant le guichet. À chacune, colle son étiquette avant qu'elle sorte.",
      demande: "Écris l'étape du flux qui transforme chaque paire en étiquette.",
      montre: ["@GetMapping", "public List<PaireDTO> lister() {", "  return service.toutes().stream()", "    .@", "    .toList();", "}"],
      reponses: ["map(PaireDTO::from)", "map(p -> PaireDTO.from(p))", "map(paire -> PaireDTO.from(paire))"],
      faux: [
        { t: "filter(PaireDTO::from)", non: "Filtrer, c'est en écarter. Ici, elles passent toutes, mais transformées." },
        { t: "map(Paire::from)", non: "La paire ne sait pas s'étiqueter. C'est l'étiquette qui sait lire une paire." },
        { t: "PaireDTO::from", non: "Bonne étiquette. Mais dis au flux quoi en faire : la passer sur chacune." }
      ],
      preuve: { lang: "spring", dans: ["// PaireController.java", "@RestController @RequestMapping(\"/api/paires\") public class PaireController { private final PaireService service; public PaireController(PaireService service) { this.service = service; }", "@", "}", "// console", "visiter(\"GET /api/paires\");"], sortie: "[{\"id\":3,\"envie\":\"Danser\",\"prixLocation\":1.00,\"disponible\":true},{\"id\":4,\"envie\":\"Voler plus vite que le vent\",\"prixLocation\":1.00,\"disponible\":true}]" },
      indices: [
        "Le mot qui transforme chaque élément d'un flux.",
        "Entre les parenthèses : la méthode <code>from</code> de l'étiquette.",
        "Avec deux fois deux points : <code>Classe::methode</code>."
      ],
      reussite: "Une paire, une étiquette, une paire, une étiquette. Plus un nombre ne sort. Mais la première lettre, elle, est déjà partie."
    }
  ],
  fin: "Au soir, il n'y a pas un bruit. C'est cela qui fait lever la tête. Dans la neige, devant la porte, un fauteuil beige, six moutons, un monsieur qui sourit. Il est en pantoufles. « Ne vous levez pas. Assez, enchanté. Je passe demain, pour la livraison. »",
  acquis: "Tu sais ouvrir une API REST : les verbes, les adresses, et des DTO qui ne disent que ce qu'il faut.",
  suite: "« Monsieur Assez, répète Tison. Quelle livraison ? » Mme Volontiers ne regarde pas le fauteuil qui s'éloigne. Elle regarde tes pieds. Les souliers gris, ressemelés sept fois. Demain, cela fera sept jours."
};
