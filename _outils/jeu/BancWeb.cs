/* Le banc d'ASP.NET Core et d'EF Core : chaque programme des jeux est compilé, puis servi pour de vrai par Kestrel, avec une vraie base SQLite.
   Reçoit, en JSON, [[texte, entrée, options], …]. Rend, en JSON, { sortie, arret } : arret est ce qui l'a empêché de finir, « sans fin », ou rien.

   Une ligne « // Services/Magasin.cs » (ou .json, .cshtml…) ouvre un fichier du projet ; « // env NOM=valeur » pose une variable d'environnement.
   Sans Program.cs, on reçoit le plus simple : « // services » et « // app » y ajoutent leurs lignes. « // console » referme : ce qui suit est joué
   une fois le serveur ouvert, et dispose de Visiter("GET /api/x", "POST /api/x {…}"), qui écrit le code et la réponse, Lire(…), la réponse seule, en
   clair, Texte(…), qui la rend sans l'écrire, Frapper(…), rien du tout, Porter(jeton), Jeton(…), Service<T>(), Sql(requête), Essais.Jouer(typeof(X)) et Essais.Couleur(typeof(X)), « vert » ou « rouge ». Si le projet n'a rien à servir, « // console » est tout simplement le programme.

   Sans serveur non plus, EF Core dispose de deux choses : UseSqlServer("Server=…;Database=X") et UseMySql("Server=…;Database=X", version), qui ouvrent une base SQLite nommée X
   (avec une ligne « // sqlserver » ou « // mysql », c'est le vrai, là où SQLSERVER_MDP ou MYSQL_MDP donne son mot de passe : la base est créée pour ce programme, et effacée après lui), et
   Ecouter(), à la suite d'un UseSqlite ou d'un UseSqlServer : les ordres que reçoit la base, abrégés comme dans les leçons, se rangent dans Ordres. */
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Reflection;
using System.Runtime.Loader;
using System.Security.Claims;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Hosting.Server;
using Microsoft.AspNetCore.Hosting.Server.Features;
using Microsoft.AspNetCore.Server.Kestrel.Core;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.Diagnostics;
using Microsoft.CodeAnalysis.Text;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;

namespace Xunit
{
    /* xUnit n'est pas dans le SDK. En voici ce qu'il faut aux jeux : Essais.Jouer(typeof(…)) lance les [Fact], et chaque [InlineData] des [Theory]. */
    public class FactAttribute : Attribute { }
    public class TheoryAttribute : Attribute { }
    [AttributeUsage(AttributeTargets.Method, AllowMultiple = true)] public class InlineDataAttribute(params object[] v) : Attribute { public object[] Valeurs = v; }
    public interface IClassFixture<T> where T : class { }
    public static class Assert
    {
        static void Rater(string quoi) => throw new Exception("Assert." + quoi);
        public static void Equal<T>(T attendu, T obtenu) { if (!Equals(attendu, obtenu)) Rater($"Equal() Failure: Expected: {attendu} Actual: {obtenu}"); }
        public static void NotEqual<T>(T a, T b) { if (Equals(a, b)) Rater("NotEqual() Failure"); }
        public static void True(bool b) { if (!b) Rater("True() Failure"); }
        public static void False(bool b) { if (b) Rater("False() Failure"); }
        public static void Null(object o) { if (o != null) Rater("Null() Failure"); }
        public static void NotNull(object o) { if (o == null) Rater("NotNull() Failure"); }
        public static void Empty(System.Collections.IEnumerable l) { if (l.Cast<object>().Any()) Rater("Empty() Failure"); }
        public static T Single<T>(IEnumerable<T> l) { if (l.Count() != 1) Rater($"Single() Failure: {l.Count()}"); return l.Single(); }
        public static void Contains<T>(T x, IEnumerable<T> l) { if (!l.Contains(x)) Rater("Contains() Failure"); }
        public static void Contains(string x, string s) { if (!s.Contains(x)) Rater("Contains() Failure"); }
        public static T Throws<T>(Action geste) where T : Exception
        {
            try { geste(); } catch (T e) { return e; }
            Rater("Throws() Failure: No exception was thrown"); return null;
        }
        public static async Task<T> ThrowsAsync<T>(Func<Task> geste) where T : Exception
        {
            try { await geste(); } catch (Exception e) when (e.GetType() == typeof(T)) { return (T)e; } catch (Exception e) { Rater("Throws() Failure: Exception type was not an exact match: " + e.GetType().Name); }
            Rater("Throws() Failure: No exception was thrown"); return null;
        }
    }
}

/* Les mots de « // console ». */
#if !MYSQL
public class ServerVersion { public static ServerVersion AutoDetect(string chaine) => null; }
#endif
public static class Mots
{
    internal static IHost Hote;
    internal static HttpClient Client;
    static string secret, derniere;
    static readonly List<IServiceScope> portees = new();

    internal static void Ouvrir(IHost hote)
    {
        Fermer();
        if ((Hote = hote) == null) return;
        Client = new HttpClient(new HttpClientHandler { AllowAutoRedirect = false, UseProxy = false, CookieContainer = new CookieContainer() })
            { BaseAddress = new Uri(hote.Services.GetRequiredService<IServer>().Features.Get<IServerAddressesFeature>().Addresses.First()) };
    }
    internal static void Fermer() { portees.ForEach(p => p.Dispose()); portees.Clear(); Ordres.Clear(); Client?.Dispose(); Hote = null; Client = null; secret = derniere = null; }

