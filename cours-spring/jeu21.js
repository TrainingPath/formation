/* Leçon 21 — « Le Bureau du printemps », épisode 21 et dernier : @Profile, @Query, qui appelle le code, un test à mettre à jour, @GetMapping.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "Qui fait le printemps ?",
  decor: "bureau-aube",
  decorFin: "bureau-couleurs",
  avant: "Toute la nuit, au-dessus du pré, la Gelée a retenu son souffle.",
  debut: "Dimanche 21 mars. Sur le dernier calendrier, Maître Serfouette n'a écrit qu'un mot : <em>aujourd'hui</em>. Dans le pré, trois cent onze pointes sont sorties de terre. Vertes ! Eux qui étaient si blancs. Gélivure est partie reprendre son souffle, très loin, derrière les montagnes.",
  but: "Rouvre la page 7 du catalogue.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le Bureau tourne toujours, tout seul, sous la colline. Pour la première fois de son histoire, on l'a relancé avec le bon profil. Tu écoutes à la porte.",
      demande: "Qu'est-ce qui s'affiche au démarrage ?",
      montre: ["// Config.java", "@Configuration", "public class Config {", "    @Bean @Profile(\"dev\")", "    CommandLineRunner repetition() {", "        return args -> System.out.println(\"On répète.\");", "    }", "", "    @Bean @Profile(\"prod\")", "    CommandLineRunner matin() {", "        return args -> System.out.println(\"Pour de vrai.\");", "    }", "}", "// terminal", "java -jar bureau.jar --spring.profiles.active=prod"],
      reponses: ["Pour de vrai."],
      faux: [
        { t: "On répète.", non: "Ce bean-là n'existe que dans le profil <em>dev</em>. Lequel est actif ?" },
        { t: "On répète.\nPour de vrai.", non: "Un seul des deux beans est créé : celui du profil actif." }
      ],
      preuve: { lang: "spring", dans: ["@"] },
      indices: [
        "Regarde la dernière ligne : quel profil lance-t-on ?",
        "<code>@Profile</code> : ce bean n'existe que dans ce profil-là.",
        "C'est <code>prod</code>. Un seul des deux messages part."
      ],
      reussite: "Pas une répétition. Pas une boule en carton. « Vous en avez mis, du temps », dit une toute petite voix. Au bord du tunnel, il y a Galanthe. Elle est blanche, elle aussi. Mais <em>ouverte</em>.",
      trouve: "Un bean marqué <code>@Profile</code> n'existe que si son profil est actif."
    },
    {
      type: "toucher", code: true,
      recit: "Dans le pré, rien ne bouge. Elles sont vertes, elles sont droites, et elles restent toutes serrées, comme des poings. Marguerite, d'habitude, compterait. Elle est plantée là-bas, au troisième rang. À toi.",
      demande: "Quelle requête JPQL trouve celles qui sont encore fermées ?",
      montre: ["public interface GraineRepository", "        extends JpaRepository<Graine, Long> {", "    @", "    List<Graine> fermees();", "}"],
      choix: [
        { t: "@Query(\"SELECT * FROM graine WHERE ouverte = false\")", non: "Ça, c'est du SQL. JPQL parle des classes et de leurs attributs, avec un alias." },
        { t: "@Query(\"SELECT g FROM Graine g WHERE g.ouverte = true\")", non: "Celles-là sont ouvertes. Il n'y en a encore aucune." },
        { t: "@Query(\"SELECT g FROM Graine g WHERE g.ouverte = false\")", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// pom : data-jpa, h2", "// Graine.java", "@Entity public class Graine { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private boolean ouverte; public Graine() { } }", "// GraineRepository.java", "@", "// console", "var repo = bean(GraineRepository.class); for (int i = 0; i < 311; i++) repo.save(new Graine()); System.out.println(repo.fermees().size());"], sortie: "311" },
      indices: [
        "En JPQL, on écrit le nom de la <em>classe</em>, avec sa majuscule.",
        "On lui donne un petit nom, <code>g</code>, et l'on passe par lui.",
        "Fermées : <code>ouverte</code> est faux."
      ],
      reussite: "Trois cent onze. Toutes. « Elles attendent <em>quoi</em> ? » chuchote Tison. « Qu'on les appelle », dit Galanthe. « Mais <em>qui</em> ? »",
      trouve: "JPQL interroge des classes et leurs attributs, pas des tables et des colonnes."
    },
    {
      type: "toucher",
      recit: "Mme Bruine est arrivée, comme tous les matins, avec son parapluie. Elle ne savait pas que c'était dimanche. « Alors, demande-t-elle tout bas, c'est qui, finalement, qui le fait, le printemps ? »",
      demande: "Personne n'a écrit <code>pre.matin()</code>. Et pourtant, la méthode répond. Qui l'appelle ?",
      montre: ["// Pre.java", "@RestController", "public class Pre {", "    @GetMapping(\"/matin\")", "    public String matin() {", "        return \"Il fait jour.\";", "    }", "}"],
      choix: [
        { t: "Toi", non: "Cherche bien : dans tout le Bureau, tu n'as écrit cet appel nulle part." },
        { t: "Spring", oui: true },
        { t: "Personne", non: "Une méthode ne se lance pas toute seule. Quelqu'un l'appelle, au bon moment." }
      ],
      preuve: { lang: "spring", dans: ["@", "// Espion.java", "@RestController public class Espion { @GetMapping(\"/qui\") public String qui() { return StackWalker.getInstance().walk(f -> f.anyMatch(x -> x.getClassName().startsWith(\"org.springframework.web.\"))) ? \"Spring\" : \"Personne\"; } }", "// console", "if (demander(\"GET /matin\").body().equals(\"Il fait jour.\")) visiter(\"GET /qui\");"], sortie: "Spring" },
      indices: [
        "Tu as posé une étiquette, et tu n'as rien fait d'autre.",
        "C'est la première leçon : qui appelle le code de qui ?",
        "L'inversion de contrôle : le framework appelle ton code, quand il le faut."
      ],
      reussite: "<em>N'appelez pas. On vous appellera.</em> C'était écrit sur le mur, depuis le premier jour. « On n'a jamais fait venir le printemps, dit Capucine. C'est lui qui nous appelle. Écoutez. »",
      trouve: "Tu poses une étiquette, et c'est Spring qui appelle ton code, quand il le faut."
    },
    {
      type: "toucher", code: true,
      recit: "Au Bureau, une lampe rouge s'allume : le test de la page 7 vient d'échouer. Il attendait un 404. Maître Serfouette rougit jusqu'aux oreilles. « C'est moi, dit-il. Je l'ai recollée. »",
      demande: "La page existe à nouveau. Quelle attente écrire, pour que le test repasse au vert ?",
      montre: ["mvc.perform(get(\"/catalogue/7\"))", "   .andExpect(status().@);"],
      choix: [
        { t: "isNotFound()", non: "C'était vrai hier. Plus maintenant." },
        { t: "isCreated()", non: "201, c'est quand on vient de créer. Ici, on vient seulement lire." },
        { t: "isOk()", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, test", "// Guichet.java", "@RestController public class Guichet { @GetMapping(\"/catalogue/{page}\") public ResponseEntity<String> lire(@PathVariable int page) { return page > 0 ? ResponseEntity.ok(\"Page \" + page) : ResponseEntity.notFound().build(); } }", "// GuichetTest.java", "@WebMvcTest(Guichet.class) class GuichetTest { @Autowired MockMvc mvc; @Test void page7_repond200() throws Exception {", "@", "} }", "// console", "couleur(GuichetTest.class);"], sortie: "vert" },
      indices: [
        "Quel code reçoit-on quand tout va bien ?",
        "200, en deux lettres.",
        "<code>is…()</code>, avec « d'accord » en anglais."
      ],
      reussite: "Vert. Le chat, couché en plein milieu du pré, ouvre un œil. « Je le savais, dit-il. Mais personne… — … ne vous l'a demandé ! » répondent-ils tous en chœur.",
      trouve: "Un test décrit ce qui doit arriver. Quand la règle change, le test change avec elle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il ne reste qu'une étiquette à poser. La page est là, recollée de travers, avec son petit coin rouge. Mme Bruine a fermé son parapluie. Elle tend la main vers le catalogue.",
      demande: "Écris l'étiquette : cette méthode répond à <code>GET</code>, sous <code>/catalogue/</code>, et le numéro est un trou nommé <code>page</code>.",
      montre: ["@", "public String lire(@PathVariable int page) {", "    return pages.get(page);", "}"],
      reponses: ["@GetMapping(\"/catalogue/{page}\")"],
      faux: [
        { t: "@GetMapping(\"/catalogue/page\")", non: "Sans accolades, <code>page</code> est un mot comme un autre. Il faut un trou." },
        { t: "@GetMapping(\"/catalogue\")", non: "Et le numéro ? Il fait partie du chemin." },
        { t: "@PostMapping(\"/catalogue/{page}\")", non: "Elle vient lire, pas déposer." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["// Catalogue.java", "@RestController public class Catalogue { private final Map<Integer, String> pages = Map.of(7, \"Page 7 : les fleurs.\");", "@", "}", "// console", "visiter(\"GET /catalogue/7\");"], sortie: "Page 7 : les fleurs." },
      indices: [
        "Un verbe, une adresse, et un trou entre accolades.",
        "Le trou porte le même nom que le paramètre.",
        "<code>@GetMapping(\"/…/{…}\")</code>"
      ],
      reussite: "« C'est ÇA ! hurle Tison. C'est le <em>mot</em> ! » Il n'a pas éternué. Il attend. Il respire. Il éternue onze fois. Et derrière lui, dans le pré, quelque chose s'ouvre."
    }
  ],
  fin: "C'est Véronique. Un tout petit bleu. Elle en avait fait des litres, et elle ne savait pas qu'il était à <em>elle</em>. Puis M. Ponceau, du rouge exact du coin de papier. Puis Narcisse, qui se penche aussitôt vers la mare. Puis toutes les autres, d'un seul coup.",
  acquis: "Tu sais bâtir une application Spring, de la base à la porte, et la lancer pour de vrai.",
  suite: "« Des <em>fleurs</em>, dit Mme Bruine. Voilà. C'était ça. » En bas, la porte est restée ouverte, avec son unique mot, écrit en grand. Capucine est déjà en train de grimper dessus. « C'était marqué, dit-elle. Depuis le début. » <strong>POUSSEZ.</strong>"
};
