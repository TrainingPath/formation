/* Leçon 8 — « Dragons à louer », épisode 8 : Bean Validation, @Valid, un message d'erreur neutre, un test par refus.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "De la pommade",
  decor: "relais-voiture",
  decorFin: "relais-pommade",
  avant: "Les dragons fondent à vue d'œil, et tout le royaume l'a vu dans la vitrine. Maître Barème a fait venir un spécialiste.",
  debut: "« Docteur Pommade, magicien, médecin des grands de ce monde. » Gants blancs, haut-de-forme, voix de miel. Il se penche sur le mètre de Maître Barème : « Quelle <em>précision</em>. » Maître Barème rougit jusqu'à la pointe du chapeau. « Il… il faut vous inscrire, bredouille-t-il. C'est la règle. »",
  but: "Contrôler tout ce qui entre, avant d'y toucher.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Le docteur remplit quatre formulaires, d'une plume distraite. Trois fois, l'oie Capitoline fait « couac ». Trois fois, il sourit. « Il sourit <em>toujours</em> », remarque Tison.",
      demande: "Un seul des quatre passe. Lequel ?",
      montre: ["record SoinForm(", "  @NotBlank String medecin,", "  @NotNull @Positive BigDecimal prix,", "  @PositiveOrZero int pots) { }", "", "// POST /api/soins", "@"],
      choix: [
        { t: "{\"medecin\":\"   \",\"prix\":5,\"pots\":21}", non: "Trois espaces, ce n'est pas un nom. <code>@NotBlank</code> ne s'y laisse pas prendre." },
        { t: "{\"medecin\":\"Pommade\",\"prix\":0,\"pots\":21}", non: "Gratuit ? <code>@Positive</code> veut <em>plus</em> que zéro. Et méfie-toi de ce qui est gratuit." },
        { t: "{\"medecin\":\"Pommade\",\"pots\":21}", non: "Il a « oublié » le prix. <code>@NotNull</code>, lui, n'oublie pas." },
        { t: "{\"medecin\":\"Pommade\",\"prix\":5,\"pots\":0}", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, validation", "// SoinForm.java", "public record SoinForm(@NotBlank String medecin, @NotNull @Positive BigDecimal prix, @PositiveOrZero int pots) { }", "// Guichet.java", "@RestController class Guichet { @PostMapping(\"/api/soins\") @ResponseStatus(HttpStatus.CREATED) String inscrire(@Valid @RequestBody SoinForm form) { return \"inscrit\"; } }", "// console", "String t = \"\"\"", "@", "\"\"\"; codes(\"POST /api/soins \" + t.substring(t.indexOf(\"soins\") + 5).strip());"], sortie: "201" },
      indices: [
        "Une règle par ligne. Prends les formulaires un par un.",
        "« Positif » exclut le zéro. « Positif ou zéro » l'accepte.",
        "Qui a un nom, et un prix qui n'est pas nul ?"
      ],
      reussite: "Zéro pot : c'est permis, il n'a encore rien ouvert. « Tout est valide », dit l'écran. Retiens bien ce mot. Il veut dire <em>bien rempli</em>. Rien de plus.",
      trouve: "« Valide » veut dire bien rempli. Pas honnête."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Encore faut-il que quelqu'un les lise, ces règles. Pour l'instant, elles sont accrochées à la fiche, très jolies, et le formulaire passe devant sans s'arrêter.",
      demande: "Écris l'étiquette qui déclenche les contrôles.",
      montre: ["@PostMapping(\"/api/soins\")", "String inscrire(", "    @ @RequestBody SoinForm form) {", "  return \"inscrit\";", "}"],
      reponses: ["@Valid"],
      faux: [
        { t: "@NotNull", non: "Elle dit que la fiche doit exister. Pas qu'il faut la <em>lire</em>." },
        { t: "Valid", non: "Une étiquette, en Java, porte une arobase. Sinon, c'est un mot perdu." },
        { t: "@Override", non: "On ne redéfinit rien. On veut valider ce qui entre." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, validation", "// SoinForm.java", "public record SoinForm(@NotBlank String medecin, @NotNull @Positive BigDecimal prix, @PositiveOrZero int pots) { }", "// Guichet.java", "@RestController class Guichet {", "@", "}", "// console", "codes(\"POST /api/soins {\\\"medecin\\\":\\\"   \\\",\\\"prix\\\":5,\\\"pots\\\":21}\");"], sortie: "400" },
      indices: [
        "C'est le mot que l'écran vient de dire, en anglais.",
        "Cinq lettres, après l'arobase.",
        "<code>@Va…</code>"
      ],
      reussite: "<code>400</code> : mal rempli, on n'entre pas. Et la méthode n'a même pas commencé. Le docteur admire la porte. « Quelle belle serrure. »",
      trouve: "Sans <code>@Valid</code>, les règles sont décoratives."
    },
    {
      type: "toucher", code: true,
      recit: "Le docteur demande la fiche du dragon n° 99. Il n'existe pas. L'application s'excuse, et raconte sa vie : le nom de nos classes, de nos tables, de nos tiroirs. Il lit cela avec <em>beaucoup</em> d'intérêt.",
      demande: "Que devait-on lui répondre ?",
      montre: ["@ExceptionHandler(", "    EntityNotFoundException.class)", "@ResponseStatus(HttpStatus.NOT_FOUND)", "Map<String, String> introuvable(", "    EntityNotFoundException e) {", "  return Map.of(\"erreur\", @);", "}"],
      choix: [
        { t: "e.getMessage()", non: "« Unable to find bureau.Dragon… » : il apprend comment s'appellent nos tiroirs." },
        { t: "\"Introuvable\"", oui: true },
        { t: "e.toString()", non: "Le même détail, avec le nom de l'erreur en cadeau." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, data-jpa, h2", "// GestionErreurs.java", "@RestControllerAdvice class GestionErreurs {", "@", "}", "// Guichet.java", "@RestController class Guichet { @GetMapping(\"/api/dragons/{id}\") String un(@PathVariable Long id) { throw new EntityNotFoundException(\"Unable to find bureau.Dragon with id \" + id); } }", "// console", "visiter(\"GET /api/dragons/99\");"], sortie: "404 {\"erreur\":\"Introuvable\"}" },
      indices: [
        "Moins on en dit, mieux on se porte.",
        "<code>e</code> connaît tous nos secrets de fabrication.",
        "Un seul de ces trois ne parle pas de nous."
      ],
      reussite: "« Introuvable. » Un mot, et c'est tout. Le détail reste dans nos journaux à nous. Le docteur referme son petit carnet.",
      trouve: "Dehors, un message neutre. Le détail reste dans nos journaux."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière chose, la plus importante. Si quelqu'un, un jour, enlève l'étiquette qui valide, l'oie doit crier. On envoie donc, exprès, un formulaire sans nom.",
      demande: "Exige le refus : une requête mal formée.",
      montre: ["mockMvc.perform(post(\"/api/soins\")", "    .contentType(APPLICATION_JSON)", "    .content(\"\"\"", "      {\"medecin\":\"\",\"prix\":5,\"pots\":1}", "      \"\"\"))", "  .andExpect(@);"],
      reponses: ["status().isBadRequest()", "status().is(400)"],
      faux: [
        { t: "status().isOk()", non: "Alors le test <em>exige</em> qu'on accepte un médecin sans nom." },
        { t: "status().isNotFound()", non: "L'adresse existe. C'est le formulaire qui ne va pas." },
        { t: "isBadRequest()", non: "De quoi parles-tu ? Du statut. Dis-le d'abord." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, validation, test", "// SoinForm.java", "public record SoinForm(@NotBlank String medecin, @NotNull @Positive BigDecimal prix, @PositiveOrZero int pots) { }", "// Guichet.java", "@RestController class Guichet { @PostMapping(\"/api/soins\") @ResponseStatus(HttpStatus.CREATED) String inscrire(@Valid @RequestBody SoinForm form) { return \"inscrit\"; } }", "// SoinTest.java", "@SpringBootTest @AutoConfigureMockMvc class SoinTest { @Autowired MockMvc mockMvc; @Test void refuseSansNom() throws Exception {", "@", "} }", "// console", "couleur(SoinTest.class);"], sortie: "vert" },
      indices: [
        "D'abord le statut, ensuite ce qu'il doit être.",
        "« Mauvaise demande », en anglais. C'est le code 400.",
        "<code>status().isBad…()</code>"
      ],
      reussite: "Vert. La porte est très bien gardée. Le docteur, lui, est déjà à l'intérieur."
    }
  ],
  fin: "Le soir, il fait sa tournée : un pot, un gant, de grands gestes ronds, un murmure à l'oreille. Au matin, Grandiose a repris huit mètres ! Maître Barème pleure de joie sur son mètre. « Mais que leur faites-vous ? — Oh, trois fois rien, dit le docteur. Je leur passe de la pommade. »",
  acquis: "Tu sais valider ce qui entre, refuser avec le bon code, et n'en dire jamais trop.",
  suite: "Le royaume entier veut voir ça. Esquive, la princesse Opaline, le Trésorier du roi : chacun réclame un compte. « Un compte, dit Maître Barème, c'est un badge et un mot de passe. » Il est ravi. Le sien, c'est 31."
};
