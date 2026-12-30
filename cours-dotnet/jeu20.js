/* Leçon 20 — « Le méchant ne salue pas », épisode 20 : l'API complète : DTO, claims, pagination, codes, tests.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "Devant le roi",
  decor: "scene-gala",
  decorFin: "scene-gong",
  avant: "« Si on se perd, on se retrouve à nos places. » Églantine Siphon attend son petit frère depuis cinquante ans, à la place 7. Placide, lui, a décidé de fermer le théâtre ce soir.",
  debut: "« Elle vous garde une place, as-tu dit à Siphon. La 8. — Elle m'a lâché la main », a-t-il répondu. Il est parti. Ce soir, c'est la dix-huit mille deux cent cinquantième. Le roi est dans sa loge. Chaque porte, chaque billet, chaque règle doit tenir. Tu refais le tour, une dernière fois.",
  but: "Assemble tout ce que tu sais, et tiens jusqu'au cinquième acte.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Le vestiaire, d'abord. Chacun ne doit voir que <em>ses</em> affaires. Or une dame vient de recevoir la liste des cannes du roi. Quelqu'un a cru le visiteur sur parole, au lieu de lire son billet.",
      demande: "Touche la ligne fautive.",
      montre: ["// GET api/vestiaire?id=…", "[Authorize]", "[HttpGet]", "public async Task<List<Depot>> Mes(int id)", "{", "    int moi = id;", "    return await _db.Depots.Where(d => d.SpectateurId == moi).ToListAsync();", "}"],
      choix: [
        { t: "[Authorize]", non: "Il faut un billet, c'est très bien. Mais ensuite, a-t-on lu <em>ce billet-là</em> ?" },
        { t: "int moi = id;", oui: true },
        { t: "return await _db.Depots.Where(d => d.SpectateurId == moi).ToListAsync();", non: "Le tri est juste, et il se fait en base. Tout dépend de l'endroit d'où vient <code>moi</code>." }
      ],
      preuve: { lang: "dotnet", corrige: "int moi = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);", sortie: "la dame demande celles du roi : canne=non", dans: ["// Vestiaire.cs", "public class Depot { public int Id { get; set; } public string Objet { get; set; } = \"\"; public int SpectateurId { get; set; } }", "public class Theatre(DbContextOptions<Theatre> o) : DbContext(o) { public DbSet<Depot> Depots => Set<Depot>(); }", "[ApiController, Route(\"api/vestiaire\")]", "public partial class VestiaireController(Theatre _db) : ControllerBase", "{", "@", "}", "// services", "builder.Services.AddDbContext<Theatre>(o => o.UseSqlite(\"Data Source=t.db\"));", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new TokenValidationParameters { ValidateIssuer = false, ValidateAudience = false, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration[\"Jwt:Cle\"]!)) });", "// app", "app.UseAuthentication(); app.UseAuthorization();", "// appsettings.json", "{ \"Jwt\": { \"Cle\": \"la-cire-du-theatre-de-la-belle-mort\" } }", "// console", "var db = Service<Theatre>(); db.Database.EnsureCreated(); db.Add(new Depot { Objet = \"canne\", SpectateurId = 1 }); db.SaveChanges();", "Porter(Jeton(\"5\", \"une dame\", \"spectateur\"));", "Console.WriteLine(\"la dame demande celles du roi : canne=\" + (Texte(\"GET /api/vestiaire?id=1\").Contains(\"canne\") ? \"oui\" : \"non\"));"] },
      indices: [
        "D'où vient le numéro ? De l'adresse. N'importe qui peut l'écrire.",
        "L'identité se lit dans le jeton : <code>User.FindFirstValue(…)</code>.",
        "Une ligne le recopie, sans rien vérifier."
      ],
      reussite: "Le numéro vient maintenant du billet. Le roi retrouve l'exclusivité de ses cannes. Au vestiaire, tu décroches une dernière chose, au crochet 8. Tu la glisses sous ton bras.",
      trouve: "L'identité vient des <em>claims</em> du jeton. Jamais de l'adresse, ni du corps."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le roi veut la liste de ses soirées. Il en a 23, il préside beaucoup. On ne lui tend jamais plus de dix lignes à la fois : il s'endort. Il demande la page trois.",
      demande: "Que s'affiche-t-il ?",
      montre: ["var requete = _db.Soirees.Where(s => s.SpectateurId == 1);", "int total = await requete.CountAsync();", "var page3 = await requete.OrderBy(s => s.Id)", "    .Skip((3 - 1) * 10).Take(10).ToListAsync();", "Console.WriteLine($\"{page3.Count} sur {total}\");"],
      reponses: ["3 sur 23"],
      faux: [
        { t: "10 sur 23", non: "On en <em>prend</em> dix, s'il y en a dix. Après en avoir sauté vingt, il en reste combien ?" },
        { t: "3 sur 10", non: "<code>total</code> est compté avant <code>Skip</code> et <code>Take</code> : toutes ses soirées." },
        { t: "23 sur 23", non: "Et la pagination ? Il en saute vingt." }
      ],
      preuve: { lang: "dotnet", dans: ["// Program.cs", "var _db = new Theatre(); _db.Database.EnsureCreated(); _db.AddRange(Enumerable.Range(1, 30).Select(i => new Soiree { SpectateurId = i <= 23 ? 1 : 2 })); _db.SaveChanges();", "@", "// Theatre.cs", "public class Soiree { public int Id { get; set; } public int SpectateurId { get; set; } }", "public class Theatre : DbContext { protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); public DbSet<Soiree> Soirees => Set<Soiree>(); }"] },
      indices: [
        "Combien de soirées saute-t-on ?",
        "23 moins 20.",
        "Et <code>total</code>, lui, compte tout."
      ],
      reussite: "Trois lignes. Le roi s'endort quand même. On baisse les lumières. Tu passes au premier rang. Tu poses le petit manteau bleu sur le fauteuil 8. La dame te regarde, enfin.",
      trouve: "<code>total</code> se compte sur la requête entière ; <code>Skip</code> et <code>Take</code> ne découpent que l'affichage."
    },
    {
      type: "toucher", code: true,
      recit: "Trois coups. Acte un, acte deux. Derrière, une dernière vérification : qui peut encore inscrire une épée, ce soir ? Siphon a un billet de pompier, valide, et une fiche parfaite. Il lui manque le rôle.",
      demande: "Le rôle exigé est « magicien ». Que répond le guichet à Siphon ?",
      montre: ["[Authorize(Roles = \"magicien\")]", "[HttpPost]", "public IActionResult Inscrire(FicheDto dto)"],
      choix: [
        { t: "400", non: "Sa fiche est parfaite. Il l'a remplie à la règle." },
        { t: "401", non: "On sait qui il est : son billet est bien signé." },
        { t: "403", oui: true },
        { t: "404", non: "Le guichet existe. C'est même lui qui a exigé qu'on l'installe." }
      ],
      preuve: { lang: "dotnet", sortie: "403", dans: ["// services", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new TokenValidationParameters { ValidateIssuer = false, ValidateAudience = false, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration[\"Jwt:Cle\"]!)) });", "// app", "app.UseAuthentication(); app.UseAuthorization();", "// appsettings.json", "{ \"Jwt\": { \"Cle\": \"la-cire-du-theatre-de-la-belle-mort\" } }", "// Fiches.cs", "public record FicheDto([Required] string Nom);", "[ApiController, Route(\"api/fiches\")]", "public class FichesController : ControllerBase", "{", "@", "    => Ok();", "}", "// console", "Porter(Jeton(\"2\", \"Siphon\", \"pompier\")); Console.WriteLine(Texte(\"POST /api/fiches {\\\"nom\\\":\\\"épée\\\"}\"));"] },
      indices: [
        "Jeton valide : ce n'est pas « qui es-tu ? ».",
        "Fiche valide : ce n'est pas « mal rempli ».",
        "Je sais qui tu es, et tu n'as pas le droit."
      ],
      reussite: "Refusé. Par le guichet, il ne passera plus. Acte trois, acte quatre. Tout tient. Et dans les coulisses, côté jardin, une petite porte que personne n'a pensé à inscrire se referme.",
      trouve: "400 : mal rempli. 401 : qui es-tu ? 403 : pas le droit. 404 : introuvable."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le roi veut que son nom reste. On lui a promis qu'il pourrait inscrire un vœu. Un vœu appartient à celui qui l'a fait : c'est le billet qui le dit. Vite. Le rideau se lève sur le cinquième acte.",
      demande: "En trois lignes : crée <code>voeu</code>, un <code>Voeu</code> (<code>Texte</code> venu du <code>dto</code>, <code>AuteurId</code> valant <code>moi</code>) ; ajoute-le à <code>_db.Voeux</code> ; enregistre.",
      montre: ["[Authorize]", "[HttpPost]", "public async Task<IActionResult> Creer(VoeuDto dto)", "{", "    int moi = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);", "    @", "    return CreatedAtAction(nameof(ParId), new { id = voeu.Id }, new { voeu.Id, voeu.Texte });", "}"],
      reponses: ["var voeu = new Voeu { Texte = dto.Texte, AuteurId = moi };\n_db.Voeux.Add(voeu);\nawait _db.SaveChangesAsync();", "var voeu = new Voeu { AuteurId = moi, Texte = dto.Texte };\n_db.Voeux.Add(voeu);\nawait _db.SaveChangesAsync();"],
      faux: [
        { t: "var voeu = new Voeu { Texte = dto.Texte };\n_db.Voeux.Add(voeu);\nawait _db.SaveChangesAsync();", non: "Un vœu de personne. L'auteur, tu l'as sous la main : <code>moi</code>." },
        { t: "var voeu = new Voeu { Texte = dto.Texte, AuteurId = moi };\n_db.Voeux.Add(voeu);", non: "Le roi repart, et le vœu n'est jamais parti. La plume, en l'air, encore." },
        { t: "_db.Voeux.Add(dto);\nawait _db.SaveChangesAsync();", non: "Un formulaire n'est pas un vœu. C'est au serveur de construire l'entité." },
        { t: "var voeu = new Voeu { Texte = dto.Texte, AuteurId = dto.AuteurId };\n_db.Voeux.Add(voeu);\nawait _db.SaveChangesAsync();", non: "Tu demandes au visiteur qui il est ! Le billet le dit déjà." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "201 : vœu 1, de la personne 1\n« Que cela dure. »", dans: ["// Voeux.cs", "public class Voeu { public int Id { get; set; } public string Texte { get; set; } = \"\"; public int AuteurId { get; set; } }", "public record VoeuDto([Required] string Texte);", "public class Theatre(DbContextOptions<Theatre> o) : DbContext(o) { public DbSet<Voeu> Voeux => Set<Voeu>(); }", "[ApiController, Route(\"api/voeux\")]", "public class VoeuxController(Theatre _db) : ControllerBase", "{", "    [HttpGet(\"{id:int}\")] public async Task<Voeu?> ParId(int id) => await _db.Voeux.FindAsync(id);", "@", "}", "// services", "builder.Services.AddDbContext<Theatre>(o => o.UseSqlite(\"Data Source=t.db\"));", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new TokenValidationParameters { ValidateIssuer = false, ValidateAudience = false, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration[\"Jwt:Cle\"]!)) });", "// app", "app.UseAuthentication(); app.UseAuthorization();", "// appsettings.json", "{ \"Jwt\": { \"Cle\": \"la-cire-du-theatre-de-la-belle-mort\" } }", "// console", "Service<Theatre>().Database.EnsureCreated(); Porter(Jeton(\"1\", \"le roi\", \"spectateur\"));", "string r = Texte(\"POST /api/voeux {\\\"texte\\\":\\\"Que cela dure.\\\",\\\"auteurId\\\":9}\"); var v = Service<Theatre>().Voeux.Single();", "Console.WriteLine($\"{r.Split(' ')[0]} : vœu {v.Id}, de la personne {v.AuteurId}\\n« {v.Texte} »\");"] },
      indices: [
        "Un objet, avec ses deux propriétés entre accolades.",
        "Puis <code>Add</code>, sur la bonne table.",
        "Et la dernière ligne, celle sans laquelle rien ne part."
      ],
      reussite: "« Que cela dure », a écrit le roi. En bas, Galéjade lève son épée. Elle attrape la lumière. Elle l'attrape <em>beaucoup trop bien</em>. Dans la boîte noire, tout en haut, une lampe orange s'allume."
    }
  ],
  fin: "Trop tard pour arrêter quoi que ce soit : ici, on n'appelle personne. L'épée s'abat. Et un homme court, traverse la scène, un seau à bout de bras. « ARRÊTEZ ! C'EST LA VRAIE ! » <em>Gong.</em> L'épée s'est plantée dans le seau, à un doigt de l'écaille.",
  acquis: "Tu sais assembler une API complète : identité, règles, données, codes, pagination.",
  suite: "Silence. Siphon est debout devant quatre cents personnes, un roi et un dragon. Il tremble. Le mort ouvre un œil. « Merci, chuchote Firmin. Vous avez un très joli seau. » Et dans la salle, au premier rang, une voix : « <em>Placide ?</em> »"
};
