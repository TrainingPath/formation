/* Leçon 22 — « La Fausse Note », épisode 22 : Action et Func, le bon type, s'abonner et se désabonner, écrire un abonnement.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Quand la baguette se lève",
  decor: "coulisses",
  avant: "Vous avez rendu deux voix. Mais Croche, retournée chercher la plus vieille boîte, s'est fait prendre. Le Maestro l'a « réglée ».",
  debut: "Le Souffleur a tout entendu, un jour, à travers le plancher. « Quand la baguette se lève, tous les abonnés répondent. Les violons. Les cuivres. Les lumières. » Une pause. « Et l'orgue. » Personne ne le commande. Il attend un signal, comme les autres. On peut donc s'abonner aussi.",
  but: "Comprends comment un seul geste en déclenche cent, et glisse-toi dans la liste.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le Souffleur range ses répliques dans des bocaux. Pas des mots : des gestes, prêts à servir. L'un crie ce qu'on lui donne. L'autre rend un nombre, sans un bruit.",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["Action<string> crier = mot => Console.WriteLine(mot + \" !\");", "Func<int, int> doubler = n => n * 2;", "crier(\"Bravo\");", "Console.WriteLine(doubler(21));"],
      reponses: ["Bravo !\n42"],
      faux: [
        { t: "Bravo\n42", non: "Le geste ajoute quelque chose après le mot. Relis ce qu'il y a derrière la flèche." },
        { t: "Bravo !\n21", non: "<code>doubler(21)</code> exécute la lambda : elle rend le double." },
        { t: "Bravo !\nn * 2", non: "Avec des parenthèses, on appelle le geste. Il calcule, et rend le résultat." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Une variable peut contenir du code. Avec des parenthèses, on le lance.",
        "<code>Action</code> agit et ne rend rien. <code>Func</code> rend une valeur.",
        "Le mot, une espace, un point d'exclamation. Puis deux fois vingt et un."
      ],
      reussite: "« Bravo ! » crie le premier bocal. Le second rend quarante-deux, et se tait. « Moi, dit le Souffleur, je suis plutôt une <code>Func</code>. Je rends, je ne crie pas. »",
      trouve: "<code>Action</code> ne rend rien, <code>Func</code> rend une valeur."
    },
    {
      type: "toucher", code: true,
      recit: "Un bocal a perdu son étiquette. Dedans, un geste qui prend un mot et rend le nombre de ses lettres. Il faut écrire le bon type devant, sinon il ne se refermera pas.",
      demande: "Quel type va devant ce geste ?",
      montre: ["@ longueur = mot => mot.Length;", "Console.WriteLine(longueur(\"baguette\"));"],
      choix: [
        { t: "Func<int, string>", non: "À l'envers : le dernier type est celui qu'on rend. Ici, un nombre." },
        { t: "Action<string>", non: "Une <code>Action</code> ne rend rien. Or ce geste donne un nombre." },
        { t: "Func<string, int>", oui: true },
        { t: "int", non: "Un <code>int</code>, c'est ce qui sort du geste. Pas le geste lui-même." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "8" },
      indices: [
        "Il rend quelque chose : ce n'est donc pas une <code>Action</code>.",
        "Entre les chevrons, d'abord ce qui entre, et tout à la fin ce qui sort.",
        "Il entre un texte, il sort un entier."
      ],
      reussite: "Huit lettres dans « baguette ». Le bocal se referme avec un petit clac satisfait. Tison le secoue. « On entend les lettres », dit-il.",
      trouve: "Dans <code>Func&lt;A, B></code>, le dernier type est celui qu'on rend."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Vous fabriquez une baguette d'essai, avec une cuillère. On y abonne l'orgue, puis les violons. Et puis on désabonne l'orgue. La cuillère se lève. Qui répond ?",
      demande: "Qu'affiche ce programme ?",
      montre: ["Baguette b = new Baguette();", "Action orgue = () => Console.WriteLine(\"L'orgue aspire.\");", "b.Levee += orgue;", "b.Levee += () => Console.WriteLine(\"Les violons jouent.\");", "b.Levee -= orgue;", "b.Lever();", "", "class Baguette", "{", "    public event Action Levee;", "    public void Lever() { Levee?.Invoke(); }", "}"],
      reponses: ["Les violons jouent."],
      faux: [
        { t: "L'orgue aspire.\nLes violons jouent.", non: "<code>-=</code> désabonne. Quand la baguette se lève, l'orgue n'est plus dans la liste." },
        { t: "L'orgue aspire.", non: "C'est lui qu'on a retiré, pas les violons." },
        { t: "Les violons jouent.\nL'orgue aspire.", non: "Un désabonné ne répond plus du tout, même en dernier." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Tiens la liste des abonnés, ligne après ligne.",
        "<code>+=</code> ajoute un abonné, <code>-=</code> en retire un.",
        "Au moment du signal, il n'en reste qu'un."
      ],
      reussite: "Les violons seulement ! Il suffirait donc de retirer l'orgue. « Pour ça, il faut l'avoir en main, dit le Souffleur. Et c'est <strong>lui</strong> qui garde ce geste-là. Dans sa poche intérieure. Boutonnée. »",
      trouve: "On s'abonne avec <code>+=</code>, on se désabonne avec <code>-=</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On ne peut pas retirer l'orgue. Mais personne ne surveille la fin de la liste. Un abonné de plus, tout au bout, si discret qu'il ne compte même pas les abonnés.",
      demande: "Abonne à l'événement <code>b.Levee</code> une lambda sans paramètre, qui affiche \"Tison est prêt.\"",
      montre: ["Baguette b = new Baguette();", "@", "b.Lever();"],
      reponses: ["b.Levee += () => Console.WriteLine(\"Tison est prêt.\");", "b.Levee += () => { Console.WriteLine(\"Tison est prêt.\"); };"],
      faux: [
        { t: "b.Levee = () => Console.WriteLine(\"Tison est prêt.\");", non: "Un simple <code>=</code> remplacerait tous les autres. C# l'interdit de l'extérieur : on s'ajoute à la liste." },
        { t: "b.Levee += Console.WriteLine(\"Tison est prêt.\");", non: "Là, tu cries tout de suite. On veut un geste, pour plus tard : il manque la flèche." },
        { t: "b.Levee(() => Console.WriteLine(\"Tison est prêt.\"));", non: "Tu essaies de lever la baguette toi-même. Abonne-toi, c'est tout." },
        { t: "b.Levee += x => Console.WriteLine(\"Tison est prêt.\");", non: "Le signal n'apporte rien avec lui. Sans paramètre, on écrit des parenthèses vides." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "Tison est prêt.", dans: ["@", "class Baguette { public event Action Levee; public void Lever() { Levee?.Invoke(); } }"] },
      indices: [
        "L'événement, le signe qui abonne, puis un geste.",
        "Un geste sans paramètre commence par <code>()</code>.",
        "<code>b.Levee += () =></code>, l'affichage, et le point-virgule."
      ],
      reussite: "La cuillère se lève. « Tison est prêt. » Prêt à quoi ? Il ne sait pas encore. Mais il se tient très droit, la queue en l'air, dans la position de quelqu'un qui va y arriver."
    }
  ],
  fin: "Cette nuit, dans le noir, vous glissez votre geste au bout de la vraie liste, juste après celui de l'orgue. Personne ne le remarque. Soupir s'arrête devant le pupitre de Croche. Une automate y est assise, bien droite, toute brillante. Elle joue. C'est parfait. « Croche ? » dit-il.",
  acquis: "Tu sais ranger un geste dans une variable, et faire réagir quelqu'un à un signal.",
  suite: "Elle tourne la tête. Pas un couic. « Bonsoir, dit-elle. Vos places sont au balcon. » Et dans ses yeux, il n'y a personne. Soupir ouvre la bouche. Tison lui prend le doigt. « Elle ne grince plus », dit-il, d'une toute petite voix."
};
