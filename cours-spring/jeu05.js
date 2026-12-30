/* Leçon 5 — « Le Bureau du printemps », épisode 5 : @PathVariable, @RequestParam et sa valeur par défaut, ResponseEntity.notFound.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "L'autre chose",
  decor: "bureau-bruine",
  decorFin: "bureau-catalogue",
  avant: "Mme Bruine cherche « l'autre chose » du printemps. Elle a oublié le mot. Tison le connaît, mais chaque fois qu'il va le dire, il éternue.",
  debut: "Neuf heures. Elle est déjà là, avec son parapluie. « C'était petit, dit-elle. Ça ne servait à rien. C'est pour cela qu'on l'aimait. » Marguerite pose sur le comptoir le Grand Catalogue : tout ce qu'on peut commander au printemps, page par page, numéro par numéro.",
  but: "Cherche « l'autre chose » dans le catalogue.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Page 1, la pluie tiède. Page 2, le vent doux. Chaque page a son adresse, <code>/catalogue/1</code>, <code>/catalogue/2</code>… On ne va pas écrire une méthode par page !",
      demande: "Le numéro est <em>dans</em> le chemin. Quelle étiquette le recopie dans <code>page</code> ?",
      montre: ["@GetMapping(\"/catalogue/{page}\")", "public String lire(@ int page) {", "    return \"Page \" + page;", "}"],
      reponses: ["@PathVariable", "@PathVariable(\"page\")"],
      faux: [
        { t: "@RequestParam", non: "Celle-là lit ce qui suit le « ? ». Ici, le numéro fait partie de l'adresse." },
        { t: "@Value", non: "<code>@Value</code> lit les réglages du Bureau. Pas l'adresse du visiteur." }
      ],
      preuve: { lang: "spring", dans: ["// Guichet.java", "@RestController public class Guichet {", "@", "}", "// console", "visiter(\"GET /catalogue/3\");"], sortie: "Page 3" },
      indices: [
        "Les accolades marquent un trou dans le chemin.",
        "Chemin se dit « path ». Et ce morceau-là varie.",
        "<code>@Path…</code>, suivi de « variable », avec une majuscule."
      ],
      reussite: "Elle tourne les pages, une à une. La brise, les hirondelles, l'odeur de la terre mouillée. À chaque fois, elle secoue la tête, très poliment.",
      trouve: "Un trou <code>{x}</code> dans le chemin : <code>@PathVariable</code> en recopie la valeur."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On peut aussi trier le catalogue : par nom, ou par saison. « Comme vous préférez, madame ? » Elle hausse les épaules. « Oh, comme vous voulez. » Donc, elle ne précise rien.",
      demande: "Elle visite <code>/catalogue</code>, tout court. Qu'est-ce qui s'affiche ?",
      montre: ["@GetMapping(\"/catalogue\")", "public String tous(", "        @RequestParam(defaultValue = \"nom\") String tri) {", "    return \"Trié par \" + tri;", "}"],
      reponses: ["Trié par nom"],
      faux: [
        { t: "Trié par null", non: "Rien après l'adresse, c'est vrai. Mais on avait prévu ce cas." },
        { t: "Trié par tri", non: "<code>tri</code> est le nom du paramètre. On affiche sa <em>valeur</em>." }
      ],
      preuve: { lang: "spring", dans: ["// Guichet.java", "@RestController public class Guichet {", "@", "}", "// console", "visiter(\"GET /catalogue\");"] },
      indices: [
        "Il n'y a pas de « ? » dans l'adresse. Donc, pas de valeur envoyée.",
        "Dans ce cas, <code>defaultValue</code> parle à sa place.",
        "<code>Trié par</code>, puis ce qu'il y a entre les guillemets de <code>defaultValue</code>."
      ],
      reussite: "A, averse. B, brise. Soudain, elle s'arrête. Entre la page 6 et la page 8, il n'y a pas de page 7. On l'a découpée. Proprement, aux ciseaux.",
      trouve: "<code>@RequestParam</code> lit ce qui suit le « ? » ; <code>defaultValue</code> sert quand il n'y a rien."
    },
    {
      type: "toucher", code: true,
      recit: "La page 7 a pourtant toujours son adresse. Mais derrière, il n'y a plus rien. Répondre « tout va bien » avec une feuille blanche, ce serait mentir.",
      demande: "Que faut-il répondre quand la page n'existe plus ?",
      montre: ["public ResponseEntity<String> lire(@PathVariable int page) {", "    String texte = pages.get(page);", "    if (texte == null) {", "        return @;", "    }", "    return ResponseEntity.ok(texte);", "}"],
      choix: [
        { t: "ResponseEntity.ok(texte)", non: "200, tout va bien… et une page vide. C'est trompeur." },
        { t: "null", non: "Un <code>null</code> part en 200, sans rien dedans. Elle attendrait longtemps." },
        { t: "ResponseEntity.notFound().build()", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// Guichet.java", "@RestController public class Guichet {", "Map<Integer, String> pages = Map.of(6, \"la rosée\", 8, \"les jours longs\");", "@GetMapping(\"/catalogue/{page}\")", "@", "}", "// console", "visiter(\"GET /catalogue/7\");"], sortie: "404" },
      indices: [
        "Un code dit au visiteur : « ça n'existe pas ».",
        "Introuvable, en anglais.",
        "Celui qui finit par <code>build()</code> fabrique une réponse sans rien dedans."
      ],
      reussite: "<em>404.</em> Mme Bruine passe le doigt sur le bord coupé. Un minuscule coin de papier est resté. Il est rouge. D'un rouge qu'on ne fait pas, ici.",
      trouve: "Ce qui n'existe pas se dit franchement : <code>ResponseEntity.notFound().build()</code>, un 404."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Si je retrouvais le <em>mot</em>… » soupire-t-elle. Bonne idée : on ouvre une recherche. Elle y essaiera tout ce qui lui passe par la tête : <code>/recherche?mot=…</code>",
      demande: "Écris le paramètre : un texte, nommé <code>mot</code>, lu après le « ? ».",
      montre: ["@GetMapping(\"/recherche\")", "public String recherche(@) {", "    return \"On cherche : \" + mot;", "}"],
      reponses: ["@RequestParam String mot", "@RequestParam(\"mot\") String mot"],
      faux: [
        { t: "@PathVariable String mot", non: "Il n'y a pas de trou <code>{mot}</code> dans le chemin. Le mot arrive après le « ? »." },
        { t: "@RequestParam mot", non: "Et son type ? C'est un texte." },
        { t: "String mot", marche: true, non: "Spring devinerait, cette fois. Mais dis-le clairement, avec l'étiquette." }
      ],
      preuve: { lang: "spring", dans: ["// Guichet.java", "@RestController public class Guichet {", "@", "}", "// console", "visiter(\"GET /recherche?mot=petit\");"], sortie: "On cherche : petit" },
      indices: [
        "Trois morceaux : l'étiquette, le type, le nom.",
        "L'étiquette dit « paramètre de la requête », en anglais.",
        "<code>@Request…</code>, puis <code>String</code>, puis le nom."
      ],
      reussite: "Elle essaie <em>petit</em>. Elle essaie <em>joli</em>. Toute la queue s'y met : <em>inutile</em>, <em>sent bon</em>, <em>qu'on offre</em>. Rien. Que des 404."
    }
  ],
  fin: "Le soir, tu recolles le coin de papier rouge au bord de la page 7. M. Ponceau, de l'atelier des Rouges, passe par là. Il s'arrête. « C'est drôle, dit-il. Toute ma vie, j'ai appris à faire du rouge. Personne ne m'a jamais dit <em>pour quoi</em>. »",
  acquis: "Tu sais lire un morceau d'adresse, un paramètre, et répondre 404 quand il n'y a rien.",
  suite: "« Il y a le formulaire 12, dit Marguerite. Réclamation. — Oh, je ne voudrais pas déranger, dit Mme Bruine. D'ailleurs, je l'ai déjà rempli. » Elle réfléchit. « L'an dernier. Et celui d'avant. Et ma mère aussi. » Où sont donc passées toutes ces réclamations ?"
};
