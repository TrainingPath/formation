/* Monte et joue les programmes Spring et Hibernate des jeux, chacun dans une application neuve : le vrai conteneur, le vrai Tomcat, une vraie base H2 ; et le vrai MySQL pour Hibernate seul.
   Argument : un dossier où Maven a écrit, pour chaque brique (web, data-jpa, h2…), la liste de ses bibliothèques : web.txt, data-jpa.txt…
   Entrée et sortie : comme Banc.java, une ligne par programme. Le travail se partage entre plusieurs machines Java.
   « // pom : web, data-jpa, flyway, mysql(maison) » : le vrai MySQL, dans une base à soi, à l'adresse localhost:3306/maison ; ${DB_USER} et ${DB_PASSWORD} sont les bons. Un fichier « // V1__tables.sql » va dans db/migration ;
   « // registre.sql », s'il y en a un, remplit la base avant le démarrage. sql("SELECT …") lit la base ; dits() et combien() disent les ordres partis depuis le dernier appel, abrégés comme dans les leçons, et leur nombre.
   Une ligne « // Guichet.java » (ou « // dehors/Galanthe.java », pour un autre paquet) ouvre un fichier du projet ; de même « # application.properties » et « <!-- etiquette.html --> ».
   Sans dossier, le paquet est « bureau ». Les import et la ligne package sont mis tout seuls ; sans classe principale, il y en a une toute faite.
   « // pom : web, h2 » dit les briques ; un vrai <artifactId> dans « // pom.xml » aussi. Sans rien : web. « // terminal » donne la ligne qui lance l'application, variables d'environnement comprises.
   Une commande mvn dans « // terminal » : un vrai projet, d'après « // pom.xml » et les fichiers écrits en entier, est construit pour de vrai ; la sortie est celle des commandes qui suivent (« ls target/*.jar »).
   « // console » referme : la suite est jouée quand l'application tourne. Elle dispose de visiter("GET /bleus", "POST /plaintes {\"objet\":\"…\"}"), qui affiche ce que reçoit un vrai client, le code d'abord s'il n'est
   pas 200 ; codes(…), qui n'affiche que les codes ; lire(…), le texte sans les balises ; comme("nom", "mot"), qui entre sous ce nom ; bean(X.class), champ(o, "nom"), porte(), et tables(), les tables et leurs colonnes.
   essayer(XTest.class) joue les tests sans lancer l'application, et dit « nom : vert » ; couleur(XTest.class), « vert » ou « rouge » pour l'ensemble. Un démarrage raté rend l'explication de Spring.
   « // pom : hibernate » : Hibernate seul, sur une base MySQL à soi (root, mot de passe dans MYSQL_MDP, « root » sinon), que « // registre.sql » remplit. « // persistence.xml » dit les réglages ; l'unité « maisonPU » a pour base
   « maison ». La console dispose de emf, em et tx, déjà ouverts si le programme ne les crée pas ; de dits(), les ordres partis vers la base depuis le dernier appel, abrégés comme dans les leçons, et de combien(), leur nombre ;
   de lire("SELECT …"), qui prend une autre connexion et voit donc ce que voit le reste du monde ; de jdbc(), une connexion toute nue ; de tables(). */
import java.io.*;
import java.lang.reflect.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.regex.*;
import java.util.stream.*;
import javax.tools.*;

