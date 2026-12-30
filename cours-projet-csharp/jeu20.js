/* Leçon 20 — « L'habit fait le dragon », épisode 20 : une transaction interrompue, ASPNETCORE_ENVIRONMENT, ASPNETCORE_URLS, dotnet publish.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "La page brûlée",
  decor: "habit-cadeau",
  decorFin: "habit-avis",
  avant: "Le comte de Revers a acheté le costume « Quelqu'un ». Demain, à minuit, Écarlate n'aura plus rien à se mettre.",
  debut: "Samedi, veille du bal. Écarlate sait. Elle a fait de la soupe pour tout le monde. « J'irai quand même, dit-elle. — Comme tu es ? — Comme je suis. » Sur la table, il y a la page brûlée : un morceau du vieux registre. Une seule nuit, celle où la loi est tombée. Une seule sorte de costume. <em>Habit d'humain.</em> Quarante-deux fois.",
  but: "Comprendre la page, puis mettre la maison en ligne avant minuit.",
  etapes: [
    {
      type: "toucher",
      recit: "Quarante-deux dragons, la même nuit. Chacun est entré seul, a payé, a signé, est reparti avec. La colonne <em>Validé</em> est vide, du haut en bas : le registre a pris feu avant la fin.",
      demande: "Combien de ventes ont vraiment eu lieu ?",
      montre: ["using var tx = await _db.Database.BeginTransactionAsync();", "_db.Ventes.AddRange(quaranteDeuxHabits);", "await _db.SaveChangesAsync();", "throw new Exception(\"au feu !\");", "// await tx.CommitAsync();"],
      choix: [
        { t: "Quarante-deux", non: "Ils ont payé, ils sont partis avec. Mais souviens-toi de ce qu'a dit Ourlet, en posant sa plume." },
        { t: "Aucune", oui: true },
        { t: "Vingt et une, la moitié", non: "Il n'y a pas de moitié. C'est tout, ou rien du tout." }
      ],
      preuve: { lang: "dotnet", dans: ["// sqlserver", "// Modele.cs", "public class Vente { public int Id { get; set; } public string Habit { get; set; } = \"\"; }", "public class Registre : DbContext { public DbSet<Vente> Ventes => Set<Vente>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer(\"Server=localhost;Database=Registre\"); }", "// Program.cs", "new Registre().Database.EnsureCreated();", "try { await LaNuit(); } catch (Exception) { }", "Console.WriteLine(new Registre().Ventes.Count() switch { 42 => \"Quarante-deux\", 0 => \"Aucune\", _ => \"Vingt et une, la moitié\" });", "async Task LaNuit() { var _db = new Registre(); var quaranteDeuxHabits = Enumerable.Range(1, 42).Select(n => new Vente { Habit = \"habit d'humain\" });", "@", "}"] },
      indices: [
        "Il manque une ligne, à la fin. Elle est là, mais personne n'a pu l'atteindre.",
        "Sans elle, la transaction défait tout.",
        "« Sans la dernière signature… »"
      ],
      reussite: "Aucune ! Trente ans qu'ils n'osent plus éternuer, chacun dans son coin, et rien n'a eu lieu. « Mais alors, ces habits, qu'est-ce qui les tient ? — L'habitude », dit Madame Popeline.",
      trouve: "Pas de <em>commit</em>, pas de vente. Même trente ans après."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Les noms, eux, ont brûlé. On ne peut pas leur écrire. Alors on l'écrit à <em>tout le monde</em>. Ourlet a préparé deux textes : l'un pour les essais, l'autre pour la vraie ville. Le serveur choisit, d'après une variable.",
      demande: "Quelle valeur choisit le vrai texte ?",
      montre: ["// appsettings.json", "{ \"Avis\": \"Ceci est un essai. Circulez.\" }", "// appsettings.Production.json", "{ \"Avis\": \"Habits d'humain : il suffit de tirer un fil.\" }", "// env ASPNETCORE_ENVIRONMENT=@"],
      reponses: ["Production"],
      faux: [
        { t: "Development", non: "Ça, c'est chez nous, avec les essais et les pages d'erreur bavardes." },
        { t: "Prod", non: "Il cherche un fichier <em>appsettings.Prod.json</em>. Il n'y en a pas, et il ne dit rien." },
        { t: "Release", non: "C'est une façon de compiler. Pas un endroit." }
      ],
      preuve: { lang: "dotnet", dans: ["@", "// app", "app.MapGet(\"/avis\", (IConfiguration c) => c[\"Avis\"]);", "// console", "Visiter(\"GET /avis\");"], sortie: "Habits d'humain : il suffit de tirer un fil." },
      indices: [
        "Regarde le nom du deuxième fichier.",
        "Le mot du milieu, entre les deux points.",
        "Avec sa majuscule."
      ],
      reussite: "<em>Il suffit de tirer un fil.</em> Pas un nom, pas un nombre. Ceux que cela regarde comprendront. Les autres croiront à une réclame pour de la mercerie.",
      trouve: "<code>appsettings.Production.json</code> passe par-dessus <code>appsettings.json</code>."
    },
    {
      type: "toucher", code: true,
      recit: "« C'est en ligne ! » Tison ouvre la page depuis la boutique : superbe. M. Galon l'ouvre depuis la rue. Rien. L'application écoute, mais elle n'écoute qu'elle-même.",
      demande: "Quelle adresse lui fait écouter toute la ville ?",
      montre: ["ASPNETCORE_URLS=@ dotnet Maison.Api.dll"],
      choix: [
        { t: "http://localhost:8080", non: "<em>localhost</em>, c'est la maison elle-même. La rue peut frapper, on ne l'entend pas." },
        { t: "http://0.0.0.0:8080", oui: true },
        { t: "0.0.0.0:8080", non: "Il manque le début, celui des adresses du web. Elle refuse de démarrer." }
      ],
      preuve: { lang: "bash", dans: ["# terminal", "echo '<Project><PropertyGroup><NuGetAudit>false</NuGetAudit></PropertyGroup></Project>' > Directory.Build.props", "{ dotnet new web -n Maison.Api -o . ; echo 'var app = WebApplication.CreateBuilder(args).Build(); app.MapGet(\"/avis\", () => \"il suffit de tirer un fil\"); app.Run();' > Program.cs; dotnet build -o sortie; } > /dev/null 2>&1", "cd sortie; port=$((20000 + $$ % 20000))", "dotnet() { ASPNETCORE_URLS=${ASPNETCORE_URLS/8080/$port} command dotnet \"$@\"; }", "{", "@", "} > /dev/null 2>&1 &", "for essai in $(seq 40); do sleep .25; curl --noproxy '*' -s http://127.0.0.1:$port/avis > /dev/null && break; kill -0 $! 2> /dev/null || break; done", "echo \"de la rue : $(curl --noproxy '*' -s http://127.0.0.2:$port/avis || echo rien)\"", "pkill -P $! 2> /dev/null; kill $! 2> /dev/null", "wait 2> /dev/null"], sortie: "de la rue : il suffit de tirer un fil" },
      indices: [
        "<em>localhost</em> veut dire « moi-même ».",
        "Quatre zéros : « d'où que l'on vienne ».",
        "Et devant, <code>http://</code>, comme toujours."
      ],
      reussite: "M. Galon lit l'avis, debout dans la neige. Il le lit deux fois. Puis il touche le premier bouton de sa veste, et rentre chez lui, très vite.",
      trouve: "<code>0.0.0.0</code> : l'application écoute sur toutes ses portes."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tout est prêt. Reste à compiler la version finale, optimisée, dans un dossier <code>./publish</code> qu'on portera au serveur. Il est onze heures du soir. Ourlet allume une bougie, et te laisse le clavier.",
      demande: "Publie en mode Release, dans <code>./publish</code>.",
      montre: ["# dans le dossier de Maison.Api", "@"],
      reponses: ["dotnet publish -c Release -o ./publish", "dotnet publish -o ./publish -c Release", "dotnet publish -c Release -o publish"],
      faux: [
        { t: "dotnet publish -c Debug -o ./publish", non: "C'est la version de l'atelier, avec les épingles encore dedans." },
        { t: "dotnet build -c Release", non: "Elle est cousue, mais pas emballée. Il faut un dossier complet, à emporter." },
        { t: "dotnet publish -c Release", non: "Publié, oui. Mais où ? Ourlet cherche encore le dossier." },
        { t: "git push -c Release -o ./publish", non: "Git range le code. Il ne le compile pas." }
      ],
      preuve: { lang: "bash", dans: ["# terminal", "echo '<Project><PropertyGroup><NuGetAudit>false</NuGetAudit></PropertyGroup></Project>' > Directory.Build.props", "{ dotnet new web -n Maison.Api -o . ; } > /dev/null 2>&1", "{", "@", "} > /dev/null 2>&1", "if [ -f publish/Maison.Api.dll ] && [ -d bin/Release ]; then echo \"prête à emporter\"; else echo \"raté\"; fi"], sortie: "prête à emporter" },
      indices: [
        "L'outil, puis « publie ».",
        "<code>-c</code> pour la configuration, <code>-o</code> pour le dossier de sortie.",
        "<code>dotnet publish -c … -o …</code>"
      ],
      reussite: "En ligne, à minuit moins une. On s'assoit, et on attend. Une heure. Deux heures. La soupe refroidit. Personne ne répond. Personne ne vient."
    }
  ],
  fin: "En face, au palais, une seule fenêtre est allumée. Le comte de Revers lit l'avis. Il le lit très longtemps. Il pose la main sur son premier bouton, tout en haut. Puis il la retire. Sur le comptoir, quelqu'un a laissé une petite lampe, pour ceux qui n'arrivent pas à dormir.",
  acquis: "Tu sais compiler, publier, et régler une application pour la vraie ville.",
  suite: "Dimanche. Cinq cents dragons de carton montent vers le palais, en se marchant sur la queue. Tison a fouillé la Penderie toute la matinée. Il n'a rien trouvé qui lui aille. Alors il y va comme ça."
};
