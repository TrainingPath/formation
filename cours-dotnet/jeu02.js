/* Leçon 2 — « Le méchant ne salue pas », épisode 2 : l'injection de dépendances, l'interface, le conteneur.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "Deux moitiés de bougie",
  decor: "scene-magasin",
  decorFin: "scene-bougie",
  avant: "Au Théâtre de la Belle-Mort, un dragon meurt tous les soirs, et se relève dès que le rideau tombe. Hier, à la régie, tu as trouvé un papier : « Un soir, il ne se relèvera pas. »",
  debut: "« Une menace », dit Siphon, le pompier de service. Il note l'heure. Il pose son seau. Vésuve hausse ses énormes épaules : « Mourir ? Je fais ça tous les soirs. » Toi, tu penses à l'épée. Elle vient du Magasin, comme tout ici. Et le Magasin, c'est Pacotille, un magicien si vieux qu'il porte deux paires de lunettes.",
  but: "Apprends comment une épée arrive dans une main.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Ici, personne ne fabrique son accessoire, dit Pacotille. Le chevalier demande une épée. N'importe laquelle, pourvu que ce soit une épée. Moi, je la lui donne. »",
      demande: "Quel constructeur demande, au lieu de fabriquer ?",
      montre: ["public class Chevalier", "{", "    private readonly IEpee _epee;", "    @", "    public string Montrer() => _epee.Nom;", "}"],
      choix: [
        { t: "public Chevalier() { _epee = new EpeeDeBois(); }", non: "Il se la taille lui-même : elle est soudée à sa main. On ne pourra jamais lui en donner une autre." },
        { t: "public Chevalier(IEpee epee) { _epee = epee; }", oui: true },
        { t: "public Chevalier(EpeeDeBois epee) { _epee = epee; }", non: "Il demande, c'est bien. Mais il exige celle-là, et aucune autre. Le Magasin n'a que des « épées »." }
      ],
      preuve: { lang: "dotnet", sortie: "une épée de mousse", dans: ["// Theatre.cs", "public interface IEpee { string Nom { get; } }", "public class EpeeDeBois : IEpee { public string Nom => \"une épée de bois\"; }", "public class EpeeDeMousse : IEpee { public string Nom => \"une épée de mousse\"; }", "@", "// services", "builder.Services.AddScoped<IEpee, EpeeDeMousse>();", "builder.Services.AddScoped<Chevalier>();", "// console", "Console.WriteLine(Service<Chevalier>().Montrer());"] },
      indices: [
        "L'un des trois écrit <code>new</code>. Ce n'est plus à lui de le faire.",
        "Un <code>I</code> devant un nom, c'est un contrat : « une épée », sans dire laquelle.",
        "Recevoir le contrat, et le ranger dans le champ."
      ],
      reussite: "« Voilà, dit Pacotille. Il tend la main, il dit <em>épée</em>, et il ne regarde pas. » Le chevalier Galéjade, derrière toi, confirme : il ne regarde jamais. Il a le vertige.",
      trouve: "Une classe <em>réclame</em> ses outils dans son constructeur, par leur contrat (<code>IEpee</code>). Jamais de <code>new</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« À toi, dit Pacotille. La régie a besoin d'un carnet. Tu ne l'achètes pas. Tu le demandes. » Il croise les bras. Il a six bras, ce matin : une expérience.",
      demande: "Écris le constructeur de <code>Regie</code> : il reçoit un <code>ICarnet carnet</code> et le range dans <code>_carnet</code>.",
      montre: ["public class Regie", "{", "    private readonly ICarnet _carnet;", "    @", "}"],
      reponses: ["public Regie(ICarnet carnet) { _carnet = carnet; }", "public Regie(ICarnet carnet) => _carnet = carnet;", "public Regie(ICarnet carnet)\n{\n    _carnet = carnet;\n}"],
      faux: [
        { t: "public Regie() { _carnet = new Carnet(); }", non: "Tu viens de l'acheter ! Reçois-le, entre les parenthèses." },
        { t: "public Regie(ICarnet carnet) { carnet = _carnet; }", non: "À l'envers : tu remplaces le carnet reçu par une poche vide." },
        { t: "public void Regie(ICarnet carnet) { _carnet = carnet; }", non: "Avec <code>void</code>, ce n'est plus un constructeur. Rien devant le nom, à part <code>public</code>." },
        { t: "public Regie(ICarnet) { _carnet = ICarnet; }", non: "Il te manque un nom, pour celui que tu reçois : le type, <em>puis</em> le nom." }
      ],
      preuve: { lang: "dotnet", sortie: "carnet neuf, couverture rouge", dans: ["// Theatre.cs", "public interface ICarnet { string Etat { get; } }", "public class CarnetRouge : ICarnet { public string Etat => \"carnet neuf, couverture rouge\"; }", "public class Carnet : ICarnet { public string Etat => \"acheté en ville\"; }", "@", "// services", "builder.Services.AddScoped<ICarnet, CarnetRouge>();", "builder.Services.AddScoped<Regie>();", "// console", "var r = Service<Regie>();", "Console.WriteLine(((ICarnet)typeof(Regie).GetField(\"_carnet\", System.Reflection.BindingFlags.NonPublic | System.Reflection.BindingFlags.Instance)!.GetValue(r)!).Etat);"] },
      indices: [
        "Un constructeur porte le nom de la classe, sans type de retour.",
        "Entre parenthèses : ce qu'il réclame, un type et un nom.",
        "Dans les accolades : le champ reçoit le paramètre."
      ],
      reussite: "Un carnet rouge tombe du plafond, pile dans ta main. Tu y recopies le papier d'hier. Un soir, il ne se relèvera pas. L'écriture tremble, même recopiée.",
      trouve: "Le champ <code>_carnet</code> est <code>readonly</code> : il ne se remplit qu'une fois, dans le constructeur."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Et comment savez-vous laquelle donner ? — Je ne regarde jamais ce que je donne, dit Pacotille. Je regarde le registre. » Une ligne. Une seule. Le chevalier, lui, n'a pas changé d'une lettre.",
      demande: "Le chevalier affiche <code>_epee.Toucher(\"bougie\")</code>. Que lit-on ?",
      montre: ["// services", "builder.Services.AddScoped<IEpee, EpeeVraie>();", "// Theatre.cs", "public class EpeeDeBois : IEpee { public string Toucher(string x) => x + \" : toc.\"; }", "public class EpeeVraie : IEpee { public string Toucher(string x) => x + \", en deux.\"; }"],
      reponses: ["bougie, en deux."],
      faux: [
        { t: "bougie : toc.", non: "C'est ce que tout le monde croit. Relis le registre, pas l'habitude." },
        { t: "épée, en deux.", non: "On écrit ce que l'épée a touché. Regarde ce qu'il y a entre les guillemets." }
      ],
      preuve: { lang: "dotnet", dans: ["@", "public interface IEpee { string Toucher(string x); }", "public class Chevalier(IEpee _epee) { public void Jouer() => Console.WriteLine(_epee.Toucher(\"bougie\")); }", "// services", "builder.Services.AddScoped<Chevalier>();", "// console", "Service<Chevalier>().Jouer();"] },
      indices: [
        "Le registre lie un contrat à une classe.",
        "Ce n'est pas <code>EpeeDeBois</code> qui est inscrite.",
        "Remplace <code>x</code> par « bougie » dans la bonne classe."
      ],
      reussite: "Répétition. Galéjade lève son épée, effleure un chandelier. Rien. Puis la moitié haute de la bougie glisse, très lentement, et tombe. Coupe parfaite. Galéjade regarde sa main, et s'évanouit.",
      trouve: "Changer d'accessoire, c'est changer <em>une ligne</em> du registre. Ceux qui s'en servent ne voient rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« C'est pourtant ce qui est écrit », dit Pacotille. Il change de lunettes. Il pâlit. « Ce n'est pas mon encre. » Quelqu'un a récrit la ligne. Il faut la remettre comme avant. Tout de suite.",
      demande: "Avec <code>AddScoped</code> : quand on demande un <code>IEpee</code>, donner une <code>EpeeDeBois</code>.",
      reponses: ["builder.Services.AddScoped<IEpee, EpeeDeBois>();"],
      faux: [
        { t: "builder.Services.AddScoped<EpeeDeBois, IEpee>();", non: "À l'envers : d'abord ce qu'on demande, ensuite ce qu'on donne." },
        { t: "builder.Services.AddScoped<EpeeDeBois>();", non: "L'épée est au magasin, mais personne ne la demande sous ce nom. Il manque le contrat." },
        { t: "builder.AddScoped<IEpee, EpeeDeBois>();", non: "Le registre, c'est <code>builder.Services</code>." },
        { t: "IEpee epee = new EpeeDeBois();", non: "Tu en tailles une toi-même. Celle du registre, elle, coupe toujours." }
      ],
      preuve: { lang: "dotnet", sortie: "bougie : toc.", dans: ["// Theatre.cs", "public interface IEpee { string Toucher(string x); }", "public class EpeeDeBois : IEpee { public string Toucher(string x) => x + \" : toc.\"; }", "public class EpeeVraie : IEpee { public string Toucher(string x) => x + \", en deux.\"; }", "public class Chevalier(IEpee _epee) { public void Jouer() => Console.WriteLine(_epee.Toucher(\"bougie\")); }", "// services", "@", "builder.Services.AddScoped<Chevalier>();", "// console", "Service<Chevalier>().Jouer();"] },
      indices: [
        "On part du registre : <code>builder.Services</code>.",
        "Entre chevrons, deux noms : le contrat, puis la classe.",
        "Rien entre les parenthèses, et un point-virgule."
      ],
      reussite: "Toc, fait la nouvelle épée sur ton crâne. Tout le monde respire. Ce soir encore, Vésuve mourra pour rire. Mais quelqu'un, dans cette maison, sait écrire dans le registre. Et voulait que ça coupe."
    }
  ],
  fin: "Siphon ramasse les deux moitiés de bougie, les glisse dans son seau, et note l'heure. « Une vraie épée sur une scène. Article 8. En principe, je devrais fermer. » Il regarde le dragon, longtemps, sans sourire. « En principe. »",
  acquis: "Tu sais demander au lieu de fabriquer, et inscrire au conteneur qui fournit quoi.",
  suite: "« Qui vient ici, la nuit ? » demandes-tu à Pacotille. Il te montre la liste des entrées, accrochée à la porte. Elle est blanche. « Elle se remplit, pourtant, dit-il. Je l'ai vue se remplir. Et chaque fois que je l'ouvre, elle est neuve. »"
};