public class BancSpring {
    static final String CONNUES = """
        java.security.Principal java.sql.{PreparedStatement,ResultSet} org.slf4j.{Logger,LoggerFactory} com.fasterxml.jackson.annotation.JsonIgnore
        org.springframework.boot.{SpringApplication,CommandLineRunner,autoconfigure.SpringBootApplication,context.properties.ConfigurationProperties,test.context.SpringBootTest}
        org.springframework.boot.webmvc.test.autoconfigure.{WebMvcTest,AutoConfigureMockMvc} org.springframework.boot.test.autoconfigure.web.servlet.{WebMvcTest,AutoConfigureMockMvc}
        org.springframework.context.{ApplicationContext,ConfigurableApplicationContext} org.springframework.context.annotation.{Bean,Configuration,Primary,Profile}
        org.springframework.stereotype.{Component,Service,Repository,Controller} org.springframework.beans.factory.annotation.{Autowired,Qualifier,Value}
        org.springframework.web.bind.annotation.{RestController,RequestMapping,GetMapping,PostMapping,PutMapping,DeleteMapping,PathVariable,RequestParam,RequestBody,ResponseStatus,RestControllerAdvice,ExceptionHandler,ModelAttribute}
        org.springframework.web.bind.MethodArgumentNotValidException org.springframework.http.{HttpStatus,ResponseEntity,HttpMethod,MediaType} org.springframework.ui.Model org.springframework.validation.BindingResult
        org.springframework.data.jpa.repository.{JpaRepository,Query,EntityGraph,Lock} org.springframework.data.repository.query.Param org.springframework.data.domain.{Sort,Page,PageRequest,Pageable}
        org.springframework.transaction.annotation.Transactional org.springframework.security.access.prepost.PreAuthorize org.springframework.security.web.SecurityFilterChain
        org.springframework.security.config.{Customizer,annotation.web.builders.HttpSecurity,annotation.method.configuration.EnableMethodSecurity}
        org.springframework.security.crypto.{password.PasswordEncoder,bcrypt.BCryptPasswordEncoder} org.springframework.security.core.userdetails.{User,UserDetails,UserDetailsService,UsernameNotFoundException}
        org.springframework.security.provisioning.InMemoryUserDetailsManager org.springframework.test.web.servlet.MockMvc org.springframework.test.context.bean.override.mockito.MockitoBean
        org.springframework.security.test.context.support.WithMockUser org.springframework.security.core.{Authentication,annotation.AuthenticationPrincipal} org.junit.jupiter.api.{Test,BeforeEach,extension.ExtendWith}
        org.mockito.{Mock,InjectMocks,junit.jupiter.MockitoExtension} org.springframework.test.context.{ActiveProfiles,jdbc.Sql} org.springframework.dao.DataIntegrityViolationException
        jakarta.validation.Valid jakarta.validation.constraints.{NotBlank,NotNull,NotEmpty,Size,Min,Max,Email,Positive,PositiveOrZero,Past,Future,Pattern}
        jakarta.persistence.{Entity,Table,Id,GeneratedValue,GenerationType,Column,Enumerated,EnumType,ManyToOne,OneToMany,OneToOne,ManyToMany,JoinColumn,JoinTable,FetchType,CascadeType,Embeddable,Embedded,AttributeOverride,Persistence}
        jakarta.persistence.{LockModeType,EntityNotFoundException,ElementCollection,EntityManager,EntityManagerFactory,EntityTransaction,TypedQuery,NoResultException,NonUniqueResultException,criteria.CriteriaBuilder,criteria.CriteriaQuery,criteria.Root,criteria.Predicate}
        org.hibernate.{LazyInitializationException,SessionFactory,stat.Statistics}""";
    static final String[] STATIQUES = { "org.junit.jupiter.api.Assertions", "org.assertj.core.api.Assertions", "org.springframework.http.MediaType", "org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors", "org.mockito.Mockito", "org.springframework.test.web.servlet.request.MockMvcRequestBuilders", "org.springframework.test.web.servlet.result.MockMvcResultMatchers" };
    static final String REGLAGES = "spring.main.banner-mode=off\nspring.main.register-shutdown-hook=false\nspring.main.log-startup-info=false\nlogging.level.root=off\nlogging.level.org.springframework.boot.diagnostics=error\nlogging.pattern.console=%msg%n\nspring.datasource.hikari.maximum-pool-size=3\nspring.test.mockmvc.print=none\n";