    public static T Service<T>() { var p = Hote.Services.CreateScope(); portees.Add(p); return p.ServiceProvider.GetRequiredService<T>(); }
    public static void Porter(string jeton) => Client.DefaultRequestHeaders.Authorization = jeton == null ? null : new AuthenticationHeaderValue("Bearer", jeton);

    /* Un vrai jeton, signé avec la clé que l'application attend (Jwt:Cle). */
    public static string Jeton(string id, string nom, string role = null, string cle = null, int minutes = 60)
    {
        static string b64(byte[] o) => Convert.ToBase64String(o).TrimEnd('=').Replace('+', '-').Replace('/', '_');
        cle ??= Hote?.Services.GetService<Microsoft.Extensions.Configuration.IConfiguration>()?["Jwt:Cle"] ?? "une-cle-de-theatre-de-trente-deux-signes";
        var charge = new Dictionary<string, object> { ["sub"] = id, ["name"] = nom, ["unique_name"] = nom, ["exp"] = DateTimeOffset.UtcNow.AddMinutes(minutes).ToUnixTimeSeconds() };
        if (role != null) charge["role"] = role;
        string corps = b64(Encoding.UTF8.GetBytes("{\"alg\":\"HS256\",\"typ\":\"JWT\"}")) + "." + b64(JsonSerializer.SerializeToUtf8Bytes(charge));
        return corps + "." + b64(System.Security.Cryptography.HMACSHA256.HashData(Encoding.UTF8.GetBytes(cle), Encoding.UTF8.GetBytes(corps)));
    }

    /* Le SQL qu'EF Core enverrait, abrégé comme dans les leçons : sans guillemets, sans alias s'il n'y a qu'une table, « * » pour toutes les colonnes. */
    public static void Sql<T>(IQueryable<T> requete)
    {
        string s = requete.ToQueryString().Replace("\r", "");
        foreach (Match m in Regex.Matches(s, @"^\.param set (@\w+) (.*)$", RegexOptions.Multiline)) s = Regex.Replace(s, m.Groups[1].Value + @"\b", m.Groups[2].Value.Replace("$", "$$"));
        s = Court(Regex.Replace(s, @"^\.param set .*$", "", RegexOptions.Multiline));
        if (typeof(T).IsClass && typeof(T) != typeof(string) && !typeof(T).Name.Contains("Anonymous")) s = Regex.Replace(s, @"^SELECT [\w.]+(, [\w.]+)* FROM", "SELECT * FROM");
        Console.WriteLine(s);
    }
    static string Court(string s)
    {
        s = Regex.Replace(s.Replace("\"", ""), @"\s+", " ").Trim();
        return s.Contains(" JOIN ") ? s : Regex.Replace(Regex.Replace(s, @"\b[a-z]\d*\.(?=[A-Z])", ""), @"(FROM \w+) AS [a-z]\d*\b", "$1");
    }

    internal static bool Vrai;                                                                                    // « // sqlserver », « // mysql »
    static readonly Dictionary<string, Func<DbContextOptionsBuilder>> bases = new();
    static DbContextOptionsBuilder Serveur(DbContextOptionsBuilder o, string nom)
    {
        string chaine = $"Server=localhost,1433;Database={nom}_{Environment.ProcessId};User Id=sa;Password={Environment.GetEnvironmentVariable("SQLSERVER_MDP")};TrustServerCertificate=True";
        lock (bases) bases[nom] = () => Serveur(new(), nom);
        return (DbContextOptionsBuilder)Type.GetType("Microsoft.EntityFrameworkCore.SqlServerDbContextOptionsExtensions, Microsoft.EntityFrameworkCore.SqlServer", true).GetMethods()
            .First(m => m.Name == "UseSqlServer" && !m.IsGenericMethod && m.GetParameters() is { Length: 3 } p && p[1].ParameterType == typeof(string)).Invoke(null, new object[] { o, chaine, null });
    }
    internal static void Effacer() { foreach (var b in bases.Values.ToArray()) using (var d = new DbContext(b().Options)) d.Database.EnsureDeleted(); bases.Clear(); Vrai = false; }
    public static DbContextOptionsBuilder<T> UseSqlServer<T>(this DbContextOptionsBuilder<T> o, string chaine) where T : DbContext { UseSqlServer((DbContextOptionsBuilder)o, chaine); return o; }
    public static DbContextOptionsBuilder UseSqlServer(this DbContextOptionsBuilder o, string chaine)
    {
        var nom = Regex.Match(chaine ?? "", @"(?:Database|Initial Catalog)=(\w+)");
        return nom.Success ? Vrai ? Serveur(o, nom.Groups[1].Value) : o.UseSqlite("Data Source=" + nom.Groups[1].Value + ".db") : throw new ArgumentException("Cannot open database");
    }

