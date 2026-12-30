/* Leçon 10 — « Encore mardi », épisode 10 : la relation N-N, la table de jointure, le lien qui porte une donnée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "Garçon d'honneur",
  decor: "mardi-tableau",
  decorFin: "mardi-clic",
  avant: "Quarante lettres attendent Céladon, et personne ne le lui a dit. Il aime quelqu'un, et il ne le lui a pas dit non plus.",
  debut: "Sur la place, un grand tableau : qui fait quoi, demain. Une personne peut avoir plusieurs rôles ; un rôle, plusieurs personnes. Tison le lit de haut en bas. Puis de bas en haut. Il n'y est pas. « Un oubli ? dit une voix très douce. Comme c'est dommage. » C'est le monsieur au balai.",
  but: "Trouve à Tison une place sur le tableau.",
  etapes: [
    {
      type: "ecrire",
      recit: "Dans les classes, chacun tient une liste de l'autre : l'invité, ses rôles ; le rôle, ses invités. Aucune clé étrangère nulle part. « Et pourtant, cela tient », dit Demain. Il a l'air de savoir où.",
      demande: "Combien de tables EF Core crée-t-il dans la base ?",
      montre: ["public class Invite", "{", "    public int Id { get; set; }", "    public List<Role> Roles { get; set; } = new();", "}", "", "public class Role", "{", "    public int Id { get; set; }", "    public List<Invite> Invites { get; set; } = new();", "}"],
      reponses: ["3", "trois"],
      faux: [
        { t: "2", non: "Deux classes, oui. Et les liens, où les range-t-on ? Une case ne contient qu'une seule valeur." },
        { t: "1", non: "Des gens et des rôles dans la même table ? Barbotine s'évanouit." },
        { t: "4", non: "Une seule table suffit pour les liens : chaque ligne en porte les deux bouts." }
      ],
      preuve: { lang: "dotnet", sortie: "3", dans: ["// Laveille.cs", "@", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); public DbSet<Role> Roles => Set<Role>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "Console.WriteLine(jour.Database.SqlQueryRaw<int>(\"SELECT COUNT(*) AS Value FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite%'\").Single());"] },
      indices: [
        "Une table par classe, pour commencer.",
        "Dans une case, on ne peut pas mettre une liste. Il faut noter les liens ailleurs.",
        "Souviens-toi de la table du milieu, en SQL."
      ],
      reussite: "Les invités, les rôles, et, au milieu, une petite table que personne n'a écrite. Elle ne contient que des liens. « C'est toujours là que tout se joue », dit Demain, aimablement.",
      trouve: "Deux collections face à face : EF Core crée lui-même la table de jointure."
    },
    {
      type: "toucher", code: true,
      recit: "Sur le tableau, Demain note aussi <em>depuis quand</em>. L'oncle Grès est boulanger depuis trente ans, et témoin depuis avril. Il faut une date de plus. Mais elle n'est ni à lui, ni au rôle.",
      demande: "Dans quelle classe la ranges-tu ?",
      montre: ["public partial class @", "{", "    public DateTime Depuis { get; set; }", "}"],
      choix: [
        { t: "Invite", non: "Une seule date pour l'oncle Grès, et il a deux rôles. Boulanger depuis avril ?" },
        { t: "InviteRole", oui: true },
        { t: "Role", non: "Tous les témoins auraient commencé le même jour." }
      ],
      preuve: { lang: "dotnet", sortie: "boulanger depuis 1985\ntémoin depuis 2015", dans: ["// Laveille.cs", "public partial class Invite { public int Id { get; set; } public List<Role> Roles { get; set; } = new(); }", "public partial class Role { public int Id { get; set; } public string Nom { get; set; } = \"\"; public List<Invite> Invites { get; set; } = new(); }", "public partial class InviteRole { public int InviteId { get; set; } public Invite Invite { get; set; } = null!; public int RoleId { get; set; } public Role Role { get; set; } = null!; }", "@", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); public DbSet<InviteRole> Liens => Set<InviteRole>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\");", "protected override void OnModelCreating(ModelBuilder m) => m.Entity<Invite>().HasMany(i => i.Roles).WithMany(r => r.Invites).UsingEntity<InviteRole>(j => j.HasOne(l => l.Role).WithMany(), j => j.HasOne(l => l.Invite).WithMany(), j => j.HasKey(l => new { l.InviteId, l.RoleId })); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "var gres = new Invite();", "jour.Liens.AddRange(new InviteRole { Invite = gres, Role = new Role { Nom = \"boulanger\" }, Depuis = new DateTime(1985, 3, 1) }, new InviteRole { Invite = gres, Role = new Role { Nom = \"témoin\" }, Depuis = new DateTime(2015, 4, 12) }); jour.SaveChanges();", "foreach (var l in new Laveille().Liens.Include(l => l.Role).OrderBy(l => l.Depuis)) Console.WriteLine($\"{l.Role.Nom} depuis {l.Depuis.Year}\");"] },
      indices: [
        "Deux rôles, deux dates différentes, une seule personne.",
        "Dix témoins, dix dates différentes, un seul rôle.",
        "Elle appartient donc à ce qui relie les deux."
      ],
      reussite: "« La date appartient au <em>lien</em> », dis-tu. Demain te regarde un peu plus longtemps que d'habitude. « Vous apprenez vite, dit-il. Depuis quand êtes-vous ici, déjà ? »",
      trouve: "Un lien qui porte une donnée devient une vraie classe : l'entité de jointure."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On nomme l'oncle Grès témoin une deuxième fois, pour les vœux. Mauvaise idée : il pleure aux mariages, et ça mouille le pain. On le raye aussitôt. Sur le tableau, il y a cinq rôles en tout.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["gres.Roles.Add(voeux);", "jour.SaveChanges();", "gres.Roles.Remove(voeux);        // il pleure déjà", "jour.SaveChanges();", "Console.WriteLine(jour.Roles.Count());"],
      reponses: ["5"],
      faux: [
        { t: "4", non: "Le rôle n'a pas disparu. On n'a coupé que le fil entre lui et l'oncle Grès." },
        { t: "6", non: "On n'a jamais créé de rôle : seulement un lien, puis plus de lien." },
        { t: "0", non: "Les autres rôles n'ont rien demandé à personne." }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } public List<Role> Roles { get; set; } = new(); }", "public class Role { public int Id { get; set; } public string Nom { get; set; } = \"\"; public List<Invite> Invites { get; set; } = new(); }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); public DbSet<Role> Roles => Set<Role>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.AddRange(new Invite(), new Role { Nom = \"témoin\" }, new Role { Nom = \"boulanger\" }, new Role { Nom = \"vœux\" }, new Role { Nom = \"musique\" }, new Role { Nom = \"garçon d'honneur\" }); avant.SaveChanges();", "using var jour = new Laveille(); var gres = jour.Invites.First(); var voeux = jour.Roles.First(r => r.Nom == \"vœux\");", "@"] },
      indices: [
        "Qu'enlève-t-on, à la troisième ligne ? Le rôle, ou le rôle <em>de l'oncle Grès</em> ?",
        "La ligne qui disparaît est dans la table du milieu.",
        "Combien de rôles y avait-il au départ ?"
      ],
      reussite: "Le compte est bon. On a coupé un fil, rien de plus. Le rôle est intact, l'oncle Grès aussi, un peu humide. Demain te tend la craie. « Et pour votre ami, si l'on… ? »",
      trouve: "<code>Remove</code> sur la collection n'efface que le lien. Les deux bouts survivent."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Garçon d'honneur, dit Demain. Il porte les alliances. Cela lui irait si bien. Il suffit de l'inscrire. » Tison ne respire plus. Il te regarde. Il a l'air tout petit, et déjà fier. Tu prends la craie.",
      demande: "En deux lignes : ajoute <code>tison</code> aux <code>Invites</code> du rôle <code>honneur</code>, puis enregistre.",
      montre: ["var honneur = jour.Roles.First(r => r.Nom == \"garçon d'honneur\");", "var tison = new Invite { Nom = \"Tison\" };", "@"],
      reponses: ["honneur.Invites.Add(tison);\njour.SaveChanges();"],
      faux: [
        { t: "honneur.Invites.Add(tison);", non: "Il est inscrit à la craie. À la première pluie, plus de Tison." },
        { t: "tison.Roles.Add(honneur);\njour.SaveChanges();", non: "Il s'est inscrit tout seul, dans son coin : le registre ne connaît pas encore ce Tison. Passe par le rôle, que le registre connaît." },
        { t: "honneur.Invites = tison;\njour.SaveChanges();", non: "On n'échange pas toute la liste contre un dragon. On l'y <em>ajoute</em>." },
        { t: "honneur.Add(tison);\njour.SaveChanges();", non: "On n'ajoute pas quelqu'un à un rôle, mais à la <em>liste</em> de ses invités." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "garçon d'honneur : Tison", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public List<Role> Roles { get; set; } = new(); }", "public class Role { public int Id { get; set; } public string Nom { get; set; } = \"\"; public List<Invite> Invites { get; set; } = new(); }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); public DbSet<Role> Roles => Set<Role>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.AddRange(new Role { Nom = \"témoin\" }, new Role { Nom = \"garçon d'honneur\" }); avant.SaveChanges();", "using var jour = new Laveille();", "@", "foreach (var i in new Laveille().Invites.Include(i => i.Roles)) Console.WriteLine($\"{string.Join(\", \", i.Roles.Select(r => r.Nom))} : {i.Nom}\");"] },
      indices: [
        "Le rôle tient une liste. On y ajoute quelqu'un, comme dans n'importe quelle liste.",
        "La liste du rôle s'appelle <code>Invites</code>.",
        "Et pour que ce soit officiel, il faut envoyer."
      ],
      reussite: "C'est <em>officiel</em>. Une rosette, un coussin, deux alliances, et Tison qui a pris quatre centimètres. Sur son perchoir, la chouette tourne la tête. Elle le regarde. Pour la première fois. <em>Clic.</em>"
    }
  ],
  fin: "Ce soir-là, il s'endort avant minuit, le coussin dans les bras. BOUM. Le blanc. Le coq. Tu te retournes en riant : « Tu as entendu ? Toujours la même note ! » Tison te regarde. Il s'incline, très poliment. « Bonjour ! dit-il. Vous venez pour le mariage ? »",
  acquis: "Tu sais relier plusieurs à plusieurs, et ce que retient la petite table du milieu.",
  suite: "Il ne sait pas qui tu es. Il ne se souvient ni du gâteau, ni de l'oiseau, ni des larmes de Colombine. Qui est au registre recommence avec le registre. Au bout de la place, le monsieur au balai sifflote."
};
