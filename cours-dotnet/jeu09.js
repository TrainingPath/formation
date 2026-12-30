/* Leçon 9 — « Le méchant ne salue pas », épisode 9 : migrations, Add, SaveChangesAsync, FindAsync.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "L'arbre numéro trois",
  decor: "scene-arbre",
  decorFin: "scene-nuit",
  avant: "Au vestiaire, au crochet 8, pend un manteau d'enfant que personne n'a réclamé depuis cinquante ans. Et au Magasin, la nuit, on entre toujours : à 2 h 04, puis à 3 h 05.",
  debut: "« Il faut quelqu'un qui surveille sans qu'on le voie, dis-tu. Quelqu'un qui sache ne pas bouger. » Tison lève la patte si haut qu'il se décroche une épaule. Il a un costume d'arbre. Il a répété toute l'année. Il prendra des notes, promet-il. Des notes <em>qui restent</em>.",
  but: "Fais que les notes de Tison soient encore là au matin.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Les notes n'ont pas encore de table. La classe <code>Note</code> existe, dans le code. En base, rien. D'abord on fait écrire le plan. Ensuite on l'applique. Pour une fois, il n'y a pas de maçon entre les deux.",
      demande: "En deux commandes : crée la migration <code>CreationNotes</code>, puis applique-la à la base.",
      montre: ["# dans le dossier du projet", "@"],
      reponses: ["dotnet ef migrations add CreationNotes\ndotnet ef database update"],
      faux: [
        { t: "dotnet ef migrations add CreationNotes", non: "Le plan est écrit, bien rangé dans <code>Migrations</code>. Et la base n'a toujours pas de table." },
        { t: "dotnet ef database update\ndotnet ef migrations add CreationNotes", non: "Tu appliques des plans qui n'existent pas encore, puis tu les écris." },
        { t: "dotnet ef add migration CreationNotes\ndotnet ef database update", non: "L'ordre des mots compte : l'outil range par sujet. <code>migrations</code> d'abord, puis le geste." },
        { t: "dotnet ef migrations add CreationNotes\ndotnet ef migrations update", non: "Ce qu'on met à jour, ce n'est pas le plan : c'est la base. <code>database</code>." }
      ],
      preuve: { lang: "bash", affiche: true, sortie: "Notes : Id, Heure, Odeur", dans: ["mkdir theatre; cd theatre", "page Program.cs 'var builder = WebApplication.CreateBuilder(args);' 'builder.Services.AddDbContext<Archives>(o => o.UseSqlite(\"Data Source=t.db\"));' 'var app = builder.Build();' 'app.Run();'", "page Archives.cs 'public class Note { public int Id { get; set; } public string Heure { get; set; } = \"\"; public string Odeur { get; set; } = \"\"; }' 'public class Archives(DbContextOptions<Archives> o) : DbContext(o) { public DbSet<Note> Notes => Set<Note>(); }'", "(", "@", ") > /dev/null", "python3 -c 'import sqlite3; print(\"Notes :\", \", \".join(l[1] for l in sqlite3.connect(\"t.db\").execute(\"PRAGMA table_info(Notes)\")) or \"pas de table\")'"] },
      indices: [
        "L'outil s'appelle <code>dotnet ef</code>.",
        "Le plan : <code>migrations add</code>, et un nom.",
        "L'application : <code>database update</code>."
      ],
      reussite: "Une table, trois colonnes. « Odeur ? » demandes-tu. « C'est mon idée, dit Tison. Dans le noir, on ne voit pas les gens. Mais on les <em>sent</em>. » Il s'enferme au Magasin, les branches écartées.",
      trouve: "<code>migrations add</code> écrit le plan, <code>database update</code> l'applique. La base suit le code."
    },
    {
      type: "toucher", code: true,
      recit: "Première nuit. À l'aube, Tison jaillit : « J'ai tout noté ! » La table est vide. Il a pourtant écrit. Il a fait <code>Add</code>. Il a même appuyé fort.",
      demande: "Quelle ligne manquait à la fin ?",
      montre: ["_archives.Notes.Add(note);", "@"],
      choix: [
        { t: "await _archives.Notes.ToListAsync();", non: "Relire la table ne l'aide pas à se remplir." },
        { t: "_archives.Notes.Add(note);", non: "Deux fois « à écrire », et toujours rien d'écrit." },
        { t: "await _archives.SaveChangesAsync();", oui: true }
      ],
      preuve: { lang: "dotnet", sortie: "notes en base : 1", dans: ["// Archives.cs", "public class Note { public int Id { get; set; } public string Heure { get; set; } = \"\"; }", "public class Archives : DbContext { protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); public DbSet<Note> Notes => Set<Note>(); }", "// Program.cs", "var _archives = new Archives(); _archives.Database.EnsureCreated();", "var note = new Note { Heure = \"2 h 04\" };", "@", "Console.WriteLine(\"notes en base : \" + new Archives().Notes.Count());"] },
      indices: [
        "<code>Add</code> marque la note : « à écrire ». Rien n'est parti.",
        "Un seul geste envoie tout ce qui est marqué.",
        "En anglais : « enregistrer les changements »."
      ],
      reussite: "« <em>Add</em>, c'est lever la plume, dit Pacotille. <em>Save</em>, c'est la poser. » Tison baisse les branches. Une nuit entière, debout dans un pot, la plume en l'air.",
      trouve: "Rien ne part en base avant <code>await _context.SaveChangesAsync()</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Pour être sûr qu'il a compris, tu lui fais lire ceci, dans son pot. La dernière ligne interroge la vraie base. Attention : le dernier geste n'a pas été suivi de son enregistrement.",
      demande: "Combien de notes la base contient-elle ?",
      montre: ["_archives.Notes.Add(new Note { Heure = \"2 h 04\" });", "_archives.Notes.Add(new Note { Heure = \"3 h 05\" });", "await _archives.SaveChangesAsync();", "var premiere = await _archives.Notes.FindAsync(1);", "_archives.Notes.Remove(premiere!);", "Console.WriteLine(await _archives.Notes.CountAsync());"],
      reponses: ["2"],
      faux: [
        { t: "1", non: "<code>Remove</code> n'a fait que marquer la note « à supprimer ». Rien n'est parti." },
        { t: "0", non: "Les deux <code>Add</code> ont bien été enregistrés, à la troisième ligne." },
        { t: "3", non: "Deux ajouts, un seul enregistrement : ils partent ensemble, une fois." }
      ],
      preuve: { lang: "dotnet", dans: ["// Archives.cs", "public class Note { public int Id { get; set; } public string Heure { get; set; } = \"\"; }", "public class Archives : DbContext { protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); public DbSet<Note> Notes => Set<Note>(); }", "// Program.cs", "var _archives = new Archives(); _archives.Database.EnsureCreated();", "@"] },
      indices: [
        "Que contient la base juste après <code>SaveChangesAsync</code> ?",
        "<code>Remove</code> marque. Il n'envoie rien.",
        "Et après lui, aucun enregistrement."
      ],
      reussite: "« Deux », dit l'arbre. Il est prêt. Deuxième nuit. Tu laisses la porte du Magasin entrouverte, la largeur d'une moustache, et tu vas te coucher sans dormir du tout.",
      trouve: "<code>Add</code> et <code>Remove</code> marquent ; <code>SaveChangesAsync</code> envoie tout d'un coup."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Six heures. Deux notes, en base, pour de vrai ! La première est complète. Dans la deuxième, Tison a oublié l'odeur, tellement il était ému. « Poudre de riz », te souffle-t-il. Il faut corriger la note 2.",
      demande: "En trois lignes, avec une variable <code>note</code> : charge la note 2, mets son <code>Odeur</code> à <code>\"poudre de riz\"</code>, enregistre.",
      reponses: ["var note = await _archives.Notes.FindAsync(2);\nnote.Odeur = \"poudre de riz\";\nawait _archives.SaveChangesAsync();", "var note = await _archives.Notes.FindAsync(2);\nnote!.Odeur = \"poudre de riz\";\nawait _archives.SaveChangesAsync();"],
      faux: [
        { t: "var note = await _archives.Notes.FindAsync(2);\nnote.Odeur = \"poudre de riz\";", non: "La plume est restée en l'air. Tison te montre ses branches, éloquent." },
        { t: "var note = new Note { Id = 2, Odeur = \"poudre de riz\" };\n_archives.Notes.Add(note);\nawait _archives.SaveChangesAsync();", non: "Une deuxième note 2 ? La place est prise. Charge celle qui existe." },
        { t: "var note = await _archives.Notes.ToListAsync();\nnote.Odeur = \"poudre de riz\";\nawait _archives.SaveChangesAsync();", non: "Une liste n'a pas d'odeur. Prends <em>une</em> note, par sa clé." },
        { t: "var note = _archives.Notes.FindAsync(2);\nnote.Odeur = \"poudre de riz\";\nawait _archives.SaveChangesAsync();", non: "Il manque <code>await</code> : tu tiens une promesse de note, pas la note." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "2 h 04, savon\n3 h 05, poudre de riz", dans: ["// Archives.cs", "public class Note { public int Id { get; set; } public string Heure { get; set; } = \"\"; public string Odeur { get; set; } = \"\"; }", "public class Archives : DbContext { protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); public DbSet<Note> Notes => Set<Note>(); }", "// Program.cs", "var avant = new Archives(); avant.Database.EnsureCreated(); avant.AddRange(new Note { Heure = \"2 h 04\", Odeur = \"savon\" }, new Note { Heure = \"3 h 05\" }); avant.SaveChanges();", "var _archives = new Archives();", "@", "foreach (var n in new Archives().Notes.OrderBy(n => n.Id)) Console.WriteLine(n.Heure + \", \" + n.Odeur);"] },
      indices: [
        "Trois temps : charger, changer, enregistrer.",
        "Par la clé : <code>FindAsync</code>. Et on l'attend.",
        "EF Core remarque tout seul ce qui a changé. Il faut juste lui dire d'envoyer."
      ],
      reussite: "« Celui de deux heures avait une lampe, et sentait le savon. Il n'a pas regardé les arbres. » Tison devient tout rose. « Celle de trois heures n'avait pas de lampe. Et elle m'a dit bonsoir. »"
    }
  ],
  fin: "« À un arbre ! répète Tison. Elle est entrée, elle a dit : <em>Bonsoir, l'arbre</em>. Elle a décroché l'épée, elle en a mis une autre, et elle a refermé la porte tout doucement, pour ne pas me réveiller. »",
  acquis: "Tu sais créer une table depuis ton code, puis y ajouter, lire, modifier et supprimer pour de vrai.",
  suite: "Donc quelqu'un vient, et change l'épée. Puis quelqu'un d'autre vient, et la rechange. Chaque nuit. « L'un des deux est notre ennemi, dit Tison. Et l'autre dit bonsoir aux arbres. Mais dans quel ordre ? »"
};
