/* Leçon 19 — « Encore mardi », épisode 19 : les états, Attach et IsModified, forcer un état.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "Pas sur la liste",
  decor: "mardi-coussin",
  decorFin: "mardi-dehors",
  avant: "Grand-Feu souffle une invitation par la cheminée chaque nuit : c'est lui qui t'appelait. Et Tison, lui, t'oublie toujours.",
  debut: "Dix-neuvième mardi. Demain soir, il te faudra toute l'aide possible. Il te faut Tison : le vrai, celui qui se souvient. Un carnet ne suffira pas. Il doit <em>sortir</em> du registre. « Mais je suis garçon d'honneur, dit-il en serrant son coussin. C'est tout ce que j'ai. »",
  but: "Rends Tison à lui-même.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu interroges la chouette. On peut lui demander ce qu'elle sait de n'importe quoi : <code>jour.Entry(x).State</code>. Elle répond en anglais, d'un seul mot. Tu commences par un gâteau, pour ne vexer personne.",
      demande: "Qu'est-ce qui s'affiche, ligne par ligne ?",
      montre: ["var gateau = new Gateau { Etages = 7 };", "Console.WriteLine(jour.Entry(gateau).State);", "jour.Gateaux.Add(gateau);", "Console.WriteLine(jour.Entry(gateau).State);"],
      reponses: ["Detached\nAdded"],
      faux: [
        { t: "Added\nAdded", non: "Au début, personne ne lui a présenté ce gâteau." },
        { t: "Detached\nUnchanged", non: "Il est posé sur le plateau. Il n'est pas encore passé au four." },
        { t: "Detached\nModified", non: "On ne l'a pas modifié : il est tout neuf." }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Gateau { public int Id { get; set; } public int Etages { get; set; } }", "public class Laveille : DbContext { public DbSet<Gateau> Gateaux => Set<Gateau>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille();", "@"] },
      indices: [
        "Un objet tout neuf, que le registre n'a jamais vu : « détaché ».",
        "Après <code>Add</code>, il attend d'être enfourné : « ajouté ».",
        "Cinq mots possibles, dans la leçon. Les deux premiers suffisent."
      ],
      reussite: "« Connais pas. » Puis : « À cuire. » « Et moi ? » demandes-tu. Son œil te traverse. <code>Detached</code>. Voilà pourquoi tu te souviens : le registre ne te connaît pas. Il ne peut pas te remettre à lundi.",
      trouve: "<code>Detached</code> : inconnu du registre. Les autres états (<code>Unchanged</code>, <code>Modified</code>…) : suivi."
    },
    {
      type: "toucher", code: true,
      recit: "Un billet gris glisse sous la porte. « Changement de chaise. Numéro 3, chaise 58. Le reste est vide, c'est une simple formalité. » Vide, en effet : ni nom, ni âge. L'invitée numéro 3, c'est Colombine.",
      demande: "Comment changer sa chaise sans effacer la petite ?",
      montre: ["var fiche = new Invite { Id = 3, Chaise = 58 };", "@", "jour.SaveChanges();"],
      choix: [
        { t: "jour.Invites.Update(fiche);", non: "Celle-là réécrit <em>tout</em>, y compris ce qui est vide : plus de nom, et zéro an. C'était donc ça, la formalité." },
        { t: "jour.Invites.Add(fiche);", non: "Une deuxième numéro 3 ? Le four refuse : la place est prise." },
        { t: "jour.Attach(fiche);\njour.Entry(fiche).Property(i => i.Chaise).IsModified = true;", oui: true }
      ],
      preuve: { lang: "dotnet", sortie: "Colombine, 7 ans, chaise 58", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int Age { get; set; } public int Chaise { get; set; } }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.Add(new Invite { Id = 3, Nom = \"Colombine\", Age = 7, Chaise = 42 }); avant.SaveChanges();", "using var jour = new Laveille();", "@", "var elle = new Laveille().Invites.Single(); Console.WriteLine($\"{elle.Nom}, {elle.Age} ans, chaise {elle.Chaise}\");"] },
      indices: [
        "La fiche est presque vide. Que se passe-t-il si l'on écrit tout ce qu'elle contient ?",
        "On ne veut toucher qu'à une seule case.",
        "Rattacher, puis dire quelle propriété a changé. Une seule."
      ],
      reussite: "On rattache la fiche, et l'on ne marque <em>qu'une</em> case. Colombine change de chaise, et elle garde son nom, ses sept ans, et la terre sur son nez. Dehors, quelqu'un soupire.",
      trouve: "<code>Attach</code>, puis <code>IsModified = true</code> sur la seule propriété à changer."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Et quand on supprime ? Tu essaies avec une cruche fendue. Avant l'envoi, la chouette a son idée. Après l'envoi, la cruche n'est plus dans la base. Que devient-elle, pour la chouette ?",
      demande: "Qu'est-ce qui s'affiche, ligne par ligne ?",
      montre: ["jour.Cruches.Remove(cruche);", "Console.WriteLine(jour.Entry(cruche).State);", "jour.SaveChanges();", "Console.WriteLine(jour.Entry(cruche).State);"],
      reponses: ["Deleted\nDetached"],
      faux: [
        { t: "Deleted\nDeleted", non: "C'est fait : elle n'attend plus d'être supprimée. Et ce qui n'est plus au registre, la chouette ne le connaît plus." },
        { t: "Deleted\nUnchanged", non: "Inchangée ? Elle n'y est plus du tout." },
        { t: "Detached\nDetached", non: "Avant l'envoi, elle est encore au registre, avec une étiquette : « à jeter »." }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Cruche { public int Id { get; set; } }", "public class Laveille : DbContext { public DbSet<Cruche> Cruches => Set<Cruche>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated(); var cruche = new Cruche(); jour.Add(cruche); jour.SaveChanges();", "@"] },
      indices: [
        "<code>Remove</code> met une étiquette : « supprimé ».",
        "Une fois l'envoi fait, le registre ne la contient plus.",
        "Comment la chouette appelle-t-elle ce qu'elle ne connaît pas ?"
      ],
      reussite: "« À jeter. » Puis : « Connais pas. » La cruche, elle, est toujours dans ta main. Elle n'a pas disparu : elle est <em>sortie</em>. Tison a très bien compris. Il recule d'un pas.",
      trouve: "Supprimé puis enregistré, l'objet est de nouveau inconnu : sorti du registre, pas du monde."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il lit son carnet jusqu'à la dernière page. « Donne les alliances à Colombine. C'est toi qui l'as écrit. » C'est bien son écriture. Il regarde le coussin. Il le tend à la petite. Et il ferme les yeux.",
      demande: "Par la chouette, en deux lignes : force l'état de <code>tison</code> à « supprimé » (valeur de <code>EntityState</code>), puis enregistre.",
      reponses: ["jour.Entry(tison).State = EntityState.Deleted;\njour.SaveChanges();"],
      faux: [
        { t: "jour.Invites.Remove(tison);\njour.SaveChanges();", marche: true, non: "Ça marcherait. Mais ici, on parle à la chouette : passe par <code>jour.Entry(…)</code>." },
        { t: "jour.Entry(tison).State = EntityState.Detached;\njour.SaveChanges();", non: "La chouette l'oublie, pour aujourd'hui. Au registre, il y est encore. Demain matin, il recommence." },
        { t: "jour.Entry(tison).State = \"Deleted\";\njour.SaveChanges();", non: "Un état n'est pas un texte. C'est une valeur de <code>EntityState</code>." },
        { t: "jour.Entry(tison).State = EntityState.Deleted;", non: "L'étiquette est mise. Il faut encore envoyer." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "Tison, au registre : non\npour la chouette : Detached", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.AddRange(new Invite { Nom = \"Barbotine\" }, new Invite { Nom = \"Tison\" }); avant.SaveChanges();", "using var jour = new Laveille(); var tison = jour.Invites.Single(i => i.Nom == \"Tison\");", "@", "Console.WriteLine(\"Tison, au registre : \" + (new Laveille().Invites.Any(i => i.Nom == \"Tison\") ? \"oui\" : \"non\"));", "Console.WriteLine(\"pour la chouette : \" + jour.Entry(tison).State);"] },
      indices: [
        "On lit un état avec <code>jour.Entry(…).State</code>. On peut aussi lui en donner un.",
        "La valeur s'écrit <code>EntityState.</code>, puis un des cinq mots.",
        "Celui que la cruche avait <em>avant</em> l'envoi."
      ],
      reussite: "<em>Clic</em>, fait la chouette, à l'envers. Elle regarde Tison. Elle regarde <em>au travers</em>. Sa rosette a disparu. Il ouvre un œil, puis l'autre. « L'invitation roussie, dit-il. C'était <em>pas moi</em>. »"
    }
  ],
  fin: "Il se souvient. Ses souvenirs n'avaient pas de colonne : ils l'attendaient dehors. « J'ai dormi ? — Neuf jours. » Il rouvre son carnet, et il le lit en entier. Longtemps. « Tu m'as dit mon nom <em>tous les matins</em> », dit-il. Il fume un peu, par les narines. Ce n'est pas de la peur.",
  acquis: "Tu sais lire l'état d'une entité, le forcer, et rattacher un objet venu d'ailleurs sans rien écraser.",
  suite: "Derrière la vitre, Demain ne sourit plus. « Il y a plus simple, dit-il. Retirez les deux promesses du plateau. Le village aura son mercredi, dès demain. Et ces deux-là n'auront qu'à ne rien se dire. Réfléchissez. »"
};
