/* Leçon 15 — « Séance tenante », épisode 15 : CriteriaBuilder, CriteriaQuery, Root, une liste de Predicate, et une requête native.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Portrait-robot",
  decor: "manoir-robot",
  decorFin: "manoir-ramasse",
  avant: "Treize parts, douze noms, et un cadeau jamais ouvert : « Pour tes huit ans. »",
  debut: "« Assez de gâteau, dit Hortense, les yeux un peu rouges. On cherche un assassin. Faisons son portrait-robot. » Chacun a vu quelque chose. Enfin, certains. L'un donne une taille, l'autre une humeur, le troisième rien du tout. « Il y aura des cases vides, prévient-elle. Débrouillez-vous. »",
  but: "Construire une question qui change selon les cases remplies.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "private String humeur;", "private Integer taille;", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "public Integer getTaille() { return taille; }", "}", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE, humeur VARCHAR(40), taille INT);", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02', 'distrait', 900), (2, 'Feu', 'Hortense', '1792-10-19', 'soupçonneuse', 210), (3, 'Feu', 'Gontran', '1801-01-06', 'nerveux', 230), (4, 'Feu', 'Ernestine', '1803-07-14', 'en voix', 260), (5, 'Feu', 'Théodule', '1810-03-21', 'ponctuel', 190), (6, 'Feu', 'Mathurin', '1811-11-11', 'boudeur', 240), (7, 'Feu', 'Léontine', '1820-02-29', 'glaciale', 200), (8, 'Feu', 'Zélie', '1833-05-05', 'joyeuse', 150), (9, 'Feu', 'Zoé', '1833-05-05', 'joyeuse', 150), (10, 'Feu', 'Gaspard', '1840-09-30', 'inquiet', 280), (11, 'Feu', 'Victorine', '1872-06-12', 'absente', 205), (12, 'Feu', 'Achille', '1899-12-24', 'absent', 215), (14, NULL, 'Tison', '2026-11-01', 'fier', 40), (15, NULL, 'Moi', '2026-11-01', 'fatigué', NULL);"],
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "On ne colle plus des bouts de phrase. On monte la question pièce par pièce, comme une machine. Pour voir si elle tourne : cherchons Zoé. « Je suis <em>là</em> », dit Zoé.",
      demande: "L'usine, le squelette, le <code>FROM</code>, la condition : remets les pièces en ordre.",
      morceaux: ["CriteriaBuilder cb = em.getCriteriaBuilder();", "CriteriaQuery<Occupant> cq = cb.createQuery(Occupant.class);", "Root<Occupant> o = cq.from(Occupant.class);", "cq.where(cb.equal(o.get(\"prenom\"), \"Zoé\"));"],
      preuve: { lang: "spring", dans: ["@", "System.out.println(em.createQuery(cq).getSingleResult().getId());"], sortie: "9" },
      indices: [
        "Chaque ligne se sert d'un nom créé plus haut.",
        "<code>cb</code>, l'usine, ne se sert que de <code>em</code>.",
        "La condition a besoin de tout le monde : de <code>cq</code>, de <code>cb</code> et de <code>o</code>."
      ],
      reussite: "La machine ronronne, et rend un nom : Zoé, numéro 9. « Tout ça pour ça ? » dit Zélie. Pour une question toute faite, le JPQL suffisait. Attends la suite.",
      trouve: "<code>cb</code> fabrique, <code>cq</code> est la question, <code>Root</code> est son <code>FROM</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Premier témoin, Anatole. Sa taille ? « Plaît-il ? » Son humeur ? « Plaît-il ? » Les deux cases restent vides : <code>humeur</code> et <code>max</code> valent <code>null</code>. Au registre, il y a quatorze noms.",
      demande: "Combien de suspects sortent de la machine ?",
      montre: ["List<Predicate> conditions = new ArrayList<>();", "if (humeur != null)", "    conditions.add(", "        cb.equal(o.get(\"humeur\"), humeur));", "if (max != null)", "    conditions.add(cb.le(o.get(\"taille\"), max));", "", "cq.where(conditions.toArray(new Predicate[0]));", "System.out.println(", "    em.createQuery(cq).getResultList().size());"],
      reponses: ["14"],
      faux: [
        { t: "0", non: "Aucune condition, ce n'est pas « personne ». C'est « tout le monde »." },
        { t: "12", non: "Et vous deux ? Tison et toi, vous êtes au registre aussi." }
      ],
      preuve: { lang: "spring", dans: ["String humeur = null; Integer max = null; CriteriaBuilder cb = em.getCriteriaBuilder(); CriteriaQuery<Occupant> cq = cb.createQuery(Occupant.class); Root<Occupant> o = cq.from(Occupant.class);", "@"] },
      indices: [
        "Les deux <code>if</code> sont sautés.",
        "La liste des conditions est donc vide.",
        "Une question sans condition ne trie personne."
      ],
      reussite: "Quatorze. Tout le monde est suspect, toi compris. Hortense te regarde d'un œil neuf. Une case vide n'ajoute rien : la question s'écrit toute seule, sans <code>WHERE</code>.",
      trouve: "Chaque case remplie ajoute un <code>Predicate</code> ; une case vide n'ajoute rien."
    },
    {
      type: "toucher", code: true,
      recit: "Ernestine a entendu des petits pas. Théodule a mesuré les traces, dans la poussière : moins de soixante centimètres. Hortense s'impatiente. « Je veux voir le registre <em>brut</em>. En SQL. Tel qu'il est. »",
      demande: "Une requête native parle la langue de la cave. Laquelle ?",
      montre: ["List<Occupant> l = em.createNativeQuery(", "    @,", "    Occupant.class).getResultList();"],
      choix: [
        { t: "\"SELECT o FROM Occupant o WHERE o.taille < 60\"", non: "Ça, c'est du JPQL. En bas, il n'y a ni classe <code>Occupant</code>, ni petit nom à ramener tout entier." },
        { t: "\"SELECT * FROM occupant WHERE taille < 60\"", oui: true },
        { t: "\"SELECT * FROM occupant WHERE dateArrivee < 60\"", non: "En bas, cette colonne-là s'écrit avec un tiret. Et on cherche une taille, pas une date." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["@", "for (Occupant o : l) System.out.println(o.getPrenom());"], sortie: "Tison" },
      indices: [
        "Du SQL ordinaire : la table et ses colonnes.",
        "La table s'écrit sans majuscule.",
        "<code>*</code>, pour toutes les colonnes. La classe, à côté, dira quoi en faire."
      ],
      reussite: "Un seul nom. <strong>Tison.</strong> Douze têtes se tournent. « Quoi ? QUOI ? En 1926 ? Je n'étais même pas un <em>œuf</em> ! » Il fume de partout.",
      trouve: "<code>createNativeQuery</code> envoie du SQL tel quel : là, on écrit la table et ses colonnes."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Recommencez proprement, avec la machine », dit Hortense, qui ne croit que ce qu'elle a vu deux fois. Cette fois, la case <code>max</code> est remplie : 60.",
      demande: "Écris la condition : la <code>taille</code> de <code>o</code> est inférieure ou égale à <code>max</code>.",
      montre: ["if (max != null)", "    conditions.add(@);"],
      reponses: ["cb.le(o.get(\"taille\"), max)", "cb.lessThanOrEqualTo(o.get(\"taille\"), max)"],
      faux: [
        { t: "cb.equal(o.get(\"taille\"), max)", non: "<em>Égale</em> à 60, pile ? On cherche 60 ou moins." },
        { t: "cb.le(\"taille\", max)", non: "La taille de qui ? Demande-la à <code>o</code>." },
        { t: "o.get(\"taille\") <= max", non: "C'est l'usine qui fabrique les conditions. <code>&lt;=</code> compare des nombres, tout de suite, et ici il n'y a encore rien à comparer." }
      ],
      preuve: { lang: "spring", dans: ["Integer max = 60; CriteriaBuilder cb = em.getCriteriaBuilder(); CriteriaQuery<Occupant> cq = cb.createQuery(Occupant.class); Root<Occupant> o = cq.from(Occupant.class); List<Predicate> conditions = new ArrayList<>();", "@", "cq.where(conditions.toArray(new Predicate[0])); for (Occupant x : em.createQuery(cq).getResultList()) System.out.println(x.getPrenom());"], sortie: "Tison" },
      indices: [
        "C'est <code>cb</code>, l'usine, qui fabrique les conditions.",
        "« Less or equal » : deux lettres suffisent.",
        "<code>cb.l…(o.get(\"…\"), max)</code>"
      ],
      reussite: "Tison, encore. Il a un alibi : il n'existait pas. « Donc, dit lentement Hortense, celui qui a éteint la lumière n'est pas au registre. »"
    }
  ],
  fin: "Elle pose son crayon. « Qui, dans cette maison, n'est <em>pas</em> au registre ? » Tout le monde se tourne vers la porte. Perséverin est là, avec le thé. <em>Personne ne m'a jamais inscrit.</em> Il l'avait dit lui-même. Les tasses se mettent à trembler.",
  acquis: "Tu sais bâtir une requête qui s'adapte, et redescendre au SQL quand il le faut.",
  suite: "« Ce n'est pas moi qui ai éteint la lumière, dit-il. Moi, je l'ai… » Il lutte. Ses yeux se ferment. Il les rouvre avec les doigts. « … Je l'ai <em>ramassé</em>. » Et il s'écroule dans le sucrier, une patte serrée sur la poche de sa veste."
};
