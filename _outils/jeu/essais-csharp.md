# le vrai SQL Server répond-il ?
// sqlserver
// Program.cs
using var d = new Maison(); d.Database.EnsureCreated(); d.Database.OpenConnection(); using var c = d.Database.GetDbConnection().CreateCommand(); c.CommandText = "SELECT @@VERSION"; Console.WriteLine(((string)c.ExecuteScalar()!).Split('\n')[0]);
public class Truc { public int Id { get; set; } }
public class Maison : DbContext { public DbSet<Truc> Trucs => Set<Truc>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer("Server=x;Database=Version"); }
===
# leçon 12 : le service de la leçon, un seul exemplaire, deux clients en même temps
// sqlserver
// Program.cs
using (var d = new Maison()) { d.Database.EnsureCreated(); d.Jeux.Add(new Jeu { Titre = "Catan", StockLocation = 1 }); d.SaveChanges(); }
var ensemble = new Barrier(2);
async Task<string> Louer(string client) { await Task.Yield(); using var _db = new Maison(); using var tx = await _db.Database.BeginTransactionAsync(); var jeu = await _db.Jeux.FindAsync(1) ?? throw new Exception("introuvable");
  if (jeu.StockLocation <= 0) return client + " : plus de stock"; ensemble.SignalAndWait(5000);
  _db.Locations.Add(new Location { ClientId = client, JeuId = 1 }); jeu.StockLocation--; await _db.SaveChangesAsync(); await tx.CommitAsync(); return client + " : loué"; }
var a = Task.Run(() => Louer("Ana")); var b = Task.Run(() => Louer("Bob"));
foreach (var t in new[] { a, b }) try { Console.WriteLine(await t); } catch (Exception e) { Console.WriteLine(e.GetType().Name + " " + (e.InnerException?.Message ?? e.Message)); }
using (var d = new Maison()) Console.WriteLine($"{d.Locations.Count()} locations, stock {d.Jeux.Single().StockLocation}");
public class Jeu { public int Id { get; set; } public string Titre { get; set; } = ""; public int StockLocation { get; set; } }
public class Location { public int Id { get; set; } public string ClientId { get; set; } = ""; public int JeuId { get; set; } }
public class Maison : DbContext { public DbSet<Jeu> Jeux => Set<Jeu>(); public DbSet<Location> Locations => Set<Location>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer("Server=x;Database=Ludo"); }
