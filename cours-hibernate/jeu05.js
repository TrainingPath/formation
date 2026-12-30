/* Leçon 5 — « Séance tenante », épisode 5 : l'EntityManager, la transaction, persist, find et remove.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Pas de treizième",
  decor: "manoir-salon",
  decorFin: "manoir-registre",
  avant: "Le registre reste la référence. Et tout occupant doit le signer.",
  debut: "Le petit salon. Une table ronde, treize chaises, une bougie. « C'est ici qu'on ouvre les séances, dit Perséverin. Un <code>EntityManager</code>, si vous préférez. On l'ouvre, on travaille, on le ferme. » Les fantômes sont restés dans le couloir. « On n'entre jamais là, dit Hortense. On ne sait pas pourquoi. »",
  but: "Signer le registre, dans les règles : tout, ou rien.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "}", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02'), (2, 'Feu', 'Hortense', '1792-10-19'), (3, 'Feu', 'Gontran', '1801-01-06'), (4, 'Feu', 'Ernestine', '1803-07-14'), (5, 'Feu', 'Théodule', '1810-03-21'), (6, 'Feu', 'Mathurin', '1811-11-11'), (7, 'Feu', 'Léontine', '1820-02-29'), (8, 'Feu', 'Zélie', '1833-05-05'), (9, 'Feu', 'Zoé', '1833-05-05'), (10, 'Feu', 'Gaspard', '1840-09-30'), (11, 'Feu', 'Victorine', '1872-06-12'), (12, 'Feu', 'Achille', '1899-12-24');"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tison signe en premier, avec un pâté. La séance est ouverte, la transaction aussi, sa ligne est prête. Perséverin garde la plume en l'air. Il attend quelque chose.",
      demande: "Que faut-il pour que la ligne de Tison compte pour de bon ?",
      montre: ["EntityManager em = emf.createEntityManager();", "em.getTransaction().begin();", "", "Occupant tison = new Occupant(\"Tison\");", "em.persist(tison);", "", "@"],
      choix: [
        { t: "em.close();", non: "Fermer sans valider, c'est déchirer la page. Tison n'aura jamais signé." },
        { t: "em.getTransaction().commit();", oui: true },
        { t: "em.find(Occupant.class, 2L);", non: "Ça, c'est lire la fiche d'Hortense. Celle de Tison attend toujours." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["EntityManager ailleurs = emf.createEntityManager(); ailleurs.getTransaction().begin(); ailleurs.persist(new Occupant(\"?\"));", "@", "lire(\"SELECT id, prenom FROM occupant WHERE prenom = 'Tison'\");"], sortie: "14 | Tison" },
      indices: [
        "Une transaction s'ouvre avec <code>begin</code>. Elle se termine comment ?",
        "Tout est écrit au crayon. Il faut passer à l'encre.",
        "On dit « valider ». En anglais, comme pour un <code>git</code>…"
      ],
      reussite: "L'encre prend. En face du nom, un numéro s'écrit tout seul. Quatorze. « Quatorze ? dit Tison. Mais vous étiez <em>douze</em> ! » Perséverin souffle sur la page, longtemps.",
      trouve: "Écrire : <code>begin</code>, puis <code>persist</code>, puis <code>commit</code>. Avant le commit, rien n'est acquis."
    },
    {
      type: "toucher",
      recit: "Un, deux, trois… douze. Puis quatorze. Tison recompte sur ses griffes, et il se trompe trois fois. Il y a un trou. « On n'a qu'à demander », dit-il.",
      demande: "On appelle le numéro 13. Qu'est-ce qui s'affiche ?",
      montre: ["Occupant o = em.find(Occupant.class, 13L);", "System.out.println(o);"],
      choix: [
        { t: "Une exception", non: "<code>find</code> ne se fâche pas pour si peu. Il répond poliment qu'il n'a trouvé personne." },
        { t: "Un occupant sans prénom", non: "Il ne va pas inventer quelqu'un. Pas de ligne, pas d'objet." },
        { t: "null", oui: true }
      ],
      preuve: { lang: "spring", dans: ["@"], sortie: "null" },
      indices: [
        "En bas, aucune ligne ne porte ce numéro.",
        "Alors il n'y a pas d'objet à fabriquer.",
        "Et en Java, « pas d'objet », ça s'écrit en quatre lettres."
      ],
      reussite: "Personne. « Il n'y a pas de treizième, dit Perséverin en refermant le registre un peu trop vite. Ça porte malheur. » Hortense, qui a toujours un avis, regarde ses pattes.",
      trouve: "<code>find</code> rend l'objet, ou <code>null</code> s'il n'y a personne à ce numéro."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Et pour effacer quelqu'un ? » demande Tison. La bougie vacille. Perséverin prend un brouillon. Douze lignes. « Sur un brouillon, dit-il. <em>Seulement</em> sur un brouillon. »",
      demande: "<code>Cave.compter()</code> affiche combien de lignes il y a en bas. Quels sont les deux nombres ?",
      montre: ["em.getTransaction().begin();", "Occupant o = em.find(Occupant.class, 3L);", "em.remove(o);", "Cave.compter();", "", "em.getTransaction().commit();", "Cave.compter();"],
      reponses: ["12\n11"],
      faux: [
        { t: "11\n11", non: "<code>remove</code> ne fait que le prévoir. Tant que rien n'est validé, en bas, rien n'a bougé." },
        { t: "12\n12", non: "Au premier, tu as raison. Mais ensuite, on valide." },
        { t: "11\n12", non: "Personne ne revient après un <code>commit</code>. Regarde l'ordre des lignes." }
      ],
      preuve: { lang: "spring", dans: ["// Cave.java", "public class Cave { public static void compter() throws Exception { Console__.lire(\"SELECT COUNT(*) FROM occupant\"); } }", "// console", "@"] },
      indices: [
        "Au départ, douze lignes.",
        "Le premier compte est fait avant le <code>commit</code>.",
        "Le second, après."
      ],
      reussite: "Entre les deux, la ligne est encore là, et elle ne sait pas ce qui l'attend. « C'est un moment très désagréable », murmure Perséverin. On dirait qu'il parle de quelqu'un.",
      trouve: "<code>remove</code> condamne une fiche ; elle ne disparaît qu'au <code>commit</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "À ton tour. Perséverin te tend la plume. Une plume ordinaire. « Nom ? — Moi », dis-tu. Il écrit : <em>Moi</em>. Trop tard pour corriger.",
      demande: "Inscris <code>moi</code> au registre : ouvre la transaction, enregistre, valide. Trois lignes.",
      montre: ["Occupant moi = new Occupant(\"Moi\");", "", "@"],
      reponses: ["em.getTransaction().begin();\nem.persist(moi);\nem.getTransaction().commit();", "tx.begin();\nem.persist(moi);\ntx.commit();"],
      faux: [
        { t: "em.persist(moi);", non: "Sans transaction autour, ta ligne ne partira jamais. Ouvre-la avant, valide après." },
        { t: "em.getTransaction().begin();\nem.persist(moi);", non: "Et tu poses la plume ? Rien n'est acquis tant que tu n'as pas validé." },
        { t: "em.persist(moi);\nem.getTransaction().commit();", non: "Valider quoi ? Personne n'a ouvert de transaction." },
        { t: "em.getTransaction().begin();\nem.save(moi);\nem.getTransaction().commit();", non: "<code>save</code>, c'est chez Spring Data. Ici, le verbe veut dire « faire durer »." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["EntityManager ailleurs = emf.createEntityManager(); ailleurs.getTransaction().begin(); ailleurs.persist(new Occupant(\"?\"));", "tx.begin(); em.persist(new Occupant(\"Tison\")); tx.commit();", "@", "lire(\"SELECT id, prenom FROM occupant WHERE id > 12\");"], sortie: "14 | Tison\n15 | Moi" },
      indices: [
        "Tison a fait pareil, juste avant toi.",
        "La transaction se demande à l'EntityManager : <code>em.getTransaction()</code>.",
        "Ouvrir, faire durer, valider. Trois verbes, trois points-virgules."
      ],
      reussite: "Quinze. Vous voilà au registre, Tison et toi, à l'encre. « Vous êtes des <em>occupants</em>, maintenant », dit Perséverin. Ce devrait être une bonne nouvelle. Il a l'air navré."
    }
  ],
  fin: "Perséverin ferme la séance, souffle la bougie, range la plume. Tison sort de la pièce à reculons. « Douze fantômes, dit-il. Et moi, je suis le quatorze. Où est le treize ? » Dans le couloir, les fantômes se mettent tous à parler d'autre chose.",
  acquis: "Tu sais ouvrir une séance, y créer, y lire et y supprimer un objet, et valider.",
  suite: "Tous, sauf Hortense. Elle, qui note tout, n'a rien noté. Elle est rentrée dans sa chambre, à travers le mur. Et cette nuit-là, au fond du couloir, il y a eu des pas. De tout petits pas."
};
