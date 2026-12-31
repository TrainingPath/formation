/* Leçon 16 — « Le Bureau du printemps », épisode 16 : 401 et 403, l'ordre des règles, BCrypt, requestMatchers et hasRole.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "Badge, s'il vous plaît",
  decor: "bureau-escalier",
  decorFin: "bureau-direction",
  avant: "La boule de cristal était un faux : quelqu'un l'avait réglée pour dire « il gèle », tous les matins.",
  debut: "Trois cents marches. En haut, une porte noire, et devant la porte, Églantine, de la Sécurité. Elle a des épaulettes pointues et aucun sens de l'humour. « Qui es-tu ? » dit-elle. Et, sans attendre : « As-tu le droit ? » Ce sont deux questions différentes. Elle y tient beaucoup.",
  but: "Passe les deux questions d'Églantine.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu essaies deux fois. D'abord sans te présenter, l'air pressé. Puis en donnant ton nom et ton mot de passe : <em>stagiaire</em>, rôle EMPLOYE. Elle répond chaque fois par un nombre.",
      demande: "Quels codes reçois-tu ? Un par ligne, dans l'ordre.",
      montre: ["http.authorizeHttpRequests(auth -> auth", "    .requestMatchers(\"/direction\").hasRole(\"DIRECTION\")", "    .anyRequest().authenticated()", ")", "", "// 1. GET /direction, sans se présenter", "// 2. GET /direction, en tant que stagiaire"],
      reponses: ["401\n403"],
      faux: [
        { t: "403\n401", non: "Dans l'autre sens. D'abord « Qui es-tu ? », ensuite « As-tu le droit ? »." },
        { t: "401\n401", non: "La seconde fois, elle sait qui tu es. Le refus n'est plus le même." },
        { t: "404\n403", non: "La porte existe, on la voit d'ici. Elle te demande de te présenter." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, security", "// Direction.java", "@RestController public class Direction { @GetMapping(\"/direction\") public String entrer() { return \"Entrez.\"; } }", "// SecuriteConfig.java", "@Configuration public class SecuriteConfig {", "@Bean SecurityFilterChain filtres(HttpSecurity http) throws Exception {", "@", ".httpBasic(Customizer.withDefaults());", "return http.build(); }", "@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername(\"stagiaire\").password(\"{noop}botte\").roles(\"EMPLOYE\").build()); }", "}", "// console", "codes(\"GET /direction\"); comme(\"stagiaire\", \"botte\"); codes(\"GET /direction\");"] },
      indices: [
        "Un code dit « je ne sais pas qui tu es ». L'autre dit « je sais, et c'est non ».",
        "Ils se suivent presque : quatre cent un, quatre cent trois.",
        "Le plus petit d'abord."
      ],
      reussite: "« <em>401</em> : je ne te connais pas. <em>403</em> : je te connais, et c'est non. » Elle a l'air ravie. « Personne ne m'avait jamais fait les deux. »",
      trouve: "401 : pas identifié. 403 : identifié, mais sans le droit."
    },
    {
      type: "toucher", code: true,
      recit: "« Et pourtant, dit Tison, moi, je suis entré ce matin. » Églantine pâlit, si c'est possible. Elle lit ses consignes de haut en bas, et elle s'arrête à la première qui convient.",
      demande: "Touche la consigne qui a laissé passer Tison.",
      montre: ["auth", "    .requestMatchers(\"/bureau/**\").permitAll()", "    .requestMatchers(\"/bureau/direction\").hasRole(\"DIRECTION\")", "    .anyRequest().authenticated()"],
      choix: [
        { t: ".requestMatchers(\"/bureau/**\").permitAll()", oui: true },
        { t: ".requestMatchers(\"/bureau/direction\").hasRole(\"DIRECTION\")", non: "Celle-là est très bien. Le malheur, c'est qu'on n'arrive jamais jusqu'à elle." },
        { t: ".anyRequest().authenticated()", non: "« Tout le reste » : elle est à sa place, tout en bas." }
      ],
      preuve: { lang: "spring", corrige: ".requestMatchers(\"/bureau/hall\").permitAll()", dans: ["// pom : web, security", "// Direction.java", "@RestController public class Direction { @GetMapping({ \"/bureau/direction\", \"/bureau/hall\" }) public String entrer() { return \"Entrez.\"; } }", "// SecuriteConfig.java", "@Configuration public class SecuriteConfig {", "@Bean SecurityFilterChain filtres(HttpSecurity http) throws Exception {", "http.authorizeHttpRequests(auth ->", "@", ").httpBasic(Customizer.withDefaults());", "return http.build(); }", "}", "// console", "codes(\"GET /bureau/hall\", \"GET /bureau/direction\");"], sortie: "200\n401" },
      indices: [
        "La première règle qui convient gagne. Les suivantes ne sont pas lues.",
        "<code>/bureau/**</code> : tout ce qui commence par <code>/bureau/</code>.",
        "La Direction est dans le Bureau, elle aussi."
      ],
      reussite: "Elle barre la ligne avec un soin terrible. « Du plus précis au plus vague. Toujours. » Elle regarde Tison. « Et toi, je t'ai à l'œil. » Il éternue trois fois.",
      trouve: "Les règles se lisent dans l'ordre : la première qui convient décide."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Et les mots de passe ? » Elle te montre son registre : que des gribouillis. « Hachés. Je ne peux pas les lire. Je ne <em>veux</em> pas pouvoir les lire. Je peux seulement comparer. »",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["String empreinte = encoder.encode(\"botte\");", "", "System.out.println(empreinte.equals(\"botte\"));", "System.out.println(encoder.matches(\"botte\", empreinte));"],
      reponses: ["false\ntrue"],
      faux: [
        { t: "true\ntrue", non: "L'empreinte ne ressemble plus du tout au mot : c'est un long gribouillis." },
        { t: "false\nfalse", non: "On ne peut pas relire l'empreinte. Mais on peut vérifier qu'un mot lui <em>correspond</em>." },
        { t: "true\nfalse", non: "C'est l'inverse. L'égalité toute simple échoue, et <code>matches</code>, lui, sait comparer." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, security", "// console", "var encoder = new BCryptPasswordEncoder();", "@"] },
      indices: [
        "<code>encode</code> transforme le mot en une empreinte, sans retour possible.",
        "Le mot et son empreinte sont-ils <em>égaux</em> ?",
        "<code>matches</code> est fait exprès pour répondre oui."
      ],
      reussite: "« Donc, si on vous vole le registre… — On ne vole que des gribouillis », dit-elle. Elle a presque souri. Tison note qu'elle a une petite épine au menton. Ou un bouton.",
      trouve: "On garde l'empreinte, jamais le mot de passe. <code>matches</code> les compare."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Elle te tend son stylo. « Écris-la toi-même, la consigne de cette porte. Celle de la porte, et celle de toutes les pièces derrière. On verra si tu as compris. »",
      demande: "Tout ce qui est sous <code>/direction/</code> demande le rôle <code>DIRECTION</code>.",
      montre: ["http.authorizeHttpRequests(auth -> auth", "    @", "    .anyRequest().authenticated()", ")"],
      reponses: [".requestMatchers(\"/direction/**\").hasRole(\"DIRECTION\")"],
      faux: [
        { t: ".requestMatchers(\"/direction/**\").permitAll()", non: "Tout le monde entre ! Ses épaulettes se sont hérissées." },
        { t: ".requestMatchers(\"/direction\").hasRole(\"DIRECTION\")", non: "La porte est gardée, mais pas les pièces derrière. Il manque <code>/**</code>." },
        { t: ".requestMatchers(\"/direction/**\").authenticated()", non: "Il suffirait de dire son nom. Elle veut aussi le <em>droit</em>." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, security", "// Direction.java", "@RestController public class Direction { @GetMapping(\"/direction/fenetre\") public String entrer() { return \"Entrez.\"; } }", "// SecuriteConfig.java", "@Configuration public class SecuriteConfig {", "@Bean SecurityFilterChain filtres(HttpSecurity http) throws Exception {", "@", ".httpBasic(Customizer.withDefaults());", "return http.build(); }", "@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername(\"stagiaire\").password(\"{noop}botte\").roles(\"EMPLOYE\").build(), User.withUsername(\"serfouette\").password(\"{noop}bocal\").roles(\"DIRECTION\").build()); }", "}", "// console", "codes(\"GET /direction/fenetre\"); comme(\"stagiaire\", \"botte\"); codes(\"GET /direction/fenetre\"); comme(\"serfouette\", \"bocal\"); visiter(\"GET /direction/fenetre\");"], sortie: "401\n403\nEntrez." },
      indices: [
        "Deux parties : <em>quelles</em> adresses, puis <em>quel</em> rôle.",
        "Deux étoiles après la barre : tout ce qu'il y a dessous.",
        "<code>.requestMatchers(\"…\").hasRole(\"…\")</code>"
      ],
      reussite: "« C'est juste. » Elle relit, deux fois. « C'est même très juste. Donc, tu n'as pas le droit d'entrer. » Et elle s'écarte. « Moi, je garde la porte. Personne ne m'a jamais demandé si elle était fermée. »"
    }
  ],
  fin: "Tu pousses. Une lumière énorme te tombe dessus. Tu avais oublié que le jour était si grand. Devant une fenêtre, une vraie, toute propre, un très vieux magicien est assis. Il ne se retourne pas. « Fermez vite, dit-il. <em>Elles</em> prennent froid. »",
  acquis: "Tu sais distinguer « qui es-tu ? » de « as-tu le droit ? », et garder une porte.",
  suite: "Aux murs, cent quinze calendriers. Chaque jour est barré d'une croix, et sur chaque croix, il y a deux mots : <em>pas aujourd'hui</em>. Sur la table, une paire de ciseaux. Et sous les ciseaux, une page de catalogue, pliée en quatre, d'où dépasse un peu de rouge."
};
