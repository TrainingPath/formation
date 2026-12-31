/* Leçon 13 — « Dragons à louer », épisode 13 : th:text et th:utext, le jeton de th:action, X-Frame-Options, la CSP.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "Signé : un client",
  decor: "relais-avis",
  decorFin: "relais-lueur",
  avant: "Des mots méchants, d'abord glissés dans les box, s'affichent maintenant dans la vitrine du Relais, sans signature.",
  debut: "Mardi. La vitrine a une case « Votre avis ». Cette nuit, quelqu'un y a mis des balises. Depuis, la page entière hurle en lettres d'un mètre : TU AS DÉJÀ ÉTÉ PLUS GRAND. Grandiose s'est tourné vers le mur. Enfin, vers ce qu'il en reste : il a encore pris du volume.",
  but: "Afficher ce qu'on nous envoie, sans jamais lui obéir.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Un avis, c'est du texte. Pas un ordre. Si quelqu'un écrit <code>&lt;h1></code> dedans, on doit <em>lire</em> « h1 ». Pas sursauter.",
      demande: "Quel attribut affiche sans obéir ?",
      montre: ["<td @=\"${avis.texte}\">—</td>"],
      choix: [
        { t: "th:utext", non: "Le <em>u</em> veut dire « sans protection ». C'est par là que c'est entré." },
        { t: "text", non: "Thymeleaf ne lit que les attributs qui portent sa marque. Ici, on ne verrait jamais qu'un tiret." },
        { t: "th:text", oui: true }
      ],
      preuve: { lang: "thymeleaf", dans: ["// pom : web, thymeleaf", "// Avis.java", "public record Avis(String texte) { }", "// Pages.java", "@Controller class Pages { @GetMapping(\"/\") String a(Model m) { m.addAttribute(\"avis\", new Avis(\"<h1>Tu as déjà été plus grand</h1>\")); return \"avis\"; } }", "<!-- avis.html -->", "@", "// console", "visiter(\"GET /\");"], sortie: "<td>&lt;h1&gt;Tu as déjà été plus grand&lt;/h1&gt;</td>" },
      indices: [
        "Il doit porter la marque de Thymeleaf.",
        "Une seule lettre sépare le bon du dangereux.",
        "Le plus court des deux."
      ],
      reussite: "La page se tait. L'avis est toujours là, tout petit, avec ses balises toutes nues, un peu ridicules. Il fait mal quand même.",
      trouve: "<code>th:text</code> montre le texte. <code>th:utext</code> lui obéit."
    },
    {
      type: "toucher", code: true,
      recit: "Plus sournois. Quelque part, sur une jolie page, « Cueillez la violette ! » envoie, sans le dire, un formulaire de location chez <em>nous</em>. Nos vrais formulaires portent un jeton. Encore faut-il laisser Thymeleaf le glisser.",
      demande: "Laquelle de ces balises recevra le jeton ?",
      montre: ["@", "  <button>Louer</button>", "</form>"],
      choix: [
        { t: "<form action=\"/louer/3\" method=\"post\">", non: "Du HTML tout nu. Thymeleaf passe à côté sans s'arrêter." },
        { t: "<form th:action=\"@{/louer/3}\" method=\"post\">", oui: true },
        { t: "<form th:action=\"@{/louer/3}\" method=\"get\">", non: "En <code>get</code>, on ne fait que regarder : pas de jeton. Et l'on ne loue pas un dragon rien qu'en le regardant." }
      ],
      preuve: { lang: "thymeleaf", dans: ["// pom : web, thymeleaf, security", "// SecuriteConfig.java", "@Configuration public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.authorizeHttpRequests(a -> a.anyRequest().permitAll()); return http.build(); } }", "// Pages.java", "@Controller class Pages { @GetMapping(\"/\") String a() { return \"catalogue\"; } }", "<!-- catalogue.html -->", "@", "// console", "System.out.println(demander(\"GET /\").body().contains(\"name=\\\"_csrf\\\"\") ? \"le jeton y est\" : \"pas de jeton\");"], sortie: "le jeton y est" },
      indices: [
        "Thymeleaf ne s'arrête que devant sa marque.",
        "Louer, c'est écrire. On écrit en…",
        "La marque de Thymeleaf, <em>et</em> <code>post</code>."
      ],
      reussite: "Un champ invisible apparaît, <code>_csrf</code>, avec un long nombre au hasard. Les violettes n'en ont pas. Elles fanent.",
      trouve: "Avec <code>th:action</code>, Thymeleaf glisse lui-même le jeton dans le formulaire."
    },
    {
      type: "toucher", code: true,
      recit: "Et comment nous volait-on des clics ? La jolie page posait la nôtre, transparente, par-dessus la sienne. On croyait cueillir une fleur, on appuyait sur <em>notre</em> bouton. Un en-tête peut interdire qu'on nous encadre.",
      demande: "Personne ne doit pouvoir encadrer nos pages.",
      montre: ["http.headers(h -> h", "  .frameOptions(f -> f.@()));"],
      choix: [
        { t: "sameOrigin", non: "Chez nous, ce serait encore permis. On a dit : personne." },
        { t: "disable", non: "Là, tu <em>enlèves</em> la protection. Attends-toi à des bouquets." },
        { t: "deny", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, security", "// SecuriteConfig.java", "@Configuration public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {", "@", "return http.build(); } }", "// Pages.java", "@RestController class Pages { @GetMapping(\"/\") String a() { return \"la vitrine\"; } }", "// console", "System.out.println(\"X-Frame-Options: \" + demander(\"GET /\").headers().firstValue(\"X-Frame-Options\").orElse(\"rien\"));"], sortie: "X-Frame-Options: DENY" },
      indices: [
        "Trois réglages : refuser, permettre chez soi, ou éteindre.",
        "On refuse.",
        "Le plus court."
      ],
      reussite: "Le navigateur refuse de nous mettre sous verre. « Dommage, soupire le docteur, qui passait par là. Vous auriez été <em>ravissants</em>. »",
      trouve: "<code>X-Frame-Options: DENY</code> : nul ne peut encadrer nos pages."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier verrou, le plus large : dire au navigateur d'où peuvent venir les scripts et les images. De chez nous, et de nulle part ailleurs. « Soi-même », en anglais, se dit <code>self</code>, et il lui faut ses apostrophes.",
      demande: "Par défaut, tout vient de chez nous : écris la consigne.",
      montre: ["http.headers(h -> h", "  .contentSecurityPolicy(csp -> csp", "    .policyDirectives(@)));"],
      reponses: ["\"default-src 'self'\""],
      faux: [
        { t: "\"default-src self\"", non: "Sans ses apostrophes, le navigateur cherche un site qui s'appellerait « self »." },
        { t: "\"default-src *\"", non: "L'étoile, c'est tout le monde. Les violettes aussi." },
        { t: "\"'self'\"", non: "De chez nous, d'accord. Mais <em>quoi</em> ? Commence par nommer la règle : « source par défaut »." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, security", "// SecuriteConfig.java", "@Configuration public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {", "@", "return http.build(); } }", "// Pages.java", "@RestController class Pages { @GetMapping(\"/\") String a() { return \"la vitrine\"; } }", "// console", "System.out.println(\"Content-Security-Policy: \" + demander(\"GET /\").headers().firstValue(\"Content-Security-Policy\").orElse(\"rien\"));"], sortie: "Content-Security-Policy: default-src 'self'" },
      indices: [
        "Un texte entre guillemets, en deux morceaux : la règle, puis la source.",
        "« Source par défaut » : <code>default-</code>, puis « source » en trois lettres.",
        "<code>\"default-s… '…'\"</code>"
      ],
      reussite: "Plus rien n'entre qui ne vienne de chez nous. Maître Barème propose de démarrer en simple observation, pour ne rien casser. C'est sage. C'est agaçant, mais c'est sage."
    }
  ],
  fin: "« Mais <em>qui</em> écrit ça ? » Maître Barème a sa petite idée. Elle porte une capuche. Le docteur hoche la tête, désolé : « Les envieux, cher maître… les envieux. » La nuit suivante, l'oie se tait. Rien ne force le portail. Et pourtant, dans l'écurie, il y a de la lumière.",
  acquis: "Tu sais montrer une page à tout le royaume sans qu'elle se retourne contre toi.",
  suite: "Assise dans la paille : la cliente 42, sa lanterne, et la grosse tête de Bouillon sur les genoux. Elle n'a rien loué. Elle n'a pas sonné. « J'avais la clé, dit-elle. Elle est sous le troisième pot, depuis quarante ans. »"
};
