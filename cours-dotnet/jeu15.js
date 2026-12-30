/* Leçon 15 — « Le méchant ne salue pas », épisode 15 : xUnit, Assert, la doublure, WebApplicationFactory.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "La doublure",
  decor: "scene-doublure",
  decorFin: "scene-chut",
  avant: "Sous la scène, une main écrit « vraie » dans les tuyaux. Madame Tringle, Pacotille et Siphon ont la clé. Sur le sol, il y avait un rond d'eau.",
  debut: "On n'accuse pas un pompier pour un peu d'eau. Il faut le prendre sur le fait, et il change d'heure tous les jours. Tu ne peux pas regarder l'épée toutes les cinq minutes. « Toi, non, dit Filigrane. Mais tu peux écrire la question une fois, et la faire poser par quelqu'un d'autre. »",
  but: "Écris des questions qui veillent à ta place.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une question qui se pose toute seule, cela s'appelle un <em>test</em>. On prépare l'épée du soir. On agit : elle touche une bougie. Et l'on vérifie. Pas en regardant. En <em>exigeant</em>.",
      demande: "Quelle ligne devient rouge si l'épée n'est plus en bois ?",
      montre: ["[Fact]", "public void L_epee_du_soir_ne_coupe_pas()", "{", "    var epee = new EpeeDuSoir();", "    var son = epee.Toucher(\"bougie\");", "    @", "}"],
      choix: [
        { t: "Console.WriteLine(son);", non: "Il le dit à voix haute, dans une salle vide. Et le test reste vert, quoi qu'il arrive." },
        { t: "Assert.Equal(\"toc\", son);", oui: true },
        { t: "Assert.NotNull(epee);", non: "« Il y a une épée. » La vraie aussi, c'est une épée." }
      ],
      preuve: { lang: "dotnet", sortie: "en bois : vert\nvraie : rouge", dans: ["// Tests.cs", "public class EpeeDuSoir { public static bool Vraie; public string Toucher(string x) => Vraie ? x + \" en deux\" : \"toc\"; }", "public class EpeeTests", "{", "@", "}", "// Program.cs", "Console.WriteLine(\"en bois : \" + Essais.Couleur(typeof(EpeeTests)));", "EpeeDuSoir.Vraie = true;", "Console.WriteLine(\"vraie : \" + Essais.Couleur(typeof(EpeeTests)));"] },
      indices: [
        "Un test qui ne vérifie rien est toujours vert.",
        "Que doit faire une épée de bois sur une bougie ?",
        "Comparer ce qu'on attend, d'abord, et ce qu'on obtient."
      ],
      reussite: "Vert. Tu échanges l'épée, pour essayer. Rouge ! Tu la remets. Vert. « C'est la première fois que quelqu'un regarde vraiment cette épée », dit Filigrane.",
      trouve: "<code>[Fact]</code> marque un test. <code>Assert.Equal(attendu, obtenu)</code> le fait échouer si c'est différent."
    },
    {
      type: "toucher", code: true,
      recit: "Le chevalier demande son épée au Magasin. Mais réveiller le vrai Magasin toutes les cinq minutes… Pacotille dort dedans, et il mord. « Alors, dit Filigrane, on lui met une <em>doublure</em>. Quelqu'un qui dit les mêmes mots, sans le reste. »",
      demande: "Que donnes-tu au chevalier, pour le test ?",
      montre: ["var chevalier = new Chevalier(@);", "Assert.Equal(\"toc\", chevalier.Frapper());"],
      choix: [
        { t: "new Magasin()", non: "Le vrai. Il s'allume, il grince, et un vieux magicien se lève en pyjama. Le test est rouge, lui aussi." },
        { t: "new FauxMagasin()", oui: true },
        { t: "null", non: "Personne ? Le chevalier tend la main, et tombe dans le vide." }
      ],
      preuve: { lang: "dotnet", sortie: "vert", dans: ["// Tests.cs", "public interface IMagasin { string Donner(); }", "public class Magasin : IMagasin { public string Donner() => throw new Exception(\"Qui va là ?!\"); }", "public class FauxMagasin : IMagasin { public string Donner() => \"toc\"; }", "public class Chevalier(IMagasin m) { public string Frapper() => m.Donner(); }", "public class ChevalierTests", "{", "[Fact] public void Il_frappe_pour_rire()", "{", "@", "}", "}", "// Program.cs", "Console.WriteLine(Essais.Couleur(typeof(ChevalierTests)));"] },
      indices: [
        "Le chevalier demande un <code>IMagasin</code>. N'importe lequel.",
        "Pour un test, on veut quelque chose de simple, et de silencieux.",
        "C'est la récompense de l'épisode 2 : comme il <em>demande</em>, on peut lui en donner un faux."
      ],
      reussite: "« C'est mon métier, dit Filigrane. Être là, à la place de. » Elle le dit sans amertume. « Je connais les vingt minutes de sa mort par cœur. Je les répète le soir, dans la buanderie. »",
      trouve: "Une <em>doublure</em> remplace une vraie dépendance pendant un test. C'est possible parce qu'on l'injecte."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dernière question, posée par la grande porte : une usine monte tout le théâtre, en mémoire, et un faux client frappe au vrai guichet. L'épée numéro 1 existe. La 99, non : le guichet répond comme tu le lui as appris.",
      demande: "De quelle couleur est ce test ?",
      montre: ["[Fact]", "public async Task Le_guichet_connait_l_epee()", "{", "    var reponse = await _client.GetAsync(\"/api/epees/99\");", "    Assert.Equal(HttpStatusCode.OK, reponse.StatusCode);", "}"],
      reponses: ["rouge"],
      faux: [
        { t: "vert", non: "Le guichet répond 404, et l'on exigeait <code>OK</code>. Ce n'est pas la même chose." },
        { t: "404", non: "C'est ce que répond le guichet. Et le test, lui, qu'en dit-il ?" }
      ],
      preuve: { lang: "dotnet", dans: ["// Program.cs", "var builder = WebApplication.CreateBuilder(args);", "builder.Services.AddControllers();", "var app = builder.Build();", "app.MapControllers();", "app.Run();", "public partial class Program { }", "// Epees.cs", "[ApiController, Route(\"api/epees\")]", "public class EpeesController : ControllerBase { [HttpGet(\"{id}\")] public ActionResult<string> Une(int id) => id == 1 ? \"bois\" : NotFound(); }", "public class EpeesTests(WebApplicationFactory<Program> usine) : IClassFixture<WebApplicationFactory<Program>>", "{", "    readonly HttpClient _client = usine.CreateClient();", "@", "}", "// console", "Console.WriteLine(Essais.Couleur(typeof(EpeesTests)));"] },
      indices: [
        "Que répond un guichet bien élevé pour une chose absente ?",
        "Que demande le <code>Assert</code> ?",
        "Deux valeurs différentes : le test échoue."
      ],
      reussite: "Rouge. « Donc il marche », dit Filigrane. Un test qui n'a jamais été rouge dort peut-être. Tison, lui, ne dort pas. Il a remis son costume d'arbre. On ne lui a rien demandé.",
      trouve: "<code>WebApplicationFactory</code> monte toute l'application en mémoire : on teste l'API de bout en bout."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Vérifiez aussi la règle, demande Firmin. Au cas où elle aurait changé dans la nuit. On ne sait jamais. » Tu n'as pas le cœur de refuser. On teste donc que le bureau <em>refuse</em> : il doit lancer une <code>RegleMetierException</code>.",
      demande: "En une ligne : exige que <code>service.Saluer(\"dragon\")</code> lance une <code>RegleMetierException</code>.",
      montre: ["[Fact]", "public void Le_mechant_ne_salue_pas()", "{", "    var service = new SalutService(new FausseTroupe());", "    @", "}"],
      reponses: ["Assert.Throws<RegleMetierException>(() => service.Saluer(\"dragon\"));"],
      faux: [
        { t: "Assert.Throws<RegleMetierException>(service.Saluer(\"dragon\"));", non: "Tu appelles toi-même, et l'exception te tombe dessus. Donne-lui <em>le geste à faire</em> : <code>() =&gt; …</code>" },
        { t: "Assert.Null(service.Saluer(\"dragon\"));", non: "Il ne rend pas <code>null</code> : il refuse, bruyamment." },
        { t: "service.Saluer(\"dragon\");", non: "Vert le jour où la règle disparaît, rouge aujourd'hui. Exactement l'inverse." },
        { t: "Assert.Throws<RegleMetierException>(() => service.Saluer(\"arbre\"));", non: "L'arbre a le droit de saluer. Il en abuse, même." }
      ],
      preuve: { lang: "dotnet", sortie: "avec la règle : vert\nsans la règle : rouge", dans: ["// Tests.cs", "public class RegleMetierException(string m) : Exception(m) { }", "public class FausseTroupe { public static bool Regle = true; public bool Mechant(string r) => Regle && r == \"dragon\"; }", "public class SalutService(FausseTroupe t) { public string Saluer(string role) => t.Mechant(role) ? throw new RegleMetierException(\"Le méchant ne salue pas.\") : role; }", "public class SalutTests", "{", "@", "}", "// Program.cs", "Console.WriteLine(\"avec la règle : \" + Essais.Couleur(typeof(SalutTests)));", "FausseTroupe.Regle = false;", "Console.WriteLine(\"sans la règle : \" + Essais.Couleur(typeof(SalutTests)));"] },
      indices: [
        "Un <code>Assert</code> attend une exception : <code>Throws</code>.",
        "Entre chevrons, le type de l'exception attendue.",
        "Entre parenthèses, une lambda sans paramètre, qui fait le geste."
      ],
      reussite: "Vert. La règle n'a pas bougé. « Bon », dit Firmin. Les tests tournent, toutes les cinq minutes. Midi, vert. Quinze heures, vert. Dix-sept heures dix : <em>rouge</em>. Tu cours. Le Magasin est vide."
    }
  ],
  fin: "Tu te caches dans le pot, avec Tison. Une feuille t'entre dans l'œil. À dix-huit heures, la porte grince. Une longue silhouette pâle décroche l'épée, en tire une autre de son châle. « Bonsoir, l'arbre, dit Filigrane. Bonsoir, la régie. »",
  acquis: "Tu sais écrire un test, remplacer une dépendance par une doublure, et tester un refus.",
  suite: "« Depuis le soir de la bougie, dit-elle. Je remets celle en bois. Je voulais son rôle, vous savez. Vingt ans que je le veux. Mais pas comme ça. » Elle n'a jamais vu l'autre : elle arrive toujours après. « Il ferme derrière lui. À clé. Avec <em>sa</em> clé. »"
};
