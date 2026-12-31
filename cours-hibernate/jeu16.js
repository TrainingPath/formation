/* Leçon 16 — « Séance tenante », épisode 16 : ORDER BY, setFirstResult, setMaxResults, la page N et le nombre de pages.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "En tout petits caractères",
  decor: "manoir-contrat",
  decorFin: "manoir-loupe",
  avant: "« Je l'ai ramassé », a dit Perséverin. Ramassé quoi ? Il dort, et sa patte ne s'ouvre pas.",
  debut: "« Au fait, dis-tu, qu'est-ce qu'on signe, dans cinq nuits ? » Tison sort le contrat. Quatre cent quatre-vingt-sept articles, écrits par une fourmi. « Tu l'as lu ? — Je l'ai <em>eu</em>. — Tison. — J'ai lu la première ligne ! Elle était très bien, la première ligne. »",
  but: "Lire la dernière page, sans se noyer dans les vingt-quatre autres.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Article.java", "@Entity @Table(name = \"article\") public class Article {", "@Id private Integer numero;", "@Column(length = 200) private String texte;", "protected Article() { }", "public Integer getNumero() { return numero; }", "public String getTexte() { return texte; }", "}", "// registre.sql", "CREATE TABLE article (numero INT PRIMARY KEY, texte VARCHAR(200));", "INSERT INTO article WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 487) SELECT i, CONCAT('Nonobstant ce qui précède, ', i) FROM n;", "UPDATE article SET texte = 'Le bien est vendu libre de tout occupant.' WHERE numero = 485;", "UPDATE article SET texte = 'Est occupant quiconque a signé le registre, ou franchi le paillasson.' WHERE numero = 486;", "UPDATE article SET texte = 'À la signature, tout occupant est effacé.' WHERE numero = 487;"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Les mauvaises nouvelles sont toujours à la fin », dit Hortense, qui a lu beaucoup de contrats. On veut un seul article : le tout dernier.",
      demande: "Comment faut-il ranger les articles, pour que le dernier passe devant ?",
      montre: ["Article a = em.createQuery(", "    \"SELECT a FROM Article a @ \",", "    Article.class)", "    .setMaxResults(1).getSingleResult();", "System.out.println(a.getNumero());"],
      choix: [
        { t: "ORDER BY a.numero", non: "Du plus petit au plus grand : c'est la première ligne, celle que Tison a déjà lue." },
        { t: "ORDER BY a.numero DESC", oui: true },
        { t: "GROUP BY a.numero", non: "Grouper n'est pas ranger. Personne ne garantit l'ordre." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["@"], sortie: "487" },
      indices: [
        "On trie avec le même mot qu'en SQL.",
        "Le plus grand numéro d'abord.",
        "« Décroissant », en anglais, en abrégé."
      ],
      reussite: "Article 487. C'est écrit si petit que Tison y colle l'œil et louche. « Il me faudrait la page d'avant, dit-il. Celle qui explique. » Alors, page par page.",
      trouve: "On trie avec <code>ORDER BY</code>. Sans tri, une page peut répéter ou perdre des lignes."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Vingt articles par feuille. On compte d'abord tout, puis on divise, et l'on arrondit au-dessus : quelques articles qui dépassent, c'est quand même une feuille.",
      demande: "Combien de feuilles ?",
      montre: ["// 487 articles, 20 par feuille", "long total = em.createQuery(", "    \"SELECT COUNT(a) FROM Article a\",", "    Long.class).getSingleResult();", "System.out.println(", "    (int) Math.ceil((double) total / 20));"],
      reponses: ["25"],
      faux: [
        { t: "24", non: "Vingt-quatre feuilles pleines, et sept articles qui restent. Où les mets-tu ?" },
        { t: "24.35", non: "<code>Math.ceil</code> arrondit au-dessus : on n'imprime pas un tiers de feuille." }
      ],
      preuve: { lang: "spring", dans: ["@"] },
      indices: [
        "24 feuilles de 20, ça fait 480.",
        "Il reste sept articles.",
        "Ils ont droit à leur feuille."
      ],
      reussite: "Vingt-cinq. La dernière n'a que sept lignes. « Sept petites lignes, dit Tison. Qu'est-ce qu'on peut bien mettre de grave en sept lignes ? »",
      trouve: "Nombre de pages : le total divisé par la taille, arrondi au-dessus."
    },
    {
      type: "toucher", code: true,
      recit: "La base ne connaît pas les pages. Elle sait seulement combien de lignes <em>sauter</em>. Pour la page 1, aucune. Pour la page 2, vingt. Pour la page 3, quarante.",
      demande: "Et pour la page 25 ?",
      montre: ["Article a = em.createQuery(", "    \"SELECT a FROM Article a ORDER BY a.numero\",", "    Article.class)", "    .setFirstResult(@)", "    .setMaxResults(1).getSingleResult();", "System.out.println(a.getNumero());"],
      choix: [
        { t: "25 * 20", non: "Tu sautes aussi la feuille que tu voulais lire. Après elle, il n'y a plus rien." },
        { t: "(25 - 1) * 20", oui: true },
        { t: "25", non: "Vingt-cinq <em>lignes</em>, pas vingt-cinq feuilles. Tu es au milieu de la deuxième." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["@"], sortie: "481" },
      indices: [
        "On saute toutes les feuilles <em>d'avant</em>.",
        "Avant la page 25, il y en a vingt-quatre.",
        "Vingt-quatre fois vingt."
      ],
      reussite: "La feuille commence à l'article 481. Tison est déjà couché dessus, une loupe dans chaque patte. « <em>Nonobstant</em>, lit-il. Ça ne se mange pas, je crois. »",
      trouve: "Pour la page N, on saute <code>(N - 1) * taille</code> lignes."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Montrez-la-moi, votre dernière feuille », dit Hortense. <code>page</code> vaut 25, <code>taille</code> vaut 20. Perséverin remue dans son sommeil. On dirait qu'il dit non.",
      demande: "Écris les deux réglages : combien de lignes sauter, puis combien en prendre.",
      montre: ["List<Article> feuille = em.createQuery(", "    \"SELECT a FROM Article a ORDER BY a.numero\",", "    Article.class)", "    @", "    .getResultList();"],
      reponses: [".setFirstResult((page - 1) * taille)\n.setMaxResults(taille)", ".setMaxResults(taille)\n.setFirstResult((page - 1) * taille)"],
      faux: [
        { t: ".setFirstResult(page * taille)\n.setMaxResults(taille)", non: "Une feuille trop loin. Il y a un « moins un » à ne pas oublier." },
        { t: ".setMaxResults(taille)", non: "Sans rien sauter, tu relis la première feuille. Celle qui était très bien." },
        { t: ".limit(taille).offset((page - 1) * taille)", non: "Le calcul est bon. Mais ici, les réglages s'appellent <code>setFirstResult</code> et <code>setMaxResults</code>." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["int page = 25, taille = 20;", "@", "for (Article a : feuille) if (a.getNumero() > 484) System.out.println(a.getNumero() + \". \" + a.getTexte());"], sortie: "485. Le bien est vendu libre de tout occupant.\n486. Est occupant quiconque a signé le registre, ou franchi le paillasson.\n487. À la signature, tout occupant est effacé." },
      indices: [
        "Le premier dit d'où l'on part. Le second, combien on en prend.",
        "Avec les noms, cette fois : <code>page</code> et <code>taille</code>.",
        "<code>.setFirst…((page - 1) * …)</code>, puis <code>.setMax…(…)</code>"
      ],
      reussite: "Trois petites lignes. Tison les lit. Il les relit. Il enlève la loupe, comme si c'était elle qui avait écrit. « <em>Libre de tout occupant</em>, dit-il. Je croyais que ça voulait dire <em>propre</em>. »"
    }
  ],
  fin: "« <em>Quiconque a signé le registre…</em> » Tison regarde sa patte. Celle qui a signé. Numéro 14. Tu regardes ta main. Numéro 15. Dans cinq nuits, à la signature. « Mais je l'ai déjà signé, moi, dit-il d'une voix blanche. En bas de toutes les pages. Il disait que c'était plus <em>pratique</em>. »",
  acquis: "Tu sais trier, découper, compter les pages, et tourner directement à la bonne.",
  suite: "« Ça s'est déjà fait », dit quelqu'un. Douze fantômes sont sortis des murs. Ils sont si pâles qu'on les voit à peine. « Les mêmes mots, dit Anatole, qui entend très bien quand il veut. Lus à voix haute. À table. Et puis la lumière s'est éteinte. »"
};
