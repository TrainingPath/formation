/* Leçon 14 — « Le méchant ne salue pas », épisode 14 : appsettings, environnements, variables, secrets.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "Sous la scène",
  decor: "scene-machines",
  decorFin: "scene-craie",
  avant: "Vésuve l'Effroyable s'appelle Firmin, et il croit que la salle le déteste. L'épée est en bois au registre, en bois sur sa fiche. Pourtant, certains soirs, elle coupe.",
  debut: "En bois dans le registre. En bois dans les réglages. En bois sur la fiche. « Alors, dit Filigrane, il existe un endroit où quelqu'un parle plus fort que tous les papiers. » Elle rougit : elle a dit une phrase entière. « Sous la scène. Dans la salle des machines. »",
  but: "Trouve la voix qui parle plus fort que les papiers.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le théâtre lit ses réglages en trois fois. D'abord le grand cahier. Puis le cahier des répétitions, qui corrige le grand. Puis les tuyaux de cuivre, qui corrigent tout le monde. On répète : l'environnement est <code>Development</code>.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// appsettings.json", "{ \"Theatre\": { \"Epee\": \"bois\", \"Fumee\": \"rose\", \"Rideau\": \"rouge\" } }", "// appsettings.Development.json", "{ \"Theatre\": { \"Fumee\": \"verte\" } }", "// env THEATRE__EPEE=vraie", "// Program.cs", "var c = WebApplication.CreateBuilder(args).Configuration;", "Console.WriteLine($\"{c[\"Theatre:Epee\"]} {c[\"Theatre:Fumee\"]} {c[\"Theatre:Rideau\"]}\");"],
      reponses: ["vraie verte rouge"],
      faux: [
        { t: "bois rose rouge", non: "Ça, c'est le grand cahier seul. Deux voix parlent après lui." },
        { t: "bois verte rouge", non: "Et le tuyau de cuivre ? La variable d'environnement a le dernier mot." },
        { t: "vraie verte", non: "Le rideau n'est corrigé nulle part : il garde la valeur du grand cahier." }
      ],
      preuve: { lang: "dotnet" },
      indices: [
        "Pour chaque réglage, cherche la <em>dernière</em> voix qui en parle.",
        "Le cahier des répétitions ne parle que de la fumée.",
        "Le tuyau, lui, ne parle que de l'épée."
      ],
      reussite: "« Vraie. » Voilà. Tous les papiers disent <em>bois</em>, et un tuyau dit <em>vraie</em>. Le tuyau gagne. C'est même son métier. Il suffisait d'y souffler un mot.",
      trouve: "<code>appsettings.json</code>, puis celui de l'environnement, puis les variables d'environnement : la dernière source gagne."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut souffler « bois » dans le même tuyau. Dans les cahiers, le réglage s'appelle <code>Theatre:Epee</code>. Mais les deux-points ne passent pas dans tous les tuyaux. On les remplace.",
      demande: "Sous quel nom le dire au tuyau ?",
      montre: ["@=bois"],
      choix: [
        { t: "THEATRE_EPEE", non: "Un seul trait : pour lui, c'est un seul mot, très long. Personne ne répond à ce nom." },
        { t: "THEATRE__EPEE", oui: true },
        { t: "THEATRE.EPEE", non: "Un point, ici, ne veut rien dire. Le tuyau tousse." }
      ],
      preuve: { lang: "dotnet", sortie: "bois", dans: ["// appsettings.json", "{ \"Theatre\": { \"Epee\": \"vraie\" } }", "// env @", "// Program.cs", "Console.WriteLine(WebApplication.CreateBuilder(args).Configuration[\"Theatre:Epee\"]);"] },
      indices: [
        "Les deux-points séparent la section et la clé.",
        "Dans une variable d'environnement, ils deviennent des soulignés.",
        "Au pluriel."
      ],
      reussite: "« <em>Bois</em> », répète le tuyau, docile. Tout là-haut, une lame redevient une planche. Tison colle son oreille au cuivre. « Il y a de l'écho, dit-il. On entend couler de l'eau. »",
      trouve: "<code>Theatre:Epee</code> dans les fichiers, <code>THEATRE__EPEE</code> dans l'environnement : deux soulignés."
    },
    {
      type: "toucher", code: true,
      recit: "Tu ouvres le grand cahier, et tu blêmis. Celui-là, on le recopie, on l'envoie, on le range dans Git, où tout le monde peut le lire. Et l'on n'efface pas ce qui est passé par Git.",
      demande: "Quelle ligne ne devrait jamais s'y trouver ?",
      montre: ["// appsettings.json", "{", "  \"Places\": 400,", "  \"CleDuCoffre\": \"4471\",", "  \"Rideau\": \"rouge\"", "}"],
      choix: [
        { t: "\"Places\": 400,", non: "Tout le monde peut compter les fauteuils." },
        { t: "\"CleDuCoffre\": \"4471\",", oui: true },
        { t: "\"Rideau\": \"rouge\"", non: "Ce n'est pas un secret. C'est même assez voyant." }
      ],
      preuve: { lang: "dotnet", sortie: "le fichier livre : 4471", dans: ["@", "// Program.cs", "Console.WriteLine(\"le fichier livre : \" + WebApplication.CreateBuilder(args).Configuration[\"CleDuCoffre\"]);"] },
      indices: [
        "Que ferait un voleur, avec ce fichier ?",
        "Un secret ne se range pas avec le code.",
        "Il vit dans une variable d'environnement, ou dans les <code>user-secrets</code>."
      ],
      reussite: "On change le code du coffre : l'effacer ne suffirait pas. Dedans, il n'y a d'ailleurs qu'un sandwich, daté d'un autre siècle. Mais c'est une question de principe.",
      trouve: "Un secret ne va jamais dans Git. S'il y est passé, on le <em>change</em>. L'effacer ne suffit pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Désormais, à chaque lever de rideau, la régie demandera elle-même au théâtre quelle épée est réglée. À la configuration entière : elle sait qui a parlé en dernier. Et si ce n'est pas « bois », on ne joue pas.",
      demande: "Range dans <code>epee</code> la valeur de la clé <code>Epee</code>, section <code>Theatre</code>, lue dans la configuration de <code>builder</code>.",
      montre: ["string? epee = @;"],
      reponses: ["builder.Configuration[\"Theatre:Epee\"]", "builder.Configuration.GetValue<string>(\"Theatre:Epee\")", "builder.Configuration.GetSection(\"Theatre\")[\"Epee\"]"],
      faux: [
        { t: "builder.Configuration[\"Epee\"]", non: "Au premier niveau, il n'y a pas d'<code>Epee</code>. Elle est rangée dans une section." },
        { t: "builder.Configuration[\"Theatre__Epee\"]", non: "Les deux soulignés, c'est pour les tuyaux. Dans le code, on écrit les deux-points." },
        { t: "builder.Configuration.GetConnectionString(\"Epee\")", non: "Cela cherche une base de données nommée « Epee ». Intéressant, mais non." },
        { t: "\"bois\"", non: "Tu réponds à sa place ! C'est justement ce qu'on ne sait pas." }
      ],
      preuve: { lang: "dotnet", sortie: "réglée sur : vraie. On ne joue pas.", dans: ["// appsettings.json", "{ \"Theatre\": { \"Epee\": \"bois\" } }", "// env THEATRE__EPEE=vraie", "// Program.cs", "var builder = WebApplication.CreateBuilder(args);", "@", "Console.WriteLine($\"réglée sur : {epee}. {(epee == \"bois\" ? \"On joue.\" : \"On ne joue pas.\")}\");"] },
      indices: [
        "On part de <code>builder.Configuration</code>.",
        "Entre crochets, un texte : la section, un séparateur, la clé.",
        "Dans le code, le séparateur est <code>:</code>."
      ],
      reussite: "La première fois, elle répond : « Réglée sur : vraie. » Quelqu'un est repassé, entre midi et maintenant. Tu descends, une lanterne à la main, en marchant sur le bord des marches."
    }
  ],
  fin: "Personne. Mais sur le gros tuyau, à la craie toute fraîche : <em>THEATRE__EPEE=vraie</em>. De belles capitales, bien droites, comme sur les étiquettes des extincteurs. Tu passes ton doigt dessus. Au sol, un rond d'eau.",
  acquis: "Tu sais d'où viennent les réglages, lequel gagne, et où l'on ne met jamais un secret.",
  suite: "« Qui a la clé de cette salle ? » demandes-tu. Madame Tringle compte. « Moi. Pacotille, pour les fumées. Et Siphon, bien sûr. Le pompier a toutes les clés. » Elle s'arrête. Tison regarde le rond d'eau. Personne ne dit rien, et tout le monde a entendu."
};