    /* Pomelo, le fournisseur MySQL des leçons, attend EF Core 9 : il n'est là qu'avec MYSQL_MDP. Ailleurs, SQLite ne connaît pas FOR UPDATE, et s'en passe. */
    public static DbContextOptionsBuilder UseMySql(this DbContextOptionsBuilder o, string chaine, ServerVersion version)
    {
        var nom = Regex.Match(chaine ?? "", @"Database=(\w+)");
        if (!nom.Success) throw new ArgumentException("Cannot open database");
#if MYSQL
        string serveur = "Server=127.0.0.1;User=root;Password=" + Environment.GetEnvironmentVariable("MYSQL_MDP"), n = nom.Groups[1].Value;
        if (Vrai) { lock (bases) bases[n] = () => new DbContextOptionsBuilder().UseMySql(chaine, null); return MySqlDbContextOptionsBuilderExtensions.UseMySql(o, serveur + ";Database=" + n + "_" + Environment.ProcessId, ServerVersion.AutoDetect(serveur)); }
#endif
        return o.UseSqlite("Data Source=" + nom.Groups[1].Value + ".db").AddInterceptors(new SansVerrou());
    }
    class SansVerrou : DbCommandInterceptor
    {
        static T Ouvrir<T>(System.Data.Common.DbCommand c, T suite) { c.CommandText = c.CommandText.Replace(" FOR UPDATE", "", StringComparison.OrdinalIgnoreCase); return suite; }
        public override InterceptionResult<System.Data.Common.DbDataReader> ReaderExecuting(System.Data.Common.DbCommand c, CommandEventData e, InterceptionResult<System.Data.Common.DbDataReader> r) => Ouvrir(c, r);
        public override ValueTask<InterceptionResult<System.Data.Common.DbDataReader>> ReaderExecutingAsync(System.Data.Common.DbCommand c, CommandEventData e, InterceptionResult<System.Data.Common.DbDataReader> r, CancellationToken a = default) => Ouvrir(c, ValueTask.FromResult(r));
    }

    public static readonly List<string> Ordres = new();
    public static DbContextOptionsBuilder Ecouter(this DbContextOptionsBuilder o) => o.AddInterceptors(new Ouie());
    class Ouie : DbCommandInterceptor
    {
        static T Noter<T>(System.Data.Common.DbCommand c, T suite)
        {
            string s = Regex.Replace(c.CommandText, @"@\w+", m => c.Parameters.Cast<System.Data.Common.DbParameter>().FirstOrDefault(p => p.ParameterName.TrimStart('@') == m.Value[1..]) is { } p ? Valeur(p.Value) : m.Value);
            s = Regex.Replace(Regex.Replace(Court(s), @"( RETURNING .*)?;?$", ""), @"^SELECT Id(, \w+)+ FROM", "SELECT * FROM");
            if (Regex.IsMatch(s, "^(SELECT|INSERT|UPDATE|DELETE) ") && !s.Contains("sqlite_") && !s.Contains("__EF")) Ordres.Add(s);
            return suite;
        }
        static string Valeur(object v) => v switch { null or DBNull => "NULL", bool b => b ? "1" : "0", string or DateTime => "'" + (v is DateTime d ? d.ToString("yyyy-MM-dd") : v) + "'", _ => Convert.ToString(v, System.Globalization.CultureInfo.InvariantCulture) };
        public override InterceptionResult<System.Data.Common.DbDataReader> ReaderExecuting(System.Data.Common.DbCommand c, CommandEventData e, InterceptionResult<System.Data.Common.DbDataReader> r) => Noter(c, r);
        public override InterceptionResult<int> NonQueryExecuting(System.Data.Common.DbCommand c, CommandEventData e, InterceptionResult<int> r) => Noter(c, r);
        public override InterceptionResult<object> ScalarExecuting(System.Data.Common.DbCommand c, CommandEventData e, InterceptionResult<object> r) => Noter(c, r);
        public override ValueTask<InterceptionResult<System.Data.Common.DbDataReader>> ReaderExecutingAsync(System.Data.Common.DbCommand c, CommandEventData e, InterceptionResult<System.Data.Common.DbDataReader> r, CancellationToken a = default) => Noter(c, ValueTask.FromResult(r));
        public override ValueTask<InterceptionResult<int>> NonQueryExecutingAsync(System.Data.Common.DbCommand c, CommandEventData e, InterceptionResult<int> r, CancellationToken a = default) => Noter(c, ValueTask.FromResult(r));
    }

    public static void Visiter(params string[] demandes) { foreach (string d in demandes) Console.WriteLine(Demander(d, false)); }
    public static void Lire(params string[] demandes) { foreach (string d in demandes) Console.WriteLine(Demander(d, true)); }
    public static string Texte(string demande) => Demander(demande, true);
    public static void Frapper(params string[] demandes) { foreach (string d in demandes) Demander(d, true); }

