/* Leçon 12 — « Le Bureau du printemps », épisode 12 : @NotBlank, @Valid oublié, @Min et sa borne, @Valid.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "La visiteuse sans nom",
  decor: "bureau-visiteuse",
  decorFin: "bureau-nom",
  avant: "Galanthe est sortie, pieds nus. Et dehors, la nuit, passe quelque chose d'immense et de blanc.",
  debut: "Minuit. On frappe à la porte. Trois coups, très polis. Le chat a doublé de volume. Par la fente du guichet entre un froid terrible, et une voix douce : « Bonsoir. Je voudrais savoir si <em>elles</em> vont bien. » Tu pousses un formulaire de visite. Il gèle aussitôt.",
  but: "Fais remplir son formulaire à la visiteuse.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Première case : le nom. Elle prend la plume, elle hésite longtemps, et elle rend la feuille. Dans la case, il y a trois espaces. Rien d'autre. « C'est tout ce que je peux écrire », dit-elle.",
      demande: "Quelle contrainte refuse un nom fait d'espaces ?",
      montre: ["public class VisiteDto {", "    @", "    private String nom;", "", "    public String getNom() { return nom; }", "    public void setNom(String nom) { this.nom = nom; }", "}"],
      choix: [
        { t: "@NotNull", non: "Trois espaces, ce n'est pas <code>null</code>. La feuille passerait." },
        { t: "@NotEmpty", non: "Trois espaces, ce sont trois caractères : ce n'est pas vide. La feuille passerait." },
        { t: "@NotBlank", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, validation", "// VisiteDto.java", "@", "// Guichet.java", "@RestController public class Guichet { @PostMapping(\"/visites\") public ResponseEntity<Void> entrer(@Valid @RequestBody VisiteDto dto) { return ResponseEntity.status(201).build(); } }", "// console", "codes(\"POST /visites {\\\"nom\\\":\\\"   \\\"}\");"], sortie: "400" },
      indices: [
        "Trois refus différents : l'absence, le vide, et le blanc.",
        "Un texte fait d'espaces n'est ni absent, ni vide.",
        "« Blank », en anglais, c'est une page blanche."
      ],
      reussite: "La contrainte est posée. « Votre nom est obligatoire, madame. — Je sais, dit la voix. Je le comprends très bien. » De l'autre côté, on entend quelque chose qui goutte.",
      trouve: "<code>@NotBlank</code> refuse l'absence, le vide, et les espaces."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Marguerite relit tout. La contrainte est bien sur la classe. Elle relit le guichet. Elle tamponne, elle hésite. Oui. Non. « Normalement, dit-elle, ça <em>devrait</em> refuser. »",
      demande: "La visiteuse renvoie ses trois espaces. Quel code reçoit-elle ?",
      montre: ["// VisiteDto : @NotBlank String nom", "@PostMapping(\"/visites\")", "public ResponseEntity<Void> entrer(", "        @RequestBody VisiteDto dto) {", "    return ResponseEntity.status(201).build();", "}"],
      reponses: ["201"],
      faux: [
        { t: "400", non: "Il faudrait que quelqu'un <em>vérifie</em>. Regarde bien le paramètre : une étiquette manque." },
        { t: "200", non: "La méthode choisit elle-même son code. Il est écrit dans son <code>return</code>." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, validation", "// VisiteDto.java", "public class VisiteDto { @NotBlank private String nom; public String getNom() { return nom; } public void setNom(String n) { nom = n; } }", "// Guichet.java", "@RestController public class Guichet {", "@", "}", "// console", "codes(\"POST /visites {\\\"nom\\\":\\\"   \\\"}\");"] },
      indices: [
        "Une contrainte, à elle seule, ne fait rien : il faut la déclencher.",
        "Cherche qui la déclenche, dans ce guichet. Personne.",
        "Donc la méthode s'exécute, et rend son propre code."
      ],
      reussite: "<em>Créée.</em> La serrure tourne toute seule ! Une griffe blanche se glisse dans l'entrée. Le chat se jette sur la porte et la referme. « La contrainte était <strong>DÉCORATIVE</strong> ! » hurle-t-il.",
      trouve: "Sans la bonne étiquette sur le paramètre, les contraintes du DTO ne servent à rien."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Deuxième case : la température. « Je suis à moins trente, dit la voix. C'est trop froid, n'est-ce pas ? » Un long silence. Un très grand effort. « Pour elles, je peux monter jusqu'à zéro. »",
      demande: "Cette fois, tout est vérifié. Elle envoie <code>0</code>. Quel code reçoit-elle ?",
      montre: ["// dans VisiteDto", "@Min(value = 0, message = \"Trop froid pour entrer\")", "private int degres;", "", "// si le formulaire est accepté : 201", "// sinon : 400"],
      reponses: ["201"],
      faux: [
        { t: "400", non: "Le minimum est permis. <code>@Min(0)</code> refuse −1, mais il accepte zéro, tout juste." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, validation", "// VisiteDto.java", "public class VisiteDto {", "@", "public int getDegres() { return degres; } public void setDegres(int d) { degres = d; } }", "// Guichet.java", "@RestController public class Guichet { @PostMapping(\"/visites\") public ResponseEntity<Void> entrer(@Valid @RequestBody VisiteDto dto) { return ResponseEntity.status(201).build(); } }", "// console", "codes(\"POST /visites {\\\"degres\\\":0}\");"] },
      indices: [
        "Un minimum : la plus petite valeur… permise, ou interdite ?",
        "« Au moins zéro ». Zéro en fait partie.",
        "Le formulaire est donc accepté."
      ],
      reussite: "Zéro, tout juste. La glace du comptoir se met à luire, et ne fond pas. « Je ne peux pas faire mieux », dit la voix, très bas. On dirait qu'elle s'excuse.",
      trouve: "<code>@Min</code> et <code>@Max</code> acceptent leur propre valeur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le chat a tiré une chaise contre la porte. « Réparez-moi ça, dit-il. <em>Maintenant.</em> » Le corps de la requête est bien lu. Il faut aussi qu'il soit vérifié, avant d'entrer.",
      demande: "Écris le paramètre entier : le <code>VisiteDto dto</code>, lu dans le corps, et vérifié.",
      montre: ["@PostMapping(\"/visites\")", "public ResponseEntity<Void> entrer(@) {", "    return ResponseEntity.status(201).build();", "}"],
      reponses: ["@Valid @RequestBody VisiteDto dto", "@RequestBody @Valid VisiteDto dto"],
      faux: [
        { t: "@RequestBody VisiteDto dto", non: "C'est ce qu'il y avait tout à l'heure. Personne ne vérifie !" },
        { t: "@Valid VisiteDto dto", non: "Vérifié, oui. Mais on ne lit plus le corps : le formulaire arrive toujours vide." },
        { t: "@NotBlank @RequestBody VisiteDto dto", non: "Cette contrainte-là va sur un texte. Ici, on veut déclencher <em>toutes</em> celles de la fiche." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["// pom : web, validation", "// VisiteDto.java", "public class VisiteDto { @NotBlank private String nom; public String getNom() { return nom; } public void setNom(String n) { nom = n; } }", "// Guichet.java", "@RestController public class Guichet {", "@", "}", "// console", "codes(\"POST /visites {\\\"nom\\\":\\\"   \\\"}\", \"POST /visites {\\\"nom\\\":\\\"Tison\\\"}\");"], sortie: "400\n201" },
      indices: [
        "Deux étiquettes, puis le type, puis le nom.",
        "La première veut dire « valide », en anglais.",
        "<code>@V… @Request… VisiteDto dto</code>"
      ],
      reussite: "<em>400.</em> La serrure se bloque. Un silence. « J'en ai un, de nom, dit la voix. Mais quand je le dis, tout le monde s'enfuit. »"
    }
  ],
  fin: "Sur la vitre du guichet, une griffe se met à écrire. Lentement. À l'envers, pour que tu puisses lire. G. É. L. Puis le reste, d'un trait : <strong>GÉLIVURE</strong>. Et dessous, un tout petit dessin, à moitié fondu, que personne n'a le temps de regarder.",
  acquis: "Tu sais poser des contraintes sur un formulaire, et tu sais qu'elles dorment tant qu'on ne les déclenche pas.",
  suite: "Un fracas de pots renversés. Trois cent onze employés sont sous les tables. « La <strong>Gelée</strong>, souffle Marguerite. C'est <em>elle</em>. » Elle ne dit pas non. Un papier tombe du tuyau. L'écriture tremble si fort qu'on la reconnaît à peine : <em>N'OUVREZ JAMAIS.</em>"
};
