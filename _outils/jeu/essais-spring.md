// P01 porte ouverte
// pom : web
// Bureau.java
@SpringBootApplication
public class Bureau {
    public static void main(String[] args) {
        SpringApplication.run(Bureau.class, args);
    }
}
// console
porte(); visiter("GET /"); System.out.println(contexte.getBeanDefinitionCount() > 20);
===
// P02 data-jpa sans base
// pom : data-jpa
// console
porte();
===
// P03 un seul pinceau
// pom : web
// Pinceau.java
@Component
public class Pinceau { }
// Bleus.java
@Service
public class Bleus {
    private final Pinceau pinceau;

    public Bleus(Pinceau pinceau) {
        this.pinceau = pinceau;
    }
}
// console
System.out.println(champ(bean(Bleus.class), "pinceau") == bean(Pinceau.class));
===
// P04 arrosoir absent
// Arrosoir.java
public class Arrosoir { }
// Pluies.java
@Service
public class Pluies { Pluies(Arrosoir arrosoir) { } }
// console
System.out.println("on tourne");
===
// P05 deux météos
// Meteo.java
public interface Meteo { String dehors(); }
// Officielle.java
@Service
public class Officielle implements Meteo { public String dehors() { return "Il gèle."; } }
// Fenetre.java
@Service("fenetre")
public class Fenetre implements Meteo { public String dehors() { return "On n'y voit rien."; } }
// Hall.java
@Service
public class Hall { final Meteo meteo; public Hall(Meteo meteo) { this.meteo = meteo; } }
// console
System.out.println(bean(Hall.class).meteo.dehors());
===
// P06 Primary et Qualifier
// Meteo.java
public interface Meteo { String dehors(); }
// Officielle.java
@Service @Primary
public class Officielle implements Meteo { public String dehors() { return "Il gèle."; } }
// Fenetre.java
@Service("fenetre")
public class Fenetre implements Meteo { public String dehors() { return "On n'y voit rien."; } }
// Hall.java
@Service
public class Hall { final Meteo meteo; public Hall(Meteo meteo) { this.meteo = meteo; } }
// Veille.java
@Service
public class Veille { final Meteo meteo; public Veille(@Qualifier("fenetre") Meteo meteo) { this.meteo = meteo; } }
// console
System.out.println(bean(Hall.class).meteo.dehors() + " / " + bean(Veille.class).meteo.dehors());
===
// P07 scan et Value
// atelier/Veronique.java
@Component
public class Veronique { public Veronique() { System.out.println("Véronique"); } }
// bureau/guichet/Marguerite.java
@Component
public class Marguerite { public Marguerite() { System.out.println("Marguerite"); } }
// dehors/Galanthe.java
@Component
public class Galanthe { public Galanthe() { System.out.println("Galanthe"); } }
// Chauffage.java
@Service
public class Chauffage { @Value("${bureau.degres}") private int degres; public String dire() { return "Il fait " + degres; } }
# application.properties
bureau.degres=20
// console
System.out.println(bean(Chauffage.class).dire() + " " + new Chauffage().dire());
===
// P08 JSON : ordre des champs, getter absent
// Averse.java
public class Averse {
    private int minutes; private String force; private String consigne = "à terminer";
    public Averse(int minutes, String force) { this.minutes = minutes; this.force = force; }
    public String getForce() { return force; }
    public int getMinutes() { return minutes; }
}
// Guichet.java
@RestController
@RequestMapping("/pluies")
public class Guichet {
    @GetMapping public List<Averse> toutes() { return List.of(new Averse(12, "tiède"), new Averse(5, "fine")); }
    @GetMapping("/une") public Averse une() { return new Averse(12, "tiède"); }
    @GetMapping("/mot") public String mot() { return "Il pleut."; }
}
// console
visiter("GET /pluies", "GET /pluies/une", "GET /pluies/mot", "GET /neiges", "POST /pluies {}");
===
// P09 chemins et paramètres
// Averse.java
public record Averse(int id, String force) { }
// Guichet.java
@RestController
@RequestMapping("/pluies")
public class Guichet {
    @GetMapping("/{id}")
    public ResponseEntity<Averse> une(@PathVariable int id) {
        if (id > 3) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(new Averse(id, "tiède"));
    }
    @GetMapping("/recherche") public String recherche(@RequestParam String mot) { return "on cherche " + mot; }
    @GetMapping public String toutes(@RequestParam(defaultValue = "tiède") String force) { return "pluie " + force; }
}
// console
visiter("GET /pluies/2", "GET /pluies/7", "GET /pluies/deux", "GET /pluies/recherche?mot=bleu", "GET /pluies/recherche", "GET /pluies", "GET /pluies?force=fine");
===
// P10 POST, DTO, PUT, DELETE
// ReclamationDto.java
public class ReclamationDto { private String objet; private String auteur; public String getObjet() { return objet; } public void setObjet(String o) { objet = o; } public String getAuteur() { return auteur; } public void setAuteur(String a) { auteur = a; } }
// Guichet.java
@RestController
@RequestMapping("/reclamations")
public class Guichet {
    @PostMapping public ResponseEntity<ReclamationDto> creer(@RequestBody ReclamationDto dto) { System.out.println("objet : " + dto.getObjet()); return ResponseEntity.status(201).body(dto); }
    @PutMapping("/{id}") public ResponseEntity<String> modifier(@PathVariable int id, @RequestBody ReclamationDto dto) { return ResponseEntity.ok(id + " " + dto.getObjet()); }
    @DeleteMapping("/{id}") public ResponseEntity<Void> supprimer(@PathVariable int id) { return ResponseEntity.noContent().build(); }
}
// console
visiter("POST /reclamations {\"auteur\":\"Bruine\",\"objt\":\"il manque\"}", "PUT /reclamations/12 {\"objet\":\"x\"}", "DELETE /reclamations/12", "POST /reclamations {\"auteur\":", "POST /reclamations auteur=Bruine", "GET /reclamations");
===
// P11 tables et colonnes
// pom : web, data-jpa, h2
// Employe.java
@Entity
@Table(name = "pots")
public class Employe {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 200)
    private String nom;
    private String metier;
    private int arrosages;
    private boolean present = true;
    protected Employe() { }
    public Employe(String nom, String metier) { this.nom = nom; this.metier = metier; }
    public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; }
}
// EmployeRepository.java
public interface EmployeRepository extends JpaRepository<Employe, Long> { }
// console
tables();
var repo = bean(EmployeRepository.class);
Employe e = new Employe("Véronique", "bleus");
System.out.println(e.getId()); repo.save(e); System.out.println(e.getId()); e.setNom("Véro"); repo.save(e); System.out.println(repo.count() + " " + repo.findById(1L).get().getNom());
System.out.println(repo.findById(7L).isPresent() + " " + repo.existsById(1L) + " " + repo.findAll().size());
repo.save(new Employe(null, "rien"));
===
// P12 Optional vide
// pom : data-jpa, h2
// Employe.java
@Entity
public class Employe { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; protected Employe() { } public Employe(String nom) { this.nom = nom; } }
// EmployeRepository.java
public interface EmployeRepository extends JpaRepository<Employe, Long> { }
// console
System.out.println(bean(EmployeRepository.class).findById(7L).orElse(null));
bean(EmployeRepository.class).findById(7L).get();
===
// P13 pas de constructeur vide
// pom : data-jpa, h2
// Employe.java
@Entity
public class Employe { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; public Employe(String nom) { this.nom = nom; } public String getNom() { return nom; } }
// EmployeRepository.java
public interface EmployeRepository extends JpaRepository<Employe, Long> { }
// console
System.out.println("démarré"); bean(EmployeRepository.class).save(new Employe("Véronique")); System.out.println("rangé"); System.out.println(bean(EmployeRepository.class).findAll().get(0).getNom());
===
// P14 pas d'Id
// pom : data-jpa, h2
// Employe.java
@Entity
public class Employe { private Long id; private String nom; protected Employe() { } }
// console
System.out.println("démarré");
===
// P15 requêtes dérivées
// pom : data-jpa, h2
// Dessin.java
@Entity
public class Dessin { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private int annee; private boolean efface; protected Dessin() { } public Dessin(String nom, int annee) { this.nom = nom; this.annee = annee; } public String getNom() { return nom; } public int getAnnee() { return annee; } }
// DessinRepository.java
public interface DessinRepository extends JpaRepository<Dessin, Long> {
    List<Dessin> findByNom(String nom);
    List<Dessin> findByNomContainingIgnoreCase(String m);
    long countByAnneeLessThan(int a);
    boolean existsByNom(String nom);
    List<Dessin> findByEffaceFalseOrderByNomAsc();
    @Query("SELECT d FROM Dessin d WHERE d.annee > :a AND d.nom = :nom")
    List<Dessin> depuis(@Param("a") int a, @Param("nom") String nom);
}
// console
var repo = bean(DessinRepository.class);
for (int i = 0; i < 311; i++) repo.save(new Dessin(i % 100 == 0 ? "Véronique" : "n" + i, 1712 + i));
System.out.println(repo.findByNom("Véronique").size() + " " + repo.findByNomContainingIgnoreCase("véro").size() + " " + repo.countByAnneeLessThan(1722) + " " + repo.existsByNom("Galanthe") + " " + repo.depuis(1900, "Véronique").size() + " " + repo.findByEffaceFalseOrderByNomAsc().get(310).getNom());
var page = repo.findAll(PageRequest.of(0, 20)); System.out.println(page.getContent().size() + " " + page.getTotalElements() + " " + page.getTotalPages());
System.out.println(repo.findAll(Sort.by("nom").ascending()).get(0).getNom());
===
// P16 nom de méthode faux
// pom : data-jpa, h2
// Dessin.java
@Entity
public class Dessin { @Id private Long id; private String nom; protected Dessin() { } }
// DessinRepository.java
public interface DessinRepository extends JpaRepository<Dessin, Long> { List<Dessin> findByNomm(String nom); }
// console
System.out.println("démarré");
===
// P17 relations et boucle
// pom : web, data-jpa, h2
// Service1.java
@Entity
public class Service1 { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; @OneToMany(mappedBy = "service") private List<Employe> employes; protected Service1() { } public Service1(String n) { nom = n; } public Long getId() { return id; } public String getNom() { return nom; } public List<Employe> getEmployes() { return employes; } }
// Employe.java
@Entity
public class Employe { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; @ManyToOne(optional = false) @JoinColumn(name = "service_id") private Service1 service; protected Employe() { } public Employe(String n, Service1 s) { nom = n; service = s; } public String getNom() { return nom; } public Service1 getService() { return service; } }
// S.java
public interface S extends JpaRepository<Service1, Long> { }
// E.java
public interface E extends JpaRepository<Employe, Long> { }
// G.java
@RestController
public class G { final S s; G(S s) { this.s = s; } @GetMapping("/services/{id}") public Service1 un(@PathVariable Long id) { return s.findById(id).orElseThrow(); } }
// console
tables();
var s = bean(S.class).save(new Service1("bleus")); bean(E.class).save(new Employe("Véronique", s));
System.out.println(bean(E.class).findAll().get(0).getService().getNom());
var r = demander("GET /services/1"); System.out.println(r.statusCode() + " " + r.body().length() + " " + r.body().substring(0, Math.min(160, r.body().length())));
try { System.out.println(bean(S.class).findById(1L).get().getEmployes().size()); } catch (Exception x) { System.out.println(x.getClass().getSimpleName() + " " + x.getMessage()); }
===
// P18 validation
// pom : web, validation
// VisiteDto.java
public class VisiteDto { @NotBlank(message = "Le nom est obligatoire") private String nom; @NotNull private String a; @NotEmpty private String b; @Min(value = 1, message = "au moins une") private int personnes; public void setNom(String n) { nom = n; } public String getNom() { return nom; } public void setA(String x) { a = x; } public String getA() { return a; } public void setB(String x) { b = x; } public String getB() { return b; } public int getPersonnes() { return personnes; } public void setPersonnes(int p) { personnes = p; } }
// G.java
@RestController
public class G {
    @PostMapping("/visites") public ResponseEntity<String> v(@Valid @RequestBody VisiteDto dto) { return ResponseEntity.status(201).body("Entrez, " + dto.getNom()); }
    @PostMapping("/sans") public ResponseEntity<String> s(@RequestBody VisiteDto dto) { return ResponseEntity.status(201).body("Entrez, " + dto.getNom()); }
}
// Erreurs.java
@RestControllerAdvice
public class Erreurs {
    @ExceptionHandler(MethodArgumentNotValidException.class) @ResponseStatus(HttpStatus.BAD_REQUEST)
    public Map<String, String> v(MethodArgumentNotValidException ex) { Map<String, String> m = new TreeMap<>(); ex.getBindingResult().getFieldErrors().forEach(e -> m.put(e.getField(), e.getDefaultMessage())); return m; }
}
// console
visiter("POST /visites {\"nom\":\"   \",\"a\":\"   \",\"b\":\"   \",\"personnes\":1}", "POST /visites {}", "POST /sans {\"nom\":\"   \"}", "POST /visites {\"nom\":\"Tison\",\"a\":\"x\",\"b\":\"x\",\"personnes\":1}");
===
// P19 validation sans advice, et 500
// pom : web, validation
// VisiteDto.java
public class VisiteDto { @NotBlank(message = "Le nom est obligatoire") private String nom; public void setNom(String n) { nom = n; } public String getNom() { return nom; } }
// Absent.java
public class Absent extends RuntimeException { public Absent(long id) { super("Absent : " + id); } }
// G.java
@RestController
public class G {
    @PostMapping("/visites") public ResponseEntity<String> v(@Valid @RequestBody VisiteDto dto) { return ResponseEntity.status(201).body("Entrez, " + dto.getNom()); }
    @GetMapping("/employes/{id}") public String e(@PathVariable long id) { throw new Absent(id); }
}
// console
visiter("POST /visites {\"nom\":\"   \"}", "GET /employes/7");
System.out.println(demander("GET /employes/7").body()); System.out.println(demander("POST /visites {}").body());
===
// P20 advice
// ErreurDto.java
public record ErreurDto(int status, String message) { }
// Absent.java
public class Absent extends RuntimeException { public Absent(long id) { super("Absent : " + id); } }
// G.java
@RestController
public class G { @GetMapping("/employes/{id}") public String e(@PathVariable long id) { if (id == 7) throw new Absent(id); throw new IllegalStateException("table POTS, colonne SEMIS"); } }
// Erreurs.java
@RestControllerAdvice
public class Erreurs {
    @ExceptionHandler(Absent.class) @ResponseStatus(HttpStatus.NOT_FOUND) public ErreurDto a(Absent ex) { return new ErreurDto(404, ex.getMessage()); }
    @ExceptionHandler(Exception.class) @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR) public ErreurDto i(Exception ex) { return new ErreurDto(500, "Une erreur interne est survenue"); }
}
// console
visiter("GET /employes/7", "GET /employes/8", "GET /rien");
===
// P21 profils
// Sortie.java
@Service
public class Sortie { @Value("${printemps.sortie}") String vers; }
# application.properties
spring.profiles.active=dev
printemps.sortie=nulle part
# application-dev.properties
printemps.sortie=le placard
# application-prod.properties
printemps.sortie=dehors
// console
System.out.println(bean(Sortie.class).vers + " " + String.join(",", contexte.getEnvironment().getActiveProfiles()));
===
// P22 profils, ligne de commande
// Sortie.java
@Service
public class Sortie { @Value("${printemps.sortie}") String vers; @Value("${mot:rien}") String mot; }
# application.properties
spring.profiles.active=dev
printemps.sortie=nulle part
mot=${MOT_DE_PASSE:absent}
# application-dev.properties
printemps.sortie=le placard
# application-prod.properties
printemps.sortie=dehors
// terminal
java -jar bureau.jar --spring.profiles.active=prod
// console
System.out.println(bean(Sortie.class).vers + " " + bean(Sortie.class).mot);
===
// P23 variable d'environnement
// Sortie.java
@Service
public class Sortie { @Value("${printemps.sortie}") String vers; @Value("${mot:rien}") String mot; }
# application.properties
spring.profiles.active=dev
printemps.sortie=nulle part
mot=${MOT_DE_PASSE}
# application-dev.properties
printemps.sortie=le placard
# application-prod.properties
printemps.sortie=dehors
// terminal
MOT_DE_PASSE=perce SPRING_PROFILES_ACTIVE=prod java -jar bureau.jar
// console
System.out.println(bean(Sortie.class).vers + " " + bean(Sortie.class).mot);
===
// P24 variable absente
// Sortie.java
@Service
public class Sortie { @Value("${mot}") String mot; }
# application.properties
mot=${MOT_DE_PASSE}
// console
System.out.println(bean(Sortie.class).mot);
===
// P25 ConfigurationProperties et Profile
// Reglages.java
@Component
@ConfigurationProperties(prefix = "bureau")
public class Reglages { private int maxAverses; public int getMaxAverses() { return maxAverses; } public void setMaxAverses(int m) { maxAverses = m; } }
// Config.java
@Configuration
public class Config { @Bean @Profile("dev") CommandLineRunner repetition() { return args -> System.out.println("on répète"); } @Bean @Profile("prod") CommandLineRunner vrai() { return args -> System.out.println("pour de vrai"); } }
# application.properties
bureau.max-averses=5
spring.profiles.active=prod
// console
System.out.println(bean(Reglages.class).getMaxAverses());
===
// P26 Mockito
// pom : web, test
// Meteo.java
public interface Meteo { String dehors(); }
// Hall.java
public class Hall { private final Meteo meteo; public Hall(Meteo meteo) { this.meteo = meteo; } public String afficher() { return "Dehors : " + meteo.dehors(); } }
// HallTest.java
class HallTest {
    Meteo fausse = mock(Meteo.class);
    Hall hall = new Hall(fausse);
    @Test
    void afficher_ditIlGele() { when(fausse.dehors()).thenReturn("Il gèle"); assertEquals("Dehors : Il gèle", hall.afficher()); }
    @Test
    void afficher_sansReglage() { assertEquals("Dehors : Il gèle", hall.afficher()); }
    @Test
    void leve() { when(fausse.dehors()).thenThrow(new IllegalStateException("x")); assertThrows(IllegalStateException.class, () -> hall.afficher()); }
}
// console
essayer(HallTest.class);
===
// P27 WebMvcTest
// pom : web, test
// Meteo.java
@Service
public class Meteo { public String dehors() { return "vrai"; } }
// Guichet.java
@RestController
public class Guichet { private final Meteo meteo; public Guichet(Meteo meteo) { this.meteo = meteo; } @GetMapping("/meteo") public Map<String, String> m() { return Map.of("dehors", meteo.dehors()); } }
// GuichetTest.java
@WebMvcTest(Guichet.class)
class GuichetTest {
    @Autowired MockMvc mvc;
    @MockitoBean Meteo meteo;
    @Test
    void meteo_repond200() throws Exception { when(meteo.dehors()).thenReturn("Il gèle"); mvc.perform(get("/meteo")).andExpect(status().isOk()).andExpect(jsonPath("$.dehors").value("Il gèle")); }
    @Test
    void neige_repond404() throws Exception { mvc.perform(get("/neige")).andExpect(status().isNotFound()); }
    @Test
    void rate() throws Exception { mvc.perform(get("/neige")).andExpect(status().isOk()); }
}
// console
essayer(GuichetTest.class);
===
// P28 sécurité par défaut
// pom : web, security
// G.java
@RestController
public class G { @GetMapping("/bleus") public String b() { return "bleu"; } }
// console
visiter("GET /bleus", "GET /rien");
===
// P29 sécurité réglée
// pom : web, security
// G.java
@RestController
public class G { @GetMapping("/bleus") public String b() { return "bleu"; } @GetMapping("/direction/porte") public String p() { return "entrez"; } @GetMapping("/moi") public String m(Principal principal) { return "Bonjour, " + principal.getName(); } @PostMapping("/bleus") public String c() { return "fait"; } @PreAuthorize("hasRole('DIRECTION')") @GetMapping("/bleus/secret") public String s() { return "secret"; } }
// SecuriteConfig.java
@Configuration
@EnableMethodSecurity
public class SecuriteConfig {
    @Bean
    SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(HttpMethod.GET, "/bleus/**").permitAll()
                .requestMatchers("/direction/**").hasRole("DIRECTION")
                .anyRequest().authenticated()
            )
            .httpBasic(Customizer.withDefaults())
            .csrf(csrf -> csrf.disable());
        return http.build();
    }
    @Bean PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(4); }
    @Bean UserDetailsService gens(PasswordEncoder e) { return new InMemoryUserDetailsManager(User.withUsername("tison").password(e.encode("feu")).roles("EMPLOYE").build(), User.withUsername("serfouette").password(e.encode("semis")).roles("DIRECTION").build()); }
}
// console
visiter("GET /bleus", "GET /moi", "GET /direction/porte", "POST /bleus", "GET /bleus/secret");
comme("tison", "feu"); visiter("GET /moi", "GET /direction/porte", "POST /bleus", "GET /bleus/secret", "GET /rien");
comme("tison", "froid"); visiter("GET /moi", "GET /bleus");
comme("serfouette", "semis"); visiter("GET /direction/porte", "GET /bleus/secret");
var e = bean(PasswordEncoder.class); String h = e.encode("feu"); System.out.println(e.matches("feu", h) + " " + h.equals(e.encode("feu")) + " " + h.equals("feu") + " " + h.substring(0, 4));
===
// P30 Thymeleaf
// pom : web, thymeleaf
// G.java
@Controller
public class G { @GetMapping("/bocal") public String b(Model model) { model.addAttribute("verbe", "semer"); model.addAttribute("noms", List.of("Véronique", "Narcisse", "<b>x</b>")); model.addAttribute("vide", false); return "bocal"; } @GetMapping("/loin") public String l() { return "redirect:/bocal"; } }
// R.java
@RestController
public class R { @GetMapping("/faux") public String b() { return "bocal"; } }
<!-- bocal.html -->
<p>À <span th:text="${verbe}">terminer</span> avant le 20 mars.</p>
<ul>
  <li th:each="nom : ${noms}" th:text="${nom}">Nom</li>
