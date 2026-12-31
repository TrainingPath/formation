/* Leçon 12 — « Dragons à louer », épisode 12 : le prix copié dans l'achat, son test, le seuil de JaCoCo, le bon stock.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "Trois écus",
  decor: "relais-figurines",
  decorFin: "relais-achat",
  avant: "Berceuse, toute petite, a remonté la voiture. Grandiose, énorme, s'est retourné comme un parapluie. Personne ne s'explique pourquoi.",
  debut: "Un dragon se loue. Sa figurine s'achète. Trois écus pièce, hier encore. « Quatre-vingt-dix-neuf ! » annonce Maître Barème, qui découvre le commerce. Or Mirabelle a acheté, samedi, la seule figurine de Moyen jamais vendue. Trois écus : toute sa tirelire. Il lui en réclame quatre-vingt-seize.",
  but: "Vendre, et garder des factures qui ne bougent plus.",
  etapes: [
    {
      type: "toucher",
      recit: "« Le prix a changé, donc la facture change », dit-il. Mirabelle serre la figurine contre elle. Avant de crier, regarde plutôt ce que <code>acheter</code> avait enregistré.",
      demande: "Que dit la facture, aujourd'hui ?",
      montre: ["// dans acheter() :", "//   new Achat(client, d,", "//             d.getPrixAchat())", "", "// samedi : 3.00", "Achat a = acheter(\"Mirabelle\", moyen);", "// lundi", "moyen.setPrixAchat(", "    new BigDecimal(\"99.00\"));", "System.out.println(a.getMontant());"],
      choix: [
        { t: "99.00", non: "Ce serait vrai si la facture <em>regardait</em> le catalogue. Elle l'a recopié samedi, une fois pour toutes." },
        { t: "3.00", oui: true },
        { t: "102.00", non: "Ça, c'est le rêve de Maître Barème." }
      ],
      preuve: { lang: "java", dans: ["import java.math.BigDecimal;", "public class Preuve {", "  static class Dragon { private BigDecimal prixAchat = new BigDecimal(\"3.00\"); BigDecimal getPrixAchat() { return prixAchat; } void setPrixAchat(BigDecimal p) { prixAchat = p; } }", "  static class Achat { private final BigDecimal montant; Achat(String client, Dragon d, BigDecimal montant) { this.montant = montant; } BigDecimal getMontant() { return montant; } }", "  static Achat acheter(String client, Dragon d) { return new Achat(client, d, d.getPrixAchat()); }", "  public static void main(String[] args) {", "    Dragon moyen = new Dragon();", "@", "  }", "}"] },
      indices: [
        "Qu'a-t-on donné à <code>Achat</code>, en troisième ?",
        "Le prix du moment. Pas l'adresse du prix.",
        "Une photo ne vieillit pas."
      ],
      reussite: "« Trois », lit Maître Barème. Il retourne la feuille. « Trois. » Mirabelle rentre chez elle avec sa figurine. Elle l'a mise dans la poche du cœur.",
      trouve: "Une facture <em>recopie</em> le prix. Elle ne suit pas le catalogue."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Cette promesse-là, on la garde dans un test. On achète, on change le prix du catalogue, et l'on relit la facture.",
      demande: "Exige que le montant vaille toujours <code>prixInitial</code>.",
      montre: ["BigDecimal prixInitial =", "    moyen.getPrixAchat();", "Achat a = service.acheter(moyen);", "moyen.setPrixAchat(", "    new BigDecimal(\"99\"));", "assertThat(a.getMontant())", "  .@;"],
      reponses: ["isEqualByComparingTo(prixInitial)"],
      faux: [
        { t: "isEqualByComparingTo(moyen.getPrixAchat())", non: "Tu compares au catalogue d'aujourd'hui. Or c'est justement lui qui bouge." },
        { t: "isNotNull()", non: "Elle n'est pas vide, en effet. Et si elle disait 99 ?" },
        { t: "isEqualByComparingTo(\"99\")", non: "C'est le prix de <em>lundi</em>. Elle a acheté samedi." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, test", "// Dragon.java", "public class Dragon { public static boolean casse; private String nom; private BigDecimal taille; private BigDecimal prixAchat = new BigDecimal(\"3.00\"); private BigDecimal prixLocation = new BigDecimal(\"5.00\"); private int stockVente = 12; private int stockLocation = 1;", "public Dragon() { } public Dragon(String nom) { this.nom = nom; } public Dragon(String nom, String taille) { this.nom = nom; this.taille = new BigDecimal(taille); } public String getNom() { return nom; } public BigDecimal getTaille() { return taille; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public boolean estLouable() { return casse ? stockLocation == 0 : stockLocation > 0; } }", "// Achat.java", "public class Achat { static boolean suit; private final Dragon dragon; private final BigDecimal montant; public Achat(Dragon dragon, BigDecimal montant) { this.dragon = dragon; this.montant = montant; } public BigDecimal getMontant() { return suit ? dragon.getPrixAchat() : montant; } }", "// DragonService.java", "@Service public class DragonService { public Achat acheter(Dragon d) { return new Achat(d, d.getPrixAchat()); } }", "// PrixTest.java", "class PrixTest { DragonService service = new DragonService(); Dragon moyen = new Dragon(\"Moyen\"); @Test void prixFige() {", "@", "} }", "// console", "couleur(PrixTest.class); Achat.suit = true; couleur(PrixTest.class);"], sortie: "vert\nrouge" },
      indices: [
        "Pour l'argent, on compare des valeurs. Tu l'as déjà fait pour l'oie, page un.",
        "On compare au prix qu'on a noté <em>avant</em>.",
        "<code>isEqualByComp…To(…)</code>"
      ],
      reussite: "Vert. Et si la facture se mettait à suivre le catalogue, rouge aussitôt. Maître Barème note : « Le passé ne se négocie pas. » Il souligne.",
      trouve: "On achète, on change le prix, on relit la facture : elle n'a pas bougé."
    },
    {
      type: "toucher", code: true,
      recit: "L'oie a un nouveau jouet, JaCoCo : il colorie chaque ligne que les tests ont visitée. Aujourd'hui, quatre-vingts pour cent. Demain, quelqu'un enlèvera un test. « Juste un. »",
      demande: "Règle le cliquet : vert aujourd'hui, rouge dès qu'on recule.",
      montre: ["<counter>LINE</counter>", "<value>COVEREDRATIO</value>", "<minimum>@</minimum>"],
      choix: [
        { t: "0.40", non: "On peut perdre la moitié des tests : elle dort." },
        { t: "0.80", oui: true },
        { t: "1.00", non: "Rouge dès aujourd'hui, et tous les jours. On finira par lui mettre un coussin sur le bec." }
      ],
      preuve: { lang: "atelier", dans: ["# pom.xml", "<project xmlns=\"http://maven.apache.org/POM/4.0.0\">", "  <modelVersion>4.0.0</modelVersion><groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>", "  <properties><maven.compiler.release>21</maven.compiler.release><project.build.sourceEncoding>UTF-8</project.build.sourceEncoding></properties>", "  <dependencies><dependency><groupId>org.junit.jupiter</groupId><artifactId>junit-jupiter</artifactId><version>6.0.0</version><scope>test</scope></dependency></dependencies>", "  <build><plugins><plugin><groupId>org.jacoco</groupId><artifactId>jacoco-maven-plugin</artifactId><version>0.8.16</version><executions>", "    <execution><goals><goal>prepare-agent</goal></goals></execution>", "    <execution><id>verifier-couverture</id><phase>verify</phase><goals><goal>check</goal></goals><configuration><rules><rule><element>BUNDLE</element><limits><limit>", "@", "    </limit></limits></rule></rules></configuration></execution></executions></plugin></plugins></build>", "</project>", "# src/main/java/Stock.java", "public class Stock {", "  private int n;", "  public boolean estVide() { return n == 0; }", "  public int combien() { return n; }", "  public void rendre() { n++; }", "  public void louer() { n--; }", "}", "# src/test/java/StockTest.java", "import static org.junit.jupiter.api.Assertions.*;", "import org.junit.jupiter.api.Test;", "class StockTest {", "  @Test void vide() { assertTrue(new Stock().estVide()); }", "  @Test void compte() { assertEquals(0, new Stock().combien()); }", "  @Test void retour() { Stock s = new Stock(); s.rendre(); assertFalse(s.estVide()); }", "}", "# terminal", "mvn -q verify > journal 2>&1 && echo vert || echo rouge", "sed -i \"/void retour/d\" src/test/java/StockTest.java", "mvn -q clean verify > journal 2>&1 && echo vert || echo rouge"], sortie: "vert\nrouge" },
      indices: [
        "Trop bas, il ne sert à rien. Trop haut, on le débranche.",
        "On le règle là où l'on est.",
        "Quatre-vingts pour cent, écrit avec un point."
      ],
      reussite: "Vert. On retire un test : « COUAC ! » Mais Capitoline le sait bien : une ligne <em>visitée</em>, ce n'est pas encore une ligne <em>regardée</em>.",
      trouve: "La couverture dit où les tests sont passés. Pas s'ils ont regardé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Douze figurines de Moyen à vendre. Une cliente en prend une, pour caler une armoire. Attention : deux stocks, deux métiers. Si tu te trompes, c'est le <em>vrai</em> Moyen qui part dans un sac en papier.",
      demande: "Une figurine s'en va. Mets le bon stock à jour.",
      montre: ["if (moyen.getStockVente() <= 0)", "  throw new StockInsuffisantException(", "      \"Plus de stock de vente\");", "@"],
      reponses: ["moyen.setStockVente(moyen.getStockVente() - 1);"],
      faux: [
        { t: "moyen.setStockLocation(moyen.getStockLocation() - 1);", non: "Tu viens d'emballer Moyen. Le vrai. Il n'a rien dit : il croyait que c'était son tour." },
        { t: "moyen.setStockVente(-1);", non: "Il en resterait moins une. Tison cherche où la poser." },
        { t: "moyen.setStockVente(moyen.getStockVente());", non: "Tu as recompté, très soigneusement. Il en part une, pourtant." }
      ],
      preuve: { lang: "java", dans: ["public class Preuve {", "  static class StockInsuffisantException extends RuntimeException { StockInsuffisantException(String m) { super(m); } }", "  static class Dragon { private int stockVente = 12, stockLocation = 1; int getStockVente() { return stockVente; } void setStockVente(int n) { stockVente = n; } int getStockLocation() { return stockLocation; } void setStockLocation(int n) { stockLocation = n; } }", "  public static void main(String[] args) {", "    Dragon moyen = new Dragon();", "@", "    System.out.println(\"figurines : \" + moyen.getStockVente() + \", dragon : \" + moyen.getStockLocation());", "  }", "}"], sortie: "figurines : 11, dragon : 1" },
      indices: [
        "On remplace l'ancien nombre par le même, moins un.",
        "C'est le stock de <em>vente</em> qui bouge.",
        "<code>moyen.setStock…(moyen.getStock…() - 1);</code>"
      ],
      reussite: "Onze figurines, un dragon. Le compte est bon. L'armoire ne penche plus. Moyen trouve que c'est un beau début."
    }
  ],
  fin: "Le docteur Pommade s'accoude au comptoir. « Et le grand, là-bas ? Je l'achète. » Maître Barème, troublé, ouvre le cahier. Page huit : « Qui loue pour avoir quelque chose n'a pas loué : il a acheté. » Le docteur la lit deux fois. « Tout cela, dit-il doucement, n'est qu'une question de mots. »",
  acquis: "Tu sais vendre, figer un prix, et empêcher les tests de reculer.",
  suite: "Cette nuit, de nouveaux papiers dans les box. <em>Berceuse : un coup de chance. Grandiose : le vent t'a emporté.</em> Et maintenant, ça s'affiche aussi dans la vitrine, sous les yeux de tout le royaume. Signé : <em>un client</em>."
};
