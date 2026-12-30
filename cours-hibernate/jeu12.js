/* Leçon 12 — « Séance tenante », épisode 12 : EAGER et LAZY, la doublure, LazyInitializationException, charger avant de fermer.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "La séance est levée",
  decor: "manoir-vis",
  decorFin: "manoir-lueur",
  avant: "Feu, c'est leur nom de famille. Ils ne sont pas morts. Alors, que sont-ils ?",
  debut: "« Les chaînes, c'est moi, avoue Perséverin. Les plaques aussi. » Il ouvre une boîte. Dix-huit plaques de cuivre. <em>Feu Marcel. Feu Lucienne.</em> « Dix-huit acheteurs. Je voulais qu'ils s'en aillent. — Pourquoi ? — Pour qu'ils s'en aillent », dit-il, et il s'endort sur le mot suivant.",
  but: "Comprendre pourquoi certains répondent, et d'autres pas.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "@OneToMany(mappedBy = \"occupant\") private List<Apparition> apparitions = new ArrayList<>();", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "public List<Apparition> getApparitions() { return apparitions; }", "}", "// Apparition.java", "@Entity @Table(name = \"apparition\") public class Apparition {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String lieu;", "@ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = \"occupant_id\", nullable = false) private Occupant occupant;", "protected Apparition() { }", "public Apparition(String lieu) { this.lieu = lieu; }", "public Long getId() { return id; }", "public String getLieu() { return lieu; }", "public Occupant getOccupant() { return occupant; }", "public void setOccupant(Occupant occupant) { this.occupant = occupant; }", "}", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE, humeur VARCHAR(40));", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02', 'distrait'), (2, 'Feu', 'Hortense', '1792-10-19', 'soupçonneuse'), (3, 'Feu', 'Gontran', '1801-01-06', 'nerveux'), (4, 'Feu', 'Ernestine', '1803-07-14', 'en voix'), (5, 'Feu', 'Théodule', '1810-03-21', 'ponctuel'), (6, 'Feu', 'Mathurin', '1811-11-11', 'boudeur'), (7, 'Feu', 'Léontine', '1820-02-29', 'glaciale'), (8, 'Feu', 'Zélie', '1833-05-05', 'joyeuse'), (9, 'Feu', 'Zoé', '1833-05-05', 'joyeuse'), (10, 'Feu', 'Gaspard', '1840-09-30', 'inquiet'), (11, 'Feu', 'Victorine', '1872-06-12', 'absente'), (12, 'Feu', 'Achille', '1899-12-24', 'absent'), (14, NULL, 'Tison', '2026-11-01', 'fier'), (15, NULL, 'Moi', '2026-11-01', 'fatigué');", "CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));", "INSERT INTO apparition (lieu, occupant_id) VALUES ('cuisine', 10), ('baignoire', 4), ('miroir', 2), ('escalier', 1), ('escalier', 2);"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "On charge une apparition, rien qu'une, pour lire le lieu. Et voilà Perséverin qui remonte avec le lieu, <em>et</em> le fantôme tout entier sur le dos. Personne ne le lui avait demandé. Personne ne le lui avait interdit.",
      demande: "Quelle étiquette lui épargne le fantôme, tant qu'on n'en a pas besoin ?",
      montre: ["@", "private Occupant occupant;"],
      choix: [
        { t: "@ManyToOne", non: "Sans rien préciser, vers un seul objet, il est <em>avide</em> : il ramène tout, tout de suite." },
        { t: "@ManyToOne(fetch = FetchType.EAGER)", non: "« Avide ». C'est justement ce qu'il vient de faire." },
        { t: "@ManyToOne(fetch = FetchType.LAZY)", oui: true }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["// Apparition.java", "@Entity @Table(name = \"apparition\") public class Apparition { @Id private Long id; protected Apparition() { }", "@JoinColumn(name = \"occupant_id\")", "@", "}", "// console", "em.find(Apparition.class, 3L); dits();"], sortie: "SELECT id,occupant_id FROM apparition WHERE id=?" },
      indices: [
        "Vers un seul objet, le réglage par défaut est avide.",
        "On veut l'autre : paresseux.",
        "En anglais : <em>lazy</em>."
      ],
      reussite: "Une petite requête, un petit voyage. À la place du fantôme, il pose une doublure : un nom sur une chaise vide. « Si vous lui parlez, dit-il, j'irai le chercher. Pas avant. »",
      trouve: "Vers un seul objet, tout est chargé par défaut. <code>LAZY</code> attend qu'on y touche."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Une liste, elle, est paresseuse d'office. On appelle Hortense. On lui demande ses apparitions. On les compte. À chaque phrase, tu tends l'oreille vers l'escalier.",
      demande: "En tout, combien de fois Perséverin est-il descendu ?",
      montre: ["Occupant o = em.find(Occupant.class, 2L);", "List<Apparition> liste = o.getApparitions();", "int n = liste.size();"],
      reponses: ["2"],
      faux: [
        { t: "3", non: "La deuxième ligne ne lui coûte rien : il te tend une liste, sans l'ouvrir." },
        { t: "1", non: "Pour les compter, il a bien fallu aller les voir." }
      ],
      preuve: { lang: "spring", dans: ["@", "combien();"] },
      indices: [
        "Un voyage pour Hortense.",
        "Prendre la liste n'est pas la regarder.",
        "<code>size()</code>, lui, a besoin de savoir."
      ],
      reussite: "Deux. Un pour elle, un pour ses apparitions, au moment exact où tu as voulu les compter. « Rien avant, rien de trop », dit Perséverin. Il appelle ça de la politesse.",
      trouve: "Une liste paresseuse n'est chargée qu'au premier vrai contact : <code>size()</code>, une boucle…"
    },
    {
      type: "toucher",
      recit: "Puis on ferme la séance. Hortense, la fiche, est encore là, sur la table, avec ce qu'elle savait. Mais il n'y a plus personne dans l'escalier.",
      demande: "Le programme s'arrête en criant. Qu'a-t-on demandé de trop ?",
      montre: ["Occupant o = em.find(Occupant.class, 2L);", "em.close();", "", "System.out.println(o.getPrenom());", "System.out.println(o.getApparitions().size());"],
      choix: [
        { t: "Son prénom", non: "Il était déjà sur la fiche. Pas besoin de redescendre." },
        { t: "Ses apparitions", oui: true },
        { t: "De fermer la séance", non: "On a le droit, et même le devoir. C'est ce qu'on demande <em>après</em> qui coince." }
      ],
      preuve: { lang: "spring", dans: ["@"], sortie: "Hortense", exception: "LazyInitializationException" },
      indices: [
        "Qu'est-ce qui était déjà chargé au moment de fermer ?",
        "Qu'est-ce qui attendait qu'on y touche ?",
        "La liste. Personne ne l'avait ouverte."
      ],
      reussite: "<em>LazyInitializationException : no session.</em> Plus de séance. « Elle ne peut plus répondre, traduit Perséverin. Ce qu'elle savait, oui. Le reste, il aurait fallu descendre. Et je ne descends que pour une séance ouverte. »",
      trouve: "Séance fermée, plus rien de neuf : toucher une liste jamais ouverte lève <code>LazyInitializationException</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Il suffisait de demander avant », dit Léontine. Tout ce dont on aura besoin, on le touche tant que la séance est ouverte. Après, on peut fermer tranquille.",
      demande: "Écris la ligne qui ouvre la liste d'Hortense à temps, en la comptant.",
      montre: ["Occupant o = em.find(Occupant.class, 2L);", "@", "em.close();", "", "System.out.println(o.getApparitions().size());"],
      reponses: ["o.getApparitions().size();", "int n = o.getApparitions().size();"],
      faux: [
        { t: "o.getApparitions();", non: "Tu as pris la liste, et tu ne l'as pas ouverte. Il n'est pas descendu." },
        { t: "o.getPrenom();", non: "Le prénom est déjà là. C'est la liste qui manque." },
        { t: "em.getApparitions();", non: "La séance n'a pas d'apparitions. Hortense, si." }
      ],
      preuve: { lang: "spring", dans: ["@"], sortie: "2" },
      indices: [
        "Prendre la liste ne suffit pas. Il faut un vrai contact.",
        "C'est presque la dernière ligne du programme, sans l'affichage.",
        "<code>o.get…().s…();</code>"
      ],
      reussite: "Il descend une fois, à temps. Tu fermes. Et la fiche répond encore : <em>deux</em>. « La séance est levée », dit Perséverin, et il souffle la bougie."
    }
  ],
  fin: "« Résumons, dit Hortense. Une fiche dont la séance est fermée ne peut plus rien répondre de neuf. » Tout le monde hoche la tête. Tison lève la patte, comme à l'école. « Mais toi, tu réponds. À tout. Tout le temps. » Il réfléchit très fort. « Alors, ta séance à <em>toi</em>… »",
  acquis: "Tu sais quand une relation se charge, pourquoi elle échoue, et comment la charger à temps.",
  suite: "« … elle est encore ouverte. » Un grand silence. Quelqu'un, dans cette maison, a ouvert une séance, et ne l'a jamais refermée. Sous la porte de la cave, il y a une lueur. Violette. Perséverin a posé son plateau. « <em>Enfin</em> », dit-il, et il pleure un peu."
};