    static string Demander(string demande, bool texte)
    {
        if (demande == "ACTUALISER") demande = derniere;
        derniere = demande;
        string[] p = demande.Split(' ', 3);
        var envoi = new HttpRequestMessage(new HttpMethod(p[0]), p[1]);
        if (p.Length > 2 && p[2].TrimStart().StartsWith('{') || p.Length > 2 && p[2].TrimStart().StartsWith('[')) envoi.Content = new StringContent(p[2], Encoding.UTF8, "application/json");
        else if (p[0] == "POST" && secret != null || p.Length > 2)
        {
            var champs = (p.Length > 2 ? p[2] : "").Split('&', StringSplitOptions.RemoveEmptyEntries).Select(c => c.Split('=', 2)).ToDictionary(c => c[0], c => Uri.UnescapeDataString(c[1].Replace('+', ' ')));
            if (secret != null) champs["__RequestVerificationToken"] = secret;
            envoi.Content = new FormUrlEncodedContent(champs);
        }
        using var r = Client.Send(envoi);
        string corps = r.Content.ReadAsStringAsync().Result, genre = r.Content.Headers.ContentType?.MediaType ?? "";
        var cache = Regex.Match(corps, "name=\"__RequestVerificationToken\"[^>]* value=\"([^\"]+)\"");
        if (cache.Success) { secret = cache.Groups[1].Value; corps = Regex.Replace(corps, "<input name=\"__RequestVerificationToken\"[^>]*>", ""); }
        int code = (int)r.StatusCode;
        string lieu = r.Headers.Location?.OriginalString ?? "";
        if (lieu.StartsWith("http")) lieu = new Uri(lieu).PathAndQuery;
        if (code is >= 300 and < 400) { derniere = "GET " + lieu; return "→ " + lieu; }                          // le navigateur y va : c'est cette page-là qu'on actualise
        if (genre == "application/problem+json")
        {
            var tout = JsonDocument.Parse(corps).RootElement;
            corps = tout.TryGetProperty("errors", out var fautes) ? fautes.ToString() : "";
        }
        else if (genre == "text/html" || genre == "text/plain")
        {
            if (code >= 500) corps = "";                                                                         // la page que voit celui qui développe
            corps = texte ? Regex.Replace(WebUtility.HtmlDecode(Regex.Replace(corps, "<[^>]*>", " ")), @"\s+", " ").Trim() : string.Join("\n", corps.Split('\n').Select(l => l.TrimEnd()).Where(l => l.Trim() != ""));
            if (code == 200) return corps;
        }
        corps = Regex.Replace(corps, @"\\u([0-9A-Fa-f]{4})", m => ((char)Convert.ToInt32(m.Groups[1].Value, 16)).ToString());            // « \u00E9 » se lit « é »
        return string.Join(" ", new[] { code == 200 && texte ? "" : code.ToString(), code == 201 ? lieu : "", corps }.Where(x => x != ""));
    }
}

public static class Essais
{
    /* « vert » ou « rouge », sans un mot de plus ; Raisons les garde pour qui écrit l'étape. */
    internal static string Raisons = "";
    public static string Couleur(Type c)
    {
        var ecran = Console.Out; var dit = new StringWriter();
        Console.SetOut(dit); try { Jouer(c); } finally { Console.SetOut(ecran); }
        Raisons += string.Concat(dit.ToString().Split('\n').Where(l => l.StartsWith("rouge : ")).Select(l => l[8..] + " ; "));
        return dit.ToString().Contains("rouge : ") ? "rouge" : dit.ToString().StartsWith("0 ") ? "aucun test" : "vert";
    }
    public static void Jouer(Type c)
    {
        int verts = 0;
        var fabriques = c.GetInterfaces().Where(i => i.IsGenericType && i.GetGenericTypeDefinition() == typeof(Xunit.IClassFixture<>)).Select(i => Activator.CreateInstance(i.GetGenericArguments()[0])).ToArray();
        foreach (var m in c.GetMethods())
        {
            var essais = m.IsDefined(typeof(Xunit.FactAttribute), false) ? new[] { Array.Empty<object>() }
                : m.IsDefined(typeof(Xunit.TheoryAttribute), false) ? m.GetCustomAttributes<Xunit.InlineDataAttribute>().Select(a => a.Valeurs).ToArray() : Array.Empty<object[]>();
            foreach (var valeurs in essais)
                try { if (m.Invoke(Activator.CreateInstance(c, fabriques), valeurs) is Task t) t.GetAwaiter().GetResult(); verts++; }
                catch (Exception e) { Console.WriteLine("rouge : " + (e is TargetInvocationException ? e.InnerException : e).Message); }
        }
        foreach (var f in fabriques.OfType<IDisposable>()) f.Dispose();
        Console.WriteLine(verts + (verts > 1 ? " tests verts" : " test vert"));
    }
}

/* Une boucle qui affiche sans fin s'arrête toute seule. */
class Ecran : StringWriter
{
    public override void Write(char c) { lock (this) { if (GetStringBuilder().Length > 20_000) throw new Exception("sans fin"); base.Write(c); } }
    public override void Write(string s) { lock (this) { if (GetStringBuilder().Length > 20_000) throw new Exception("sans fin"); base.Write(s); } }
    public override void WriteLine(string s) { lock (this) { Write(s); base.Write("\n"); } }
    public override void WriteLine() => Write("\n");
}

/* Le journal : ce que l'application y écrit, comme à l'écran. Celui de la maison (Microsoft.…) reste dans les coulisses. */
class Journal : ILoggerProvider
{
    public ILogger CreateLogger(string categorie) => new Plume { Categorie = categorie };
    public void Dispose() { }
    class Plume : ILogger
    {
        public string Categorie;
        public IDisposable BeginScope<T>(T etat) => null;
        public bool IsEnabled(LogLevel n) => !Categorie.StartsWith("Microsoft.") && !Categorie.StartsWith("System.");
        public void Log<T>(LogLevel n, EventId id, T etat, Exception e, Func<T, Exception, string> dire)
        {
            if (IsEnabled(n)) Console.WriteLine(n switch { LogLevel.Trace => "trce", LogLevel.Debug => "dbug", LogLevel.Information => "info", LogLevel.Warning => "warn", LogLevel.Error => "fail", _ => "crit" } + ": " + dire(etat, e) + (e == null ? "" : " (" + e.GetType().Name + " : " + e.Message + ")"));
        }
    }
}

