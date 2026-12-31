/* Leçon 3 — « Contre vents et petites marées », épisode 3 : une machine neuve, restore, build, test, le contrôle obligatoire, --verify-no-changes.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Ça ne m'intéresse pas",
  decor: "marees-ile-rose",
  decorFin: "marees-mains",
  avant: "La <em>Coquille</em> loue des vents aux bateaux de la Régate. À chaque escale, un grand oiseau raide est arrivé le premier.",
  debut: "Lundi. L'île est rose, et elle glisse. On y plante un drapeau, il redescend. L'oiseau, lui, ne glisse pas. Maître Radoub, contrôleur : un drapeau vert, un drapeau rouge. Il relit chaque bateau, à chaque escale. « Chez moi, ça flotte ! » proteste le commodore Pavois, du haut de <em>L'Insubmersible</em>. « Ça ne m'intéresse pas. »",
  but: "Donner au contrôleur sa liste, et la lui faire lire dans l'ordre.",
  etapes: [
    {
      type: "toucher",
      recit: "<em>L'Insubmersible</em> flotte très bien, chez Pavois. Hier, il a calé sa coque avec un vieux dictionnaire. Ce dictionnaire n'est sur aucun plan. Et Pavois l'a oublié.",
      demande: "Où faut-il essayer le bateau, pour s'en apercevoir ?",
      choix: [
        { t: "Chez Pavois : c'est là que ça marche", non: "Justement. Là, il y a le dictionnaire." },
        { t: "Chez nous : c'est mieux rangé", non: "Mieux rangé, oui. Mais nous aussi, nous avons des choses qu'on a oublié de noter." },
        { t: "Sur un quai neuf et vide, d'après les plans", oui: true }
      ],
      indices: [
        "Il ne faut pas que le dictionnaire soit là.",
        "Ni aucun autre objet que personne n'a noté.",
        "Une machine toute neuve, qu'on jettera après."
      ],
      reussite: "Radoub déplie un quai neuf, refait <em>L'Insubmersible</em> d'après ses plans, et le pose sur l'eau. Glou. Drapeau rouge. « C'est une injustice ! — C'est une machine », dit la capitaine. Elle a failli sourire.",
      trouve: "<code>runs-on: ubuntu-latest</code> : une machine neuve, jetée après chaque contrôle."
    },
    {
      type: "ordonner", code: true,
      recit: "Sa liste tient en trois lignes. Chacune compte sur le travail d'une autre, et refuse de le refaire : <code>--no-restore</code>, <code>--no-build</code>. Dans le désordre, il lève le rouge. Il a raison.",
      demande: "Range les trois commandes.",
      morceaux: ["dotnet restore", "dotnet build --no-restore -c Release", "dotnet test --no-build -c Release"],
      preuve: { lang: "atelier", dans: ["# global.json", "{ \"sdk\": { \"version\": \"10.0.100\", \"rollForward\": \"latestFeature\" } }", "# liste.sh", "set -e", "@", "# terminal", "command dotnet new xunit -n Coquille.Tests -o . > /dev/null; rm -rf obj bin", "bash liste.sh > sortie 2>&1 && grep -q \"Passed!\" sortie && echo \"drapeau vert\" || echo \"drapeau rouge\""], sortie: "drapeau vert" },
      indices: [
        "« Sans aller chercher les paquets » : c'est donc qu'ils sont déjà là.",
        "« Sans construire » : c'est donc que c'est déjà construit.",
        "On va chercher, on construit, on essaie."
      ],
      reussite: "Vert. Aller chercher le bois, monter le bateau, le secouer. Radoub ne félicite pas. Il lève l'aile, c'est tout, avec un petit bruit sec, comme une porte de placard.",
      trouve: "Restaurer, construire, essayer. Et jamais deux fois le même travail."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le rouge est levé, et Pavois passe quand même. Un drapeau n'est pas une barrière. Sur GitHub, une case ferme <code>main</code> à tout ce qui n'est pas vert. Elle veut le nom du <em>travail</em> à attendre.",
      demande: "Quel nom écrire dans la case ?",
      montre: ["name: Escale", "on: [pull_request]", "jobs:", "  verifier:", "    runs-on: ubuntu-latest", "    steps:", "      - run: dotnet test"],
      reponses: ["verifier"],
      faux: [
        { t: "Escale", non: "C'est le nom de toute la visite. On te demande celui du travail, un cran plus bas." },
        { t: "jobs", non: "« Travaux », au pluriel : c'est le titre de la liste. Lequel ?" },
        { t: "ubuntu-latest", non: "C'est le quai où il travaille. Pas son nom." },
        { t: "dotnet test", non: "C'est ce qu'il fait. Mais comment s'appelle-t-il ?" }
      ],
      preuve: { lang: "actions", dans: ["# .github/workflows/ci.yml", "@", "# terminal", "act pull_request -l 2>/dev/null | awk 'NR > 1 { print $2 }'"] },
      indices: [
        "Cherche sous <code>jobs:</code>.",
        "Le premier mot décalé, suivi de « : ».",
        "C'est un verbe, sans accent."
      ],
      reussite: "La barrière tombe sur le nez de <em>L'Insubmersible</em>. « On ne passe pas », dit-elle, enfin, c'est ce qu'on imagine. Pavois devra retrouver ce qui calait sa coque. Il a déjà commandé trois dictionnaires.",
      trouve: "Un contrôle <em>obligatoire</em>, sinon le rouge n'arrête personne."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il manque une ligne à sa liste. Toi, tu ranges ton code avant de venir. Lui doit seulement <em>regarder</em> : vert si c'est d'équerre, rouge sinon. Et surtout, ne toucher à rien.",
      demande: "Fais vérifier le format, sans rien changer.",
      montre: ["- run: @"],
      reponses: ["dotnet format --verify-no-changes"],
      faux: [
        { t: "dotnet format", non: "Il a tout rangé lui-même, sans un mot. Demain, c'est l'oiseau qui écrira ton code." },
        { t: "dotnet format --check", non: "C'est bien l'idée. Mais l'option a un nom plus long : « vérifie qu'il n'y a pas de changement »." },
        { t: "dotnet build --no-restore", non: "Elle construit. Les espaces, elle n'y a jamais fait attention." }
      ],
      preuve: { lang: "bash", dans: ["# terminal", "echo '<Project><PropertyGroup><NuGetAudit>false</NuGetAudit></PropertyGroup></Project>' > Directory.Build.props", "{ dotnet new web -n Coquille -o . ; dotnet restore ; } > /dev/null 2>&1", "cat > geste.sh <<'FIN'", "@", "FIN", "sed -i 's/^- run: //' geste.sh", "regarde() { cp Program.cs avant; bash geste.sh > /dev/null 2>&1 && echo \"$1 : vert\" || echo \"$1 : rouge\"; cmp -s Program.cs avant || echo \"il a touché au code\"; }", "printf 'var app = WebApplication.CreateBuilder(args).Build();\\napp.Run();\\n' > Program.cs; regarde \"d'équerre\"", "printf 'var app = WebApplication.CreateBuilder(args).Build();\\n   app.Run( );\\n' > Program.cs; regarde \"de travers\""], sortie: "d'équerre : vert\nde travers : rouge" },
      indices: [
        "C'est l'outil de l'autre jour, avec une option.",
        "L'option commence par « vérifie ».",
        "<code>dotnet format --verify-…</code>"
      ],
      reussite: "Un espace de trop : rouge. Sans lui : vert. Il n'a rien touché, rien dit. « Il est un peu raide », dit Tison. Radoub ne tourne pas la tête. On n'est pas sûr qu'elle tourne."
    }
  ],
  fin: "On repart. L'île fond dans notre sillage, elle est déjà plus petite. Vigie descend du mât pour la soupe. « Montre tes mains », dit la capitaine, comme à chaque fois. Elles sont propres. Toutes propres, jusqu'aux coudes. La capitaine les regarde très longtemps. <em>Fffff.</em>",
  acquis: "Tu sais ce que contrôle une CI, dans quel ordre, et sur quelle machine.",
  suite: "Mardi, on annonce une forêt. Tous les arbres ont la même taille, et penchent du même côté. « C'est le vent, dit la capitaine. — Quel vent ? » dit Tison. C'est vrai, ça. Il n'y en a pas."
};
