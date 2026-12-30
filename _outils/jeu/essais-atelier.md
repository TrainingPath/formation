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
USER app
EXPOSE 8080
ENTRYPOINT ["dotnet","Ludotheque.dll"]
# terminal
printf '{ "sdk": { "version": "10.0.100", "rollForward": "latestFeature" } }' > global.json
dotnet new sln -n Ludotheque --format sln > /dev/null
command dotnet new web -n Ludotheque -o src/Ludotheque > /dev/null
command dotnet new xunit -n Ludotheque.Tests -o tests/Ludotheque.Tests > /dev/null
dotnet sln add src/Ludotheque tests/Ludotheque.Tests > /dev/null
docker build -q -t $COMPOSE_PROJECT_NAME . 2>&1 | grep -v "^#\|^$" | tail -8
===
leçon 17 : le même, sans la solution
# Dockerfile
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY *.csproj .
RUN dotnet restore
COPY . .
RUN dotnet publish -c Release -o /app --no-restore
FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app .
USER app
EXPOSE 8080
ENTRYPOINT ["dotnet","Coquille.dll"]
# .dockerignore
bin/
obj/
# terminal
printf '{ "sdk": { "version": "10.0.100", "rollForward": "latestFeature" } }' > global.json
dotnet new web -n Coquille -o . > /dev/null
docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null
docker run --rm --entrypoint whoami $COMPOSE_PROJECT_NAME
docker run --rm --entrypoint dotnet $COMPOSE_PROJECT_NAME ef database update 2>&1 | head -3 || true
docker run --rm --entrypoint dotnet $COMPOSE_PROJECT_NAME --list-sdks | wc -l
docker images --format '{{.Repository}} {{.Size}}' | grep "$COMPOSE_PROJECT_NAME\|dotnet"
docker run -d --name $COMPOSE_PROJECT_NAME-c -P $COMPOSE_PROJECT_NAME > /dev/null; sleep 3; curl -s http://$(docker port $COMPOSE_PROJECT_NAME-c 8080 | head -1)/; echo; docker rm -f $COMPOSE_PROJECT_NAME-c > /dev/null
===
leçon 3 : l'ordre restore, build, test, et le format
# terminal
printf '{ "sdk": { "version": "10.0.100", "rollForward": "latestFeature" } }' > global.json
command dotnet new xunit -n Coquille.Tests -o . > /dev/null
rm -rf obj bin
echo "--- build --no-restore d'abord"; dotnet build --no-restore -c Release 2>&1 | grep -m1 error || true
echo "--- test --no-build d'abord"; dotnet restore > /dev/null; dotnet test --no-build -c Release 2>&1 | tail -3 || true
echo "--- dans l'ordre"; dotnet format --verify-no-changes; dotnet build --no-restore -c Release 2>&1 | tail -3; dotnet test --no-build -c Release 2>&1 | tail -3
cat *.csproj
===
leçon 12 : le seuil, avec le collecteur, puis avec coverlet.msbuild
# terminal
printf '{ "sdk": { "version": "10.0.100", "rollForward": "latestFeature" } }' > global.json
command dotnet new classlib -n Vents -o Vents > /dev/null
echo 'public class Vent { public int Stock; public bool Louable() => Stock > 0; public string Jamais() { var s = "a"; s += "b"; s += "c"; return s; } }' > Vents/Class1.cs
command dotnet new xunit -n Vents.Tests -o Vents.Tests > /dev/null
echo 'public class T { [Xunit.Fact] public void A() => Xunit.Assert.True(new Vent { Stock = 1 }.Louable()); }' > Vents.Tests/UnitTest1.cs
cd Vents.Tests; dotnet add reference ../Vents > /dev/null
echo "--- collecteur"; dotnet test --collect:"XPlat Code Coverage" /p:Threshold=80 /p:ThresholdType=line 2>&1 | tail -4; echo "code ${PIPESTATUS[0]}"
grep -o 'line-rate="[0-9.]*"' TestResults/*/coverage.cobertura.xml | head -1
dotnet add package coverlet.msbuild > /dev/null
echo "--- msbuild"; dotnet test /p:CollectCoverage=true /p:Threshold=80 /p:ThresholdType=line 2>&1 | tail -12 || true; echo "code ${PIPESTATUS[0]}"
===
leçon 2 : Pomelo avec .NET 10
# terminal
printf '{ "sdk": { "version": "10.0.100", "rollForward": "latestFeature" } }' > global.json
command dotnet new web -n Coquille -o . > /dev/null
dotnet add package Pomelo.EntityFrameworkCore.MySql 2>&1 | tail -2
dotnet add package Microsoft.EntityFrameworkCore.Design 2>&1 | tail -4 || true
grep PackageReference *.csproj
dotnet build 2>&1 | grep -m2 "error\|warn\|Warn" || true
===
leçon 19 : AddDbContextCheck, sans rien ajouter
# terminal
printf '{ "sdk": { "version": "10.0.100", "rollForward": "latestFeature" } }' > global.json
command dotnet new web -n Coquille -o . > /dev/null
dotnet add package Microsoft.EntityFrameworkCore.Sqlite > /dev/null
echo 'using Microsoft.EntityFrameworkCore; var b = WebApplication.CreateBuilder(args); b.Services.AddDbContext<C>(o => o.UseSqlite("Data Source=x.db")); b.Services.AddHealthChecks().AddDbContextCheck<C>(); var app = b.Build(); app.MapHealthChecks("/health"); app.Run(); class C(DbContextOptions<C> o) : DbContext(o) { }' > Program.cs
dotnet build 2>&1 | grep -m1 error || echo "compile"
===
leçon 18 : le tag, la version
# terminal
GITHUB_REF_NAME=v1.0.0; echo "VERSION=${GITHUB_REF_NAME#v}"
command -v trivy || echo "pas de trivy"
docker compose version --short