class Fichier(string chemin, string texte) : AdditionalText { public override string Path => chemin; public override SourceText GetText(CancellationToken a = default) => SourceText.From(texte, Encoding.UTF8); }
class Reglages(Dictionary<string, string> r) : AnalyzerConfigOptions { public override bool TryGetValue(string cle, out string valeur) => r.TryGetValue(cle, out valeur); }
class Tous(Dictionary<string, string> r) : AnalyzerConfigOptionsProvider
{
    public override AnalyzerConfigOptions GlobalOptions => new Reglages(r);
    public override AnalyzerConfigOptions GetOptions(SyntaxTree t) => new Reglages(new());
    public override AnalyzerConfigOptions GetOptions(AdditionalText f) => new Reglages(new() { ["build_metadata.AdditionalFiles.TargetPath"] = Convert.ToBase64String(Encoding.UTF8.GetBytes(f.Path)) });
}

static class BancWeb
{
    const string USINGS = "System;System.Collections.Generic;System.IO;System.Linq;System.Net;System.Net.Http;System.Net.Http.Json;System.Threading;System.Threading.Tasks;System.Security.Claims;System.Text;System.Text.Json;System.ComponentModel.DataAnnotations;System.ComponentModel.DataAnnotations.Schema;"
        + "Microsoft.AspNetCore.Authentication.JwtBearer;Microsoft.AspNetCore.Authorization;Microsoft.AspNetCore.Builder;Microsoft.AspNetCore.Diagnostics;Microsoft.AspNetCore.Hosting;Microsoft.AspNetCore.Http;Microsoft.AspNetCore.Mvc;Microsoft.AspNetCore.Mvc.RazorPages;Microsoft.AspNetCore.Mvc.Testing;Microsoft.AspNetCore.Routing;"
        + "Microsoft.EntityFrameworkCore;Microsoft.EntityFrameworkCore.Metadata.Builders;Microsoft.Extensions.Configuration;Microsoft.Extensions.DependencyInjection;Microsoft.Extensions.Hosting;Microsoft.Extensions.Logging;Microsoft.Extensions.Options;Microsoft.IdentityModel.Tokens;Xunit";
    static readonly (string, string)[] AU_BESOIN = { ("Mock", "Moq"), ("Should", "FluentAssertions"), ("JwtSecurityToken|JwtSecurityTokenHandler", "System.IdentityModel.Tokens.Jwt"), ("RemoveAll", "Microsoft.Extensions.DependencyInjection.Extensions"), ("IdentityUser|IdentityRole|UserManager|RoleManager|PasswordHasher", "Microsoft.AspNetCore.Identity;Microsoft.AspNetCore.Identity.EntityFrameworkCore") };
    const string SIMPLE = "var builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddControllers();\n§services\nvar app = builder.Build();\n§app\napp.MapControllers();\napp.Run();\n";
    static MetadataReference[] liens;
    static ISourceGenerator razor;

    static Dictionary<string, string> Ranger(string texte, List<string> env)
    {
        var fichiers = new Dictionary<string, StringBuilder>();
        string ou = "Program.cs";
        foreach (string ligne in texte.Split('\n'))
        {
            if (ligne is "// sqlserver" or "// mysql") { Mots.Vrai = Environment.GetEnvironmentVariable(ligne == "// mysql" ? "MYSQL_MDP" : "SQLSERVER_MDP") != null; continue; }
            var m = Regex.Match(ligne, @"^// (?:env (\w+=.*)|(console|services|app)|([\w./-]+\.\w+))$");
            if (m.Groups[1].Success) { env.Add(m.Groups[1].Value); continue; }
            if (m.Success) ou = m.Groups[2].Success ? m.Groups[2].Value : m.Groups[3].Value;
            if (!fichiers.ContainsKey(ou)) fichiers[ou] = new();
            fichiers[ou].Append(m.Success ? "\n" : ligne + "\n");
        }
        var f = fichiers.Where(x => x.Value.ToString().Trim() != "").ToDictionary(x => x.Key, x => x.Value.ToString());
        string Prendre(string nom) { f.Remove(nom, out string t); return t ?? ""; }
        string services = Prendre("services"), app = Prendre("app"), console = f.GetValueOrDefault("console");
        bool sert = services != "" || app != "" || f.Keys.Any(k => k.EndsWith(".cshtml")) || f.Any(x => x.Key.EndsWith(".cs") && x.Value.Contains("ControllerBase"));
        if (!f.ContainsKey("Program.cs") && sert) f["Program.cs"] = SIMPLE.Replace("§services", (f.Keys.Any(k => k.EndsWith(".cshtml")) ? "builder.Services.AddRazorPages();\n" : "") + services).Replace("§app", app + (f.Keys.Any(k => k.EndsWith(".cshtml")) ? "\napp.MapRazorPages();" : ""));
        else if (!f.ContainsKey("Program.cs") && console != null) f["Program.cs"] = Prendre("console");
        if (f.Keys.Any(k => k.StartsWith("Pages/"))) f.TryAdd("Pages/_ViewImports.cshtml", "@addTagHelper *, Microsoft.AspNetCore.Mvc.TagHelpers\n");         // comme dans un projet neuf
        return f;
    }