    /* Ce dont dispose « // console ». Compilé avec chaque programme, dans son paquet. */
    static final String OUTILS = """
        public class Console__ {
            public static org.springframework.context.ConfigurableApplicationContext contexte;
            public static volatile String ferme = "";
            public static class Oreille implements org.springframework.context.ApplicationListener<org.springframework.context.ApplicationEvent> {
                public void onApplicationEvent(org.springframework.context.ApplicationEvent e) {
                    if (e instanceof org.springframework.boot.context.event.ApplicationStartedEvent s) contexte = s.getApplicationContext();
                    if (e instanceof org.springframework.context.event.ContextClosedEvent) { var l = new StringJoiner(" < "); for (var x : Thread.currentThread().getStackTrace()) if (!x.getClassName().matches("(java|jdk|org.junit)\\\\..*")) l.add(x.getClassName().replaceAll(".*\\\\.", "") + "." + x.getMethodName() + ":" + x.getLineNumber()); ferme = Thread.currentThread().getName() + " : " + l; }
                }
            }
            static <T> T bean(Class<T> c) { return contexte.getBean(c); }
            static Object champ(Object o, String nom) throws Exception { java.lang.reflect.Field f = o.getClass().getDeclaredField(nom); f.setAccessible(true); return f.get(o); }
            static void porte() { System.out.println(contexte.getEnvironment().getProperty("local.server.port", "aucune porte")); }
            static String qui;
            static void comme(String nom, String mot) { qui = nom == null ? null : "Basic " + Base64.getEncoder().encodeToString((nom + ":" + mot).getBytes(java.nio.charset.StandardCharsets.UTF_8)); }
            static final java.net.http.HttpClient CLIENT = java.net.http.HttpClient.newBuilder().version(java.net.http.HttpClient.Version.HTTP_1_1).cookieHandler(new java.net.CookieManager()).build();
            static java.net.http.HttpResponse<String> demander(String demande) throws Exception {
                String[] d = demande.split(" ", 3);
                String corps = d.length > 2 ? d[2] : "";
                var b = java.net.http.HttpRequest.newBuilder(java.net.URI.create("http://localhost:" + contexte.getEnvironment().getRequiredProperty("local.server.port") + d[1]));
                if (!corps.isEmpty()) b.header("Content-Type", corps.startsWith("{") || corps.startsWith("[") ? "application/json" : "application/x-www-form-urlencoded");
                if (qui != null) b.header("Authorization", qui);
                return CLIENT.send(b.method(d[0], corps.isEmpty() ? java.net.http.HttpRequest.BodyPublishers.noBody() : java.net.http.HttpRequest.BodyPublishers.ofString(corps)).build(),
                    java.net.http.HttpResponse.BodyHandlers.ofString(java.nio.charset.StandardCharsets.UTF_8));
            }
            static void visiter(String... demandes) throws Exception {
                for (String d : demandes) {
                    var r = demander(d);
                    String corps = r.body().lines().map(String::strip).filter(l -> !l.isEmpty()).collect(Collectors.joining("\\n")), vers = r.headers().firstValue("Location").orElse("").replaceFirst("^https?://[^/]+", "");
                    if (corps.contains("\\"timestamp\\"") || corps.startsWith("<!doctype html><html lang=")) corps = "";
                    System.out.println(!vers.isEmpty() && r.statusCode() / 100 == 3 ? "→ " + vers : r.statusCode() == 200 && !corps.isEmpty() ? corps : (r.statusCode() + " " + corps).strip());
                }
            }
            static void codes(String... demandes) throws Exception { for (String d : demandes) System.out.println(demander(d).statusCode()); }
            static void lire(String... demandes) throws Exception { for (String d : demandes) System.out.println(demander(d).body().replaceAll("<[^>]*>", "").lines().map(String::strip).filter(l -> !l.isEmpty()).collect(Collectors.joining("\\n"))); }
            static void tables() throws Exception {
                try (var c = bean(javax.sql.DataSource.class).getConnection(); var r = c.createStatement().executeQuery("SELECT table_name, column_name FROM information_schema.columns WHERE table_schema IN ('PUBLIC', DATABASE()) AND table_name <> 'flyway_schema_history' ORDER BY table_name, ordinal_position")) {
                    var t = new LinkedHashMap<String, List<String>>();
                    while (r.next()) t.computeIfAbsent(r.getString(1), x -> new ArrayList<>()).add(r.getString(2));
                    t.forEach((n, l) -> System.out.println(n + " : " + String.join(", ", l)));
                }
            }
            static void sql(String... ordres) throws Exception {
                try (var c = bean(javax.sql.DataSource.class).getConnection(); var s = c.createStatement()) {
                    for (String o : ordres) if (s.execute(o)) try (var r = s.getResultSet()) {
                        for (int n = r.getMetaData().getColumnCount(); r.next(); ) { var l = new StringJoiner(" | "); for (int i = 1; i <= n; i++) l.add(String.valueOf(r.getString(i))); System.out.println(l); }
                    }
                }
            }
            /*ORDRES*/ /*TESTS*/
            public static void jouer() throws Exception { /*VIDER*/ """;
    static final String TESTS = """
            static void essayer(Class<?>... classes) { jouer(classes).forEach((n, r) -> System.out.println(n + " : " + r)); }
            public static String raisons = "", manque;                                            /* pourquoi un test est rouge ; et ce qui a empêché un test de commencer : celui-là n'est pas « rouge », le banc s'arrête */
            static void couleur(Class<?>... classes) { manque = null; var vus = jouer(classes).values(); if (manque != null) throw new IllegalStateException(manque.contains("is not active") ? "FERMÉ PAR " + ferme + " | " + raisons : manque); System.out.println(vus.stream().allMatch("vert"::equals) ? "vert" : "rouge"); }
            static Map<String, String> jouer(Class<?>... classes) {
                var demande = org.junit.platform.launcher.core.LauncherDiscoveryRequestBuilder.request().selectors(Arrays.stream(classes).map(org.junit.platform.engine.discovery.DiscoverySelectors::selectClass).toList()).build();
                var vus = new TreeMap<String, String>();
                org.junit.platform.launcher.core.LauncherFactory.create().execute(demande, new org.junit.platform.launcher.TestExecutionListener() {
                    public void executionFinished(org.junit.platform.launcher.TestIdentifier t, org.junit.platform.engine.TestExecutionResult r) {
                        boolean vert = r.getStatus() == org.junit.platform.engine.TestExecutionResult.Status.SUCCESSFUL;
                        if (!vert) {
                            var l = new StringJoiner(" / ");
                            for (Throwable x = r.getThrowable().orElse(null); x != null; x = x.getCause()) l.add(x.getClass().getSimpleName() + " : " + String.valueOf(x.getMessage()).strip().lines().findFirst().orElse(""));
                            raisons += l + " ; "; if (!t.isTest() || l.toString().startsWith("IllegalStateException : Failed to load ApplicationContext")) manque = l.toString();
                        }
                        if (t.isTest() || !vert) vus.put(t.getDisplayName().replace("()", ""), vert ? "vert" : "rouge, " + r.getThrowable().map(e -> { while (e.getCause() != null) e = e.getCause(); return String.valueOf(e.getMessage()).lines().findFirst().orElse(""); }).orElse(""));
                    }
                });
                return vus;
            }""";

    static final String ORDRES = """
            static final List<String> PARTIS = Collections.synchronizedList(new ArrayList<>());
            public static class Compteur implements org.hibernate.resource.jdbc.spi.StatementInspector { public String inspect(String sql) { PARTIS.add(sql); return sql; } }
            static String abrege(String s) {
                s = s.strip().replaceAll("\\\\s+", " ").replaceAll("\\\\b[a-z]+\\\\d+_\\\\d+\\\\.", "").replaceAll(" [a-z]+\\\\d+_\\\\d+\\\\b", "");
                int f = s.indexOf(" from ");
                if (s.startsWith("select ") && s.substring(0, f).split(",").length > 2) s = (s.startsWith("select distinct ") ? "select distinct …" : "select …") + s.substring(f);
                return java.util.regex.Pattern.compile("\\\\b(select|distinct|from|where|and|or|order by|group by|having|limit|offset|left join|join|on|insert into|values|update|set|delete|is null|like|asc|desc)\\\\b").matcher(s).replaceAll(r -> r.group().toUpperCase());
            }
            static void dits() { PARTIS.forEach(s -> System.out.println(abrege(s))); PARTIS.clear(); }
            static void combien() { System.out.println(PARTIS.size()); PARTIS.clear(); }
            """;

