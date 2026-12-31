/* Leçon 7 — « Le Bureau du printemps », épisode 7 : les trois couches, le sens des dépendances, la règle dans le service.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "On ne saute pas d'étage",
  decor: "bureau-etages",
  decorFin: "bureau-bocal",
  avant: "Depuis 1913, toute la vallée écrit la même chose au Bureau : il manque quelque chose au printemps.",
  debut: "Le Bureau a trois étages. En haut, les guichets : on reçoit, on répond. Au milieu, les ateliers : on décide. En bas, la réserve : on range. « Et l'on ne descend que d'un étage à la fois, dit Narcisse. Sinon, c'est l'anarchie. » Toi, tu veux aller tout en bas.",
  but: "Descends jusqu'à la réserve, étage par étage.",
  etapes: [
    {
      type: "toucher",
      recit: "Sur le palier, un plan. Chaque classe y dit de qui elle a besoin. Les guichets sont des <code>@RestController</code>, les ateliers des <code>@Service</code>, les réserves des <code>@Repository</code>. Quelqu'un a triché.",
      demande: "Quelle classe saute un étage ?",
      montre: ["@RestController class GuichetBleus {", "    GuichetBleus(AtelierBleus a) { }", "}", "@RestController class GuichetPluies {", "    GuichetPluies(ReservePluies r) { }", "}", "@Service class AtelierBleus {", "    AtelierBleus(ReserveBleus r) { }", "}"],
      choix: [
        { t: "GuichetBleus", non: "Du guichet à l'atelier : un étage, tout va bien." },
        { t: "GuichetPluies", oui: true },
        { t: "AtelierBleus", non: "De l'atelier à la réserve : un étage, tout va bien." }
      ],
      preuve: { lang: "spring", dans: ["// Plan.java", "@", "@Repository class ReserveBleus { }", "@Repository class ReservePluies { }", "// console", "ToIntFunction<Class<?>> etage = c -> c.isAnnotationPresent(RestController.class) ? 2 : c.isAnnotationPresent(Service.class) ? 1 : 0;", "for (Class<?> c : List.of(GuichetBleus.class, GuichetPluies.class, AtelierBleus.class)) for (Class<?> d : c.getDeclaredConstructors()[0].getParameterTypes()) if (etage.applyAsInt(c) - etage.applyAsInt(d) > 1) System.out.println(c.getSimpleName());"], sortie: "GuichetPluies" },
      indices: [
        "Regarde ce que chaque constructeur demande.",
        "Guichet, puis atelier, puis réserve. Toujours dans cet ordre.",
        "Un guichet va directement voir une réserve."
      ],
      reussite: "Les Pluies prenaient l'ascenseur ! « Du guichet à la réserve, sans demander l'avis de l'atelier ! » s'étrangle Narcisse. C'est donc pour cela qu'il pleut n'importe comment, en mars.",
      trouve: "Contrôleur, service, repository : on ne demande qu'à l'étage juste en dessous."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Premier palier : l'atelier des Pluies. Au mur, la règle : cinq averses par jour, pas une de plus. Le guichet ne la connaît pas. La réserve non plus. C'est ici qu'on décide.",
      demande: "Il est tombé cinq averses. On en demande une autre. Qu'est-ce qui s'affiche ?",
      montre: ["// Atelier.java", "@Service", "public class Atelier {", "    public String pleuvoir(int averses) {", "        if (averses >= 5) {", "            throw new TropDePluieException();", "        }", "        return \"Il pleut.\";", "    }", "}", "// console", "try {", "    System.out.println(atelier.pleuvoir(5));", "} catch (TropDePluieException e) {", "    System.out.println(\"Refusé.\");", "}"],
      reponses: ["Refusé."],
      faux: [
        { t: "Il pleut.", non: "Cinq, c'est déjà le plafond : <code>&gt;=</code> l'arrête." },
        { t: "Il pleut.\nRefusé.", non: "Quand l'exception part, la ligne en cours s'arrête net. On n'affiche que la suite." }
      ],
      preuve: { lang: "spring", dans: ["// TropDePluieException.java", "public class TropDePluieException extends RuntimeException { }", "// console", "var atelier = bean(Atelier.class);", "@"] },
      indices: [
        "Cinq est-il plus grand ou égal à cinq ?",
        "<code>throw</code> quitte la méthode sur-le-champ.",
        "Quelqu'un attrape l'exception, et affiche un seul mot."
      ],
      reussite: "Le nuage rentre dans son placard, vexé. La cheffe d'atelier te regarde de haut en bas. « Vous cherchez la réserve ? Alors, demandez-le <em>comme il faut</em>. »",
      trouve: "Les règles vivent dans le service. Il ne sait rien du web : il décide, ou il lève une exception."
    },
    {
      type: "ordonner",
      recit: "Elle t'explique le trajet d'une demande, sur un coin de nappe. Elle descend, elle remonte. « Et la réponse part toujours d'où elle est entrée. »",
      demande: "Une commande de vert arrive et aboutit. Dans quel ordre cela se passe-t-il ?",
      morceaux: ["Le guichet reçoit la requête.", "L'atelier vérifie la règle.", "La réserve range la commande.", "Le guichet répond 201."],
      preuve: { lang: "spring", dans: ["// Verts.java", "@RestController class GuichetVerts { final AtelierVerts atelier; GuichetVerts(AtelierVerts a) { atelier = a; } @PostMapping(\"/verts\") ResponseEntity<String> commander() { Reserve.vu.add(\"Le guichet reçoit la requête.\"); atelier.preparer(); Reserve.vu.add(\"Le guichet répond 201.\"); return ResponseEntity.status(201).build(); } }", "@Service class AtelierVerts { final Reserve reserve; AtelierVerts(Reserve r) { reserve = r; } void preparer() { Reserve.vu.add(\"L'atelier vérifie la règle.\"); reserve.ranger(); } }", "@Repository class Reserve { static final List<String> vu = new ArrayList<>(); void ranger() { vu.add(\"La réserve range la commande.\"); } }", "// console", "codes(\"POST /verts\");", "System.out.println(String.join(\"\\n\", Reserve.vu).equals(\"\"\"", "@", "\"\"\".strip()) ? \"C'est le bon trajet.\" : \"Ce n'est pas ce qui s'est passé.\");"], sortie: "201\nC'est le bon trajet." },
      indices: [
        "Qui voit le visiteur en premier ? Le même que celui qui le voit en dernier.",
        "On ne range rien avant d'avoir vérifié.",
        "Guichet, atelier, réserve, puis retour au guichet."
      ],
      reussite: "« Vous voyez, dit-elle, quand on demande gentiment. » Elle te tend un jeton de cuivre, avec un numéro. C'est celui de la réserve.",
      trouve: "Une requête descend couche par couche, et la réponse repart par le contrôleur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il ne reste qu'à passer la commande. Tu es au guichet, tu as un <code>numero</code>. La réserve s'ouvre d'en bas. Et tu n'as droit qu'à l'étage du dessous.",
      demande: "Écris la ligne : le guichet rend au visiteur ce que répond <code>atelier</code>, méthode <code>ouvrir</code>, pour ce <code>numero</code>.",
      montre: ["@GetMapping(\"/reserve/{numero}\")", "public String voir(@PathVariable int numero) {", "    @", "}"],
      reponses: ["return atelier.ouvrir(numero);"],
      faux: [
        { t: "return reserve.ouvrir(numero);", non: "Un étage de sauté ! Tout l'escalier a tremblé." },
        { t: "atelier.ouvrir(numero);", non: "Et la réponse ? Il faut la rendre au visiteur." },
        { t: "return new Atelier().ouvrir(numero);", non: "Un <code>new</code> ! Cet atelier-là ne connaît aucune réserve. Le tien t'a déjà été apporté." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["// Etages.java", "@Repository class Reserve { String ouvrir(int n) { return \"La porte \" + n + \" s'ouvre.\"; } }", "@Service class Atelier { final Reserve reserve; Atelier(Reserve r) { reserve = r; } String ouvrir(int n) { return reserve.ouvrir(n); } }", "// Guichet.java", "@RestController public class Guichet { private final Atelier atelier; public Guichet(Atelier atelier) { this.atelier = atelier; }", "@", "}", "// console", "visiter(\"GET /reserve/7\");"], sortie: "La porte 7 s'ouvre." },
      indices: [
        "Le guichet ne décide rien : il transmet, et il rend la réponse.",
        "Commence par <code>return</code>.",
        "<code>return atelier.…(…);</code>"
      ],
      reussite: "La porte du bas s'ouvre. Il fait tiède, il fait sombre, et l'air sent la terre après la pluie. Capucine ferme les yeux. « Je <em>connais</em> cette odeur », dit-elle."
    }
  ],
  fin: "La réserve est ronde, et le bocal la traverse de bas en haut : c'est celui du hall. D'ici, on en voit le fond, et l'étiquette, en grand. <em>À terminer avant le 20 mars.</em> « Terminer <em>quoi</em> ? » demande Tison. C'est vrai. Ce n'est écrit nulle part.",
  acquis: "Tu sais ranger ton code en trois étages, et mettre chaque règle au bon endroit.",
  suite: "Contre le mur, un registre grand comme une table. Sur la couverture : <em>PERSONNEL</em>. À côté, un thermomètre, un arrosoir tout neuf, et une chaise. Sur la chaise, un coussin encore chaud. Quelqu'un était là, il y a une minute. Quelqu'un vient les regarder."
};
