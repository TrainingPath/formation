/* Leçon 19 — « Contre vents et petites marées », épisode 19 : la pré-production, /health et la base, l'environnement production, pull puis up.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Je l'avais DIT",
  decor: "marees-atelier",
  decorFin: "marees-signature",
  avant: "Pavois a tiré la Chaîne. La mer s'est vidée en tournant, et quelque chose d'immense a saisi la <em>Coquille</em> par le mât.",
  debut: "Mercredi. Cinq colonnes roses : des <em>doigts</em>. La <em>Coquille</em> se pose sur une table grande comme un pays. Au-dessus, un visage, et d'énormes lunettes. Un chat aux yeux verts se lèche la moustache. À côté, une bassine de zinc, presque vide. « JE L'AVAIS DIT ! hurle Vigie. L'horizon avait un BORD ! »",
  but: "Savoir où l'on était, et décider si l'on part pour de bon.",
  etapes: [
    {
      type: "toucher",
      recit: "« Rien ne quitte mon quai sans preuve, dit Mme Échelle. Alors je vous ai fait une mer, en petit. Une tasse, un savon, une brosse. Le chat, hélas, s'est invité. »",
      demande: "Dans un projet, comment s'appelle une mer comme celle-là ?",
      choix: [
        { t: "<code>production</code>", non: "Celle-là t'attend derrière la porte. Elle est salée." },
        { t: "<code>main</code>", non: "C'est une branche, pas un endroit. On y met du code, pas des bateaux." },
        { t: "<code>staging</code>", oui: true }
      ],
      indices: [
        "On y essaie tout, tout de suite, et l'on peut recommencer.",
        "C'est la répétition générale.",
        "En français, on dit « pré-production »."
      ],
      reussite: "« C'était pour rire, alors ? » demande Tison, d'une toute petite voix. « Non, dit Mme Échelle. C'était pour de vrai. C'était petit, c'est tout. »",
      trouve: "<code>staging</code> : tout y est comme en vrai, sauf les vrais clients."
    },
    {
      type: "toucher",
      recit: "Du bout du doigt, elle touche la coque. « On ne demande pas à un bateau s'il est allumé. On lui demande s'il va <em>bien</em>. » Justement : l'application tourne. La base, elle, est restée au fond de la bassine.",
      demande: "Que répond /health ?",
      montre: ["builder.Services.AddHealthChecks()", "    .AddDbContextCheck<RegateContext>();", "var app = builder.Build();", "app.MapHealthChecks(\"/health\");"],
      choix: [
        { t: "200 Healthy", non: "L'application vit, c'est vrai. Mais on lui a appris à prendre <em>aussi</em> le pouls de la base." },
        { t: "503 Unhealthy", oui: true },
        { t: "Rien du tout", non: "Elle répond toujours. C'est même à cela qu'on voit qu'elle est honnête." }
      ],
      preuve: { lang: "dotnet", dans: ["// mysql", "// Pouls.cs", "public class RegateContext(DbContextOptions<RegateContext> o) : DbContext(o) { }", "public static class Pouls { public static IHealthChecksBuilder AddDbContextCheck<T>(this IHealthChecksBuilder b) where T : DbContext => b.Add(new(typeof(T).Name, s => new Sonde<T>(s.GetRequiredService<T>()), null, null)); }", "public class Sonde<T>(T d) : Microsoft.Extensions.Diagnostics.HealthChecks.IHealthCheck where T : DbContext { public async Task<Microsoft.Extensions.Diagnostics.HealthChecks.HealthCheckResult> CheckHealthAsync(Microsoft.Extensions.Diagnostics.HealthChecks.HealthCheckContext c, CancellationToken a = default) => await d.Database.CanConnectAsync(a) ? Microsoft.Extensions.Diagnostics.HealthChecks.HealthCheckResult.Healthy() : Microsoft.Extensions.Diagnostics.HealthChecks.HealthCheckResult.Unhealthy(); }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddDbContext<RegateContext>(o => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null));", "@", "app.Run();", "// console", "Visiter(\"GET /health\");"], sortie: "503" },
      indices: [
        "La seconde ligne ajoute une vérification.",
        "Elle demande à la base si elle répond. Elle ne répond pas.",
        "« En mauvaise santé », en anglais, avec un code dans les cinq cents."
      ],
      reussite: "Mme Échelle repêche la base à la petite cuillère, et la sèche. <code>200 Healthy</code>. Sur l'étagère, un oiseau de bois peint. « La nuit, je le posais sur l'île d'après. — Ça ne m'intéresse pas », dit Radoub.",
      trouve: "Une sonde honnête prend aussi le pouls de la base."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« La machine sait tout préparer. Mais pour <em>partir</em>, il faut que quelqu'un relise, et dise oui. » Dans les réglages, le lieu nommé <code>production</code> attend déjà une signature. Mme Échelle ne regarde ni toi, ni Pavois. Elle regarde la capitaine.",
      demande: "Attache ce travail à ce lieu-là.",
      montre: ["deployer-production:", "  needs: publier", "  runs-on: ubuntu-latest", "  @", "  steps:", "    - run: ./deployer.sh"],
      reponses: ["environment: production"],
      faux: [
        { t: "env: production", non: "Ça, ce sont les <em>variables</em>. Pour un lieu, il faut le mot entier." },
        { t: "environnement: production", non: "Presque ! En anglais, il y a une lettre de moins." },
        { t: "approval: production", non: "C'est bien ce qu'on veut. Mais on ne demande pas la signature ici : on nomme le lieu, et le lieu la réclame." }
      ],
      preuve: { lang: "actions", dans: ["# travail.yml", "@", "# terminal", "mkdir -p .github/workflows; { printf 'name: Livraison\\non: push\\njobs:\\n  publier: { runs-on: ubuntu-latest, steps: [ { run: \"true\" } ] }\\n'; sed 's/^/  /' travail.yml; } > .github/workflows/release.yml", "act -l > /dev/null 2>&1 && python3 -c 'import yaml; print(\"on attend la signature de :\", yaml.safe_load(open(\"travail.yml\"))[\"deployer-production\"][\"environment\"])' || echo \"GitHub ne comprend pas\""], sortie: "on attend la signature de : production" },
      indices: [
        "Un mot-clé, deux points, et le nom du lieu.",
        "Le mot-clé veut dire « ce qui nous entoure ».",
        "En anglais : <code>environ…</code>"
      ],
      reussite: "Tout le monde attend « Bernique ». La capitaine regarde la plume, puis la porte. Vingt ans de quai dans les jambes. « Celui-là, dit-elle enfin, on l'a essayé. » Et elle signe.",
      trouve: "La pré-production reçoit tout. La production attend un oui humain."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Sur la passerelle, à chaque pas, la <em>Coquille</em> grandit. Le serveur, lui, dort encore sur la vieille image. Va chercher la nouvelle, <em>puis</em> redémarre tout. Et qu'il te rende le clavier : dehors, on a besoin de ses deux mains.",
      demande: "Écris les deux commandes Compose, reliées par &amp;&amp;.",
      montre: ["# sur le serveur, à côté de compose.yaml", "@"],
      reponses: ["docker compose pull && docker compose up -d", "docker compose pull && docker compose up --detach"],
      faux: [
        { t: "docker compose up -d", non: "Il redémarre… sur ce qu'il a sous la main : la vieille image." },
        { t: "docker compose up -d && docker compose pull", non: "Il part, <em>puis</em> il va chercher le bon bateau. Dans l'autre sens." },
        { t: "docker compose pull && docker compose up", non: "Tout y est, sauf la petite option : le clavier ne revient jamais." },
        { t: "docker compose pull", non: "La nouvelle image est là, sur le quai. Personne n'est monté dedans." }
      ],
      preuve: { lang: "atelier", dans: ["# compose.yaml", "services:", "  app: { image: \"${REGISTRE}/regate:latest\", init: true, command: [\"sleep\", \"60\"] }", "# geste.sh", "@", "# terminal", "r=$COMPOSE_PROJECT_NAME-r; docker run -d --name $r -p 127.0.0.1::5000 registry:2 > /dev/null 2>&1; export REGISTRE=$(docker port $r 5000 | head -1)", "for i in $(seq 1 20); do curl -fs http://$REGISTRE/v2/ > /dev/null && break; sleep .5; done", "image() { printf 'FROM alpine:3\\nRUN echo \"%s\" > /version\\n' \"$1\" | docker build -q -t $REGISTRE/regate:latest - > /dev/null; }", "image \"la nouvelle\"; docker push -q $REGISTRE/regate:latest > /dev/null; image \"la vieille\"; docker compose up -d > /dev/null 2>&1", "timeout 20 bash geste.sh > /dev/null 2>&1 && echo \"clavier rendu\" || echo \"clavier occupé\"", "docker compose exec -T app cat /version; docker rm -f $r > /dev/null"], sortie: "clavier rendu\nla nouvelle" },
      indices: [
        "D'abord « tirer » l'image : <code>docker compose pull</code>",
        "Ensuite, comme le tout premier dimanche : on monte.",
        "Avec la petite option qui détache."
      ],
      reussite: "Elle répond, elle va bien. La porte s'ouvre, et il entre du vent. Pas un vent en bouteille : un vent à personne. Tison serre son écharpe. Le rouge à gauche, le vert à droite."
    }
  ],
  fin: "« Signez ici. À l'échelle. » La signature de Tison, cette fois, a la bonne taille. Sur l'étagère, une lampe à huile brûle toute seule. Neuf heures sonnent. Mme Échelle se tourne vers la lampe. Elle gonfle les joues. « <em>Ah</em> », dit Tison. « Ah », dit tout le monde.",
  acquis: "Tu sais répéter, faire signer, partir, et vérifier qu'on va bien.",
  suite: "Jeudi, la vraie. Immense, grise, et elle bouge sans demander la permission. Elle ne sent ni le thé, ni le savon. <em>L'Insubmersible</em> est là aussi, sec et vexé. Cette nuit, en cachette, Pavois lui a ajouté un étage."
};
