/* Leçon 19 — « Ne vous levez pas », épisode 19 : des journaux sans secrets, les secrets hors du code, le problème N+1, les niveaux.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Le carnet de Huis",
  decor: "bottes-carnet",
  decorFin: "bottes-galop",
  avant: "La fausse maison a tenu contre quarante attaques. Mais quelqu'un est entré dans la vraie, avec le bon mot : il l'avait lu dans le carnet.",
  debut: "Mardi 22. Le carnet est ouvert sur la table. Qui est venu, à quelle heure, pour quoi faire. C'est précieux, un carnet. M. Assez le pense aussi : il l'a lu cette nuit, de bout en bout, sans rien déranger. Il reste un poil de mouton à la dernière page.",
  but: "Découvrir ce qu'il sait.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« J'ai tout noté, dit Huis. Vous m'aviez dit : <em>tout</em>. » Trois lignes, qui reviennent chaque soir. L'une d'elles a donné les clés de la maison.",
      demande: "Touche celle qui n'aurait jamais dû être écrite.",
      choix: [
        { t: "log.info(\"Visite de {}\", email);", non: "Qui est venu : c'est utile, et ce n'est pas un secret." },
        { t: "log.info(\"Entrée de {} avec {}\", email, mot);", oui: true },
        { t: "log.warn(\"Refus pour {}\", email);", non: "Un refus, c'est justement ce qu'il faut noter." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web", "# application.properties", "logging.level.bureau=info", "logging.pattern.console=%level %msg%n", "// Porte.java", "@Component public class Porte { private static final Logger log = LoggerFactory.getLogger(Porte.class); public void noter(String email, String mot) {", "@", "} }", "// console", "bean(Porte.class).noter(\"tison\", \"plume\");"], corrige: "log.info(\"Entrée de {}\", email);", sortie: "INFO Visite de tison\nINFO Entrée de tison\nWARN Refus pour tison" },
      indices: [
        "Un carnet se lit, se garde, et se perd.",
        "Compte ce que chaque ligne raconte.",
        "Il y en a une qui note <em>deux</em> choses."
      ],
      reussite: "Avec le nom, le mot. Tous les soirs, en belle écriture. Huis se couvre le visage de ses deux pattes de pierre. On entend un peu de gravier tomber.",
      trouve: "Un journal ne contient jamais ni mot de passe, ni jeton, ni carte."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On déchire les pages. Reste le mot du carnet lui-même, recopié dans les réglages, avec un petit cœur à côté. De la patte de Tison, du temps où il était immense.",
      demande: "Fais-le lire dans la variable d'environnement <code>MOT_DU_CARNET</code>.",
      montre: ["# application.properties", "app.carnet.mot=@"],
      reponses: ["${MOT_DU_CARNET}"],
      faux: [
        { t: "MOT_DU_CARNET", non: "Là, le mot de passe devient « MOT_DU_CARNET ». Il l'essaiera en premier." },
        { t: "plume", non: "Il marche très bien. M. Assez l'a trouvé très bien aussi.", marche: true },
        { t: "$MOT_DU_CARNET", non: "Spring veut des accolades, pour savoir où le nom commence, et où il finit." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web", "// terminal", "export MOT_DU_CARNET=plume", "java -jar target/volontiers-0.0.1.jar", "@", "// Carnet.java", "@Component public class Carnet { @Value(\"${app.carnet.mot}\") String mot; public boolean ouvrir() { return mot.equals(\"plume\"); } }", "// console", "System.out.println(bean(Carnet.class).ouvrir());"], sortie: "true" },
      indices: [
        "Comme pour la cave, au deuxième matin.",
        "On écrit <em>où</em> il se trouve, pas ce qu'il est.",
        "Un dollar, et des accolades autour du nom."
      ],
      reussite: "Le mot sort des réglages. Il change aussi, bien sûr : un secret qu'on a lu une fois n'en est plus un. Tison regarde le petit cœur. « C'est joli, dit-il. Qui a fait ça ? »",
      trouve: "Un secret divulgué se change. Puis il reste hors du code."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il faut la liste de tout ce qui rentre le 24. Mille descend chercher les paires. Puis il redescend, pour chaque <code>categorie</code>. Et encore. Ses chaussettes commencent à fumer.",
      demande: "Fais tout remonter en un seul voyage : annote la méthode.",
      montre: ["@", "List<Paire>", "  findByStockLocationGreaterThan(int n);"],
      reponses: ["@EntityGraph(attributePaths = \"categorie\")", "@EntityGraph(attributePaths = {\"categorie\"})"],
      faux: [
        { t: "@EntityGraph(attributePaths = \"id_categorie\")", non: "Ça, c'est la colonne, en bas. Ici, on nomme le champ de la classe." },
        { t: "@Transactional", non: "Tout sera validé d'un coup. Et il descendra toujours autant de fois." },
        { t: "@EntityGraph(\"categorie\")", non: "Il croit que c'est le nom d'un plan tout fait. Dis-lui que ce sont des <em>chemins d'attributs</em>." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, data-jpa, flyway, mysql(volontiers)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate", "// V1__etageres.sql", "CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);", "CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);", "CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,", "  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));", "// V2__paires.sql", "INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');", "INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');", "INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES", "('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),", "('Rire', 40, 1, 0, 3203, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),", "('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);", "// Categorie.java", "@Entity @Table(name = \"categorie\") public class Categorie {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;", "public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }", "// Fournisseur.java", "@Entity @Table(name = \"fournisseur\") public class Fournisseur {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;", "public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }", "// Paire.java", "@Entity @Table(name = \"paire\") public class Paire {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;", "private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;", "@ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = \"id_categorie\") private Categorie categorie;", "@ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = \"id_fournisseur\") private Fournisseur fournisseur;", "public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }", "}", "// PaireRepository.java", "public interface PaireRepository extends JpaRepository<Paire, Long> {", "@", "}", "// console", "bean(org.springframework.transaction.support.TransactionTemplate.class).executeWithoutResult(x -> { for (Paire p : bean(PaireRepository.class).findByStockLocationGreaterThan(0)) p.getCategorie().getLibelle(); }); combien();"], sortie: "1" },
      indices: [
        "« Graphe d'entité », en anglais, collé.",
        "Dedans, le chemin à ramener en même temps : le champ de la catégorie.",
        "<code>@Entity…(attributePaths = \"…\")</code>"
      ],
      reussite: "Un seul voyage, les bras pleins. Mille pose la liste sur le comptoir. Il y a des gens de partout. Et il a encore une chaussette sèche.",
      trouve: "N+1 : une requête, puis une de plus par ligne. On charge tout d'un coup."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dix-neuf heures. La semaine d'Escarpine est finie. Ses souliers se délacent, font le tour de la table… et reviennent s'arrêter devant elle. « Ah, dit-elle. Ils étaient déjà chez eux. »",
      demande: "Note-le, au niveau normal : <code>Retour : paire {} chez {}</code>, avec <code>idPaire</code> et <code>pied</code>.",
      montre: ["void noterRetour(Long idPaire, String pied) {", "  @", "}"],
      reponses: ["log.info(\"Retour : paire {} chez {}\", idPaire, pied);"],
      faux: [
        { t: "log.error(\"Retour : paire {} chez {}\", idPaire, pied);", non: "Rien de grave ! C'est même la meilleure nouvelle de l'année." },
        { t: "log.info(\"Retour : paire {} chez {}\");", non: "Les accolades attendent quelque chose. Donne-leur le numéro, puis le pied." },
        { t: "log.info(\"Retour : paire {} chez {}\", pied, idPaire);", non: "Paire Escarpine, chez 3. L'ordre compte." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web", "# application.properties", "logging.level.bureau=info", "logging.pattern.console=%level %msg%n", "// Porte.java", "@Component public class Porte { private static final Logger log = LoggerFactory.getLogger(Porte.class); public", "@", "}", "// console", "bean(Porte.class).noterRetour(3L, \"Escarpine\");"], sortie: "INFO Retour : paire 3 chez Escarpine" },
      indices: [
        "Un événement normal : le niveau <code>info</code>.",
        "Le texte entre guillemets, puis les deux valeurs, dans l'ordre.",
        "<code>log.…(\"Retour : paire {} chez {}\", …, …);</code>"
      ],
      reussite: "<em>Retour : paire 3 chez Escarpine.</em> C'est donc vrai. Vrai pour de bon, pas en paille, pas en savon. À la fenêtre, une ombre lit par-dessus ton épaule."
    }
  ],
  fin: "Dehors, un fauteuil démarre. Avec du <em>bruit</em>. C'est la première fois. Six moutons galopent vers la capitale. Dans la neige, il a laissé un mot, le premier qui ne soit pas poli : « Une paire vendue ne rentre jamais. J'achèterai tout avant minuit. »",
  acquis: "Tu sais tenir un journal utile et muet sur les secrets, et épargner des voyages à ta base.",
  suite: "La Nuit des Souliers, le 24, toute la Valbraise pose les siens devant la cheminée. « On les prête à qui passe, dit Galoche. C'est la tradition. » Douze mille quatre cents paires, sans personne dedans. Il n'aura qu'à se baisser."
};