    static (Assembly, string) Compiler(Dictionary<string, string> fichiers, string nom)
    {
        var options = new CSharpParseOptions(LanguageVersion.Preview);
        string tout = string.Concat(fichiers.Values), sources = string.Concat(USINGS.Split(';').Concat(AU_BESOIN.Where(x => Regex.IsMatch(tout, @"\b(" + x.Item1 + @")\b")).SelectMany(x => x.Item2.Split(';'))).Select(u => "global using " + u + ";\n")) + "global using static Mots;\n";
        if (fichiers.Keys.Any(k => k.EndsWith(".cshtml"))) sources += "[assembly: Microsoft.AspNetCore.Mvc.ApplicationParts.ProvideApplicationPartFactory(\"Microsoft.AspNetCore.Mvc.ApplicationParts.ConsolidatedAssemblyApplicationPartFactory, Microsoft.AspNetCore.Mvc.Razor\")]\n";
        if (fichiers.TryGetValue("console", out string console))
        {
            string[] l = console.Split('\n'); int types = Array.FindIndex(l, x => Regex.IsMatch(x, @"^(public |static |sealed |abstract )*(class|record|interface|enum) "));             // les classes de la console restent dehors
            fichiers["LaConsole.cs"] = "public static class LaConsole { public static async Task Jouer() { await Task.CompletedTask;\n" + string.Join("\n", types < 0 ? l : l[..types]) + "\n} }\n" + (types < 0 ? "" : string.Join("\n", l[types..]));
        }
        var arbres = fichiers.Where(f => f.Key.EndsWith(".cs")).Select(f => CSharpSyntaxTree.ParseText(f.Value, options, f.Key, Encoding.UTF8)).Append(CSharpSyntaxTree.ParseText(sources, options, "usings.cs", Encoding.UTF8));
        Compilation c = CSharpCompilation.Create(nom, arbres, liens, new CSharpCompilationOptions(OutputKind.ConsoleApplication, nullableContextOptions: NullableContextOptions.Enable));
        var pages = fichiers.Where(f => f.Key.EndsWith(".cshtml")).ToList();
        if (pages.Count > 0)
        {
            var regles = new Dictionary<string, string> { ["build_property.RazorLangVersion"] = "Latest", ["build_property.RazorConfiguration"] = "Default", ["build_property.RootNamespace"] = "Theatre", ["build_property.SupportLocalizedComponentNames"] = "", ["build_property.GenerateRazorMetadataSourceChecksumAttributes"] = "", ["build_property.SuppressRazorSourceGenerator"] = "" };
            CSharpGeneratorDriver.Create(new[] { razor }, pages.Select(f => new Fichier(f.Key, f.Value)), options, new Tous(regles)).RunGeneratorsAndUpdateCompilation(c, out c, out var plaintes);
            var rate = plaintes.FirstOrDefault(d => d.Severity == DiagnosticSeverity.Error);
            if (rate != null) return (null, rate.Id + " " + rate.GetMessage(System.Globalization.CultureInfo.InvariantCulture));
        }
        var octets = new MemoryStream();
        var faute = c.Emit(octets).Diagnostics.Where(d => d.Severity == DiagnosticSeverity.Error).OrderBy(d => d.Location.SourceSpan.Start).FirstOrDefault();
        if (faute != null) return (null, faute.Id + " " + faute.GetMessage(System.Globalization.CultureInfo.InvariantCulture));
        octets.Position = 0;
        return (AssemblyLoadContext.Default.LoadFromStream(octets), null);
    }

    class Oreille(Action<string, object> dire) : IObserver<DiagnosticListener>, IObserver<KeyValuePair<string, object>>
    {
        readonly List<IDisposable> liens = new();
        public void OnNext(DiagnosticListener l) { if (l.Name == "Microsoft.Extensions.Hosting") lock (liens) liens.Add(l.Subscribe(this)); }
        public void OnNext(KeyValuePair<string, object> x) => dire(x.Key, x.Value);
        public void OnCompleted() { }
        public void OnError(Exception e) { }
    }

    static string Dire(Exception e)
    {
        while (e is TargetInvocationException or AggregateException && e.InnerException != null) e = e.InnerException;
        return e.Message == "sans fin" ? "sans fin" : e.GetType().Name + ": " + e.Message.Split('\n')[0].Trim();
    }

