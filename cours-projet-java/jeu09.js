/* Leçon 9 — « Ne vous levez pas », épisode 9 : la table des utilisateurs, UNIQUE, l'enum des rôles, EnumType.STRING, existsByEmail.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Qui commande, ici ?",
  decor: "bottes-ecart",
  decorFin: "bottes-porte",
  avant: "M. Assez a emporté les souliers de Mme Volontiers. Elle a des pantoufles, et plus envie de rien. Toi, tu es en chaussettes, et tu es là.",
  debut: "Samedi. Mme Volontiers sourit au poêle. « Comme vous voudrez », dit-elle à tout. Alors, tout le monde commande. Dame Alinéa veut le nord, Mille veut descendre, Tison veut un trône. Les quatre bottes partent dans quatre directions, et la maison fait un bruit de pantalon qui craque.",
  but: "Décider qui a le droit de décider.",
  projet: ["// pom : web, data-jpa, flyway, mysql(volontiers)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Il faut un registre de ceux qui travaillent ici, et de ceux qui y viennent. Tison s'y est déjà inscrit. Onze fois. « C'est pour avoir onze voix. »",
      demande: "Quel mot interdit deux lignes avec le même email ?",
      montre: ["CREATE TABLE utilisateur (", "  id_utilisateur BIGINT AUTO_INCREMENT", "    PRIMARY KEY,", "  email VARCHAR(120) NOT NULL @,", "  mot_de_passe VARCHAR(100) NOT NULL,", "  role VARCHAR(20) NOT NULL", ");"],
      choix: [
        { t: "PRIMARY KEY", non: "Il y en a déjà une, deux lignes plus haut. Une table n'en accepte pas deux." },
        { t: "UNIQUE", oui: true },
        { t: "DEFAULT 'tison'", non: "Alors tous ceux qui oublient leur email deviennent Tison. Il est pour." }
      ],
      preuve: { lang: "spring", dans: ["-- V1__utilisateurs.sql", "@", "// console", "for (int i = 1; i < 3; i++) try { sql(\"INSERT INTO utilisateur (email, mot_de_passe, role) VALUES ('tison@volontiers.vb', 'x', 'VENDEUR')\"); System.out.println(i + \" : inscrit\"); } catch (java.sql.SQLException e) { System.out.println(i + \" : refusé\"); }"], sortie: "1 : inscrit\n2 : refusé" },
      indices: [
        "Un email, une personne. Pas deux.",
        "Ce n'est pas la clé primaire : il y en a déjà une.",
        "Le mot est presque le même en français."
      ],
      reussite: "Dix Tison disparaissent du registre. Le onzième jure que c'est lui, le vrai. Dame Alinéa le croit volontiers. Tout le monde se tait : c'est <em>son</em> mot, à elle, là-bas, près du poêle.",
      trouve: "<code>UNIQUE</code> interdit les doublons, même quand le programme oublie d'y penser."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Trois badges : celui qui vient, celui qui sert, celui qui décide. « Elle n'a plus envie de rien, dit Tison. Je prends sa place ? » Dame Alinéa ferme le registre d'un coup sec. « On ne la remplace pas. On la lui <em>garde</em>. »",
      demande: "Écris le troisième rôle : celui de Mme Volontiers.",
      montre: ["public enum Role {", "  CLIENT,", "  VENDEUR,", "  @", "}"],
      reponses: ["ADMINISTRATEUR"],
      faux: [
        { t: "ADMIN", non: "En entier. Le registre ne connaît pas les diminutifs, et il refuse les badges inconnus." },
        { t: "\"ADMINISTRATEUR\"", non: "Sans guillemets : ce n'est pas un texte, c'est l'un des trois noms de la liste." },
        { t: "PATRONNE", non: "C'est vrai. Mais ce n'est pas le mot du cahier des charges." }
      ],
      preuve: { lang: "spring", dans: ["-- V3__utilisateurs.sql", "CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);", "INSERT INTO utilisateur (email, mot_de_passe, role) VALUES ('volontiers', 'x', 'ADMINISTRATEUR');", "// Utilisateur.java", "@Entity @Table(name = \"utilisateur\") public class Utilisateur {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur; private String email; private String motDePasse;", "@Enumerated(EnumType.STRING) private Role role;", "public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }", "public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public void setMotDePasse(String m) { motDePasse = m; } public Role getRole() { return role; } }", "// UtilisateurRepository.java", "public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }", "// Role.java", "@", "// console", "bean(UtilisateurRepository.class).findAll().forEach(u -> System.out.println(u.getEmail() + \" : \" + u.getRole()));"], sortie: "volontiers : ADMINISTRATEUR" },
      indices: [
        "Le rôle qui gère les jeux et les comptes, dans la leçon.",
        "En majuscules, comme les deux autres.",
        "Il commence par <code>ADMIN</code>, et il continue."
      ],
      reussite: "On accroche le badge à son gilet. « Comme vous voudrez », dit-elle. Mais Mille, qui voit tout d'en bas, jurerait qu'elle l'a redressé.",
      trouve: "Un <code>enum</code> ferme la liste : personne n'invente un quatrième badge."
    },
    {
      type: "toucher", code: true,
      recit: "« Il en manque un ! crie Tison. <em>EMPEREUR</em> ! Tout en haut ! » Si la cave range les badges par leur numéro, chacun glisse d'un cran. Le chevalier qui ronfle, simple client, devient empereur.",
      demande: "Que doit écrire la cave, pour que personne ne change de badge ?",
      montre: ["@Enumerated(@)", "private Role role;"],
      choix: [
        { t: "EnumType.ORDINAL", non: "Le numéro d'ordre. Ajoute un badge en haut, et le chevalier est couronné." },
        { t: "EnumType.STRING", oui: true },
        { t: "Role.VENDEUR", non: "Tout le monde vendeur ? On demande <em>comment</em> l'écrire, pas quoi." }
      ],
      preuve: { lang: "spring", dans: ["-- V3__utilisateurs.sql", "CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);", "// Role.java", "public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }", "// Utilisateur.java", "@Entity @Table(name = \"utilisateur\") public class Utilisateur { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur; private String email = \"tison\"; private String motDePasse = \"x\";", "@", "public void setRole(Role r) { role = r; } }", "// UtilisateurRepository.java", "public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { }", "// console", "Utilisateur u = new Utilisateur(); u.setRole(Role.VENDEUR); bean(UtilisateurRepository.class).save(u); sql(\"SELECT email, role FROM utilisateur\");"], sortie: "tison | VENDEUR" },
      indices: [
        "Le nom, plutôt que le rang.",
        "La colonne est un <code>VARCHAR</code>.",
        "« Chaîne », en anglais."
      ],
      reussite: "En bas, on lit <em>CLIENT</em>, <em>VENDEUR</em>, en toutes lettres. Tison peut réordonner les badges tant qu'il veut. Le chevalier ronfle, et il n'est l'empereur de personne.",
      trouve: "<code>EnumType.STRING</code> écrit le nom, pas le numéro."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La cave refuse les doublons, mais en hurlant : <em>Duplicate entry !</em> Mieux vaut demander avant. Mille attend son mot : « existe-t-il déjà quelqu'un, par cet email ? » Il ne répondra que oui ou non.",
      demande: "Nomme cette méthode.",
      montre: ["boolean @(String email);"],
      reponses: ["existsByEmail"],
      faux: [
        { t: "existByEmail", non: "Il existe, elle existe : en anglais, il y a un <em>s</em>." },
        { t: "findByEmail", non: "Lui te ramène la personne sur son dos. Tu voulais juste savoir si elle y était." },
        { t: "isEmail", non: "Il ne connaît pas ce début-là. Il connaît « trouve », « compte » et « existe »." }
      ],
      preuve: { lang: "spring", dans: ["-- V3__utilisateurs.sql", "CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);", "INSERT INTO utilisateur (email, mot_de_passe, role) VALUES ('tison', 'x', 'VENDEUR');", "// Role.java", "public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }", "// Utilisateur.java", "@Entity @Table(name = \"utilisateur\") public class Utilisateur {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur; private String email; private String motDePasse;", "@Enumerated(EnumType.STRING) private Role role;", "public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }", "public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public void setMotDePasse(String m) { motDePasse = m; } public Role getRole() { return role; } }", "// UtilisateurRepository.java", "public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> {", "@", "}", "// console", "for (var m : UtilisateurRepository.class.getDeclaredMethods()) System.out.println(m.invoke(bean(UtilisateurRepository.class), \"tison\") + \" \" + m.invoke(bean(UtilisateurRepository.class), \"empereur\"));"], sortie: "true false" },
      indices: [
        "Même famille que <code>findBy…</code> et <code>countBy…</code>",
        "« Existe », en anglais, à la troisième personne.",
        "Puis <code>By</code>, puis le champ."
      ],
      reussite: "Oui pour Tison, non pour l'empereur. Les bottes se remettent toutes dans le même sens. La maison repart, et personne n'a crié. Enfin, sauf Tison, mais de joie."
    }
  ],
  fin: "On passe les inscriptions du jour. Un boulanger, une harpiste, et, d'une écriture très soignée : <em>c.assez@bon-debarras.vb, client</em>. Bon Débarras ! C'était lui. Tison gonfle les joues. Dame Alinéa relit le règlement, deux fois. « Tout le monde peut être client », dit-elle. Et elle tamponne.",
  acquis: "Tu sais tenir un registre d'utilisateurs, sans doublon, avec des rôles qui ne glissent pas.",
  suite: "Cette nuit-là, on frappe. « C'est Mme Volontiers, dit une voix très douce, derrière la porte. Ouvrez, voulez-vous ? » Tison ne respire plus. Mme Volontiers est assise juste à côté de lui."
};
