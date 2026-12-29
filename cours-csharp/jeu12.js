/* Leçon 12 — « La Fausse Note », épisode 12 : deux objets séparés, une méthode d'objet, null, fabriquer et utiliser un objet.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Sous le cuivre",
  decor: "coulisses",
  avant: "L'orgue a mille tuyaux, aucun pour le do dièse, et un énorme qui s'ouvre sur le ciel. Croche allait dire quelque chose. Elle s'est arrêtée net.",
  debut: "Tison tient la bougie. Tu dévisses quatre vis, tout doucement, et la petite porte s'ouvre. Sous le cuivre, pas de rouages : du texte. Une classe entière, gravée en lettres minuscules, avec des ratures, des essais, des petits dessins dans la marge. On l'a fabriquée avec beaucoup de soin. Et beaucoup d'affection.",
  but: "Lis ce qui fait marcher Croche, et remets-la sur pied.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Première surprise : Soupir sort du même moule. « On est donc pareils ? » demande-t-il, inquiet pour elle. Même forme, oui. Mais son ressort est à lui.",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["Automate a = new Automate();", "a.Nom = \"Croche\";", "a.Ressort = 1;", "Automate b = new Automate();", "b.Nom = \"Soupir\";", "b.Ressort = 9;", "a.Ressort = a.Ressort + 5;", "Console.WriteLine(a.Ressort);", "Console.WriteLine(b.Ressort);", "", "class Automate", "{", "    public string Nom;", "    public int Ressort;", "}"],
      reponses: ["6\n9"],
      faux: [
        { t: "6\n14", non: "Chaque objet a ses propres valeurs. Remonter <code>a</code> ne change rien pour <code>b</code>." },
        { t: "1\n9", non: "La dernière ligne avant les affichages range une nouvelle valeur dans <code>a.Ressort</code>." },
        { t: "6\n6", non: "Deux <code>new</code>, donc deux objets bien séparés." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Fais deux fiches : une pour <code>a</code>, une pour <code>b</code>.",
        "Chaque ligne ne modifie que l'objet écrit devant le point.",
        "1 et 5 pour l'une. L'autre n'a pas bougé."
      ],
      reussite: "Six et neuf. « On n'est pas pareils, dit Soupir. On est de la même famille. » Il regarde la petite porte ouverte, et souffle dessus pour ôter la poussière.",
      trouve: "Chaque <code>new</code> fabrique un objet, avec ses propres valeurs."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Voilà le problème : dans la classe, un geste a été gratté au canif. Celui qui remonte le ressort. Il en reste juste le nom, <code>Remonter</code>. À toi de le regraver.",
      demande: "Ajoute à la classe <code>Remonter</code> : publique, elle ne reçoit rien, ne rend rien, et ajoute 5 à <code>Ressort</code>.",
      montre: ["class Automate", "{", "    public string Nom;", "    public int Ressort;", "", "    @", "}"],
      reponses: ["public void Remonter()\n{\n    Ressort += 5;\n}", "public void Remonter()\n{\n    Ressort = Ressort + 5;\n}", "public void Remonter() => Ressort += 5;", "public void Remonter()\n{\n    this.Ressort += 5;\n}"],
      faux: [
        { t: "public static void Remonter()\n{\n    Ressort += 5;\n}", non: "<code>static</code> appartient au moule, pas à l'objet : elle ne sait pas de quel ressort on parle." },
        { t: "void Remonter()\n{\n    Ressort += 5;\n}", non: "Sans <code>public</code>, personne ne peut l'appeler de l'extérieur. Et Croche ne se remonte pas toute seule." },
        { t: "public void Remonter()\n{\n    int Ressort = 5;\n}", non: "Tu crées un nouveau ressort, qui disparaît à l'accolade. Celui de Croche n'a pas bougé." },
        { t: "public int Remonter()\n{\n    Ressort += 5;\n}", non: "Elle promet un <code>int</code>, et ne rend rien. On ne lui demandait pas de rendre." }
      ],
      preuve: { lang: "csharp", sortie: "6", dans: ["Automate c = new Automate(); c.Ressort = 1; c.Remonter(); Console.WriteLine(c.Ressort);", "@"] },
      indices: [
        "Une méthode de la classe : pas de <code>static</code>.",
        "Elle ne rend rien, c'est <code>void</code>. Dedans, une seule ligne.",
        "<code>public void Remonter() {</code>, puis <code>Ressort</code>, et 5 de plus."
      ],
      reussite: "Couic. Un œil s'allume, puis l'autre. « …et c'est pour ça que je ne ris presque plus », dit Croche, qui termine une phrase commencée hier. Elle regarde la vis dans ta main. « Oh », dit-elle.",
      trouve: "Quelqu'un avait gratté le geste qui remonte Croche."
    },
    {
      type: "toucher", code: true,
      recit: "« La petite chaise », dit-elle soudain. À côté de son pupitre, il y en a une, minuscule, que personne n'utilise. « Quelqu'un s'asseyait là. » Elle essaie de l'appeler.",
      demande: "Tout compile. Touche la ligne qui arrête tout.",
      choix: [
        { t: "Automate voisin = null;", non: "Une chaise vide. C'est triste, mais ce n'est pas une erreur." },
        { t: "Console.WriteLine(\"Il y a quelqu'un ?\");", non: "La question part, sans danger." },
        { t: "voisin.Remonter();", oui: true },
        { t: "Console.WriteLine(\"Bonjour !\");", non: "On n'arrive jamais jusqu'ici." }
      ],
      preuve: { lang: "csharp", sortie: "Il y a quelqu'un ?", exception: "NullReferenceException", dans: ["@", "class Automate { public string Nom; public int Ressort; public void Remonter() { Ressort += 5; } }"] },
      indices: [
        "Que contient <code>voisin</code>, exactement ?",
        "<code>null</code> ne gêne personne tant qu'on ne lui demande rien.",
        "Quelle ligne met un point juste après <code>voisin</code> ?"
      ],
      reussite: "NullReferenceException. On ne peut pas remonter quelqu'un qui n'est pas là. Croche pose la main sur le dossier de la petite chaise. « On jouait à deux, dit-elle. On riait. »",
      trouve: "À côté de Croche, une chaise d'enfant, vide depuis très longtemps."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Montre-moi comment on fait », demande-t-elle. Elle veut apprendre à se remonter seule, au cas où. Recommençons depuis le début : fabriquer, nommer, remonter.",
      demande: "Fabrique <code>c</code>, un nouvel <code>Automate</code>. Donne-lui le <code>Nom</code> \"Croche\". Puis appelle son geste <code>Remonter</code>.",
      montre: ["@", "Console.WriteLine($\"{c.Nom} : {c.Ressort}\");"],
      reponses: ["Automate c = new Automate();\nc.Nom = \"Croche\";\nc.Remonter();", "var c = new Automate();\nc.Nom = \"Croche\";\nc.Remonter();", "Automate c = new();\nc.Nom = \"Croche\";\nc.Remonter();"],
      faux: [
        { t: "Automate c;\nc.Nom = \"Croche\";\nc.Remonter();", non: "Tu as annoncé un automate, sans le fabriquer. Il manque <code>new</code>." },
        { t: "Automate c = new Automate();\nc->Nom = \"Croche\";\nc->Remonter();", non: "La flèche, c'est ailleurs. En C#, un simple point suffit." },
        { t: "Automate c = new Automate();\nNom = \"Croche\";\nRemonter();", non: "Le nom de qui ? Le ressort de qui ? Écris <code>c</code> et un point devant." },
        { t: "Automate c = new Automate();\nc.Nom = \"Croche\";\nc.Remonter;", non: "Il manque les parenthèses : tu montres le geste, sans le faire." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "Croche : 5", dans: ["@", "class Automate { public string Nom; public int Ressort; public void Remonter() { Ressort += 5; } }"] },
      indices: [
        "Trois lignes. La première fabrique, avec <code>new</code>.",
        "Ensuite, tout passe par le point : <code>c.</code> quelque chose.",
        "<code>Automate c = new Automate();</code>, puis <code>c.Nom = …;</code>, puis <code>c.Remonter();</code>"
      ],
      reussite: "Elle le refait, une fois, deux fois, les bras dans le dos. À la troisième, elle y arrive seule. Elle ne dit rien. Mais elle marche autrement, après : plus droite."
    }
  ],
  fin: "« C'était un enfant, dit Croche. Il jouait du violon, là, à ma gauche. Il se trompait tout le temps, et on recommençait. » Elle sourit, pour de vrai. Puis elle ouvre la bouche pour dire son nom. Rien ne vient. « C'est enfermé, dit-elle. Je peux le voir. Je ne peux pas le toucher. »",
  acquis: "Tu sais fabriquer des objets, leur donner un geste, et te méfier d'une chaise vide.",
  suite: "Elle se retourne, et te montre le fond de la petite porte. Un tiroir de cuivre, avec une vitre. Derrière la vitre, un papier plié. Pas de poignée, pas de serrure. Juste trois mots gravés : <code>get; private set;</code>"
};
