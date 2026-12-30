# leçon 11 : FOR UPDATE, deux clients, un exemplaire
// mysql
// Program.cs
using (var d = new Regate()) { d.Database.EnsureCreated(); d.Vents.Add(new Vent { Nom = "Bise", StockLocation = 1, PrixLocation = 5 }); d.SaveChanges(); }
async Task<string> Louer(string client, long id) { await Task.Yield(); using var _db = new Regate(); await using var tx = await _db.Database.BeginTransactionAsync();
  var vent = await _db.Vents.FromSqlInterpolated($"SELECT * FROM Vents WHERE Id = {id} FOR UPDATE").SingleAsync(); await Task.Delay(300);
  if (vent.StockLocation <= 0) return client + " : trop tard"; vent.StockLocation--; _db.Locations.Add(new Location { ClientId = client, VentId = id }); await _db.SaveChangesAsync(); await tx.CommitAsync(); return client + " : loué"; }
var l = await Task.WhenAll(Louer("Ana", 1), Louer("Bob", 1)); Console.WriteLine(l.Count(x => x.EndsWith("loué")) + " loué, " + l.Count(x => x.EndsWith("tard")) + " trop tard");
using (var d = new Regate()) Console.WriteLine($"{d.Locations.Count()} location, stock {d.Vents.Single().StockLocation}, {d.Database.ProviderName}");
public class Vent { public long Id { get; set; } public string Nom { get; set; } = ""; public int StockLocation { get; set; } public decimal PrixLocation { get; set; } }
public class Location { public long Id { get; set; } public string ClientId { get; set; } = ""; public long VentId { get; set; } }
public class Regate : DbContext { public DbSet<Vent> Vents => Set<Vent>(); public DbSet<Location> Locations => Set<Location>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql("Server=bdd;Database=Regate", null); protected override void OnModelCreating(ModelBuilder b) => b.Entity<Vent>().Property(v => v.PrixLocation).HasPrecision(6, 2); }
===
# la même, sans FOR UPDATE
// mysql
// Program.cs
using (var d = new Regate()) { d.Database.EnsureCreated(); d.Vents.Add(new Vent { Nom = "Bise", StockLocation = 1 }); d.SaveChanges(); }
async Task<string> Louer(string client, long id) { await Task.Yield(); using var _db = new Regate(); await using var tx = await _db.Database.BeginTransactionAsync();
  var vent = await _db.Vents.FromSqlInterpolated($"SELECT * FROM Vents WHERE Id = {id}").SingleAsync(); await Task.Delay(300);
  if (vent.StockLocation <= 0) return client + " : trop tard"; vent.StockLocation--; _db.Locations.Add(new Location { ClientId = client, VentId = id }); await _db.SaveChangesAsync(); await tx.CommitAsync(); return client + " : loué"; }
var l = await Task.WhenAll(Louer("Ana", 1), Louer("Bob", 1)); Console.WriteLine(l.Count(x => x.EndsWith("loué")) + " loué, " + l.Count(x => x.EndsWith("tard")) + " trop tard");
using (var d = new Regate()) Console.WriteLine($"{d.Locations.Count()} location, stock {d.Vents.Single().StockLocation}");
public class Vent { public long Id { get; set; } public string Nom { get; set; } = ""; public int StockLocation { get; set; } }
public class Location { public long Id { get; set; } public string ClientId { get; set; } = ""; public long VentId { get; set; } }
public class Regate : DbContext { public DbSet<Vent> Vents => Set<Vent>(); public DbSet<Location> Locations => Set<Location>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql("Server=bdd;Database=Regate", null); }
===
# leçon 4 : DECIMAL(6,2), un prix trop grand ; une catégorie qui sert encore
// mysql
// Program.cs
using (var d = new Regate()) { d.Database.EnsureCreated(); d.Vents.Add(new Vent { Nom = "Bise", PrixAchat = 9999.99m, Famille = new Famille { Nom = "Froids" } }); d.SaveChanges(); }
foreach (decimal p in new[] { 12.345m, 10000m }) using (var d = new Regate()) try { var v = d.Vents.First(); v.PrixAchat = p; d.SaveChanges(); d.ChangeTracker.Clear(); Console.WriteLine(p + " → " + d.Vents.First().PrixAchat); } catch (DbUpdateException e) { Console.WriteLine(p + " → " + e.InnerException!.Message); }
using (var d = new Regate()) try { d.Familles.Remove(d.Familles.First()); d.SaveChanges(); Console.WriteLine("famille partie"); } catch (Exception e) { Console.WriteLine((e.InnerException ?? e).Message.Split('(')[0]); }
public class Famille { public long Id { get; set; } public string Nom { get; set; } = ""; }
public class Vent { public long Id { get; set; } public string Nom { get; set; } = ""; public decimal PrixAchat { get; set; } public long FamilleId { get; set; } public Famille Famille { get; set; } = null!; }
public class Regate : DbContext { public DbSet<Vent> Vents => Set<Vent>(); public DbSet<Famille> Familles => Set<Famille>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql("Server=bdd;Database=Regate", null); protected override void OnModelCreating(ModelBuilder b) => b.Entity<Vent>(e => { e.Property(v => v.PrixAchat).HasPrecision(6, 2); e.HasOne(v => v.Famille).WithMany().OnDelete(DeleteBehavior.Restrict); }); }