    static string[] Jouer(string texte, string clavier, int numero)
    {
        var env = new List<string>();
        var fichiers = Ranger(texte, env);
        string nom = "Jeu" + numero, ici = Directory.CreateTempSubdirectory("jeu").FullName, arret = "";
        var (programme, faute) = Compiler(fichiers, nom);
        if (faute != null) { Directory.Delete(ici, true); return new[] { "", faute }; }
        foreach (var f in fichiers.Where(f => !f.Key.EndsWith(".cs") && f.Key != "console")) { string ou = Path.Combine(ici, f.Key); Directory.CreateDirectory(Path.GetDirectoryName(ou)); File.WriteAllText(ou, f.Value.TrimStart('\n')); }
        env.InsertRange(0, new[] { "ASPNETCORE_ENVIRONMENT=Development", "ASPNETCORE_TEST_CONTENTROOT_" + nom.ToUpperInvariant() + "=" + ici });
        var variables = env.Select(v => v.Split('=', 2)).ToList();
        File.WriteAllText(Path.Combine(AppContext.BaseDirectory, nom + ".deps.json"), "{}");                      // WebApplicationFactory vérifie qu'il y est
        TextWriter avant = Console.Out; TextReader touches = Console.In;
        var ecran = new Ecran();
        IHost hote = null;
        using var ouvert = new ManualResetEventSlim(); using var fini = new ManualResetEventSlim();
        IDisposable ecoute = null;
        try
        {
            foreach (var v in variables) Environment.SetEnvironmentVariable(v[0], v[1]);
            Environment.CurrentDirectory = ici;
            Assembly.SetEntryAssembly(programme);
            Console.SetOut(ecran); Console.SetIn(new StringReader(clavier));
            Thread celui = null;
            ecoute = DiagnosticListener.AllListeners.Subscribe(new Oreille((quoi, x) =>
            {
                if (quoi == "HostBuilding") ((IHostBuilder)x).ConfigureServices((_, s) =>
                {
                    s.RemoveAll<ILoggerProvider>(); s.AddSingleton<ILoggerProvider>(new Journal());
                    s.Configure<KestrelServerOptions>(o => o.Listen(IPAddress.Loopback, 0));
                });
                if (quoi == "HostBuilt" && Thread.CurrentThread == celui) { hote = (IHost)x; hote.Services.GetService<IHostApplicationLifetime>()?.ApplicationStarted.Register(() => ouvert.Set()); }
            }));
            var depart = programme.EntryPoint;
            celui = new Thread(() =>
            {
                try { depart.Invoke(null, depart.GetParameters().Length > 0 ? new object[] { Array.Empty<string>() } : null); }
                catch (Exception e) { arret = Dire(e); }
                fini.Set();
            }) { IsBackground = true };
            celui.Start();
            int patience = Mots.Vrai ? 60_000 : 10_000, premier = WaitHandle.WaitAny(new[] { ouvert.WaitHandle, fini.WaitHandle }, patience);
            if (premier == WaitHandle.WaitTimeout) arret = "sans fin";
            else if (premier == 0)
            {
                var suite = programme.GetType("LaConsole");
                if (suite != null)
                {
                    var jeu = Task.Run(() => { Mots.Ouvrir(hote); ((Task)suite.GetMethod("Jouer").Invoke(null, null)).GetAwaiter().GetResult(); });
                    try { if (!jeu.Wait(patience)) arret = "sans fin"; } catch (Exception e) { arret = Dire(e); }
                }
                hote.Services.GetService<IHostApplicationLifetime>()?.StopApplication();
                fini.Wait(5_000);
            }
        }
        finally
        {
            ecoute?.Dispose();
            Mots.Fermer(); Mots.Effacer();
            Console.SetOut(avant); Console.SetIn(touches);
            foreach (var v in variables) Environment.SetEnvironmentVariable(v[0], null);
            Environment.CurrentDirectory = "/";
            Microsoft.Data.Sqlite.SqliteConnection.ClearAllPools();
            var memoire = typeof(DbContext).Assembly.GetType("Microsoft.EntityFrameworkCore.Internal.ServiceProviderCache");           // EF Core se plaint au vingtième projet ouvert à la suite
            (memoire?.GetField("_configurations", BindingFlags.NonPublic | BindingFlags.Instance)?.GetValue(memoire.GetProperty("Instance")?.GetValue(null)) as System.Collections.IDictionary)?.Clear();
            try { Directory.Delete(ici, true); File.Delete(Path.Combine(AppContext.BaseDirectory, nom + ".deps.json")); } catch (IOException) { }
        }
        return new[] { ecran.ToString(), arret };
    }

    /* « dotnet ef … », dans le dossier du projet : le vrai outil de migrations d'EF Core, sans passer par la fabrique (MSBuild). */
    static int Ef(string[] mots)
    {
        string ici = Environment.CurrentDirectory;
        Environment.SetEnvironmentVariable("Logging__LogLevel__Default", "None");                                  // l'outil parle, pas l'application
        var fichiers = Directory.GetFiles(ici, "*.cs", SearchOption.AllDirectories).ToDictionary(f => Path.GetRelativePath(ici, f), File.ReadAllText);
        Console.WriteLine("Build started...");
        var (projet, faute) = Compiler(fichiers, Path.GetFileName(ici));
        if (faute != null) { Console.Error.WriteLine("Build failed. " + faute); return 1; }
        Console.WriteLine("Build succeeded.");
        var dire = new Microsoft.EntityFrameworkCore.Design.OperationReportHandler(x => Console.Error.WriteLine(x), x => { }, x => { if (!x.StartsWith("An operation was scaffolded")) Console.WriteLine(x); }, x => { });
        try
        {
#pragma warning disable EF1001
            var o = new Microsoft.EntityFrameworkCore.Design.Internal.MigrationsOperations(new Microsoft.EntityFrameworkCore.Design.Internal.OperationReporter(dire), projet, projet, ici, null, "C#", true, Array.Empty<string>());
#pragma warning restore EF1001
            string geste = string.Join(" ", mots.Take(2));
            if (geste == "migrations add" && mots.Length == 3) { o.AddMigration(mots[2], null, null, null, false); Console.WriteLine("Done. To undo this action, use 'ef migrations remove'"); }
            else if (geste == "migrations remove" && mots.Length == 2) { o.RemoveMigration(null, false, false); Console.WriteLine("Done."); }
            else if (geste == "migrations list" && mots.Length == 2) { foreach (var m in o.GetMigrations(null, null, false)) Console.WriteLine(m.Name + (m.Applied == false ? " (Pending)" : "")); }
            else if (geste == "database update" && mots.Length <= 3) { o.UpdateDatabase(mots.ElementAtOrDefault(2), null, null); }
            else { Console.Error.WriteLine("Unrecognized command or argument '" + string.Join(" ", mots) + "'"); return 1; }
            return 0;
        }
        catch (Exception e) { while (e is TargetInvocationException) e = e.InnerException; Console.Error.WriteLine(e.Message); return 1; }
    }

