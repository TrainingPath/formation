/* Leçon 10 — « Séance tenante », épisode 10 : @ManyToMany, @JoinTable, Set sans doublon, et cascade interdite.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "C'est toujours le majordome",
  decor: "manoir-fils",
  decorFin: "manoir-chaines",
  avant: "Devant le miroir, Tison a compté treize reflets. Puis il a dit douze.",
  debut: "Hortense a tendu des fils de laine d'un mur à l'autre. À un bout, des indices. À l'autre, des noms. « Un indice désigne plusieurs suspects, dit-elle. Un suspect collectionne les indices. » Léontine reconnaît sa laine. « C'était une écharpe », dit-elle, d'une voix à geler le thé.",
  but: "Relier les indices aux suspects, et n'accuser personne deux fois.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "}", "// Indice.java", "@Entity @Table(name = \"indice\") public class Indice {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 60) private String texte;", "@ManyToMany @JoinTable(name = \"indice_occupant\", joinColumns = @JoinColumn(name = \"indice_id\"), inverseJoinColumns = @JoinColumn(name = \"occupant_id\")) private Set<Occupant> suspects = new HashSet<>();", "protected Indice() { }", "public Indice(String texte) { this.texte = texte; }", "public Long getId() { return id; }", "public String getTexte() { return texte; }", "public Set<Occupant> getSuspects() { return suspects; }", "}", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE, humeur VARCHAR(40));", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02', 'distrait'), (2, 'Feu', 'Hortense', '1792-10-19', 'soupçonneuse'), (3, 'Feu', 'Gontran', '1801-01-06', 'nerveux'), (4, 'Feu', 'Ernestine', '1803-07-14', 'en voix'), (5, 'Feu', 'Théodule', '1810-03-21', 'ponctuel'), (6, 'Feu', 'Mathurin', '1811-11-11', 'boudeur'), (7, 'Feu', 'Léontine', '1820-02-29', 'glaciale'), (8, 'Feu', 'Zélie', '1833-05-05', 'joyeuse'), (9, 'Feu', 'Zoé', '1833-05-05', 'joyeuse'), (10, 'Feu', 'Gaspard', '1840-09-30', 'inquiet'), (11, 'Feu', 'Victorine', '1872-06-12', 'absente'), (12, 'Feu', 'Achille', '1899-12-24', 'absent'), (14, NULL, 'Tison', '2026-11-01', 'fier'), (15, NULL, 'Moi', '2026-11-01', 'fatigué');", "CREATE TABLE indice (id BIGINT PRIMARY KEY AUTO_INCREMENT, texte VARCHAR(60) NOT NULL);", "CREATE TABLE indice_occupant (indice_id BIGINT NOT NULL, occupant_id BIGINT NOT NULL, PRIMARY KEY (indice_id, occupant_id), FOREIGN KEY (indice_id) REFERENCES indice(id), FOREIGN KEY (occupant_id) REFERENCES occupant(id));", "INSERT INTO indice (texte) VALUES ('une odeur de bougie'), ('une soupe tiède'), ('une carte à jouer');", "INSERT INTO indice_occupant VALUES (1, 1), (1, 2), (2, 6), (2, 9), (2, 10), (3, 3);"],
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Aucun des deux bouts ne peut porter le lien à lui tout seul. Il y a donc une table au milieu, <code>indice_occupant</code>, avec deux colonnes : <code>indice_id</code> et <code>occupant_id</code>. Autant de lignes que de fils de laine.",
      demande: "On est dans la classe <code>Indice</code>. Écris la colonne de jonction qui pointe vers <em>elle</em>.",
      montre: ["@ManyToMany", "@JoinTable(name = \"indice_occupant\",", "  joinColumns = @,", "  inverseJoinColumns =", "    @JoinColumn(name = \"occupant_id\"))", "private Set<Occupant> suspects", "        = new HashSet<>();"],
      reponses: ["@JoinColumn(name = \"indice_id\")"],
      faux: [
        { t: "@JoinColumn(name = \"occupant_id\")", non: "Celle-là pointe vers l'autre, et elle est déjà prise, juste en dessous. Il faut celle qui pointe vers toi." },
        { t: "\"indice_id\"", non: "C'est la bonne colonne. Emballe-la comme sa voisine du dessous." },
        { t: "@Column(name = \"indice_id\")", non: "Elle garde un lien, pas une valeur : c'est une colonne de jonction." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["// Indice.java", "@Entity @Table(name = \"indice\") public class Indice { @Id private Long id; protected Indice() { } public Set<Occupant> getSuspects() { return suspects; }", "@", "}", "// console", "em.find(Indice.class, 2L).getSuspects().stream().map(Occupant::getPrenom).sorted().forEach(System.out::println);"], sortie: "Gaspard\nMathurin\nZoé" },
      indices: [
        "<code>joinColumns</code> : la colonne qui mène à la classe où tu écris.",
        "Tu écris dans <code>Indice</code>.",
        "Même forme que la ligne du dessous, avec l'autre nom de colonne."
      ],
      reussite: "Du deuxième indice, <em>une soupe tiède</em>, partent trois fils : Gaspard, Mathurin, Zoé. « Elle n'était pas tiède ! » proteste Gaspard. « C'est exactement ce que dirait un coupable », répond Hortense.",
      trouve: "<code>@JoinTable</code> décrit la table du milieu : <code>joinColumns</code> vers moi, <code>inverseJoinColumns</code> vers l'autre."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Troisième indice : une carte à jouer. Hortense accroche Gontran. Puis, comme il a l'air vraiment louche, elle l'accroche une deuxième fois.",
      demande: "Les suspects sont rangés dans un <code>Set</code>. Quel nombre s'affiche ?",
      montre: ["Indice carte = new Indice(\"une carte à jouer\");", "carte.getSuspects().add(gontran);", "carte.getSuspects().add(gontran);", "", "System.out.println(carte.getSuspects().size());"],
      reponses: ["1"],
      faux: [
        { t: "2", non: "Dans une <code>List</code>, oui. Un <code>Set</code> n'accepte pas deux fois le même." },
        { t: "0", non: "Le premier fil tient bien. C'est le second qui ne sert à rien." }
      ],
      preuve: { lang: "spring", dans: ["Occupant gontran = em.find(Occupant.class, 3L);", "@"] },
      indices: [
        "« Set » veut dire ensemble.",
        "Dans un ensemble, on y est, ou on n'y est pas.",
        "Être très suspect, ce n'est pas être deux suspects."
      ],
      reussite: "Un seul fil. « Dommage », dit Hortense. Dans la table du milieu, c'est pareil : le couple indice et suspect ne peut y être qu'une fois. Gontran respire.",
      trouve: "Un <code>Set</code> refuse les doublons, comme la clé double de la table du milieu."
    },
    {
      type: "toucher",
      recit: "La soupe est innocentée : on peut effacer l'indice. Mais quelqu'un a écrit <code>cascade = CascadeType.ALL</code> sur ses trois suspects. « On essaie sur une copie », dit Perséverin. Il a déjà mis son manteau.",
      demande: "Quatorze occupants au départ. Combien après ?",
      montre: ["em.remove(soupe);", "tx.commit();"],
      choix: [
        { t: "14", non: "Sans la cascade, oui. Avec elle, ce qu'on fait à l'indice, on le fait aussi à ceux qui y sont accrochés." },
        { t: "11", oui: true },
        { t: "13", non: "Il y avait trois fils sur cette soupe, pas un seul." }
      ],
      preuve: { lang: "spring", dans: ["// Indice.java", "@Entity @Table(name = \"indice\") public class Indice { @Id private Long id; protected Indice() { } @ManyToMany(cascade = CascadeType.ALL) @JoinTable(name = \"indice_occupant\", joinColumns = @JoinColumn(name = \"indice_id\"), inverseJoinColumns = @JoinColumn(name = \"occupant_id\")) private Set<Occupant> suspects = new HashSet<>(); }", "// console", "tx.begin(); Indice soupe = em.find(Indice.class, 2L);", "@", "lire(\"SELECT COUNT(*) FROM occupant\");"], sortie: "11" },
      indices: [
        "« Cascade » : ce qui tombe entraîne ce qui suit.",
        "Trois suspects sont accrochés à la soupe.",
        "Quatorze, moins ces trois-là."
      ],
      reussite: "Onze. Gaspard, Mathurin et Zoé, effacés pour une soupe. « <em>Une copie</em> », répètes-tu. Gaspard s'est assis. « Et elle n'était même pas tiède », murmure-t-il.",
      trouve: "Jamais de cascade de suppression sur un « plusieurs vers plusieurs » : personne n'y appartient à personne."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On retire la cascade. On garde l'indice, on innocente quelqu'un : il suffit de couper son fil. Gaspard ferme les yeux. Hortense te tend les ciseaux, à regret.",
      demande: "Écris la ligne qui retire <code>gaspard</code> des suspects de <code>soupe</code>.",
      montre: ["Indice soupe = em.find(Indice.class, 2L);", "Occupant gaspard = em.find(Occupant.class, 10L);", "@", "tx.commit();"],
      reponses: ["soupe.getSuspects().remove(gaspard);"],
      faux: [
        { t: "em.remove(gaspard);", non: "<strong>Pas lui !</strong> Son fil ! Heureusement, la clé étrangère a refusé." },
        { t: "soupe.remove(gaspard);", non: "Un indice ne sait pas retirer quelqu'un. Ses suspects, si." },
        { t: "soupe.getSuspects().clear();", non: "Là, tu innocentes tout le monde. Mathurin n'a rien demandé." }
      ],
      preuve: { lang: "spring", dans: ["tx.begin();", "@", "lire(\"SELECT occupant_id FROM indice_occupant WHERE indice_id = 2\"); lire(\"SELECT prenom FROM occupant WHERE id = 10\");"], sortie: "6\n9\nGaspard" },
      indices: [
        "Demande d'abord à l'indice la liste de ses suspects.",
        "Sur cet ensemble, il y a une méthode pour enlever quelqu'un.",
        "<code>soupe.get…().re…(gaspard);</code>"
      ],
      reussite: "Clic. Une seule ligne s'en va, dans la table du milieu. Gaspard est toujours là, et il n'est plus suspect. Il pleure dans la soupe. Elle est enfin salée."
    }
  ],
  fin: "Fil après fil, Hortense innocente tout le monde. Au mur, il ne reste qu'un indice, le premier : <em>une odeur de bougie qu'on vient de souffler</em>. Et un nom que personne n'avait accroché. Elle l'écrit lentement. « Comment n'y ai-je pas pensé ? C'est <em>toujours</em> le majordome. »",
  acquis: "Tu sais écrire une relation « plusieurs vers plusieurs », et couper un lien sans effacer personne.",
  suite: "Trois heures du matin. Un bruit de chaînes, dans l'escalier. Vous ouvrez la porte d'un seul coup. Perséverin, en chemise de nuit, traîne derrière lui six mètres de ferraille. « … Je peux tout expliquer », dit-il. Et il s'endort, debout."
};
