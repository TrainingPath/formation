/* Leçon 2 — « Le Bureau du printemps », épisode 2 : l'injection par constructeur, le singleton, le bean introuvable.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "On ne fabrique pas, on demande",
  decor: "bureau-regle",
  decorFin: "bureau-arrosoir",
  avant: "Un coup de botte, et le Bureau du printemps s'est réveillé. Trois cent douze employés, et vingt jours pour être prêts.",
  debut: "Ils sont tout blancs. Les visages, les mains, les blouses. Avec deux petites feuilles sur la tête, comme un chapeau. « C'est l'uniforme ? » demande Tison, et il éternue. Une employée te tend la main. « Véronique. Le bleu du ciel, c'est moi. Vous auriez un pinceau ? »",
  but: "Apprends la règle de la maison, et équipe tout le monde.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tu prends un bout de bois, et tu commences à en tailler un. Un cri. Tout le couloir s'est arrêté. « Vous avez écrit <code>new</code> ! souffle Véronique. Ici, on ne fabrique pas. On <em>demande</em>. »",
      demande: "Quel constructeur demande son pinceau au Bureau ?",
      montre: ["@Service", "public class Bleus {", "    private final Pinceau pinceau;", "", "    @", "}"],
      choix: [
        { t: "public Bleus() { pinceau = new Pinceau(); }", non: "C'est exactement ce qui a fait crier tout le monde. Ce pinceau-là sort de ta poche, pas du Bureau." },
        { t: "public Bleus() { }", non: "Et le pinceau ? Il est <code>final</code> : Java refuse de partir sans lui." },
        { t: "public Bleus(Pinceau pinceau) { this.pinceau = pinceau; }", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// Pinceau.java", "@Component public class Pinceau { }", "// Bleus.java", "@", "// console", "System.out.println(champ(bean(Bleus.class), \"pinceau\") == bean(Pinceau.class) ? \"le pinceau du Bureau\" : \"un autre pinceau\");"], sortie: "le pinceau du Bureau" },
      indices: [
        "Demander, c'est annoncer ce qu'on veut recevoir.",
        "Un constructeur reçoit ses affaires entre ses parenthèses.",
        "Un <code>Pinceau</code> en paramètre, et aucun <code>new</code>."
      ],
      reussite: "À peine écrit, un pinceau tombe d'un tuyau, pile dans sa main. « C'est le <em>conteneur</em> », dit-elle en montrant l'énorme bocal. « Il sait qui a besoin de quoi. »",
      trouve: "Une classe annonce ses besoins dans son constructeur, et Spring les lui apporte : c'est l'injection."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Au bout du couloir, deux employés tirent sur le même arrosoir. « Lâchez ! — Lâchez vous-même ! » Les Pluies en ont demandé un. Les Brumes aussi. Chacun a bien reçu le sien.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// chacun a reçu un Arrosoir", "Arrosoir a = pluies.getArrosoir();", "Arrosoir b = brumes.getArrosoir();", "System.out.println(a == b);"],
      reponses: ["true"],
      faux: [
        { t: "false", non: "Par défaut, Spring ne crée qu'<em>un seul</em> objet de chaque bean. Il prête le même à tout le monde." }
      ],
      preuve: { lang: "spring", dans: ["// Arrosoir.java", "@Component public class Arrosoir { }", "// Pluies.java", "@Service public class Pluies { private final Arrosoir arrosoir; public Pluies(Arrosoir arrosoir) { this.arrosoir = arrosoir; } public Arrosoir getArrosoir() { return arrosoir; } }", "// Brumes.java", "@Service public class Brumes { private final Arrosoir arrosoir; public Brumes(Arrosoir arrosoir) { this.arrosoir = arrosoir; } public Arrosoir getArrosoir() { return arrosoir; } }", "// console", "var pluies = bean(Pluies.class); var brumes = bean(Brumes.class);", "@"] },
      indices: [
        "Entre deux objets, <code>==</code> demande : est-ce le même ?",
        "Combien d'arrosoirs Spring a-t-il fabriqués ?",
        "Un seul, partagé. Donc, c'est le même."
      ],
      reussite: "« Il n'y en a qu'un de tout, ici, explique Véronique. Un arrosoir. Un escabeau. Une Véronique. — Et si on vous perd ? » demande Tison. Elle n'y avait jamais pensé.",
      trouve: "Un bean est un <em>singleton</em> : un seul exemplaire, partagé par toute l'application."
    },
    {
      type: "toucher", code: true,
      recit: "Aux Vents, rien ne bouge. Sur la porte, un papier : <em>required a bean of type 'Soufflet' that could not be found</em>. Traduction : ils ont demandé un soufflet, et le Bureau n'en connaît aucun.",
      demande: "Touche la ligne où il manque une étiquette.",
      montre: ["class Soufflet { }", "", "@Service", "class Vents {", "    Vents(Soufflet soufflet) { }", "}"],
      choix: [
        { t: "class Soufflet { }", oui: true },
        { t: "class Vents {", non: "Celle-là a bien son étiquette, juste au-dessus : <code>@Service</code>." },
        { t: "Vents(Soufflet soufflet) { }", non: "Un constructeur qui demande : c'est ce qu'il faut faire. Encore faut-il que le Bureau <em>ait</em> un soufflet." }
      ],
      preuve: { lang: "spring", corrige: "@Component class Soufflet { }", dans: ["// Vents.java", "@", "// console", "System.out.println(\"Le vent se lève.\");"], sortie: "Le vent se lève." },
      indices: [
        "Le message nomme le coupable, entre deux apostrophes.",
        "Pour Spring, une classe sans étiquette n'existe pas.",
        "Laquelle des deux classes n'a rien au-dessus d'elle ?"
      ],
      reussite: "On colle l'étiquette, et le soufflet arrive par le tuyau. Un petit vent tiède traverse le couloir. Tous les employés ferment les yeux, en même temps, et se balancent un peu.",
      trouve: "Pas d'étiquette, pas de bean : l'application refuse de démarrer, et elle dit ce qui manque."
    },
    {
      type: "ecrire", comme: "code",
      recit: "À toi. Les Verts ont quarante mille feuilles à repeindre, et ils n'ont rien reçu : personne n'a écrit leur constructeur. Ils attendent, les bras ballants.",
      demande: "Écris le constructeur de <code>Verts</code> : il demande un <code>Pinceau</code>, et le range dans <code>pinceau</code>.",
      montre: ["@Service", "public class Verts {", "    private final Pinceau pinceau;", "", "    @", "}"],
      reponses: ["public Verts(Pinceau pinceau) { this.pinceau = pinceau; }", "Verts(Pinceau pinceau) { this.pinceau = pinceau; }", "public Verts(Pinceau p) { this.pinceau = p; }", "public Verts(Pinceau p) { pinceau = p; }"],
      faux: [
        { t: "public Verts(Pinceau pinceau) { }", non: "Reçu, puis perdu : il n'est rangé nulle part." },
        { t: "public Verts() { pinceau = new Pinceau(); }", non: "Un <code>new</code> ! Les Verts se bouchent les oreilles. On demande, entre les parenthèses." },
        { t: "public void Verts(Pinceau pinceau) { this.pinceau = pinceau; }", non: "Un constructeur n'a pas de type de retour. Retire <code>void</code>." }
      ],
      preuve: { lang: "spring", dans: ["// Pinceau.java", "@Component public class Pinceau { }", "// Verts.java", "@", "// console", "System.out.println(champ(bean(Verts.class), \"pinceau\") == bean(Pinceau.class) ? \"On repeint.\" : \"Quel pinceau ?\");"], sortie: "On repeint." },
      indices: [
        "Il porte le nom de sa classe, et rien devant, sauf <code>public</code>.",
        "Entre les parenthèses, ce qu'on demande. Entre les accolades, on le range.",
        "Pour le ranger : <code>this.pinceau = …</code>"
      ],
      reussite: "<em>Plop.</em> Le pinceau arrive, et les Verts se mettent au travail. Personne ne remercie : ici, recevoir est normal. Il suffit de dire ce qu'il te faut."
    }
  ],
  fin: "Le soir, Véronique te raccompagne. Toute la journée, elle a fait du bleu, des litres de bleu. Elle n'en a pas une goutte sur elle : tout est resté blanc. « On n'est pas vraiment des gens, tu sais, dit-elle. Dans les papiers, on est des <em>beans</em>. »",
  acquis: "Tu sais demander une dépendance par le constructeur, et tu sais qu'un bean n'existe qu'en un seul exemplaire.",
  suite: "<em>Bean</em>, c'est de l'anglais. Tison ouvre le dictionnaire du chat, et il rit si fort qu'il tombe de l'étagère. « Des <strong>haricots</strong> ! Vous êtes des haricots ! » Autour de lui, trois cent douze visages blancs le regardent. Personne ne trouve cela drôle."
};
