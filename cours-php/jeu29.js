/* Leçon 29 — « Le Col-qui-Gronde », épisode 29 : une classe de test, assertEquals, préparer-agir-vérifier, expectException.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Dix-neuf heures passées",
  decor: "cuisine",
  avant: "L'inspecteur a écrit deux fausses lettres d'adieu. L'ogresse n'a pas cru la sienne. Celle du dragon a été trouvée ouverte, dans la neige.",
  debut: "Il est dix-sept heures. On ne peut pas courir après lui : personne ne sait où est là-haut. « S'il a cherché le jeton, il verra que c'est un faux, dit Tison. — Et s'il ne l'a pas cherché ? » Aldegonde plie des serviettes déjà pliées. « Il faut faire quelque chose. N'importe quoi. — Alors on vérifie tout », dis-tu.",
  but: "Prouve que l'auberge est prête, pour ne pas regarder la pendule.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Dans la répétition, on affirme quelque chose, et le fourneau dit si c'est vrai. On commence par le plus simple : combien de couverts, le soir 29 ?",
      demande: "Que mettre dans le trou pour que ce test soit vert ?",
      montre: ["class SoireeTest extends TestCase {", "    public function testCouverts(): void {", "        $this->assertEquals(@, couverts(29));", "    }", "}"],
      choix: [
        { t: "29", non: "Ça, c'est le numéro du soir. Combien de couverts, ce soir-là ?" },
        { t: "2", oui: true },
        { t: "3", non: "Trois, c'était hier." },
        { t: "couverts(2)", non: "Tu demandes au fourneau de se vérifier lui-même. L'attendu, c'est à toi de le savoir." }
      ],
      preuve: { lang: "php", sortie: "1 test vert", dans: ["use PHPUnit\\Framework\\TestCase;", "function couverts(int $soir): int { return 31 - $soir; }", "@"] },
      indices: [
        "La première valeur est celle qu'on attend.",
        "Tu connais la règle de Tison : 31 moins le numéro du soir.",
        "31 moins 29."
      ],
      reussite: "Vert. Deux assiettes, deux cuillères, deux serviettes. Aldegonde les pose sur le passe-plat. Il est dix-sept heures vingt.",
      trouve: "<code>assertEquals(attendu, obtenu)</code>, dans cet ordre."
    },
    {
      type: "ordonner", code: true,
      recit: "« Et le prix ? » Tison ne tient pas en place. Un bon test se lit comme une petite histoire : on prépare, on agit, on vérifie.",
      demande: "Remets le test dans l'ordre.",
      morceaux: ["public function testPrix(): void {", "    $soupes = 2;", "    $pieces = prix($soupes);", "    $this->assertEquals(4, $pieces);", "}"],
      preuve: { lang: "php", sortie: "1 test vert", dans: ["use PHPUnit\\Framework\\TestCase;", "function prix(int $soupes): int { return $soupes * 2; }", "class SoireeTest extends TestCase {", "@", "}"] },
      indices: [
        "Préparer : les soupes.",
        "Agir : appeler la fonction.",
        "Vérifier : comparer à ce qu'on attendait."
      ],
      reussite: "Vert. Quatre pièces. C'est exactement ce qui lui reste pour ce soir, plus deux pour demain. Dix-huit heures. Personne ne regarde la pendule. Tout le monde l'entend.",
      trouve: "Préparer, agir, vérifier."
    },
    {
      type: "toucher", code: true,
      recit: "Et si une troisième fausse lettre arrive ? Le guichet doit la refuser, avec éclat. Cette fois, ce qu'on veut voir, c'est une alerte. Sans alerte, le test est raté.",
      demande: "Quelle ligne annonce qu'on <strong>attend</strong> cette exception ?",
      montre: ["public function testFausseLettre(): void {", "    @", "    ouvrir(\"lettre sans jeton\");", "}"],
      choix: [
        { t: "$this->assertTrue(FausseLettre::class);", non: "Un nom de classe n'est ni vrai ni faux. Et l'alerte fera tomber le test." },
        { t: "throw new FausseLettre();", non: "Tu lances l'alerte toi-même : le guichet n'a rien prouvé du tout." },
        { t: "$this->expectException(FausseLettre::class);", oui: true },
        { t: "$this->assertEquals(FausseLettre::class, ouvrir(\"lettre\"));", non: "Le guichet ne rend rien : il crie. Il faut prévenir qu'on s'y attend." }
      ],
      preuve: { lang: "php", sortie: "1 test vert", dans: ["use PHPUnit\\Framework\\TestCase;", "class FausseLettre extends Exception { } function ouvrir(string $l) { throw new FausseLettre(\"pas de jeton\"); }", "class SoireeTest extends TestCase {", "@", "}"] },
      indices: [
        "On prévient avant de provoquer.",
        "« J'attends une exception », en anglais.",
        "Le nom de la classe est suivi de <code>::class</code>."
      ],
      reussite: "Vert. 18 h 59. Le rideau ne bouge pas. 19 heures. La montagne ne gronde pas. C'est la première fois en dix ans, et c'est horrible.",
      trouve: "<code>expectException</code> se place avant l'appel."
    },
    {
      type: "toucher", code: true,
      recit: "19 h 10. Tison a trouvé un vieux test, écrit au premier soir, sur la porte de la salle. Il doit prouver qu'elle n'est pas fermée à clé. Il a perdu un mot.",
      demande: "Quelle affirmation convient ?",
      montre: ["public function testPorte(): void {", "    $this->@(fermeeACle());", "}"],
      choix: [
        { t: "assertTrue", non: "Tu affirmes qu'elle est fermée à clé. Elle ne l'a jamais été." },
        { t: "assertFalse", oui: true },
        { t: "assertNull", non: "Elle n'est pas « rien ». Elle est ouverte." },
        { t: "assertCount", non: "On ne compte pas une porte." }
      ],
      preuve: { lang: "php", sortie: "1 test vert", dans: ["use PHPUnit\\Framework\\TestCase;", "function fermeeACle(): bool { return false; }", "class SoireeTest extends TestCase {", "@", "}"] },
      indices: [
        "La fonction répond vrai si la porte est fermée à clé.",
        "On veut qu'elle réponde non.",
        "Le contraire de <code>assertTrue</code>."
      ],
      reussite: "Vert. En dix ans, cette porte n'a jamais été fermée à clé, pas une nuit. Aldegonde n'en avait parlé à personne. 19 h 20.",
      trouve: "<code>assertTrue</code>, <code>assertFalse</code> : une affirmation, un cas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Encore un », dit Aldegonde. Il n'y a plus rien à vérifier, sauf une chose. Tison a déjà écrit la fonction. Elle s'appelle <code>ilRevient()</code>. Personne ne sait ce qu'elle va répondre.",
      demande: "Écris la méthode de test publique <code>testRetour</code>, qui ne rend rien, et qui affirme que <code>ilRevient()</code> est vrai.",
      montre: ["class SoireeTest extends TestCase {", "@", "}"],
      reponses: ["    public function testRetour(): void {\n        $this->assertTrue(ilRevient());\n    }", "    public function testRetour() {\n        $this->assertTrue(ilRevient());\n    }", "    public function testRetour(): void {\n        $this->assertEquals(true, ilRevient());\n    }", "    public function testRetour(): void {\n        $resultat = ilRevient();\n        $this->assertTrue($resultat);\n    }"],
      faux: [
        { t: "    public function retour(): void {\n        $this->assertTrue(ilRevient());\n    }", non: "Son nom doit commencer par <code>test</code> : sinon, personne ne le lance." },
        { t: "    public function testRetour(): void {\n        assertTrue(ilRevient());\n    }", non: "L'affirmation appartient au test : passe par <code>$this</code>." },
        { t: "    public function testRetour(): void {\n        ilRevient();\n    }", marche: true, non: "Tu poses la question, et tu n'écoutes pas la réponse. Un test sans affirmation est toujours vert." },
        { t: "    public function testRetour(): void {\n        $this->assertFalse(ilRevient());\n    }", non: "Non. Pas ça." },
        { t: "    public function testRetour(): void {\n        return ilRevient();\n    }", non: "Un test ne rend rien : il affirme." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "19 h 28 : ding.\n1 test vert", dans: ["use PHPUnit\\Framework\\TestCase;", "function ilRevient(): bool { echo \"19 h 28 : ding.\\n\"; return true; }", "@"] },
      indices: [
        "Une méthode publique, dont le nom commence par <code>test</code>.",
        "Dedans, une seule affirmation.",
        "<code>$this->assertTrue(…);</code>, avec l'appel entre les parenthèses."
      ],
      reussite: "Le test tourne. Une minute. Cinq. Huit. À 19 h 28, la cloche du passe-plat fait <em>ding</em>, si doucement que tout le monde croit l'avoir rêvé."
    }
  ],
  fin: "Un seul bon, tout trempé. « J'ai cherché le signe sur la lettre. Il n'y était pas. Alors ce n'était pas vous. J'ai couru. Deux soupes, s'il vous plaît, si ce n'est pas trop tard. » Aldegonde le lit une fois. Elle remplit les assiettes à ras bord. Sa louche tremble.",
  acquis: "Tu sais prouver que ton code tient, au lieu de l'espérer.",
  suite: "Le 30. Un seul couvert. Dans la soucoupe, deux pièces tièdes, et pas une de plus au fond du sac. Sur le bon, sous la soupe, il a ajouté une ligne. « Est-ce que je pourrais voir le livre d'or ? S'il vous plaît. »"
};
