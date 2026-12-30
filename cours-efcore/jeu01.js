/* Leçon 1 — « Encore mardi », épisode 1 : tables et classes, ADO.NET à la main, la même chose avec EF Core.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "Demain s'occupe de tout",
  decor: "mardi-place",
  decorFin: "mardi-boum",
  debut: "Une invitation est tombée chez toi, roussie dans un coin : « Mariage. Mercredi. Venez. » Tison jure que ce n'est pas lui. Vous voici à Laveille, village de potiers. Guirlandes, gâteau à sept étages, et un four : un dragon, Grand-Feu, gueule ouverte. À minuit, il cuit la journée. Ce qu'il a cuit reste.",
  but: "Aide la potière du registre à tout copier avant minuit.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Barbotine a de l'argile jusqu'aux coudes. Elle tient le registre : trois cent douze invités, recopiés d'une langue dans l'autre. « En bas, on parle en lignes. En haut, on parle en objets. Au milieu, il y a moi. »",
      demande: "Quel objet dit exactement la même chose que la ligne 3 ?",
      montre: ["// table Invites :   Id | Nom       | Age", "//                    3 | Colombine |   7", "var invite = @;"],
      choix: [
        { t: "new Invite { Id = 7, Nom = \"Colombine\", Age = 3 }", non: "Trois ans ? Sous la table, quelqu'un te tire la langue. Chaque colonne a sa propriété : relis les noms." },
        { t: "new Invite { Id = 3, Nom = \"Colombine\", Age = 7 }", oui: true },
        { t: "typeof(Invite)", non: "Ça, c'est le moule. Il sert pour tous les invités. On veut <em>celle-ci</em>." }
      ],
      preuve: { lang: "dotnet", sortie: "n° 3, Colombine, 7 ans", dans: ["// Invite.cs", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int Age { get; set; } }", "// Program.cs", "@", "Console.WriteLine($\"n° {invite.Id}, {invite.Nom}, {invite.Age} ans\");"] },
      indices: [
        "Une colonne, une propriété, le même nom.",
        "Le numéro va dans <code>Id</code>, pas dans <code>Age</code>.",
        "Vérifie qui a sept ans, et quel est son numéro."
      ],
      reussite: "« C'est moi ! » dit une voix sous la table. Une petite fille, de la terre sur le nez. « J'ai sept ans. Et demain, j'en ai huit. » Elle l'annonce comme on annonce un feu d'artifice.",
      trouve: "Une table, une classe. Une ligne, un objet. Une colonne, une propriété."
    },
    {
      type: "toucher", code: true,
      recit: "Pour relire une seule table, Barbotine écrit tout ceci. Elle le fait quarante fois par jour. Cette fois, le four a toussé, et recraché la tablette. Le compilateur, lui, n'avait rien trouvé à redire.",
      demande: "Touche la ligne qui fait tout rater.",
      montre: ["using var cnx = new SqlConnection(chaine);", "cnx.Open();", "var cmd = new SqlCommand(\"SELECT Non FROM Invites\", cnx);", "using var lecteur = cmd.ExecuteReader();", "var noms = new List<string>();", "while (lecteur.Read())", "    noms.Add((string)lecteur[\"Nom\"]);"],
      choix: [
        { t: "cnx.Open();", non: "Il faut bien ouvrir la porte avant d'entrer." },
        { t: "var cmd = new SqlCommand(\"SELECT Non FROM Invites\", cnx);", oui: true },
        { t: "using var lecteur = cmd.ExecuteReader();", non: "Elle ne fait qu'envoyer la commande. C'est la commande elle-même qu'il faut relire, lettre à lettre." },
        { t: "noms.Add((string)lecteur[\"Nom\"]);", non: "Une colonne <code>Nom</code>, elle existe. Cette ligne dit vrai." }
      ],
      preuve: { lang: "dotnet", corrige: "var cmd = new SqlCommand(\"SELECT Nom FROM Invites\", cnx);", sortie: "Grès, Argile", dans: ["// Program.cs", "using SqlConnection = Microsoft.Data.Sqlite.SqliteConnection;", "using SqlCommand = Microsoft.Data.Sqlite.SqliteCommand;", "var chaine = \"Data Source=t.db\";", "using (var c = new SqlConnection(chaine)) { c.Open(); new SqlCommand(\"CREATE TABLE Invites (Nom TEXT); INSERT INTO Invites VALUES ('Grès'), ('Argile')\", c).ExecuteNonQuery(); }", "@", "Console.WriteLine(string.Join(\", \", noms));"] },
      indices: [
        "Le compilateur n'a rien vu : la faute est donc dans un endroit qu'il ne lit pas.",
        "Il ne lit pas ce qui est entre guillemets.",
        "Compare le nom de la colonne, d'une ligne à l'autre."
      ],
      reussite: "« Non », pour « Nom ». Une faute de tampon, au fond d'une phrase entre guillemets : personne ne regarde jamais là. « Et il me reste onze tables, dit Barbotine. Heureusement, Demain s'occupe de tout. »",
      trouve: "À la main, le SQL est un simple texte : rien ne le vérifie avant l'envoi."
    },
    {
      type: "toucher", code: true,
      recit: "Tu poses sur son tour un outil neuf : EF Core, un <em>ORM</em>, un traducteur. Il parle les deux langues, et fait le trajet tout seul. « Et mes sept lignes, il les dit comment ? » Elle a croisé les bras.",
      demande: "Laquelle rend la liste des invités de moins de dix ans ?",
      montre: ["var enfants = @;"],
      choix: [
        { t: "\"SELECT * FROM Invites WHERE Age < 10\"", non: "Une phrase entre guillemets. Elle est jolie, et elle ne rend rien." },
        { t: "jour.Invites.First(i => i.Age < 10)", non: "Le premier, et un seul. Les jumeaux protestent." },
        { t: "jour.Invites.Where(i => i.Age < 10).ToList()", oui: true }
      ],
      preuve: { lang: "dotnet", sortie: "Colombine, Grain, Grumeau", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int Age { get; set; } }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "jour.AddRange(new Invite { Nom = \"Colombine\", Age = 7 }, new Invite { Nom = \"Grès\", Age = 60 }, new Invite { Nom = \"Grain\", Age = 5 }, new Invite { Nom = \"Grumeau\", Age = 5 }); jour.SaveChanges();", "@", "Console.WriteLine(string.Join(\", \", enfants.Select(i => i.Nom)));"] },
      indices: [
        "<code>jour.Invites</code>, c'est la table, vue comme une collection d'objets.",
        "On garde ceux qui répondent à une condition, puis on en fait une liste.",
        "<code>Where</code>, puis <code>ToList</code>."
      ],
      reussite: "Colombine, et les jumeaux Grain et Grumeau, déjà cachés sous le gâteau. Une phrase, relue par le compilateur. Barbotine s'assied. Elle n'avait pas prévu de s'asseoir aujourd'hui.",
      trouve: "Avec EF Core, on écrit du C# ; c'est lui qui écrit le SQL."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Onze heures du soir. « Il faut savoir qui manque, dit Barbotine. Un absent, c'est un trou dans la fournée. » Grand-Feu a commencé à chauffer. Toutes les vitres du village sont orange.",
      demande: "Range dans <code>absents</code> la liste des <code>Invites</code> du <code>jour</code> (lambda : <code>i</code>) dont <code>EstLa</code> est faux.",
      montre: ["var absents = @;"],
      reponses: ["jour.Invites.Where(i => !i.EstLa).ToList()", "jour.Invites.Where(i => i.EstLa == false).ToList()"],
      faux: [
        { t: "jour.Invites.Where(i => i.EstLa).ToList()", non: "Ça, ce sont tous ceux qui sont là. Il y a du monde." },
        { t: "jour.Invites.First(i => !i.EstLa)", non: "Le premier absent, et un seul. On veut la liste." },
        { t: "jour.Invites.Where(i => !i.EstLa)", non: "La question est écrite, mais pas posée. Il manque la fin, celle qui en fait une liste." },
        { t: "Invites.Where(i => !i.EstLa).ToList()", non: "Les invités de quoi ? On passe par le <code>jour</code>." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "il manque : tante Argile", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public bool EstLa { get; set; } }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "jour.AddRange(new Invite { Nom = \"Colombine\", EstLa = true }, new Invite { Nom = \"tante Argile\" }, new Invite { Nom = \"oncle Grès\", EstLa = true }); jour.SaveChanges();", "@", "List<Invite> trous = absents;", "Console.WriteLine(\"il manque : \" + string.Join(\", \", trous.Select(i => i.Nom)));"] },
      indices: [
        "Pars de la table : <code>jour.Invites</code>.",
        "Un filtre, avec la condition « pas là » : le point d'exclamation veut dire « non ».",
        "Et à la fin, ce qui en fait une liste."
      ],
      reussite: "Tante Argile. Elle arrive en courant, sa charrette sous le bras. Tout le monde est là. Minuit. Barbotine pousse le plateau dans la gueule du four. « C'est ma première grande fournée ! » dit-elle."
    }
  ],
  fin: "Grand-Feu ferme la gueule. Un silence. Tout le village sourit. Et puis… BOUM. Tout est blanc. Un coq chante, et s'étrangle sur la dernière note. Le gâteau est entier. Les guirlandes sont neuves. Barbotine lève la tête : « Bonjour ! Vous venez pour le mariage ? »",
  acquis: "Tu sais ce que traduit un ORM : une table et une classe, une ligne et un objet, une colonne et une propriété.",
  suite: "« Je l'ai <em>mangé</em>, ce gâteau, souffle Tison. Je le sens encore. » Personne ne se souvient d'hier. Personne ne se souvient de toi. Sur la place, un monsieur très élégant passe le balai. C'est drôle : tout est propre."
};
