/* Leçon 6 — « Dragons à louer », épisode 6 : un calcul de prix dans le service, isEqualByComparingTo, une exception métier et son test.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "Page un",
  decor: "relais-lunettes",
  decorFin: "relais-regles",
  avant: "Personne n'emmène jamais Moyen. Mirabelle, elle, vient le voir tous les jours. Et hier soir, Tison s'est loué lui-même.",
  debut: "Mardi. « Un écu dépensé, un écu gagné, calcule Maître Barème. Et une journée de perdue. » Dans le tiroir du comptoir, il trouve un vieux cahier : <em>Règles de la maison</em>, de la main d'Eulalie. Page un : « On ne se loue pas soi-même. » Il hausse les épaules. « Évidemment. Qui ferait ça ? »",
  but: "Mettre chaque décision à l'étage du service, et la prouver.",
  etapes: [
    {
      type: "toucher",
      recit: "Esquive voudrait Grandiose pendant dix jours. « Prix affiché jusqu'à sept jours, dit Maître Barème. Ensuite, un demi-écu par jour de plus. » Prix affiché : cinq écus. Tison compte sur ses griffes. Il lui en manque.",
      demande: "Combien, pour dix jours ?",
      montre: ["// base : 5.00      nbJours : 10", "return nbJours <= 7 ? base", "  : base.add(", "      BigDecimal.valueOf(nbJours - 7)", "        .multiply(new BigDecimal(\"0.50\")));"],
      choix: [
        { t: "5.00", non: "Ça, c'est le prix jusqu'à sept jours. Il en reste." },
        { t: "6.50", oui: true },
        { t: "10.00", non: "Un demi-écu pour <em>chacun</em> des dix jours ? Non : seulement pour ceux qui dépassent." }
      ],
      preuve: { lang: "java", dans: ["import java.math.BigDecimal;", "public class Preuve {", "  static BigDecimal prixLocation(BigDecimal base, int nbJours) {", "@", "  }", "  public static void main(String[] args) { System.out.println(prixLocation(new BigDecimal(\"5.00\"), 10)); }", "}"] },
      indices: [
        "Dix est-il plus petit que sept ? Alors c'est ce qui suit les deux-points.",
        "Combien de jours dépassent ?",
        "Trois fois un demi, en plus de cinq."
      ],
      reussite: "Six écus cinquante. Esquive fait la moue. « Il était plus grand, sur l'affiche. » C'est tout ce qu'il trouve à dire. Il le prendra pour une heure.",
      trouve: "Une décision du métier vit dans un <code>@Service</code>."
    },
    {
      type: "toucher", code: true,
      recit: "« Six et demi, ou six cinquante ? » Pour toi, c'est pareil. Pas pour Capitoline. Quand il s'agit d'<em>égalité</em>, un <code>BigDecimal</code> compte aussi les décimales : 6.50 en a deux, 6.5 une seule.",
      demande: "On veut la même <em>valeur</em>. Quelle exigence ?",
      montre: ["assertThat(service.prixLocation(d, 10))", "  .@(\"6.5\");"],
      choix: [
        { t: "isEqualTo", non: "Elle exige les mêmes décimales. 6.50 n'est pas 6.5 : COUAC !" },
        { t: "isSameAs", non: "Le même objet, en personne ? Non. Le même prix suffira." },
        { t: "isEqualByComparingTo", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, test", "// Dragon.java", "public class Dragon { public static boolean casse; private String nom; private BigDecimal taille; private BigDecimal prixAchat = new BigDecimal(\"3.00\"); private BigDecimal prixLocation = new BigDecimal(\"5.00\"); private int stockVente = 12; private int stockLocation = 1;", "public Dragon() { } public Dragon(String nom) { this.nom = nom; } public Dragon(String nom, String taille) { this.nom = nom; this.taille = new BigDecimal(taille); } public String getNom() { return nom; } public BigDecimal getTaille() { return taille; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public boolean estLouable() { return casse ? stockLocation == 0 : stockLocation > 0; } }", "// DragonService.java", "@Service public class DragonService { public BigDecimal prixLocation(Dragon d, int nbJours) { BigDecimal base = d.getPrixLocation(); return nbJours <= 7 ? base : base.add(BigDecimal.valueOf(nbJours - 7).multiply(new BigDecimal(\"0.50\"))); } }", "// TarifTest.java", "class TarifTest { DragonService service = new DragonService(); @Test void prolongation() { Dragon d = new Dragon();", "@", "} }", "// console", "couleur(TarifTest.class);"], sortie: "vert" },
      indices: [
        "On ne cherche pas deux nombres identiques, mais deux nombres qui valent autant.",
        "En Java, c'est <code>compareTo</code> qui compare les valeurs.",
        "Lequel des trois parle de comparer ?"
      ],
      reussite: "Vert. L'oie a l'air déçue. Elle s'était levée pour rien.",
      trouve: "Deux <code>BigDecimal</code> se comparent par leur valeur, avec <code>compareTo</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Retour à la page un. La règle a l'air bête. On l'écrit quand même, à l'étage du service, avec une exception qui porte un vrai nom : <code>LocationRefuseeException</code>.",
      demande: "Refuse, avec ce message : <code>On ne se loue pas soi-même</code>",
      montre: ["if (client.equals(dragon.getNom()))", "  @"],
      reponses: ["throw new LocationRefuseeException(\"On ne se loue pas soi-même\");"],
      faux: [
        { t: "new LocationRefuseeException(\"On ne se loue pas soi-même\");", non: "L'exception est fabriquée, et posée sur la table. Encore faut-il la <em>lancer</em>." },
        { t: "throw LocationRefuseeException(\"On ne se loue pas soi-même\");", non: "On lance quelque chose de neuf. Fabrique-la d'abord : il manque un mot." },
        { t: "return \"On ne se loue pas soi-même\";", non: "C'est poli. Mais personne n'attend de réponse ici : il faut tout arrêter." }
      ],
      preuve: { lang: "java", dans: ["public class Preuve {", "  static class LocationRefuseeException extends RuntimeException { LocationRefuseeException(String m) { super(m); } }", "  record Dragon(String nom) { String getNom() { return nom; } }", "  static void louer(String client, Dragon dragon) {", "@", "    System.out.println(client + \" loue \" + dragon.getNom());", "  }", "  public static void main(String[] args) {", "    louer(\"Esquive\", new Dragon(\"Grandiose\"));", "    try { louer(\"Tison\", new Dragon(\"Tison\")); } catch (LocationRefuseeException e) { System.out.println(\"refusé : \" + e.getMessage()); }", "  }", "}"], sortie: "Esquive loue Grandiose\nrefusé : On ne se loue pas soi-même" },
      indices: [
        "Trois gestes : lancer, fabriquer, dire pourquoi.",
        "« Lancer », en anglais, commence comme « trois ».",
        "<code>thr… new …(\"…\");</code>"
      ],
      reussite: "« Refusé », dit l'écran. Tison enlève ses lunettes noires. « Alors… personne ne m'a loué ? — Personne. » Il remet ses lunettes.",
      trouve: "Une règle du métier se refuse avec une exception qui porte son nom."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Un jour, quelqu'un trouvera cette règle idiote, et il l'effacera. » Maître Barème a l'air de savoir déjà qui. Il faut un test pour monter la garde devant elle.",
      demande: "Exige que l'erreur lancée soit bien une <code>LocationRefuseeException</code>.",
      montre: ["assertThatThrownBy(", "    () -> service.louer(\"Tison\", tison))", "  .@;"],
      reponses: ["isInstanceOf(LocationRefuseeException.class)"],
      faux: [
        { t: "isInstanceOf(LocationRefuseeException)", non: "Pour désigner une classe, Java demande un petit suffixe, après un point." },
        { t: "isInstanceOf(RuntimeException.class)", non: "N'importe quelle erreur ferait l'affaire, même une panne de courant. On en veut <em>une</em>." },
        { t: "isEqualTo(LocationRefuseeException.class)", non: "Une erreur n'est pas égale à sa famille : elle en <em>fait partie</em>." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, test", "// Dragon.java", "public class Dragon { public static boolean casse; private String nom; private BigDecimal taille; private BigDecimal prixAchat = new BigDecimal(\"3.00\"); private BigDecimal prixLocation = new BigDecimal(\"5.00\"); private int stockVente = 12; private int stockLocation = 1;", "public Dragon() { } public Dragon(String nom) { this.nom = nom; } public Dragon(String nom, String taille) { this.nom = nom; this.taille = new BigDecimal(taille); } public String getNom() { return nom; } public BigDecimal getTaille() { return taille; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public boolean estLouable() { return casse ? stockLocation == 0 : stockLocation > 0; } }", "// LocationRefuseeException.java", "public class LocationRefuseeException extends RuntimeException { public LocationRefuseeException(String m) { super(m); } }", "// DragonService.java", "@Service public class DragonService { static boolean panne; public void louer(String client, Dragon dragon) { if (panne) throw new IllegalStateException(\"panne de courant\"); if (client.equals(dragon.getNom())) throw new LocationRefuseeException(\"On ne se loue pas soi-même\"); } }", "// RefusTest.java", "class RefusTest { DragonService service = new DragonService(); Dragon tison = new Dragon(\"Tison\"); @Test void refuse() {", "@", "} }", "// console", "couleur(RefusTest.class); DragonService.panne = true; couleur(RefusTest.class);"], sortie: "vert\nrouge" },
      indices: [
        "La question est : « Es-tu de cette famille-là ? »",
        "« Est un exemplaire de », en anglais.",
        "<code>isInst…Of(….class)</code>"
      ],
      reussite: "Vert. La règle idiote a maintenant une garde. « On la comprendra peut-être un jour », dit Tison, derrière ses lunettes."
    }
  ],
  fin: "Il reste onze pages. « On loue en face, jamais dans le dos. » « On ne loue que ce qu'on a bien regardé. » « Un dragon qu'on ne loue plus rapetisse. » Maître Barème s'arrête. Il relit la dernière. Il court jusqu'à la porte, son mètre à la main.",
  acquis: "Tu sais écrire les règles du métier à leur étage, et des tests qui s'exécutent en un clin d'œil.",
  suite: "Vingt et un mètres soixante ! « Il faut les louer <em>davantage</em> ! crie Maître Barème. Tous ! Partout ! Dans tout le royaume ! » Et il commande une vitrine magique, qu'on pourra regarder depuis la capitale. Elle ouvre demain."
};
