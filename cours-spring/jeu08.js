/* Leçon 8 — « Le Bureau du printemps », épisode 8 : @Entity, le constructeur vide, l'id null avant l'enregistrement, @GeneratedValue.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "À dormir debout",
  decor: "bureau-registre",
  decorFin: "bureau-dortoir",
  avant: "Au fond de la réserve, un registre du personnel. Et une chaise encore chaude : quelqu'un vient regarder les employés.",
  debut: "Le registre est vieux, l'encre s'efface. « On devrait mettre tout cela dans une base », dit Marguerite. Oui. Non. Oui. Tu tournes les pages. Un nom, un métier, un numéro. Et, tout au bout de chaque ligne, une colonne bizarre : <em>arrosé le</em>. « C'est une prime », explique Narcisse.",
  but: "Range les employés dans une vraie table.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une base range des lignes dans des tables. Java, lui, ne connaît que des classes. Il existe un pont entre les deux. Il suffit d'une étiquette, et la table se crée toute seule.",
      demande: "Quelle étiquette relie la classe à une table ?",
      montre: ["@", "public class Employe {", "    @Id", "    private Long id;", "    private String nom;", "}"],
      choix: [
        { t: "@Service", non: "Un service, c'est un travailleur, en un seul exemplaire. Ici, on veut une <em>ligne</em> par employé." },
        { t: "@Table", non: "<code>@Table</code> choisit le nom d'une table. Encore faut-il avoir dit qu'il y en a une." },
        { t: "@Entity", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// pom : data-jpa, h2", "// Employe.java", "@", "// console", "tables();"], sortie: "EMPLOYE : ID, NOM" },
      indices: [
        "Pour JPA, une classe reliée à une table s'appelle une <em>entité</em>.",
        "Le même mot, en anglais, avec une arobase devant.",
        "Six lettres, la première est un « E » majuscule."
      ],
      reussite: "Une table apparaît, toute neuve : <code>EMPLOYE</code>, avec ses colonnes. Personne n'a écrit une ligne de SQL. Marguerite en oublie de dire non.",
      trouve: "<code>@Entity</code> : cette classe a une table, et chaque objet en est une ligne."
    },
    {
      type: "toucher", code: true,
      recit: "Tu ranges Véronique : parfait. Tu la relis : le registre se referme d'un coup sec. <em>No default constructor for entity.</em> Pour relire une ligne, JPA crée d'abord un objet tout nu. Ensuite, il l'habille.",
      demande: "Quelle ligne manque-t-il ?",
      montre: ["@Entity", "public class Employe {", "    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)", "    private Long id;", "    private String nom;", "", "    public Employe(String nom) { this.nom = nom; }", "    @", "}"],
      choix: [
        { t: "protected Employe(Long id) { this.id = id; }", non: "Celui-ci réclame encore un numéro. JPA veut un constructeur qui ne demande <em>rien</em>." },
        { t: "protected Employe() { }", oui: true },
        { t: "public void Employe() { }", non: "Avec <code>void</code>, ce n'est plus un constructeur. C'est une méthode au nom bizarre." }
      ],
      preuve: { lang: "spring", dans: ["// pom : data-jpa, h2", "// EmployeRepository.java", "public interface EmployeRepository extends JpaRepository<Employe, Long> { }", "// Employe.java", "@", "// console", "bean(EmployeRepository.class).save(new Employe(\"Véronique\"));", "System.out.println(champ(bean(EmployeRepository.class).findAll().get(0), \"nom\") + \", présente.\");"], sortie: "Véronique, présente." },
      indices: [
        "« Default constructor » : le constructeur sans aucun paramètre.",
        "Dès qu'on en écrit un autre, Java n'offre plus celui-là.",
        "Des parenthèses vides, et surtout pas de type de retour."
      ],
      reussite: "« Véronique ? — Présente. » « Narcisse ? — Présent, et ravi. » On range, on relit, on range. Le registre ronronne comme le chat.",
      trouve: "Une entité garde toujours un constructeur sans argument. Il peut être <code>protected</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Et moi, demande Capucine, j'ai quel numéro ? » Tu viens d'écrire sa fiche. Tu ne l'as pas encore rangée. C'est la base qui donne les numéros, et la base n'a rien vu.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["Employe capucine = new Employe(\"Capucine\");", "// pas encore enregistrée", "System.out.println(capucine.getId());"],
      reponses: ["null"],
      faux: [
        { t: "0", non: "<code>Long</code> est un objet, pas un nombre tout simple. Tant qu'on ne lui donne rien, il ne vaut rien du tout." },
        { t: "1", non: "Elle l'aura une fois rangée. Pas avant." }
      ],
      preuve: { lang: "spring", dans: ["// pom : data-jpa, h2", "// Employe.java", "@Entity public class Employe { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private String metier; protected Employe() { } public Employe(String nom) { this.nom = nom; } public Long getId() { return id; } public String getNom() { return nom; } public String getMetier() { return metier; } public void setMetier(String m) { metier = m; } }", "// EmployeRepository.java", "public interface EmployeRepository extends JpaRepository<Employe, Long> { }", "// console", "@"] },
      indices: [
        "Le champ est un <code>Long</code>, avec une majuscule.",
        "Personne n'a encore rempli ce champ.",
        "En Java, un objet absent a un nom, en quatre lettres."
      ],
      reussite: "« Donc, je n'existe pas. — Pas encore. » Elle a l'air de trouver cela merveilleux. « Alors, je peux encore être <em>n'importe quoi</em> ? »",
      trouve: "L'id d'une entité reste vide tant qu'elle n'est pas enregistrée."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Trois cent onze fiches à numéroter. Narcisse voudrait le numéro 1. Églantine, de la Sécurité, aussi. Pour éviter les cris, personne ne choisira : la base comptera toute seule, une ligne après l'autre.",
      demande: "Écris l'étiquette : la valeur est générée, avec la stratégie <code>IDENTITY</code>.",
      montre: ["@Entity", "public class Employe {", "    @Id", "    @", "    private Long id;", "    private String nom;", "}"],
      reponses: ["@GeneratedValue(strategy = GenerationType.IDENTITY)"],
      faux: [
        { t: "@GeneratedValue", marche: true, non: "Ça compterait, mais d'une autre façon. Précise la stratégie, entre parenthèses." },
        { t: "@GeneratedValue(IDENTITY)", non: "Dis de quoi tu parles : <code>strategy = GenerationType.…</code>" },
        { t: "@Id(strategy = GenerationType.IDENTITY)", non: "<code>@Id</code> est déjà là. Il dit <em>quel</em> champ, pas <em>comment</em> le remplir." }
      ],
      preuve: { lang: "spring", dans: ["// pom : data-jpa, h2", "// EmployeRepository.java", "public interface EmployeRepository extends JpaRepository<Employe, Long> { }", "// Employe.java", "@", "// console", "bean(EmployeRepository.class).save(new Employe()); bean(EmployeRepository.class).save(new Employe());", "System.out.println(champ(bean(EmployeRepository.class).findAll().get(1), \"id\"));"], sortie: "2" },
      indices: [
        "« Valeur générée », en anglais, avec une arobase.",
        "Entre les parenthèses : <code>strategy = …</code>",
        "<code>@Generated…(strategy = GenerationType.…)</code>"
      ],
      reussite: "Chacun reçoit son numéro, dans l'ordre, sans discuter. Trois cent onze lignes. « Il en manque une », dit Capucine. Et elle ne parle pas du compte."
    }
  ],
  fin: "Vingt heures. Une cloche. Tous les employés posent leur chapeau, retroussent leur pantalon, et montent chacun dans son pot, les pieds dans la terre. « Bonne nuit ! » Des arrosoirs descendent du plafond. Il pleut, trois minutes, tout doucement. Ils dorment debout, et ils sourient.",
  acquis: "Tu sais transformer une classe en table, et laisser la base donner les numéros.",
  suite: "« Ils font ça tous les soirs ? » chuchote Tison. Le chat se lèche une patte. Elle est mouillée, et pleine de boue. « Vous sortez, la nuit ? » demandes-tu. « Personne ne me l'a jamais demandé », dit-il. Et il va se coucher dans le pot numéro 7."
};