</ul>
<p th:if="${vide}">Vide</p>
<p th:unless="${vide}">Plein</p>
<a th:href="@{/pots/{id}(id=7)}">x</a> <a th:href="@{/pots/${verbe}}">y</a>
// console
visiter("GET /bocal", "GET /faux", "GET /loin");
===
// P31 formulaire Thymeleaf et validation
// pom : web, thymeleaf, validation
// Avis.java
public class Avis { @NotBlank(message = "Dis quelque chose") private String texte; public String getTexte() { return texte; } public void setTexte(String t) { texte = t; } }
// G.java
@Controller
public class G {
    @GetMapping("/avis") public String f(Model model) { model.addAttribute("avis", new Avis()); return "avis"; }
    @PostMapping("/avis") public String p(@Valid @ModelAttribute("avis") Avis avis, BindingResult erreurs) { if (erreurs.hasErrors()) return "avis"; return "redirect:/avis"; }
}
<!-- avis.html -->
<form th:action="@{/avis}" th:object="${avis}" method="post">
  <input type="text" th:field="*{texte}" />
  <em th:errors="*{texte}"></em>
  <button type="submit">Envoyer</button>
</form>
// console
visiter("GET /avis", "POST /avis texte=", "POST /avis texte=oui");
===
// P32 journal
// Journal.java
@Service
public class Journal {
    private static final Logger log = LoggerFactory.getLogger(Journal.class);
    public void ecrire(int jour) { log.debug("Il fait doux. Je n'ose pas."); log.info("20 mars {} : pas aujourd'hui.", jour); log.warn("Plafond"); log.error("Échec", new RuntimeException("oh")); }
}
# application.properties
logging.level.bureau=DEBUG
logging.pattern.console=%-5level %msg%n
// console
bean(Journal.class).ecrire(1913);
===
// P33 journal par défaut
// Journal.java
@Service
public class Journal { private static final Logger log = LoggerFactory.getLogger(Journal.class); public void ecrire() { log.debug("caché"); log.info("montré"); } }
# application.properties
logging.level.root=INFO
// console
bean(Journal.class).ecrire();
===
// P34 santé
// pom : web, actuator
// console
visiter("GET /actuator/health", "GET /actuator/info", "GET /actuator/metrics", "GET /actuator");
===
// P35 transaction
// pom : data-jpa, h2
// Trou.java
@Entity
public class Trou { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; protected Trou() { } public Trou(String n) { nom = n; } }
// Trous.java
public interface Trous extends JpaRepository<Trou, Long> { }
// Semis.java
@Service
public class Semis {
    private final Trous trous;
    public Semis(Trous trous) { this.trous = trous; }
    @Transactional
    public void tout() { trous.save(new Trou("Véronique")); trous.save(new Trou("Narcisse")); throw new IllegalStateException("il gèle"); }
    public void sans() { trous.save(new Trou("Véronique")); trous.save(new Trou("Narcisse")); throw new IllegalStateException("il gèle"); }
}
// console
try { bean(Semis.class).tout(); } catch (IllegalStateException e) { System.out.println(e.getMessage()); }
System.out.println(bean(Trous.class).count());
try { bean(Semis.class).sans(); } catch (IllegalStateException e) { }
System.out.println(bean(Trous.class).count());
===
// P36 show-sql
// pom : data-jpa, h2
// Trou.java
@Entity
public class Trou { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; protected Trou() { } public Trou(String n) { nom = n; } public void setNom(String n) { nom = n; } }
// Trous.java
public interface Trous extends JpaRepository<Trou, Long> { }
# application.properties
spring.jpa.show-sql=true
// console
Trou t = new Trou("a"); bean(Trous.class).save(t); t.setNom("b"); bean(Trous.class).save(t); bean(Trous.class).findAll(); bean(Trous.class).findById(1L); bean(Trous.class).deleteById(1L);
===
// P37 SpringBootTest
// pom : web, test
// Guichet.java
@RestController
public class Guichet { @GetMapping("/meteo") public String m() { return "doux"; } }
// BureauTest.java
@SpringBootTest
@AutoConfigureMockMvc
class BureauTest { @Autowired MockMvc mvc; @Test void repond() throws Exception { mvc.perform(get("/meteo")).andExpect(status().isOk()); } }
// console
essayer(BureauTest.class);
===
// P38 CommandLineRunner et base nommée
// pom : web, data-jpa, h2
// Trou.java
@Entity
public class Trou { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; protected Trou() { } public Trou(String n) { nom = n; } }
// Trous.java
public interface Trous extends JpaRepository<Trou, Long> { }
// Config.java
@Configuration
public class Config { @Bean CommandLineRunner init(Trous repo) { return args -> { repo.save(new Trou("Véronique")); repo.save(new Trou("Narcisse")); }; } }
# application.properties
spring.datasource.url=jdbc:h2:mem:bureau
spring.jpa.hibernate.ddl-auto=update
// console
System.out.println(bean(Trous.class).count()); tables();
===
// P39 validate sans tables
// pom : data-jpa, h2
// Trou.java
@Entity
public class Trou { @Id private Long id; protected Trou() { } }
# application.properties
spring.jpa.hibernate.ddl-auto=validate
// console
System.out.println("démarré");
