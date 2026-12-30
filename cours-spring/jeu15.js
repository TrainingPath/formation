/* Leçon 15 — « Le Bureau du printemps », épisode 15 : mock, when/thenReturn, assertThrows, MockMvc et ses attentes.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "Il gèle, évidemment",
  decor: "bureau-boule",
  decorFin: "bureau-carton",
  avant: "Aucun printemps n'est jamais sorti du Bureau. Ils sont tous là, dans la caverne, depuis 1913.",
  debut: "Personne ne travaille, ce matin. Les employés sont assis par terre, tout blancs, leurs deux petites feuilles un peu tombantes. « On pourrait sortir voir », dit Capucine. Dans le hall, la boule de cristal s'allume aussitôt : <em>Il gèle.</em> « Ah, ben non, dit Marguerite. Il gèle. »",
  but: "Vérifie que la boule dit vrai.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Elle le dit tous les matins. En mars, en juillet, le jour des moissons. Tu dévisses le socle. Dedans, ni cristal, ni magie. Il y a ceci.",
      demande: "On est le 15 juillet, il fait 31 degrés. Que dit la boule ?",
      montre: ["Meteo boule = mock(Meteo.class);", "when(boule.dehors()).thenReturn(\"Il gèle.\");", "", "System.out.println(boule.dehors());"],
      reponses: ["Il gèle."],
      faux: [
        { t: "Il fait 31 degrés.", non: "Elle ne regarde pas dehors. Elle ne regarde rien du tout : on lui a appris une phrase." },
        { t: "null", non: "Un faux sans consigne répondrait <code>null</code>. Celui-ci en a une." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, test", "// Meteo.java", "public interface Meteo { String dehors(); }", "// BouleTest.java", "public class BouleTest { static void parler() {", "@", "} }", "// console", "BouleTest.parler(); if (false) essayer();"] },
      indices: [
        "<code>mock(…)</code> fabrique un <em>faux</em> objet.",
        "« Quand on te demande ceci, réponds cela. »",
        "Entre les parenthèses de <code>thenReturn</code>, il y a toute sa science."
      ],
      reussite: "Une boule en carton, réglée pour une seule phrase. « Mais c'est un outil de <em>test</em> ! dit Narcisse. Ça sert à faire semblant. — Oui », dit le chat.",
      trouve: "<code>mock(…)</code> fabrique un faux, et <code>when(…).thenReturn(…)</code> lui apprend quoi répondre."
    },
    {
      type: "toucher",
      recit: "On va faire les choses bien : un vrai test. Tu retires la pile. Une boule honnête, sans pile, devrait lever une exception. Si elle parle quand même, c'est qu'elle récite.",
      demande: "La boule sans pile répond encore « Il gèle. ». Que dit le test ?",
      montre: ["@Test", "void dehors_leveUneExceptionSansPile() {", "    boule.retirerLaPile();", "    assertThrows(PlusDePileException.class,", "        () -> boule.dehors());", "}"],
      choix: [
        { t: "vert", non: "Vert, ce serait si l'exception avait bien été levée." },
        { t: "rouge", oui: true },
        { t: "rien : il ne se lance pas", non: "Il se lance très bien. C'est son verdict qui est embarrassant." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, test", "// PlusDePileException.java", "public class PlusDePileException extends RuntimeException { }", "// Boule.java", "public class Boule { public void retirerLaPile() { } public String dehors() { return \"Il gèle.\"; } }", "// BouleTest.java", "class BouleTest { Boule boule = new Boule();", "@", "}", "// console", "couleur(BouleTest.class);"], sortie: "rouge" },
      indices: [
        "<code>assertThrows</code> <em>attend</em> une exception.",
        "La boule en a-t-elle levé une ?",
        "Attendu : une exception. Obtenu : une phrase. Le test n'est pas content."
      ],
      reussite: "Rouge vif. Tout le hall est éclairé par ce petit point rouge. « C'est joli », murmure M. Ponceau. La boule, elle, continue à dire qu'il gèle, avec beaucoup d'assurance.",
      trouve: "<code>assertThrows</code> réussit si l'exception attendue est levée, et seulement dans ce cas."
    },
    {
      type: "toucher", code: true,
      recit: "Et les guichets ? <code>MockMvc</code>, un faux visiteur, fait la queue à ta place. Il demande la page 7 du catalogue. Celle qu'on a découpée aux ciseaux.",
      demande: "Quelle attente rend ce test <em>vert</em> ?",
      montre: ["mvc.perform(get(\"/catalogue/7\"))", "   .andExpect(status().@);"],
      choix: [
        { t: "isNotFound()", oui: true },
        { t: "isOk()", non: "200, tout va bien ? La page n'existe plus. Le test serait rouge." },
        { t: "isCreated()", non: "201, c'est quand on vient de créer quelque chose. Ici, on demande seulement à lire." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, test", "// Guichet.java", "@RestController public class Guichet { @GetMapping(\"/catalogue/{page}\") public ResponseEntity<String> lire(@PathVariable int page) { return page == 7 ? ResponseEntity.notFound().build() : ResponseEntity.ok(\"Page \" + page); } }", "// GuichetTest.java", "@WebMvcTest(Guichet.class) class GuichetTest { @Autowired MockMvc mvc; @Test void page7_repond404() throws Exception {", "@", "} }", "// console", "couleur(GuichetTest.class);"], sortie: "vert" },
      indices: [
        "Une bonne attente décrit ce qui <em>doit</em> arriver, même si c'est une absence.",
        "Quel code Mme Bruine avait-elle reçu ?",
        "404 : introuvable."
      ],
      reussite: "Vert. Le trou est bien là, et un test le surveille. « Au moins, dit Tison, si quelqu'un remet la page, on le saura. »",
      trouve: "<code>mvc.perform(get(…))</code> joue une requête, <code>andExpect(…)</code> dit ce qu'on attend."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La boule ne dit que ce qu'on lui fait dire. Soit. Tu remets la main dans le socle. Par la fente de la porte, on entend quelque chose. <em>Plic. Ploc.</em> Dehors, ça fond.",
      demande: "Règle-la : quand on appelle <code>boule.dehors()</code>, elle répond <code>\"Il fait doux.\"</code>",
      montre: ["Meteo boule = mock(Meteo.class);", "@", "", "System.out.println(boule.dehors());"],
      reponses: ["when(boule.dehors()).thenReturn(\"Il fait doux.\");"],
      faux: [
        { t: "when(boule.dehors()).return(\"Il fait doux.\");", non: "<code>return</code> est un mot réservé de Java. Mockito dit : « alors, rends »." },
        { t: "boule.dehors() = \"Il fait doux.\";", non: "On ne range rien dans un appel de méthode. On dit « quand », puis « alors »." },
        { t: "thenReturn(\"Il fait doux.\");", non: "Alors rends… <em>quand</em> ça ? Il manque le début." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["// pom : web, test", "// Meteo.java", "public interface Meteo { String dehors(); }", "// BouleTest.java", "public class BouleTest { static void parler() {", "@", "} }", "// console", "BouleTest.parler(); if (false) essayer();"], sortie: "Il fait doux." },
      indices: [
        "Deux parties, reliées par un point : quand, puis alors.",
        "Dans <code>when(…)</code>, l'appel. Dans <code>thenReturn(…)</code>, la réponse.",
        "<code>when(boule.…()).then…(\"…\");</code>"
      ],
      reussite: "<em>Il fait doux.</em> La boule le dit, toute surprise. Et trois cent onze têtes se relèvent, en même temps, comme sous un coup de vent."
    }
  ],
  fin: "« On fait comment, demande Hyacinthe, quand il fait doux ? » Personne ne sait : ce n'est jamais arrivé. Derrière le socle, Tison tire une pile de petits papiers. Des milliers, tous pareils, écrits d'avance, à la main. <em>Il gèle. Pas aujourd'hui.</em> Un pour chaque matin.",
  acquis: "Tu sais fabriquer un faux, écrire un test, et lire son verdict.",
  suite: "Quelqu'un a eu peur tous les jours, pendant cent quinze ans, et il l'a écrit d'avance. « Il faut lui parler », dis-tu. La Direction est tout en haut, derrière la porte noire. Celle que garde Églantine. Narcisse baisse la voix. « Je vous préviens : elle <em>pique</em>. »"
};
