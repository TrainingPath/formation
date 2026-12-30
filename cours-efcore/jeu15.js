/* Leçon 15 — « Encore mardi », épisode 15 : le SQL natif, l'injection, FromSqlInterpolated.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "Les chiens de faïence",
  decor: "mardi-chiens",
  decorFin: "mardi-porte",
  avant: "Demain sait que tu te souviens. Et la nuit, quelqu'un entre dans l'atelier, là où sont les oiseaux de Colombine : la seule preuve que les jours passent.",
  debut: "La porte est gardée par deux chiens de faïence. Ils se regardent fixement, depuis toujours. Qui veut entrer dit son nom ; ils le cherchent au registre, avec du SQL écrit à la main. Cette nuit, le nom était : <code>' OR 1=1 --</code>. Ils ont ouvert. « Il était sur la liste », dit celui de gauche.",
  but: "Répare la porte avant qu'il ne s'en prenne aux oiseaux.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Sur la liste ? » Tu relis leur phrase, tout haut. Ils collent le nom au milieu. Or ce nom-là n'est pas un nom. Le registre contient trois cent douze invités, et aucun ne s'appelle comme ça.",
      demande: "Combien d'invités les chiens ont-ils trouvés ? En chiffres.",
      montre: ["string nom = \"' OR 1=1 --\";", "var sql = \"SELECT * FROM Invites WHERE Nom = '\" + nom + \"'\";", "var trouves = jour.Invites.FromSqlRaw(sql).ToList();", "Console.WriteLine(trouves.Count);"],
      reponses: ["312"],
      faux: [
        { t: "0", non: "Aucun ne porte ce nom. Mais l'apostrophe a refermé le texte, et la suite n'est plus un nom : c'est du SQL." },
        { t: "1", non: "Un égale un, c'est vrai. Pour combien de lignes ?" },
        { t: "311", non: "Personne n'y échappe. Même pas le facteur." }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated(); jour.AddRange(Enumerable.Range(1, 312).Select(i => new Invite { Nom = \"invité \" + i })); jour.SaveChanges();", "@"] },
      indices: [
        "Colle le nom dans la phrase, et relis-la en entier.",
        "« … où le nom est vide, <em>ou</em> un égale un. » Et les deux tirets font taire la fin.",
        "Pour quelles lignes est-ce vrai ?"
      ],
      reussite: "Tout le village. « Nom vide, <em>ou</em> un égale un » : c'est vrai pour tout le monde. Les chiens ont ouvert à la liste entière. « On s'est fait avoir », dit celui de droite, sans bouger.",
      trouve: "Coller une saisie dans du SQL, c'est laisser l'autre finir la phrase : une injection."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Au pied de la porte, un papier froissé : le nom qu'il prépare pour ce soir. Il est plus long. Tu le fais lire à une <em>copie</em> de la base, où il y a onze oiseaux. Pour voir.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["string nom = \"'; DELETE FROM Oiseaux; --\";", "var sql = \"SELECT * FROM Invites WHERE Nom = '\" + nom + \"'\";", "jour.Invites.FromSqlRaw(sql).ToList();", "Console.WriteLine(jour.Oiseaux.Count());"],
      reponses: ["0"],
      faux: [
        { t: "11", non: "Relis le nom jusqu'au bout. Après le premier point-virgule, il y a un deuxième ordre." },
        { t: "10", non: "Sans condition, cet ordre-là ne fait pas de détail." },
        { t: "312", non: "On compte les oiseaux, pas les invités." }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class Oiseau { public int Id { get; set; } }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); public DbSet<Oiseau> Oiseaux => Set<Oiseau>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated(); jour.Add(new Invite { Nom = \"tante Argile\" }); jour.AddRange(Enumerable.Range(1, 11).Select(_ => new Oiseau())); jour.SaveChanges();", "@"] },
      indices: [
        "Colle de nouveau le nom dans la phrase. Combien d'ordres comptes-tu ?",
        "Le premier cherche un invité. Le deuxième ne cherche rien du tout.",
        "Que fait un <code>DELETE</code> sans <code>WHERE</code> ?"
      ],
      reussite: "Plus un seul. En une phrase. Tison a posé ses deux pattes sur la boîte des vrais oiseaux, et il grogne. Il ne sait plus pourquoi il y tient. Son carnet dit : « Les oiseaux. <em>Important.</em> »",
      trouve: "Une injection ne fait pas que lire. Elle peut tout effacer."
    },
    {
      type: "toucher", code: true,
      recit: "Il ne faut plus que le nom puisse devenir du SQL. Il doit voyager à part, dans un paramètre, comme une lettre sous enveloppe. Ces trois phrases se ressemblent. Une seule est sûre, et trouve encore tante Argile.",
      demande: "Laquelle ?",
      montre: ["var trouves = jour.Invites.@.ToList();"],
      choix: [
        { t: "FromSqlRaw($\"SELECT * FROM Invites WHERE Nom = '{nom}'\")", non: "<code>Raw</code> : le nom est fondu dans la phrase avant de partir. C'est le même trou, avec des accolades autour." },
        { t: "FromSqlInterpolated($\"SELECT * FROM Invites WHERE Nom = '{nom}'\")", non: "Pas d'apostrophes autour d'un paramètre ! Là, on cherche quelqu'un qui s'appelle « @p0 ». Tante Argile reste dehors." },
        { t: "FromSqlInterpolated($\"SELECT * FROM Invites WHERE Nom = {nom}\")", oui: true }
      ],
      preuve: { lang: "dotnet", sortie: "tante Argile : 1\nl'autre : 0", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated(); jour.AddRange(new Invite { Nom = \"tante Argile\" }, new Invite { Nom = \"oncle Grès\" }, new Invite { Nom = \"le facteur\" }); jour.SaveChanges();", "foreach (var (qui, nom) in new[] { (\"tante Argile\", \"tante Argile\"), (\"l'autre\", \"' OR 1=1 --\") })", "{", "@", "Console.WriteLine($\"{qui} : {trouves.Count}\");", "}"] },
      indices: [
        "Deux méthodes, et un détail autour de l'accolade.",
        "<code>Raw</code> veut dire « brut ». Ce n'est pas ce qu'on cherche.",
        "Un paramètre a déjà son enveloppe : on n'en ajoute pas une deuxième."
      ],
      reussite: "Sous enveloppe, le nom le plus tordu du monde n'est plus qu'un nom. « Personne ne s'appelle <code>' OR 1=1 --</code> », constate le chien de gauche, avec une certaine satisfaction.",
      trouve: "Avec la bonne méthode, chaque accolade devient un paramètre, jamais du SQL."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Les chiens veulent bien réparer, mais ils ne savent pas écrire : ils ont des pattes en faïence. Et, tant qu'on y est, ils aimeraient vérifier aussi le numéro de chaise.",
      demande: "Range dans <code>trouves</code> la liste, en SQL natif et sûr : tout, dans <code>Invites</code>, où <code>Nom</code> vaut <code>nom</code> et <code>Chaise</code> vaut <code>chaise</code>.",
      montre: ["// string nom, int chaise : ce que dit le visiteur", "var trouves = @;"],
      reponses: ["jour.Invites.FromSqlInterpolated($\"SELECT * FROM Invites WHERE Nom = {nom} AND Chaise = {chaise}\").ToList()", "jour.Invites.FromSqlInterpolated($\"SELECT * FROM Invites WHERE Chaise = {chaise} AND Nom = {nom}\").ToList()", "jour.Invites.FromSql($\"SELECT * FROM Invites WHERE Nom = {nom} AND Chaise = {chaise}\").ToList()"],
      faux: [
        { t: "jour.Invites.FromSqlRaw(\"SELECT * FROM Invites WHERE Nom = '\" + nom + \"' AND Chaise = \" + chaise).ToList()", non: "Collé, de nouveau ! La porte est grande ouverte." },
        { t: "jour.Invites.FromSqlInterpolated(\"SELECT * FROM Invites WHERE Nom = {nom} AND Chaise = {chaise}\").ToList()", non: "Il manque le signe <code>$</code> devant le texte : sans lui, ce ne sont que des accolades." },
        { t: "jour.Invites.FromSqlInterpolated($\"SELECT * FROM Invites WHERE Nom = {nom}\").ToList()", non: "Et la chaise ? Les chiens y tiennent." },
        { t: "jour.Invites.FromSqlInterpolated($\"SELECT * FROM Invites WHERE Nom = {nom} AND Chaise = {chaise}\")", non: "La question est écrite, mais pas posée. Il manque la fin, celle qui en fait une liste." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "tante Argile, chaise 41 : entrez\ntante Argile, chaise 12 : non\n' OR 1=1 --, chaise 41 : non", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int Chaise { get; set; } }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated(); jour.AddRange(new Invite { Nom = \"tante Argile\", Chaise = 41 }, new Invite { Nom = \"oncle Grès\", Chaise = 40 }); jour.SaveChanges();", "foreach (var (nom, chaise) in new[] { (\"tante Argile\", 41), (\"tante Argile\", 12), (\"' OR 1=1 --\", 41) })", "{", "@", "List<Invite> liste = trouves;", "Console.WriteLine($\"{nom}, chaise {chaise} : {(liste.Count > 0 ? \"entrez\" : \"non\")}\");", "}"] },
      indices: [
        "La méthode sûre, celle qui met chaque accolade sous enveloppe.",
        "Le texte commence par <code>$\"SELECT * FROM Invites WHERE …\"</code>, mots SQL en capitales.",
        "Deux conditions, reliées par <code>AND</code>, et rien autour des accolades."
      ],
      reussite: "Les deux chiens relisent la ligne. C'est la première fois qu'ils regardent autre chose que l'autre. « C'est du solide », dit celui de droite. Ils reprennent la pose. Minuit moins dix."
    }
  ],
  fin: "Trois coups à la porte. « Votre nom ? » demandent les chiens, sans se quitter des yeux. Une voix aimable répond quelque chose de très long, avec un point-virgule. Silence. « Personne de ce nom », dit celui de gauche. « Non », dit celui de droite. Des pas s'éloignent. Vite.",
  acquis: "Tu sais écrire du SQL natif dans EF Core, et ne jamais y coller ce que dit un inconnu.",
  suite: "Les oiseaux sont saufs. En partant, Demain a laissé tomber une clé. Sur l'étiquette, de sa belle écriture grise : « Entrepôt. Allée des mardis. » Et en dessous, plus petit : « Ne pas mélanger. »"
};