    static final String HIBERNATE = """
        public class Console__ {
            public static EntityManagerFactory emf; static EntityManager em; static EntityTransaction tx;
            /*ORDRES*/
            static java.sql.Connection jdbc() throws Exception { return java.sql.DriverManager.getConnection("/*BASE*/", "root", "/*MOT*/"); }
            static void lire(String sql) throws Exception {
                try (var c = jdbc(); var r = c.createStatement().executeQuery(sql)) {
                    for (int n = r.getMetaData().getColumnCount(); r.next(); ) { var l = new StringJoiner(" | "); for (int i = 1; i <= n; i++) l.add(String.valueOf(r.getString(i))); System.out.println(l); }
                }
            }
            static void tables() throws Exception { lire("SELECT CONCAT(table_name, ' : ', GROUP_CONCAT(column_name ORDER BY ordinal_position SEPARATOR ', ')) FROM information_schema.columns WHERE table_schema = DATABASE() GROUP BY table_name ORDER BY table_name"); }
            public static void jouer() throws Exception { /*OUVRIR*/ """;

    /* La base MySQL d'un programme : créée pour lui, effacée après lui, même s'il laisse une transaction ouverte. */
    static final String MOT = System.getenv().getOrDefault("MYSQL_MDP", "root");
    static final String CAVE = "jdbc:mysql://localhost:3306/", OPTIONS = "?sslMode=DISABLED&allowPublicKeyRetrieval=true&allowMultiQueries=true&sessionVariables=innodb_lock_wait_timeout=3";
    static java.sql.Connection cave; static int numero;
    static String creer(Bibliotheque b, String registre) throws Exception {
        if (cave == null) { Properties p = new Properties(); p.put("user", "root"); p.put("password", MOT); cave = ((java.sql.Driver) b.chargeur.loadClass("com.mysql.cj.jdbc.Driver").getConstructor().newInstance()).connect(CAVE + OPTIONS, p); }
        String base = "jeu_" + ProcessHandle.current().pid() + "_" + ++numero;
        try (var s = cave.createStatement()) { s.execute("CREATE DATABASE " + base + "; USE " + base + ";" + registre); while (s.getMoreResults() || s.getUpdateCount() != -1); }
        return base;
    }
    static void effacer(String base) throws Exception {
        List<String> restent = new ArrayList<>();
        try (var s = cave.createStatement()) { s.execute("USE mysql"); }                       // sortir d'abord : on ferme la porte de tous ceux qui sont encore dedans
        try (var s = cave.createStatement(); var r = s.executeQuery("SHOW PROCESSLIST")) { while (r.next()) if (base.equals(r.getString("db"))) restent.add(r.getString("Id")); }
        try (var s = cave.createStatement()) { for (String n : restent) try { s.execute("KILL " + n); } catch (java.sql.SQLException e) { } s.execute("DROP DATABASE " + base); }
    }
    static final Pattern UNITE = Pattern.compile("persistence-unit\\s+name=\"((\\w+?)(?:PU)?)\"");
    static String persistance(String t, String base, String classes) {
        Matcher m = UNITE.matcher(t);
        if (m.find()) t = t.replace("localhost:3306/" + m.group(2) + "\"", "localhost:3306/" + base + OPTIONS.replace("&", "&amp;") + "\"");
        t = t.replace("value=\"secret\"", "value=\"" + MOT + "\"").replaceFirst("<properties>", classes + "<properties><property name=\"hibernate.session_factory.statement_inspector\" value=\"bureau.Console__\\$Compteur\"/>");
        return t.contains("<persistence ") ? t : "<persistence xmlns=\"https://jakarta.ee/xml/ns/persistence\" version=\"3.2\">" + t + "</persistence>";
    }

    static final Base64.Encoder COUDRE = Base64.getEncoder();
    static String lire(String s) { return new String(Base64.getDecoder().decode(s), StandardCharsets.UTF_8); }
    static String ecrire(String s) { return COUDRE.encodeToString(s.getBytes(StandardCharsets.UTF_8)); }
    static final Pattern FICHIER = Pattern.compile("^(?://|#|--|<!--) (?:(console|terminal)|((?:[\\w-]+/)*[\\w-]+\\.(?:java|properties|yml|html|xml|sql)))(?: -->)?$"), POM = Pattern.compile("^// pom : (.+)$"),
        TYPE = Pattern.compile("(?m)^\\s*(?:@\\w+(?:\\([^)]*\\))?\\s+)*(?:(?:public|final|abstract|sealed)\\s+)*(?:class|interface|enum|record)\\s+(\\w+)");
    static class Morceau { final StringBuilder texte = new StringBuilder(); int debut; }

    static class Source extends SimpleJavaFileObject {
        final String texte, nom;
        Source(String nom, String texte) { super(URI.create("memoire:///" + nom), Kind.SOURCE); this.texte = texte; this.nom = nom; }
        @Override public CharSequence getCharContent(boolean x) { return texte; }
    }
    static class Bornee extends ByteArrayOutputStream {
        @Override public synchronized void write(byte[] b, int d, int n) { if (count > 60_000) throw new Error("sans fin"); super.write(b, d, n); }
    }

