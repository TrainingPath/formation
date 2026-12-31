/* Leçon 13 — « Le Bureau du printemps », épisode 13 : @RestControllerAdvice, @ExceptionHandler, 404, 409, le filet final.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "Une erreur interne est survenue",
  decor: "bureau-tubes",
  decorFin: "bureau-billets",
  avant: "La visiteuse de la nuit s'appelle Gélivure. C'est la Gelée. La Direction a écrit : n'ouvrez jamais.",
  debut: "Tu as des questions. Où est Galanthe ? Que s'est-il passé en 1912 ? Pourquoi la Gelée connaît-elle vos noms ? Tu les glisses une à une dans le tuyau de la Direction. Une à une, les réponses retombent. Trois fois la même : <em>Une erreur interne est survenue.</em>",
  but: "Trouve ce que cachent les réponses de la Direction.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Derrière le tuyau, il y a une classe. Une seule, pour tout le Bureau. Quand un atelier lève une exception, c'est elle qui l'attrape au vol, et qui rédige la réponse.",
      demande: "On demande l'employé 312, qui n'existe pas. Quel code reçoit-on ?",
      montre: ["@RestControllerAdvice", "public class Reponses {", "    @ExceptionHandler(IntrouvableException.class)", "    @ResponseStatus(HttpStatus.NOT_FOUND)", "    public String introuvable(IntrouvableException e) {", "        return e.getMessage();", "    }", "}"],
      reponses: ["404"],
      faux: [
        { t: "500", non: "Ce serait le cas si personne n'attrapait l'exception. Ici, quelqu'un l'attend." },
        { t: "200", non: "La méthode porte une étiquette qui choisit le code. Traduis-la." }
      ],
      preuve: { lang: "spring", dans: ["// IntrouvableException.java", "public class IntrouvableException extends RuntimeException { public IntrouvableException(Long id) { super(\"Introuvable : \" + id); } }", "// Guichet.java", "@RestController public class Guichet { @GetMapping(\"/employes/{id}\") public String voir(@PathVariable Long id) { throw new IntrouvableException(id); } }", "// Reponses.java", "@", "// console", "codes(\"GET /employes/312\");"] },
      indices: [
        "<code>@ResponseStatus</code> choisit le code de la réponse.",
        "NOT FOUND, en français : introuvable.",
        "Tu l'as déjà envoyé à Mme Bruine, pour la page 7."
      ],
      reussite: "Celle-là, au moins, est franche. Tu continues à lire. Il y a une méthode pour chaque ennui, et chaque ennui a son code. C'est même très bien rangé.",
      trouve: "<code>@ExceptionHandler</code> attrape un type d'exception, dans toute l'application, et rédige la réponse."
    },
    {
      type: "toucher", code: true,
      recit: "Narcisse, justement, réclame le pot 40. Le pot existe. Sa demande est bien remplie. Seulement, Hyacinthe est déjà dedans. « Qu'il se <em>pousse</em> ! » dit Narcisse.",
      demande: "Quel statut pour un conflit avec une règle ?",
      montre: ["@ExceptionHandler(PotDejaPrisException.class)", "@ResponseStatus(HttpStatus.@)", "public String conflit(PotDejaPrisException e) {", "    return \"Il y a déjà quelqu'un.\";", "}"],
      choix: [
        { t: "NOT_FOUND", non: "Le pot existe très bien. Le problème, c'est ce qu'il y a dedans." },
        { t: "CONFLICT", oui: true },
        { t: "BAD_REQUEST", non: "Sa demande est bien écrite. C'est la situation qui coince." }
      ],
      preuve: { lang: "spring", dans: ["// PotDejaPrisException.java", "public class PotDejaPrisException extends RuntimeException { }", "// Guichet.java", "@RestController public class Guichet { @PostMapping(\"/pots/40\") public String prendre() { throw new PotDejaPrisException(); } }", "// Reponses.java", "@RestControllerAdvice public class Reponses {", "@", "}", "// console", "visiter(\"POST /pots/40\");"], sortie: "409 Il y a déjà quelqu'un." },
      indices: [
        "Trois familles : introuvable, mal demandé, ou impossible en ce moment.",
        "Deux personnes pour une place.",
        "En anglais, c'est presque le même mot."
      ],
      reussite: "<em>409.</em> Narcisse repart en grommelant. Il ne sait pas pourquoi il voulait ce pot-là. « Il est mieux exposé », dit-il. Exposé à <em>quoi</em> ? Il n'y a que des lampes.",
      trouve: "Introuvable, 404. Règle violée, 409. Donnée invalide, 400. Imprévu, 500."
    },
    {
      type: "toucher",
      recit: "Plus bas, le filet final : il attrape tout le reste. Tu poses ta question sur 1912, et tu écoutes contre la cloison. Un craquement. Quelque chose vient de planter, à l'intérieur.",
      demande: "Que reçoit le visiteur ?",
      montre: ["// l'exception levée, à l'intérieur :", "// \"table POTS, colonne SEMIS : vide depuis 1912\"", "", "@ExceptionHandler(Exception.class)", "@ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)", "public String imprevu(Exception e) {", "    // le vrai message reste ici, dans le journal", "    return \"Une erreur interne est survenue\";", "}"],
      choix: [
        { t: "500 table POTS, colonne SEMIS : vide depuis 1912", non: "Heureusement que non ! Dehors, on ne montre jamais l'intérieur de la maison." },
        { t: "500 Une erreur interne est survenue", oui: true },
        { t: "404 Une erreur interne est survenue", non: "Rien n'était introuvable. C'est le Bureau qui a trébuché." }
      ],
      preuve: { lang: "spring", dans: ["// Guichet.java", "@RestController public class Guichet { @GetMapping(\"/1912\") public String annee() { throw new IllegalStateException(\"table POTS, colonne SEMIS : vide depuis 1912\"); } }", "// Reponses.java", "@RestControllerAdvice public class Reponses {", "@", "}", "// console", "visiter(\"GET /1912\");"], sortie: "500 Une erreur interne est survenue" },
      indices: [
        "Le message technique et la réponse sont deux choses différentes.",
        "Que rend la méthode, exactement ?",
        "INTERNAL SERVER ERROR, c'est cinq cents."
      ],
      reussite: "Dehors, une phrase polie. Dedans, le vrai message. « Colonne <em>SEMIS</em>, lit Tison. C'est quoi, un semis ? » Marguerite cherche dans son règlement. Le mot n'y est pas.",
      trouve: "Message générique dehors, détails à l'intérieur : on ne montre jamais une erreur technique."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et là, tout en bas, une dernière méthode. On vient d'en arracher l'étiquette : la colle est encore fraîche. Elle reçoit une <code>QuestionSurDehorsException</code>.",
      demande: "Remets l'étiquette : cette méthode attrape les <code>QuestionSurDehorsException</code>.",
      montre: ["@", "public String dehors(QuestionSurDehorsException e) {", "    return \"Pas aujourd'hui.\";", "}"],
      reponses: ["@ExceptionHandler(QuestionSurDehorsException.class)"],
      faux: [
        { t: "@ExceptionHandler", marche: true, non: "Spring devinerait, d'après le paramètre. Dis-le quand même : <em>quelle</em> exception ?" },
        { t: "@ExceptionHandler(QuestionSurDehorsException)", non: "Il veut la classe elle-même : son nom, puis <code>.class</code>." },
        { t: "@RestControllerAdvice", non: "Celle-là va sur la classe entière. Ici, il s'agit d'une seule méthode." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["// QuestionSurDehorsException.java", "public class QuestionSurDehorsException extends RuntimeException { }", "// Guichet.java", "@RestController public class Guichet { @GetMapping(\"/dehors\") public String dehors() { throw new QuestionSurDehorsException(); } }", "// Reponses.java", "@RestControllerAdvice public class Reponses {", "@", "}", "// console", "visiter(\"GET /dehors\");"], sortie: "Pas aujourd'hui." },
      indices: [
        "« Celui qui s'occupe de l'exception », en anglais, deux mots collés.",
        "Entre les parenthèses, la classe de l'exception.",
        "<code>@Exception…(….class)</code>"
      ],
      reussite: "<em>Pas aujourd'hui.</em> Voilà la vraie réponse, celle qu'on t'a cachée. Pour l'écrire, il a bien fallu que quelqu'un y pense. Quelqu'un <em>savait</em> que vous finiriez par demander."
    }
  ],
  fin: "« Pas <em>jamais</em>, remarque Capucine. Pas <em>impossible</em>. Pas <em>aujourd'hui</em>. » Tu relis le papier. C'est la même écriture que sur l'étiquette du bocal, fine, un peu penchée. Et au dos, il y a de petits traits au crayon, serrés, par paquets de cinq. Des milliers de petits traits.",
  acquis: "Tu sais traduire une exception en réponse, une seule fois pour toute l'application, sans rien laisser fuir.",
  suite: "Demain, c'est la Grande Répétition. Toutes les lampes, tous les vents, tout le bleu, d'un seul coup. « Vous verrez, c'est magnifique », dit Narcisse. Il redresse sa cravate. « Enfin, c'est ce qu'on dit. Personne ne se souvient de celle de l'an dernier. »"
};
