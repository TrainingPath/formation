/* Leçon 20 — « Contre vents et petites marées », épisode 20 : lire le journal, une migration additive, anonymiser, revenir en arrière.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Un étage de trop",
  decor: "marees-large",
  decorFin: "marees-demi-tour",
  avant: "La Mer Ronde était une bassine, chez Mme Échelle. Vingt escales, vingt objets : une répétition. Et la capitaine Bernique a signé pour la vraie mer.",
  debut: "Jeudi. Ça monte, ça descend. Tison est vert des <em>deux</em> côtés. « Montre tes mains », dit la capitaine à Vigie. Noires de goudron, jusqu'aux coudes. « <em>Ah</em>, dit-elle. Voilà. C'est une vraie. » Pavois file en tête, avec son étage tout neuf. À 9 h 41, il l'inaugure. À 9 h 42, on n'entend plus Pavois.",
  but: "Trouver ce qui a cassé, et savoir revenir en arrière.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "<em>L'Insubmersible</em> penche, le nez dans l'eau. À la longue-vue, Vigie lit son journal de bord. Il est fait pour ça : dire ce qui a changé, juste avant.",
      demande: "Quelle version a coulé ?",
      montre: ["09:00 info version 1.0.0 en service", "09:05 info GET /health 200", "09:41 info version 1.1.0 en service", "09:42 fail GET /health 503"],
      reponses: ["1.1.0", "version 1.1.0"],
      faux: [
        { t: "1.0.0", non: "Celle-là allait très bien : 200, à neuf heures cinq." },
        { t: "503", non: "C'est le cri, pas la cause. Remonte d'une ligne." },
        { t: "200", non: "Ça, c'était quand tout allait bien. Il y a une éternité : trente-sept minutes." }
      ],
      preuve: { lang: "bash", dans: ["cat > journal <<'FIN'", "@", "FIN", "awk '/ version / { v = $4 } / fail / { print v; exit }' journal"] },
      indices: [
        "Cherche la ligne qui échoue.",
        "Remonte jusqu'au dernier changement.",
        "C'est la version mise en service une minute plus tôt."
      ],
      reussite: "L'étage ! Personne ne l'avait essayé. Ni lui, ni Radoub, ni même le chat. La capitaine est toute blanche. Elle a déjà vu ça, il y a vingt ans. Il y avait une fanfare.",
      trouve: "Le journal dit ce qui a changé juste avant que ça casse."
    },
    {
      type: "toucher",
      recit: "Pour revenir à la version d'hier, il faut que la base la supporte encore. Or Pavois a aussi touché aux tables. Voici le code d'hier. Il ne sait rien de ce qui s'est passé depuis.",
      demande: "Quel changement le laisse travailler ?",
      montre: ["_db.Vents.Add(new Vent { Nom = \"Bise\" });", "await _db.SaveChangesAsync();"],
      choix: [
        { t: "Ajouter une colonne Etage, facultative", oui: true },
        { t: "Renommer la colonne Nom en Titre", non: "Il cherche <code>Nom</code>. Il ne le trouve plus. Il n'a pas été prévenu." },
        { t: "Supprimer la colonne Nom", non: "Il veut y écrire « Bise ». Il n'y a plus rien, là où il écrit." }
      ],
      preuve: { lang: "dotnet", dans: ["// mysql", "// Modele.cs", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class RegateContext : DbContext { public DbSet<Vent> Vents => Set<Vent>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null); }", "// Program.cs", "foreach (var (quoi, ordre) in new[] { (\"Ajouter une colonne Etage, facultative\", \"ALTER TABLE Vents ADD COLUMN Etage VARCHAR(40) NULL\"), (\"Renommer la colonne Nom en Titre\", \"ALTER TABLE Vents RENAME COLUMN Nom TO Titre\"), (\"Supprimer la colonne Nom\", \"ALTER TABLE Vents DROP COLUMN Nom\") })", "{", "    var _db = new RegateContext(); _db.Database.EnsureDeleted(); _db.Database.EnsureCreated(); _db.Database.ExecuteSqlRaw(ordre);", "    try", "    {", "        @", "        Console.WriteLine(quoi);", "    }", "    catch (DbUpdateException) { }", "}"] },
      indices: [
        "Le code d'hier écrit dans une colonne. Laquelle ?",
        "Elle doit être encore là, sous le même nom.",
        "On peut ajouter. On ne retire que plus tard, quand plus personne ne s'en sert."
      ],
      reussite: "Ajouter d'abord. Retirer bien plus tard, un autre jour. Pavois avait renommé la moitié des tables, « pour faire neuf ». On les lui a remises à l'endroit.",
      trouve: "Le code d'hier doit pouvoir lire la base d'aujourd'hui."
    },
    {
      type: "toucher",
      recit: "On repêche Pavois, sans un pavillon, avec une algue. Il a honte. « Effacez-moi ! Que personne ne sache que j'étais là ! » C'est son droit. Mais les comptes de la course ont besoin de ses douze locations.",
      demande: "Que fait-on ?",
      choix: [
        { t: "On efface tout, locations comprises", non: "Et les comptes de la semaine ne tombent plus juste. Il manque douze vents." },
        { t: "On garde tout : ça peut servir", non: "Il a demandé, et la loi est de son côté. Même trempé." },
        { t: "On garde les locations, sans dire à qui", oui: true }
      ],
      indices: [
        "Les chiffres servent encore. Le nom, non.",
        "On peut retirer la personne, et laisser le reste.",
        "Cela s'appelle « anonymiser »."
      ],
      reussite: "Douze locations, faites par personne. Pavois respire. Pour la première fois de sa vie, il n'est pas sur l'affiche. Il demande, tout bas, s'il pourrait avoir une serviette.",
      trouve: "Droit à l'oubli : on retire la personne, on garde les chiffres."
    },
    {
      type: "ecrire", comme: "code",
      recit: "<em>L'Insubmersible</em> tient encore, à un fil. Au registre, l'image d'hier existe toujours : on ne change jamais une image publiée. Il suffit que <code>.env.version</code> redemande la bonne, celle qui flottait.",
      demande: "Remplace, avec echo, tout le contenu du fichier.",
      montre: ["# .env.version contient : VERSION=1.1.0", "@"],
      reponses: ["echo \"VERSION=1.0.0\" > .env.version", "echo VERSION=1.0.0 > .env.version", "echo 'VERSION=1.0.0' > .env.version"],
      faux: [
        { t: "echo \"VERSION=1.1.0\" > .env.version", non: "C'est celle qui coule. Regarde le journal : laquelle allait bien ?" },
        { t: "echo \"1.0.0\" > .env.version", non: "Le bon numéro, tout seul au milieu du fichier. Numéro de quoi ? Il lui faut son nom." },
        { t: "echo \"VERSION=1.0.0\"", non: "Tu l'as dit bien fort. Tu ne l'as écrit nulle part." },
        { t: "echo \"VERSION=1.0.0\" .env.version", non: "Il manque la flèche qui envoie le texte dans le fichier." }
      ],
      preuve: { lang: "bash", dans: ["echo \"VERSION=1.1.0\" > .env.version", "{", "@", "} > /dev/null", "cat .env.version"], sortie: "VERSION=1.0.0" },
      indices: [
        "Le fichier tient sur une ligne : un nom, « égal », un numéro.",
        "Le numéro d'avant l'étage est dans le journal, à neuf heures.",
        "Une flèche, <code>&gt;</code>, puis le nom du fichier."
      ],
      reussite: "On relance. L'étage s'en va, l'eau s'en va, et <em>L'Insubmersible</em> se redresse, tel qu'il était hier, quand il flottait. Cinq minutes. « Revenir, dit la capitaine, ce n'est pas perdre. »"
    }
  ],
  fin: "Pour venir les chercher, la <em>Coquille</em> avait fait demi-tour. Bise les aurait renversés, et Mistral n'avait plus de souffle. C'est Risée qui nous a poussés jusqu'à eux, tout doucement, sans rien casser. Les dix autres sont arrivés depuis longtemps. Personne, à bord, n'a parlé de la course.",
  acquis: "Tu sais lire ce qui s'est passé, respecter les gens, et revenir en arrière.",
  suite: "Vendredi, une terre. Une vraie : les arbres y ont des racines, Tison a vérifié. Sur le quai, une banderole. On arrive onzième. Pavois, remorqué, arrive douzième. Il ne dit rien. Puis il dit : « Merci. » On a cru que c'était une mouette."
};
