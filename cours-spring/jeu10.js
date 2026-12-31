/* Leçon 10 — « Le Bureau du printemps », épisode 10 : les requêtes dérivées, le nom qui ne correspond pas, la pagination, findByNom.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "Véronique, deux fois",
  decor: "bureau-dessins",
  decorFin: "bureau-double",
  avant: "Galanthe est partie par un tunnel, creusé au fond de son pot. Chaque soir, elle regardait par la fenêtre.",
  debut: "Qu'y voyait-elle ? Chaque nuit de gel, un dessin apparaît sur la vitre. Au matin, il fond. Mais une vieille machine, sous le rebord, les recopie tous dans une base : <code>Dessin</code>, avec un nom et une année. Car sous chaque dessin, d'une griffe très fine, on a gravé un nom.",
  but: "Découvre de qui parlent les dessins.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une nuit, le gel avait mangé la moitié du nom. On lit seulement <code>caP</code>, tout tremblé. Il faut chercher un <em>morceau</em> de nom, sans se soucier des majuscules. Ici, on n'écrit pas la requête : on la <em>nomme</em>.",
      demande: "Quel nom de méthode fait cela ?",
      montre: ["public interface DessinRepository", "        extends JpaRepository<Dessin, Long> {", "    List<Dessin> @(String morceau);", "}"],
      choix: [
        { t: "findByNomContaining", non: "Un morceau, oui. Mais « caP » n'est pas « Cap » : les majuscules comptent encore." },
        { t: "findByNomIgnoreCase", non: "Sans souci des majuscules, oui. Mais il cherche le nom <em>entier</em>." },
        { t: "findByNomContainingIgnoreCase", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// pom : data-jpa, h2", "// Dessin.java", "@Entity public class Dessin { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private int annee; protected Dessin() { } public Dessin(String nom, int annee) { this.nom = nom; this.annee = annee; } public String getNom() { return nom; } public int getAnnee() { return annee; } }", "// DessinRepository.java", "@", "// console", "var repo = bean(DessinRepository.class); repo.save(new Dessin(\"Capucine\", 1912)); repo.save(new Dessin(\"Narcisse\", 1912));", "for (var d : (List<?>) DessinRepository.class.getDeclaredMethods()[0].invoke(repo, \"caP\")) System.out.println(((Dessin) d).getNom());"], sortie: "Capucine" },
      indices: [
        "Deux demandes, donc deux mots-clés à la suite.",
        "Contenir, en anglais, puis « ignorer la casse ».",
        "Le plus long des trois."
      ],
      reussite: "Un résultat. <em>Capucine.</em> « Tiens, dit Capucine. Comme moi. » Elle n'y pense pas plus que ça. Toi, si.",
      trouve: "Spring lit le nom de la méthode, et il en fait une requête : <code>findBy</code>, un attribut, des mots-clés."
    },
    {
      type: "toucher", code: true,
      recit: "Tu ajoutes trois questions d'un coup, et le Bureau refuse de démarrer. <em>No property 'annees' found for type 'Dessin'.</em> Spring a tout lu, avant même d'ouvrir. Il est très à cheval sur l'orthographe.",
      demande: "Touche la ligne fautive.",
      montre: ["// Dessin : String nom, int annee", "List<Dessin> findByNomOrderByAnneeAsc(String nom);", "long countByAnneesLessThan(int annee);", "boolean existsByNom(String nom);"],
      choix: [
        { t: "List<Dessin> findByNomOrderByAnneeAsc(String nom);", non: "<code>nom</code>, <code>annee</code> : les deux existent. Celle-là est juste." },
        { t: "long countByAnneesLessThan(int annee);", oui: true },
        { t: "boolean existsByNom(String nom);", non: "<code>nom</code> existe bien. Elle répond par vrai ou faux." }
      ],
      preuve: { lang: "spring", corrige: "long countByAnneeLessThan(int annee);", dans: ["// pom : data-jpa, h2", "// Dessin.java", "@Entity public class Dessin { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private int annee; protected Dessin() { } public Dessin(String nom, int annee) { this.nom = nom; this.annee = annee; } public String getNom() { return nom; } public int getAnnee() { return annee; } }", "// DessinRepository.java", "public interface DessinRepository extends JpaRepository<Dessin, Long> {", "@", "}", "// console", "var repo = bean(DessinRepository.class); repo.save(new Dessin(\"Capucine\", 1911)); repo.save(new Dessin(\"Capucine\", 1912));", "System.out.println(Arrays.stream(DessinRepository.class.getDeclaredMethods()).filter(m -> m.getName().startsWith(\"count\")).findFirst().get().invoke(repo, 1912) + \" avant 1912\");"], sortie: "1 avant 1912" },
      indices: [
        "Le message cite un attribut qui n'existe pas.",
        "La fiche dit <code>annee</code>. Au singulier.",
        "Une lettre de trop, au milieu d'un nom."
      ],
      reussite: "Un « s » de trop. Le Bureau démarre. « Au moins, dit Tison, il râle <em>avant</em> d'ouvrir. » Le chat approuve : c'est aussi sa méthode.",
      trouve: "Le nom doit suivre exactement les attributs. Sinon, l'application refuse de démarrer."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il y a trois cent douze dessins, toujours les mêmes, qui reviennent chaque hiver. Marguerite veut les épingler au mur du hall, vingt par panneau.",
      demande: "Il y a 312 dessins en base. Combien de panneaux ? Qu'est-ce qui s'affiche ?",
      montre: ["Page<Dessin> page = repo.findAll(PageRequest.of(0, 20));", "System.out.println(page.getTotalPages());"],
      reponses: ["16"],
      faux: [
        { t: "15", non: "Quinze panneaux font 300 dessins. Il en reste douze sans mur." },
        { t: "20", non: "Vingt, c'est le nombre de dessins <em>par</em> page." },
        { t: "312", non: "Ça, c'est <code>getTotalElements()</code>. On demande le nombre de pages." }
      ],
      preuve: { lang: "spring", dans: ["// pom : data-jpa, h2", "// Dessin.java", "@Entity public class Dessin { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private int annee; protected Dessin() { } public Dessin(String nom, int annee) { this.nom = nom; this.annee = annee; } public String getNom() { return nom; } public int getAnnee() { return annee; } }", "// DessinRepository.java", "public interface DessinRepository extends JpaRepository<Dessin, Long> { }", "// console", "var repo = bean(DessinRepository.class); for (int i = 0; i < 312; i++) repo.save(new Dessin(\"d\" + i, 1912));", "@"] },
      indices: [
        "312 divisé par 20.",
        "Une page à moitié vide reste une page.",
        "300 dessins remplissent quinze pages. Et les douze derniers ?"
      ],
      reussite: "Seize panneaux. Tout le Bureau vient voir. C'est rond, c'est fin, c'est étoilé. « On dirait que ça s'<em>ouvre</em> », dit Hyacinthe. Personne n'a de mot pour ce que c'est.",
      trouve: "<code>PageRequest.of(0, 20)</code> : la première page, vingt lignes. <code>getTotalPages()</code> compte les pages."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Trois cent douze dessins. Trois cent douze pots. Tu n'aimes pas les hasards. Il te faut une méthode qui retrouve les dessins portant un nom donné. N'en écris que la <em>signature</em>.",
      demande: "Déclare-la : elle rend une liste de <code>Dessin</code>, et reçoit <code>String nom</code>.",
      montre: ["public interface DessinRepository", "        extends JpaRepository<Dessin, Long> {", "    @", "}"],
      reponses: ["List<Dessin> findByNom(String nom);", "public List<Dessin> findByNom(String nom);"],
      faux: [
        { t: "List<Dessin> chercherNom(String nom);", non: "Spring ne lit que l'anglais. Le nom commence par <code>findBy</code>." },
        { t: "List<Dessin> findByNom();", non: "Et quel nom cherche-t-on ? Il faut un paramètre." },
        { t: "List<Dessin> findByName(String nom);", non: "Après <code>findBy</code>, l'attribut garde son nom à lui, en français." }
      ],
      preuve: { lang: "spring", dans: ["// pom : data-jpa, h2", "// Dessin.java", "@Entity public class Dessin { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private int annee; protected Dessin() { } public Dessin(String nom, int annee) { this.nom = nom; this.annee = annee; } public String getNom() { return nom; } public int getAnnee() { return annee; } }", "// DessinRepository.java", "@", "// console", "var repo = bean(DessinRepository.class); repo.save(new Dessin(\"Véronique\", 1912)); repo.save(new Dessin(\"Narcisse\", 1912));", "System.out.println(repo.findByNom(\"Véronique\").size() + \" dessin, \" + repo.findByNom(\"Véronique\").get(0).getAnnee());"], sortie: "1 dessin, 1912" },
      indices: [
        "Le type rendu, le nom de la méthode, le paramètre, un point-virgule.",
        "Le nom commence par <code>findBy</code>, puis l'attribut, avec une majuscule.",
        "<code>List&lt;Dessin&gt; findBy…(String nom);</code>"
      ],
      reussite: "Tu tapes le premier nom qui te vient : <em>Véronique</em>. Un résultat. Un dessin minuscule, quatre branches rondes, et une date : 1912."
    }
  ],
  fin: "« Mais… Véronique, c'est moi », dit Véronique. Tu essaies <em>Narcisse</em> : un dessin. <em>Marguerite</em> : un dessin, avec tellement de branches qu'elle s'y perd. Oui, non, oui, non… Trois cent douze employés. Trois cent douze dessins. Les mêmes noms, un par un.",
  acquis: "Tu sais poser une question à la base rien qu'en nommant une méthode, et découper la réponse en pages.",
  suite: "Quelqu'un, dehors, les connaît tous. Quelqu'un vient, la nuit, et grave leurs noms dans la glace. « Ça ne me ressemble pas du tout », dit Narcisse, vexé. Il reste pourtant une heure devant le sien. Au loin, un pot se renverse. Capucine est descendue dans le tunnel."
};