    static Path briques;
    record Bibliotheque(URLClassLoader chargeur, StandardJavaFileManager classeur) { }
    static final Map<Set<String>, Bibliotheque> BIBLIOTHEQUES = new HashMap<>();
    static Bibliotheque bibliotheque(JavaCompiler javac, Set<String> noms) throws IOException {
        if (BIBLIOTHEQUES.containsKey(noms)) return BIBLIOTHEQUES.get(noms);
        Set<Path> l = new LinkedHashSet<>();
        for (String n : noms) {
            Path f = briques.resolve(n + ".txt");
            if (!Files.exists(f)) throw new IOException("Could not find artifact org.springframework.boot:spring-boot-starter-" + n);
            for (String c : Files.readString(f).strip().split(File.pathSeparator)) l.add(Path.of(c));
        }
        List<URL> u = new ArrayList<>();
        for (Path c : l) u.add(c.toUri().toURL());
        StandardJavaFileManager classeur = javac.getStandardFileManager(null, null, StandardCharsets.UTF_8);
        classeur.setLocationFromPaths(StandardLocation.CLASS_PATH, l);
        Bibliotheque b = new Bibliotheque(new URLClassLoader(u.toArray(URL[]::new), ClassLoader.getPlatformClassLoader()), classeur);
        Path muet = Files.createTempFile("muet", ".xml");                                      // avant que Spring Boot ne règle le journal, il se tait
        Files.writeString(muet, "<configuration><root level=\"OFF\"/></configuration>");
        System.setProperty("logback.configurationFile", muet.toString());
        try { b.chargeur.loadClass("org.slf4j.LoggerFactory").getMethod("getILoggerFactory").invoke(null); } catch (ReflectiveOperationException e) { }
        System.clearProperty("logback.configurationFile"); Files.delete(muet);
        try { b.chargeur.loadClass("org.apache.catalina.webresources.TomcatURLStreamHandlerFactory").getMethod("disable").invoke(null); } catch (ReflectiveOperationException e) { }      // Java n'en accepte qu'une, et chaque jeu de briques a son Tomcat
        BIBLIOTHEQUES.put(noms, b);
        return b;
    }

    static List<String> connues() {
        List<String> l = new ArrayList<>();
        for (String g : CONNUES.strip().split("\\s+")) { Matcher m = Pattern.compile("(.*)\\{(.*)}").matcher(g); if (m.matches()) for (String x : m.group(2).split(",")) l.add(m.group(1) + x); else l.add(g); }
        return l;
    }

