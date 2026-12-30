/* Leçon 21 — « Encore mardi », épisode 21 : l'examen, et la fin de l'histoire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "Sans savoir",
  decor: "mardi-deux",
  decorFin: "mardi-mercredi",
  avant: "Sur le parapet du pont, seize oiseaux de terre, tous faits le même jour. Et une petite fille qui voudrait bien avoir huit ans.",
  debut: "Minuit moins le quart. Tout est sur le plateau, sauf ce qui doit passer en premier. Céladon regarde les oiseaux. Il regarde Faïence. Il ouvre la bouche. « Attendez donc que… » commence une voix grise. « Vous, dit Céladon, très poliment, <em>taisez-vous</em>. »",
  but: "Fais cuire mercredi.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Faïence, je vous aime. Je ne sais pas ce que vous allez répondre, et je vous le dis <em>quand même</em>. » Au dos de sa tablette, il n'y a plus rien d'écrit. Barbotine ouvre la transaction.",
      demande: "C'est la toute première promesse. Qu'est-ce qui s'affiche, ligne par ligne ?",
      montre: ["using var t = jour.Database.BeginTransaction();", "var celadon = new Promesse { De = \"Céladon\" };", "Console.WriteLine(celadon.Apres == null ? \"sans savoir\" : \"après l'autre\");", "Console.WriteLine(celadon.Id);", "jour.Promesses.Add(celadon);", "jour.SaveChanges();", "Console.WriteLine(celadon.Id);"],
      reponses: ["sans savoir\n0\n1"],
      faux: [
        { t: "sans savoir\n1\n1", non: "Avant le four, pas de numéro. C'est la base qui le donne." },
        { t: "sans savoir\n0\n0", non: "Après <code>SaveChanges</code>, le numéro revient dans l'objet." },
        { t: "après l'autre\n0\n1", non: "On n'a rien mis dans <code>Apres</code>. Elle est restée vide. Enfin !" }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Promesse { public int Id { get; set; } public string De { get; set; } = \"\"; public int? ApresId { get; set; } public Promesse? Apres { get; set; } }", "public class Laveille : DbContext { public DbSet<Promesse> Promesses => Set<Promesse>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "@"] },
      indices: [
        "Qu'a-t-on rempli, en créant la promesse ? Et qu'a-t-on laissé vide ?",
        "Un <code>int</code> que personne n'a rempli, souviens-toi de l'oiseau.",
        "Après l'envoi, la première ligne d'une table neuve reçoit le premier numéro."
      ],
      reussite: "Il y en a toujours une qui passe la première. Faïence n'a plus d'assiette sous la main : elle casse un bouton de manteau. « Oui, dit-elle. Évidemment, <em>oui</em>. Grand nigaud. »",
      trouve: "La première promesse n'attend personne, et elle a un numéro : l'autre peut s'y accrocher."
    },
    {
      type: "toucher", code: true,
      recit: "Demain a levé son balai au-dessus du plateau. « On ne m'a pas invité, dit-il. <em>Jamais.</em> Onze ans que je regarde cette fête par la fenêtre. » Barbotine fronce les sourcils. Elle court au plan de table.",
      demande: "Quelle ligne lit l'étiquette de la chaise vide de la table 12 ?",
      montre: ["string etiquette = @;", "Console.WriteLine(etiquette);"],
      choix: [
        { t: "jour.Chaises.First(c => c.TableId == 12).Etiquette", non: "La première chaise de la table 12, c'est celle de Tesson. On cherche celle où personne n'est assis." },
        { t: "jour.Chaises.First(c => c.InviteId == null).Etiquette", non: "Il y a aussi deux chaises vides à la table d'honneur. Précise la table." },
        { t: "jour.Chaises.First(c => c.TableId == 12 && c.InviteId == null).Etiquette", oui: true }
      ],
      preuve: { lang: "dotnet", sortie: "Demain", dans: ["// Laveille.cs", "public class Chaise { public int Id { get; set; } public int TableId { get; set; } public int? InviteId { get; set; } public string Etiquette { get; set; } = \"\"; }", "public class Laveille : DbContext { public DbSet<Chaise> Chaises => Set<Chaise>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated(); jour.AddRange(new Chaise { Id = 1, TableId = 1, Etiquette = \"(une surprise)\" }, new Chaise { Id = 2, TableId = 1, Etiquette = \"(une surprise)\" }, new Chaise { Id = 90, TableId = 12, InviteId = 7, Etiquette = \"Tesson\" }, new Chaise { Id = 91, TableId = 12, Etiquette = \"Demain\" }); jour.SaveChanges();", "@"] },
      indices: [
        "Deux conditions : la bonne table, et personne dessus.",
        "Une clé étrangère sans personne vaut <code>null</code>.",
        "En C#, « et » s'écrit <code>&amp;&amp;</code>."
      ],
      reussite: "« <em>Demain</em> », lit Barbotine. Elle devient toute pâle. « On a cru que ça voulait dire : on verra demain… C'était votre <em>nom</em>. Elle est à vous, cette chaise. Depuis le premier jour. » Le balai tombe.",
      trouve: "La chaise vide avait un nom depuis le début. On l'avait lu de travers."
    },
    {
      type: "toucher", code: true,
      recit: "Il s'assied. Il touche la nappe, comme si elle allait disparaître. « J'ai un cadeau », dit-il enfin. Tous les bocaux qu'il n'a pas vendus. « C'est du temps. C'est pour eux. » Combien y en a-t-il ?",
      demande: "Quelle ligne les compte sans en déplacer un seul ?",
      montre: ["int cadeau = @;"],
      choix: [
        { t: "jour.Mardis.ToList().Count(m => !m.Vendu)", non: "Quatre mille bocaux sur les bras, pour les compter ? Laisse la base faire." },
        { t: "jour.Mardis.Count(m => !m.Vendu)", oui: true },
        { t: "jour.Mardis.Where(m => !m.Vendu)", non: "La question est écrite, pas posée. Et ce n'est pas un nombre." }
      ],
      preuve: { lang: "dotnet", sortie: "1663 jours neufs, 0 bocal déplacé", dans: ["// Laveille.cs", "public class Mardi { public int Id { get; set; } public bool Vendu { get; set; } }", "public class Laveille : DbContext { public DbSet<Mardi> Mardis => Set<Mardi>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "jour.Database.ExecuteSqlRaw(\"WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 4038) INSERT INTO Mardis (Vendu) SELECT i <= 2375 FROM n\");", "@", "Console.WriteLine($\"{cadeau} jours neufs, {jour.ChangeTracker.Entries().Count()} bocal déplacé\");"] },
      indices: [
        "On ne veut qu'un nombre.",
        "Où faut-il compter : chez toi, ou dans la base ?",
        "Un seul mot, avec la condition dedans, directement sur la table."
      ],
      reussite: "Mille six cent soixante-trois jours neufs, jamais servis. « Quatre ans et demi d'avance, dit Tison. Pour deux personnes aussi lentes, c'est un minimum. » Demain rit. On ne l'avait jamais entendu rire.",
      trouve: "Compter, c'est le travail de la base : un seul ordre, rien à ramener."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Minuit moins une. La première promesse est partie sans savoir. La deuxième lui répond. Il reste à donner à la première sa réponse, et à dire que c'est <em>pour de bon</em>. Tout Laveille regarde tes mains.",
      demande: "La transaction <code>t</code> est ouverte. Écris la fin, en trois lignes : la réponse dans <code>celadon.Apres</code>, l'envoi, la validation.",
      montre: ["faience.Apres = celadon;", "jour.Promesses.Add(faience);", "jour.SaveChanges();", "@"],
      reponses: ["celadon.Apres = faience;\njour.SaveChanges();\nt.Commit();", "celadon.Apres = faience;\njour.SaveChanges();\nawait t.CommitAsync();", "celadon.Apres = faience;\nawait jour.SaveChangesAsync();\nawait t.CommitAsync();"],
      faux: [
        { t: "celadon.Apres = faience;\njour.SaveChanges();", non: "Tout est dit, rien n'est validé. À la fermeture, la transaction reprend tout. Il manque le dernier mot." },
        { t: "t.Commit();", non: "Céladon attend toujours sa réponse ! D'abord elle, puis l'envoi, puis le dernier mot." },
        { t: "celadon.Apres = faience;\nt.Commit();\njour.SaveChanges();", non: "Tu valides, et seulement ensuite tu envoies la réponse, toute seule, dehors. Dans l'autre sens." },
        { t: "celadon.Apres = faience;\njour.SaveChanges();\nt.Rollback();", non: "NON ! Pas <em>maintenant</em> !" }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "Céladon, après Faïence\nFaïence, après Céladon\n3 envois, une seule décision", dans: ["// Laveille.cs", "public class Promesse { public int Id { get; set; } public string De { get; set; } = \"\"; public int? ApresId { get; set; } public Promesse? Apres { get; set; } }", "public class Laveille : DbContext { public DbSet<Promesse> Promesses => Set<Promesse>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "int ensemble = 0;", "using (var jour = new Laveille())", "{", "jour.Database.EnsureCreated(); jour.SavingChanges += (_, _) => { if (jour.Database.CurrentTransaction != null) ensemble++; };", "using var t = jour.Database.BeginTransaction();", "var celadon = new Promesse { De = \"Céladon\" }; var faience = new Promesse { De = \"Faïence\" };", "jour.Promesses.Add(celadon); jour.SaveChanges();", "@", "}", "foreach (var p in new Laveille().Promesses.Include(p => p.Apres).OrderBy(p => p.De)) Console.WriteLine($\"{p.De}, après {(p.Apres == null ? \"personne\" : p.Apres.De)}\");", "Console.WriteLine($\"{ensemble} envois, une seule décision\");"] },
      indices: [
        "Trois gestes, et le dernier est définitif.",
        "La réponse que Céladon attend, c'est <code>faience</code>.",
        "« Valider » : le même mot qu'en SQL, sur la transaction <code>t</code>."
      ],
      reussite: "Tu valides. Grand-Feu prend le plateau tout entier dans sa gueule, très doucement, et il la referme. Barbotine serre la main de Colombine. Une seconde. Deux secondes. Plus personne ne respire."
    }
  ],
  fin: "Rien. Pas de blanc. Pas de coq. Grand-Feu rouvre la gueule : tout est cuit. À l'horloge, une aiguille bouge, et il est minuit <em>une</em>. Puis, sur le toit, toc. Toc, toc. « Qu'est-ce que c'est ? » souffle Colombine. Il pleut. Il n'avait pas plu depuis onze ans. On est mercredi.",
  acquis: "Tu tiens EF Core d'un bout à l'autre : les moules, les liens, les questions, et le courage d'un <code>Commit</code>.",
  suite: "On les a mariés sous la pluie. Colombine a huit ans, et un surnom : « Enfin ». Pour la photo, la chouette a regardé tout le monde. Toi aussi. <em>Clic.</em> Sur la route du retour, tu ouvres ton agenda. Dehors, on est mardi. « Ne leur dis rien », souffle Tison."
};
