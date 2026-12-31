/* Leçon 7 — « Séance tenante », épisode 7 : les quatre états d'une entité, contains, detach, et persist qui annule un remove.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Quatre façons d'être là",
  decor: "manoir-quatre",
  decorFin: "manoir-guet",
  avant: "Perséverin note tout ce qui change, tant que la séance est ouverte. Et le courant d'air a ri.",
  debut: "« Être là, dit Perséverin, c'est plus compliqué qu'on ne croit. Il y a quatre façons. » Il compte sur ses griffes. « Pas encore inscrit. Présent, et surveillé. Inscrit, mais plus surveillé. » Il s'arrête, le quatrième doigt en l'air. « Et la quatrième ? — J'aime mieux ne pas en parler. »",
  but: "Savoir où en est quelqu'un, rien qu'en lisant le code.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "private String humeur;", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "public String getHumeur() { return humeur; }", "public void setHumeur(String humeur) { this.humeur = humeur; }", "}", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE, humeur VARCHAR(40));", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02', 'distrait'), (2, 'Feu', 'Hortense', '1792-10-19', 'soupçonneuse'), (3, 'Feu', 'Gontran', '1801-01-06', 'nerveux'), (4, 'Feu', 'Ernestine', '1803-07-14', 'en voix'), (5, 'Feu', 'Théodule', '1810-03-21', 'ponctuel'), (6, 'Feu', 'Mathurin', '1811-11-11', 'boudeur'), (7, 'Feu', 'Léontine', '1820-02-29', 'glaciale'), (8, 'Feu', 'Zélie', '1833-05-05', 'joyeuse'), (9, 'Feu', 'Zoé', '1833-05-05', 'joyeuse'), (10, 'Feu', 'Gaspard', '1840-09-30', 'inquiet'), (11, 'Feu', 'Victorine', '1872-06-12', 'absente'), (12, 'Feu', 'Achille', '1899-12-24', 'absent'), (14, NULL, 'Tison', '2026-11-01', 'fier'), (15, NULL, 'Moi', '2026-11-01', 'fatigué');"],
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une question règle presque tout : <em>est-ce qu'on te surveille ?</em> Pour l'essai, tu prends le premier nom qui passe. « Vous avez choisi le mien, dit Perséverin. Je n'y suis pas, vous savez. Personne ne m'a jamais inscrit. »",
      demande: "Trois réponses, <code>true</code> ou <code>false</code>, une par ligne.",
      montre: ["Occupant p = new Occupant(\"Perséverin\");", "System.out.println(em.contains(p));", "", "Occupant o = em.find(Occupant.class, 2L);", "System.out.println(em.contains(o));", "", "em.detach(o);", "System.out.println(em.contains(o));"],
      reponses: ["false\ntrue\nfalse"],
      faux: [
        { t: "true\ntrue\nfalse", non: "Un <code>new</code> ne prévient personne. Perséverin existe, mais nulle part au registre." },
        { t: "false\ntrue\ntrue", non: "<code>detach</code> la décroche. Elle a toujours son numéro, mais plus personne ne la regarde." },
        { t: "false\nfalse\nfalse", non: "Une fiche qu'on vient de charger est sous surveillance." }
      ],
      preuve: { lang: "spring", dans: ["@"] },
      indices: [
        "Le premier vient d'un <code>new</code>, et de rien d'autre.",
        "La deuxième vient d'être chargée.",
        "La troisième, on vient de la lâcher."
      ],
      reussite: "« Cent ans de service, dit Tison, et tu n'es pas dans le livre ? — On oublie toujours le personnel, dit Perséverin. Ce n'est pas grave. » Il a répondu un peu vite.",
      trouve: "<code>em.contains(o)</code> dit si un objet est surveillé, <em>géré</em>, en ce moment."
    },
    {
      type: "toucher",
      recit: "Hortense, encore elle. Tu la charges, tu fermes la séance, et là, elle découvre que quelqu'un a bougé son carnet. Elle est furieuse. Tu le notes sur sa fiche.",
      demande: "Dans quel état est la fiche d'Hortense, à la dernière ligne ?",
      montre: ["Occupant hortense = em.find(Occupant.class, 2L);", "em.close();", "hortense.setHumeur(\"furieuse\");"],
      choix: [
        { t: "transiente", non: "Pas encore inscrite ? Elle a son numéro depuis longtemps." },
        { t: "détachée", oui: true },
        { t: "gérée", non: "La séance est fermée. Il n'y a plus personne pour la surveiller." }
      ],
      preuve: { lang: "spring", dans: ["@", "System.out.println(hortense.getId() == null ? \"transiente\" : em.isOpen() && em.contains(hortense) ? \"gérée\" : \"détachée\");"], sortie: "détachée" },
      indices: [
        "A-t-elle un numéro ? Oui.",
        "La séance qui l'a chargée est-elle encore ouverte ? Non.",
        "Inscrite, mais plus surveillée."
      ],
      reussite: "Détachée. Elle peut être furieuse tant qu'elle veut, le registre n'en saura rien. « C'est vexant », dit Hortense. C'est surtout très utile à savoir.",
      trouve: "<em>Transiente</em> : jamais inscrite. <em>Gérée</em> : surveillée. <em>Détachée</em> : inscrite, mais plus surveillée."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tison se penche pour voir. Sa queue balaie la table, la plume glisse. <code>em.remove(gontran);</code> Dans le couloir, un cri. Gontran regarde sa patte. Elle s'efface, doucement, en partant du bout.",
      demande: "La transaction n'est pas validée. Écris la ligne qui annule la suppression, pour lui seul.",
      montre: ["tx.begin();", "Occupant gontran = em.find(Occupant.class, 3L);", "em.remove(gontran);", "@", "tx.commit();"],
      reponses: ["em.persist(gontran);"],
      faux: [
        { t: "tx.rollback();", non: "Ça, c'est arracher toute la page. Il serait sauvé, mais tout ce qu'on y a écrit partirait avec." },
        { t: "em.merge(gontran);", non: "<code>merge</code> raccroche une fiche détachée. Il ne veut pas entendre parler d'une fiche condamnée." },
        { t: "em.find(Occupant.class, 3L);", non: "Tu le cherches, et tu ne le trouves déjà plus. Il faut l'<em>inscrire</em>, comme s'il arrivait." }
      ],
      preuve: { lang: "spring", dans: ["@", "lire(\"SELECT prenom FROM occupant WHERE id = 3\");"], sortie: "Gontran" },
      indices: [
        "Il est encore temps : rien n'est validé.",
        "Le verbe qui inscrit, tu l'as déjà écrit pour toi-même.",
        "« Faire durer. » Sur <code>gontran</code>."
      ],
      reussite: "La patte revient, griffe après griffe. Gontran la tourne, la retourne. « C'est curieux, dit-il. J'ai déjà senti ça. Il y a longtemps. » Dans le couloir, Perséverin a lâché le plateau.",
      trouve: "Avant le <code>commit</code>, <code>persist</code> sur une fiche condamnée annule sa suppression."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Puisqu'on en est aux essais, dit Hortense, je voudrais griffonner sur ma fiche sans que tout le monde le sache. » Zoé, elle, veut bien qu'on note tout. Zoé est toujours joyeuse.",
      demande: "Écris la ligne qui lâche Hortense, et elle seule.",
      montre: ["tx.begin();", "Occupant hortense = em.find(Occupant.class, 2L);", "Occupant zoe = em.find(Occupant.class, 9L);", "@", "hortense.setHumeur(\"d'humeur à fouiller\");", "zoe.setHumeur(\"radieuse\");", "tx.commit();"],
      reponses: ["em.detach(hortense);"],
      faux: [
        { t: "em.clear();", non: "Là, tu les lâches toutes les deux. Et Zoé tient à ce qu'on sache qu'elle est radieuse." },
        { t: "em.remove(hortense);", non: "<strong>Non !</strong> Pas l'effacer ! Seulement cesser de la regarder." },
        { t: "em.persist(hortense);", non: "Ça, ce serait la surveiller. Elle l'est déjà, et c'est bien son problème." }
      ],
      preuve: { lang: "spring", dans: ["@", "lire(\"SELECT humeur FROM occupant WHERE id IN (2, 9) ORDER BY id\");"], sortie: "soupçonneuse\nradieuse" },
      indices: [
        "Trois façons de détacher. Une seule vise quelqu'un en particulier.",
        "« Détacher », en anglais, et entre parenthèses, qui.",
        "<code>em.d…(hortense);</code>"
      ],
      reussite: "Hortense griffonne, enfin tranquille. Le registre continue de croire qu'elle est soupçonneuse. Ce n'est pas faux. « Et maintenant, dit-elle sans lever les yeux, la quatrième. »"
    }
  ],
  fin: "Perséverin ramasse les tasses, une par une. « La quatrième, dit-il enfin, c'est <em>condamné</em>. Encore là. Mais plus pour longtemps. Dès qu'on valide… » Il ne finit pas. « Et si on ne valide jamais ? » demande Tison. Une tasse se casse.",
  acquis: "Tu sais reconnaître les quatre états d'une entité, et rattraper quelqu'un avant le commit.",
  suite: "« Reprenons, dit Hortense. Il nous faut des faits. Qui se promène, la nuit, et où ? » Tison se porte volontaire. À minuit, il s'installe dans le couloir, sous une couverture, avec un carnet. Il tremble. La couverture aussi."
};
