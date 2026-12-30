/* Leçon 1 — « Le méchant ne salue pas », épisode 1 : le framework, dotnet new, Program.cs.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "On est appelé",
  decor: "scene-rideau",
  decorFin: "scene-papier",
  debut: "Le Théâtre de la Belle-Mort ne joue qu'une pièce, depuis cinquante ans. Au cinquième acte, un dragon meurt, et la salle applaudit le chevalier. Dans vingt soirs, le roi vient. Il faut quelqu'un à la régie : toi. « Une seule règle, dit Madame Tringle. Ici, on n'entre pas en scène. On est <em>appelé</em>. »",
  but: "Ouvre le théâtre, et découvre qui appelle qui.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Une scène, ça arrive en caisse, dit Madame Tringle. Les murs, les cordes, la plomberie : tout est déjà dedans. » C'est cela, un <em>cadre de travail</em>. On n'écrit que ce qui se joue. Il te faut une API web, avec contrôleurs.",
      demande: "Quelle commande monte la scène, dans un dossier <code>Theatre</code> ?",
      montre: ["@"],
      choix: [
        { t: "dotnet run -o Theatre", non: "Lever le rideau ? Sur quoi ? Il n'y a encore que du trottoir." },
        { t: "dotnet new webapi --use-controllers", non: "Bonne caisse, mais elle s'ouvre là, au milieu de la rue. Il manque l'adresse." },
        { t: "dotnet new webapi --use-controllers -o Theatre", oui: true },
        { t: "dotnet new console -o Theatre", non: "Un théâtre sans salle : un programme de terminal. Personne ne viendra." }
      ],
      preuve: { lang: "bash", sortie: "Controllers\nProgram.cs\nTheatre.csproj\nappsettings.json", dans: ["(", "@", ") > /dev/null", "ls Theatre | grep -v 'Development\\|http\\|Properties\\|Weather\\|obj'"] },
      indices: [
        "Le verbe qui crée un projet n'est pas celui qui le lance.",
        "Il faut dire le modèle : une API web, avec ses contrôleurs.",
        "Et <code>-o</code> dit dans quel dossier."
      ],
      reussite: "La caisse s'ouvre. Des murs se déplient, des rideaux tombent, un lustre se hisse tout seul. Au fond, une porte : « Controllers ». Et un papier plié : « Program.cs ».",
      trouve: "<code>dotnet new webapi --use-controllers -o Theatre</code> crée le projet ; <code>dotnet run</code> le lance."
    },
    {
      type: "ordonner", code: true,
      recit: "Sur le papier, la marche à suivre pour lever le rideau. Cinq lignes. Quelqu'un les a découpées. « On déclare d'abord ce dont on aura besoin, dit Madame Tringle. On monte ensuite. Et l'on ouvre en dernier. »",
      demande: "Remets les lignes dans l'ordre.",
      morceaux: ["var builder = WebApplication.CreateBuilder(args);", "builder.Services.AddControllers();", "var app = builder.Build();", "app.MapControllers();", "app.Run();"],
      preuve: { lang: "dotnet", sortie: "rideau", dans: ["@", "// Scene.cs", "[ApiController, Route(\"api/scene\")]", "public class SceneController : ControllerBase { [HttpGet] public string Lever() => \"rideau\"; }", "// console", "Lire(\"GET /api/scene\");"] },
      indices: [
        "Deux temps : <code>builder</code> prépare, <code>app</code> joue.",
        "On passe de l'un à l'autre avec <code>Build()</code>.",
        "Après <code>app.Run()</code>, plus rien ne s'exécute : le théâtre est ouvert."
      ],
      reussite: "Le lustre s'allume. Quelque part, une voix de cuivre annonce : « <em>Now listening on: http://localhost:5080.</em> » Le théâtre écoute. Il n'attend plus que quelqu'un frappe à la porte.",
      trouve: "<code>builder</code> déclare, <code>Build()</code> monte, <code>app</code> branche, <code>app.Run()</code> ouvre et attend."
    },
    {
      type: "toucher",
      recit: "« Et moi, demandes-tu, j'appelle les acteurs à quel moment ? » Madame Tringle rit. Elle montre un tube de cuivre, au-dessus de ta tête. « Tu n'appelles personne. Tu écris ce qu'on doit faire. Et tu attends. »",
      demande: "Alors, qui appelle qui ?",
      choix: [
        { t: "Ton code appelle le framework, quand il en a besoin.", non: "Ça, c'est une bibliothèque : une boîte à outils, où l'on se sert." },
        { t: "Le framework appelle ton code, au bon moment.", oui: true },
        { t: "Personne : tout se joue de haut en bas, une fois.", non: "Ça, c'était en console. Ici, le rideau se lève chaque fois qu'on frappe." }
      ],
      indices: [
        "Le tube de cuivre parle, et toi, tu écoutes.",
        "C'est l'inverse d'une boîte à outils.",
        "On appelle cela l'<em>inversion de contrôle</em>."
      ],
      reussite: "Le tube grésille. « <em>Régie. Acte un. C'est à vous.</em> » Tu sursautes, tu tires une corde, au hasard. C'était la bonne. Tison, dans les cintres, applaudit avec les pieds.",
      trouve: "Avec un framework, on ne mène pas la danse : c'est lui qui appelle ton code. C'est l'inversion de contrôle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le lendemain, le papier a disparu, et le rideau refuse de se lever. Il te reste le début, et la fin. Au milieu, un trou de deux lignes, et quatre cents personnes qui toussent.",
      demande: "En deux lignes : fabrique <code>app</code>, puis relie les adresses aux contrôleurs.",
      montre: ["var builder = WebApplication.CreateBuilder(args);", "builder.Services.AddControllers();", "@", "app.Run();"],
      reponses: ["var app = builder.Build();\napp.MapControllers();", "WebApplication app = builder.Build();\napp.MapControllers();"],
      faux: [
        { t: "var app = builder.Build();", non: "Le théâtre ouvre, et toutes les portes donnent sur un mur : 404. Il manque la ligne qui relie." },
        { t: "app.MapControllers();\nvar app = builder.Build();", non: "Tu branches <code>app</code> avant de l'avoir fabriquée. D'abord monter, ensuite relier." },
        { t: "var app = builder.Build();\napp.AddControllers();", non: "<code>Add…</code>, c'est pour déclarer, côté <code>builder</code>. Ici, on relie les adresses : <code>Map…</code>" },
        { t: "var app = WebApplication.CreateBuilder(args);\napp.MapControllers();", non: "Un second constructeur ? Tu en as déjà un. Demande-lui de construire." }
      ],
      preuve: { lang: "dotnet", sortie: "rideau", dans: ["@", "// Scene.cs", "[ApiController, Route(\"api/scene\")]", "public class SceneController : ControllerBase { [HttpGet] public string Lever() => \"rideau\"; }", "// console", "Lire(\"GET /api/scene\");"] },
      indices: [
        "Le constructeur s'appelle <code>builder</code>. Son verbe veut dire « construire ».",
        "Le résultat se range dans <code>app</code>.",
        "Puis <code>app</code> relie les contrôleurs : <code>Map</code>, et leur nom."
      ],
      reussite: "Trois coups. Le rideau se lève. Au cinquième acte, le chevalier frappe, et Vésuve l'Effroyable meurt. Cela dure vingt minutes. Il y a trois râles. La salle, debout, acclame le chevalier."
    }
  ],
  fin: "Le rideau tombe. Dans le noir, le dragon mort ouvre un œil. « Ils sont partis ? » Il se relève, époussette ses genoux, et boit une gorgée de chocolat. « Le deuxième râle, dit-il, soucieux. Il était bien, le deuxième râle ? »",
  acquis: "Tu sais créer un projet ASP.NET Core, lire Program.cs, et dire qui appelle qui.",
  suite: "Tout le monde rentre se coucher. Sur ta table, à la régie, quelqu'un a laissé un papier. Quelques mots, au crayon, d'une écriture qui tremble : « Un soir, il ne se relèvera pas. »"
};
