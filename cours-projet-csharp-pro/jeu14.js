/* Leçon 14 — « Contre vents et petites marées », épisode 14 : les couches de configuration, user-secrets, gitleaks et l'histoire, GetConnectionString.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Un mât sans bateau",
  decor: "marees-perle",
  decorFin: "marees-carte",
  avant: "Dans le miroir de la mer, la capitaine a vu des poutres. Pour la première fois, elle a posé une question à Vigie.",
  debut: "Vendredi. La capitaine et Vigie ont parlé toute la nuit, là-haut, sous une couverture. Au matin, la capitaine est redescendue. Elle a dit : « Bon. » Et puis : « Pour l'instant, ça reste entre nous. » Tison n'aime pas ça. En plus, quelqu'un a volé la carte des courants, et elle portait, au dos, le mot de passe de la base.",
  but: "Sortir les secrets du code, et savoir quoi faire quand l'un d'eux s'échappe.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Où s'amarrer ? Trois consignes, écrites sur du papier transparent, et posées l'une sur l'autre. Le fichier de base, celui de la production, et la variable donnée par le port. La dernière posée cache les autres.",
      demande: "À quel quai s'amarre-t-on ?",
      montre: ["// appsettings.json", "{ \"Quai\": \"nord\" }", "", "// appsettings.Production.json", "{ \"Quai\": \"sud\" }", "", "// env ASPNETCORE_ENVIRONMENT=Production", "// env Quai=ouest"],
      reponses: ["ouest"],
      faux: [
        { t: "nord", non: "Celui-là est tout au fond de la pile. Deux autres papiers le recouvrent." },
        { t: "sud", non: "Il cache le nord, c'est vrai. Mais on a encore posé quelque chose par-dessus." },
        { t: "les trois", non: "Le bateau serait très long. Il n'y a qu'une valeur gagnante." }
      ],
      preuve: { lang: "dotnet", dans: ["@", "// Program.cs", "var app = WebApplication.CreateBuilder(args).Build(); app.Run();", "// console", "Console.WriteLine(Service<Microsoft.Extensions.Configuration.IConfiguration>()[\"Quai\"]);"] },
      indices: [
        "Les fichiers d'abord, l'environnement par-dessus.",
        "Celui de la production recouvre celui de base.",
        "Et la variable d'environnement recouvre les deux."
      ],
      reussite: "Le code n'a pas changé d'une lettre. C'est le port qui a parlé en dernier. On s'amarre. Le mât fait <em>dzing</em> quand on le touche. Il est en acier, et très, très pointu dessous.",
      trouve: "Des calques : le fichier, puis celui de l'environnement, puis la variable."
    },
    {
      type: "toucher", code: true,
      recit: "Chez toi, pour travailler, il te faut le vrai mot de passe. Pas dans le dossier du projet : il finirait dans le coffre du bord, avec le reste. .NET a une cachette, <em>hors</em> du dossier.",
      demande: "Quelle commande y range la chaîne de connexion ?",
      montre: ["@ \"ConnectionStrings:Default\" \"Server=bdd;Password=embruns\""],
      choix: [
        { t: "dotnet add package", non: "On va chercher un paquet nommé « ConnectionStrings:Default ». Le magasin est perplexe." },
        { t: "echo >> appsettings.json", non: "Tout droit dans le dossier. Au prochain enregistrement, le cuisinier a sa chanson." },
        { t: "dotnet user-secrets set", oui: true }
      ],
      preuve: { lang: "bash", dans: ["# terminal", "export HOME=\"$PWD/maison\" DOTNET_CLI_HOME=\"$PWD/maison\"; mkdir -p maison bateau; cd bateau", "page Coquille.csproj '<Project Sdk=\"Microsoft.NET.Sdk.Web\"><PropertyGroup><TargetFramework>net10.0</TargetFramework><UserSecretsId>coquille</UserSecretsId></PropertyGroup></Project>'", "{", "@", "} > /dev/null 2>&1", "echo \"dans le dossier : $(grep -rl embruns . | wc -l), dans la cachette : $(grep -rl embruns ../maison 2>/dev/null | wc -l)\""], sortie: "dans le dossier : 0, dans la cachette : 1" },
      indices: [
        "La cachette appartient à celui qui travaille : « utilisateur ».",
        "On y pose une valeur : <code>set</code>.",
        "« Secrets de l'utilisateur », en anglais, avec un tiret."
      ],
      reussite: "Rien dans le dossier, tout dans la cachette. Le cuisinier fouille, ne trouve rien, et retourne à ses oignons. Il fredonne, vexé.",
      trouve: "<code>dotnet user-secrets set</code> : les secrets de travail, hors du dépôt."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le vieux mot de passe, lui, a dormi dans le dépôt. Tison a effacé la ligne, et enregistré. « Voilà, plus rien ! » Radoub fait venir <code>gitleaks</code>. Il ne lit pas la page d'aujourd'hui. Il lit <em>toute</em> l'histoire.",
      demande: "Combien de fuites annonce-t-il ?",
      montre: ["git log --oneline", "# c2f1 chore: on efface la clé", "# 9ab0 feat: les courants, avec la clé dedans", "gitleaks detect --source . --redact --exit-code 1", "# WRN leaks found: ?"],
      reponses: ["1"],
      faux: [
        { t: "0", non: "La clé n'est plus dans la page. Mais elle est toujours dans la page d'avant, et n'importe qui peut la relire." },
        { t: "2", non: "Le second enregistrement l'<em>enlève</em>. Elle n'est entrée qu'à un seul moment." }
      ],
      preuve: { lang: "atelier", dans: ["# terminal", "git init -q .; git config user.name t; git config user.email t@t.t", "printf 'base:\\n  password: \"%s\"\\n' \"$(printf embruns | sha1sum | cut -c1-40)\" > courants.yml; git add .; git commit -qm \"feat: les courants, avec la clé dedans\"", "echo 'base: {}' > courants.yml; git add .; git commit -qm \"chore: on efface la clé\"", "{", "@", "} > ../sortie 2>&1 || true", "grep -o \"leaks found: [0-9]*\" ../sortie | grep -o \"[0-9]*\" || echo 0"] },
      indices: [
        "Effacer une ligne n'efface pas les enregistrements d'avant.",
        "La clé est entrée dans l'histoire à un moment précis.",
        "Compte ce moment-là."
      ],
      reussite: "Un secret sorti est un secret perdu. On ne réécrit pas l'histoire : on change la serrure. L'ancien mot de passe ne vaut plus rien. Le voleur a une très belle clé, et plus de porte.",
      trouve: "Un secret qui a fui est mort : on le révoque, puis on en fait un autre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à lire la chaîne de connexion. Le code ne doit pas savoir d'où elle vient : cachette ici, variable là-bas. Il demande à <code>builder.Configuration</code>, et il prend la couche qui gagne.",
      demande: "Lis la chaîne de connexion nommée Default.",
      montre: ["var chaine = @;"],
      reponses: ["builder.Configuration.GetConnectionString(\"Default\")", "builder.Configuration[\"ConnectionStrings:Default\"]"],
      faux: [
        { t: "builder.Configuration[\"Default\"]", non: "Tu cherches à la racine. Elle est rangée un étage plus bas, avec les chaînes de connexion." },
        { t: "\"Server=bdd;Password=embruns\"", non: "Et nous voilà revenus au dos de la carte." },
        { t: "Environment.GetEnvironmentVariable(\"ConnectionStrings__Default\")", non: "Ça marche au port, et pas chez toi : tu ne regardes qu'un seul papier de la pile." }
      ],
      preuve: { lang: "dotnet", dans: ["// appsettings.json", "{ \"ConnectionStrings\": { \"Default\": \"Server=quai\" } }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args);", "@", "Console.WriteLine(chaine ?? \"rien\");"], sortie: "Server=quai" },
      indices: [
        "Une méthode exprès, sur la configuration.",
        "« Obtenir la chaîne de connexion », en anglais, tout attaché.",
        "Son nom, entre parenthèses et entre guillemets."
      ],
      reussite: "Le code ne connaît plus aucun secret. Il sait seulement comment le demander. « Comme moi, dit la capitaine à Vigie. Je sais demander, maintenant. »"
    }
  ],
  fin: "La carte volée ? Vigie en a dessiné une autre, de mémoire. Elle est ronde. Toute la mer tient dedans, avec un bord tout autour, et la Chaîne au milieu. La capitaine la plie en quatre, dans sa poche, contre son cœur. <em>Fffff.</em>",
  acquis: "Tu sais où vit un secret, et quoi faire quand il s'est sauvé.",
  suite: "Samedi, le brouillard. Tiède. Il sent le citron, et quelque chose que Tison connaît bien. Une passerelle d'argent traverse la brume, creuse au bout. Quelque part là-dedans, quelqu'un tousse."
};
