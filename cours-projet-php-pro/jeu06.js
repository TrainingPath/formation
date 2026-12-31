/* Leçon 6 — « Qui a mangé l'âge du capitaine ? », épisode 6 : 0.10 + 0.20 n'est pas 0.30, bcmul et ses décimales, assertSame, le prix d'une prolongation.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Cinquante-neuf billes",
  decor: "age-billes",
  decorFin: "age-anatole",
  avant: "Un petit garçon, une poignée de billes, et une commande : quatre-vingts ans, s'il vous plaît.",
  debut: "Vendredi. Il s'appelle Anatole, il a neuf ans. A., c'est lui. Toute la boutique le regarde. « Et si je les garde trois jours de plus, c'est combien ? » Un prix, ça se décide dans un service : une classe à part, que l'on essaie toute seule. Tu ouvres la caisse.",
  but: "Un service qui calcule juste, au centième de sucre près.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Ici, on paie en sucres. Une bille vaut dix centièmes. Anatole en pose une, puis deux. La vieille caisse compte en nombres à virgule. Elle réfléchit. Elle fait une drôle de tête.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["$pose = 0.10 + 0.20;", "", "echo $pose == 0.30 ? 'le compte est bon' : 'la caisse refuse';"],
      reponses: ["la caisse refuse"],
      faux: [
        { t: "le compte est bon", non: "Sur un cahier, oui. Mais la machine compte en base deux, et dix centièmes n'y tombent jamais tout à fait juste." },
        { t: "0.30", non: "Elle n'affiche pas la somme. Elle choisit entre deux phrases." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Les nombres à virgule flottante sont presque justes. Presque.",
        "<code>==</code> ne connaît pas « presque ».",
        "La somme dépasse d'un cheveu. Deux nombres différents, donc la seconde phrase."
      ],
      reussite: "Il y a cinquante-cinq milliardièmes de milliardième de sucre en trop. Frangipane refuse de rendre la monnaie.",
      trouve: "Jamais de <code>float</code> pour l'argent : <code>0.10 + 0.20</code> n'est pas <code>0.30</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu prends <code>bcmath</code>, qui calcule sur des textes, chiffre par chiffre, sans rien arrondir dans ton dos. Mais il faut lui dire combien de chiffres garder après la virgule. Sinon, il n'en garde aucun.",
      demande: "Trois jours, à cinquante centièmes. Complète, pour lire 1.50.",
      montre: ["echo bcmul('3', '0.50', @);"],
      reponses: ["2"],
      faux: [
        { t: "0", non: "Il coupe tout après la virgule : un sucre. Anatole est d'accord. Frangipane, non." },
        { t: "1", non: "« 1.5 ». C'est le bon nombre, mais pas un prix : il manque un chiffre." },
        { t: "3", non: "« 1.500 ». Au millième de sucre ? Personne n'a de pince assez fine." }
      ],
      preuve: { lang: "laravel", sortie: "1.50" },
      indices: [
        "Compte les chiffres après le point, dans 1.50.",
        "C'est un nombre, tout simple, sans guillemets.",
        "Un pour les dixièmes, un pour les centièmes."
      ],
      reussite: "« Un sucre cinquante, donc quinze billes », dit Frangipane. Anatole hoche la tête. Il avait déjà fait le calcul, sur ses doigts, hier soir, dans son lit.",
      trouve: "<code>bcadd</code> et <code>bcmul</code> calculent sur des textes. Le dernier argument : les chiffres après la virgule."
    },
    {
      type: "toucher", code: true,
      recit: "Maître Palais exige un essai : quatre sucres cinquante, dix jours. Avec <code>assertSame</code>, il ne plaisante pas : la même valeur, <em>et</em> la même matière. Le service rend ce que rend <code>bcadd</code>.",
      demande: "Qu'attend-il, exactement ?",
      montre: ["$age = new Age(['prix_location' => '4.50']);", "$prix = (new AgeService)->prixLocation($age, 10);", "", "$this->assertSame(@, $prix);"],
      choix: [
        { t: "6.00", non: "Un nombre. Le service rend un texte. Maître Palais voit la différence à l'œil nu." },
        { t: "'6.00'", oui: true },
        { t: "'6'", non: "Un texte, oui. Mais il manque les centièmes : ce n'est pas le même." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Models/Age.php", "protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2'];", "// app/Services/AgeService.php", "public function prixLocation(Age $age, int $nbJours = 7): string { $base = $age->prix_location; return $nbJours <= 7 ? $base : bcadd($base, bcmul((string) ($nbJours - 7), '0.50', 2), 2); }", "// tests/Feature/PrixTest.php", "public function test_dix_jours(): void {", "@", "}", "// console", "essayer('dix jours');"], sortie: "dix jours : vert" },
      indices: [
        "<code>bcadd</code> travaille sur des textes, et rend un texte.",
        "On lui a demandé deux chiffres après la virgule.",
        "Des guillemets, donc, et tous les chiffres."
      ],
      reussite: "Vert. Un tout petit essai : ni page, ni base. Deux millièmes de seconde. Maître Palais n'a même pas eu le temps de s'asseoir.",
      trouve: "<code>assertSame</code> compare la valeur <em>et</em> le type. Un prix, ici, c'est un texte à deux décimales."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« C'est pour jouer aux cartes avec mon grand-père, dit Anatole. Il dit qu'il n'a plus personne de son âge. » Frangipane se mouche. Jusqu'à sept jours, prix de base. Après, cinquante centièmes par jour en plus.",
      demande: "Écris ce qu'on rend après sept jours, avec bcmath, à deux décimales.",
      montre: ["public function prixLocation(Age $age, int $nbJours = 7): string", "{", "    $base = $age->prix_location;", "    if ($nbJours <= 7) {", "        return $base;", "    }", "    @", "}"],
      reponses: ["return bcadd($base, bcmul((string) ($nbJours - 7), '0.50', 2), 2);", "return bcadd($base, bcmul($nbJours - 7, '0.50', 2), 2);", "return bcadd($base, bcmul('0.50', (string) ($nbJours - 7), 2), 2);", "return bcadd($base, bcmul('0.50', $nbJours - 7, 2), 2);"],
      faux: [
        { t: "return $base + ($nbJours - 7) * 0.50;", non: "Tu reviens aux nombres à virgule. On vient de voir leur tête. Et il rend « 6 », pas un prix." },
        { t: "return bcadd($base, bcmul((string) $nbJours, '0.50', 2), 2);", non: "Tu comptes aussi les sept premiers jours. Ils sont déjà dans le prix de base." },
        { t: "return bcadd($base, bcmul((string) ($nbJours - 7), '0.50', 2));", non: "La multiplication est juste. Mais l'addition n'a pas ses deux décimales : elle coupe tout." },
        { t: "return bcmul((string) ($nbJours - 7), '0.50', 2);", non: "Trois jours de plus, oui. Et les sept premiers ? Il les a eus pour rien." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Models/Age.php", "protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2'];", "// app/Services/AgeService.php", "@", "// console", "foreach ([7, 8, 10] as $j) echo $j, ' jours : ', (new AgeService)->prixLocation(new Age(['prix_location' => '4.50']), $j), \"\\n\";"], sortie: "7 jours : 4.50\n8 jours : 5.00\n10 jours : 6.00" },
      indices: [
        "Commence par compter les jours <em>en plus</em> : le nombre de jours, moins sept.",
        "Une multiplication, dans une addition : <code>bcadd(…, bcmul(…), …)</code>.",
        "Chacune des deux veut ses deux décimales."
      ],
      reussite: "Six sucres, donc soixante billes. Anatole en a cinquante-neuf. Frangipane regarde ailleurs. « Le compte est bon », dit-elle."
    }
  ],
  fin: "Anatole s'en va, son cartable sur le dos. Ce n'est donc pas lui non plus. La tortue lève la tête. Trois jours qu'on attendait la suite. « <em>Moi.</em> » Tout le monde applaudit. « Oui, c'est toi ! Bravo, Vitesse ! » Elle soupire.",
  acquis: "Tu sais calculer un prix sans perdre un centième, et le prouver en un clin d'œil.",
  suite: "« <em>C'est.</em> <em>Moi.</em> On dirait qu'elle fait des phrases », dit Tison. On frappe trois coups. Exactement trois. Sur le seuil, un homme en noir, un sablier sous le bras. « Maître Échéance, huissier du Temps. On me dit qu'il vous manque un âge. »"
};
