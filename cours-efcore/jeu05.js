/* Leçon 5 — « Encore mardi », épisode 5 : Add, SaveChanges, Find, First et FirstOrDefault.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "Un oiseau de travers",
  decor: "mardi-braise",
  decorFin: "mardi-rebord",
  avant: "Le dernier jour cuit, à Laveille, date du 15 juin 2015. Depuis, chaque nuit éclate. Seuls les plans du registre passent. Et si autre chose pouvait passer ?",
  debut: "Cinquième mardi. Colombine a fini son oiseau-sifflet. Ce soir, il finira en miettes, comme quatre mille autres avant lui. Mais un four est un four. On peut lui donner une <em>toute petite</em> fournée, avant minuit : un seul objet, sans le reste du village sur le plateau.",
  but: "Fais passer la nuit à un oiseau de terre.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison l'a déjà fait, tout fier : il a posé l'oiseau sur le plateau. « Voilà. C'est dans la base ! » Tu lui demandes le numéro de l'oiseau. Il se penche pour le lire.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["using var jour = new Laveille();", "var oiseau = new Oiseau { De = \"Colombine\" };", "jour.Oiseaux.Add(oiseau);", "Console.WriteLine(oiseau.Id);"],
      reponses: ["0"],
      faux: [
        { t: "1", non: "C'est la base qui donne les numéros. Elle n'a encore rien reçu." },
        { t: "null", non: "Un <code>int</code> n'est jamais vide. Il a une valeur de départ." },
        { t: "Colombine", non: "On affiche le numéro de l'oiseau, pas le nom de la petite." }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Oiseau { public int Id { get; set; } public string De { get; set; } = \"\"; }", "public class Laveille : DbContext { public DbSet<Oiseau> Oiseaux => Set<Oiseau>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "new Laveille().Database.EnsureCreated();", "@"] },
      indices: [
        "Qu'est-ce qui est parti vers le four, jusqu'ici ?",
        "<code>Add</code> note. Il n'envoie pas. Personne n'a donc donné de numéro.",
        "Que vaut un <code>int</code> que personne n'a rempli ?"
      ],
      reussite: "Zéro : pas de numéro. Grand-Feu ne sait même pas que cet oiseau existe. « Mais je l'ai <em>posé</em> sur le plateau ! proteste Tison. — Oui. Et personne n'a poussé le plateau. »",
      trouve: "<code>Add</code> pose sur le plateau. Rien n'est encore dans la base."
    },
    {
      type: "ecrire",
      recit: "Colombine veut voir l'oiseau numéro 1. Elle le demande. Puis elle le redemande. Puis elle demande le 99, parce que c'est un joli nombre. Grand-Feu soupire d'avance. EF Core, lui, a de la mémoire.",
      demande: "Combien d'ordres le four reçoit-il ?",
      montre: ["using var jour = new Laveille();      // on vient d'ouvrir", "var a = jour.Oiseaux.Find(1);", "var b = jour.Oiseaux.Find(1);", "var c = jour.Oiseaux.Find(99);"],
      reponses: ["2", "deux"],
      faux: [
        { t: "3", non: "La deuxième fois, EF Core a déjà l'oiseau sous la main. Il te le rend sans déranger personne." },
        { t: "1", non: "Le 99, il ne l'a jamais vu. Il faut bien aller voir en bas." },
        { t: "0", non: "On vient d'ouvrir le registre : il ne connaît encore personne." }
      ],
      preuve: { lang: "dotnet", sortie: "2", dans: ["// Laveille.cs", "public class Oiseau { public int Id { get; set; } }", "public class Laveille : DbContext { public DbSet<Oiseau> Oiseaux => Set<Oiseau>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\").Ecouter(); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.Add(new Oiseau()); avant.SaveChanges(); Ordres.Clear();", "@", "Console.WriteLine(Ordres.Count);"] },
      indices: [
        "<code>Find</code> regarde d'abord dans ce qu'il a déjà sous la main.",
        "À la première ligne, il n'a rien sous la main. À la deuxième, si.",
        "Et le 99, l'a-t-il déjà vu ?"
      ],
      reussite: "D'abord, il va voir. Ensuite, il s'en souvient : c'est le même registre, le même jour. Pour le 99, il retourne voir, et il revient les pattes vides : <code>null</code>.",
      trouve: "<code>Find</code> cherche par la clé : dans sa mémoire, puis dans la base. Introuvable : <code>null</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut préparer le réveil. Demain matin, on cherchera l'oiseau de Colombine. S'il a survécu, tant mieux. S'il n'y est pas, on veut un <code>null</code>, pas un programme qui s'écroule au pied du lit.",
      demande: "Quelle recherche supporte de ne rien trouver ?",
      montre: ["var oiseau = jour.Oiseaux.@(o => o.De == \"Colombine\");", "Console.WriteLine(oiseau == null ? \"pas d'oiseau\" : \"il est là !\");"],
      choix: [
        { t: "First", non: "S'il n'y a rien, c'est l'exception. Au pied du lit, justement." },
        { t: "Single", non: "Elle en exige un, et un seul. Zéro, et c'est l'exception." },
        { t: "FirstOrDefault", oui: true },
        { t: "Find", non: "Elle ne connaît que la clé. Une condition, elle ne sait pas la lire." }
      ],
      preuve: { lang: "dotnet", sortie: "pas d'oiseau", dans: ["// Laveille.cs", "public class Oiseau { public int Id { get; set; } public string De { get; set; } = \"\"; }", "public class Laveille : DbContext { public DbSet<Oiseau> Oiseaux => Set<Oiseau>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "@"] },
      indices: [
        "On cherche avec une condition, donc pas avec la clé.",
        "Deux d'entre elles lèvent une exception quand il n'y a rien.",
        "« Le premier, ou la valeur par défaut. »"
      ],
      reussite: "« Le premier qu'on trouve, ou rien. C'est poli, comme recherche. » Tison écrit « pas d'oiseau » sur un papier, au cas où. Puis il mange le papier. « Ça porte malheur », explique-t-il.",
      trouve: "Rien à trouver : <code>First</code> et <code>Single</code> lèvent une exception, <code>FirstOrDefault</code> rend <code>null</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Onze heures et demie. Colombine te confie l'oiseau, à deux mains, comme un vrai. Grand-Feu baisse la tête jusqu'à toi. Au fond de sa gueule, il n'a gardé qu'une toute petite braise. Il attend.",
      demande: "En deux lignes : pose <code>oiseau</code> parmi les <code>Oiseaux</code> du <code>jour</code>, puis pousse le plateau.",
      montre: ["using var jour = new Laveille();", "var oiseau = new Oiseau { De = \"Colombine\" };", "@"],
      reponses: ["jour.Oiseaux.Add(oiseau);\njour.SaveChanges();", "jour.Add(oiseau);\njour.SaveChanges();"],
      faux: [
        { t: "jour.Oiseaux.Add(oiseau);", non: "Il est sur le plateau. Et le plateau est resté là." },
        { t: "jour.SaveChanges();\njour.Oiseaux.Add(oiseau);", non: "Tu enfournes un plateau vide, puis tu y poses l'oiseau." },
        { t: "jour.Oiseaux.Add(oiseau).SaveChanges();", non: "C'est le <code>jour</code> tout entier qu'on enregistre, pas un oiseau tout seul." },
        { t: "jour.Oiseaux.Find(oiseau);\njour.SaveChanges();", non: "Tu le cherches, alors qu'il est dans ta main." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "oiseaux cuits : 1, numéro 1", dans: ["// Laveille.cs", "public class Oiseau { public int Id { get; set; } public string De { get; set; } = \"\"; }", "public class Laveille : DbContext { public DbSet<Oiseau> Oiseaux => Set<Oiseau>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "new Laveille().Database.EnsureCreated();", "@", "Console.WriteLine($\"oiseaux cuits : {new Laveille().Oiseaux.Count()}, numéro {oiseau.Id}\");"] },
      indices: [
        "Deux gestes : poser, puis envoyer.",
        "Le premier, Tison l'a déjà fait tout à l'heure.",
        "Le deuxième se dit « enregistrer les changements », en anglais."
      ],
      reussite: "Un souffle, très doux. Quand Grand-Feu rouvre la gueule, un oiseau est posé sur la braise, gros comme un pouce, le trou de travers. Cuit. Il te le tend du bout de la langue."
    }
  ],
  fin: "Minuit. BOUM. Le blanc. Le coq. Tu cours à la fenêtre de l'atelier. Sur le rebord, dans le soleil de mardi : un petit oiseau, de travers. Il est <em>là</em>. Colombine arrive en bâillant, le prend, et souffle dedans. <em>Tuuut.</em> Tison pleure sur ton épaule. Ça fume.",
  acquis: "Tu sais créer une ligne pour de bon, et la retrouver par sa clé ou par une condition.",
  suite: "« Il est à moi, dit-elle. Je reconnais mon pouce. Mais je ne l'ai pas encore fait. » Elle réfléchit très fort, puis elle en fait un autre, tout pareil. Vous le cuirez ce soir. Dans l'ombre, derrière le tour, un œil tout rond s'est ouvert."
};
