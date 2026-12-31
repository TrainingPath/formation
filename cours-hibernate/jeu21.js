/* Leçon 21 — « Séance tenante », épisode 21 : commit, rollback, ou persist sur chacun ; puis valider et fermer. La fin du livre.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Revenez-y",
  decor: "manoir-noir",
  decorFin: "manoir-gateau",
  avant: "La lampe est soufflée, la plume est par terre, et M. Lambris a les deux pieds dans la maison.",
  debut: "Dans le noir, il reste une petite lumière : Tison. Enfin, ce qu'on en voit. Il trouve la plume, et il te la tend. Elle est tiède. Perséverin dort. M. Lambris n'ose plus bouger. Sur la page de 1926, l'encre brille. Première ligne : Allumette, <em>inscrite</em>. Dessous, quatorze noms. <em>Condamnés.</em>",
  but: "Finir, enfin, ce qui a été commencé il y a cent ans.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "}", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02'), (2, 'Feu', 'Hortense', '1792-10-19'), (3, 'Feu', 'Gontran', '1801-01-06'), (4, 'Feu', 'Ernestine', '1803-07-14'), (5, 'Feu', 'Théodule', '1810-03-21'), (6, 'Feu', 'Mathurin', '1811-11-11'), (7, 'Feu', 'Léontine', '1820-02-29'), (8, 'Feu', 'Zélie', '1833-05-05'), (9, 'Feu', 'Zoé', '1833-05-05'), (10, 'Feu', 'Gaspard', '1840-09-30'), (11, 'Feu', 'Victorine', '1872-06-12'), (12, 'Feu', 'Achille', '1899-12-24');"],
  etapes: [
    {
      type: "toucher",
      recit: "« Vous n'avez qu'à valider, dit la voix de M. Lambris, très douce. Un mot de six lettres. Et tout sera <em>propre</em>. » Il a presque l'air raisonnable. C'est sa spécialité.",
      demande: "Si on valide tout de suite, qui reste-t-il au registre ?",
      montre: ["plume.getTransaction().commit();"],
      choix: [
        { t: "Tout le monde", non: "Quatorze noms sont condamnés. Valider, c'est exécuter la page, telle qu'elle est." },
        { t: "Personne", non: "La première ligne n'est pas une condamnation. C'est une inscription." },
        { t: "Allumette, toute seule", oui: true }
      ],
      preuve: { lang: "spring", dans: ["EntityManager plume = emf.createEntityManager(); plume.getTransaction().begin(); plume.persist(new Occupant(\"Allumette\"));", "tx.begin(); em.persist(new Occupant(\"Tison\")); em.persist(new Occupant(\"Moi\")); tx.commit(); em.clear();", "List<Occupant> condamnes = plume.createQuery(\"SELECT o FROM Occupant o WHERE o.id <> 13 ORDER BY o.id\", Occupant.class).getResultList(); for (Occupant o : condamnes) plume.remove(o);", "@", "lire(\"SELECT prenom FROM occupant\");"], sortie: "Allumette" },
      indices: [
        "Une ligne qui inscrit, quatorze qui effacent.",
        "Tout s'exécute, dans les deux sens.",
        "Qui venait de signer, juste avant ?"
      ],
      reussite: "Elle seule, dans treize pièces vides. C'est ce qu'il a failli faire, il y a cent ans. Dans le noir, onze paires d'yeux se tournent vers le paillasson. « Je faisais mon <em>métier</em> », dit M. Lambris.",
      trouve: "<code>commit</code> exécute toute la page : les inscriptions et les suppressions."
    },
    {
      type: "toucher",
      recit: "« Alors on déchire ! dit Tison. — Si tu déchires, dit Allumette, tu déchires aussi ma ligne. » Elle a dit ça très calmement. Elle a eu cent ans pour y réfléchir. « Mais ce n'est pas grave. Faites-le, si vous voulez. »",
      demande: "Et si on annule tout, qui manquera au registre ?",
      montre: ["plume.getTransaction().rollback();"],
      choix: [
        { t: "Les quatorze", non: "Eux seraient sauvés : leurs condamnations s'envolent avec la page." },
        { t: "Allumette", oui: true },
        { t: "Personne", non: "Elle avait signé dans cette transaction-là. Rien d'autre ne garde sa trace." }
      ],
      preuve: { lang: "spring", dans: ["EntityManager plume = emf.createEntityManager(); plume.getTransaction().begin(); plume.persist(new Occupant(\"Allumette\"));", "tx.begin(); em.persist(new Occupant(\"Tison\")); em.persist(new Occupant(\"Moi\")); tx.commit(); em.clear();", "List<Occupant> condamnes = plume.createQuery(\"SELECT o FROM Occupant o WHERE o.id <> 13 ORDER BY o.id\", Occupant.class).getResultList(); for (Occupant o : condamnes) plume.remove(o);", "@", "lire(\"SELECT COUNT(*) FROM occupant\"); lire(\"SELECT IF(COUNT(*) = 0, 'Allumette', 'Personne') FROM occupant WHERE id = 13\");"], sortie: "14\nAllumette" },
      indices: [
        "Annuler, c'est faire comme si la page n'avait jamais été écrite.",
        "Les condamnations disparaissent. Quoi d'autre ?",
        "Le numéro 13 redevient un trou."
      ],
      reussite: "« Ça, c'est <em>non</em> », disent douze voix en même temps. Valider, et il ne reste qu'elle. Annuler, et il ne manque qu'elle. Gontran lève la patte. « Il y avait un <em>mot</em>. »",
      trouve: "<code>rollback</code> efface toute la page : les suppressions, et les inscriptions aussi."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le septième jour. La queue de Tison, la plume qui glisse, une patte qui s'efface, puis qui revient, griffe après griffe. Un mot, un seul, pour quelqu'un de condamné. Avant qu'on valide.",
      demande: "Un par un, avec la <code>plume</code> violette, annule la condamnation de chaque <code>o</code>.",
      montre: ["for (Occupant o : condamnes)", "    @"],
      reponses: ["plume.persist(o);"],
      faux: [
        { t: "em.persist(o);", non: "Ta séance ne les connaît pas. C'est dans celle de 1926 qu'ils attendent." },
        { t: "plume.merge(o);", non: "<code>merge</code> ne veut pas d'un condamné. Le mot de Gontran, c'est celui qui <em>inscrit</em>." },
        { t: "plume.detach(o);", non: "Le lâcher ? Il n'a pas besoin qu'on le lâche. Il a besoin de <em>durer</em>." }
      ],
      preuve: { lang: "spring", dans: ["EntityManager plume = emf.createEntityManager(); plume.getTransaction().begin(); plume.persist(new Occupant(\"Allumette\"));", "tx.begin(); em.persist(new Occupant(\"Tison\")); em.persist(new Occupant(\"Moi\")); tx.commit(); em.clear();", "List<Occupant> condamnes = plume.createQuery(\"SELECT o FROM Occupant o WHERE o.id <> 13 ORDER BY o.id\", Occupant.class).getResultList(); for (Occupant o : condamnes) plume.remove(o);", "@", "boolean tous = condamnes.stream().allMatch(plume::contains); plume.getTransaction().commit(); System.out.println(tous); lire(\"SELECT COUNT(*) FROM occupant\");"], sortie: "true\n15" },
      indices: [
        "Gontran, le septième jour.",
        "Le verbe qui veut dire « faire durer ».",
        "Et cette fois, ce n'est pas <code>em</code> qui écrit."
      ],
      reussite: "Un par un, ils reprennent leurs couleurs. Anatole est vert bouteille. Hortense est rouge. « <em>Rouge</em> ? dit-elle. J'avais oublié. » Tison regarde sa patte : turquoise, et bien pleine.",
      trouve: "<code>persist</code> sauve chacun, sans toucher au reste de la page."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Il en manque un », dit Allumette. Elle montre le petit majordome, endormi dans une écharpe. Cent ans de service, et pas une ligne dans le livre. <em>On oublie toujours le personnel.</em> Il avait dit que ce n'était pas grave.",
      demande: "En une seule ligne, avec <code>plume</code> : inscris un nouvel occupant, prénommé <code>\"Perséverin\"</code>.",
      montre: ["@"],
      reponses: ["plume.persist(new Occupant(\"Perséverin\"));"],
      faux: [
        { t: "plume.persist(\"Perséverin\");", non: "Ça, c'est un texte. Il faut d'abord en faire un <em>occupant</em>." },
        { t: "new Occupant(\"Perséverin\");", non: "Il existe, oui. Il a toujours existé. Mais personne ne l'inscrit." },
        { t: "plume.merge(new Occupant(\"Perséverin\"));", non: "Ça marcherait. Mais c'est un mot pour ceux qui reviennent. Lui, il est là depuis le début.", marche: true }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["EntityManager plume = emf.createEntityManager(); plume.getTransaction().begin(); plume.persist(new Occupant(\"Allumette\"));", "tx.begin(); em.persist(new Occupant(\"Tison\")); em.persist(new Occupant(\"Moi\")); tx.commit(); em.clear();", "List<Occupant> condamnes = plume.createQuery(\"SELECT o FROM Occupant o WHERE o.id <> 13 ORDER BY o.id\", Occupant.class).getResultList(); for (Occupant o : condamnes) plume.remove(o);", "for (Occupant o : condamnes) plume.persist(o);", "@", "plume.getTransaction().commit(); lire(\"SELECT id, prenom FROM occupant WHERE id > 15\");"], sortie: "16 | Perséverin" },
      indices: [
        "Tu l'as fait pour toi, le cinquième jour.",
        "Fabriquer l'occupant, et l'inscrire, dans la même phrase.",
        "<code>plume.p…(new …(\"…\"));</code>"
      ],
      reussite: "Seize. Il ouvre un œil. « J'ai… un <em>numéro</em> ? » Il le relit. Il le dit tout bas, pour voir l'effet que ça fait. Puis il se rendort, avec un drôle de petit sourire.",
      trouve: "Un <code>new</code> ne suffit pas : on n'existe au registre que si quelqu'un vous y inscrit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Vingt-trois heures cinquante-neuf. Ils se sont tous donné la patte, et M. Lambris n'a pas osé refuser. « Vas-y », dit Allumette. Elle ferme les yeux très fort. Elle ne souffle pas.",
      demande: "Deux lignes. Valide la page de 1926. Puis ferme sa séance, pour de bon.",
      montre: ["// plume : la séance de 1926", "@"],
      reponses: ["plume.getTransaction().commit();\nplume.close();"],
      faux: [
        { t: "plume.close();", non: "Sans valider ? Allumette n'aurait jamais signé. On finit sa phrase, d'abord." },
        { t: "plume.getTransaction().commit();", non: "C'est validé. Mais la séance reste ouverte. Encore cent ans ?" },
        { t: "plume.getTransaction().rollback();\nplume.close();", non: "Annuler ? <em>Maintenant</em> ? Allumette n'aurait jamais signé, et Perséverin non plus." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["EntityManager plume = emf.createEntityManager(); plume.getTransaction().begin(); plume.persist(new Occupant(\"Allumette\"));", "tx.begin(); em.persist(new Occupant(\"Tison\")); em.persist(new Occupant(\"Moi\")); tx.commit(); em.clear();", "List<Occupant> condamnes = plume.createQuery(\"SELECT o FROM Occupant o WHERE o.id <> 13 ORDER BY o.id\", Occupant.class).getResultList(); for (Occupant o : condamnes) plume.remove(o);", "for (Occupant o : condamnes) plume.persist(o); plume.persist(new Occupant(\"Perséverin\")); plume.persist(new Occupant(\"M. Lambris\"));", "@", "if (plume.isOpen()) throw new RuntimeException(\"encore ouverte\"); lire(\"SELECT id, prenom FROM occupant ORDER BY id\");"], sortie: "1 | Anatole\n2 | Hortense\n3 | Gontran\n4 | Ernestine\n5 | Théodule\n6 | Mathurin\n7 | Léontine\n8 | Zélie\n9 | Zoé\n10 | Gaspard\n11 | Victorine\n12 | Achille\n13 | Allumette\n14 | Tison\n15 | Moi\n16 | Perséverin\n17 | M. Lambris" },
      indices: [
        "La transaction se demande à la plume.",
        "D'abord l'encre, ensuite la porte.",
        "<code>plume.get…().c…();</code>, puis <code>plume.c…();</code>"
      ],
      reussite: "Personne ne manque. Le treize est à sa place. Toutes les pendules font <em>tic</em> : 19 h 27. « Détachés, dit Hortense. Libres de partir. — Et de revenir ? » demande Allumette. C'est écrit sur le paillasson."
    }
  ],
  fin: "On rallume les huit bougies. Le gâteau est un peu sec. Tison en est à sa troisième part. « Fais un vœu ! » crie-t-il. Allumette réfléchit longtemps. « Non merci, dit-elle. Le dernier, c'était : <em>qu'on reste tous ensemble, toujours</em>. Il a <em>très</em> bien marché. »",
  acquis: "Tu sais te servir d'Hibernate de bout en bout : les entités, les états, les relations, les requêtes et les transactions.",
  suite: "Perséverin hiberne. Il a cinquante-huit ans de sommeil à rattraper. M. Lambris fait l'escalier à sa place, treize voyages par jour : personne ne lui a parlé de <code>JOIN FETCH</code>. Et sur la treizième porte, il y a deux plaques. « <em>Feu</em>, explique Tison. C'est mon nom de famille. »"
};
