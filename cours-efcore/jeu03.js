/* Leçon 3 — « Encore mardi », épisode 3 : l'entité, les conventions, les étiquettes.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "Un moule pour chacun",
  decor: "mardi-tour",
  decorFin: "mardi-moule",
  avant: "La fournée éclate avant même d'entrer dans le four. Quelque chose cloche donc sur le plateau. Mais sur ce plateau, il y a tout un village.",
  debut: "Troisième mardi. « Comment fabrique-t-on une tablette ? » demandes-tu. « Avec un moule, pardi ! » dit Barbotine. Une classe, c'est un moule. Et il y a des règles que personne n'écrit, parce que tout le monde les connaît. Sauf toi. Colombine grimpe sur le tour. « Moi d'abord ! »",
  but: "Apprends à lire un moule. Et ce qu'il cache.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Le moule des invités. Sans une seule consigne, EF Core en déduit toute une table : la clé, les types, ce qui est obligatoire. Colombine n'a pas encore de surnom : on le reçoit le jour de ses huit ans.",
      demande: "Quelle case a le droit de rester vide ?",
      montre: ["public class Invite", "{", "    public int Id { get; set; }", "    public string Nom { get; set; }", "    public string? Surnom { get; set; }", "    public int Age { get; set; }", "}"],
      choix: [
        { t: "public int Id { get; set; }", non: "La clé ! Sans numéro, on ne la retrouverait jamais." },
        { t: "public string Nom { get; set; }", non: "Un <code>string</code> tout court est obligatoire. Elle a un nom, et elle y tient." },
        { t: "public string? Surnom { get; set; }", oui: true },
        { t: "public int Age { get; set; }", non: "Un <code>int</code> vaut toujours quelque chose. Ici, sept. Depuis un moment." }
      ],
      preuve: { lang: "dotnet", sortie: "Surnom", dans: ["// Laveille.cs", "@", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "Console.WriteLine(string.Join(\", \", new Laveille().Model.FindEntityType(typeof(Invite))!.GetProperties().Where(p => p.IsNullable).Select(p => p.Name)));"] },
      indices: [
        "Un petit signe change tout.",
        "En C#, il se colle au type, et il veut dire « ou rien ».",
        "Cherche le point d'interrogation."
      ],
      reussite: "« Vide, mais pas pour longtemps ! Demain, j'ai huit ans, et on me donne un surnom. C'est la tradition. » Elle a laissé la place sur sa tablette, bien au milieu, avec un petit cadre autour.",
      trouve: "<code>string</code> : obligatoire. <code>string?</code> : peut rester vide. <code>Id</code> : la clé primaire."
    },
    {
      type: "toucher", code: true,
      recit: "Elle se penche à ton oreille. « J'ai un secret. Mais ne le mets <em>pas</em> au registre. » Il faut donc que la case existe sur l'objet, et jamais dans la base.",
      demande: "Quelle étiquette colles-tu au-dessus ?",
      montre: ["@", "public string? Secret { get; set; }"],
      choix: [
        { t: "[Required]", non: "Obligatoire ! C'est le contraire : tu la forces à tout raconter." },
        { t: "[NotMapped]", oui: true },
        { t: "[MaxLength(1)]", non: "Un secret d'une seule lettre. Il est tout de même au registre, et il ne veut plus rien dire." }
      ],
      preuve: { lang: "dotnet", sortie: "au registre : Id, Nom", dans: ["// Laveille.cs", "public class Invite", "{", "public int Id { get; set; }", "public string Nom { get; set; } = \"\";", "@", "}", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "Console.WriteLine(\"au registre : \" + string.Join(\", \", new Laveille().Model.FindEntityType(typeof(Invite))!.GetProperties().Select(p => p.Name)));"] },
      indices: [
        "Faire correspondre une classe et une table, c'est du <em>mapping</em>.",
        "On veut que cette propriété-là ne corresponde à rien.",
        "« Pas », en anglais : <em>not</em>."
      ],
      reussite: "« Le soir, sous le pont, il y a un monsieur en vert qui parle tout seul. » Elle met un doigt sur ses lèvres. Demain, elle aura oublié te l'avoir dit : ce n'est écrit nulle part.",
      trouve: "<code>[NotMapped]</code> : sur l'objet, jamais dans la base."
    },
    {
      type: "ecrire",
      recit: "Le moule suivant porte une vieille étiquette, collée par la mère de Barbotine. « Elle avait ses mots à elle. J'ai gardé l'étiquette, et j'ai continué à dire <em>invités</em>. »",
      demande: "Sous quel nom la table est-elle rangée dans la base ?",
      montre: ["[Table(\"Convives\")]", "public class Invite", "{", "    public int Id { get; set; }", "}", "", "public class Laveille : DbContext", "{", "    public DbSet<Invite> Invites { get; set; }", "", "    protected override void OnConfiguring(DbContextOptionsBuilder options)", "        => options.UseSqlServer(\"Server=grand-feu;Database=LundiSoir\");", "}"],
      reponses: ["Convives"],
      faux: [
        { t: "Invites", non: "Sans étiquette, oui : EF Core prend le nom du <code>DbSet</code>. Mais il y a une étiquette." },
        { t: "Invite", non: "C'est le nom de la classe. L'étiquette, elle, parle de la table." },
        { t: "Laveille", non: "Ça, c'est le registre entier." }
      ],
      preuve: { lang: "dotnet", sortie: "Convives", dans: ["// Laveille.cs", "@", "// Program.cs", "Console.WriteLine(new Laveille().Model.FindEntityType(typeof(Invite))!.GetTableName());"] },
      indices: [
        "Trois noms possibles : celui de la classe, celui du <code>DbSet</code>, celui de l'étiquette.",
        "Une étiquette sert à corriger ce qu'EF Core aurait deviné.",
        "Lis ce qui est entre crochets, tout en haut."
      ],
      reussite: "C'est le mot de sa mère qui gagne. Tison approuve, la bouche pleine : il est au troisième étage du gâteau. Il s'est fixé une règle, dit-il. Jamais le même étage deux jours de suite.",
      trouve: "<code>[Table(\"…\")]</code> l'emporte sur le nom du <code>DbSet</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier moule. Ce matin, une tablette est arrivée sans aucun nom. Et celle de tante Argile-Rose-Eugénie-Philomène-du-Haut-Fourneau dépassait du plateau. Il faut deux étiquettes.",
      demande: "Écris-les : <code>Nom</code> est obligatoire, et fait cinquante lettres au plus.",
      montre: ["@", "public string Nom { get; set; }"],
      reponses: ["[Required]\n[MaxLength(50)]", "[MaxLength(50)]\n[Required]", "[Required, MaxLength(50)]", "[MaxLength(50), Required]", "[Required]\n[StringLength(50)]"],
      faux: [
        { t: "[Required]", non: "Et tante Argile-Rose-Eugénie ? Elle dépasse toujours." },
        { t: "[MaxLength(50)]", non: "Elle ne dépasse plus. Mais une tablette sans nom passerait encore." },
        { t: "[Required(50)]", non: "Celle-là ne compte pas les lettres. Il en faut une deuxième, rien que pour la longueur." },
        { t: "Required\nMaxLength(50)", non: "Une étiquette se colle avec des crochets." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "Nom : obligatoire, 50 lettres au plus", dans: ["// Laveille.cs", "#nullable disable", "public class Invite", "{", "public int Id { get; set; }", "@", "}", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "var nom = new Laveille().Model.FindEntityType(typeof(Invite)).FindProperty(\"Nom\");", "Console.WriteLine($\"Nom : {(nom.IsNullable ? \"facultatif\" : \"obligatoire\")}, {nom.GetMaxLength()} lettres au plus\");"] },
      indices: [
        "Deux étiquettes, chacune entre crochets.",
        "« Obligatoire », en anglais : <em>required</em>.",
        "« Longueur maximale » : <em>max length</em>, en un mot, avec le nombre entre parenthèses."
      ],
      reussite: "« Argile », tout court. Tante Argile boude un peu. À midi, tu connais tous les moules de l'atelier : les invités, les chaises, les assiettes. Il en reste un, au fond, sous un chiffon."
    }
  ],
  fin: "« Celui-là, c'est pour ce soir, dit Barbotine en baissant la voix. On n'en fait que deux. C'est une <em>promesse</em>. » Elle retourne le moule. Au dos, il y a une date. Elle fronce les sourcils. « Tiens. C'est drôle, ça. » Et le gâteau s'écroule : Tison était dedans.",
  acquis: "Tu sais lire une entité : la clé, les types, ce qui peut rester vide, ce qui n'ira jamais en base.",
  suite: "À minuit, BOUM. Au matin, elle a oublié la date, le moule, et ta question. Mais il existe une liste où toutes les dates du village sont écrites. Elle ne passe pas par le four. C'est la liste des <em>plans</em>."
};
