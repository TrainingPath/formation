/* Leçon 6 — « Encore mardi », épisode 6 : le suivi des changements, UPDATE, DELETE, un seul SaveChanges.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "Huit ans d'un coup",
  decor: "mardi-chouette",
  decorFin: "mardi-sept",
  avant: "Un oiseau de terre a passé la nuit. Ce qu'on enregistre soi-même, avant minuit, reste. Chaque soir, vous en cuisez un de plus.",
  debut: "L'œil appartient à Sténopé, la chouette de l'atelier. Elle n'en a qu'un, bien rond. Chaque fois qu'on sort quelqu'un du registre, <em>clic</em> : elle prend son portrait. Le soir, elle compare. « Elle voit tout ce qui change », dit Barbotine. Tison se recoiffe. Elle ne cligne pas pour lui.",
  but: "Comprends la chouette. Et n'en profite pas pour tricher.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Justement, Tison a une idée. « Colombine veut huit ans ? On n'a qu'à les <em>écrire</em> ! » Trois lignes, et l'affaire est faite. La chouette a son portrait du matin. Grand-Feu reçoit un ordre.",
      demande: "Lequel ?",
      montre: ["var colombine = jour.Invites.First(i => i.Nom == \"Colombine\");", "colombine.Age = 8;", "jour.SaveChanges();", "string recu = @;      // ce que le four a reçu"],
      choix: [
        { t: "\"UPDATE Invites SET Nom = 'Colombine', Age = 8 WHERE Id = 3\"", non: "Le nom est le même que sur le portrait. Inutile de le graver une deuxième fois." },
        { t: "\"UPDATE Invites SET Age = 8 WHERE Id = 3\"", oui: true },
        { t: "\"INSERT INTO Invites (Nom, Age) VALUES ('Colombine', 8)\"", non: "Une <em>deuxième</em> Colombine ? « Une suffit », dit Barbotine." }
      ],
      preuve: { lang: "dotnet", sortie: "c'est bien cet ordre-là", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int Age { get; set; } }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\").Ecouter(); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.AddRange(new Invite { Id = 1, Nom = \"Grès\" }, new Invite { Id = 2, Nom = \"Argile\" }, new Invite { Id = 3, Nom = \"Colombine\", Age = 7 }); avant.SaveChanges();", "using var jour = new Laveille();", "@", "Console.WriteLine(recu == Ordres.Last() ? \"c'est bien cet ordre-là\" : \"ce n'est pas cet ordre-là\");"] },
      indices: [
        "Elle existe déjà en base : on ne l'insère pas, on la modifie.",
        "La chouette compare le portrait et la petite fille. Qu'est-ce qui diffère ?",
        "Une seule case a changé."
      ],
      reussite: "Une seule case, celle qui a changé. De l'autre côté de l'atelier, Colombine s'arrête au milieu d'une phrase. « J'ai huit ans », dit-elle, étonnée. « On est des <em>génies</em> », souffle Tison.",
      trouve: "<code>SaveChanges</code> compare chaque objet à son portrait, et n'écrit que la différence."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Elle regarde autour d'elle. Pas de bougies. Pas de surnom. « J'ai <em>raté</em> mon anniversaire », dit-elle, et sa lèvre se met à trembler. Tison panique, et il tripote le registre dans tous les sens.",
      demande: "En base, elle a huit ans. Qu'est-ce qui s'affiche ?",
      montre: ["var colombine = jour.Invites.First(i => i.Nom == \"Colombine\");", "colombine.Age = 7;", "colombine.Age = 8;", "Console.WriteLine(jour.SaveChanges());"],
      reponses: ["0"],
      faux: [
        { t: "1", non: "La chouette ne regarde que deux moments : le portrait, et maintenant. Huit d'un côté, huit de l'autre." },
        { t: "2", non: "Elle ne compte pas les allers-retours. Elle compare le début et la fin." },
        { t: "8", non: "<code>SaveChanges</code> rend un nombre de lignes, pas un âge." }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int Age { get; set; } }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.Add(new Invite { Nom = \"Colombine\", Age = 8 }); avant.SaveChanges();", "using var jour = new Laveille();", "@"] },
      indices: [
        "<code>SaveChanges</code> rend le nombre de lignes écrites en base.",
        "Quel âge sur le portrait ? Quel âge au moment d'enregistrer ?",
        "S'il n'y a aucune différence, il n'y a rien à écrire."
      ],
      reussite: "Rien. « Elle compare le matin et le soir, dit Barbotine. Ce qui s'est passé entre les deux, elle n'en sait rien. » Tu regardes la place, le gâteau, les guirlandes. Toute une journée.",
      trouve: "Rien de changé par rapport au portrait : aucun ordre ne part."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Pour la consoler, Barbotine la laisse remplir le plateau. Une chaise neuve, à cuire. Une assiette à corriger : il manquait un <em>t</em>. Et une cruche fendue, la numéro 5, à jeter.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["jour.Objets.Add(new Objet { Nom = \"chaise\" });", "var assiette = jour.Objets.First(o => o.Nom == \"assiete\");", "assiette.Nom = \"assiette\";", "var cruche = jour.Objets.Find(5);", "jour.Objets.Remove(cruche);", "Console.WriteLine(jour.SaveChanges());"],
      reponses: ["3"],
      faux: [
        { t: "1", non: "Un seul envoi, c'est vrai. Mais combien de lignes a-t-il touchées ?" },
        { t: "2", non: "N'oublie pas la cruche : jeter, c'est aussi un ordre." },
        { t: "6", non: "On ne compte pas les lignes du programme. On compte celles de la base." }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Objet { public int Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class Laveille : DbContext { public DbSet<Objet> Objets => Set<Objet>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.AddRange(new Objet { Id = 4, Nom = \"assiete\" }, new Objet { Id = 5, Nom = \"cruche\" }); avant.SaveChanges();", "using var jour = new Laveille();", "@"] },
      indices: [
        "Un ajout, c'est une ligne de plus dans la base.",
        "Une correction touche une ligne. Une suppression aussi.",
        "Additionne."
      ],
      reussite: "Un ajout, une correction, un adieu. « Une seule fournée pour tout le monde, dit Barbotine. Mais attention : si <em>une</em> pièce éclate, les autres y passent aussi. C'est comme ça, un four. »",
      trouve: "Un seul <code>SaveChanges</code> envoie tout le lot. Tout passe, ou rien ne passe."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Huit ans, ça ne s'écrit pas, dit Colombine en reniflant. Ça <em>arrive</em>. » Elle a raison. Il faut lui rendre ses sept ans, et aller chercher demain pour de vrai. Tison n'ose plus regarder la chouette.",
      demande: "En trois lignes (variable <code>colombine</code>, lambda <code>i</code>) : trouve l'invitée nommée « Colombine », remets son <code>Age</code> à 7, enregistre.",
      reponses: ["var colombine = jour.Invites.First(i => i.Nom == \"Colombine\");\ncolombine.Age = 7;\njour.SaveChanges();", "var colombine = jour.Invites.Single(i => i.Nom == \"Colombine\");\ncolombine.Age = 7;\njour.SaveChanges();", "var colombine = jour.Invites.FirstOrDefault(i => i.Nom == \"Colombine\");\ncolombine.Age = 7;\njour.SaveChanges();"],
      faux: [
        { t: "var colombine = jour.Invites.First(i => i.Nom == \"Colombine\");\ncolombine.Age = 7;", non: "Elle a sept ans dans ta main, et huit au registre. Il manque l'envoi." },
        { t: "var colombine = new Invite { Nom = \"Colombine\", Age = 7 };\njour.Invites.Add(colombine);\njour.SaveChanges();", non: "Elles sont deux, maintenant. L'une a sept ans, l'autre huit, et elles se disputent déjà." },
        { t: "var colombine = jour.Invites.First(i => i.Nom == \"Colombine\");\ncolombine.Age == 7;\njour.SaveChanges();", non: "Deux signes « égal », c'est demander si elle a sept ans. Un seul, c'est les lui rendre." },
        { t: "var colombine = jour.Invites.Where(i => i.Nom == \"Colombine\");\ncolombine.Age = 7;\njour.SaveChanges();", non: "Ça, c'est une question, pas une petite fille. Il faut en prendre <em>une</em>." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "Colombine : 7 ans", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int Age { get; set; } }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.Add(new Invite { Nom = \"Colombine\", Age = 8 }); avant.SaveChanges();", "using var jour = new Laveille();", "@", "foreach (var i in new Laveille().Invites) Console.WriteLine($\"{i.Nom} : {i.Age} ans\");"] },
      indices: [
        "Trois temps : lire, changer, enregistrer. Aucun <code>UPDATE</code> à écrire.",
        "Pour lire : <code>First</code>, avec une condition sur le nom.",
        "Pour changer : une simple affectation, comme sur n'importe quel objet."
      ],
      reussite: "Sept ans. Elle cligne des yeux. « Demain, j'ai huit ans ! » Et elle repart en sautillant. Tison reste assis. « On va lui trouver un mercredi, dit-il. Un <em>vrai</em>. » Il n'a pas touché au gâteau."
    }
  ],
  fin: "Le soir, tu passes devant la chouette. <em>Clic</em>, pour Barbotine. <em>Clic</em>, pour le facteur. Pour toi, rien. Son œil te traverse comme une vitre : on ne t'a jamais sorti du registre, puisque tu n'y es pas. « C'est vexant », dit Tison. C'est peut-être, surtout, une chance.",
  acquis: "Tu sais modifier et supprimer : lire, changer, enregistrer. EF Core écrit le SQL qu'il faut, et rien de plus.",
  suite: "« Si une pièce éclate, les autres y passent aussi. » La phrase te tourne dans la tête. Sur le grand plateau de minuit, il y a trois cent douze invités, des chaises, des assiettes. Et si <em>une seule</em> de ces choses, une toute petite, perdait tout le village ?"
};
