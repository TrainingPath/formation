/* Leçon 9 — « L'habit fait le dragon », épisode 9 : les rôles en constantes, le semis idempotent, l'empreinte, AddToRoleAsync.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "Trois badges",
  decor: "habit-mouton",
  decorFin: "habit-badge",
  avant: "Le comte de Revers a essayé de faire tomber l'application, pour qu'elle bavarde. Elle est tombée sans un mot. Il veut maintenant une clé.",
  debut: "Mardi. Tison est un mouton. Désormais, pour louer, il faut un compte. Toute la ville défile : une adresse, un mot de passe, un badge. <em>Client</em>, pour les clients. <em>Vendeur</em>, pour Ourlet et Faufil. <em>Administrateur</em>, pour toi. Le comte passe le dernier. « Le grand badge, je vous prie. »",
  but: "Donner à chacun un compte, une empreinte, et le bon badge.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Hier soir, Tison a écrit les badges à la main. Sur celui d'Ourlet, il a mis <em>Vendeure</em>. Ourlet n'a plus pu entrer dans son atelier. Personne n'a compris pourquoi. Il a dormi dans la fontaine.",
      demande: "Quelle écriture ne laisse passer aucune faute de frappe ?",
      montre: ["// dans la classe Roles :", "// public const string Vendeur = \"Vendeur\";", "await userManager.AddToRoleAsync(ourlet, @);"],
      choix: [
        { t: "\"Vendeure\"", non: "Une lettre de trop, et rien ne le dit. On ne s'en aperçoit que devant la porte fermée." },
        { t: "Roles.Vendeur", oui: true },
        { t: "Vendeur", non: "Le mot est rangé dans une boîte. Dis laquelle." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class AppDbContext : IdentityDbContext<IdentityUser> { public AppDbContext(DbContextOptions<AppDbContext> o) : base(o) { } }", "public static class Roles { public const string Client = \"Client\"; public const string Vendeur = \"Vendeur\"; public const string Administrateur = \"Administrateur\"; }", "// services", "builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlServer(\"Server=localhost;Database=Maison\").Ecouter());", "builder.Services.AddIdentityCore<IdentityUser>(o => o.Password.RequiredLength = 8).AddRoles<IdentityRole>().AddEntityFrameworkStores<AppDbContext>();", "// console", "await Preparer();", "var userManager = Service<UserManager<IdentityUser>>(); var ourlet = await Inscrire(userManager, \"ourlet@maison.cf\");", "@", "Console.WriteLine(string.Join(\", \", await userManager.GetRolesAsync(ourlet)));", "async Task Preparer() { Service<AppDbContext>().Database.EnsureCreated(); var m = Service<RoleManager<IdentityRole>>(); foreach (var r in new[] { Roles.Client, Roles.Vendeur, Roles.Administrateur }) await m.CreateAsync(new IdentityRole(r)); }", "async Task<IdentityUser> Inscrire(UserManager<IdentityUser> m, string adresse) { var u = new IdentityUser { UserName = adresse, Email = adresse }; await m.CreateAsync(u, \"Marelle-1900\"); return u; }"], sortie: "Vendeur" },
      indices: [
        "Un mot entre guillemets, l'ordinateur ne le relit pas.",
        "Un nom, si : une faute, et rien ne se compile.",
        "La boîte, un point, le badge."
      ],
      reussite: "Une faute dans <code>Roles.Vendeur</code>, et le programme refuse de se construire. Il ronchonne tout de suite, plutôt que de nuit, devant une porte. Ourlet sèche près du poêle.",
      trouve: "Un nom de rôle s'écrit une seule fois, dans une constante."
    },
    {
      type: "toucher",
      recit: "Au démarrage, l'application pend trois badges au mur. Or Tison l'a démarrée trois fois : une pour voir, une par erreur, et une « parce que c'est joli quand ça clignote ».",
      demande: "Combien de badges au mur ?",
      montre: ["foreach (var r in new[] { Roles.Client, Roles.Vendeur,", "                          Roles.Administrateur })", "    if (!await roleManager.RoleExistsAsync(r))", "        await roleManager.CreateAsync(new IdentityRole(r));"],
      choix: [
        { t: "Neuf badges", non: "Il faudrait qu'elle ne regarde pas le mur. Elle regarde. Relis le <code>if</code>." },
        { t: "Trois badges", oui: true },
        { t: "Zéro badge", non: "Le <code>!</code> veut dire « non » : s'il n'existe <em>pas</em>, on le crée. Le premier jour, le mur est nu." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class AppDbContext : IdentityDbContext<IdentityUser> { public AppDbContext(DbContextOptions<AppDbContext> o) : base(o) { } }", "public static class Roles { public const string Client = \"Client\"; public const string Vendeur = \"Vendeur\"; public const string Administrateur = \"Administrateur\"; }", "// services", "builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlServer(\"Server=localhost;Database=Maison\").Ecouter());", "builder.Services.AddIdentityCore<IdentityUser>(o => o.Password.RequiredLength = 8).AddRoles<IdentityRole>().AddEntityFrameworkStores<AppDbContext>();", "// console", "Service<AppDbContext>().Database.EnsureCreated();", "for (int demarrage = 1; demarrage <= 3; demarrage++) { var roleManager = Service<RoleManager<IdentityRole>>();", "@", "}", "Console.WriteLine(Service<RoleManager<IdentityRole>>().Roles.Count() switch { 0 => \"Zéro badge\", 3 => \"Trois badges\", 9 => \"Neuf badges\", _ => \"?\" });"] },
      indices: [
        "Avant de pendre un badge, elle regarde s'il y est déjà.",
        "Au deuxième démarrage, <code>RoleExistsAsync</code> répond « oui ».",
        "Une fois ou dix fois : le mur est le même."
      ],
      reussite: "Trois. Une fois, dix fois, le résultat est le même. On dit « idempotent ». Tison trouve le mot si beau qu'il le brode sur sa laine. Il manque de place : <em>idempo</em>.",
      trouve: "Idempotent : on le refait dix fois, le résultat ne change pas."
    },
    {
      type: "toucher",
      recit: "Le comte n'attend pas son tour. Il a payé un plombier pour photographier la base. Il déplie l'image. Colonne <code>PasswordHash</code>, ligne de l'institutrice. Son mot de passe est <em>Marelle-1900</em>.",
      demande: "Que lit-il, au début de la ligne ?",
      montre: ["await userManager.CreateAsync(percale, \"Marelle-1900\");", "Photographier(percale.PasswordHash);"],
      choix: [
        { t: "Marelle-1900", non: "S'il pouvait lire ça, n'importe quel plombier serait institutrice." },
        { t: "••••••••••••", non: "Les petits points, c'est l'écran qui les dessine, quand on tape. La base, elle, garde autre chose." },
        { t: "AQAAAAIAAYagAAAAE…", oui: true }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class AppDbContext : IdentityDbContext<IdentityUser> { public AppDbContext(DbContextOptions<AppDbContext> o) : base(o) { } }", "public static class Roles { public const string Client = \"Client\"; public const string Vendeur = \"Vendeur\"; public const string Administrateur = \"Administrateur\"; }", "// services", "builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlServer(\"Server=localhost;Database=Maison\").Ecouter());", "builder.Services.AddIdentityCore<IdentityUser>(o => o.Password.RequiredLength = 8).AddRoles<IdentityRole>().AddEntityFrameworkStores<AppDbContext>();", "// console", "await Preparer();", "var userManager = Service<UserManager<IdentityUser>>(); var percale = new IdentityUser { UserName = \"percale@maison.cf\", Email = \"percale@maison.cf\" };", "@", "void Photographier(string? ligne) => Console.WriteLine(ligne![..17] + \"…\");", "async Task Preparer() { Service<AppDbContext>().Database.EnsureCreated(); var m = Service<RoleManager<IdentityRole>>(); foreach (var r in new[] { Roles.Client, Roles.Vendeur, Roles.Administrateur }) await m.CreateAsync(new IdentityRole(r)); }", "async Task<IdentityUser> Inscrire(UserManager<IdentityUser> m, string adresse) { var u = new IdentityUser { UserName = adresse, Email = adresse }; await m.CreateAsync(u, \"Marelle-1900\"); return u; }"] },
      indices: [
        "Identity ne garde <em>jamais</em> le mot de passe.",
        "Il le passe au mixeur, et garde ce qui en sort.",
        "Cela ne ressemble plus à rien, et cela ne se remonte pas."
      ],
      reussite: "Quatre-vingt-quatre signes de purée. Le comte la regarde à l'endroit, à l'envers, à la loupe. On ne refait pas une institutrice à partir d'une purée.",
      trouve: "On garde une empreinte du mot de passe. Jamais le mot de passe."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Son compte est créé, le mot de passe est en purée. Reste le badge. « Administrateur », répète-t-il, sans hausser la voix. Tout nouveau compte reçoit le même, qu'on soit comte ou ramoneur.",
      demande: "Donne à <code>user</code> le rôle Client.",
      montre: ["var res = await userManager.CreateAsync(user, dto.MotDePasse);", "if (res.Succeeded)", "    @"],
      reponses: ["await userManager.AddToRoleAsync(user, Roles.Client);"],
      faux: [
        { t: "await userManager.AddToRoleAsync(user, Roles.Administrateur);", non: "Il l'a demandé très poliment. C'est non quand même." },
        { t: "user.Role = Roles.Client;", non: "Il n'a pas de poche à ce nom. C'est <code>userManager</code> qui remet les badges." },
        { t: "await userManager.AddToRoleAsync(Roles.Client, user);", non: "Tu donnes le comte au badge. C'est l'inverse." },
        { t: "userManager.AddToRoleAsync(user, Client);", non: "Le badge est dans sa boîte, <code>Roles</code>. Et il faut <em>attendre</em> qu'il soit remis." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class AppDbContext : IdentityDbContext<IdentityUser> { public AppDbContext(DbContextOptions<AppDbContext> o) : base(o) { } }", "public static class Roles { public const string Client = \"Client\"; public const string Vendeur = \"Vendeur\"; public const string Administrateur = \"Administrateur\"; }", "// services", "builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlServer(\"Server=localhost;Database=Maison\").Ecouter());", "builder.Services.AddIdentityCore<IdentityUser>(o => o.Password.RequiredLength = 8).AddRoles<IdentityRole>().AddEntityFrameworkStores<AppDbContext>();", "// console", "await Preparer();", "var userManager = Service<UserManager<IdentityUser>>(); var dto = new { Email = \"revers@chasse.cf\", MotDePasse = \"Pas-1-pli\" }; var user = new IdentityUser { UserName = dto.Email, Email = dto.Email };", "@", "Console.WriteLine(string.Join(\", \", await userManager.GetRolesAsync(user)));", "async Task Preparer() { Service<AppDbContext>().Database.EnsureCreated(); var m = Service<RoleManager<IdentityRole>>(); foreach (var r in new[] { Roles.Client, Roles.Vendeur, Roles.Administrateur }) await m.CreateAsync(new IdentityRole(r)); }", "async Task<IdentityUser> Inscrire(UserManager<IdentityUser> m, string adresse) { var u = new IdentityUser { UserName = adresse, Email = adresse }; await m.CreateAsync(u, \"Marelle-1900\"); return u; }"], sortie: "Client" },
      indices: [
        "Attends, puis demande à <code>userManager</code>.",
        "« Ajoute au rôle », en anglais : à <em>qui</em>, puis <em>lequel</em>.",
        "<code>await userManager.AddToRole…(…, Roles.…);</code>"
      ],
      reussite: "Le comte prend le badge entre deux doigts. <em>Client.</em> Il le retourne, comme si le reste était écrit derrière. Tison bêle. Ce n'était pas prévu, c'est venu tout seul."
    }
  ],
  fin: "« Pince ! Monseigneur ! On rentre. » Les chiens ne bougent pas : ils sont assis devant M. Nankin, l'allumeur de réverbères, qui s'inscrit. « Excusez-les », dit le comte, gêné. Il ne reste qu'une dame en gris. « Votre nom ? — Oh… ce que vous voudrez », dit quelqu'un, en souriant.",
  acquis: "Tu sais gérer des comptes et des rôles, sans jamais garder un mot de passe.",
  suite: "Mercredi, à l'entrée, on ne redemandera plus le mot de passe à chaque pas. On donnera un jeton. Le comte rapporte déjà le sien. Un peu gratté. Là où il y avait <em>Client</em>, on lit maintenant : <em>Administrateur</em>."
};
