/* Leçon 18 — « Séance tenante », épisode 18 : le problème N+1, JOIN contre JOIN FETCH, et la séance qu'on peut fermer.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Douze, plus un",
  decor: "manoir-marches",
  decorFin: "manoir-dessous",
  avant: "Valider efface les douze. Annuler efface quelqu'un d'autre. Et Perséverin s'endort avant le nom.",
  debut: "On va fouiller toutes les chambres. Perséverin, réveillé à grands coups de thé noir, descend chercher la liste. Puis il redescend, pour la chambre d'Anatole. Puis pour celle d'Hortense. Au sixième voyage, il s'assoit sur une marche. « Ça va passer, dit-il. C'est seulement l'escalier. Et cent ans. »",
  but: "Épargner les jambes de Perséverin, pour qu'il puisse enfin finir une phrase.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "@ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = \"chambre_id\") private Chambre chambre;", "@OneToMany(mappedBy = \"occupant\") private List<Apparition> apparitions = new ArrayList<>();", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "public Chambre getChambre() { return chambre; }", "public List<Apparition> getApparitions() { return apparitions; }", "}", "// Apparition.java", "@Entity @Table(name = \"apparition\") public class Apparition {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String lieu;", "@ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = \"occupant_id\", nullable = false) private Occupant occupant;", "protected Apparition() { }", "public Apparition(String lieu) { this.lieu = lieu; }", "public Long getId() { return id; }", "public String getLieu() { return lieu; }", "public Occupant getOccupant() { return occupant; }", "public void setOccupant(Occupant occupant) { this.occupant = occupant; }", "}", "// Chambre.java", "@Entity @Table(name = \"chambre\") public class Chambre {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "private int numero;", "protected Chambre() { }", "public int getNumero() { return numero; }", "}", "// registre.sql", "CREATE TABLE chambre (id BIGINT PRIMARY KEY AUTO_INCREMENT, numero INT NOT NULL);", "INSERT INTO chambre (numero) VALUES (1), (2), (3), (4), (5), (6), (7), (8), (9), (10), (11), (12), (13);", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE, chambre_id BIGINT, FOREIGN KEY (chambre_id) REFERENCES chambre(id));", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02', 1), (2, 'Feu', 'Hortense', '1792-10-19', 2), (3, 'Feu', 'Gontran', '1801-01-06', 3), (4, 'Feu', 'Ernestine', '1803-07-14', 4), (5, 'Feu', 'Théodule', '1810-03-21', 5), (6, 'Feu', 'Mathurin', '1811-11-11', 6), (7, 'Feu', 'Léontine', '1820-02-29', 7), (8, 'Feu', 'Zélie', '1833-05-05', 8), (9, 'Feu', 'Zoé', '1833-05-05', 9), (10, 'Feu', 'Gaspard', '1840-09-30', 10), (11, 'Feu', 'Victorine', '1872-06-12', 11), (12, 'Feu', 'Achille', '1899-12-24', 12);", "CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));", "INSERT INTO apparition (lieu, occupant_id) VALUES ('cuisine', 10), ('baignoire', 4), ('miroir', 2), ('escalier', 1), ('escalier', 2);"],
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Douze occupants. Chacun a sa chambre, et la relation est paresseuse, comme il se doit. Le code a l'air innocent. Tu fermes les yeux, et tu comptes les pas dans l'escalier.",
      demande: "En tout, combien de voyages ?",
      montre: ["List<Occupant> tous = em.createQuery(", "    \"SELECT o FROM Occupant o\",", "    Occupant.class).getResultList();", "", "for (Occupant o : tous) {", "    int n = o.getChambre().getNumero();", "}"],
      reponses: ["13"],
      faux: [
        { t: "12", non: "Un par chambre, oui. Mais il a d'abord fallu descendre chercher la liste." },
        { t: "1", non: "La liste n'a ramené que des noms de chambre sur des chaises vides. À chaque chaise qu'on touche, il redescend." },
        { t: "24", non: "Pas deux par personne. Compte : la liste, puis une chambre chacun." }
      ],
      preuve: { lang: "spring", dans: ["@", "combien();"] },
      indices: [
        "Un voyage pour la liste.",
        "Puis, dans la boucle, un voyage à chaque chambre qu'on regarde.",
        "Une, plus douze."
      ],
      reussite: "Treize. Personne n'a rien fait de mal, et le voilà par terre. « Un, plus les autres, dit-il. On appelle ça <em>N plus un</em>. Moi, j'appelle ça <em>mardi</em>. »",
      trouve: "N+1 : une requête pour la liste, puis une par ligne, à cause d'une relation touchée dans la boucle."
    },
    {
      type: "toucher",
      recit: "« Facile, dit Tison. On <em>joint</em> les chambres. J'ai suivi, moi, avec le gâteau. » Et il ajoute un <code>JOIN</code>, très fier. Tout le monde écoute l'escalier.",
      demande: "Et maintenant, combien de voyages ?",
      montre: ["for (Occupant o : em.createQuery(", "        \"SELECT o FROM Occupant o JOIN o.chambre\",", "        Occupant.class).getResultList()) {", "    int n = o.getChambre().getNumero();", "}"],
      choix: [
        { t: "1", non: "Ce serait trop beau. Un <code>JOIN</code> tout court sert à trier, à filtrer. Il ne rapporte rien." },
        { t: "2", non: "Il ne fait pas un deuxième voyage groupé. Il recommence exactement comme avant." },
        { t: "13", oui: true }
      ],
      preuve: { lang: "spring", dans: ["@", "combien();"], sortie: "13" },
      indices: [
        "On a demandé <code>SELECT o</code>, et rien d'autre.",
        "Les chambres ont servi à joindre. Elles sont restées en bas.",
        "Alors, dans la boucle, on retouche chaque chaise vide."
      ],
      reussite: "Treize, encore. Perséverin passe, dans un sens, puis dans l'autre. « C'était gentil d'essayer », dit-il à Tison, avec le peu d'air qui lui reste.",
      trouve: "Un <code>JOIN</code> seul filtre, mais ne remplit pas les objets."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il manque un mot. Celui qui dit : <em>et tant que tu y es, rapporte-les</em>. En anglais, c'est ce qu'on crie au chien quand on lui lance un bâton.",
      demande: "Écris les deux mots de la jointure qui <em>rapporte</em>.",
      montre: ["for (Occupant o : em.createQuery(", "        \"SELECT o FROM Occupant o @ o.chambre\",", "        Occupant.class).getResultList()) {", "    int n = o.getChambre().getNumero();", "}"],
      reponses: ["JOIN FETCH", "join fetch", "LEFT JOIN FETCH", "INNER JOIN FETCH"],
      faux: [
        { t: "FETCH", non: "Rapporter quoi ? Il faut d'abord joindre." },
        { t: "FETCH JOIN", non: "Les bons mots, dans l'autre sens." },
        { t: "LEFT JOIN", non: "Celui-là garde tout le monde, mais il ne rapporte rien non plus." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["@", "combien();"], sortie: "1" },
      indices: [
        "Le premier mot, Tison l'a déjà trouvé.",
        "Le second : « va chercher ! »",
        "<code>JOIN F…</code>"
      ],
      reussite: "Un pas. Deux pas. Il remonte, avec douze occupants, douze chambres, et une drôle d'expression. « C'est… tout ? » dit-il. « C'est tout », dis-tu. Il regarde l'escalier comme on regarde un vieil ennemi.",
      trouve: "<code>JOIN FETCH</code> rapporte les objets liés dans la même requête : N+1 voyages deviennent un seul."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Une dernière chose, dit Hortense. Le carnet de Tison. Toutes les apparitions, chacune <em>avec</em> son fantôme. Un seul voyage. Et qu'on puisse fermer la séance derrière. »",
      demande: "Écris la requête entre guillemets : les <code>Apparition a</code>, en rapportant l'<code>occupant</code> de chacune.",
      montre: ["List<Apparition> l = em.createQuery(", "    @,", "    Apparition.class).getResultList();", "em.close();", "", "for (Apparition a : l)", "    System.out.println(", "        a.getOccupant().getPrenom());"],
      reponses: ["\"SELECT a FROM Apparition a JOIN FETCH a.occupant\"", "\"SELECT a FROM Apparition a LEFT JOIN FETCH a.occupant\"", "\"select a from Apparition a join fetch a.occupant\"", "\"FROM Apparition a JOIN FETCH a.occupant\""],
      faux: [
        { t: "\"SELECT a FROM Apparition a\"", non: "La séance est fermée, et les chaises sont vides : au premier prénom, tout s'arrête." },
        { t: "\"SELECT a FROM Apparition a JOIN a.occupant\"", non: "Tu joins, mais tu ne rapportes pas. C'est la phrase de Tison." },
        { t: "\"SELECT a FROM Apparition a JOIN FETCH occupant\"", non: "Hibernate devinerait, ici, parce qu'il n'y en a qu'un. Prends l'habitude de dire de qui : depuis <code>a</code>.", marche: true }
      ],
      preuve: { lang: "spring", dans: ["@"], sortie: "Gaspard\nErnestine\nHortense\nAnatole\nHortense", desordre: true },
      indices: [
        "La même forme qu'avec les chambres.",
        "On part de l'apparition, avec son petit nom.",
        "<code>\"SELECT a FROM Apparition a … a.occupant\"</code>"
      ],
      reussite: "La séance est fermée, et les fiches répondent encore. Un voyage. <em>Un.</em> Perséverin est assis, bien droit. Il n'est pas essoufflé. Il ne sait pas quoi faire de ses pattes."
    }
  ],
  fin: "« Je crois, dit-il lentement, que je vais pouvoir finir une phrase. » Tout le monde se penche. Il ne bâille pas. « Dans la chambre du fond, il y a une enfant. » Il cligne des yeux, stupéfait. « Je l'ai <em>dit</em>. » Et au fond du couloir, quelque chose tombe.",
  acquis: "Tu sais repérer un N+1 en comptant les requêtes, et le régler avec JOIN FETCH.",
  suite: "C'est la plaque de la treizième porte. FEU TISON, par terre. Et dessous, il y en avait une autre. Plus vieille. Plus petite. Vissée tout en bas, à hauteur d'enfant. « Je voulais te le dire, souffle Tison. J'avais promis. » <strong>FEU ALLUMETTE.</strong>"
};