    static String essayer(JavaCompiler javac, String texte) throws Exception {
        Map<String, Morceau> fichiers = new LinkedHashMap<>();
        Morceau ici = fichiers.computeIfAbsent("console", x -> new Morceau());
        Set<String> noms = new TreeSet<>();
        String[] lignes = texte.split("\n", -1);
        for (int i = 0; i < lignes.length; i++) {
            Matcher m = FICHIER.matcher(lignes[i]), p = POM.matcher(lignes[i]);
            if (p.matches()) noms.addAll(List.of(p.group(1).split(", *")));
            else if (m.matches()) {
                ici = fichiers.computeIfAbsent(m.group(1) != null ? m.group(1) : m.group(2), x -> new Morceau());
                if (ici.texte.isEmpty()) ici.debut = i + 1;
                else ici.texte.append("\n".repeat(i + 1 - ici.debut - (int) ici.texte.chars().filter(c -> c == '\n').count()));      // rouvert plus loin : ses lignes gardent leur numéro
            } else { if (ici.texte.isEmpty() && ici.debut == 0) ici.debut = i; ici.texte.append(lignes[i]).append('\n'); }
        }
        Morceau pom = fichiers.remove("pom.xml"), console = fichiers.remove("console"), terminal = fichiers.remove("terminal");
        if (terminal != null && terminal.texte.indexOf("mvn") >= 0) return construire(pom.texte.toString(), fichiers, terminal.texte.toString());
        if (pom != null) { Matcher m = Pattern.compile("<artifactId>(?:spring-boot-starter-)?([^<]*)</artifactId>").matcher(pom.texte); while (m.find()) noms.add(m.group(1)); }
        if (noms.isEmpty()) noms.add("web");
        boolean spring = !noms.contains("hibernate");
        if (spring) noms.add("base");
        String cave = null;                                                                  // « mysql(maison) » : Spring Boot sur le vrai MySQL, dans une base à soi
        for (String n : List.copyOf(noms)) if (n.startsWith("mysql(")) { cave = n.substring(6, n.length() - 1); noms.remove(n); noms.add("mysql"); }
        Bibliotheque b;
        try { b = bibliotheque(javac, noms); } catch (IOException e) { return "0 ? ? " + ecrire(e.getMessage()) + "?"; }
        URLClassLoader bibli = b.chargeur;

        /* Chaque fichier Java reçoit son paquet et les import des noms qu'il emploie, sur sa première ligne : les numéros de ligne restent justes. */
        Path dossier = Files.createTempDirectory("spring-");
        Morceau registre = fichiers.remove("registre.sql");
        String base = "";
        try {
            if (!spring || cave != null) base = creer(b, registre == null ? "" : registre.texte.toString());
            Map<String, String> siens = new LinkedHashMap<>();                                // nom de classe → paquet
            boolean depart = false;
            StringBuilder classes = new StringBuilder();                                     // depuis la version 7, hibernate-core ne cherche plus les entités tout seul : on les lui dit
            for (var f : fichiers.entrySet()) if (f.getKey().endsWith(".java")) {
                Matcher t = TYPE.matcher(f.getValue().texte);
                while (t.find()) { siens.put(t.group(1), f.getKey().contains("/") ? f.getKey().substring(0, f.getKey().lastIndexOf('/')).replace('/', '.') : "bureau"); if (t.group().matches("(?s).*@(Entity|Embeddable)\\b.*")) classes.append("<class>").append(siens.get(t.group(1))).append('.').append(t.group(1)).append("</class>"); }
                depart |= f.getValue().texte.toString().contains(" main(");
            }
            if (!depart && spring) { Morceau m = new Morceau(); m.texte.append("@SpringBootApplication public class Application__ { public static void main(String[] args) { SpringApplication.run(Application__.class, args); } }"); fichiers.put("Application__.java", m); }
            Morceau outils = new Morceau();
            Matcher unite = UNITE.matcher(fichiers.containsKey("persistence.xml") ? fichiers.get("persistence.xml").texte : "");
            outils.texte.append((spring ? OUTILS.replace("/*TESTS*/", noms.contains("test") ? TESTS : "").replace("/*VIDER*/", noms.contains("data-jpa") ? "PARTIS.clear();" : "") : HIBERNATE.replace("/*BASE*/", CAVE + base + OPTIONS).replace("/*MOT*/", MOT).replace("/*OUVRIR*/", console.texte.indexOf("createEntityManagerFactory") >= 0 || !unite.find() ? ""
                : "emf = Persistence.createEntityManagerFactory(\"" + unite.group(1) + "\"); em = emf.createEntityManager(); tx = em.getTransaction(); PARTIS.clear();")).replace("/*ORDRES*/", noms.contains("data-jpa") || !spring ? ORDRES : "").replace("\n", " ")).append(console.texte).append("\n}}");
            outils.debut = console.debut;
            fichiers.put("Console__.java", outils);
            List<Source> sources = new ArrayList<>();
            StringBuilder reglages = new StringBuilder(REGLAGES);
            boolean vraiePorte = Pattern.compile("8080|\\bporte\\(").matcher(texte).find();
            if (!vraiePorte) reglages.append("server.port=0\n");
            if (noms.contains("data-jpa")) reglages.append("spring.jpa.properties.hibernate.session_factory.statement_inspector=bureau.Console__$Compteur\n");
            if (cave != null) reglages.append("DB_USER=root\nDB_PASSWORD=" + MOT + "\n");
            if (spring) fichiers.putIfAbsent("application.properties", new Morceau());
            for (var f : fichiers.entrySet()) {
                String nom = f.getKey(), t = f.getValue().texte.toString();
                if (!nom.endsWith(".java")) {
                    Path p = dossier.resolve(nom.endsWith(".html") && !nom.contains("/") ? "templates/" + nom : nom.endsWith(".xml") ? "META-INF/" + nom : nom.matches("\\w*__?\\w+\\.sql") ? "db/migration/" + nom : nom);
                    String x = cave == null || !nom.endsWith(".properties") ? t : t.replaceAll("jdbc:mysql://(localhost|db-prod):3306/" + cave + "(?=\\s|$)", Matcher.quoteReplacement(CAVE + base + OPTIONS));
                    Files.createDirectories(p.getParent());
                    Files.writeString(p, nom.equals("application.properties") ? reglages + x : nom.equals("persistence.xml") ? persistance(t, base, classes.toString()) : x);
                    continue;
                }
                String paquet = nom.contains("/") ? nom.substring(0, nom.lastIndexOf('/')).replace('/', '.') : "bureau";
                StringBuilder tete = new StringBuilder("package " + paquet + "; import java.util.*; import java.util.function.*; import java.util.stream.*; import java.time.*; import java.math.*; ");
                Set<String> mis = new HashSet<>(siens.keySet());
                Matcher deja = Pattern.compile("(?m)^\\s*import\\s+[\\w.]+\\.(\\w+);").matcher(t);
                while (deja.find()) mis.add(deja.group(1));
                for (String c : connues()) {
                    String simple = c.substring(c.lastIndexOf('.') + 1);
                    if (!mis.contains(simple) && Pattern.compile("\\b" + simple + "\\b").matcher(t).find() && bibli.getResource(c.replace('.', '/') + ".class") != null) { tete.append("import ").append(c).append("; "); mis.add(simple); }
                }
                siens.forEach((c, p) -> { if (!p.equals(paquet) && Pattern.compile("\\b" + c + "\\b").matcher(t).find()) tete.append("import ").append(p).append('.').append(c).append("; "); });
                if (nom.endsWith("Test.java") || nom.endsWith("IT.java")) for (String s : STATIQUES) if (bibli.getResource(s.replace('.', '/') + ".class") != null) tete.append("import static ").append(s).append(".*; ");
                sources.add(new Source(nom, t.startsWith("package ") ? t.replaceFirst(";", ";" + Matcher.quoteReplacement(tete.substring(tete.indexOf(";") + 1))) : tete + t));
            }
            boolean tests = Pattern.compile("\\b(essayer|couleur)\\(").matcher(console.texte).find();
            if (spring) { Files.createDirectories(dossier.resolve("META-INF")); Files.writeString(dossier.resolve("META-INF/spring.factories"), "org.springframework.context.ApplicationListener=bureau.Console__$Oreille\n"); }

            DiagnosticCollector<JavaFileObject> avis = new DiagnosticCollector<>();
            b.classeur.setLocationFromPaths(StandardLocation.CLASS_OUTPUT, List.of(dossier));
            if (!javac.getTask(null, b.classeur, avis, List.of("-Xlint:none", "-proc:none", "-parameters"), null, sources).call()) {
                Diagnostic<? extends JavaFileObject> e = avis.getDiagnostics().stream().filter(d -> d.getKind() == Diagnostic.Kind.ERROR).findFirst().get();
                Morceau m = e.getSource() instanceof Source s ? fichiers.get(s.nom) : null;
                return (m == null ? 1 : m.debut + e.getLineNumber()) + " " + ecrire(e.getMessage(Locale.ENGLISH)) + " ? ?";
            }
            try (URLClassLoader chargeur = new URLClassLoader(new URL[] { dossier.toUri().toURL() }, bibli); var verrou = vraiePorte ? new RandomAccessFile(new File(System.getProperty("java.io.tmpdir"), "formation-porte-8080"), "rw") : null) {
                if (verrou != null) verrou.getChannel().lock();
                return jouer(chargeur, siens, spring, tests, terminal == null ? "" : uneLigne(terminal.texte.toString()).strip());
            }
        } finally {
            if (!base.isEmpty()) effacer(base);
            try (Stream<Path> l = Files.walk(dossier)) { l.sorted(Comparator.reverseOrder()).forEach(p -> p.toFile().delete()); }
        }
    }