    /* args : le dossier des paquets, le générateur de Razor, les fichiers de références, puis « i/n » pour un des ouvriers, ou « ef » et sa commande. */
    static int Main(string[] args)
    {
        string paquets = args[0], generateurs = Path.GetDirectoryName(args[1]);
        string format = Path.GetFullPath(Path.Combine(generateurs, "..", "..", "..", "DotnetTools", "dotnet-format"));   // l'atelier de Roslyn, à la version du compilateur : celui qui vient de NuGet avec EF Core est plus vieux
        AssemblyLoadContext.Default.Resolving += (c, n) => new[] { format, paquets, generateurs }.Select(d => Path.Combine(d, n.Name + ".dll")).Where(File.Exists).Select(c.LoadFromAssemblyPath).FirstOrDefault();
        return Commencer(args, paquets);
    }
    static int Commencer(string[] args, string paquets)
    {
        Console.OutputEncoding = Console.InputEncoding = new UTF8Encoding(false);
        int ef = Array.IndexOf(args, "ef");
        if (ef > 0) { Preparer(args[..ef]); return Ef(args[(ef + 1)..]); }
        string entree = Console.In.ReadToEnd();
        var travaux = JsonSerializer.Deserialize<JsonElement[][]>(entree);
        var part = args[^1].Split('/').Select(int.Parse).ToArray();
        if (part[1] == 0)                                                                                          // le chef : un ouvrier par processeur, chacun prend un programme sur n
        {
            int n = Math.Max(1, Math.Min(Environment.ProcessorCount, travaux.Length));
            var rendus = Enumerable.Range(0, n).AsParallel().WithDegreeOfParallelism(n).Select(i =>
            {
                var ordre = new ProcessStartInfo("dotnet") { RedirectStandardInput = true, RedirectStandardOutput = true, StandardOutputEncoding = new UTF8Encoding(false), StandardInputEncoding = new UTF8Encoding(false) };
                foreach (string a in new[] { "exec", typeof(BancWeb).Assembly.Location }.Concat(args[..^1]).Append(i + "/" + n)) ordre.ArgumentList.Add(a);
                ordre.Environment["DOTNET_hostBuilder__reloadConfigOnChange"] = "false";
                using var p = Process.Start(ordre);
                p.StandardInput.Write(entree); p.StandardInput.Close();
                string dit = p.StandardOutput.ReadToEnd(); p.WaitForExit();
                if (p.ExitCode != 0) throw new Exception("un ouvrier s'est arrêté : " + p.ExitCode);
                return (i, JsonSerializer.Deserialize<JsonElement[]>(dit));
            }).ToList();
            var tout = new JsonElement[travaux.Length];
            foreach (var (i, l) in rendus) for (int k = 0; k < l.Length; k++) tout[i + k * n] = l[k];
            Console.Out.Write(JsonSerializer.Serialize(tout)); Console.Out.Flush();
            return 0;
        }
        Preparer(args[..^1]);
        TextWriter sortie = Console.Out;
        var mien = travaux.Select((t, i) => (t, i)).Where(x => x.i % part[1] == part[0]).Select(x => { var r = Jouer(x.t[0].GetString(), x.t[1].GetString() ?? "", x.i); string rouge = Essais.Raisons; Essais.Raisons = ""; return new { sortie = r[0], arret = r[1], rouge }; }).ToArray();
        sortie.Write(JsonSerializer.Serialize(mien)); sortie.Flush();
        Environment.Exit(0);                                                                                       // même si un programme tourne encore
        return 0;
    }
    static void Preparer(string[] args)
    {
        string paquets = args[0];
        liens = args[2..].Concat(Directory.GetFiles(paquets, "*.dll").Where(EstNet)).Append(typeof(BancWeb).Assembly.Location).Select(b => (MetadataReference)MetadataReference.CreateFromFile(b)).ToArray();
        razor = AssemblyLoadContext.Default.LoadFromAssemblyPath(args[1]).GetTypes().Where(t => t.Name == "RazorSourceGenerator").Select(t => ((IIncrementalGenerator)Activator.CreateInstance(t, true)).AsSourceGenerator()).First();
    }
    static bool EstNet(string f) { try { AssemblyName.GetAssemblyName(f); return true; } catch (BadImageFormatException) { return false; } }
}
