/* Leçon 20 — « Le Bureau du printemps », épisode 20 : le projet assemblé, données, métier, web, sécurité ; 409, 403, requête dérivée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "La nuit des petits feux",
  decor: "bureau-semis",
  decorFin: "bureau-feux",
  avant: "Trois cent onze graines ont voté : ce soir, on sort. Tout le monde, ou personne.",
  debut: "Vingt heures. La porte est grande ouverte. Au-dessus de la colline, il y a un pré, et au-dessus du pré, un ciel que personne n'avait imaginé si haut. Ils sortent pieds nus, en se tenant la main. Toute la vallée est là, avec des bêches et des lanternes.",
  but: "Sème tout le monde, et tiens jusqu'au matin.",
  etapes: [
    {
      type: "ordonner",
      recit: "« On creuse partout ! » crie Tison. « Non », dit Maître Serfouette, et sa voix ne tremble plus. « D'abord la terre. Ensuite la règle. La porte en dernier. Une fois, à la main, avec des <code>new</code>, pour bien comprendre. »",
      demande: "Dans quel ordre construire les étages, puis semer Véronique ?",
      morceaux: ["TrouRepository trous = new TrouRepository();", "PreService service = new PreService(trous);", "GuichetPre guichet = new GuichetPre(service);", "guichet.semer(\"Véronique\");"],
      preuve: { lang: "spring", dans: ["// Etages.java", "class TrouRepository { void ranger(String nom) { System.out.println(nom + \" est dans la terre.\"); } }", "class PreService { private final TrouRepository trous; PreService(TrouRepository t) { trous = t; } void semer(String nom) { trous.ranger(nom); } }", "class GuichetPre { private final PreService service; GuichetPre(PreService s) { service = s; } void semer(String nom) { service.semer(nom); } }", "// console", "@"], sortie: "Véronique est dans la terre." },
      indices: [
        "Chaque étage a besoin de celui d'en dessous pour naître.",
        "Qui n'a besoin de personne ? Il vient en premier.",
        "Les données, le métier, le web. Et enfin, on s'en sert."
      ],
      reussite: "Véronique y va la première. Elle pose ses pieds dans la terre. Elle ferme les yeux. « <em>Oh</em> », dit-elle. C'est tout. Mais derrière elle, toute la file se met à avancer plus vite.",
      trouve: "Données, métier, web : on construit dans ce sens. D'habitude, Spring trouve cet ordre tout seul."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Vingt et une heures. Dans le noir, Narcisse et Hyacinthe visent le même trou. Le 40. <em>Encore.</em> Une graine par trou : c'est la règle, et la règle est à l'atelier.",
      demande: "Ils envoient chacun <code>POST /trous/40</code>. Le guichet répond 201, ou 409 si l'exception est levée. Quels codes, dans l'ordre ?",
      montre: ["// PreService.java", "@Service", "public class PreService {", "    private final TrouRepository trous;", "    public PreService(TrouRepository t) { trous = t; }", "", "    @Transactional", "    public void semer(Long numero) {", "        Trou trou = trous.findById(numero).orElseThrow();", "        if (!trou.isLibre()) throw new TrouDejaPrisException();", "        trou.setLibre(false);", "    }", "}"],
      reponses: ["201\n409"],
      faux: [
        { t: "201\n201", non: "Après le premier, <code>libre</code> est passé à faux. Le second trouve la place prise." },
        { t: "409\n201", non: "Au départ, le trou est libre. Le premier arrivé passe." },
        { t: "409\n409", non: "Au départ, le trou est libre. Quelqu'un a bien le droit d'y entrer." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, data-jpa, h2", "// Trou.java", "@Entity public class Trou { @Id private Long numero; private boolean libre = true; protected Trou() { } public Trou(Long n) { numero = n; } public boolean isLibre() { return libre; } public void setLibre(boolean l) { libre = l; } }", "// TrouRepository.java", "public interface TrouRepository extends JpaRepository<Trou, Long> { }", "// TrouDejaPrisException.java", "public class TrouDejaPrisException extends RuntimeException { }", "// Reponses.java", "@RestControllerAdvice public class Reponses { @ExceptionHandler(TrouDejaPrisException.class) @ResponseStatus(HttpStatus.CONFLICT) public String pris() { return \"Pris.\"; } }", "// GuichetPre.java", "@RestController public class GuichetPre { private final PreService service; public GuichetPre(PreService s) { service = s; } @PostMapping(\"/trous/{numero}\") public ResponseEntity<Void> semer(@PathVariable Long numero) { service.semer(numero); return ResponseEntity.status(201).build(); } }", "@", "// console", "bean(TrouRepository.class).save(new Trou(40L));", "codes(\"POST /trous/40\", \"POST /trous/40\");"] },
      indices: [
        "Au départ, le trou 40 est libre.",
        "Que devient <code>libre</code> après le premier passage ?",
        "Le premier entre. Le second tombe sur l'exception."
      ],
      reussite: "« Après vous », dit Narcisse. Tout le monde se retourne : il n'avait jamais dit cela. Il s'installe au bord de la mare. 21 h 25. C'est l'heure exacte. C'est le <em>printemps</em>.",
      trouve: "Une règle violée lève une exception métier, et l'advice en fait un 409."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Alors, on allume les petits feux. Un par graine, en rangs, comme font les vignerons quand il gèle. Tout le monde peut les regarder. Mais souffler dessus, c'est un métier : seul un dragon en a le droit.",
      demande: "Trois demandes arrivent. Quels codes, dans l'ordre ?",
      montre: ["auth -> auth", "    .requestMatchers(HttpMethod.GET, \"/feux/**\").permitAll()", "    .requestMatchers(\"/feux/**\").hasRole(\"DRAGON\")", "    .anyRequest().authenticated()", "", "// 1. Mme Bruine : GET /feux/7", "// 2. Mme Bruine : POST /feux/7", "// 3. Tison, rôle DRAGON : POST /feux/7", "// Les deux sont connectés. Le guichet répond 200."],
      reponses: ["200\n403\n200"],
      faux: [
        { t: "200\n401\n200", non: "Elle est connectée : on sait qui elle est. Elle n'a pas le bon rôle, c'est autre chose." },
        { t: "200\n200\n200", non: "La première règle ne vaut que pour GET. Pour un POST, on descend à la suivante." },
        { t: "403\n403\n200", non: "Regarder est permis à tout le monde : c'est la première règle, et elle vaut pour GET." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, security", "// Feux.java", "@RestController public class Feux { @GetMapping(\"/feux/{n}\") public String voir(@PathVariable int n) { return \"Il brûle.\"; } @PostMapping(\"/feux/{n}\") public String souffler(@PathVariable int n) { return \"Il repart.\"; } }", "// SecuriteConfig.java", "@Configuration public class SecuriteConfig {", "@Bean SecurityFilterChain filtres(HttpSecurity http) throws Exception {", "http.authorizeHttpRequests(", "@", ").httpBasic(Customizer.withDefaults()).csrf(csrf -> csrf.disable());", "return http.build(); }", "@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername(\"bruine\").password(\"{noop}pluie\").roles(\"HABITANT\").build(), User.withUsername(\"tison\").password(\"{noop}feu\").roles(\"DRAGON\").build()); }", "}", "// console", "comme(\"bruine\", \"pluie\"); codes(\"GET /feux/7\", \"POST /feux/7\"); comme(\"tison\", \"feu\"); codes(\"POST /feux/7\");"] },
      indices: [
        "Pour chaque demande, descends les règles et arrête-toi à la première qui convient.",
        "La première règle ne parle que de GET.",
        "Connectée, mais sans le bon rôle : c'est quatre cent trois."
      ],
      reussite: "Tison a reçu un badge : <em>Dragon</em>. Il le regarde longtemps. Puis il relève la tête, et son nez se plisse. L'air a changé. Au bord du pré, l'herbe devient blanche.",
      trouve: "Une règle peut ne viser qu'un verbe : regarder pour tous, agir pour quelques-uns."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un feu s'éteint. Puis un autre. Dans la nuit, Tison ne les voit pas tous. La base, si. Il lui faut la liste des feux éteints, maintenant, et toutes les minutes, jusqu'au matin.",
      demande: "Déclare la méthode : la liste des <code>Feu</code> dont <code>allume</code> est faux, sans paramètre.",
      montre: ["public interface FeuRepository", "        extends JpaRepository<Feu, Long> {", "    @", "}"],
      reponses: ["List<Feu> findByAllumeFalse();", "public List<Feu> findByAllumeFalse();"],
      faux: [
        { t: "List<Feu> findByAllume();", non: "Allumé… vrai, ou faux ? Il faut le dire dans le nom." },
        { t: "List<Feu> findByEteint();", non: "<code>eteint</code> n'existe pas dans la fiche. L'attribut s'appelle <code>allume</code>." },
        { t: "List<Feu> findByAllumeTrue();", non: "Ceux-là brûlent très bien. Ce sont les <em>autres</em> qu'il cherche." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["// pom : data-jpa, h2", "// Feu.java", "@Entity public class Feu { @Id private Long numero; private boolean allume; protected Feu() { } public Feu(Long n, boolean a) { numero = n; allume = a; } public Long getNumero() { return numero; } }", "// FeuRepository.java", "@", "// console", "var repo = bean(FeuRepository.class); for (long n : new long[] { 11, 12, 13, 87, 203 }) repo.save(new Feu(n, n == 11 || n == 13));", "for (var f : (List<?>) FeuRepository.class.getDeclaredMethods()[0].invoke(repo)) System.out.println(\"Feu numéro \" + ((Feu) f).getNumero());"], sortie: "Feu numéro 12\nFeu numéro 87\nFeu numéro 203" },
      indices: [
        "Pas besoin d'écrire la requête : il suffit de bien la nommer.",
        "<code>findBy</code>, l'attribut avec sa majuscule, puis « faux » en anglais.",
        "<code>List&lt;Feu&gt; findBy…False();</code>"
      ],
      reussite: "Tu cries les numéros. Il court, il souffle. Le 12, encore. Toute la vallée court avec lui, les mains autour des flammes. Et puis, d'un coup, plus de vent. Plus un bruit."
    }
  ],
  fin: "Elle est là. Immense, blanche, penchée sur le pré. Un souffle d'elle, et tout est fini. Elle regarde les petits feux. Elle lit les étiquettes. « Véronique… dit Gélivure. C'était <em>bleu</em>. J'avais oublié. » Alors, la Gelée fait une chose qu'elle n'avait jamais faite : elle retient son souffle.",
  acquis: "Tu sais assembler une application : les données, les règles, les routes, et qui a le droit de quoi.",
  suite: "Une heure. Deux heures. Elle devient mauve, puis grise. Personne n'ose bouger. Tison passe entre les rangs et souffle sur les feux, tout doucement, pour deux. Vers six heures, à l'est, une ligne pâle. Puis une ligne rose. Et quelque chose, au bout du pré, se met à <em>pousser</em>."
};
