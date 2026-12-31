/* Leçon 21 — « Contre vents et petites marées », épisode 21 : tout le trajet, une dernière fois.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "La vraie",
  decor: "marees-arrivee",
  decorFin: "marees-couchant",
  avant: "La <em>Coquille</em> a fait demi-tour pour sauver <em>L'Insubmersible</em>, poussée par Risée. Elle est arrivée onzième sur douze.",
  debut: "Vendredi. La banderole dit : <em>Au vainqueur, la mer. La vraie.</em> Le maire cherche à qui la remettre. Mistral est sorti prendre l'air. Il a fait trois fois le tour du port, de plus en plus fort, et il est revenu. Tout seul. Personne ne l'avait loué. « Ça me donne une idée », dit la capitaine.",
  but: "Faire un dernier changement, dans les règles, et reprendre le large.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Vigie a tout noté : un mot par jour, dans un carnet que personne n'a jamais ouvert. On l'a versé dans la base, en vrac. Ce soir, la capitaine veut qu'elle le lise. À voix haute. Dans l'ordre.",
      demande: "Range les notes par Jour.",
      montre: ["var notes = await _db.Notes", "    .@", "    .Select(n => n.Mot)", "    .ToListAsync();", "Console.WriteLine(string.Join(\", \", notes));"],
      reponses: ["OrderBy(n => n.Jour)"],
      faux: [
        { t: "OrderBy(n => n.Mot)", non: "Par ordre alphabétique, c'est un inventaire. On veut le <em>voyage</em>." },
        { t: "OrderByDescending(n => n.Jour)", non: "À l'envers : on commence par la fin. C'est joli, mais on voulait partir du quai." },
        { t: "OrderBy(Jour)", non: "Le jour… de quoi ? « Pour chaque note n, son jour. »" },
        { t: "Where(n => n.Jour)", non: "« Garde celles qui… jour ? » La base te regarde. On ne trie pas en filtrant." }
      ],
      preuve: { lang: "dotnet", affiche: true, dans: ["// mysql", "// Modele.cs", "public class Note { public long Id { get; set; } public int Jour { get; set; } public string Mot { get; set; } = \"\"; }", "public class RegateContext : DbContext { public DbSet<Note> Notes => Set<Note>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null); }", "// Program.cs", "var _db = new RegateContext(); _db.Database.EnsureCreated(); string[] mots = { \"une règle\", \"une tasse\", \"un savon\", \"une brosse\", \"un dé à coudre\", \"des allumettes\", \"un bouton\", \"un biscuit\", \"un chat\", \"une feuille d'essai\", \"sa patte\", \"des bouchons\", \"un miroir\", \"une épingle\", \"du thé\", \"un peigne\", \"une bassine\", \"sa bonde\", \"une main\" };", "for (int i = 0; i < 19; i++) { int j = i * 7 % 19; _db.Notes.Add(new Note { Id = i + 1, Jour = j + 1, Mot = mots[j] }); } _db.SaveChanges(); _db.ChangeTracker.Clear();", "@"], sortie: "une règle, une tasse, un savon, une brosse, un dé à coudre, des allumettes, un bouton, un biscuit, un chat, une feuille d'essai, sa patte, des bouchons, un miroir, une épingle, du thé, un peigne, une bassine, sa bonde, une main" },
      indices: [
        "« Ranger par », en anglais, en deux mots collés.",
        "Entre parenthèses, une petite flèche.",
        "À gauche <code>n</code>, à droite <code>n.</code> et ce qui sert à ranger."
      ],
      reussite: "Une règle, une tasse, un savon… À « un dé à coudre », la capitaine s'essuie les yeux. « Tu savais tout. — Je l'ai <em>dit</em>, répond Vigie. Tous les jours. — Oui. Je n'écoutais pas. »",
      trouve: "<code>OrderBy</code>, et les choses se racontent dans l'ordre."
    },
    {
      type: "ordonner",
      recit: "L'idée tient en une phrase : « Un vent, ça ne s'achète pas. » Une ligne à changer. Mais même une ligne, même un soir de fête, suit le chemin. Et tout le quai le connaît par cœur, maintenant.",
      demande: "Range le trajet de ce changement.",
      morceaux: [
        "Une branche courte : le code, et son essai avec lui",
        "Le contrôle tout vert, et une relecture",
        "La fusion : la pré-production se met à jour",
        "Une étiquette de version",
        "Un oui humain, la production, puis <code>/health</code>"
      ],
      intrus: [
        { t: "Le changer vite, ce soir, sur le serveur", non: "C'est exactement ce que Pavois a fait, à 9 h 41." }
      ],
      indices: [
        "On commence à l'écart, et petit.",
        "On ne fusionne que ce qui est vert, et relu.",
        "L'étiquette vient après la répétition. Le oui, juste avant de partir."
      ],
      reussite: "Personne ne soupire. Même Pavois hoche la tête, sous sa serviette. À la proue, Radoub a levé l'aile verte. « Ça, dit-il, ça m'intéresse. »",
      trouve: "Jamais le code sans son essai. Jamais la production sans un oui."
    },
    {
      type: "toucher",
      recit: "On vend des vents par trois portes : un bouton sur la page, un guichet pour les machines, un service derrière. « Ça ne s'achète pas », il faut que toutes les trois le sachent. Et les portes qu'on ouvrira plus tard aussi.",
      demande: "Où écrit-on la règle ?",
      choix: [
        { t: "Sur la page : on enlève le bouton", non: "Le guichet des machines vend toujours. Il y a une mouette qui connaît l'adresse." },
        { t: "À chaque porte, une fois", non: "Trois copies. Dans six mois, deux seront d'accord, et la troisième mentira." },
        { t: "Dans la classe Vent, une seule fois", oui: true }
      ],
      indices: [
        "Une règle recopiée finit par se contredire.",
        "Que lisent les trois portes, toutes les trois ?",
        "Le vent lui-même."
      ],
      reussite: "Une seule ligne, donc. Les onze autres équipages se sont approchés, sans bruit. Même les mouettes. Dans les bouteilles, plus rien ne bouge. Bise a cessé d'embrasser le verre.",
      trouve: "Une règle, un seul endroit. Tout le monde la lit là."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La capitaine te tend la plume. « Vas-y, toi. Tu as fait tout le voyage. » La propriété existe déjà : elle regardait le stock. Désormais, elle ne regarde plus rien. Elle dit non. Pour tous les vents, pour toujours.",
      demande: "Réécris EstAchetable, toujours faux.",
      montre: ["public class Vent", "{", "    public string Nom { get; set; } = \"\";", "    public int StockVente { get; set; }", "    // avant, on regardait : StockVente > 0", "    @", "}"],
      reponses: ["public bool EstAchetable => false;", "[NotMapped] public bool EstAchetable => false;", "public bool EstAchetable { get { return false; } }", "public bool EstAchetable { get; } = false;"],
      faux: [
        { t: "public bool EstAchetable => true;", non: "Tout le quai se tourne vers toi. Mistral a reculé d'un pas." },
        { t: "public bool EstAchetable => StockVente > 0;", non: "Ça, c'était avant. S'il en reste un, on pourrait encore l'emporter." },
        { t: "EstAchetable => false;", non: "Il manque les présentations : pour qui, et de quel type ?" },
        { t: "public EstAchetable => false;", non: "Vrai ou faux : quel est ce type, déjà ?" }
      ],
      preuve: { lang: "dotnet", dans: ["// Vent.cs", "@", "// Essai.cs", "public class Essai { [Theory] [InlineData(0)] [InlineData(12)] public void Un_vent_ne_s_achete_pas(int stock) => new Vent { Nom = \"Mistral\", StockVente = stock }.EstAchetable.Should().BeFalse(); }", "// Program.cs", "Console.WriteLine(Essais.Couleur(typeof(Essai)));"], sortie: "vert" },
      indices: [
        "Commence comme les autres propriétés : <code>public</code>, puis le type.",
        "Un oui ou un non, c'est un <code>bool</code>.",
        "Puis son nom, la petite flèche, et la réponse."
      ],
      reussite: "Vert. On débouche tout. Zéphyr, Bise, Sirocco, Tramontane : ils sortent, ils s'étirent, ils attendent. « Si vous voulez marcher un moment avec nous… » dit la capitaine. Ils veulent."
    }
  ],
  fin: "La mer, on ne l'a remise à personne : elle était déjà à tout le monde. Pavois s'est assis sur le quai, avec sa serviette. Il demande s'il pourrait <em>répéter</em>. Avec nous. « On rentre ? » dit Tison. La capitaine regarde Vigie, puis Risée, puis le large. « Bernique. »",
  acquis: "Tu sais mener un projet comme une équipe : on répète, on prouve, et l'on part.",
  suite: "« Il n'y a pas de bord, dit Vigie, tout en haut du mât. — Non, dit la capitaine, assise à côté d'elle. J'ai regardé aussi. » Le soleil descend, sans se presser, comme un vrai. Il touche l'eau. Et puis, très haut, très loin : <em>fffff.</em>"
};
