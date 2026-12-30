/* Leçon 21 — « L'habit fait le dragon », épisode 21 : le trajet d'une location, une requête LINQ, Remove, et la dernière signature.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "Bas les masques",
  decor: "habit-bal",
  decorFin: "habit-ciel",
  avant: "Le comte a acheté « Quelqu'un ». Écarlate va donc au bal sans costume. Et quarante-deux habits, en ville, ne tiennent plus que par l'habitude.",
  debut: "Dimanche, le bal. Tison s'est déguisé en lui-même. Au concours du meilleur dragon, il finit septième. « Pas très ressemblant », note le jury. Écarlate a le premier prix. Il est onze heures. Elle pourrait encore s'en aller. « Douze ans que je tiens les portes, dit-elle. Ce soir, j'<em>entre</em>. »",
  but: "Aller jusqu'au bout. Il ne manque que toi.",
  etapes: [
    {
      type: "ordonner",
      recit: "Un tout petit client n'a pas eu de costume. On ne va pas le laisser à la porte ! Vite, une dernière location, dans l'ordre, comme on l'a appris pendant trois semaines.",
      demande: "Range le trajet de sa demande, depuis la rue.",
      morceaux: [
        "On lit son jeton, et l'on sait qui il est",
        "On regarde s'il a le droit",
        "Le contrôleur reçoit la demande, et la passe",
        "Le service vérifie le stock, et écrit le ticket",
        "La base signe pour de bon : <strong>COMMIT</strong>"
      ],
      indices: [
        "Les deux gardes d'abord. Et dans le bon ordre, ces deux-là !",
        "Le comptoir reçoit, puis celui qui décide.",
        "La signature vient toujours en dernier."
      ],
      reussite: "Il ne restait qu'un radis. Il est ravi. Minuit ! « Bas les masques ! » Cinq cents dragons tirent sur un fil, et redeviennent des gens. Il en reste une. Rouge, immense, toute seule sur le parquet.",
      trouve: "Qui, puis le droit, puis le service, puis la signature."
    },
    {
      type: "toucher", code: true,
      recit: "« Une seule ! » triomphe le comte. Silence. Alors M. Galon ôte sa casquette, et tire sur un fil. « Moi aussi. » Mlle Percale : « Moi aussi. » Puis M. Nankin. Puis la mère Cretonne… On compte. Quarante et un.",
      demande: "La page en disait quarante-deux. Quelle condition trouve celui qui manque ?",
      montre: ["var manque = page.Where(v => @).ToList();", "Console.WriteLine(string.Join(\", \", manque.Select(v => v.Habit)));"],
      choix: [
        { t: "venus.Contains(v.Numero)", non: "Ceux-là sont là. Ils font même beaucoup de fumée." },
        { t: "!venus.Contains(v.Numero)", oui: true },
        { t: "v.Numero == 42", non: "Le dernier de la page ? Il est au buffet, avec ses ailes dans la crème." }
      ],
      preuve: { lang: "dotnet", dans: ["// Program.cs", "var page = Enumerable.Range(1, 42).Select(n => new Vente(n, n == 1 ? \"un manteau gris, boutonné jusqu'au menton\" : n == 42 ? \"une robe à pois\" : \"un habit d'humain\")).ToList();", "var venus = Enumerable.Range(2, 41).ToList();", "@", "record Vente(int Numero, string Habit);"], sortie: "un manteau gris, boutonné jusqu'au menton" },
      indices: [
        "<code>venus</code>, ce sont les numéros de ceux qui ont parlé.",
        "On cherche celui qui n'y est <em>pas</em>.",
        "« Ne contient pas » : un petit signe, devant."
      ],
      reussite: "<em>Un manteau gris, boutonné jusqu'au menton.</em> « Impossible ! crie le comte. Vous aviez tous <em>acheté</em> ! — Tiens, dit Madame Popeline. Et comment le savez-vous ? » Pince et Monseigneur s'asseyent. Devant lui.",
      trouve: "<code>!liste.Contains(x)</code> : ceux qui n'y sont pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le comte regarde ses chiens. Ils ne se sont <em>jamais</em> trompés. Il tire sur un fil. « Si je ne volais plus, à quoi bon les autres ? » Le roi tousse. « Qui peut effacer la loi ? » Le grand badge ! Tous te regardent.",
      demande: "Retire <code>loi</code> de la table Lois.",
      montre: ["var loi = await _db.Lois.SingleAsync();   // NI ÉCAILLES, NI AILES, NI FEU", "@"],
      reponses: ["_db.Lois.Remove(loi);", "_db.Remove(loi);"],
      faux: [
        { t: "loi = null;", non: "Tu froisses ta copie. La loi, elle, est toujours au mur." },
        { t: "_db.Lois.Add(loi);", non: "Encore une fois la même ? Le comte lui-même secoue la tête." },
        { t: "_db.Lois.Remove(Loi);", non: "Avec la majuscule, c'est n'importe quelle loi. On veut celle-ci." },
        { t: "_db.Loi.Remove(loi);", non: "La table a un <em>s</em>. C'est déjà bien assez d'une." }
      ],
      preuve: { lang: "dotnet", dans: ["// sqlserver", "// Modele.cs", "public class Loi { public int Id { get; set; } public string Texte { get; set; } = \"\"; }", "public class Ville : DbContext { public DbSet<Loi> Lois => Set<Loi>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer(\"Server=localhost;Database=Ville\"); }", "// Program.cs", "var _db = new Ville(); _db.Database.EnsureCreated(); _db.Lois.Add(new Loi { Texte = \"Ni écailles, ni ailes, ni feu\" }); _db.SaveChanges(); _db.ChangeTracker.Clear();", "@", "await _db.SaveChangesAsync(); Console.WriteLine($\"lois au mur : {new Ville().Lois.Count()}\");"], sortie: "lois au mur : 0" },
      indices: [
        "Par Faufil, <code>_db</code>, puis la table.",
        "Le contraire d'<code>Add</code>.",
        "<code>_db.Lois.Re…(loi);</code>"
      ],
      reussite: "Barrée. Sur le mur, l'écriteau se met à trembler. Mais il ne tombe pas. Le comte non plus n'ose pas déplier ses ailes. Tout le monde attend quelque chose. Même les chiens.",
      trouve: "<code>Remove</code> : prévu. Pas encore fait."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Ourlet te tend la plume. Ce sont les mots qui ont manqué, il y a trente ans, quand un client a éternué sur le registre. Le comte rougit. Tu les connais par cœur : sans eux, rien n'a eu lieu.",
      demande: "Enregistre. Pour de bon.",
      montre: ["var loi = await _db.Lois.SingleAsync();", "_db.Lois.Remove(loi);", "@"],
      reponses: ["await _db.SaveChangesAsync();"],
      faux: [
        { t: "_db.SaveChanges;", non: "Tu montres la plume. Il faut signer : des parenthèses." },
        { t: "await _db.SaveChanges();", non: "Celle-là ne s'attend pas. Sa sœur, si : <code>Async</code>." },
        { t: "await _db.CommitAsync();", non: "Il n'y a pas de transaction ouverte. Faufil, lui, sait <em>enregistrer ce qui a changé</em>." },
        { t: "await SaveChangesAsync();", non: "Qui enregistre ? Faufil est là, la patte en l'air : <code>_db</code>." }
      ],
      preuve: { lang: "dotnet", dans: ["// sqlserver", "// Modele.cs", "public class Loi { public int Id { get; set; } public string Texte { get; set; } = \"\"; }", "public class Ville : DbContext { public DbSet<Loi> Lois => Set<Loi>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer(\"Server=localhost;Database=Ville\"); }", "// Program.cs", "var _db = new Ville(); _db.Database.EnsureCreated(); _db.Lois.Add(new Loi { Texte = \"Ni écailles, ni ailes, ni feu\" }); _db.SaveChanges(); _db.ChangeTracker.Clear();", "@", "Console.WriteLine($\"lois au mur : {new Ville().Lois.Count()}\");"], sortie: "lois au mur : 0" },
      indices: [
        "Attends, puis Faufil, puis « enregistre les changements ».",
        "En anglais, tout collé, avec <code>Async</code>.",
        "<code>await _db.Save…Async();</code>"
      ],
      reussite: "L'écriteau tombe. Personne ne le ramasse. Quelqu'un ouvre la grande fenêtre, et quarante-quatre dragons passent par la nuit. Le comte vole de travers, en se cognant aux étoiles. Il a chaud."
    }
  ],
  fin: "Tison est vexé. « Et pour <em>moi</em>, alors ? Vous saviez ? — Depuis le landau », dit toute la ville. Il est tard, il neige, il faut rentrer. À la Maison Popeline, quelqu'un te tient la porte. Elle est rouge, elle a des ailes, et elle prend toute la rue. « Merci, Écarlate. »",
  acquis: "Tu as construit une application entière, de la porte jusqu'à la base.",
  suite: "Le 312 est revenu dans la vitrine. Le comte n'en veut plus, et Écarlate non plus. Ourlet a refait l'étiquette : « <em>Quelqu'un</em>. Taille unique. A beaucoup servi. Surtout aux autres. » L'examen t'attend, si tu veux. Vas-y comme tu es."
};
