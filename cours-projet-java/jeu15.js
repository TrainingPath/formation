/* Leçon 15 — « Ne vous levez pas », épisode 15 : @RequestParam et defaultValue, hasNext, garder la recherche, PageRequest.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Page 1 sur 1 240",
  decor: "bottes-rouleau",
  decorFin: "bottes-roi",
  avant: "En une nuit, toute la cave est partie. Et quelqu'un a loué les bottes de Tison, « Être immense ».",
  debut: "Vendredi. Partout, on chante, on part, on se réconcilie. Valbraise fait un bruit de récréation. Ici, Tison plie des chiffons. « Il faut bien que quelqu'un plie », dit-il. Le registre d'hier compte douze mille quatre cents lignes. Quelque part, là-dedans, il y a ses bottes.",
  but: "Retrouver qui a loué « Être immense ».",
  projet: ["// pom : web, thymeleaf, data-jpa, flyway, mysql(volontiers)", "-- V1__registre.sql", "CREATE TABLE ligne (id BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, client VARCHAR(80) NOT NULL);", "CREATE TABLE chiffre (n INT); INSERT INTO chiffre VALUES (0), (1), (2), (3), (4), (5), (6), (7), (8), (9);", "INSERT INTO ligne (envie, client) SELECT 'Rire', CONCAT('client ', a.n + 10 * b.n + 100 * c.n + 1000 * d.n + 10000 * e.n) FROM chiffre a, chiffre b, chiffre c, chiffre d, chiffre e WHERE a.n + 10 * b.n + 100 * c.n + 1000 * d.n + 10000 * e.n BETWEEN 1 AND 12399;", "INSERT INTO ligne (envie, client) VALUES ('Être immense', 'Godillot VII, au palais');", "// Ligne.java", "@Entity @Table(name = \"ligne\") public class Ligne { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String envie; private String client; public String getEnvie() { return envie; } public String getClient() { return client; } }", "// LigneRepository.java", "public interface LigneRepository extends JpaRepository<Ligne, Long> { Page<Ligne> findByEnvieContainingIgnoreCase(String q, Pageable p); }", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tu ouvres la page du registre. <em>400.</em> Elle voulait savoir ce que tu cherches, avant même de te laisser entrer. Tu viens d'arriver. Tu ne cherches encore rien.",
      demande: "Comment déclares-tu <code>q</code>, pour pouvoir venir les mains vides ?",
      montre: ["@GetMapping(\"/registre\")", "public String registre(", "    @", "    String q,", "    Model model) {"],
      choix: [
        { t: "@RequestParam", non: "Si tu ne dis rien d'autre, elle l'exige. C'est elle, le 400." },
        { t: "@RequestParam(defaultValue = \"\")", oui: true },
        { t: "@PathVariable", non: "Elle chercherait <code>q</code> dans le chemin. Dans <code>/registre</code>, il n'y a rien à trouver." }
      ],
      preuve: { lang: "spring", dans: ["// Registre.java", "@Controller public class Registre { private final LigneRepository lignes; public Registre(LigneRepository lignes) { this.lignes = lignes; }", "@", "model.addAttribute(\"total\", lignes.findByEnvieContainingIgnoreCase(q, PageRequest.of(0, 10)).getTotalElements()); return \"registre\"; } }", "<!-- registre.html -->", "<p th:text=\"${total}\"></p>", "// console", "lire(\"GET /registre\", \"GET /registre?q=immense\");"], sortie: "12400\n1" },
      indices: [
        "Il faut une valeur de repli, quand il n'y a rien.",
        "« Valeur par défaut », en anglais, collé.",
        "Un texte vide : deux guillemets, et rien dedans."
      ],
      reussite: "La page s'ouvre : une ligne, dix, cent, et toute la neige du dehors ne suffirait pas à écrire la suite. « C'est un joli registre », dit Tison. Il plie.",
      trouve: "<code>defaultValue</code> remplace un paramètre absent."
    },
    {
      type: "toucher", code: true,
      recit: "Tu tapes <em>rire</em>. Page 1. « Suivant ». Et la page 2 montre de nouveau <em>tout</em> le registre. Elle a oublié ce que tu cherchais en tournant la feuille.",
      demande: "Quelle adresse emporte la recherche avec elle ?",
      montre: ["<a", "  @", "  >Suivant</a>"],
      choix: [
        { t: "th:href=\"@{/registre(page=${page.number + 1})}\"", non: "La bonne page, mais elle a oublié la question. C'est exactement ce qui vient d'arriver." },
        { t: "th:href=\"@{/registre(q=${q})}\"", non: "Elle se souvient de la question, et reste à la première page. Pour toujours." },
        { t: "th:href=\"@{/registre(q=${q}, page=${page.number + 1})}\"", oui: true }
      ],
      preuve: { lang: "thymeleaf", dans: ["// Registre.java", "@Controller public class Registre { private final LigneRepository lignes; public Registre(LigneRepository lignes) { this.lignes = lignes; }", "@GetMapping(\"/registre\") public String registre(@RequestParam(defaultValue = \"\") String q, @RequestParam(defaultValue = \"0\") int page, Model model) { model.addAttribute(\"page\", lignes.findByEnvieContainingIgnoreCase(q, PageRequest.of(page, 10))); model.addAttribute(\"q\", q); return \"registre\"; } }", "<!-- registre.html -->", "@", "// console", "String r = demander(\"GET /registre?q=rire&page=4\").body(); System.out.println(r.contains(\"q=rire\") + \" \" + r.contains(\"page=5\"));"], sortie: "true true" },
      indices: [
        "Il faut deux paramètres dans l'adresse.",
        "Ce que tu cherches, et la page d'après.",
        "Séparés par une virgule, entre les parenthèses."
      ],
      reussite: "Page 2, page 3, page 4 : toujours des rires, et rien que des rires. C'est long. C'est très agréable à lire, remarque.",
      trouve: "Un lien de page emporte aussi la recherche."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dix lignes par page, 1 240 pages. À la toute dernière, le lien <em>Suivant</em> est encore là, et il mène dans le vide. Galoche y a déjà perdu un gant.",
      demande: "N'affiche ce lien que s'il y a une page après.",
      montre: ["<a @", "  th:href=\"@{/registre(page=${page.number + 1})}\">", "  Suivant</a>"],
      reponses: ["th:if=\"${page.hasNext()}\""],
      faux: [
        { t: "th:if=\"${page.hasPrevious()}\"", non: "Ça, c'est « s'il y a une page <em>avant</em> ». Le gant est de l'autre côté." },
        { t: "th:if=\"page.hasNext()\"", non: "Sans le dollar et ses accolades, Thymeleaf ne s'y retrouve pas : plus de page du tout." },
        { t: "th:each=\"${page.hasNext()}\"", non: "On ne répète rien. On affiche, ou on n'affiche pas." }
      ],
      preuve: { lang: "thymeleaf", dans: ["// Registre.java", "@Controller public class Registre { private final LigneRepository lignes; public Registre(LigneRepository lignes) { this.lignes = lignes; }", "@GetMapping(\"/registre\") public String registre(@RequestParam(defaultValue = \"\") String q, @RequestParam(defaultValue = \"0\") int page, Model model) { model.addAttribute(\"page\", lignes.findByEnvieContainingIgnoreCase(q, PageRequest.of(page, 10))); model.addAttribute(\"q\", q); return \"registre\"; } }", "<!-- registre.html -->", "<p th:text=\"${page.number + 1} + ' / ' + ${page.totalPages}\"></p>", "@", "// console", "lire(\"GET /registre?page=1238\", \"GET /registre?page=1239\");"], sortie: "1239 / 1240\nSuivant\n1240 / 1240" },
      indices: [
        "« Si », en anglais, avec <code>th:</code> devant.",
        "La page sait répondre à : « as-tu une suivante ? »",
        "<code>th:if=\"${page.has…()}\"</code>"
      ],
      reussite: "À la 1 240<sup>e</sup> page, plus de lien. Rien que la neige. Galoche récupère son gant avec un bâton, et tourne toutes les pages à l'envers, pour le plaisir.",
      trouve: "La <code>Page</code> sait où elle en est : <code>number</code>, <code>totalPages</code>, <code>hasNext()</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« <em>Immense</em> », tapes-tu. Mille est prêt. Donne-lui ce que tu cherches, et la feuille que tu veux : la page demandée, dix lignes à la fois. Pas douze mille. Il ne lui reste qu'une chaussette sèche.",
      demande: "Complète l'appel.",
      montre: ["Page<Ligne> resultat = lignes", "  .findByEnvieContainingIgnoreCase(", "    @);"],
      reponses: ["q, PageRequest.of(page, 10)"],
      faux: [
        { t: "q, page, 10", non: "Trois choses. Il en attend deux : le mot, et une demande de page toute prête." },
        { t: "q, PageRequest.of(10, page)", non: "À l'envers : tu demandes la page 10, avec zéro ligne dessus." },
        { t: "PageRequest.of(page, 10)", non: "La bonne feuille. Mais que cherche-t-on ?" }
      ],
      preuve: { lang: "spring", dans: ["// Registre.java", "@Controller public class Registre { private final LigneRepository lignes; public Registre(LigneRepository lignes) { this.lignes = lignes; } @GetMapping(\"/registre\") public String registre(@RequestParam(defaultValue = \"\") String q, @RequestParam(defaultValue = \"0\") int page, Model model) {", "@", "model.addAttribute(\"page\", resultat); return \"registre\"; } }", "<!-- registre.html -->", "<p th:text=\"${page.content.size()} + ' ligne(s), page ' + (${page.number} + 1) + ' sur ' + ${page.totalPages}\"></p>", "// console", "lire(\"GET /registre\", \"GET /registre?q=immense\");"], sortie: "10 ligne(s), page 1 sur 1240\n1 ligne(s), page 1 sur 1" },
      indices: [
        "D'abord le mot cherché, puis la demande de page.",
        "« Demande de page », en anglais, collé, avec <code>.of(…)</code>.",
        "Le numéro de la page, puis le nombre de lignes."
      ],
      reussite: "Une ligne. Une seule, sur douze mille quatre cents. Tu la lis à Tison. Il pose son chiffon, une seconde. Puis il le reprend."
    }
  ],
  fin: "<em>Être immense : Godillot VII, au palais.</em> Le roi a deux bottes aux pieds, et deux aux mains. Il a commandé sa statue. La montagne gêne : on la déplace. « Vous les rendre ? Sept jours, c'est sept jours ! » Dans un coin, un fauteuil beige prend le thé.",
  acquis: "Tu sais chercher, paginer, et passer d'une page à l'autre sans rien perdre.",
  suite: "« Dans six jours, plus rien », dit doucement M. Assez. « Vous leur avez rendu l'envie pour la leur reprendre, en pleine Nuit des Souliers. Moi, je n'ai jamais fait cela à personne. » Le pire, c'est qu'il a l'air sincère."
};