    /* « mvn … » dans le terminal : un vrai projet Maven, avec ses fichiers à leur place, écrits comme dans la vie, import compris. La sortie est celle des autres commandes. */
    static String construire(String pom, Map<String, Morceau> fichiers, String terminal) throws Exception {
        Path projet = Files.createTempDirectory("maven-");
        try {
            Files.writeString(projet.resolve("pom.xml"), pom);
            for (var f : fichiers.entrySet()) if (!f.getKey().equals("console")) {
                Path p = projet.resolve((f.getKey().endsWith("Test.java") ? "src/test/java/" : f.getKey().endsWith(".java") ? "src/main/java/" : "src/main/resources/") + f.getKey());
                Files.createDirectories(p.getParent()); Files.writeString(p, f.getValue().texte.toString());
            }
            ProcessBuilder b = new ProcessBuilder("bash", "-e", "-c", "mvn() { command mvn -B -q \"$@\" > maven.log || { grep -m1 ERROR maven.log >&2; return 1; }; }\n" + terminal.replace("./mvnw ", "mvn ")).directory(projet.toFile());
            Process p = b.start();
            CompletableFuture<String> bruit = CompletableFuture.supplyAsync(() -> { try { return new String(p.getErrorStream().readAllBytes(), StandardCharsets.UTF_8); } catch (IOException e) { return ""; } });
            CompletableFuture<String> dit = CompletableFuture.supplyAsync(() -> { try { return new String(p.getInputStream().readAllBytes(), StandardCharsets.UTF_8); } catch (IOException e) { return ""; } });
            if (!p.waitFor(150, TimeUnit.SECONDS)) { p.descendants().forEach(ProcessHandle::destroyForcibly); p.destroyForcibly(); return "0 ? ? " + ecrire("sans fin") + "?"; }
            return "0 ? " + ecrire(dit.get()) + "? " + ecrire(p.exitValue() == 0 ? "" : (bruit.get().strip() + " code " + p.exitValue()).strip()) + "?";
        } finally { try (Stream<Path> l = Files.walk(projet)) { l.sorted(Comparator.reverseOrder()).forEach(x -> x.toFile().delete()); } }
    }

    static String uneLigne(String t) { return t.replaceAll("(?m)^export (\\w+=\\S+)\\n", "$1 "); }                   // « export X=1 », puis la commande : le même effet que « X=1 commande »

