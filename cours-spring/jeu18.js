/* Leçon 18 — « Le Bureau du printemps », épisode 18 : @Controller et la vue, th:each, th:text qui remplace l'exemple.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "Une feuille de thym",
  decor: "bureau-etiquette",
  decorFin: "bureau-semer",
  avant: "Galanthe est vivante, dehors. Elle a écrit : « Venez. C'est écrit sur la porte. »",
  debut: "Tout le Bureau est dans le hall. Maître Serfouette descend l'escalier, pour la première fois en cent quinze ans. « Avant que je vous explique, dit-il, relisez l'étiquette du bocal. — On la connaît par cœur ! <em>À terminer avant le 20 mars.</em> — Non. Relisez-la <em>vraiment</em>. »",
  but: "Fais apparaître la vraie étiquette.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Derrière le bocal, il y a un modèle de page. Du <em>Thymeleaf</em> : une feuille de thym, en anglais. Il n'a jamais été affiché. Quand on le demande, on ne reçoit qu'un mot tout bête : <code>etiquette</code>.",
      demande: "Quelle étiquette sur la classe, pour rendre la <em>page</em>, et pas le mot ?",
      montre: ["@", "public class Vitrine {", "    @GetMapping(\"/bocal\")", "    public String bocal() {", "        return \"etiquette\";", "    }", "}"],
      choix: [
        { t: "@RestController", non: "C'est ce qu'il y avait. Le mot part tel quel, et personne ne va chercher la page." },
        { t: "@Controller", oui: true },
        { t: "@Service", non: "Un service ne reçoit personne. On obtiendrait un 404." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, thymeleaf", "// Vitrine.java", "@", "<!-- etiquette.html -->", "<h1>Bocal numéro 1</h1>", "// console", "lire(\"GET /bocal\");"], sortie: "Bocal numéro 1" },
      indices: [
        "L'une rend des données. L'autre rend le <em>nom</em> d'une page.",
        "Pour une page, on enlève un mot de quatre lettres.",
        "« REST », c'est pour le JSON."
      ],
      reussite: "La page s'ouvre : <em>Bocal numéro 1</em>. La feuille craque un peu. Elle a dormi très longtemps. Tout le monde se penche.",
      trouve: "Avec <code>@Controller</code>, la méthode rend le nom d'une page, et Thymeleaf la remplit."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "D'abord, une liste. Dans le modèle, il n'y a qu'une seule ligne, avec <em>Untel</em> écrit dedans, pour l'exemple. Dans la valise, le <code>Model</code>, il y a les noms.",
      demande: "<code>noms</code> contient Véronique, puis Narcisse. Quels mots s'affichent, un par ligne ?",
      montre: ["<ul>", "    <li th:each=\"nom : ${noms}\" th:text=\"${nom}\">Untel</li>", "</ul>"],
      reponses: ["Véronique\nNarcisse"],
      faux: [
        { t: "Untel", non: "Ce n'est qu'un exemple, pour voir à quoi ressemble la page. <code>th:text</code> le remplace." },
        { t: "Untel\nVéronique\nNarcisse", non: "La ligne d'exemple ne reste pas : c'est elle qu'on répète, avec un autre contenu." },
        { t: "Véronique", non: "Il y a deux noms dans la liste. <code>th:each</code> fait une ligne pour chacun." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, thymeleaf", "// Vitrine.java", "@Controller public class Vitrine { @GetMapping(\"/bocal\") public String bocal(Model model) { model.addAttribute(\"noms\", List.of(\"Véronique\", \"Narcisse\")); return \"etiquette\"; } }", "<!-- etiquette.html -->", "@", "// console", "lire(\"GET /bocal\");"] },
      indices: [
        "<code>th:each</code> répète la ligne, une fois par nom.",
        "<code>th:text</code> remplace ce qu'il y a dans la balise.",
        "Deux noms, donc deux lignes. L'exemple disparaît."
      ],
      reussite: "Trois cent douze noms. Chacun cherche le sien, et le trouve. Il y a aussi <em>Galanthe</em>, à la septième ligne. « On est tous <em>dans</em> le bocal ? » dit Hyacinthe.",
      trouve: "<code>th:each</code> répète une balise. Ce qui est écrit dedans n'est qu'un exemple, que <code>th:text</code> remplace."
    },
    {
      type: "toucher",
      recit: "Plus bas, une date. Et au-dessous, une ligne qu'on ne montre que dans certains cas. Maître Serfouette ne regarde pas. Il connaît la suite.",
      demande: "Dans la valise : <code>annee</code> vaut 1912, et <code>ouvert</code> vaut <code>false</code>. Que voit-on ?",
      montre: ["<p>Fermé en <b th:text=\"${annee}\">2000</b></p>", "<p th:if=\"${ouvert}\">Rouvert depuis.</p>", "<p th:unless=\"${ouvert}\">Jamais rouvert.</p>"],
      choix: [
        { t: "Fermé en 1912 Jamais rouvert.", oui: true },
        { t: "Fermé en 2000 Jamais rouvert.", non: "2000, c'est l'exemple. La vraie date est dans la valise." },
        { t: "Fermé en 1912 Rouvert depuis.", non: "<code>th:if</code> n'affiche la ligne que si c'est vrai. Or, <code>ouvert</code> est faux." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, thymeleaf", "// Vitrine.java", "@Controller public class Vitrine { @GetMapping(\"/bocal\") public String bocal(Model model) { model.addAttribute(\"annee\", 1912); model.addAttribute(\"ouvert\", false); return \"etiquette\"; } }", "<!-- etiquette.html -->", "@", "// console", "System.out.println(demander(\"GET /bocal\").body().replaceAll(\"<[^>]*>\", \"\").strip().replaceAll(\"\\\\s+\", \" \"));"], sortie: "Fermé en 1912 Jamais rouvert." },
      indices: [
        "D'abord la date : l'exemple, ou la valise ?",
        "<code>th:if</code> : si c'est vrai. <code>th:unless</code> : sauf si c'est vrai.",
        "<code>ouvert</code> est faux. Une seule des deux lignes reste."
      ],
      reussite: "Tu te souviens, maintenant. Sur l'étiquette du bocal, un des mots est plus pâle que les autres. Comme un mot d'exemple. Comme un mot que personne n'a jamais <em>remplacé</em>.",
      trouve: "<code>th:if</code> montre quand c'est vrai, <code>th:unless</code> quand c'est faux."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière ligne. <em>À terminer avant le 20 mars.</em> Le mot pâle, c'est <em>terminer</em>. Le vrai attend dans la valise, sous le nom <code>verbe</code>. Il attend depuis cent quinze ans.",
      demande: "Écris l'attribut qui remplace l'exemple par la valeur de <code>verbe</code>.",
      montre: ["<p>À <span @>terminer</span> avant le 20 mars.</p>"],
      reponses: ["th:text=\"${verbe}\""],
      faux: [
        { t: "th:text=\"verbe\"", non: "Sans <code>${…}</code>, Thymeleaf ne va rien chercher dans la valise : il écrit le mot « verbe »." },
        { t: "text=\"${verbe}\"", non: "Il manque deux lettres et deux points, devant. Sans eux, Thymeleaf ne le voit pas." },
        { t: "th:if=\"${verbe}\"", non: "Celui-là décide si l'on montre la balise. Il ne change pas ce qu'il y a dedans." }
      ],
      preuve: { lang: "thymeleaf", page: true, dans: ["// pom : web, thymeleaf", "// Vitrine.java", "@Controller public class Vitrine { @GetMapping(\"/bocal\") public String bocal(Model model) { model.addAttribute(\"verbe\", \"semer\"); return \"etiquette\"; } }", "<!-- etiquette.html -->", "@", "// console", "visiter(\"GET /bocal\");"], sortie: "<p>À <span>semer</span> avant le 20 mars.</p>" },
      indices: [
        "L'attribut qui remplace un contenu, tu viens de le lire deux fois.",
        "Il commence par <code>th:</code>, et sa valeur va entre guillemets.",
        "<code>th:t…=\"${…}\"</code>"
      ],
      reussite: "Le mot pâle s'efface. Un autre monte, bien noir, à sa place. « <em>Semer</em>, lit Marguerite. Semer… quoi ? » Le chat soupire. « <em>Bean</em>, dit-il. Haricot. Ou grain. Ou <em>graine</em>. Ça dépend des dictionnaires. »"
    }
  ],
  fin: "Un très, très long silence. Trois cent onze mains se lèvent, et touchent, pour la première fois, deux petites feuilles vertes. Les pots. Les arrosoirs. Les lampes. « Ce n'est pas un <em>uniforme</em> », dit Véronique.",
  acquis: "Tu sais rendre une page, répéter une ligne, et remplacer un exemple par le vrai mot.",
  suite: "Vous n'avez jamais fabriqué le printemps. Vous êtes des graines, dans un bocal, et l'étiquette disait quoi en faire. « Mais alors, demande Capucine, des graines de <em>quoi</em> ? » Le vieux magicien ouvre la bouche, et la referme. Cette fois, il va falloir tout raconter."
};
