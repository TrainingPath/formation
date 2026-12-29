/* Leçon 14 — « La Fausse Note », épisode 14 : polymorphisme, virtual oublié, base, une classe fille qui redéfinit.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "De quelle famille ?",
  decor: "coulisses",
  avant: "Il y a cent ans, un enfant nommé S. jouait à côté de Croche. Et la plaque du Grand Orgue, celle qui dit d'où il vient, est vissée à l'envers.",
  debut: "Avant de toucher à celle de l'orgue, vous vous exercez sur les autres. Croche lit la sienne, très fière : « <code>class Violon : Instrument</code>. » Les deux-points, c'est la famille. Soupir lit la sienne, et soupire. Contretemps lit celle de Soupir. « Tu es un tambour », lui annonce-t-il.",
  but: "Apprends à lire les plaques, puis retourne celle du Grand Orgue.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Trois instruments, un seul ordre : jouer. Chacun le fait à sa façon. Sauf un, qui n'a jamais rien décidé pour lui-même.",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["List<Instrument> orchestre = new List<Instrument>", "    { new Violon(), new Triangle(), new Tambour() };", "foreach (Instrument i in orchestre) { i.Jouer(); }", "", "class Instrument", "{ public virtual void Jouer() { Console.WriteLine(\"...\"); } }", "class Violon : Instrument", "{ public override void Jouer() { Console.WriteLine(\"Zing\"); } }", "class Triangle : Instrument { }", "class Tambour : Instrument", "{ public override void Jouer() { Console.WriteLine(\"Boum\"); } }"],
      reponses: ["Zing\n...\nBoum"],
      faux: [
        { t: "...\n...\n...", non: "La variable dit « Instrument », mais chaque objet joue sa propre version." },
        { t: "Zing\nBoum", non: "Le triangle ne se tait pas : sans version à lui, il joue celle de sa mère." },
        { t: "Zing\nDing\nBoum", non: "« Ding », ce serait logique. Mais personne ne l'a écrit nulle part." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Pour chaque objet, cherche sa classe : a-t-elle sa propre version de <code>Jouer</code> ?",
        "C# regarde ce qu'est vraiment l'objet, pas le type écrit devant.",
        "Le triangle n'a rien redéfini : il hérite de trois petits points."
      ],
      reussite: "« Zing. » Trois petits points. « Boum. » Le triangle joue ce que jouait sa mère, faute de mieux. « C'est mon passage préféré », dit Soupir.",
      trouve: "C# choisit la version de l'objet. Sans version à lui, il prend celle de la mère."
    },
    {
      type: "toucher", code: true,
      recit: "Une vieille série d'instruments, gravée un jour de fatigue. Tout a l'air normal. Pourtant, C# refuse la fournée entière.",
      demande: "Touche la ligne que C# refuse.",
      choix: [
        { t: "class Instrument { public void Jouer() { Console.WriteLine(\"...\"); } }", non: "La faute vient bien d'elle : il lui manque un mot. Mais C# ne proteste qu'au moment où une fille s'en sert." },
        { t: "class Violon : Instrument { public void Accorder() { } }", non: "Ajouter un geste à soi, c'est toujours permis." },
        { t: "class Triangle : Instrument { }", non: "Hériter sans rien changer, c'est permis aussi." },
        { t: "class Tambour : Instrument { public override void Jouer() { } }", oui: true }
      ],
      preuve: { lang: "csharp", refuse: true, dans: ["using System; class Essai { static void Main() { } }", "@"] },
      indices: [
        "Pour redéfinir, il faut deux mots : un chez la mère, un chez la fille.",
        "La mère doit écrire <code>virtual</code>. L'a-t-elle fait ?",
        "Une seule des filles essaie de redéfinir."
      ],
      reussite: "On ne redéfinit que ce que la mère a permis, avec <code>virtual</code>. Il manque un mot chez l'une, et c'est l'autre qu'on gronde. « Toujours pareil », dit Contretemps.",
      trouve: "<code>virtual</code> chez la mère, <code>override</code> chez la fille."
    },
    {
      type: "toucher", code: true,
      recit: "À la naissance, chaque instrument reçoit son nom. Mais c'est la mère qui le range : elle seule sait où. Il faut donc l'appeler, elle, avant tout le reste.",
      demande: "Comment le violon transmet-il son nom à sa mère ?",
      montre: ["class Instrument", "{", "    public string Nom;", "    public Instrument(string nom) { Nom = nom; }", "}", "class Violon : Instrument", "{", "    public Violon(string nom) @ { }", "}"],
      choix: [
        { t: ": super(nom)", non: "<code>super</code>, c'est le mot d'un autre langage. C# en a un plus terre à terre." },
        { t: ": Instrument(nom)", non: "On ne l'appelle pas par son nom, ici. Il y a un mot pour « ma mère »." },
        { t: ": base(nom)", oui: true },
        { t: "{ base(nom); }", non: "Ça ne se met pas dans les accolades : la mère passe avant." }
      ],
      preuve: { lang: "csharp", sortie: "Croche", dans: ["Console.WriteLine(new Violon(\"Croche\").Nom);", "@"] },
      indices: [
        "L'appel se place juste après la parenthèse, avant les accolades.",
        "Il commence par deux-points, comme pour l'héritage.",
        "En C#, la mère s'appelle <code>base</code>."
      ],
      reussite: "« Croche », dit le violon, et son nom monte jusqu'à la bonne case. Elle écoute, la tête penchée. « C'est lui qui me l'avait donné, dit-elle. Le petit S. »",
      trouve: "<code>: base(…)</code> appelle le constructeur de la mère."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Au fond du placard, une petite harpe sans plaque. Personne ne sait d'où elle vient, alors personne ne la fait jouer. Tison la pose devant toi. « Elle, d'abord », dit-il.",
      demande: "Écris la classe <code>Harpe</code>, fille d'<code>Instrument</code> : elle redéfinit <code>Jouer</code>, et affiche \"Dling\".",
      montre: ["public class Instrument", "{ public virtual void Jouer() { Console.WriteLine(\"...\"); } }", "", "@"],
      reponses: ["class Harpe : Instrument\n{\n    public override void Jouer()\n    {\n        Console.WriteLine(\"Dling\");\n    }\n}", "public class Harpe : Instrument\n{\n    public override void Jouer()\n    {\n        Console.WriteLine(\"Dling\");\n    }\n}", "class Harpe : Instrument\n{\n    public override void Jouer() => Console.WriteLine(\"Dling\");\n}"],
      faux: [
        { t: "class Harpe extends Instrument\n{\n    public override void Jouer()\n    {\n        Console.WriteLine(\"Dling\");\n    }\n}", non: "En C#, pour dire « fille de », un seul signe suffit : deux-points." },
        { t: "class Harpe : Instrument\n{\n    public void Jouer()\n    {\n        Console.WriteLine(\"Dling\");\n    }\n}", non: "Sans <code>override</code>, tu crées un second <code>Jouer</code>, à côté. L'orchestre, lui, entendra encore trois petits points." },
        { t: "class Harpe : Instrument\n{\n    public virtual void Jouer()\n    {\n        Console.WriteLine(\"Dling\");\n    }\n}", non: "<code>virtual</code> permet de redéfinir. La fille, elle, redéfinit : c'est l'autre mot." },
        { t: "class Harpe : Instrument\n{\n    override void Jouer()\n    {\n        Console.WriteLine(\"Dling\");\n    }\n}", non: "Chez la mère, le geste est <code>public</code>. Il doit le rester." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "Dling", dans: ["Instrument h = new Harpe(); h.Jouer();", "@"] },
      indices: [
        "La première ligne ressemble à la plaque de Croche.",
        "Dedans, une seule méthode, avec le mot qui remplace.",
        "<code>class Harpe : Instrument {</code>, puis <code>public override void Jouer()</code>, et l'affichage."
      ],
      reussite: "« Dling », fait la petite harpe, surprise. Puis « dling, dling, dling ». Cent ans de retard à rattraper. On ne l'arrêtera plus."
    }
  ],
  fin: "Soupir dévisse la plaque de l'orgue, la retourne, souffle dessus. <code>class GrandOrgue : Piege</code>. Pas « Instrument ». Piege, sans accent, comme on l'écrit quand on espère que personne ne lira. Tout le monde relit, en silence. C'est toi qui lui as rendu son souffle.",
  acquis: "Tu sais lire une famille de classes, appeler la mère, et redéfinir ce qu'elle a permis.",
  suite: "« Il faut prévenir le Maestro ! » s'écrie Croche. La trappe toussote. « Demande-lui d'abord, souffle le noir, comment il avait déjà la tisane. » Silence. Un courant d'air glacé monte de la cave. Cette fois, vous ne prévenez personne. Vous descendez."
};