    static String jouer(ClassLoader chargeur, Map<String, String> siens, boolean spring, boolean tests, String terminal) throws Exception {
        Method depart = null;
        for (var c : siens.entrySet()) try { for (Method x : chargeur.loadClass(c.getValue() + "." + c.getKey()).getDeclaredMethods()) if (x.getName().equals("main") && Modifier.isStatic(x.getModifiers())) depart = x; } catch (ClassNotFoundException e) { }      // une classe dans une autre
        if (depart == null && spring) depart = chargeur.loadClass("bureau.Application__").getMethod("main", String[].class);
        if (depart != null) depart.setAccessible(true);
        Matcher commande = Pattern.compile("^(?:\\w+=\\S+ )*(?:java -jar \\S+\\.jar|\\./mvnw spring-boot:run|)( .*)?$").matcher(terminal);
        if (!commande.matches()) return "0 ? ? " + ecrire("commande inconnue : " + terminal) + "?";
        String[] args = commande.group(1) == null || commande.group(1).isBlank() ? new String[0] : commande.group(1).strip().split("\\s+");
        PrintStream avant = System.out;
        Bornee ecran = new Bornee();
        System.setOut(new PrintStream(ecran, true, StandardCharsets.UTF_8));
        Method lancer = depart;
        Class<?> outils = chargeur.loadClass("bureau.Console__");
        String[] fin = { "sans fin" };
        Thread t = new Thread(() -> {
            try {
                if (!tests && lancer != null) lancer.invoke(null, (Object) args);
                outils.getMethod("jouer").invoke(null);
                fin[0] = "";
            } catch (InvocationTargetException e) { Throwable x = e.getCause(); while (x.getCause() != null && x.getCause() != x) x = x.getCause(); fin[0] = String.valueOf(x.getMessage() == null ? x : x.getClass().getSimpleName() + " : " + x.getMessage()); }
            catch (Throwable e) { fin[0] = String.valueOf(e); }
        });
        t.setContextClassLoader(chargeur); t.setDaemon(true); t.start(); t.join(120_000);                               // Docker et Maven travaillent parfois en même temps
        String arret = fin[0];                                                                  // avant la fermeture, qui ferait tomber un programme encore en route
        String dit = ecran.toString(StandardCharsets.UTF_8);                                    // avant la fermeture, qui parle aussi
        Object c = outils.getField(spring ? "contexte" : "emf").get(null);
        if (c != null) try { ((AutoCloseable) c).close(); } catch (Exception e) { }
        System.setOut(avant);
        Matcher rate = Pattern.compile("\\n\\*+\\nAPPLICATION FAILED TO START\\n\\*+\\n\\nDescription:\\n\\n(.*?)\\n+Action:.*", Pattern.DOTALL).matcher(dit);
        if (rate.find()) { arret = rate.group(1).strip().replaceAll("\\s*\\n\\s*", " "); dit = dit.substring(0, rate.start()); }
        return "0 " + ecrire(tests ? (String) outils.getField("raisons").get(null) : "") + "? " + ecrire(dit) + "? " + ecrire(arret) + "?";
    }

    static void enfant() throws Exception {
        JavaCompiler javac = ToolProvider.getSystemJavaCompiler();
        BufferedReader entree = new BufferedReader(new InputStreamReader(System.in));
        System.setErr(new PrintStream(OutputStream.nullOutputStream()));
        for (String l; (l = entree.readLine()) != null; ) {
            String rendu;
            try { rendu = essayer(javac, lire(l.split(" ")[0])); } catch (Throwable e) { Throwable x = e; while (x.getCause() != null) x = x.getCause(); rendu = "0 ? ? " + ecrire("le banc : " + e + " / " + x) + "?"; }
            System.out.println(rendu);
        }
        System.exit(0);
    }

    public static void main(String[] args) throws Exception {
        Locale.setDefault(Locale.forLanguageTag("fr-BE"));
        briques = Path.of(args[0]);
        if (args.length > 2) { enfant(); return; }
        List<String> travaux = new BufferedReader(new InputStreamReader(System.in)).lines().toList();
        String[] rendus = new String[travaux.size()];
        Map<Map<String, String>, Queue<Integer>> files = new LinkedHashMap<>();               // une variable d'environnement se règle avant de lancer Java : ces programmes-là ont leur machine à eux
        for (int i = 0; i < rendus.length; i++) {
            Map<String, String> env = new TreeMap<>();
            Matcher m = Pattern.compile("(?m)^// terminal\\n((?:\\w+=\\S+ )+)").matcher(uneLigne(lire(travaux.get(i).split(" ")[0])));
            if (m.find()) for (String v : m.group(1).strip().split(" ")) env.put(v.split("=", 2)[0], v.split("=", 2)[1]);
            files.computeIfAbsent(env, x -> new ConcurrentLinkedQueue<>()).add(i);
        }
        List<Callable<Void>> equipe = new ArrayList<>();
        int coeurs = Runtime.getRuntime().availableProcessors();
        // « pause=never » : entre deux tests, Spring voudrait endormir l'application du programme d'avant, que le banc a déjà fermée ; de temps en temps, c'est le test suivant qui tombait
        files.forEach((env, file) -> { for (int k = 0; k < (env.isEmpty() ? Math.min(coeurs, file.size()) : 1); k++) equipe.add(() -> {
            ProcessBuilder b = new ProcessBuilder(Path.of(System.getProperty("java.home"), "bin", "java").toString(), "-Xmx1g", "-XX:+EnableDynamicAgentLoading", "-Xshare:auto", "-Dspring.test.context.cache.pause=never", args[1], args[0], args[1], "enfant").redirectError(ProcessBuilder.Redirect.DISCARD);
            b.environment().putAll(env);
            Process p = b.start();
            try (BufferedWriter vers = p.outputWriter(); BufferedReader de = p.inputReader()) {
                for (Integer i; (i = file.poll()) != null; ) { vers.write(travaux.get(i)); vers.newLine(); vers.flush(); rendus[i] = de.readLine(); }
            }
            return null;
        }); });
        ExecutorService salle = Executors.newFixedThreadPool(coeurs);
        for (Future<Void> f : salle.invokeAll(equipe)) f.get();
        for (String r : rendus) System.out.println(r == null ? "0 ? ? " + ecrire("la machine Java s'est arrêtée") + "?" : r);
        System.exit(0);
    }
}
