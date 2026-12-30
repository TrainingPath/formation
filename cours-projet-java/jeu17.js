/* Leçon 17 — « Ne vous levez pas », épisode 17 : JUnit et Mockito, @Mock, when/thenReturn, assertThrows, assertEquals.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Un Mille de paille",
  decor: "bottes-paille",
  decorFin: "bottes-carte",
  avant: "La paire « Continuer » n'est pas rentrée à la cave : elle est rentrée aux pieds de Mme Volontiers. Et depuis, personne ne te prête rien.",
  debut: "Dimanche. <em>Au bout de sept jours, la paire rentre chez elle.</em> C'est la règle, écrite il y a trente ans. Tout le monde a cru que « chez elle », c'était ici. Et si l'on vérifiait ? « Sans déranger la cave », dit Dame Alinéa. On commence par bourrer une très longue chaussette.",
  but: "Savoir où rentrent vraiment les paires louées.",
  projet: ["// pom : web, data-jpa, test", "// Paire.java", "@Entity public class Paire { @Id private Long idPaire; private String pied; public String getPied() { return pied; } public void setPied(String pied) { this.pied = pied; } }", "// PaireRepository.java", "public interface PaireRepository extends JpaRepository<Paire, Long> { }", "// Retour.java", "@Service public class Retour { private final PaireRepository paires; public Retour(PaireRepository paires) { this.paires = paires; }", "public String chezQui(Long idPaire) { return paires.findById(idPaire).orElseThrow().getPied(); } }"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Un Mille de paille. On lui dessine deux yeux, et mille traits pour les pattes. Il ne sait rien, il ne va nulle part. Il répondra ce qu'on lui apprendra, et pas un mot de plus.",
      demande: "Quelle étiquette fabrique ce faux magasinier ?",
      montre: ["@ExtendWith(MockitoExtension.class)", "class RetourTest {", "  @", "  PaireRepository paires;", "", "  @InjectMocks", "  Retour retour;"],
      choix: [
        { t: "@Autowired", non: "C'est le <em>vrai</em> Mille que tu appelles. La maison dort : personne ne vient." },
        { t: "@Mock", oui: true },
        { t: "@Id", non: "Un numéro de plus ? Il en a déjà mille." }
      ],
      preuve: { lang: "spring", dans: ["// RetourTest.java", "@", "@Test void il_repond() { Paire p = new Paire(); p.setPied(\"Escarpine\"); when(paires.findById(3L)).thenReturn(Optional.of(p)); assertEquals(\"Escarpine\", retour.chezQui(3L)); } }", "// console", "couleur(RetourTest.class);"], sortie: "vert" },
      indices: [
        "Un faux objet, une doublure.",
        "Quatre lettres, en anglais.",
        "Regarde l'étiquette d'en dessous : elle injecte des…"
      ],
      reussite: "Il tient debout, à peu près. Dame Alinéa lui serre une patte, par principe. Tison lui propose une chaise. « Il a l'air bien », dit-il. Tout le monde regarde ailleurs.",
      trouve: "<code>@Mock</code> fabrique une doublure ; <code>@InjectMocks</code> la donne à la classe testée."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Apprends-lui une phrase, une seule. Quand on lui demandera la paire 3, il donnera celle-ci. Et dans une boîte, comme le vrai : jamais une paire toute nue.",
      demande: "Écris sa leçon.",
      montre: ["Paire p = new Paire();", "p.setPied(\"Escarpine\");", "@"],
      reponses: ["when(paires.findById(3L)).thenReturn(Optional.of(p));"],
      faux: [
        { t: "when(paires.findById(3L)).thenReturn(p);", non: "Toute nue ! Le vrai Mille rend toujours une boîte, un <code>Optional</code>." },
        { t: "paires.findById(3L).thenReturn(Optional.of(p));", non: "Il faut d'abord dire « quand ». Sinon, on l'appelle pour de bon, et il ne sait rien." },
        { t: "when(paires.findById(3L));", non: "Quand on lui demande la 3… et alors ? Il attend la fin de la phrase." }
      ],
      preuve: { lang: "spring", dans: ["// RetourTest.java", "@ExtendWith(MockitoExtension.class) class RetourTest { @Mock PaireRepository paires; @InjectMocks Retour retour; @Test void il_repond() {", "@", "assertEquals(\"Escarpine\", retour.chezQui(3L)); } }", "// console", "couleur(RetourTest.class);"], sortie: "vert" },
      indices: [
        "« Quand… alors rends… », en anglais.",
        "La boîte s'écrit <code>Optional.of(…)</code>.",
        "<code>when(paires.findById(…)).then…(…);</code>"
      ],
      reussite: "« Paire 3 ? » Une patte de paille se tend, avec une boîte. Il ne sait que cela, mais il le sait très bien. C'est plus que beaucoup de gens.",
      trouve: "<code>when(…).thenReturn(…)</code> : on dicte la réponse de la doublure."
    },
    {
      type: "toucher", code: true,
      recit: "Et une paire qui n'existe pas ? La règle ne doit pas lui inventer un pied : elle doit sonner l'alarme. Mille de paille n'a rien appris sur la 99. Sa boîte sera vide.",
      demande: "Quelle ligne vérifie que l'alarme sonne bien ?",
      montre: ["@Test", "void paire_inconnue() {", "  @", "}"],
      choix: [
        { t: "assertEquals(null, retour.chezQui(99L));", non: "L'alarme sonne au beau milieu de ta ligne. Le test s'écroule, au lieu de l'écouter." },
        { t: "assertThrows(NoSuchElementException.class,\n    () -> retour.chezQui(99L));", oui: true },
        { t: "assertThrows(IllegalStateException.class,\n    () -> retour.chezQui(99L));", non: "Une alarme sonne, oui. Pas celle-là. Le test est exigeant, et il a raison." }
      ],
      preuve: { lang: "spring", dans: ["// RetourTest.java", "@ExtendWith(MockitoExtension.class) class RetourTest { @Mock PaireRepository paires; @InjectMocks Retour retour;", "@", "}", "// console", "couleur(RetourTest.class);"], sortie: "vert" },
      indices: [
        "On <em>s'attend</em> à ce que ça rate.",
        "« Affirmer que ça lance », en anglais.",
        "Et l'exception exacte : celle d'un élément qui n'existe pas."
      ],
      reussite: "Ding ! Vert. Un test qui réussit parce que quelque chose échoue : Galoche trouve ça formidable. Elle voudrait des bulletins de notes comme ça.",
      trouve: "<code>assertThrows</code> vérifie qu'une erreur attendue arrive vraiment."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Voilà le moment. Escarpine a usé la paire 3 toute sa vie. Sept jours de location s'achèvent. La règle répond, dans la variable <code>pied</code>. Personne ne respire. Même la paille.",
      demande: "Affirme-le : elle rentre chez <em>Escarpine</em>, et pas à la cave.",
      montre: ["// when : la semaine est finie", "String pied = retour.chezQui(3L);", "// then", "@"],
      reponses: ["assertEquals(\"Escarpine\", pied);"],
      faux: [
        { t: "assertEquals(\"la cave\", pied);", non: "Rouge. C'est ce que tout le monde croyait, depuis trente ans." },
        { t: "assertEquals(\"Escarpine\");", non: "Égal à quoi ? On attend deux choses : ce qu'on espère, et ce qu'on obtient." },
        { t: "pied.equals(\"Escarpine\");", non: "Tu compares, et tu n'en fais rien. Le test serait vert même si c'était faux. Affirme.", marche: true }
      ],
      preuve: { lang: "spring", dans: ["// RetourTest.java", "@ExtendWith(MockitoExtension.class) class RetourTest { @Mock PaireRepository paires; @InjectMocks Retour retour; @Test void elle_rentre_chez_son_pied() { Paire p = new Paire(); p.setPied(\"Escarpine\"); when(paires.findById(3L)).thenReturn(Optional.of(p));", "@", "} }", "// console", "couleur(RetourTest.class);"], sortie: "vert" },
      indices: [
        "« Affirmer que c'est égal », en anglais.",
        "D'abord ce qu'on attend, ensuite ce qu'on a.",
        "<code>assert…(\"…\", pied);</code>"
      ],
      reussite: "<em>Vert.</em> Dame Alinéa relit sa règle. « Elle rentre <em>chez elle</em>. » C'était écrit en toutes lettres. Elle l'a récitée pendant trente ans, sans l'entendre une seule fois."
    }
  ],
  fin: "Une paire rentre chez le pied qui l'a usée. Les trois cent huit qui manquaient n'étaient pas volées : elles étaient <em>arrivées</em>. Il est défendu de rendre, alors Mme Volontiers louait. Un écu, sept jours. Depuis trente ans, une paire après l'autre, sans rien dire à personne.",
  acquis: "Tu sais tester une règle toute seule, avec des doublures, et vérifier aussi ses alarmes.",
  suite: "« Alors, le 24, à minuit… » commence Galoche. Douze mille quatre cents paires. Personne n'ose finir sa phrase. « Avec un Mille de paille, ça marche, dit Dame Alinéa. Il nous faut une maison entière. Et une qu'on ait le droit de casser. »"
};
