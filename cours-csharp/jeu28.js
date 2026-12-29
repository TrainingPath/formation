/* Leçon 28 — « La Fausse Note », épisode 28 : une assertion fausse, préparer-agir-vérifier, [Theory], Assert.Throws.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Dans un placard",
  decor: "coulisses",
  avant: "Vous êtes dans l'opéra, déguisés. Le concert commence dans une heure. Il faut vérifier, sans se faire entendre, que le do dièse casse vraiment les boîtes.",
  debut: "Un placard à balais, derrière les loges. Quatre dans un mètre carré, dont une armoire. Au milieu, une boîte à musique vide. « On l'essaie pour de vrai ? » demande Contretemps. « Pour de faux, souffle la grille d'aération. Et on écrit ce qui doit arriver, avant de regarder. »",
  but: "Prouve que ton plan marche, une affirmation après l'autre.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Pour commencer, on affirme des choses simples. Une boîte neuve est vide, sans fente, et bien fermée. Contretemps a tout noté. Il y a une erreur, évidemment.",
      demande: "Touche l'affirmation qui fait échouer le test.",
      choix: [
        { t: "Boite b = new Boite();", non: "Rien n'est affirmé ici : on prépare la boîte." },
        { t: "Assert.NotNull(b);", non: "Elle vient d'être fabriquée. Elle existe, c'est vert." },
        { t: "Assert.Equal(0, b.Voix);", non: "On attend zéro voix, et il y en a zéro. Vert." },
        { t: "Assert.True(b.Ouverte);", oui: true },
        { t: "Assert.False(b.Fendue);", non: "Pas de fente : c'est faux, et c'est bien ce qu'on affirme." }
      ],
      preuve: { lang: "csharp", sortie: "", exception: "Expected: True Actual: False", dans: ["@", "class Boite { public int Voix; public bool Ouverte; public bool Fendue; }"] },
      indices: [
        "Relis ce qu'on sait d'une boîte neuve : trois choses.",
        "Chaque <code>Assert</code> doit être d'accord avec ces trois choses.",
        "Est-elle ouverte ?"
      ],
      reussite: "« Attendu : vrai. Obtenu : faux. » Une boîte neuve est fermée, c'est même tout l'intérêt. Contretemps avait écrit ça par optimisme.",
      trouve: "Un <code>Assert</code> affirme. S'il se trompe, le test vire au rouge."
    },
    {
      type: "ordonner", code: true,
      recit: "Premier vrai test : une boîte garde bien une note juste. On prépare, on agit, on vérifie. Dans cet ordre-là. L'armoire tient la lampe entre ses portes.",
      demande: "Remets le test en ordre, pour qu'il soit vert.",
      montre: ["[Fact]", "public void ElleGardeUneNoteJuste()", "{", "    @", "}"],
      morceaux: ["Boite b = new Boite();", "b.Ecouter(\"do\");", "Assert.Equal(1, b.Voix);"],
      preuve: { lang: "csharp", sortie: "1 test vert", dans: ["Essais.Jouer(typeof(BoiteTests));", "public class BoiteTests {", "@", "}", "class Boite { public int Voix; public void Ecouter(string n) { if (n == \"do dièse\") throw new FormatException(); Voix++; } }"] },
      indices: [
        "Sans boîte, on ne peut rien faire.",
        "Si on vérifie trop tôt, elle n'a encore rien entendu.",
        "Préparer, agir, vérifier."
      ],
      reussite: "Vert. Un do entre, le clapet se ferme, une voix de plus. « Efficace », admet l'armoire. Dans le placard, il commence à faire très chaud.",
      trouve: "Un test : préparer, agir, vérifier."
    },
    {
      type: "toucher", code: true,
      recit: "On ne va pas écrire un test par note. Un seul test, plusieurs lignes d'essai : une note, et ce qu'on attend. Il manque l'étiquette du dessus.",
      demande: "Quelle étiquette annonce un test qui se joue plusieurs fois ?",
      montre: ["@", "[InlineData(\"do\", true)]", "[InlineData(\"do dièse\", false)]", "public void Supporte(string note, bool attendu)", "{", "    Assert.Equal(attendu, new Boite().Supporte(note));", "}"],
      choix: [
        { t: "[Fact]", non: "Celle-là est pour un test tout simple, sans paramètres. Il ne saurait pas quoi mettre dans <code>note</code>." },
        { t: "[Test]", non: "Pas chez xUnit. L'étiquette porte un nom un peu plus savant." },
        { t: "[Theory]", oui: true },
        { t: "[InlineData]", non: "Celle-là apporte des données. Il en faut une autre pour dire que c'est un test." }
      ],
      preuve: { lang: "csharp", sortie: "2 tests verts", dans: ["Essais.Jouer(typeof(BoiteTests));", "public class BoiteTests {", "@", "}", "class Boite { public bool Supporte(string n) => n != \"do dièse\"; }"] },
      indices: [
        "<code>[Fact]</code>, c'est un fait : toujours vrai, sans rien demander.",
        "Quand on veut vérifier une idée sur plusieurs cas, on parle de…",
        "« Théorie », en anglais."
      ],
      reussite: "Deux essais, deux verts. Le do passe, le do dièse ne passe pas. Contretemps propose d'essayer « jeudi ». On lui explique que ce n'est pas une note. Il a l'air de le regretter.",
      trouve: "<code>[Theory]</code> et <code>[InlineData]</code> : un test, plusieurs cas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et voici le test qui compte. Cette fois, on espère que ça casse. Une boîte qui résiste, c'est la fin de tout. Soupir est sorti de son armoire. Il voulait voir ça debout.",
      demande: "Écris le test <code>LaBoiteCasse</code>, public, avec son étiquette : <code>boite.Ecouter(\"do dièse\")</code> doit lever une <code>FormatException</code>.",
      montre: ["Boite boite = new Boite();", "", "@"],
      reponses: ["[Fact]\npublic void LaBoiteCasse()\n{\n    Assert.Throws<FormatException>(() => boite.Ecouter(\"do dièse\"));\n}"],
      faux: [
        { t: "[Fact]\npublic void LaBoiteCasse()\n{\n    Assert.Throws<FormatException>(boite.Ecouter(\"do dièse\"));\n}", non: "Là, tu casses la boîte avant même le test. Donne-lui un geste, avec une flèche." },
        { t: "[Fact]\npublic void LaBoiteCasse()\n{\n    boite.Ecouter(\"do dièse\");\n}", non: "Elle casse, d'accord, et le test avec. Il faut affirmer que c'est exactement ce qu'on voulait." },
        { t: "public void LaBoiteCasse()\n{\n    Assert.Throws<FormatException>(() => boite.Ecouter(\"do dièse\"));\n}", non: "Sans étiquette, xUnit passe à côté sans la voir." },
        { t: "[Fact]\npublic void LaBoiteCasse()\n{\n    Assert.Throws(() => boite.Ecouter(\"do dièse\"));\n}", non: "Quelle exception ? Précise-la entre chevrons." }
      ],
      preuve: { lang: "csharp", sortie: "1 test vert", dans: ["Essais.Jouer(typeof(BoiteTests));", "public class BoiteTests {", "@", "}", "class Boite { public int Voix; public void Ecouter(string n) { if (n == \"do dièse\") throw new FormatException(); Voix++; } }"] },
      indices: [
        "Une étiquette, une méthode publique sans paramètre, une seule affirmation.",
        "« J'affirme que ceci lève… » : <code>Assert.Throws</code>, avec l'exception entre chevrons.",
        "<code>Assert.Throws&lt;FormatException>(() => …);</code>, avec l'appel derrière la flèche."
      ],
      reussite: "Vert. Et dans le noir du placard, un filet de fumée. Le do dièse casse les boîtes, à tous les coups. Soupir s'essuie les yeux. « La poussière », dit-il. Il n'y a pas de poussière."
    }
  ],
  fin: "« Attendez », dit le Souffleur. Pour une fois, il ne souffle pas : il parle. « Et si les voix se cassaient avec les boîtes ? » Personne n'y avait pensé. Aria. Grave. Tous les autres. On n'essaie pas ça sur treize voix vivantes. Il faut d'abord les mettre à l'abri.",
  acquis: "Tu sais écrire ce que tu attends, le vérifier, et prouver qu'une chose casse comme prévu.",
  suite: "On frappe à la porte du placard. Trois petits coups. Une automate toute brillante passe la tête, les dévisage, un par un. « Les toilettes sont au bout du couloir », dit-elle. Elle referme. Puis, à travers le bois, tout bas : « Couic ? »"
};
