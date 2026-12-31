/* Leçon 4 — « Encore mardi », épisode 4 : les migrations, Up et Down, le journal, les deux commandes.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "Les plans sont datés",
  decor: "mardi-plans",
  decorFin: "mardi-agenda",
  avant: "Les moules de Barbotine portent des dates, et cela l'a étonnée. Puis elle a oublié. Toi, non : il existe une liste de tous les plans du village.",
  debut: "Quatrième mardi. Tu as une idée : une case de plus au registre, une <em>note</em>, pour laisser un mot à quelqu'un d'un matin à l'autre. « Changer le moule ne change pas la base, prévient Barbotine. Il faut un plan. Daté, signé, rangé avec les autres. »",
  but: "Ajoute une case au registre. Et lis les dates.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tu ajoutes une ligne à la classe <code>Invite</code> : <code>public string? Note { get; set; }</code>. EF Core compare le moule d'hier et celui d'aujourd'hui, et il écrit la différence, en C#, dans un nouveau plan.",
      demande: "Que fait ce plan, quand on l'applique ?",
      montre: ["protected override void Up(MigrationBuilder migrationBuilder)", "{", "    @", "}"],
      choix: [
        { t: "migrationBuilder.CreateTable(name: \"Note\", columns: t => new { Id = t.Column<int>() });", non: "Une table entière, pour un petit mot ? C'est une case de plus dans une table qui existe déjà." },
        { t: "migrationBuilder.DropColumn(name: \"Note\", table: \"Invites\");", non: "Celle-là <em>enlève</em> la case. On ne l'a pas encore posée." },
        { t: "migrationBuilder.AddColumn<string>(name: \"Note\", table: \"Invites\", nullable: true);", oui: true }
      ],
      preuve: { lang: "dotnet", sortie: "Invites : Id, Nom, Note", dans: ["// Laveille.cs", "using Microsoft.EntityFrameworkCore.Infrastructure;", "using Microsoft.EntityFrameworkCore.Migrations;", "public class Laveille : DbContext { protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "[DbContext(typeof(Laveille)), Migration(\"20150301080000_Creation\")]", "public class Creation : Migration { protected override void Up(MigrationBuilder b) => b.CreateTable(\"Invites\", t => new { Id = t.Column<int>(), Nom = t.Column<string>() }, constraints: t => t.PrimaryKey(\"PK_Invites\", x => x.Id)); }", "[DbContext(typeof(Laveille)), Migration(\"20260619070000_AjoutNote\")]", "public class AjoutNote : Migration", "{", "@", "}", "// Program.cs", "var jour = new Laveille(); jour.Database.Migrate();", "Console.WriteLine(\"Invites : \" + string.Join(\", \", jour.Database.SqlQueryRaw<string>(\"SELECT name AS Value FROM pragma_table_info('Invites')\")));"] },
      indices: [
        "La table des invités existe déjà. Il lui manque une colonne.",
        "<code>Create</code> crée une table, <code>Drop</code> supprime. Et ajouter ?",
        "« Ajouter une colonne », en anglais."
      ],
      reussite: "Une case de plus, vide pour tout le monde. Barbotine relit le plan, le doigt dessous. « On relit <em>toujours</em>. Ça a l'air sage, un plan. Et un matin, on n'a plus de cuisine. »",
      trouve: "<code>Up()</code> dit ce qu'il faut faire pour appliquer le plan."
    },
    {
      type: "toucher", code: true,
      recit: "« Et si l'on s'est trompé ? » demande Tison, qui se trompe souvent. Chaque plan sait aussi se défaire. On redescend, et l'on doit se retrouver exactement là où l'on était.",
      demande: "Que fait le même plan, quand on l'annule ?",
      montre: ["protected override void Down(MigrationBuilder migrationBuilder)", "{", "    @", "}"],
      choix: [
        { t: "migrationBuilder.DropTable(name: \"Invites\");", non: "Trois cent douze invités à la poubelle, pour une case de trop ?" },
        { t: "migrationBuilder.DropColumn(name: \"Note\", table: \"Invites\");", oui: true },
        { t: "migrationBuilder.AddColumn<string>(name: \"Note\", table: \"Invites\", nullable: true);", non: "Ça, c'est monter une deuxième fois. On veut redescendre." }
      ],
      preuve: { lang: "dotnet", sortie: "avec : Id, Nom, Note\nsans : Id, Nom", dans: ["// Laveille.cs", "using Microsoft.EntityFrameworkCore.Infrastructure;", "using Microsoft.EntityFrameworkCore.Migrations;", "public class Laveille : DbContext { protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "[DbContext(typeof(Laveille)), Migration(\"20150301080000_Creation\")]", "public class Creation : Migration { protected override void Up(MigrationBuilder b) => b.CreateTable(\"Invites\", t => new { Id = t.Column<int>(), Nom = t.Column<string>() }, constraints: t => t.PrimaryKey(\"PK_Invites\", x => x.Id)); protected override void BuildTargetModel(ModelBuilder m) => m.Entity(\"Invite\", e => { e.Property<int>(\"Id\"); e.Property<string>(\"Nom\"); e.HasKey(\"Id\"); e.ToTable(\"Invites\"); }); }", "[DbContext(typeof(Laveille)), Migration(\"20260619070000_AjoutNote\")]", "public class AjoutNote : Migration", "{", "protected override void Up(MigrationBuilder b) => b.Sql(\"ALTER TABLE Invites ADD Note TEXT\");", "@", "}", "// Program.cs", "var jour = new Laveille();", "string Cases() => string.Join(\", \", jour.Database.SqlQueryRaw<string>(\"SELECT name AS Value FROM pragma_table_info('Invites')\"));", "jour.Database.Migrate(); Console.WriteLine(\"avec : \" + Cases());", "jour.Database.Migrate(\"20150301080000_Creation\"); Console.WriteLine(\"sans : \" + Cases());"] },
      indices: [
        "Défaire, c'est faire le contraire. Pas davantage.",
        "On a ajouté une colonne. Que faut-il enlever ?",
        "Une colonne, pas la table."
      ],
      reussite: "On monte, on redescend, et le registre est comme avant. Barbotine approuve. « Ma mère disait : un plan qu'on ne sait pas défaire, c'est un trou. » Tison regarde le gâteau effondré d'un air pensif.",
      trouve: "<code>Down()</code> défait exactement ce que <code>Up()</code> a fait."
    },
    {
      type: "ecrire",
      recit: "Chaque plan appliqué est inscrit dans un journal, la table <code>__EFMigrationsHistory</code>. Avant d'ajouter le tien, tu l'ouvres. Trois noms. Chacun commence par une date : l'année, le mois, le jour, l'heure.",
      demande: "De quand date le dernier plan ? Écris le jour, le mois et l'année.",
      montre: ["20150301080000_Creation", "20150412093000_AjoutChaises", "20150615183000_AjoutPromesses"],
      reponses: ["15 juin 2015", "le 15 juin 2015", "15/06/2015", "15/6/2015", "2015-06-15"],
      faux: [
        { t: "15 juin", non: "Et l'année ? Regarde bien l'année." },
        { t: "12 avril 2015", non: "C'est l'avant-dernier. Descends d'une ligne." },
        { t: "6 mai 2015", non: "D'abord l'année, puis le mois, puis le jour. Deux chiffres pour chacun des deux derniers." }
      ],
      preuve: { lang: "bash", avant: ["mkdir village; cd village", "page Laveille.cs 'using Microsoft.EntityFrameworkCore.Infrastructure; using Microsoft.EntityFrameworkCore.Migrations;' 'public class Laveille(DbContextOptions<Laveille> o) : DbContext(o) { }' '[DbContext(typeof(Laveille)), Migration(\"20150301080000_Creation\")] public class Creation : Migration { protected override void Up(MigrationBuilder b) { } }' '[DbContext(typeof(Laveille)), Migration(\"20150412093000_AjoutChaises\")] public class AjoutChaises : Migration { protected override void Up(MigrationBuilder b) { } }' '[DbContext(typeof(Laveille)), Migration(\"20150615183000_AjoutPromesses\")] public class AjoutPromesses : Migration { protected override void Up(MigrationBuilder b) { } }'", "page Program.cs 'var builder = WebApplication.CreateBuilder(args);' 'builder.Services.AddDbContext<Laveille>(o => o.UseSqlServer(\"Server=grand-feu;Database=LundiSoir\"));' 'builder.Build().Run();'", "dotnet ef database update > /dev/null"], ecran: ["python3 -c 'import sqlite3; [print(l[0]) for l in sqlite3.connect(\"LundiSoir.db\").execute(\"SELECT MigrationId FROM __EFMigrationsHistory\")]'"] },
      indices: [
        "Le dernier de la liste.",
        "Quatre chiffres pour l'année, puis deux, puis deux.",
        "Le mois numéro six, c'est juin."
      ],
      reussite: "Le 15 juin 2015. Un lundi. « Eh bien, c'était hier », dit Barbotine, et elle hausse les épaules. Tison sort son agenda à couronne. Il compte sur ses griffes. Il n'a pas assez de griffes.",
      trouve: "Chaque migration est datée. <code>__EFMigrationsHistory</code> retient celles qui sont passées."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu refermes le journal sans un mot. D'abord, la case. Un plan ne passe pas par la grande fournée : il s'applique tout de suite, et il reste. On l'écrit, puis on l'applique.",
      demande: "En deux commandes : crée la migration <code>AjoutNote</code>, puis mets la base à jour.",
      montre: ["# dans le dossier du projet", "@"],
      reponses: ["dotnet ef migrations add AjoutNote\ndotnet ef database update"],
      faux: [
        { t: "dotnet ef migrations add AjoutNote", non: "Le plan est écrit, et bien rangé. Personne ne l'a encore appliqué." },
        { t: "dotnet ef database update", non: "Mettre à jour avec quoi ? Le plan n'est pas écrit." },
        { t: "dotnet ef migrations add AjoutNote\ndotnet ef database add", non: "La base existe déjà : on ne l'ajoute pas, on la met à jour." },
        { t: "dotnet ef migration add AjoutNote\ndotnet ef database update", non: "Au pluriel : l'outil range <em>toutes</em> les migrations sous ce mot." }
      ],
      preuve: { lang: "bash", affiche: true, sortie: "Invites : Id, Nom, Note", dans: ["mkdir village; cd village", "page Laveille.cs 'public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public string? Note { get; set; } }' 'public class Laveille(DbContextOptions<Laveille> o) : DbContext(o) { public DbSet<Invite> Invites => Set<Invite>(); }'", "page Program.cs 'var builder = WebApplication.CreateBuilder(args);' 'builder.Services.AddDbContext<Laveille>(o => o.UseSqlServer(\"Server=grand-feu;Database=LundiSoir\"));' 'builder.Build().Run();'", "(", "@", ") > /dev/null", "python3 -c 'import sqlite3; print(\"Invites :\", \", \".join(l[1] for l in sqlite3.connect(\"LundiSoir.db\").execute(\"PRAGMA table_info(Invites)\")) or \"pas de table\")'"] },
      indices: [
        "L'outil s'appelle <code>dotnet ef</code>.",
        "Pour écrire le plan : <code>migrations</code>, puis « ajouter », puis son nom.",
        "Pour l'appliquer, on parle de la base : <code>database</code>, puis « mettre à jour »."
      ],
      reussite: "La case existe. Elle est vide. Et demain matin, elle existera encore : c'est la première chose, à Laveille, qui passera la nuit. Tison, lui, n'a pas bougé. Il fixe son agenda."
    }
  ],
  fin: "« Le 15 juin 2015, dit-il d'une toute petite voix. Chez nous, on est en 2026. » Onze ans. Plus de quatre mille mardis. Vous vous retournez, tous les deux. Colombine souffle sur sa tasse, assise sur le mur, les pieds dans le vide. « Demain, j'ai huit ans », dit-elle.",
  acquis: "Tu sais faire évoluer une base : un plan daté, qu'on écrit, qu'on applique, et qu'on sait défaire.",
  suite: "Elle a eu sept ans plus de quatre mille fois. Cet après-midi, elle fabrique un oiseau-sifflet, en terre, avec un trou de travers. « Il sera cuit cette nuit ! » dit-elle. Il ne sera pas cuit cette nuit. À moins que…"
};
