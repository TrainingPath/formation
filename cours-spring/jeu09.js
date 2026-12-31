/* Leçon 9 — « Le Bureau du printemps », épisode 9 : count, Optional et isPresent, save qui crée ou modifie, orElseThrow.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "Peut-être rien",
  decor: "bureau-pot7",
  decorFin: "bureau-trou",
  avant: "La nuit, les employés dorment debout, les pieds dans la terre. Et le chat, lui, sort quelque part.",
  debut: "Au matin, Capucine t'attend au pied du lit. « Le chat ne dit que ce qu'on lui demande, souffle-t-elle. Et la base, c'est pareil. » Elle a raison. Le <em>repository</em> sait tout faire, sans une ligne de SQL. Encore faut-il lui poser la question.",
  but: "Demande à la base ce qu'elle sait de Galanthe.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Il y a 312 pots sur les étagères. Hier, tu les as enregistrés un par un, en sautant celui où dort le chat. Tu demandes le compte, pour voir.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["for (int pot = 1; pot <= 312; pot++) {", "    if (pot != 7) {", "        repo.save(new Employe(\"pot \" + pot));", "    }", "}", "System.out.println(repo.count());"],
      reponses: ["311"],
      faux: [
        { t: "312", non: "Il y a bien 312 pots. Mais on en a sauté un." },
        { t: "7", non: "C'est le pot qu'on <em>saute</em>. On compte tous les autres." }
      ],
      preuve: { lang: "spring", dans: ["// pom : data-jpa, h2", "// Employe.java", "@Entity public class Employe { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private String metier; protected Employe() { } public Employe(String nom) { this.nom = nom; } public Long getId() { return id; } public String getNom() { return nom; } public String getMetier() { return metier; } public void setMetier(String m) { metier = m; } }", "// EmployeRepository.java", "public interface EmployeRepository extends JpaRepository<Employe, Long> { }", "// console", "var repo = bean(EmployeRepository.class);", "@"] },
      indices: [
        "La boucle va de 1 à 312, compris.",
        "Une fois, une seule, elle n'enregistre rien.",
        "<code>count()</code> donne le nombre de lignes de la table."
      ],
      reussite: "Une de moins. « Pour la base, dit Capucine, Galanthe n'a jamais existé. » Marguerite, pour une fois, ne dit rien du tout.",
      trouve: "<code>repo.save(…)</code> enregistre, <code>repo.count()</code> compte. Tout cela sans SQL."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu demandes quand même la dernière, la numéro 312. La base ne plante pas, elle ne ment pas : elle rend une petite boîte. Dedans, un employé. Ou peut-être rien.",
      demande: "Le dernier numéro donné est 311. Qu'est-ce qui s'affiche ?",
      montre: ["Optional<Employe> boite = repo.findById(312L);", "System.out.println(boite.isPresent());"],
      reponses: ["false"],
      faux: [
        { t: "true", non: "<code>isPresent()</code> demande : y a-t-il quelqu'un dans la boîte ? Le 312 n'a jamais été donné." },
        { t: "null", non: "Justement, non ! <code>findById</code> rend toujours une boîte. Vide, parfois, mais une boîte." }
      ],
      preuve: { lang: "spring", dans: ["// pom : data-jpa, h2", "// Employe.java", "@Entity public class Employe { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private String metier; protected Employe() { } public Employe(String nom) { this.nom = nom; } public Long getId() { return id; } public String getNom() { return nom; } public String getMetier() { return metier; } public void setMetier(String m) { metier = m; } }", "// EmployeRepository.java", "public interface EmployeRepository extends JpaRepository<Employe, Long> { }", "// console", "var repo = bean(EmployeRepository.class); for (int i = 0; i < 311; i++) repo.save(new Employe(\"pot\"));", "@"] },
      indices: [
        "Un <code>Optional</code> est une boîte, pleine ou vide.",
        "<code>isPresent()</code> répond par vrai ou faux.",
        "Personne ne porte ce numéro-là."
      ],
      reussite: "Une boîte vide. Tison la retourne, la secoue. « Au moins, elle est honnête. » Capucine ne rit pas. Elle a pris un crayon. Elle remplit une fiche, toute seule.",
      trouve: "<code>findById</code> rend un <code>Optional</code> : une boîte qui contient l'entité, ou rien."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Elle enregistre : <em>Galanthe</em>. Puis elle se souvient de son métier, l'ajoute, et enregistre encore. « Ça va en faire deux ! » s'inquiète Marguerite. Oui. Non. Oui.",
      demande: "La table était vide. Qu'est-ce qui s'affiche ?",
      montre: ["Employe g = new Employe(\"Galanthe\");", "repo.save(g);", "", "g.setMetier(\"la première\");", "repo.save(g);", "", "System.out.println(repo.count());"],
      reponses: ["1"],
      faux: [
        { t: "2", non: "La deuxième fois, elle a déjà un <code>id</code>. <code>save</code> modifie sa ligne, il n'en crée pas une autre." },
        { t: "0", non: "<code>save</code> a bien enregistré. La fiche est là." }
      ],
      preuve: { lang: "spring", dans: ["// pom : data-jpa, h2", "// Employe.java", "@Entity public class Employe { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private String metier; protected Employe() { } public Employe(String nom) { this.nom = nom; } public Long getId() { return id; } public String getNom() { return nom; } public String getMetier() { return metier; } public void setMetier(String m) { metier = m; } }", "// EmployeRepository.java", "public interface EmployeRepository extends JpaRepository<Employe, Long> { }", "// console", "var repo = bean(EmployeRepository.class);", "@"] },
      indices: [
        "<code>save</code> regarde l'<code>id</code> pour décider.",
        "Sans <code>id</code>, il crée. Avec un <code>id</code>, il modifie.",
        "Combien de fois la fiche était-elle sans <code>id</code> ?"
      ],
      reussite: "Une seule fiche. Et ce métier : <em>la première</em>. « La première de quoi ? » demande Tison. Capucine hausse les épaules. « C'est marqué comme ça, sur son pot. <em>La première.</em> »",
      trouve: "<code>save</code> crée la ligne quand l'<code>id</code> est vide, et la modifie quand il existe."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et quand la boîte est vide, insiste-t-elle, il faut le <em>dire</em>. Pas faire semblant. Pas la refermer sans bruit. » Tu ouvres le service. Il manque la fin d'une ligne.",
      demande: "Ouvre la boîte : si elle est vide, lève <code>new IntrouvableException(id)</code>.",
      montre: ["public Employe trouver(Long id) {", "    return repo.findById(id)@;", "}"],
      reponses: [".orElseThrow(() -> new IntrouvableException(id))"],
      faux: [
        { t: ".get()", non: "Sur une boîte vide, <code>get()</code> plante sans dire qui l'on cherchait." },
        { t: ".orElse(null)", non: "Un <code>null</code> qui se promène, et qui fera tomber quelqu'un plus loin. Dis-le tout de suite." },
        { t: ".orElseThrow(new IntrouvableException(id))", non: "On ne la fabrique qu'en cas de besoin. Il manque <code>() -&gt;</code> devant." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["// pom : data-jpa, h2", "// Employe.java", "@Entity public class Employe { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private String metier; protected Employe() { } public Employe(String nom) { this.nom = nom; } public Long getId() { return id; } public String getNom() { return nom; } public String getMetier() { return metier; } public void setMetier(String m) { metier = m; } }", "// EmployeRepository.java", "public interface EmployeRepository extends JpaRepository<Employe, Long> { }", "// IntrouvableException.java", "public class IntrouvableException extends RuntimeException { public IntrouvableException(Long id) { super(\"Introuvable : \" + id); } }", "// Personnel.java", "@Service public class Personnel { private final EmployeRepository repo; public Personnel(EmployeRepository repo) { this.repo = repo; }", "@", "}", "// console", "try { System.out.println(bean(Personnel.class).trouver(312L)); } catch (IntrouvableException e) { System.out.println(e.getMessage()); }"], sortie: "Introuvable : 312" },
      indices: [
        "« Sinon, lève », en anglais : trois mots collés.",
        "Entre les parenthèses, une recette : <code>() -&gt; …</code>",
        "<code>.orElse…(() -&gt; new …(id))</code>"
      ],
      reussite: "<em>Introuvable : 312.</em> C'est dit. Alors, Capucine fait ce que personne n'avait fait. Elle va jusqu'au pot numéro 7, elle pousse le chat, et elle regarde <em>dedans</em>."
    }
  ],
  fin: "Elle y plonge un bras, jusqu'au coude, puis jusqu'à l'épaule. « Il n'y a pas de fond », dit-elle. Tison approche sa lanterne. La flamme se couche. Du fond du pot, tout doucement, monte un air glacé, qui sent la neige.",
  acquis: "Tu sais enregistrer, compter, chercher, et ouvrir une boîte qui est peut-être vide.",
  suite: "C'est un tunnel. Creusé à la main, de l'intérieur. Galanthe n'a pas été enlevée, ni mal classée. Elle est <em>partie</em>. Toute seule, en plein hiver, vers le froid. « Mais… pourquoi ? » dit Marguerite. C'est la première fois qu'elle n'a qu'une seule question."
};
