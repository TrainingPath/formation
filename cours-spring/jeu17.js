/* Leçon 17 — « Le Bureau du printemps », épisode 17 : la faille IDOR, le Principal, la vérification du propriétaire, Principal en paramètre.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "La lettre de Capucine",
  decor: "bureau-lettre",
  decorFin: "bureau-capucine",
  avant: "La Direction, c'est un très vieux magicien, seul devant une fenêtre. Il a peur du froid. Pas pour lui.",
  debut: "Il s'appelle Maître Serfouette. Il a de la terre sous les ongles, et des lunettes réparées au fil. « Galanthe est partie le 2 février, dit-il. La Gelée l'a prise. Je l'ai cherchée toute la nuit. » Le chat tousse. « Il y a eu du courrier, dit-il. Personne ne me l'a demandé. »",
  but: "Remets une lettre à la bonne personne.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une lettre, arrivée le 5 février. Elle n'est pas pour toi : elle est pour Capucine. Le chat l'a rangée au casier. Or, ce casier a un défaut, et Tison vient de le trouver.",
      demande: "Tison est connecté, sous son nom. Il visite <code>/casiers/capucine</code>. Quel code reçoit-il ?",
      montre: ["@GetMapping(\"/casiers/{nom}\")", "public String ouvrir(@PathVariable String nom) {", "    return lettres.get(nom);", "}"],
      reponses: ["200"],
      faux: [
        { t: "403", non: "Ce serait juste. Mais qui vérifie que ce casier est le sien ? Personne, dans ce code." },
        { t: "401", non: "Il est connecté : on sait très bien qui il est. On ne s'en sert pas, c'est tout." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, security", "// SecuriteConfig.java", "@Configuration public class SecuriteConfig { @Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername(\"tison\").password(\"{noop}feu\").roles(\"EMPLOYE\").build()); } }", "// Casier.java", "@RestController public class Casier { private final Map<String, String> lettres = Map.of(\"capucine\", \"Je vais bien.\", \"tison\", \"Rien pour toi.\");", "@", "}", "// console", "comme(\"tison\", \"feu\"); codes(\"GET /casiers/capucine\");"] },
      indices: [
        "Suis le code ligne par ligne. Où regarde-t-on <em>qui</em> demande ?",
        "Il suffit de changer le nom, dans l'adresse.",
        "Rien ne l'arrête : tout va bien, dit le guichet."
      ],
      reussite: "N'importe qui pourrait lire n'importe quoi. Tison retire sa patte, comme si le casier brûlait. « On ne l'ouvre pas, dit-il. C'est à elle. » On <em>répare</em>.",
      trouve: "Changer un identifiant dans l'adresse, et lire les affaires d'un autre : c'est la faille IDOR."
    },
    {
      type: "toucher",
      recit: "« Il ne faut pas croire ce que les gens écrivent, dit Églantine, montée derrière vous. Il faut croire leur <em>badge</em>. » Elle fait l'essai avec Tison, qui essaie de tricher.",
      demande: "Tison est connecté : <code>tison</code>. Il visite <code>/moi?nom=capucine</code>. Que lit-il ?",
      montre: ["@GetMapping(\"/moi\")", "public String moi(Principal principal,", "        @RequestParam String nom) {", "    return principal.getName();", "}"],
      choix: [
        { t: "capucine", non: "Il l'a bien écrit dans l'adresse. Mais la méthode ne s'en sert pas : regarde ce qu'elle rend." },
        { t: "tison", oui: true },
        { t: "null", non: "Il est connecté : Spring sait qui il est, et il apporte la réponse." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, security", "// SecuriteConfig.java", "@Configuration public class SecuriteConfig { @Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername(\"tison\").password(\"{noop}feu\").roles(\"EMPLOYE\").build()); } }", "// Guichet.java", "@RestController public class Guichet {", "@", "}", "// console", "comme(\"tison\", \"feu\"); visiter(\"GET /moi?nom=capucine\");"], sortie: "tison" },
      indices: [
        "Deux paramètres. Un seul sert à répondre.",
        "Le <code>Principal</code> vient de la connexion, pas de l'adresse.",
        "Il porte le nom de la personne connectée."
      ],
      reussite: "Raté. « Le badge ne ment pas, dit-elle. Les adresses, si. » Elle sort une petite médaille de sa poche, et l'épingle sur Tison : <em>A essayé</em>.",
      trouve: "Le <code>Principal</code> est la personne connectée. On ne peut pas tricher dessus en changeant l'adresse."
    },
    {
      type: "toucher", code: true,
      recit: "Reste la lettre elle-même. Même la bonne adresse ne suffit pas : avant d'ouvrir, on regarde à qui elle est destinée. Et si ce n'est pas la bonne personne, on refuse.",
      demande: "Dans quel cas faut-il refuser ?",
      montre: ["public String ouvrir(Lettre lettre, String demandeur) {", "    if (@) {", "        throw new AccesRefuseException();", "    }", "    return lettre.getTexte();", "}"],
      choix: [
        { t: "lettre.getPour().equals(demandeur)", non: "À l'envers ! Capucine serait la seule à ne pas pouvoir la lire." },
        { t: "lettre.getTexte().isEmpty()", non: "Une lettre vide, c'est triste, mais ce n'est pas la question. À <em>qui</em> est-elle ?" },
        { t: "!lettre.getPour().equals(demandeur)", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// Lettre.java", "public class Lettre { public String getPour() { return \"capucine\"; } public String getTexte() { return \"Je vais bien.\"; } }", "// AccesRefuseException.java", "public class AccesRefuseException extends RuntimeException { }", "// Casier.java", "@Service public class Casier {", "@", "}", "// console", "for (String qui : List.of(\"capucine\", \"narcisse\")) try { System.out.println(qui + \" : \" + bean(Casier.class).ouvrir(new Lettre(), qui)); } catch (AccesRefuseException e) { System.out.println(qui + \" : refusé\"); }"], sortie: "capucine : Je vais bien.\nnarcisse : refusé" },
      indices: [
        "On refuse quand ce n'est <em>pas</em> la bonne personne.",
        "Comparer deux textes, en Java : <code>equals</code>.",
        "Le point d'exclamation veut dire « pas »."
      ],
      reussite: "Narcisse, qui passait par là, est refusé. « Je regardais seulement si c'était pour moi. — C'est toujours pour vous », dit Églantine. Le casier est réparé.",
      trouve: "Avant d'agir, le service vérifie : la chose demandée appartient-elle à qui la demande ?"
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il ne manque plus que l'adresse : <code>/mes-lettres</code>, sans aucun nom dedans. Capucine attend. Elle a mis ses deux mains derrière son dos, pour ne pas les voir trembler.",
      demande: "Écris le paramètre : la personne connectée, nommée <code>principal</code>.",
      montre: ["@GetMapping(\"/mes-lettres\")", "public String lire(@) {", "    return lettres.get(principal.getName());", "}"],
      reponses: ["Principal principal"],
      faux: [
        { t: "@RequestParam String principal", non: "N'importe qui écrirait n'importe quel nom dans l'adresse. C'est la faille de tout à l'heure." },
        { t: "@PathVariable Principal principal", non: "Il n'y a rien à lire dans le chemin. Spring apporte cette personne-là tout seul, sans étiquette." },
        { t: "principal", non: "Et son type ? Le même mot, avec une majuscule." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["// pom : web, security", "// SecuriteConfig.java", "@Configuration public class SecuriteConfig { @Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername(\"capucine\").password(\"{noop}boue\").roles(\"EMPLOYE\").build()); } }", "// Casier.java", "@RestController public class Casier { private final Map<String, String> lettres = Map.of(\"capucine\", \"Chère Capucine,\");", "@", "}", "// console", "comme(\"capucine\", \"boue\"); visiter(\"GET /mes-lettres\");"], sortie: "Chère Capucine," },
      indices: [
        "Un type et un nom. Pas d'étiquette.",
        "Spring le reconnaît à son type, et l'apporte.",
        "Le même mot deux fois, une fois avec une majuscule."
      ],
      reussite: "Elle s'approche, elle dit son nom, et le casier s'ouvre. Elle déplie la feuille. Elle la lit une fois tout bas. Puis elle la lit tout haut."
    }
  ],
  fin: "« Chère Capucine. Il neigeait, et je n'ai pas eu mal. C'est <em>grand</em>. On voit le ciel en entier. J'ai enlevé mes chaussures, et j'ai compris à quoi servent nos pieds. Venez. C'est écrit sur la porte. Galanthe. »",
  acquis: "Tu sais reconnaître la personne connectée, et ne lui donner que ce qui est à elle.",
  suite: "Au fond de l'enveloppe, quelque chose de blanc est resté collé. C'est petit, très doux, en forme de larme. Personne n'a jamais rien vu de pareil. Tison éternue huit fois. Maître Serfouette s'est assis par terre. « Elle a… » dit-il. « Elle <em>a</em>… » Et il pleure."
};
