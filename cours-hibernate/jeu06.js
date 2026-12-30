/* Leçon 6 — « Séance tenante », épisode 6 : le dirty checking, un seul UPDATE au commit, et merge.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Il a tout noté",
  decor: "manoir-humeurs",
  decorFin: "manoir-souffle",
  avant: "Tison est l'occupant 14, toi le 15. Le 13 n'existe pas, et personne ne veut en parler.",
  debut: "Au petit déjeuner, Hortense exige un relevé. « L'humeur de chacun. C'est capital. On assassine rarement de bonne humeur. » Il faut donc corriger des fiches. Tu cherches la méthode <code>update</code>. Il n'y en a pas. Tu cherches encore. Perséverin toussote. « Ne cherchez pas, dit-il. Je remarque tout. »",
  but: "Modifier une fiche sans rien demander à personne.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "private String humeur;", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "public String getHumeur() { return humeur; }", "public void setHumeur(String humeur) { this.humeur = humeur; }", "}", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE, humeur VARCHAR(40));", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02', 'distrait'), (2, 'Feu', 'Hortense', '1792-10-19', 'soupçonneuse'), (3, 'Feu', 'Gontran', '1801-01-06', 'nerveux'), (4, 'Feu', 'Ernestine', '1803-07-14', 'en voix'), (5, 'Feu', 'Théodule', '1810-03-21', 'ponctuel'), (6, 'Feu', 'Mathurin', '1811-11-11', 'boudeur'), (7, 'Feu', 'Léontine', '1820-02-29', 'glaciale'), (8, 'Feu', 'Zélie', '1833-05-05', 'joyeuse'), (9, 'Feu', 'Zoé', '1833-05-05', 'joyeuse'), (10, 'Feu', 'Gaspard', '1840-09-30', 'inquiet'), (11, 'Feu', 'Victorine', '1872-06-12', 'absente'), (12, 'Feu', 'Achille', '1899-12-24', 'absent'), (14, NULL, 'Tison', '2026-11-01', 'fier'), (15, NULL, 'Moi', '2026-11-01', 'fatigué');"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "On commence par Mathurin, le numéro 6. Il boude depuis 1911. Plus personne ne sait pourquoi, et lui non plus. Il refuse qu'on en discute.",
      demande: "Quelle ligne note au registre que Mathurin boude <em>définitivement</em> ?",
      montre: ["tx.begin();", "Occupant o = em.find(Occupant.class, 6L);", "@", "tx.commit();"],
      choix: [
        { t: "em.update(o, \"boudeur, définitivement\");", non: "Ce verbe-là n'existe pas. Cherche dans la liste : il n'y a rien." },
        { t: "o.setHumeur(\"boudeur, définitivement\");", oui: true },
        { t: "em.save(o);", non: "<code>save</code> n'est pas d'ici : c'est chez Spring Data. Et puis, qu'as-tu changé ?" }
      ],
      preuve: { lang: "spring", dans: ["@", "lire(\"SELECT humeur FROM occupant WHERE id = 6\");"], sortie: "boudeur, définitivement" },
      indices: [
        "La fiche vient d'être chargée. Elle est sous surveillance.",
        "On ne prévient pas la base. On change l'objet, comme n'importe quel objet.",
        "Un simple setter."
      ],
      reussite: "Tu changes l'objet. C'est tout. Au <code>commit</code>, Perséverin compare avec ce qu'il avait lu, hausse un sourcil, et descend corriger. « Je l'aurais parié », dit-il.",
      trouve: "Un objet chargé est surveillé : on le modifie, et l'UPDATE part tout seul au <code>commit</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Mathurin change d'avis. Il boude <em>beaucoup</em>. Non : il boude <em>un peu</em>. Non : <em>énormément</em>. Perséverin attend, la patte sur la rampe. Il ne descendra pas trois fois.",
      demande: "De <code>begin</code> à <code>commit</code>, combien d'ordres SQL envoie-t-il en tout ?",
      montre: ["tx.begin();", "Occupant o = em.find(Occupant.class, 6L);", "o.setHumeur(\"boude beaucoup\");", "o.setHumeur(\"boude un peu\");", "o.setHumeur(\"boude énormément\");", "tx.commit();"],
      reponses: ["2"],
      faux: [
        { t: "4", non: "Trois setters ne font pas trois UPDATE. Il ne compare qu'une fois, à la fin." },
        { t: "1", non: "Il y a aussi la lecture : il a bien fallu aller chercher la fiche." },
        { t: "3", non: "Un <code>SELECT</code> pour lire. Et ensuite ? Il ne regarde que la dernière valeur." }
      ],
      preuve: { lang: "spring", dans: ["@", "combien();"] },
      indices: [
        "Un pour aller lire la fiche.",
        "Au <code>commit</code>, il compare la fiche à ce qu'il avait lu. Une seule fois.",
        "Un <code>SELECT</code>, un <code>UPDATE</code>."
      ],
      reussite: "Deux. Un pour lire, un pour écrire, avec la dernière version. Et si Mathurin était revenu à son humeur du matin ? « Je ne serais même pas descendu », dit Perséverin.",
      trouve: "Dix modifications font un seul UPDATE. Aucune différence, aucun UPDATE."
    },
    {
      type: "toucher", code: true,
      recit: "Hortense t'a laissé sa carte, hier soir. Mais la séance d'hier est fermée. Tu écris <em>ravie</em> sur la carte. Rien ne se passe. Elle est détachée : plus personne ne la surveille.",
      demande: "<code>merge</code> la raccroche. Sur quoi faut-il écrire, ensuite ?",
      montre: ["tx.begin();", "Occupant fiche = em.merge(carte);", "@", "tx.commit();"],
      choix: [
        { t: "carte.setHumeur(\"ravie\");", non: "La carte est restée ce qu'elle était : un bout de carton. <code>merge</code> en a fait une copie." },
        { t: "em.merge(\"ravie\");", non: "On raccroche un occupant, pas une humeur." },
        { t: "fiche.setHumeur(\"ravie\");", oui: true }
      ],
      preuve: { lang: "spring", dans: ["Occupant carte = em.find(Occupant.class, 2L); em.close(); EntityManager em = emf.createEntityManager(); EntityTransaction tx = em.getTransaction();", "@", "lire(\"SELECT humeur FROM occupant WHERE id = 2\");"], sortie: "ravie" },
      indices: [
        "<code>merge</code> ne rattache pas ton objet. Il rend quelque chose.",
        "Ce qu'il rend, lui, est surveillé.",
        "Regarde à gauche du signe égal."
      ],
      reussite: "Hortense ravie. Ça dure le temps d'un <code>commit</code>. « La carte, elle, n'est qu'un souvenir, dit Perséverin. On peut écrire dessus. Ça ne change rien à personne. »",
      trouve: "<code>merge</code> rend une copie surveillée ; l'original, lui, reste détaché."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« C'est agaçant, dit Tison. Deux Hortense, une vraie et une en carton, et on se trompe toujours de laquelle. — Alors n'en gardez qu'une », dit Hortense, qui n'aime pas la concurrence.",
      demande: "Raccroche <code>carte</code>, et fais en sorte que <code>carte</code> soit, désormais, celle qu'on surveille.",
      montre: ["tx.begin();", "@", "carte.setHumeur(\"soupçonneuse\");", "tx.commit();"],
      reponses: ["carte = em.merge(carte);"],
      faux: [
        { t: "em.merge(carte);", non: "Il t'a rendu la bonne, et tu l'as laissée tomber. Range-la quelque part." },
        { t: "em.persist(carte);", non: "<code>persist</code>, c'est pour quelqu'un de tout neuf. Hortense a déjà un numéro : il refuse." },
        { t: "carte = em.persist(carte);", non: "<code>persist</code> ne rend rien du tout. Et il ne veut pas d'une carte déjà numérotée." }
      ],
      preuve: { lang: "spring", dans: ["Occupant carte = em.find(Occupant.class, 2L); em.close(); carte.setHumeur(\"ravie\"); EntityManager em = emf.createEntityManager(); EntityTransaction tx = em.getTransaction();", "@", "lire(\"SELECT humeur FROM occupant WHERE id = 2\");"], sortie: "soupçonneuse" },
      indices: [
        "Le même verbe que juste avant.",
        "Cette fois, ce qu'il rend prend la place de l'original.",
        "<code>carte = …(carte);</code>"
      ],
      reussite: "Une seule Hortense, bien accrochée, et de nouveau soupçonneuse. « Me revoilà », dit-elle, et elle regarde Gontran, qui avale son café de travers. Le café traverse aussi."
    }
  ],
  fin: "Le relevé est prêt. <em>Gontran, nerveux. Léontine, glaciale. Ernestine, en voix, hélas.</em> En face des deux derniers, Victorine et Achille, Perséverin a écrit : <em>absents</em>. Ils sont pourtant là, au bout de la table. Ils regardent la treizième chaise.",
  acquis: "Tu sais modifier sans rien demander, compter les ordres envoyés, et raccrocher une fiche détachée.",
  suite: "Tout en bas du relevé, une ligne que personne n'a dictée, avec l'écriture de Tison : <em>Couloir, trois heures. Quelqu'un a soufflé ma flamme.</em> « Un courant d'air », dit Perséverin. Tison secoue la tête. « Il a <em>ri</em>. »"
};
