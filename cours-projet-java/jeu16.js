/* Leçon 16 — « Ne vous levez pas », épisode 16 : l'ordre des règles, rediriger après un POST, Authentication, ses données et elles seules.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Mes locations",
  decor: "bottes-trois-portes",
  decorFin: "bottes-poele",
  avant: "Le roi garde les bottes de Tison. Et le 24, dit M. Assez, toutes les envies louées repartiront d'un coup.",
  debut: "Samedi. Et s'il avait raison ? Dame Alinéa n'a pas dit un mot depuis le palais. Pour t'occuper les mains, tu perces trois portes : une pour les clients, une pour les vendeurs, une pour l'administratrice, qui regarde tomber la neige et trouve ça très bien.",
  but: "Donner à chacun son espace. Et ouvrir le tien.",
  projet: ["// pom : web, security", "// Portier.java", "@Configuration public class Portier { @Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(4); }", "@Bean UserDetailsService gens(PasswordEncoder e) { return new InMemoryUserDetailsManager(User.withUsername(\"tison\").password(e.encode(\"immense\")).roles(\"VENDEUR\").build(), User.withUsername(\"volontiers\").password(e.encode(\"fil\")).roles(\"ADMINISTRATEUR\").build(), User.withUsername(\"assez\").password(e.encode(\"doux\")).roles(\"CLIENT\").build()); } }"],
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "Trois règles, gravées l'une sous l'autre. Huis lit de haut en bas, et s'arrête à la <em>première</em> qui convient. Tison les avait rangées par ordre de taille.",
      demande: "Remets-les dans l'ordre où Huis doit les lire : l'aide est ouverte à tous, même côté administration.",
      montre: ["http.authorizeHttpRequests(a -> a", "  @", ");"],
      morceaux: [".requestMatchers(\"/admin/aide\").permitAll()", ".requestMatchers(\"/admin/**\").hasRole(\"ADMINISTRATEUR\")", ".anyRequest().authenticated()"],
      preuve: { lang: "spring", dans: ["// Verrous.java", "@Configuration public class Verrous { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).httpBasic(Customizer.withDefaults());", "@", "return http.build(); } }", "// Couloir.java", "@RestController public class Couloir { @GetMapping({\"/admin\", \"/admin/aide\", \"/client\"}) String ici() { return \"ici\"; } }", "// console", "codes(\"GET /admin/aide\", \"GET /client\"); comme(\"assez\", \"doux\"); codes(\"GET /admin\", \"GET /client\"); comme(\"volontiers\", \"fil\"); codes(\"GET /admin\");"], sortie: "200\n401\n403\n200\n200" },
      indices: [
        "La règle la plus précise d'abord.",
        "« Tout le reste » ne peut venir qu'à la fin.",
        "Une exception se lit avant la règle qu'elle contredit."
      ],
      reussite: "Huis relit, le doigt sur la pierre. « L'exception, la règle, et le reste. » Il paraît que c'est ainsi que l'on range aussi les bibliothèques et les familles.",
      trouve: "Les règles d'accès se lisent de haut en bas : la première qui convient gagne."
    },
    {
      type: "toucher", code: true,
      recit: "L'espace des vendeurs. Tison ajoute une paire au stock, puis recharge la page. Une paire de plus. Il recharge. Encore une. « C'est normal ? » demande-t-il très poliment. Il y en a trente et une.",
      demande: "Que rend la méthode, une fois l'ajout fait ?",
      montre: ["@PostMapping(\"/vendeur/stock\")", "public String ajouterStock(", "    @RequestParam Long idPaire) {", "  stock.ajouter(idPaire);", "  return @;", "}"],
      choix: [
        { t: "\"vendeur\"", non: "La page, en réponse au même envoi. Il recharge, l'envoi repart, la paire aussi." },
        { t: "\"/vendeur\"", non: "Même chose, avec une barre devant. Le navigateur n'a pas bougé d'un pas." },
        { t: "\"redirect:/vendeur\"", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// pom : thymeleaf", "// Verrous.java", "@Configuration public class Verrous { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().permitAll()); return http.build(); } }", "// Stock.java", "@Service public class Stock { public void ajouter(Long id) { } }", "// Vendeur.java", "@Controller public class Vendeur { private final Stock stock; public Vendeur(Stock stock) { this.stock = stock; }", "@", "}", "<!-- vendeur.html -->", "<p>Espace vendeur</p>", "// console", "visiter(\"POST /vendeur/stock idPaire=5\");"], sortie: "→ /vendeur" },
      indices: [
        "Après un envoi, on envoie le navigateur ailleurs.",
        "Il fera alors une simple lecture, qu'on peut recharger mille fois.",
        "Un mot anglais, deux points, une adresse."
      ],
      reussite: "Il recharge. Rien. Il recharge encore. Rien. « C'est moins vivant », dit-il, et il retire trente paires, une par une, en s'excusant auprès de chacune.",
      trouve: "Après un POST réussi, on redirige."
    },
    {
      type: "toucher", code: true,
      recit: "L'espace des clients. La première version lisait l'email dans l'adresse : <code>/client?email=…</code> M. Assez y a mis celui de la harpiste. Par curiosité. Il sait maintenant ce qu'elle joue.",
      demande: "À quoi la page doit-elle se fier, pour savoir qui est là ?",
      montre: ["@GetMapping(\"/client\")", "public String espace(", "    @, Model model) {"],
      choix: [
        { t: "@RequestParam String email", non: "À ce que le visiteur écrit lui-même ? Il écrit ce qu'il veut. Il l'a très bien compris." },
        { t: "Authentication auth", oui: true },
        { t: "@PathVariable String email", non: "Dans le chemin ou après le point d'interrogation, c'est toujours lui qui l'écrit." }
      ],
      preuve: { lang: "spring", dans: ["// pom : thymeleaf", "// Verrous.java", "@Configuration public class Verrous { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); } }", "// Espace.java", "@Controller public class Espace {", "@", "model.addAttribute(\"nom\", auth.getName()); return \"client\"; } }", "<!-- client.html -->", "<p th:text=\"${nom}\"></p>", "// console", "comme(\"assez\", \"doux\"); lire(\"GET /client?email=harpiste\");"], sortie: "assez" },
      indices: [
        "Pas à ce que dit le visiteur. À ce que Huis a vérifié.",
        "Spring peut donner à la méthode la personne reconnue.",
        "Son type ressemble au mot « authentifié »."
      ],
      reussite: "Il réessaie, avec l'email de la harpiste, celui du roi, le tien. La page lui montre poliment ses propres locations : une. <em>Dormir</em>.",
      trouve: "On demande à Spring Security qui est là, jamais au visiteur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tout est prêt. Il est tard. Pour essayer, tu ouvres l'espace client avec ton nom à toi. Tu n'as jamais rien loué, évidemment.",
      demande: "Donne au service le nom de la personne connectée, tel que <code>auth</code> le connaît.",
      montre: ["public String espace(Authentication auth,", "    Model model) {", "  model.addAttribute(\"locations\",", "    service.mesLocations(@));", "  return \"client\";", "}"],
      reponses: ["auth.getName()"],
      faux: [
        { t: "auth", non: "C'est la personne tout entière, avec ses badges. Le service veut seulement son nom." },
        { t: "auth.getEmail()", non: "Elle ne connaît pas ce mot-là. Pour elle, c'est un nom, quel qu'il soit." },
        { t: "\"toi\"", non: "Ça marcherait ce soir. Demain, M. Assez lirait <em>tes</em> locations.", marche: true }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["// pom : thymeleaf", "// Verrous.java", "@Configuration public class Verrous { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); } }", "// Portier.java", "@Configuration public class Portier { @Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(4); } @Bean UserDetailsService gens(PasswordEncoder e) { return new InMemoryUserDetailsManager(User.withUsername(\"toi\").password(e.encode(\"laine\")).roles(\"VENDEUR\").build()); } }", "// LocationService.java", "@Service public class LocationService { public List<String> mesLocations(String nom) { return nom.equals(\"toi\") ? List.of(\"Location n° 1\", \"Continuer\", \"du 4 au 11 décembre\") : List.of(); } }", "// Espace.java", "@Controller public class Espace { private final LocationService service; public Espace(LocationService service) { this.service = service; } @GetMapping(\"/client\")", "@", "}", "<!-- client.html -->", "<div th:each=\"l : ${locations}\">", "<p th:text=\"${l}\"></p>", "</div>", "// console", "comme(\"toi\", \"laine\"); lire(\"GET /client\");"], sortie: "Location n° 1\nContinuer\ndu 4 au 11 décembre" },
      indices: [
        "Demande-lui son nom.",
        "Un accesseur tout simple : <code>get</code>, et « nom » en anglais.",
        "<code>auth.get…()</code>"
      ],
      reussite: "Une ligne. Les souliers gris, ressemelés sept fois. Leur envie s'appelait <em>Continuer</em>. Tu relis la date de fin. Le 11. Nous sommes le 19."
    }
  ],
  fin: "C'était son envie à elle. M. Assez venait la prendre, ce soir de pluie. Mais on n'échange pas ce qui est loué. Alors elle l'a louée à la première personne qui entrait. Sept jours de gagnés, le temps de tout t'apprendre. Tu regardes tes chaussettes.",
  acquis: "Tu sais séparer les espaces, rediriger après un envoi, et ne montrer à chacun que ce qui est à lui.",
  suite: "« Donc, depuis le 11, dit lentement Dame Alinéa, personne ne te prête rien. » Le poêle craque. Tu es encore là. Puis elle fronce les sourcils. « Et cette paire n'est pas rentrée à la cave. Elle est rentrée <em>à elle</em>. »"
};
