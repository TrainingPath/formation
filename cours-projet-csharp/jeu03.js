/* Leçon 3 — « L'habit fait le dragon », épisode 3 : decimal, int?, code first, migrations.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "Assis !",
  decor: "habit-grand-mere",
  decorFin: "habit-chapeau",
  avant: "Le comte de Revers, Grand Veneur, cherche un vrai dragon. Il est sûr qu'il loue ses costumes chez Madame Popeline.",
  debut: "Mercredi. Le comte présente ses chiens : Pince, et Monseigneur. « Quand ils trouvent un dragon, ils s'asseyent. » Les deux bassets trottent droit sur Tison, qui est ce matin une grand-mère. Ils s'asseyent. Silence. « Ils sont mal dressés, soupire le comte. Ils s'asseyent <em>partout</em>. » Il veut la liste des clients. « Elle a brûlé », dit Madame Popeline.",
  but: "Décrire un costume en C#, et laisser EF Core bâtir la table.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une moustache coûte un écu dix. Le notaire en prend trois. La machine réclame 3,3000000000000003. Le notaire fouille ses poches, très gêné. « Je n'ai pas le trois du bout. »",
      demande: "Quel type garde le compte exact ?",
      montre: ["public class Costume", "{", "    public int Id { get; set; }", "    public @ PrixLocation { get; set; }", "}"],
      choix: [
        { t: "double", non: "C'est lui ! Rapide, brillant, et à un cheveu près. Toujours ce cheveu." },
        { t: "int", non: "Des écus entiers, rien d'autre. Un écu dix, il ne sait même pas le lire." },
        { t: "decimal", oui: true }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "@", "// Program.cs", "var moustache = JsonSerializer.Deserialize<Costume>(\"{\\\"PrixLocation\\\":1.10}\")!;", "Console.WriteLine(((moustache.PrixLocation) * 3).ToString(System.Globalization.CultureInfo.InvariantCulture));"], sortie: "3.30" },
      indices: [
        "Pour l'argent, on compte comme sur du papier : avec des chiffres après la virgule, et sans arrondi.",
        "En C#, un nombre de ce type s'écrit avec un <code>m</code> au bout.",
        "Comme « décimal », sans l'accent."
      ],
      reussite: "Trois écus trente. Tout rond, si l'on peut dire. Le notaire paie, colle ses trois moustaches l'une sur l'autre, et sort en ayant l'air très occupé.",
      trouve: "L'argent se compte en <code>decimal</code>, jamais en <code>double</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Chaque costume a un fournisseur. Presque. Il y en a un, dit Madame Popeline, qui est arrivé tout seul, un matin, sur le paillasson, dans une housse grise. Sa case doit pouvoir rester vide.",
      demande: "Écris le type d'un numéro qui peut manquer.",
      montre: ["public class Costume", "{", "    public int Id { get; set; }", "    public string Nom { get; set; } = \"\";", "    public @ FournisseurId { get; set; }", "}"],
      reponses: ["int?"],
      faux: [
        { t: "int", non: "Un <code>int</code> vaut toujours quelque chose. Zéro, par exemple. Et le fournisseur zéro n'existe pas." },
        { t: "string?", non: "Il peut manquer, c'est bien. Mais c'est un <em>numéro</em> de fournisseur." },
        { t: "?int", non: "Tu poses la question avant d'avoir dit de quoi tu parles." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "@", "public class Maison : DbContext { public DbSet<Costume> Costumes => Set<Costume>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "var f = new Maison().Model.FindEntityType(typeof(Costume))!.FindProperty(\"FournisseurId\")!;", "Console.WriteLine((f.ClrType == typeof(int) || f.ClrType == typeof(int?) ? \"un numéro, \" : \"un texte, \") + (f.IsNullable ? \"facultatif\" : \"obligatoire\"));"], sortie: "un numéro, facultatif" },
      indices: [
        "Un entier, d'abord.",
        "En C#, un petit signe dit « ou bien rien ».",
        "Le signe d'une phrase qui se pose des questions, collé au type."
      ],
      reussite: "La case reste vide, et personne ne s'en plaint. « Et on ne sait pas d'où il vient ? » demande Tison. « Non, dit Madame Popeline. On ne sait même pas <em>depuis quand</em>. »",
      trouve: "Un <code>?</code> après le type : la case peut rester vide."
    },
    {
      type: "toucher", code: true,
      recit: "La classe est écrite. Le comte regarde sa montre : il attend une vraie table, dans la vraie Penderie. On n'écrit pas une ligne de SQL. EF Core dessine un plan, puis il prend le marteau.",
      demande: "Quelle commande dessine le plan ?",
      montre: ["# la classe Costume est écrite", "@", "dotnet ef database update"],
      choix: [
        { t: "dotnet ef migrations add Init", oui: true },
        { t: "dotnet ef migrations remove", non: "« Jette le dernier plan. » Il n'y en a pas encore." },
        { t: "dotnet ef database add Init", non: "Tu ajoutes quelque chose à la <em>base</em>. Le plan, c'est l'autre mot." }
      ],
      preuve: { lang: "bash", dans: ["mkdir maison; cd maison", "page Modele.cs 'public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; }' 'public class Maison(DbContextOptions<Maison> o) : DbContext(o) { public DbSet<Costume> Costumes => Set<Costume>(); }'", "page Program.cs 'var builder = WebApplication.CreateBuilder(args);' 'builder.Services.AddDbContext<Maison>(o => o.UseSqlServer(\"Server=localhost;Database=Maison\"));' 'builder.Build().Run();'", "(", "@", ") > /dev/null 2>&1", "python3 -c 'import sqlite3; print(\"Costumes :\", \", \".join(l[1] for l in sqlite3.connect(\"Maison.db\").execute(\"PRAGMA table_info(Costumes)\")) or \"pas de table\")'"], sortie: "Costumes : Id, Nom" },
      indices: [
        "La ligne du dessous bâtit. Il faut quelque chose à bâtir.",
        "Un plan, chez EF Core, s'appelle une <em>migration</em>.",
        "« Ajouter », en anglais, puis le nom du premier plan."
      ],
      reussite: "Un plan, un coup de marteau. La Penderie gémit, se pousse, et une tringle toute neuve apparaît. Vide. Les chiens s'asseyent devant. Par habitude.",
      trouve: "<code>migrations add</code> écrit le plan, <code>database update</code> le bâtit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et la taille ? » dit Ourlet. Personne n'y avait pensé. Le plan <em>Init</em> est déjà bâti, et déjà partagé : on n'y touche plus. On ajoute la propriété dans la classe, et l'on dessine un <em>nouveau</em> plan.",
      demande: "Crée une migration nommée Taille.",
      montre: ["# Costume a maintenant une Taille", "@", "dotnet ef database update"],
      reponses: ["dotnet ef migrations add Taille"],
      faux: [
        { t: "dotnet ef migrations remove", non: "Arracher la page d'hier ? La tringle est déjà clouée. EF Core refuse, et il a raison." },
        { t: "dotnet ef database update Taille", non: "« Bâtis Taille. » Quelle Taille ? Personne n'a dessiné ce plan-là." },
        { t: "dotnet ef add Taille", non: "Ajouter, d'accord. Ajouter <em>quoi</em> ? Il manque un mot, au pluriel." },
        { t: "dotnet migrations add Taille", non: "Il manque l'outil, en deux lettres : c'est lui qui connaît les plans." }
      ],
      preuve: { lang: "bash", dans: ["mkdir maison; cd maison", "page Program.cs 'var builder = WebApplication.CreateBuilder(args);' 'builder.Services.AddDbContext<Maison>(o => o.UseSqlServer(\"Server=localhost;Database=Maison\"));' 'builder.Build().Run();'", "page Modele.cs 'public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; }' 'public class Maison(DbContextOptions<Maison> o) : DbContext(o) { public DbSet<Costume> Costumes => Set<Costume>(); }'", "(dotnet ef migrations add Init; dotnet ef database update) > /dev/null 2>&1", "page Modele.cs 'public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public string Taille { get; set; } = \"\"; }' 'public class Maison(DbContextOptions<Maison> o) : DbContext(o) { public DbSet<Costume> Costumes => Set<Costume>(); }'", "sleep 1", "(", "@", ") > /dev/null 2>&1", "python3 -c 'import sqlite3; print(\"Costumes :\", \", \".join(l[1] for l in sqlite3.connect(\"Maison.db\").execute(\"PRAGMA table_info(Costumes)\")))'"], sortie: "Costumes : Id, Nom, Taille" },
      indices: [
        "La même commande qu'au premier plan, avec un autre nom.",
        "L'outil, puis « migrations », puis « ajouter », en anglais.",
        "<code>dotnet ef … … Taille</code>"
      ],
      reussite: "Deux plans, l'un derrière l'autre. N'importe qui, demain, pourra rebâtir la même armoire, au clou près. C'est tout ce qui a manqué à l'ancien registre."
    }
  ],
  fin: "Le comte contemple la tringle vide comme un piège qu'on vient de poser. « Parfait. Remplissez-la. Je repasserai. » Il tend ses gants vers la lampe, se ravise, et sort. Le vent lui prend son chapeau. Quelqu'un le lui rapporte. Les deux chiens s'asseyent, sans doute pour dire merci.",
  acquis: "Tu sais décrire une table en C#, et la faire évoluer sans rien perdre.",
  suite: "Quarante mille tickets, et pas un rayon. « Les pirates avec les pirates ! » crie Ourlet. Faufil, lui, ne crie pas. Au fond d'une doublure, il vient de trouver une écaille. Rouge. Grande comme la main."
};
