/* Leçon 1 — « Séance tenante », épisode 1 : le décalage objet-relationnel, l'ORM, JPA et Hibernate, em.find.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Treize pièces pour une seule",
  decor: "manoir-allee",
  decorFin: "manoir-plaque",
  debut: "Tison a acheté une maison. « Treize pièces, pour une seule pièce ! J'en gagne douze. » Au bout de l'allée, elle est immense, et toute noire. Sur le paillasson, REVENEZ-Y, un monsieur très bien mis vous attend. « Lambris, de l'agence Lambris. Vingt et une nuits sur place, et l'on signe. Vendue libre de tout occupant. »",
  but: "Passer la première nuit, et comprendre comment cette maison se souvient de tout.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "}", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02'), (2, 'Feu', 'Hortense', '1792-10-19'), (3, 'Feu', 'Gontran', '1801-01-06'), (4, 'Feu', 'Ernestine', '1803-07-14'), (5, 'Feu', 'Théodule', '1810-03-21'), (6, 'Feu', 'Mathurin', '1811-11-11'), (7, 'Feu', 'Léontine', '1820-02-29'), (8, 'Feu', 'Zélie', '1833-05-05'), (9, 'Feu', 'Zoé', '1833-05-05'), (10, 'Feu', 'Gaspard', '1840-09-30'), (11, 'Feu', 'Victorine', '1872-06-12'), (12, 'Feu', 'Achille', '1899-12-24');"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Un petit majordome gris ouvre la porte. « Perséverin. Je suis un loir, pas un rat. » Il descend à la cave copier une fiche du registre, à la main, colonne par colonne. Il remonte les pattes vides.",
      demande: "En bas, la colonne s'appelle <code>prenom</code>, sans accent. Touche la ligne qui a tout fait rater.",
      montre: ["// rs : la fiche numéro 2, telle quelle", "Long numero = rs.getLong(\"id\");", "String prenom = rs.getString(\"prénom\");", "String arrivee = rs.getString(\"date_arrivee\");"],
      choix: [
        { t: "Long numero = rs.getLong(\"id\");", non: "Le numéro est dans la colonne <code>id</code>. C'est bien écrit, et il l'a bien lu." },
        { t: "String prenom = rs.getString(\"prénom\");", oui: true },
        { t: "String arrivee = rs.getString(\"date_arrivee\");", non: "<code>date_arrivee</code>, avec son tiret bas : c'est exactement le nom de la colonne." }
      ],
      preuve: { lang: "spring", dans: ["PreparedStatement ps = jdbc().prepareStatement(\"SELECT * FROM occupant WHERE id = ?\"); ps.setLong(1, 2L); ResultSet rs = ps.executeQuery(); rs.next();", "@", "System.out.println(prenom);"], corrige: "String prenom = rs.getString(\"prenom\");", sortie: "Hortense" },
      indices: [
        "Entre les guillemets, c'est du texte. Java ne le vérifie jamais.",
        "Compare chaque nom, lettre par lettre, avec celui de la table.",
        "Il y a un accent de trop quelque part."
      ],
      reussite: "Un accent, dans un texte, et Java n'a rien vu venir. « Cent ans que je recopie, soupire Perséverin. Colonne par colonne. » Il a des cernes jusqu'aux moustaches.",
      trouve: "À la main, on recopie chaque colonne, et une faute dans un texte ne se voit qu'au lancement."
    },
    {
      type: "toucher",
      recit: "« Il y a plus simple, dit-il. On déclare une fois, une seule, ce qui correspond à quoi. Ici, au petit salon, des objets. En bas, à la cave, des tables. Après, je me débrouille. »",
      demande: "L'objet qui représente Hortense, la fiche numéro 2, qu'est-ce que c'est, à la cave ?",
      choix: [
        { t: "Une table entière", non: "La table entière, c'est la classe : le moule de toutes les fiches." },
        { t: "Une ligne de la table", oui: true },
        { t: "Une colonne de la table", non: "Une colonne, c'est un attribut : le prénom de tout le monde, l'un sous l'autre." }
      ],
      indices: [
        "Une classe est un moule. Hortense n'est pas un moule.",
        "Elle a un numéro, un prénom, une date. Tout ça, côte à côte.",
        "Dans la table, on la trouve avec <code>WHERE id = 2</code>."
      ],
      reussite: "« Voilà, dit Perséverin. Une classe, une table. Un objet, une ligne. Un attribut, une colonne. » Il a l'air soulagé. Ce n'est pas tous les jours qu'on l'écoute.",
      trouve: "Classe ↔ table, objet ↔ ligne, attribut ↔ colonne, référence ↔ clé étrangère."
    },
    {
      type: "ordonner",
      recit: "« Et qui fait le travail ? » demande Tison. Perséverin montre son col. Un mot y est brodé : <em>Hibernate</em>. « C'est l'uniforme. La règle de la maison, elle, s'appelle JPA. »",
      demande: "De ta demande jusqu'à la cave, remets la chaîne en ordre.",
      morceaux: ["Ton code, au petit salon", "JPA, la règle de la maison", "Hibernate, qui l'applique", "JDBC, l'escalier", "MySQL, la cave"],
      indices: [
        "On part d'en haut : toi.",
        "Tu ne parles qu'à la règle. Quelqu'un d'autre l'applique.",
        "Et pour descendre, il lui faut l'escalier."
      ],
      reussite: "« C'est ça, dit Perséverin. Vous parlez à la règle. Moi, je fais les marches. » Il les compte, pour lui tout seul. Il en est à un très grand nombre.",
      trouve: "JPA est la norme, Hibernate le moteur, et JDBC le chemin jusqu'à la base."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Une fiche ? Demandez, et je descends. Une classe, un numéro, c'est tout ce qu'il me faut. Et cette fois, pas une seule colonne à recopier. » Il attend, une patte sur la rampe. Il bâille.",
      demande: "Demande à <code>em</code> de trouver l'occupant numéro 2. Un seul appel, avec un <code>L</code> après le nombre.",
      montre: ["Occupant o = @;"],
      reponses: ["em.find(Occupant.class, 2L)", "em.find(Occupant.class, 2)"],
      faux: [
        { t: "em.find(Occupant, 2L)", non: "Il lui faut la classe elle-même, avec <code>.class</code> au bout." },
        { t: "em.find(2L, Occupant.class)", non: "Dans l'autre ordre : d'abord quoi, ensuite lequel." },
        { t: "em.get(Occupant.class, 2L)", non: "Ici, on ne dit pas « prends ». On dit « trouve », en anglais." },
        { t: "SELECT * FROM occupant WHERE id = 2", non: "Ça, c'est son travail à lui. Dis-lui qui tu veux, pas comment le chercher." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["@", "System.out.println(o.getPrenom());"], sortie: "Hortense" },
      indices: [
        "C'est <code>em</code>, l'EntityManager, qui cherche pour toi.",
        "« Trouver », en anglais. Puis, entre parenthèses, la classe et le numéro.",
        "<code>em.f…(Occupant.class, …)</code>"
      ],
      reussite: "Il descend, il remonte, et la fiche est là, complète. « Hortense, lit Tison. Quelle belle écriture. Elle habite ici ? » Perséverin hésite. « Oui et non », dit-il."
    }
  ],
  fin: "Il vous montre vos chambres. Treize portes, treize plaques de cuivre. <em>Feu Anatole. Feu Hortense. Feu Gontran…</em> « Feu, lit Tison. Comme dans feu ma tante. Comme dans feu le roi. Ça veut dire que… — Oui », dis-tu. Vous marchez plus vite.",
  acquis: "Tu sais ce qu'un ORM met en face de quoi, et demander un objet au lieu d'écrire une requête.",
  suite: "Au bout du couloir, la treizième plaque brille. Elle vient d'être vissée. Tison lève la tête, et il s'arrête de respirer. <strong>FEU TISON.</strong>"
};
