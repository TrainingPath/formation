/* Leçon 4 — « Le Bureau du printemps », épisode 4 : @RestController, @GetMapping, @RequestMapping, le JSON et les getters.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "Huit heures, on ouvre",
  decor: "bureau-guichets",
  decorFin: "bureau-boue",
  avant: "Une employée manque à l'appel, Galanthe. Et la seule fenêtre du Bureau est couverte de dessins de givre.",
  debut: "Huit heures. Le chat ouvre la porte. Dehors, toute la vallée fait la queue, en bottes. « C'est pour un printemps », dit le premier. On t'installe au guichet 3, entre Marguerite et un tampon. Les employés, eux, ne passent jamais de l'autre côté du comptoir. C'est le règlement.",
  but: "Réponds aux visiteurs.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Premier visiteur : « Il me faudrait du bleu. » Tu ouvres la bouche, et rien ne sort. Ta classe n'est pas encore un guichet : il lui manque la bonne étiquette.",
      demande: "Quelle étiquette en fait un guichet qui répond au web ?",
      montre: ["@", "public class Guichet {", "    @GetMapping(\"/bleus\")", "    public String bleus() {", "        return \"Un litre de bleu, tout de suite.\";", "    }", "}"],
      choix: [
        { t: "@Service", non: "Un service travaille derrière. Les visiteurs ne le voient jamais : ils reçoivent un 404." },
        { t: "@RestController", oui: true },
        { t: "@Repository", non: "Ça, c'est l'étiquette de la réserve. On y range, on n'y reçoit pas." }
      ],
      preuve: { lang: "spring", dans: ["// Guichet.java", "@", "// console", "visiter(\"GET /bleus\");"], sortie: "Un litre de bleu, tout de suite." },
      indices: [
        "Un contrôleur est celui qui reçoit les visiteurs.",
        "Il rend des <em>données</em>, pas des pages : c'est une API REST.",
        "Les deux mots collés : REST et contrôleur, en anglais."
      ],
      reussite: "La voix te revient d'un coup. « Un litre de bleu, tout de suite ! » Tu ne t'es pas entendu réfléchir : c'est Spring qui a appelé ta méthode. Au suivant.",
      trouve: "<code>@RestController</code> : cette classe reçoit des requêtes et rend des données."
    },
    {
      type: "toucher",
      recit: "« Et pour la pluie ? » Cette fois, tu rends une fiche entière, un objet Java. Spring la traduit tout seul. Enfin… ce qu'il en voit : il ne lit que les getters.",
      demande: "Que reçoit le visiteur ?",
      montre: ["public class Averse {", "    private int minutes = 12;", "    private String force = \"tiède\";", "    private String secret = \"On n'en a plus.\";", "", "    public int getMinutes() { return minutes; }", "    public String getForce() { return force; }", "}"],
      choix: [
        { t: "{\"minutes\":12,\"force\":\"tiède\",\"secret\":\"On n'en a plus.\"}", non: "Ouf, non ! <code>secret</code> n'a pas de getter. Spring ne le voit pas." },
        { t: "Averse(12, tiède)", non: "L'objet ne part pas tel quel : il est traduit en JSON." },
        { t: "{\"minutes\":12,\"force\":\"tiède\"}", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// Averse.java", "@", "// Guichet.java", "@RestController public class Guichet { @GetMapping(\"/pluie\") public Averse pluie() { return new Averse(); } }", "// console", "visiter(\"GET /pluie\");"], sortie: "{\"minutes\":12,\"force\":\"tiède\"}" },
      indices: [
        "Le JSON s'écrit entre accolades, avec des noms entre guillemets.",
        "Compte les getters. Compte les champs.",
        "Il y a deux getters. Il y aura deux champs."
      ],
      reussite: "Il repart avec son papier. Il a de la boue jusqu'aux genoux. Capucine, du haut de son armoire, n'a regardé que cela. « C'est quoi, ce <em>marron</em>, sur lui ? »",
      trouve: "Un objet renvoyé devient du JSON. Un champ sans getter n'y apparaît pas."
    },
    {
      type: "toucher",
      recit: "Au troisième, il faut les hirondelles. Ton guichet a maintenant une adresse commune, écrite au-dessus de la classe. Chaque méthode ajoute la sienne derrière.",
      demande: "À quelle adresse les hirondelles répondent-elles ?",
      montre: ["@RestController", "@RequestMapping(\"/printemps\")", "public class Guichet {", "", "    @GetMapping(\"/hirondelles\")", "    public String hirondelles() {", "        return \"Elles arrivent.\";", "    }", "}"],
      choix: [
        { t: "/hirondelles", non: "Il manque l'adresse commune, écrite tout en haut." },
        { t: "/printemps", non: "Ça, c'est l'entrée. Les hirondelles sont une porte plus loin." },
        { t: "/printemps/hirondelles", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// Guichet.java", "@", "// console", "for (String adresse : List.of(\"/hirondelles\", \"/printemps\", \"/printemps/hirondelles\")) if (demander(\"GET \" + adresse).statusCode() == 200) System.out.println(adresse);"], sortie: "/printemps/hirondelles" },
      indices: [
        "Deux étiquettes, deux morceaux d'adresse.",
        "Celui de la classe vient en premier.",
        "Le préfixe, puis le reste, sans rien oublier."
      ],
      reussite: "Au suivant ! Quarante, cinquante visiteurs. À chacun, tu tends un papier : <em>votre printemps est en cours.</em> Tout le monde repart content. Sauf une toute petite vieille dame, avec un parapluie.",
      trouve: "<code>@RequestMapping</code>, sur la classe, donne le début de toutes ses adresses."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Moi, c'est pour les jours, dit-elle. Qu'ils rallongent. » À l'atelier, on coud quatre minutes de lumière au bout de chaque journée. C'est déjà prêt. Il ne manque que le guichet.",
      demande: "Écris l'étiquette : cette méthode répond à <code>GET /jours</code>.",
      montre: ["@RestController", "public class Guichet {", "    @", "    public String jours() {", "        return \"Quatre minutes de plus.\";", "    }", "}"],
      reponses: ["@GetMapping(\"/jours\")", "@GetMapping(\"jours\")"],
      faux: [
        { t: "@GetMapping(\"/jour\")", non: "Une lettre de moins, et c'est une autre adresse. Elle recevrait un 404." },
        { t: "@PostMapping(\"/jours\")", non: "POST, c'est pour déposer quelque chose. Elle vient seulement <em>lire</em>." },
        { t: "@RequestMapping(\"/jours\")", marche: true, non: "Ça répondrait, mais à <em>tous</em> les verbes. On te demande GET : il a son étiquette à lui." }
      ],
      preuve: { lang: "spring", dans: ["// Guichet.java", "@", "// console", "visiter(\"GET /jours\");"], sortie: "Quatre minutes de plus." },
      indices: [
        "Une étiquette par verbe. Ici, le verbe est GET.",
        "Entre parenthèses, l'adresse, avec ses guillemets et sa barre oblique.",
        "<code>@GetMapping(\"…\")</code>"
      ],
      reussite: "« Quatre minutes. C'est gentil. » Elle plie le papier en huit. Elle ne s'en va pas. « Et… l'autre chose ? — Quelle autre chose, madame ? » Elle ouvre les mains. « Je ne sais plus. »"
    }
  ],
  fin: "Elle s'appelle Mme Bruine. « Ma grand-mère en parlait. Au printemps, il y avait le vent, la pluie, les jours longs, et puis… l'autre chose. » Elle cherche. Marguerite aussi. Tison se redresse : « Chez nous, on en a plein ! Ça s'appelle des… des… <em>ATCHOUM !</em> »",
  acquis: "Tu sais ouvrir un guichet, choisir son adresse, et répondre en JSON.",
  suite: "« Des atchoums, note Marguerite. Oui. Non. — Revenez demain, on va chercher », promets-tu à la vieille dame. Le soir, tu trouves Capucine accroupie. Elle a ramassé un peu de boue, tombée d'une botte. Elle la tient à deux mains, comme un trésor. « C'est <em>beau</em> », dit-elle."
};
