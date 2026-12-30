leçon 17 : le Dockerfile de la leçon, avec un .sln et des tests
# Dockerfile
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY *.sln .
COPY src/Ludotheque/*.csproj src/Ludotheque/
RUN dotnet restore
COPY . .
RUN dotnet publish src/Ludotheque -c Release -o /app --no-restore
FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app .
# terminal
printf '{ "sdk": { "version": "10.0.100", "rollForward": "latestFeature" } }' > global.json
command dotnet new sln -n Ludotheque > /dev/null; ls *.sln*
rm -f *.slnx; command dotnet new sln -n Ludotheque --format sln > /dev/null
command dotnet new web -n Ludotheque -o src/Ludotheque > /dev/null
command dotnet new xunit -n Ludotheque.Tests -o tests/Ludotheque.Tests > /dev/null
dotnet sln add src/Ludotheque tests/Ludotheque.Tests > /dev/null; rm global.json
docker build --progress=plain -t $COMPOSE_PROJECT_NAME . 2>&1 | grep "error" | head -3
===
leçon 12 : le seuil, avec le collecteur, puis avec coverlet.msbuild
# terminal
printf '{ "sdk": { "version": "10.0.100", "rollForward": "latestFeature" } }' > global.json
command dotnet new classlib -n Vents -o Vents > /dev/null
printf 'public class Vent\n{\n    public int Stock;\n    public bool Louable() => Stock > 0;\n    public string Jamais()\n    {\n        var s = "a";\n        s += "b";\n        s += "c";\n        s += "d";\n        return s;\n    }\n}\n' > Vents/Class1.cs
command dotnet new xunit -n Vents.Tests -o Vents.Tests > /dev/null
echo 'public class T { [Xunit.Fact] public void A() => Xunit.Assert.True(new Vent { Stock = 1 }.Louable()); }' > Vents.Tests/UnitTest1.cs
cd Vents.Tests; dotnet add reference ../Vents > /dev/null
echo "--- collecteur"; dotnet test --collect:"XPlat Code Coverage" /p:Threshold=80 /p:ThresholdType=line > sortie 2>&1 && echo "vert" || echo "rouge"; tail -4 sortie
grep -o 'line-rate="[0-9.]*"' TestResults/*/coverage.cobertura.xml | head -1
dotnet add package coverlet.msbuild > /dev/null
echo "--- msbuild"; dotnet test /p:CollectCoverage=true /p:Threshold=80 /p:ThresholdType=line > sortie 2>&1 && echo "vert" || echo "rouge"; tail -6 sortie
===
leçon 2 : Pomelo avec EF Core 10
# terminal
printf '{ "sdk": { "version": "10.0.100", "rollForward": "latestFeature" } }' > global.json
command dotnet new web -n Coquille -o . > /dev/null
dotnet add package Pomelo.EntityFrameworkCore.MySql > /dev/null 2>&1
dotnet add package Microsoft.EntityFrameworkCore.Design --version 10.0.1 2>&1 | grep -i "error\|warn" | head -4 || true
grep PackageReference *.csproj || true
echo 'using Microsoft.EntityFrameworkCore; var b = WebApplication.CreateBuilder(args); b.Services.AddDbContext<C>(o => o.UseMySql("Server=127.0.0.1;User=root;Password=root;Database=essai", ServerVersion.AutoDetect("Server=127.0.0.1;User=root;Password=root"))); var app = b.Build(); using (var s = app.Services.CreateScope()) Console.WriteLine(s.ServiceProvider.GetRequiredService<C>().Database.EnsureCreated()); class C(DbContextOptions<C> o) : DbContext(o) { public DbSet<J> Js => Set<J>(); } class J { public int Id { get; set; } }' > Program.cs
dotnet run 2>&1 | grep -v "warning" | head -5 || true
===
leçon 19 : AddDbContextCheck, sans rien ajouter ; puis /health quand la base s'arrête
# terminal
printf '{ "sdk": { "version": "10.0.100", "rollForward": "latestFeature" } }' > global.json
command dotnet new web -n Coquille -o . > /dev/null
dotnet add package Microsoft.EntityFrameworkCore.Sqlite --version 10.0.1 > /dev/null
echo 'using Microsoft.EntityFrameworkCore; var b = WebApplication.CreateBuilder(args); b.Services.AddDbContext<C>(o => o.UseSqlite("Data Source=/tmp/rien/x.db")); b.Services.AddHealthChecks().AddDbContextCheck<C>(); var app = b.Build(); app.MapHealthChecks("/health"); app.Run(); class C(DbContextOptions<C> o) : DbContext(o) { }' > Program.cs
dotnet build 2>&1 | grep -m1 "error" || echo "compile"
dotnet add package Microsoft.Extensions.Diagnostics.HealthChecks.EntityFrameworkCore --version 10.0.1 > /dev/null
dotnet build 2>&1 | grep -m1 "error" || echo "compile, avec le paquet"
