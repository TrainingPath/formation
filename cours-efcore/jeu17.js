/* Leçon 17 — « Encore mardi », épisode 17 : SaveChanges est atomique, BeginTransaction, Commit, Rollback.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "Après vous",
  decor: "mardi-promesses",
  decorFin: "mardi-minuit",
  avant: "Le premier soir, sur le pont, personne n'était méchant. Deux personnes très polies se sont dit : « Après vous. »",
  debut: "Barbotine pose les deux tablettes sur la table. « Promesse de Céladon, à cuire <em>après</em> celle de Faïence. Promesse de Faïence, à cuire <em>après</em> celle de Céladon. » Elle regarde l'une. Elle regarde l'autre. Elle s'assied très lentement. « Mais alors, dit-elle, laquelle passe la première ? »",
  but: "Trouve comment cuire deux promesses qui s'attendent.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Aucune des deux. EF Core cherche un ordre, n'en trouve pas, et répond : « circular dependency », ça tourne en rond. Sur le même plateau, il y avait aussi une invitée, qui n'avait rien demandé.",
      demande: "La base est vide au départ. Qu'est-ce qui s'affiche ?",
      montre: ["jour.Invites.Add(new Invite { Nom = \"Argile\" });", "jour.Promesses.AddRange(celadon, faience);    // chacune après l'autre", "try { jour.SaveChanges(); }", "catch (InvalidOperationException) { Console.WriteLine(\"BOUM\"); }", "Console.WriteLine(new Laveille().Invites.Count());"],
      reponses: ["BOUM\n0"],
      faux: [
        { t: "BOUM\n1", non: "Elle n'avait rien fait de mal. Mais tout part ensemble, ou rien ne part." },
        { t: "1", non: "Les deux promesses s'attendent : l'envoi échoue. Et ça s'entend." },
        { t: "0", non: "Il manque une ligne. Que fait le <code>catch</code> ?" }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Promesse { public int Id { get; set; } public string De { get; set; } = \"\"; public int? ApresId { get; set; } public Promesse? Apres { get; set; } }", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); public DbSet<Promesse> Promesses => Set<Promesse>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "var celadon = new Promesse { De = \"Céladon\" }; var faience = new Promesse { De = \"Faïence\", Apres = celadon }; celadon.Apres = faience;", "@"] },
      indices: [
        "Que se passe-t-il quand l'envoi échoue ? Suis le <code>catch</code>.",
        "Un seul <code>SaveChanges</code>, une seule fournée.",
        "Si une pièce ne passe pas, qu'arrive-t-il aux autres ?"
      ],
      reussite: "Un seul <code>SaveChanges</code>, une seule transaction : tout, ou rien. C'est une bonne règle. Mais il suffit de deux mots, au dos de deux tablettes, pour que tout un village y passe.",
      trouve: "<code>SaveChanges</code> est atomique : une seule pièce échoue, et rien n'est enregistré."
    },
    {
      type: "toucher", code: true,
      recit: "« Il y en a toujours une qui passe la première », murmure Barbotine. Il faut donc que l'une des deux n'attende personne. Dans le moule, <code>Apres</code> peut rester vide : c'est prévu.",
      demande: "Quelle version passe au four, et garde un lien entre les deux ?",
      montre: ["@", "jour.Promesses.AddRange(celadon, faience);", "jour.SaveChanges();"],
      choix: [
        { t: "celadon.Apres = faience;\nfaience.Apres = celadon;", non: "C'est la version de tous les soirs. BOUM." },
        { t: "celadon.Apres = null;\nfaience.Apres = null;", non: "Deux promesses qui s'ignorent. Ça cuit très bien. Ça ne fait pas un mariage." },
        { t: "celadon.Apres = null;\nfaience.Apres = celadon;", oui: true }
      ],
      preuve: { lang: "dotnet", sortie: "Céladon, après personne\nFaïence, après Céladon", dans: ["// Laveille.cs", "public class Promesse { public int Id { get; set; } public string De { get; set; } = \"\"; public int? ApresId { get; set; } public Promesse? Apres { get; set; } }", "public class Laveille : DbContext { public DbSet<Promesse> Promesses => Set<Promesse>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "var celadon = new Promesse { De = \"Céladon\" }; var faience = new Promesse { De = \"Faïence\" };", "@", "foreach (var p in new Laveille().Promesses.Include(p => p.Apres).OrderBy(p => p.De)) Console.WriteLine($\"{p.De}, après {(p.Apres == null ? \"personne\" : p.Apres.De)}\");"] },
      indices: [
        "Si chacune attend l'autre, ça tourne en rond.",
        "Si aucune n'attend l'autre, elles n'ont plus rien à voir.",
        "Une vide, une remplie."
      ],
      reussite: "L'une des deux part <em>sans savoir</em>, avec un vide là où l'autre aura une réponse. <code>null</code> : « je ne sais pas encore, et j'y vais quand même ». Barbotine a les yeux qui brillent.",
      trouve: "Une clé étrangère vide permet à l'une des deux de passer la première."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Et si l'autre dit non ? demande Tison. On aura l'air bête. » Pas dans une transaction : tant qu'elle n'est pas validée, on peut tout reprendre. Vous essayez, tous les deux, pour voir.",
      demande: "La base est vide au départ. Qu'est-ce qui s'affiche ?",
      montre: ["using var t = jour.Database.BeginTransaction();", "jour.Promesses.Add(celadon);", "jour.SaveChanges();", "Console.WriteLine(jour.Promesses.Count());", "t.Rollback();", "Console.WriteLine(jour.Promesses.Count());"],
      reponses: ["1\n0"],
      faux: [
        { t: "1\n1", non: "<code>Rollback</code> reprend tout, même ce qui était déjà enregistré." },
        { t: "0\n0", non: "À l'intérieur de la transaction, la promesse est bien là. Elle n'est pas encore définitive, c'est tout." },
        { t: "0\n1", non: "C'est l'inverse. « Roll back », c'est rembobiner." }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Promesse { public int Id { get; set; } public string De { get; set; } = \"\"; }", "public class Laveille : DbContext { public DbSet<Promesse> Promesses => Set<Promesse>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "var celadon = new Promesse { De = \"Céladon\" };", "@"] },
      indices: [
        "Juste après <code>SaveChanges</code>, la promesse est-elle dans la base ?",
        "Ensuite, on rembobine la transaction.",
        "Tout ce qui s'est passé depuis son ouverture disparaît."
      ],
      reussite: "Dedans, elle existe. On rembobine, et c'est comme si rien n'avait été dit. « Donc on peut <em>essayer</em> », dit Tison. Il réfléchit. « Enfin. Eux peuvent essayer. »",
      trouve: "<code>Rollback</code> annule toute la transaction, même les <code>SaveChanges</code> déjà passés."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il faut donc plusieurs envois : la première promesse, puis la réponse. Et une seule décision : s'il en manque un, rien ne reste. Barbotine a préparé les deux gestes. À toi de les tenir ensemble.",
      demande: "En quatre lignes : ouvre une transaction <code>t</code>, appelle <code>Premiere();</code> puis <code>Reponse();</code>, et valide.",
      montre: ["// Premiere() et Reponse() finissent chacune par jour.SaveChanges()", "@"],
      reponses: ["using var t = jour.Database.BeginTransaction();\nPremiere();\nReponse();\nt.Commit();", "using var t = await jour.Database.BeginTransactionAsync();\nPremiere();\nReponse();\nawait t.CommitAsync();", "var t = jour.Database.BeginTransaction();\nPremiere();\nReponse();\nt.Commit();"],
      faux: [
        { t: "using var t = jour.Database.BeginTransaction();\nPremiere();\nReponse();", non: "Il manque le dernier mot. Sans lui, la transaction se referme, et reprend tout. Un BOUM très discret." },
        { t: "Premiere();\nusing var t = jour.Database.BeginTransaction();\nReponse();\nt.Commit();", non: "La première promesse est partie toute seule, sans filet. On ouvre <em>avant</em>." },
        { t: "using var t = jour.BeginTransaction();\nPremiere();\nReponse();\nt.Commit();", non: "C'est la base qui ouvre une transaction. Passe par la <code>Database</code> du <code>jour</code>." },
        { t: "using var t = jour.Database.BeginTransaction();\nPremiere();\nReponse();\njour.SaveChanges();", non: "<code>SaveChanges</code> envoie. Il ne valide pas une transaction que <em>tu</em> as ouverte." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "premier envoi : dans la transaction\ndeuxième envoi : dans la transaction\nen base : 2 promesses", dans: ["// Laveille.cs", "public class Promesse { public int Id { get; set; } public string De { get; set; } = \"\"; public int? ApresId { get; set; } public Promesse? Apres { get; set; } }", "public class Laveille : DbContext { public DbSet<Promesse> Promesses => Set<Promesse>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using (var jour = new Laveille())", "{", "jour.Database.EnsureCreated();", "var celadon = new Promesse { De = \"Céladon\" }; var faience = new Promesse { De = \"Faïence\" };", "string Ou() => jour.Database.CurrentTransaction == null ? \"tout seul\" : \"dans la transaction\";", "void Premiere() { jour.Promesses.Add(celadon); Console.WriteLine(\"premier envoi : \" + Ou()); jour.SaveChanges(); }", "void Reponse() { faience.Apres = celadon; jour.Promesses.Add(faience); Console.WriteLine(\"deuxième envoi : \" + Ou()); jour.SaveChanges(); }", "@", "}", "Console.WriteLine($\"en base : {new Laveille().Promesses.Count()} promesses\");"] },
      indices: [
        "On ouvre d'abord : c'est la base qui sait le faire, <code>jour.Database</code>.",
        "« Commencer une transaction », en anglais. Puis les deux appels.",
        "Pour valider, un seul mot, que tu connais déjà en SQL."
      ],
      reussite: "« Ça marche, souffle Barbotine. Ça <em>marcherait</em>. » Il suffit que l'un des deux parle le premier, sans savoir ce que l'autre répondra. Vous courez déjà vers le pont."
    }
  ],
  fin: "« Moi ? dit Céladon. <em>Sans savoir ?</em> » Il serre la rambarde. « Moi ? dit Faïence. Et s'il dit non ? » Vous avez trouvé la clé, après onze ans. Elle est toute petite, elle tient en un mot. Il est minuit moins une. Il manque le courage.",
  acquis: "Tu sais ce que protège une transaction, quand <code>SaveChanges</code> suffit, et quand en ouvrir une toi-même.",
  suite: "BOUM. Ce matin, à la première page du carnet, Tison lit : « Suis la personne qui sait ton nom. Vous êtes amis. Tu le lui as dit hier. Redis-le. » Il referme le carnet, un peu rouge. « Il paraît qu'on est amis », dit-il."
};
