/* Leçon 15 — « La Fausse Note », épisode 15 : écrire une interface, la promesse non tenue, une liste d'IVoix, mère puis interface.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "La cave",
  decor: "boites",
  avant: "Le Grand Orgue n'est pas un instrument, c'est un piège. Vous descendez à la cave, là où le Maestro disparaît chaque nuit.",
  debut: "Des étagères, du sol au plafond. Sur les étagères, des boîtes à musique, toutes pareilles, avec une petite manivelle. Elles sont tièdes. Croche en prend une, et tourne d'un quart de tour. Une voix immense remplit la cave, et se brise quand elle lâche. C'était Aria.",
  but: "Comprends comment marchent ces boîtes, et combien il y en a.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Sur chaque couvercle, la même plaque. Une seule ligne compte : ce que la boîte promet, peu importe qui est dedans. « On tourne, ça chante », résume Contretemps.",
      demande: "Écris l'interface <code>IVoix</code> : une seule promesse, <code>Chanter</code>, qui ne reçoit rien et ne rend rien.",
      montre: ["@", "", "class Aria : IVoix", "{ public void Chanter() { Console.WriteLine(\"Aaah\"); } }"],
      reponses: ["interface IVoix\n{\n    void Chanter();\n}", "public interface IVoix\n{\n    void Chanter();\n}", "interface IVoix\n{\n    public void Chanter();\n}"],
      faux: [
        { t: "class IVoix\n{\n    void Chanter();\n}", non: "Dans une classe, une méthode a un corps. Pour une promesse seule, il y a un autre mot." },
        { t: "interface IVoix\n{\n    void Chanter() { }\n}", marche: true, non: "Une promesse n'a pas besoin de corps : un point-virgule suffit. C'est à chacun d'écrire le sien." },
        { t: "interface IVoix\n{\n    Chanter();\n}", non: "Elle ne rend rien : il faut quand même l'écrire." },
        { t: "interface IVoix\n{\n    void Chanter;\n}", non: "Il manque les parenthèses. Même vides, elles disent que c'est un geste." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "Aaah", dans: ["IVoix v = new Aria(); v.Chanter();", "@"] },
      indices: [
        "Un mot, un nom, des accolades, et une seule ligne dedans.",
        "La ligne ressemble au début d'une méthode, mais se termine par un point-virgule.",
        "<code>interface IVoix {</code>, puis <code>void Chanter();</code>, puis <code>}</code>"
      ],
      reussite: "Une promesse, et pas un mot de plus. Basse, flûte ou diva, toutes les boîtes obéissent au même geste. « Comme nous », dit Soupir. Personne ne sait quoi répondre.",
      trouve: "Une interface dit ce qu'on promet, jamais comment."
    },
    {
      type: "toucher", code: true,
      recit: "Quatre plaques sont posées sur l'établi, en cours de gravure. La colle est encore fraîche. L'une d'elles ne passera pas.",
      demande: "Touche la ligne que C# refuse.",
      choix: [
        { t: "interface IVoix { void Chanter(); }", non: "La promesse elle-même est bien écrite." },
        { t: "class Grave : IVoix { public void Chanter() { Console.WriteLine(\"Ooom\"); } }", non: "Il promet, et il tient parole." },
        { t: "class Vide : IVoix { }", oui: true },
        { t: "abstract class Boite { public abstract void Ouvrir(); }", non: "Une classe inachevée a le droit de laisser un geste sans corps." }
      ],
      preuve: { lang: "csharp", refuse: true, dans: ["using System; class Essai { static void Main() { } }", "@"] },
      indices: [
        "Qui signe un contrat doit fournir tout ce qui est promis.",
        "Cherche une classe qui signe <code>IVoix</code>.",
        "L'une chante. L'autre a des accolades bien vides."
      ],
      reussite: "Qui signe <code>IVoix</code> doit savoir chanter. Celle-ci est vide, et signée d'avance. Croche la repose très vite, comme si elle brûlait.",
      trouve: "Qui signe une interface doit fournir toutes ses méthodes."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Vous les ouvrez, une par une, à peine. Une basse qui fait trembler les étagères. Un sifflement de théière. Vous les reconnaissez tous les deux.",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["List<IVoix> boites = new List<IVoix> { new Grave(), new Piccolo() };", "foreach (IVoix v in boites) { v.Chanter(); }", "Console.WriteLine(boites.Count);", "", "interface IVoix { void Chanter(); }", "class Grave : IVoix", "{ public void Chanter() { Console.WriteLine(\"Ooom\"); } }", "class Piccolo : IVoix", "{ public void Chanter() { Console.WriteLine(\"Tuiit\"); } }"],
      reponses: ["Ooom\nTuiit\n2"],
      faux: [
        { t: "Grave\nPiccolo\n2", non: "On ne demande pas leur nom : on leur demande de chanter." },
        { t: "Ooom\nOoom\n2", non: "Chacun a sa propre façon de tenir la même promesse." },
        { t: "Ooom\nTuiit", non: "Il reste une ligne après la boucle : elle compte les boîtes." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "La boucle ne sait pas qui est dans la boîte. Elle sait qu'il chante.",
        "D'abord Grave, ensuite Piccolo, chacun à sa façon.",
        "Puis, une seule fois, le nombre de boîtes."
      ],
      reussite: "« Ooom. Tuiit. » Tison se redresse. « On les emporte ! » Croche tire. Les boîtes sont vissées à l'étagère, et l'étagère au glacier. Il faudra revenir.",
      trouve: "Une liste d'<code>IVoix</code> accepte tout ce qui sait chanter."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Sur l'établi, une boîte neuve attend sa première ligne. Elle descend d'une famille, et signe une promesse. Dans cet ordre-là, et pas dans l'autre. Comprendre comment elle naît, c'est déjà savoir la défaire.",
      demande: "Écris la première ligne de <code>BoiteAMusique</code> : une classe, fille de <code>Boite</code>, qui signe <code>IVoix</code>.",
      montre: ["@", "{", "    public void Chanter() { Console.WriteLine(\"…\"); }", "}"],
      reponses: ["class BoiteAMusique : Boite, IVoix", "public class BoiteAMusique : Boite, IVoix"],
      faux: [
        { t: "class BoiteAMusique : IVoix, Boite", non: "La mère passe toujours devant. Les promesses viennent après." },
        { t: "class BoiteAMusique : Boite : IVoix", non: "Un seul deux-points pour tout le monde. Ensuite, des virgules." },
        { t: "class BoiteAMusique extends Boite implements IVoix", non: "Trop de mots : en C#, un seul signe suffit pour la famille et pour les promesses." },
        { t: "class BoiteAMusique : Boite", non: "Et la promesse ? Sans <code>IVoix</code>, elle chante, mais personne ne le sait." }
      ],
      preuve: { lang: "csharp", sortie: "True True", dans: ["object o = new BoiteAMusique(); Console.WriteLine((o is Boite) + \" \" + (o is IVoix));", "@", "public class Boite { } public interface IVoix { void Chanter(); }"] },
      indices: [
        "<code>class</code>, le nom, deux-points, puis deux noms.",
        "Entre la mère et l'interface, une simple virgule.",
        "La mère d'abord."
      ],
      reussite: "Voilà comment elles naissent. La plaque est prête, la colle est tiède. Sur l'établi, il y a aussi une étiquette, retournée. Croche approche la bougie."
    }
  ],
  fin: "Quinze boîtes. Treize voix volées. Une quatorzième, très vieille, couverte de poussière, qu'on n'ose pas tourner. Et la quinzième, toute neuve, encore vide. Croche retourne l'étiquette. L'encre n'est pas sèche. « Tison », lit-elle. « Ah ! dit Tison. Je vous l'avais dit, que c'était un oubli. »",
  acquis: "Tu sais écrire un contrat, le faire signer à n'importe qui, et reconnaître une promesse vide.",
  suite: "En haut de l'escalier, la porte se referme, sans un bruit. Une bougie. Deux gants blancs. Quelqu'un descend, marche après marche, sans se presser. « Vous n'auriez pas dû venir, dit le Maestro avec douceur. C'est plein de courants d'air. »"
};
