/* Leçon 17 — « Contre vents et petites marées », épisode 17 : l'image du dernier étage, USER app, trivy, COPY --from.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Vingt-cinq litres",
  decor: "marees-fond",
  decorFin: "marees-gravure",
  avant: "La mer n'est plus qu'un bras d'eau. Pavois rêve devant la Chaîne. La capitaine et Vigie échangent des regards.",
  debut: "Lundi. On touche. Sous la quille, le fond est gris, lisse, et il sonne creux. « Allégez », dit la capitaine. Dans la cale, il y a l'application, les vents… et toute une <em>usine</em> : scies, plans, pots de colle, trois établis. « Qui a emporté tout ça ? » Tison étudie le plafond avec beaucoup d'intérêt.",
  but: "Ne garder que ce qui fait avancer, et laisser à quai ce qui a servi à construire.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "On travaille en deux étages. Au premier, l'usine complète, pour construire. Au second, une caisse propre, où l'on ne pose que le résultat. Reste à choisir la caisse : elle doit savoir faire tourner un <em>site</em>, et rien de plus.",
      demande: "De quelle image part le second étage ?",
      montre: ["FROM mcr.microsoft.com/dotnet/@:10.0", "WORKDIR /app"],
      choix: [
        { t: "sdk", non: "Elle marche ! Avec l'usine entière dedans : un gigaoctet de scies. On racle toujours." },
        { t: "aspnet", oui: true },
        { t: "runtime", non: "Trop légère : elle fait tourner un programme, mais pas un site. Il lui manque le morceau qui parle au web." }
      ],
      preuve: { lang: "dockerfile", dans: ["# src/Regate/Regate.csproj", "<Project Sdk=\"Microsoft.NET.Sdk.Web\"><PropertyGroup><TargetFramework>net10.0</TargetFramework><ImplicitUsings>enable</ImplicitUsings></PropertyGroup></Project>", "# src/Regate/Program.cs", "var app = WebApplication.CreateBuilder(args).Build(); app.MapGet(\"/\", () => \"on navigue\"); app.Run();", "# Dockerfile", "FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build", "WORKDIR /src", "COPY src/Regate/ .", "RUN dotnet publish -c Release -o /app", "@", "COPY --from=build /app .", "ENTRYPOINT [\"dotnet\", \"Regate.dll\"]", "# terminal", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null 2>&1 || { echo \"la caisse ne se ferme pas\"; exit 0; }", "docker run -d --name $COMPOSE_PROJECT_NAME-c -p 127.0.0.1::8080 $COMPOSE_PROJECT_NAME > /dev/null", "for i in $(seq 1 20); do dit=$(curl -s \"http://$(docker port $COMPOSE_PROJECT_NAME-c 8080 2> /dev/null | head -1)/\") && [ -n \"$dit\" ] && break; sleep .5; done", "docker rm -f $COMPOSE_PROJECT_NAME-c > /dev/null; printf \"%s\" \"${dit:-on coule}\"", "echo \", $(docker run --rm --entrypoint dotnet $COMPOSE_PROJECT_NAME --list-sdks | wc -l) usine à bord\""], sortie: "on navigue, 0 usine à bord" },
      indices: [
        "On ne construit plus rien, à cet étage.",
        "Mais c'est un site web : il faut de quoi servir des pages.",
        "Son nom, c'est celui de la technologie."
      ],
      reussite: "Les établis restent à quai. La caisse a perdu les trois quarts de son poids. La <em>Coquille</em> remonte, d'un doigt. Tison soupire : il aimait bien le troisième établi.",
      trouve: "Construire avec <code>sdk</code>, livrer avec <code>aspnet</code>."
    },
    {
      type: "toucher",
      recit: "Un pirate finit toujours par trouver un trou. La question, c'est ce qu'il peut faire <em>ensuite</em>. L'image fournit un simple matelot, sans aucun pouvoir. On lui confie la barre.",
      demande: "Le pirate essaie d'écrire dans /etc. Que se passe-t-il ?",
      montre: ["FROM mcr.microsoft.com/dotnet/aspnet:10.0", "USER app", "# par le trou, le pirate lance : touch /etc/pavillon-noir"],
      choix: [
        { t: "Refusé : il n'a que les droits du matelot", oui: true },
        { t: "C'est écrit : il est dans la place", non: "Avec <code>root</code> à la barre, oui. Relis la seconde ligne." },
        { t: "Le conteneur s'arrête tout de suite", non: "Il continue. Il n'a rien remarqué. Le pirate, si." }
      ],
      preuve: { lang: "dockerfile", dans: ["# Dockerfile", "@", "# terminal", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null", "docker run --rm $COMPOSE_PROJECT_NAME touch /etc/pavillon-noir 2> /dev/null && echo \"C'est écrit : il est dans la place\" || echo \"Refusé : il n'a que les droits du matelot\""] },
      indices: [
        "Qui est à la barre ? Le programme tourne sous son nom.",
        "Le pirate hérite de ses droits. Ni plus, ni moins.",
        "Et ce matelot-là n'a pas le droit d'écrire dans <code>/etc</code>."
      ],
      reussite: "Le pirate a trouvé un trou, et derrière le trou, un placard à balais. Il repart. Il a pris un balai.",
      trouve: "<code>USER app</code> : le moindre privilège. Une faille n'obtient presque rien."
    },
    {
      type: "toucher",
      recit: "On passe la caisse à la loupe. <code>trivy</code> connaît toutes les failles déjà publiées. Ce matin, il en trouve une HIGH, et une CRITICAL. On lui avait dit : <code>--exit-code 1 --severity CRITICAL</code>.",
      demande: "Qu'est-ce qui arrête la chaîne ?",
      choix: [
        { t: "Les deux failles", non: "La HIGH mérite qu'on s'en occupe. Mais on ne lui a demandé de se fâcher que pour l'autre." },
        { t: "La CRITICAL", oui: true },
        { t: "Rien : il prévient, c'est tout", non: "Regarde le « 1 » : il fait échouer le travail. C'est à ça qu'il sert." }
      ],
      indices: [
        "La première option le rend capable d'arrêter tout.",
        "La seconde dit pour quel genre de faille.",
        "Il n'y en a qu'un seul d'écrit."
      ],
      reussite: "Aile rouge. On reconstruit sur une image toute fraîche : la faille était dans la couche du dessous. Aile verte. Devant Radoub, trois pas de fond tout sec. Ce matin encore, c'était la mer.",
      trouve: "On ne publie jamais une image où l'on connaît une faille critique."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tout est prêt. Au premier étage, l'application est publiée dans <code>/app</code>. Au second, une caisse vide attend, propre comme un sou neuf. Il manque le geste qui passe de l'un à l'autre.",
      demande: "Copie ici le dossier /app de l'étage build.",
      montre: ["FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build", "WORKDIR /src", "COPY src/Regate/ .", "RUN dotnet publish -c Release -o /app", "", "FROM mcr.microsoft.com/dotnet/aspnet:10.0", "WORKDIR /app", "@", "USER app", "ENTRYPOINT [\"dotnet\", \"Regate.dll\"]"],
      reponses: ["COPY --from=build /app .", "COPY --from=build /app ./"],
      faux: [
        { t: "COPY /app .", non: "Tu cherches <code>/app</code> sur le quai. Il est dans l'autre étage : dis lequel." },
        { t: "COPY --from=build /src .", non: "Voilà les plans, et pas le bateau. C'est exactement ce qu'on voulait laisser." },
        { t: "COPY . .", non: "Tout le quai, avec les mouettes." },
        { t: "COPY --from=sdk /app .", non: "L'étage a un <em>petit nom</em>, au bout de sa première ligne." }
      ],
      preuve: { lang: "dockerfile", dans: ["# src/Regate/Regate.csproj", "<Project Sdk=\"Microsoft.NET.Sdk.Web\"><PropertyGroup><TargetFramework>net10.0</TargetFramework><ImplicitUsings>enable</ImplicitUsings></PropertyGroup></Project>", "# src/Regate/Program.cs", "var app = WebApplication.CreateBuilder(args).Build(); app.MapGet(\"/\", () => \"on navigue\"); app.Run();", "# Dockerfile", "@", "# terminal", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null 2>&1 || { echo \"la caisse ne se ferme pas\"; exit 0; }", "docker run -d --name $COMPOSE_PROJECT_NAME-c -p 127.0.0.1::8080 $COMPOSE_PROJECT_NAME > /dev/null", "for i in $(seq 1 20); do dit=$(curl -s \"http://$(docker port $COMPOSE_PROJECT_NAME-c 8080 2> /dev/null | head -1)/\") && [ -n \"$dit\" ] && break; sleep .5; done", "docker rm -f $COMPOSE_PROJECT_NAME-c > /dev/null; printf \"%s\" \"${dit:-on coule}\""], sortie: "on navigue" },
      indices: [
        "Le mot, c'est <code>COPY</code>, comme d'habitude.",
        "Avec une option qui dit <em>d'où</em> : <code>--from=…</code>",
        "Puis le dossier de là-bas, puis « ici » : un point."
      ],
      reussite: "La caisse ne contient plus que ce qui sert. La <em>Coquille</em> se redresse, elle flotte, à un cheveu du fond. À un cheveu, dit Vigie, « c'est une façon de parler »."
    }
  ],
  fin: "En se penchant, Tison voit des lettres, gravées dans le fond de la mer, longues comme des bateaux : <strong>25 LITRES</strong>. « Litres de <em>quoi</em> ? » La capitaine ne répond pas. Ses épaules tremblent. Elle rit, sans faire de bruit, une main sur les yeux de Vigie. <em>Fffff.</em>",
  acquis: "Tu sais livrer léger, sans pouvoir inutile, et sans usine à bord.",
  suite: "Mardi, dernier jour. Il suffit de faire le tour de la Chaîne, et la course est finie. Pavois est parti dans la nuit. Avec une corde. Une très, très grosse corde."
};
