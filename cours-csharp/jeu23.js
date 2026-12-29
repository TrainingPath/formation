/* Leçon 23 — « La Fausse Note », épisode 23 : ?? et ??=, un int ne peut pas être null, ?. dans une boucle, ?. avec ??.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Rien",
  decor: "scene",
  avant: "Le Maestro a « réglé » Croche. Elle joue parfaitement, elle ne grince plus. Et elle ne reconnaît plus personne.",
  debut: "Vous essayez tout. Son nom. Le violon rouge. La petite chaise. Tison chante : elle ne cille pas. Là où étaient ses souvenirs, il n'y a pas zéro, ni un texte vide. Il n'y a rien. « <code>null</code>, dit Soupir. C'est ce que j'ai à l'intérieur, le lundi. » Personne n'a envie de rire.",
  but: "Apprends à parler au vide sans que tout s'écroule, et cherche ce qu'il reste d'elle.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu lui poses une question, avec beaucoup de précautions. S'il n'y a rien, on prend autre chose. Et s'il n'y a rien, on peut aussi essayer d'y déposer quelque chose.",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["string souvenir = null;", "Console.WriteLine(souvenir ?? \"rien\");", "souvenir ??= \"un violon\";", "souvenir ??= \"une chaise\";", "Console.WriteLine(souvenir);"],
      reponses: ["rien\nun violon"],
      faux: [
        { t: "rien\nune chaise", non: "<code>??=</code> ne range que si la place est vide. La deuxième fois, elle ne l'est plus." },
        { t: "null\nun violon", non: "<code>??</code> se lit « sinon » : le souvenir, ou sinon « rien »." },
        { t: "rien\nrien", non: "<code>??</code> ne change rien à la variable. Mais <code>??=</code>, si : il y range quelque chose." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "<code>a ?? b</code> : <code>a</code>, ou <code>b</code> si <code>a</code> est vide.",
        "<code>??=</code> range une valeur, mais seulement à la place d'un vide.",
        "La première fois, la place est libre. La seconde, elle est prise."
      ],
      reussite: "« Un violon », répète-t-elle, sans y croire, comme on lit une étiquette. Là où il n'y a rien, on peut encore déposer quelque chose. Il faut juste que ce soit la bonne chose.",
      trouve: "<code>??</code> : ou sinon. <code>??=</code> : seulement si c'est vide."
    },
    {
      type: "toucher", code: true,
      recit: "Soupir veut noter ce qu'on ne sait pas. Son âge ? On l'ignore. La mesure où elle s'est arrêtée ? On l'ignore. C# accepte presque tout, sauf une ligne.",
      demande: "Touche la ligne que C# refuse.",
      choix: [
        { t: "string nom = null;", non: "Un texte est une référence : il a le droit de ne mener nulle part." },
        { t: "int? age = null;", non: "Avec son point d'interrogation, ce nombre a le droit de dire « je ne sais pas »." },
        { t: "int mesure = null;", oui: true },
        { t: "bool? revient = null;", non: "Vrai, faux, ou on ne sait pas encore. Le <code>?</code> le permet." }
      ],
      preuve: { lang: "csharp", refuse: true },
      indices: [
        "Certains types contiennent directement leur valeur : ils ne peuvent pas être vides.",
        "Un petit signe, collé au type, leur donne le droit d'être vides.",
        "Cherche le nombre qui n'a pas de point d'interrogation."
      ],
      reussite: "Un <code>int</code> contient toujours un nombre. Pour qu'il puisse dire « je ne sais pas », il lui faut un point d'interrogation. « Comme tout le monde », dit Soupir.",
      trouve: "<code>int?</code> peut être vide, <code>int</code> jamais."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut quand même répéter, pour ne pas éveiller les soupçons. Trois pupitres. Au milieu, une chaise vide. La boucle passe devant, et tout l'orchestre retient son souffle.",
      demande: "Quelle ligne fait jouer les présents, et passe devant la chaise vide ?",
      montre: ["Automate[] pupitres = { soupir, null, contretemps };", "foreach (Automate a in pupitres)", "{", "    @", "}"],
      choix: [
        { t: "a.Jouer();", non: "Devant la chaise vide, NullReferenceException. Contretemps ne jouera jamais." },
        { t: "if (a == null) { a.Jouer(); }", non: "À l'envers : tu ne t'adresses qu'à ceux qui ne sont pas là." },
        { t: "a?.Jouer();", oui: true },
        { t: "a??.Jouer();", non: "Un point d'interrogation de trop. Deux, c'est pour « ou sinon »." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "Zoum\nBoum", dans: ["Automate soupir = new Automate(\"Zoum\"), contretemps = new Automate(\"Boum\");", "@", "class Automate { string son; public Automate(string s) { son = s; } public void Jouer() { Console.WriteLine(son); } }"] },
      indices: [
        "Il faut demander « es-tu là ? » avant de demander de jouer.",
        "C# le fait en deux signes, collés au nom.",
        "Un point d'interrogation, puis le point."
      ],
      reussite: "« Zoum. » Rien. « Boum. » La musique passe par-dessus le trou, et continue. « On s'habitue », dit Soupir. Puis : « Non. Je retire ce que j'ai dit. »",
      trouve: "<code>a?.Jouer()</code> n'appelle que s'il y a quelqu'un."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tison fouille la boîte à violon de Croche. Des fils blancs, une pince, et, tout au fond, deux enveloppes. L'une est vide. L'autre, peut-être pas. Combien de lettres dedans ?",
      demande: "Affiche la longueur de <code>message</code>, ou 0 s'il est <code>null</code>. En une seule ligne, sans <code>if</code>.",
      montre: ["// message : un texte, ou null", "@"],
      reponses: ["Console.WriteLine(message?.Length ?? 0);"],
      faux: [
        { t: "Console.WriteLine(message.Length ?? 0);", non: "Le premier point s'écroule si <code>message</code> est vide. Il lui faut son point d'interrogation." },
        { t: "Console.WriteLine(message?.Length);", non: "Pour l'enveloppe vide, tu n'affiches rien du tout. Il manque « ou sinon, 0 »." },
        { t: "Console.WriteLine(message ?? 0);", non: "D'un côté un texte, de l'autre un nombre. C'est la longueur qu'on veut." },
        { t: "Console.WriteLine(message == null ? 0 : message.Length);", marche: true, non: "Ça marche, et c'est clair. Mais C# sait le dire plus court, avec <code>?.</code> et <code>??</code>." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "0\n15", dans: ["foreach (string message in new string[] { null, \"écoute la glace\" }) {", "@", "}"] },
      indices: [
        "D'abord la longueur, demandée avec prudence.",
        "Si le résultat est vide, on prend 0 : « ou sinon ».",
        "<code>message?.Length</code>, puis <code>?? 0</code>, le tout dans l'affichage."
      ],
      reussite: "Zéro, puis quinze. « écoute la glace », a écrit Croche, tout de travers, sur ses genoux, juste avant d'y retourner. Elle avait prévu. Elle grinçait, mais elle prévoyait tout."
    }
  ],
  fin: "« La glace garde les sons », disait-elle, le premier soir. Parfois des années. Vous vous regardez. Il y a cent ans, dans cette salle, quelqu'un a joué une note que plus personne ne sait jouer. On l'a brûlée sur toutes les partitions. Mais la glace, elle, n'a rien effacé.",
  acquis: "Tu sais demander au vide sans t'écrouler, prévoir un « ou sinon », et dire « je ne sais pas ».",
  suite: "« Il faut descendre au fond du glacier, dit le Souffleur, et poser la question. — Et après ? — Après, on attend. » Il hésite. « Longtemps, peut-être. » Soupir se lève, et remonte ses manches de cuivre. « Attendre, dit-il. Enfin quelque chose que je sais faire. »"
};
