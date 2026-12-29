/* Leçon 31 — « Le Golem », dernier épisode : les pièges du cours, private, try/catch, une classe entière, une date qui avance.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Envol",
  decor: "vallee5",
  decorFin: "envol",
  avant: "Dernier jour. La main s'est refermée sur les dragons. Si personne ne termine sa phrase, tout recommencera : le pont, la neige, l'oubli.",
  debut: "Il fait noir, et tiède. On entend respirer trois cent quarante dragons. Éclat lève le cristal neuf, et sa lueur éclaire les visages. « La main relit son ordre une dernière fois, dit Basalte. Après, c'est à moi. » Tu as tout le Java dans les doigts. C'est le moment.",
  but: "Termine la phrase de la main, et fais se lever le premier jour d'après.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Relisons tout, dit Grès. Une dernière fois. » Dans le noir, les vieux pièges sont toujours là, et chacun attend qu'on se trompe. Mais tu les connais par leur nom.",
      demande: "Qu'affiche ce programme ? Écris les quatre lignes.",
      montre: ["System.out.println(340 / 100);", "System.out.println((double) 340 / 100);", "System.out.println(\"ENVOL\".equals(\"envol\"));", "System.out.println(\"ENVOL\".charAt(4));"],
      reponses: ["3\n3.4\nfalse\nL"],
      faux: [
        { t: "3.4\n3.4\nfalse\nL", non: "Entre deux entiers, <code>/</code> coupe après la virgule. Il faut le <code>(double)</code> pour la sauver." },
        { t: "3\n3.4\ntrue\nL", non: "<code>equals</code> compare lettre par lettre, et une majuscule n'est pas une minuscule." },
        { t: "3\n3.4\nfalse\nO", non: "Les lettres se numérotent à partir de 0. La 4, c'est la cinquième." },
        { t: "3\n3\nfalse\nL", non: "Sur la deuxième ligne, le <code>(double)</code> passe avant la division." }
      ],
      preuve: { lang: "java" },
      indices: [
        "Deux divisions : l'une entre entiers, l'autre non.",
        "Un texte en grand et le même en petit : est-ce le même texte ?",
        "Compte les lettres d'ENVOL en partant de zéro."
      ],
      reussite: "Trois. Trois virgule quatre. Faux. L. À chaque réponse, Grès hoche la tête. « Il n'y a plus de piège, dit-il. Il n'y a plus que nous. »",
      trouve: "Tu connais les pièges par leur nom."
    },
    {
      type: "toucher", code: true,
      recit: "C'est l'heure de changer le cristal. Éclat se hisse jusqu'au cœur de la main, et essaie toutes les façons d'y entrer. Java en refuse une.",
      demande: "Touche la ligne que Java refuse.",
      choix: [
        { t: "Geante geante = new Geante();", non: "Un objet, sorti de son moule. Rien à dire." },
        { t: "String ordre = \"SERREZ-LES, PUIS LAISSEZ-LES PARTIR\";", non: "Une <code>String</code> toute neuve, dans une variable à elle. C'est permis." },
        { t: "geante.ordre = ordre;", oui: true },
        { t: "geante.setOrdre(ordre);", non: "Ça, c'est la porte prévue pour. Elle est publique." },
        { t: "System.out.println(geante.getOrdre());", non: "Une question posée poliment : elle a le droit de répondre." }
      ],
      preuve: { lang: "java", refuse: true, dans: ["class Geante { private String ordre = \"SERREZ-LES BIEN\"; public String getOrdre() { return ordre; } public void setOrdre(String o) { ordre = o; } }", "class Essai { public static void main(String[] args) {", "@", "} }"] },
      indices: [
        "Le cœur d'un objet bien élevé n'est pas ouvert à tous les vents.",
        "Une ligne entre par la porte. Une autre passe par la fenêtre.",
        "<code>private</code> : aucune autre classe n'y touche directement."
      ],
      reussite: "On n'entre pas par effraction, même pour bien faire. Éclat passe par la porte : <code>setOrdre</code>. Le cristal neuf glisse à sa place, sans un bruit, et se met à battre.",
      trouve: "Le nouvel ordre est en place : il ne manque plus que la fin."
    },
    {
      type: "ordonner", code: true,
      recit: "« À toi », dis-tu. Basalte ouvre la bouche. Il pense au mot, à mille ans, aux onze fois. Sa voix se brise. Il faut que quelqu'un soit là pour la rattraper.",
      demande: "Remets ces cinq lignes en ordre : si <code>crier()</code> échoue, on lui dit de respirer.",
      morceaux: ["try {", "    basalte.crier();", "} catch (IllegalStateException e) {", "    System.out.println(\"Respire.\");", "}"],
      preuve: { lang: "java", sortie: "En… en…\nRespire.\nMmm.", dans: ["class Portier { final boolean emu; Portier(boolean emu) { this.emu = emu; } void crier() { System.out.println(emu ? \"En… en…\" : \"Mmm.\"); if (emu) throw new IllegalStateException(\"trop ému\"); } }", "for (Portier basalte : List.of(new Portier(true), new Portier(false))) {", "@", "}"] },
      indices: [
        "Ce qui peut casser se met à l'intérieur du <code>try</code>.",
        "Ce qu'on fait quand ça casse va dans le <code>catch</code>.",
        "<code>try</code>, crier, <code>catch</code>, respirer, l'accolade."
      ],
      reussite: "« Respire », dis-tu. C'est idiot : les golems ne respirent pas. Basalte essaie quand même. Il gonfle la poitrine, et toute la montagne se gonfle avec lui.",
      trouve: "Un <code>catch</code>, c'est quelqu'un qui attend en bas, au cas où."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une seconde fois. De mémoire, sans modèle. Il a hérité de sa mère un cri de mille ans : à toi de lui donner le sien. Autour de vous, personne ne respire plus.",
      demande: "Écris toute la classe <code>Basalte</code> : elle hérite de <code>Gardien</code>, et redéfinit <code>obeir</code> pour afficher \"ENVOL\".",
      montre: ["class Gardien {", "    public void obeir() { System.out.println(\"CHUTE\"); }", "}", "", "@"],
      reponses: ["class Basalte extends Gardien {\n    @Override\n    public void obeir() {\n        System.out.println(\"ENVOL\");\n    }\n}", "public class Basalte extends Gardien {\n    @Override\n    public void obeir() {\n        System.out.println(\"ENVOL\");\n    }\n}", "class Basalte extends Gardien {\n    public void obeir() {\n        System.out.println(\"ENVOL\");\n    }\n}", "public class Basalte extends Gardien {\n    public void obeir() {\n        System.out.println(\"ENVOL\");\n    }\n}"],
      faux: [
        { t: "class Basalte implements Gardien {\n    @Override\n    public void obeir() {\n        System.out.println(\"ENVOL\");\n    }\n}", non: "Gardien n'est pas un pacte, c'est une mère. On n'en hérite pas avec ce mot-là." },
        { t: "class Basalte {\n    public void obeir() {\n        System.out.println(\"ENVOL\");\n    }\n}", non: "Un golem sans mère. La main n'écoute que ceux qui descendent de Gardien." },
        { t: "class Basalte extends Gardien {\n    @Override\n    void obeir() {\n        System.out.println(\"ENVOL\");\n    }\n}", non: "Chez la mère, le geste est <code>public</code>. On n'a pas le droit de le cacher." },
        { t: "class Basalte extends Gardien {\n    @Override\n    public void obeir() {\n        super.obeir();\n        System.out.println(\"ENVOL\");\n    }\n}", non: "Il crierait d'abord l'ancien mot, puis le nouveau. Un seul, le bon." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "ENVOL", dans: ["@", "class Essai { public static void main(String[] args) { Gardien g = new Basalte(); g.obeir(); } }"] },
      indices: [
        "Une classe, sa mère, une seule méthode dedans, une seule ligne dans la méthode.",
        "« Hérite de » se dit <code>extends</code>. Et on prévient Java qu'on remplace, avec <code>@Override</code>.",
        "<code>class Basalte extends Gardien {</code>, <code>@Override</code>, <code>public void obeir() {</code>, l'affichage, et deux accolades."
      ],
      reussite: "« ENVOL ! » Le mot roule, rebondit, traverse la pierre de part en part. Et cette fois, trois cent quarante voix lui répondent.",
      trouve: "La fin de la phrase : ENVOL."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un rai de lumière. Un doigt se lève, puis deux, puis cinq. Le ciel revient, immense. Il ne manque qu'une chose, toute petite, qui n'est jamais arrivée : le jour d'après.",
      demande: "Fais avancer <code>jour</code> d'un jour. Pour de bon.",
      montre: ["LocalDate jour = LocalDate.of(1223, 12, 31);", "@", "System.out.println(jour);"],
      reponses: ["jour = jour.plusDays(1);"],
      faux: [
        { t: "jour.plusDays(1);", non: "Le jour d'après a existé, le temps d'une ligne, et personne ne l'a gardé. Voilà comment on recommence onze fois." },
        { t: "jour = jour + 1;", non: "Une date n'est pas un nombre. Elle a sa façon à elle d'avancer." },
        { t: "LocalDate jour = jour.plusDays(1);", non: "<code>jour</code> existe déjà. Pas besoin de le déclarer une seconde fois : change ce qu'il contient." },
        { t: "jour = jour.plusDays(31);", non: "Doucement ! Un seul jour. On veut le voir se lever." }
      ],
      preuve: { lang: "java", sortie: "1224-01-01" },
      indices: [
        "Une date ne change jamais : ses méthodes en rendent une nouvelle.",
        "La nouvelle, il faut la ranger. Dans <code>jour</code>, justement.",
        "<code>jour = jour.</code>, la méthode qui ajoute des jours, et combien."
      ],
      reussite: "1224. Basalte le lit trois fois. Dans sa tempe, un casier fêlé qui comptait à rebours depuis mille ans hésite, fait tic… et se met à compter à l'endroit."
    }
  ],
  fin: "La main est ouverte, paume vers le soleil, et les dragons tournent dans le premier matin. Suie vole en tête, et crie « RITRAP ! » à pleins poumons. Alors la main géante fait une chose que personne n'avait gravée. Elle se lève, très haut, et elle vous fait signe.",
  acquis: "Tu as traversé tout le Java, du premier point-virgule au premier jour d'après.",
  suite: "« Et toi ? » demande Éclat. Basalte regarde le pont, la route, le monde. Il est portier. Il ouvre… et cette fois, il passe le premier. « Pourquoi ? » dit Éclat, qui court derrière. Basalte réfléchit longtemps. « Parce que », dit-il. Très loin, derrière les crêtes, quelqu'un joue une note."
};
