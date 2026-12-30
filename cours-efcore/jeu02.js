/* Leçon 2 — « Encore mardi », épisode 2 : le DbContext, la chaîne de connexion, LogTo.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "Le même coq",
  decor: "mardi-coq",
  decorFin: "mardi-four",
  avant: "Cette nuit, la grande fournée a explosé. Ce matin, tout recommence, mot pour mot. Personne ne s'en souvient, sauf Tison et toi.",
  debut: "« Bonjour ! Vous venez pour le mariage ? » Le même coq s'étrangle sur la même note. Colombine, de la terre sur le nez : « Demain, j'ai huit ans ! » Barbotine : « Ce soir, c'est ma première grande fournée ! » Tison contemple le gâteau, intact. « On n'est pas obligés de partir tout de suite », dit-il.",
  but: "Ouvre le registre, et écoute ce qui se passe à minuit.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Chaque matin, Barbotine ouvre le registre. Chaque soir, elle le referme. Entre les deux, elle y travaille : c'est une session. Ce qu'on n'a pas envoyé au four s'efface avec elle.",
      demande: "De quoi hérite le registre du village ?",
      montre: ["public class Laveille : @", "{", "    public DbSet<Invite> Invites { get; set; }", "}"],
      choix: [
        { t: "DbSet<Invite>", non: "Ça, c'est une seule table. Il nous faut le registre entier." },
        { t: "DbContext", oui: true },
        { t: "SqlConnection", non: "Un tuyau vers le four. Il ne connaît ni les tables, ni les objets." }
      ],
      preuve: { lang: "dotnet", sortie: "DbContext", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } }", "@", "// Program.cs", "Console.WriteLine(new Laveille().GetType().BaseType!.Name);"] },
      indices: [
        "Ce n'est pas une table, c'est ce qui les contient toutes.",
        "Le nom commence par <code>Db</code>.",
        "On le traduit par « contexte »."
      ],
      reussite: "« On l'ouvre, on travaille, on le referme, et hop ! » Elle fait le même geste qu'hier, avec la même éclaboussure, sur la même chaussette. Tison s'était écarté d'avance.",
      trouve: "Un <code>DbContext</code> est une session de travail : on l'ouvre, on s'en sert, on le referme."
    },
    {
      type: "ecrire",
      recit: "À chaque ouverture, le registre relit la base. Mais <em>quelle</em> base ? L'adresse est dans <code>appsettings.json</code>, et personne ne l'a regardée depuis longtemps. Barbotine souffle dessus. Un nuage de poussière.",
      demande: "Comment s'appelle la base qu'on rouvre chaque matin ?",
      montre: ["// appsettings.json", "{ \"ConnectionStrings\": {", "    \"Laveille\": \"Server=grand-feu;Database=LundiSoir;Trusted_Connection=True\" } }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args);", "builder.Services.AddDbContext<Laveille>(options =>", "    options.UseSqlServer(builder.Configuration.GetConnectionString(\"Laveille\")));"],
      reponses: ["LundiSoir"],
      faux: [
        { t: "Laveille", non: "C'est le nom de la clé, à gauche des deux-points. Regarde ce qu'il y a derrière." },
        { t: "grand-feu", non: "Ça, c'est le serveur : le four. On cherche la base qui est dedans." },
        { t: "ConnectionStrings", non: "C'est le nom du tiroir. Ouvre-le." }
      ],
      preuve: { lang: "dotnet", sortie: "LundiSoir", dans: ["// Laveille.cs", "public class Laveille(DbContextOptions<Laveille> o) : DbContext(o) { }", "@", "var app = builder.Build();", "app.Run();", "// console", "Console.WriteLine(Service<Laveille>().Database.GetDbConnection().DataSource.Replace(\".db\", \"\"));"] },
      indices: [
        "L'adresse est faite de petits morceaux, séparés par des points-virgules.",
        "Un morceau pour le serveur, un pour la base.",
        "En anglais, une base de données se dit <em>database</em>."
      ],
      reussite: "Lundi soir. Chaque matin, on rouvre le village tel qu'il était <em>lundi soir</em>. Et donc, chaque matin, on est mardi. « C'est normal, dit Barbotine. Mardi n'est pas encore cuit ! »",
      trouve: "La chaîne de connexion dit quel serveur, et quelle base. Celle-ci s'arrête à lundi soir."
    },
    {
      type: "toucher", code: true,
      recit: "Grand-Feu répète toujours à voix basse ce qu'on lui demande. Tu veux savoir combien il y a d'invités. Tison a collé son oreille contre la brique. « Il a marmonné quelque chose », dit-il en se frottant l'oreille.",
      demande: "Quel ordre le four a-t-il reçu ?",
      montre: ["using var jour = new Laveille();", "int combien = jour.Invites.Count();", "string recu = @;      // ce que le four a reçu"],
      choix: [
        { t: "\"SELECT * FROM Invites\"", non: "Il aurait remonté les trois cent douze invités pour les compter sur ses griffes ?" },
        { t: "\"jour.Invites.Count()\"", non: "C'est du C#. Grand-Feu ne comprend que le SQL." },
        { t: "\"SELECT COUNT(*) FROM Invites\"", oui: true }
      ],
      preuve: { lang: "dotnet", sortie: "3 invités, et c'est bien cet ordre-là", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer(\"Server=grand-feu;Database=LundiSoir\").Ecouter(); }", "// Program.cs", "var a = new Laveille(); a.Database.EnsureCreated(); a.AddRange(new Invite(), new Invite(), new Invite()); a.SaveChanges(); Ordres.Clear();", "@", "Console.WriteLine(combien + \" invités, et \" + (recu == Ordres.Single() ? \"c'est bien cet ordre-là\" : \"ce n'est pas cet ordre-là\"));"] },
      indices: [
        "Tu écris en C#, il reçoit autre chose.",
        "C'est la base qui compte, pas ton programme.",
        "En SQL, compter les lignes, c'est une fonction avec une étoile dedans."
      ],
      reussite: "« Il a dit <code>COUNT</code> étoile, confirme Tison. Très poliment. » Tu écris en C#, et c'est du SQL qui arrive au four. Toujours. Voilà une chose qu'on peut <em>écouter</em>.",
      trouve: "EF Core traduit chaque question en SQL. Ce SQL, on peut l'entendre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Cette nuit, tu veux entendre <em>tous</em> les ordres que reçoit le four, sans y laisser une oreille. Il suffit de brancher une ardoise, en même temps que la base. Minuit approche.",
      demande: "Règle <code>options</code> : SQL Server, à l'adresse <code>adresse</code>, puis le journal vers <code>Console.WriteLine</code>, au niveau <code>LogLevel.Information</code>.",
      montre: ["protected override void OnConfiguring(DbContextOptionsBuilder options)", "{", "    @", "}"],
      reponses: ["options.UseSqlServer(adresse).LogTo(Console.WriteLine, LogLevel.Information);", "options.LogTo(Console.WriteLine, LogLevel.Information).UseSqlServer(adresse);", "options.UseSqlServer(adresse);\noptions.LogTo(Console.WriteLine, LogLevel.Information);"],
      faux: [
        { t: "options.UseSqlServer(adresse);", non: "Le registre est branché. L'ardoise, non : tu n'entendras rien." },
        { t: "options.LogTo(Console.WriteLine, LogLevel.Information);", non: "L'ardoise est prête, et aucun four n'est branché. EF Core refuse d'ouvrir." },
        { t: "options.UseSqlServer(\"adresse\").LogTo(Console.WriteLine, LogLevel.Information);", non: "<code>adresse</code> est une variable. Entre guillemets, ce n'est plus qu'un mot." },
        { t: "options.UseSqlServer(adresse).LogTo(Console.WriteLine(), LogLevel.Information);", non: "On ne donne pas un cri, on donne le porte-voix : <code>Console.WriteLine</code>, sans parenthèses." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "l'ardoise entend tout", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } }", "public class Laveille : DbContext", "{", "    const string adresse = \"Server=grand-feu;Database=LundiSoir\";", "    public DbSet<Invite> Invites => Set<Invite>();", "    @", "}", "// Program.cs", "var ecran = Console.Out; var ardoise = new StringWriter(); Console.SetOut(ardoise);", "using var jour = new Laveille(); jour.Database.EnsureCreated(); jour.Invites.Count();", "Console.SetOut(ecran);", "Console.WriteLine(ardoise.ToString().Contains(\"SELECT COUNT(*)\") ? \"l'ardoise entend tout\" : \"l'ardoise est muette\");"] },
      indices: [
        "D'abord la base : <code>options.UseSqlServer(…)</code>, avec l'adresse.",
        "On enchaîne avec un point, puis la méthode qui tient le journal. En anglais, un journal se dit <em>log</em>.",
        "<code>LogTo</code> reçoit deux choses : où écrire, et à partir de quel niveau."
      ],
      reussite: "Chaque ordre s'écrira sur l'ardoise, à côté du four. Minuit. « Ma première grande fournée ! » dit Barbotine, et elle pousse le plateau. Toi, tu ne quittes pas l'ardoise des yeux."
    }
  ],
  fin: "L'ardoise reste vide. Grand-Feu n'a rien reçu, pas un mot. Et pourtant : BOUM. Ce n'est donc pas lui. La fournée a éclaté <em>avant</em> d'entrer dans le four. Dans la lumière blanche, tu as juste le temps de voir ses yeux. Il pleure.",
  acquis: "Tu sais ouvrir un contexte, lire sa chaîne de connexion, et écouter le SQL qu'il envoie.",
  suite: "Le coq. La note. « Bonjour ! Vous venez pour le mariage ? » Encore mardi. Cette fois, tu regardes mieux le monsieur au balai. Il balaie <em>avant</em> le coq. Et au fond de son seau, il y a des miettes qui brillent."
};
