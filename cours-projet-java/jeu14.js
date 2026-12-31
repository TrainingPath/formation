/* Leçon 14 — « Ne vous levez pas », épisode 14 : @Controller, th:each, th:text et l'échappement, un formulaire en POST.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Dans le givre",
  decor: "bottes-givre",
  decorFin: "bottes-luges",
  avant: "Pour sauver la maison, Tison a donné ses quatre bottes rouges, « Être immense ». Il a des pantoufles. Il est très poli.",
  debut: "Jeudi 17. Les gens en pantoufles ne viendront jamais jusqu'ici. « Ils ne se lèveront pas, dit Dame Alinéa. — Une vitrine, ça se regarde assis », réponds-tu. Ce soir, la nôtre s'affichera dans le givre de toutes les fenêtres de Valbraise. Galoche a prévenu les enfants. <em>Tous</em> les enfants.",
  but: "Envoyer la vitrine chez les gens.",
  projet: ["// pom : web, thymeleaf", "// Paire.java", "public class Paire { private final Long idPaire; private final String envie; public Paire(Long idPaire, String envie) { this.idPaire = idPaire; this.envie = envie; } public Long getIdPaire() { return idPaire; } public String getEnvie() { return envie; } }", "// PaireService.java", "@Service public class PaireService { public List<Paire> toutes() { return List.of(new Paire(5L, \"Rire\"), new Paire(6L, \"Chanter\")); } }"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Premier essai. Le givre craque, et un mot s'écrit tout seul sur le carreau. Un seul : <em>catalogue</em>. « C'est sobre », dit poliment Tison.",
      demande: "La maison a envoyé le <em>nom</em> de la page. Quelle étiquette fallait-il, pour envoyer la page ?",
      montre: ["@", "public class Vitrine {", "  @GetMapping(\"/catalogue\")", "  public String catalogue(Model model) {", "    model.addAttribute(\"paires\",", "      service.toutes());", "    return \"catalogue\";", "  }"],
      choix: [
        { t: "@RestController", non: "C'est elle, la coupable : elle envoie ce qu'on lui rend, mot pour mot." },
        { t: "@Controller", oui: true },
        { t: "@Service", non: "Au bureau des règles, on ne reçoit pas les visiteurs. Personne ne répond." }
      ],
      preuve: { lang: "spring", dans: ["// Vitrine.java", "@", "private final PaireService service; public Vitrine(PaireService service) { this.service = service; } }", "<!-- catalogue.html -->", "<div th:each=\"paire : ${paires}\">", "<p th:text=\"${paire.envie}\"></p>", "</div>", "// console", "lire(\"GET /catalogue\");"], sortie: "Rire\nChanter" },
      indices: [
        "On ne veut pas de données. On veut une page.",
        "La même étiquette, sans son petit mot de quatre lettres.",
        "Celle qui n'a pas <em>Rest</em>."
      ],
      reussite: "Le givre se couvre de dentelle : une vraie page, avec des paires dessus. De l'autre côté de la vitre, un nez s'écrase. Puis dix.",
      trouve: "<code>@Controller</code> rend le nom d'une page, et Thymeleaf la dessine."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une seule ligne, une seule paire. Il en faut une par paire, autant qu'il y en a dans <code>paires</code>. Les nez s'impatientent.",
      demande: "Écris l'attribut qui répète la ligne, en appelant chacune <code>paire</code>.",
      montre: ["<table>", "  <tr @>", "    <td th:text=\"${paire.envie}\">Envie</td>", "  </tr>", "</table>"],
      reponses: ["th:each=\"paire : ${paires}\"", "th:each=\"paire: ${paires}\"", "th:each=\"paire:${paires}\""],
      faux: [
        { t: "th:each=\"paires : ${paire}\"", non: "À l'envers. D'abord le nom de chacune, puis le tas où on les prend." },
        { t: "th:each=\"paire : paires\"", non: "Pour aller chercher le tas, il faut le dollar et ses accolades." },
        { t: "th:text=\"${paires}\"", non: "Tout le tas dans une seule case. On ne lit plus rien, et ça gratte." }
      ],
      preuve: { lang: "thymeleaf", page: true, dans: ["// Vitrine.java", "@Controller public class Vitrine { private final PaireService service; public Vitrine(PaireService service) { this.service = service; }", "@GetMapping(\"/catalogue\") public String catalogue(Model model) { model.addAttribute(\"paires\", service.toutes()); model.addAttribute(\"paire\", service.toutes().get(0)); return \"catalogue\"; } }", "<!-- catalogue.html -->", "@", "// console", "visiter(\"GET /catalogue\");"], sortie: "<table>\n<tr>\n<td>Rire</td>\n</tr>\n<tr>\n<td>Chanter</td>\n</tr>\n</table>" },
      indices: [
        "« Chaque », en anglais.",
        "« Chaque <em>paire</em>, deux points, prise dans <em>paires</em> ».",
        "<code>th:e…=\"paire : ${…}\"</code>"
      ],
      reussite: "<em>Rire. Chanter. Partir. Pardonner.</em> Les paires défilent dans le givre, et les enfants lisent à voix haute, d'une fenêtre à l'autre, toute la vallée.",
      trouve: "<code>th:each</code> répète une balise, une fois par élément."
    },
    {
      type: "toucher", code: true,
      recit: "Sur une étiquette, une main soigneuse a gratté un petit script : <em>qui regarde cette paire s'endort</em>. Envoyé tel quel, il se déclencherait sur chaque carreau.",
      demande: "Quelle case affiche l'envie, sans jamais exécuter ce qu'on y a caché ?",
      montre: ["@"],
      choix: [
        { t: "<td>${paire.envie}</td>", non: "Le givre affiche « ${paire.envie} », avec le dollar. Ça ne donne envie de rien." },
        { t: "<td th:text=\"${paire.envie}\">Envie</td>", oui: true },
        { t: "<td th:text=\"envie\">Envie</td>", non: "Toutes les paires s'appellent <em>envie</em>. Il faut lire celle de <code>paire</code>." }
      ],
      preuve: { lang: "thymeleaf", page: true, dans: ["// PaireService.java", "@Service public class PaireService { public List<Paire> toutes() { return List.of(new Paire(5L, \"Rire<script>dormir()</script>\")); } }", "// Vitrine.java", "@Controller public class Vitrine { private final PaireService service; public Vitrine(PaireService service) { this.service = service; }", "@GetMapping(\"/catalogue\") public String catalogue(Model model) { model.addAttribute(\"paires\", service.toutes()); model.addAttribute(\"paire\", service.toutes().get(0)); return \"catalogue\"; } }", "<!-- catalogue.html -->", "@", "// console", "visiter(\"GET /catalogue\");"], sortie: "<td>Rire&lt;script&gt;dormir()&lt;/script&gt;</td>" },
      indices: [
        "Il faut un attribut <code>th:</code>, sinon rien n'est remplacé.",
        "Et lire le champ de la paire, avec le dollar.",
        "Celui de <em>texte</em> : il neutralise tout le reste."
      ],
      reussite: "Sur les carreaux, on lit le script en toutes lettres, chevrons compris. Il ne fait rien du tout. Galoche le recopie avec son doigt et lui dessine des moustaches.",
      trouve: "<code>th:text</code> affiche du texte, jamais du code."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste le bouton. Louer change quelque chose : il faut un formulaire, en POST. Et dire <em>laquelle</em>, sans l'afficher. Un champ caché porte le numéro.",
      demande: "Écris l'attribut qui remplit ce champ avec l'<code>idPaire</code> de la paire.",
      montre: ["<form th:action=\"@{/louer}\"", "    method=\"post\">", "  <input type=\"hidden\" name=\"idPaire\"", "    @>", "  <button>Louer</button>", "</form>"],
      reponses: ["th:value=\"${paire.idPaire}\""],
      faux: [
        { t: "value=\"${paire.idPaire}\"", non: "Sans <code>th:</code>, personne ne remplace rien. Le champ contient un dollar et des accolades." },
        { t: "th:text=\"${paire.idPaire}\"", non: "Un champ n'a pas de texte à l'intérieur. Il a une <em>valeur</em>." },
        { t: "th:value=\"${idPaire}\"", non: "L'<code>idPaire</code> de qui ? Lis-le dans <code>paire</code>." }
      ],
      preuve: { lang: "thymeleaf", dans: ["// Vitrine.java", "@Controller public class Vitrine { private final PaireService service; public Vitrine(PaireService service) { this.service = service; }", "@GetMapping(\"/catalogue\") public String catalogue(Model model) { model.addAttribute(\"paires\", service.toutes()); model.addAttribute(\"paire\", service.toutes().get(0)); return \"catalogue\"; } }", "<!-- catalogue.html -->", "@", "// console", "System.out.println(demander(\"GET /catalogue\").body().contains(\"value=\\\"5\\\"\"));"], sortie: "true" },
      indices: [
        "Un champ de formulaire a une <em>valeur</em>.",
        "Avec <code>th:</code> devant, pour que Thymeleaf s'en occupe.",
        "<code>th:v…=\"${paire.…}\"</code>"
      ],
      reussite: "Clic. Un écu. Clic. Un écu. Alors Mille s'assied, et enfile mille souliers d'un coup. Cinq cents envies à la fois : il rit, il chante, il pardonne, et il livre la vallée en une nuit."
    }
  ],
  fin: "Un garçon a choisi <em>Rire</em> pour son père. Une fille, <em>Chanter</em> pour sa mère. À minuit, pour la première fois depuis trente ans, la cave est vide. Au comptoir, Tison range la monnaie par taille. « Au suivant, s'il vous plaît. Merci. Bonne soirée. »",
  acquis: "Tu sais dessiner une page avec les données de l'application, et y mettre un formulaire.",
  suite: "« Douze mille quatre cents paires dehors, dit Dame Alinéa. La dernière, à 23 h 58… » Elle s'arrête. <em>Quatre petites bottes rouges. Être immense.</em> M. Assez les avait déposées à la cave, comme tout le reste. On vient de les louer. À qui ?"
};
