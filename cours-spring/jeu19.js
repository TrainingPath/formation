/* Leçon 19 — « Le Bureau du printemps », épisode 19 : les niveaux du journal, /actuator/health, @Transactional.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "Une seule de chaque",
  decor: "bureau-journal",
  decorFin: "bureau-vote",
  avant: "L'étiquette disait : à <em>semer</em> avant le 20 mars. Les employés du Bureau sont des graines.",
  debut: "« En 1912, dit Maître Serfouette, la Gelée est restée jusqu'en juin. Plus rien n'a poussé dans la vallée. J'ai marché tout l'été, et j'ai ramassé ce qui restait. <em>Une seule de chaque.</em> Je vous ai mises au chaud, pour une nuit. » Il regarde ses mains. « Juste une nuit. »",
  but: "Lis son journal. Puis décidez, tous ensemble.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Son journal est là, sur la table. Une page par an. Et sur chaque page, une seule phrase. « Il en écrit bien plus que ça, dit le chat. Mais ça ne s'affiche pas. »",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# application.properties", "logging.level.bureau=INFO", "", "// Journal.java", "@Service", "public class Journal {", "    private static final Logger log", "        = LoggerFactory.getLogger(Journal.class);", "", "    public void vingtMars() {", "        log.info(\"Pas aujourd'hui.\");", "        log.debug(\"Il faisait doux. Je n'ai pas osé.\");", "    }", "}"],
      reponses: ["Pas aujourd'hui."],
      faux: [
        { t: "Pas aujourd'hui.\nIl faisait doux. Je n'ai pas osé.", non: "<code>DEBUG</code> est plus bavard qu'<code>INFO</code>. À ce réglage-là, il se tait." },
        { t: "Il faisait doux. Je n'ai pas osé.", non: "C'est l'inverse : <code>INFO</code> passe, <code>DEBUG</code> ne passe pas." }
      ],
      preuve: { lang: "spring", dans: ["@", "// console", "bean(Journal.class).vingtMars();"] },
      indices: [
        "TRACE, DEBUG, INFO, WARN, ERROR : du plus bavard au plus grave.",
        "Le réglage dit : à partir d'<code>INFO</code>.",
        "<code>DEBUG</code> est en dessous. Il ne reste qu'une phrase."
      ],
      reussite: "Cent quatorze pages, cent quatorze fois la même phrase. Il la recopiait chaque 20 mars, de sa plus belle écriture. « Et le reste ? » demande Capucine.",
      trouve: "Un journal a des niveaux. En dessous de celui qu'on a réglé, il se tait."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le reste est là, juste à côté, à voix basse. Maître Serfouette hésite. Puis il pousse le fichier vers toi, et il se tourne vers la fenêtre.",
      demande: "Règle le niveau du paquet <code>bureau</code> pour entendre aussi le <code>DEBUG</code>.",
      montre: ["# application.properties, jusqu'ici :", "# logging.level.bureau=INFO"],
      reponses: ["logging.level.bureau=DEBUG", "logging.level.bureau=debug", "logging.level.bureau=TRACE"],
      faux: [
        { t: "logging.level.bureau=WARN", non: "Celui-là est plus <em>sévère</em> : on n'entendrait même plus la phrase d'avant." },
        { t: "logging.level=DEBUG", non: "Le niveau de qui ? Il manque le nom du paquet." },
        { t: "log.level.bureau=DEBUG", non: "Spring ne connaît pas cette clé. Garde le début, et change la fin." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["# application.properties", "@", "// Journal.java", "@Service public class Journal { private static final Logger log = LoggerFactory.getLogger(Journal.class); public void vingtMars() { log.info(\"Pas aujourd'hui.\"); log.debug(\"Il faisait doux. Je n'ai pas osé.\"); } }", "// console", "bean(Journal.class).vingtMars();"], sortie: "Pas aujourd'hui.\nIl faisait doux. Je n'ai pas osé." },
      indices: [
        "La même ligne. Un seul mot change.",
        "Il faut un niveau plus bavard qu'<code>INFO</code>.",
        "<code>logging.level.bureau=…</code>"
      ],
      reussite: "<em>Il faisait doux. Je n'ai pas osé.</em> 1913. 1914. 1915. Sur toutes les pages. « Il n'y en a qu'une de chaque, murmure-t-il. Si elle revenait, vous comprenez… il n'y en aurait plus <em>jamais</em>. »",
      trouve: "<code>logging.level.paquet=…</code> règle ce qu'on entend, sans toucher au code."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Après tout ce temps, demande Églantine, est-ce qu'on est encore… bonnes ? » Personne n'avait osé le dire. Il y a une adresse pour cela, <code>/actuator/health</code>. Elle prend le pouls du Bureau.",
      demande: "Tout va bien, la base répond. Quel mot remplace les points ?",
      montre: ["// GET /actuator/health", "// {\"status\":\"…\"}"],
      reponses: ["UP"],
      faux: [
        { t: "OK", non: "Presque ! 200 OK, c'est le code. Ici, c'est un autre mot : « debout », en anglais." },
        { t: "DOWN", non: "Ça, ce serait la mauvaise nouvelle." }
      ],
      preuve: { lang: "spring", dans: ["@", "// pom : web, actuator", "// console", "System.out.println(demander(\"GET /actuator/health\").body().replaceAll(\".*\\\"status\\\":\\\"(\\\\w+)\\\".*\", \"$1\"));"] },
      indices: [
        "Deux lettres, en majuscules.",
        "Quand on est en vie, on tient…",
        "Le contraire de « down »."
      ],
      reussite: "Debout. Vivantes, toutes, après cent quinze ans. Trois cent onze paires de petites feuilles se redressent d'un seul coup. On entend le froissement jusqu'au dernier étage.",
      trouve: "<code>/actuator/health</code> dit si l'application, sa base et son disque vont bien."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Reste à dire <em>comment</em>. « Une par une ! dit Narcisse. Moi le premier. — Et si la troisième a trop peur ? » demande Marguerite. On fait l'essai, sur le papier.",
      demande: "La troisième s'enfuit. Combien de graines sont dehors, toutes seules ? Qu'affiche <code>count()</code> ?",
      montre: ["// Pre.java", "@Service", "public class Pre {", "    private final GraineRepository graines;", "    public Pre(GraineRepository g) { graines = g; }", "", "    public void semer() {", "        graines.save(new Graine(\"Narcisse\"));", "        graines.save(new Graine(\"Véronique\"));", "        throw new TropPeurException();", "    }", "}"],
      reponses: ["2"],
      faux: [
        { t: "0", non: "Ce serait bien. Mais rien, ici, n'annule les deux premiers <code>save</code>." },
        { t: "3", non: "La troisième n'est jamais arrivée jusqu'au pré." }
      ],
      preuve: { lang: "spring", dans: ["// pom : data-jpa, h2", "// Graine.java", "@Entity public class Graine { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; protected Graine() { } public Graine(String nom) { this.nom = nom; } }", "// GraineRepository.java", "public interface GraineRepository extends JpaRepository<Graine, Long> { }", "// TropPeurException.java", "public class TropPeurException extends RuntimeException { }", "@", "// console", "try { bean(Pre.class).semer(); } catch (TropPeurException e) { }", "System.out.println(bean(GraineRepository.class).count());"] },
      indices: [
        "Chaque <code>save</code> enregistre tout de suite.",
        "L'exception arrive après combien de <code>save</code> ?",
        "Rien ne les efface."
      ],
      reussite: "Deux petites graines, dehors, dans le noir, et toutes les autres restées au chaud. « Non, dit Véronique. Pas comme ça. » Tout le monde ou personne.",
      trouve: "Sans transaction, une panne laisse le travail à moitié fait."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tout le monde, ou personne. Il existe une étiquette pour cette promesse-là. Elle se pose sur la méthode du service, et elle change tout.",
      demande: "Écris l'étiquette qui rend <code>semer()</code> « tout ou rien ».",
      montre: ["@", "public void semer() {", "    graines.save(new Graine(\"Narcisse\"));", "    graines.save(new Graine(\"Véronique\"));", "    throw new TropPeurException();", "}"],
      reponses: ["@Transactional"],
      faux: [
        { t: "@Transaction", non: "Il manque la fin du mot : c'est un adjectif, en anglais." },
        { t: "@Service", non: "Celle-là va sur la classe, et elle y est déjà. On parle ici d'une seule méthode." }
      ],
      preuve: { lang: "spring", dans: ["// pom : data-jpa, h2", "// Graine.java", "@Entity public class Graine { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; protected Graine() { } public Graine(String nom) { this.nom = nom; } }", "// GraineRepository.java", "public interface GraineRepository extends JpaRepository<Graine, Long> { }", "// TropPeurException.java", "public class TropPeurException extends RuntimeException { }", "// Pre.java", "@Service public class Pre { private final GraineRepository graines; public Pre(GraineRepository g) { graines = g; }", "@", "}", "// console", "try { bean(Pre.class).semer(); } catch (TropPeurException e) { }", "System.out.println(bean(GraineRepository.class).count() + \" graine toute seule dehors\");"], sortie: "0 graine toute seule dehors" },
      indices: [
        "Un bloc « tout ou rien » s'appelle une transaction.",
        "Le même mot, en anglais, devenu adjectif.",
        "<code>@Transac…</code>, et ça finit par « al »."
      ],
      reussite: "Zéro. Si une seule renonce, personne n'aura froid pour rien. « Alors, on vote », dit Marguerite. Et elle sort trois cent onze petits papiers, qu'elle avait préparés. Oui. Non."
    }
  ],
  fin: "On dépouille. Véronique : oui. M. Ponceau : oui. Hyacinthe, Églantine, Narcisse : oui. Marguerite compte sur ses doigts. « Oui. Non. Oui. Non… » Il ne reste que le sien. Elle le déplie, et elle a l'air très étonnée. « <em>Oui</em> », dit-elle.",
  acquis: "Tu sais régler un journal, prendre le pouls d'une application, et garantir le « tout ou rien ».",
  suite: "« Et s'il gèle ? » demande le vieux magicien. « Et s'il ne gèle <em>pas</em> ? » répond Capucine. Il ne trouve rien à dire. Alors, il ôte une clé de son cou. Demain, 20 mars, 21 h 25 : l'heure exacte du printemps. Cette fois, quelqu'un sera dehors."
};
