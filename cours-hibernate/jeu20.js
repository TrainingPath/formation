/* Leçon 20 — « Séance tenante », épisode 20 : la couche de persistance, un DAO qui reçoit son EntityManager, Optional, persist ou merge, une opération sûre.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Libre de tout occupant",
  decor: "manoir-transparent",
  decorFin: "manoir-inspire",
  avant: "Perséverin dort, enfin. Et M. Lambris a retrouvé sa plume violette.",
  debut: "Sur le paillasson, M. Lambris a installé une petite table et une lampe. Il écrit, sans se presser, dans la page de 1926. <em>remove, Tison. remove, Moi.</em> Tison lève sa patte vers la lampe. On voit la lampe à travers. « C'est la dernière nuit, dit M. Lambris. À minuit, je valide. »",
  but: "Tout préparer maintenant, pour n'avoir qu'un geste à faire si la plume revient.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "}", "// Cave.java", "public class Cave {", "public static void compter() throws Exception { Console__.lire(\"SELECT COUNT(*) FROM occupant WHERE id < 13\"); }", "public static List<Occupant> famille(EntityManager em) { return em.createQuery(\"SELECT o FROM Occupant o WHERE o.id < 13 ORDER BY o.id\", Occupant.class).getResultList(); }", "}", "// OccupantDao.java", "public class OccupantDao { private final EntityManager em; public OccupantDao(EntityManager em) { this.em = em; } public Optional<Occupant> trouver(Long id) { return Optional.ofNullable(em.find(Occupant.class, id)); } public void inscrire(Occupant o) { em.persist(o); } }", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02'), (2, 'Feu', 'Hortense', '1792-10-19'), (3, 'Feu', 'Gontran', '1801-01-06'), (4, 'Feu', 'Ernestine', '1803-07-14'), (5, 'Feu', 'Théodule', '1810-03-21'), (6, 'Feu', 'Mathurin', '1811-11-11'), (7, 'Feu', 'Léontine', '1820-02-29'), (8, 'Feu', 'Zélie', '1833-05-05'), (9, 'Feu', 'Zoé', '1833-05-05'), (10, 'Feu', 'Gaspard', '1840-09-30'), (11, 'Feu', 'Victorine', '1872-06-12'), (12, 'Feu', 'Achille', '1899-12-24');"],
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "« Une classe, dit Hortense. Tout ce qu'on sait faire aux occupants, au même endroit. Sinon, à minuit, on cherchera. » Et la séance ? Elle ne la crée pas : elle la <em>reçoit</em>. On ne sait pas encore laquelle ce sera.",
      demande: "Écris ce que le constructeur reçoit : son type, puis son nom, <code>em</code>.",
      montre: ["public class OccupantDao {", "    private final EntityManager em;", "", "    public OccupantDao(@) {", "        this.em = em;", "    }"],
      reponses: ["EntityManager em", "final EntityManager em"],
      faux: [
        { t: "em", non: "Le nom, oui. Mais en Java, on annonce d'abord le type." },
        { t: "EntityManagerFactory em", non: "Pas la fabrique : la séance, déjà ouverte par quelqu'un d'autre." },
        { t: "", non: "Les mains vides ? Alors, dans quelle séance travaillera-t-elle ?" }
      ],
      preuve: { lang: "spring", dans: ["// OccupantDao.java", "@", "public String prenom(Long id) { return em.find(Occupant.class, id).getPrenom(); } }", "// console", "System.out.println(new OccupantDao(em).prenom(2L));"], sortie: "Hortense" },
      indices: [
        "Regarde le champ, juste au-dessus : il attend la même chose.",
        "D'abord le type, ensuite le nom.",
        "<code>Entity… em</code>"
      ],
      reussite: "La classe est prête à travailler dans n'importe quelle séance : la tienne, celle d'hier… ou une autre. Personne ne prononce la date. « Un DAO, dit Théodule. J'ai lu ça quelque part. »",
      trouve: "Un DAO regroupe l'accès aux données ; il reçoit son <code>EntityManager</code>, il ne le crée pas."
    },
    {
      type: "toucher", code: true,
      recit: "Trouver quelqu'un. On sait faire. Mais au numéro 13, vu d'ici, il n'y a personne, et <code>null</code> finit toujours par exploser au pire moment. « Dis-le tout de suite, fait Léontine, que ça peut être vide. »",
      demande: "Que rend la méthode ?",
      montre: ["public Optional<Occupant> trouver(Long id) {", "    return @;", "}"],
      choix: [
        { t: "em.find(Occupant.class, id)", non: "On a promis un <code>Optional</code>, et tu rends un occupant tout nu. Java refuse." },
        { t: "Optional.of(em.find(Occupant.class, id))", non: "Celui-là jure qu'il y a quelqu'un. Au numéro 13, il explose." },
        { t: "Optional.ofNullable(em.find(Occupant.class, id))", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// OccupantDao.java", "public class OccupantDao { private final EntityManager em; public OccupantDao(EntityManager em) { this.em = em; }", "@", "}", "// console", "OccupantDao dao = new OccupantDao(em); System.out.println(dao.trouver(2L).isPresent() + \" \" + dao.trouver(13L).isPresent());"], sortie: "true false" },
      indices: [
        "<code>find</code> peut rendre <code>null</code>.",
        "Il faut une boîte qui accepte d'être vide.",
        "« Nullable » : qui peut être nul."
      ],
      reussite: "Une boîte, vide ou pleine, et personne n'est surpris. Allumette lit par-dessus ton épaule. « Vu d'ici, je n'existe pas, dit-elle. — Pas encore », dis-tu.",
      trouve: "<code>Optional.ofNullable(em.find(…))</code> : on annonce qu'il n'y a peut-être personne."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Enregistrer quelqu'un. Il y a deux cas, toujours les mêmes : il n'a pas encore de numéro, on l'inscrit. Il en a déjà un, il revient d'une séance fermée : on le raccroche.",
      demande: "Complète la seconde branche.",
      montre: ["public void sauvegarder(Occupant o) {", "    if (o.getId() == null)", "        em.persist(o);", "    else", "        @", "}"],
      reponses: ["em.merge(o);"],
      faux: [
        { t: "em.persist(o);", non: "Il a déjà un numéro, et il est détaché : <code>persist</code> le refuse." },
        { t: "em.update(o);", non: "Ce verbe n'existe toujours pas. Tu l'as cherché, le sixième jour." },
        { t: "em.detach(o);", non: "Ça, c'est le lâcher. On veut le contraire." }
      ],
      preuve: { lang: "spring", dans: ["// OccupantDao.java", "public class OccupantDao { private final EntityManager em; public OccupantDao(EntityManager em) { this.em = em; }", "@", "}", "// console", "Occupant carte = em.find(Occupant.class, 2L); em.clear(); carte.setPrenom(\"Hortensia\"); tx.begin(); OccupantDao dao = new OccupantDao(em); dao.sauvegarder(carte); dao.sauvegarder(new Occupant(\"Essai\")); tx.commit(); lire(\"SELECT prenom FROM occupant WHERE id = 2 OR prenom = 'Essai' ORDER BY id\");"], sortie: "Hortensia\nEssai" },
      indices: [
        "Un objet détaché, déjà numéroté.",
        "Le verbe de la carte de visite.",
        "« Fusionner », en anglais."
      ],
      reussite: "« Et pour un <em>condamné</em> ? » demande Gontran. Ni neuf, ni détaché. Tu relis la méthode : rien n'est prévu. Gontran regarde sa patte, celle qui était revenue. « Il y avait un mot, dit-il. Un seul. »",
      trouve: "Sans numéro : <code>persist</code>. Déjà numéroté et détaché : <code>merge</code>."
    },
    {
      type: "ordonner", code: true,
      recit: "« À minuit, il n'y aura pas de deuxième essai, dit Hortense. Si quelque chose casse au milieu, on annule, et on ferme. Quoi qu'il arrive. » Vingt-trois heures quarante.",
      demande: "Remets en ordre l'opération : tout, ou rien, et la porte fermée derrière.",
      montre: ["// em, tx, dao et o sont déjà là"],
      morceaux: ["try {\n    tx.begin();", "    dao.inscrire(o);\n    tx.commit();", "} catch (RuntimeException e) {", "    if (tx.isActive()) tx.rollback();\n    throw e;", "} finally {\n    em.close();\n}"],
      preuve: { lang: "spring", dans: ["OccupantDao dao = new OccupantDao(em); Occupant o = new Occupant(\"Essai\");", "@", "System.out.println(em.isOpen()); lire(\"SELECT COUNT(*) FROM occupant\");"], sortie: "false\n13" },
      indices: [
        "On ouvre, on travaille, on valide.",
        "Si ça casse : on attrape, on annule, et on laisse l'erreur repartir.",
        "Et dans tous les cas, tout à la fin, on ferme."
      ],
      reussite: "Bien rangé. Rien ne traînera derrière. « Si on m'avait appris ça en 1926 », dit une petite voix ensommeillée. Perséverin parle en dormant. Il fait même des phrases complètes.",
      trouve: "Une opération métier, une transaction : <code>try</code>, <code>commit</code>, <code>rollback</code>, <code>close</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Vingt-trois heures cinquante. Tison est si transparent qu'on lit l'heure à travers lui. Il ne manque plus qu'une chose. La <em>bonne</em> séance. Dehors, la plume gratte le papier.",
      demande: "Écris la ligne qu'il faudra : un <code>OccupantDao</code> tout neuf, qui travaille avec <code>plume</code>.",
      montre: ["// plume : la séance de 1926, quand on l'aura", "OccupantDao dao = @;"],
      reponses: ["new OccupantDao(plume)"],
      faux: [
        { t: "new OccupantDao(em)", non: "Ça, c'est ta séance à toi. Là-bas, elle ne peut rien. Tu l'as vu hier." },
        { t: "new OccupantDao()", non: "Les mains vides ? Elle attend une séance." },
        { t: "plume.OccupantDao()", non: "On ne le demande pas à la plume. On le fabrique, et on la lui donne." }
      ],
      preuve: { lang: "spring", dans: ["EntityManager plume = emf.createEntityManager(); plume.getTransaction().begin(); plume.persist(new Occupant(\"Allumette\"));", "List<Occupant> famille = Cave.famille(plume); for (Occupant o : famille) plume.remove(o);", "@", "System.out.println(dao.trouver(13L).isPresent() + \" \" + dao.trouver(2L).isPresent());"], sortie: "true false" },
      indices: [
        "« Tout neuf » : un mot de trois lettres, en Java.",
        "Entre les parenthèses, ce que le constructeur reçoit.",
        "<code>new …(…)</code>"
      ],
      reussite: "C'est écrit. C'est prêt. Il ne manque que la plume. Et elle est de l'autre côté de la porte, dans une main gantée, sous une lampe qui ne tremble pas."
    }
  ],
  fin: "Minuit moins huit. M. Lambris lève la plume vers la dernière ligne. La porte s'entrouvre. C'est Allumette. Elle tremble si fort que sa couronne fait du bruit. Elle avance jusqu'au paillasson. Elle regarde la lampe. Elle prend une grande inspiration. « Cette fois, dit-elle, je le fais <em>exprès</em>. »",
  acquis: "Tu sais bâtir une couche de persistance : un DAO, une séance qu'on lui donne, des opérations sûres.",
  suite: "<em>Pfff.</em> Noir. Quelque chose de très léger tombe, et roule. « Ma <em>plume</em> ! » crie M. Lambris. Il fait un pas. Rien qu'un. Puis il ne bouge plus. Dans le noir, on l'entend réfléchir à l'article 486. Il a les deux pieds dans la maison."
};
