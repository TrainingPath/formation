/* Leçon 7 — « Compte jusqu'à un milliard », épisode 7 : Active Record et Data Mapper.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "La tête contre le mur",
  decor: "compte-brume",
  decorFin: "compte-sourire",
  avant: "Personne ne se cache. Patience compte depuis 317 ans pour trois dragons partis goûter au bout de quatre minutes.",
  debut: "Il faut la voir. Vous suivez les cailloux blancs, derrière le mur, dans la brume. Tison reste en haut. « J'ai le vertige. — Tu as des <em>ailes</em>. — Justement. » En bas, il y a une colline. Des arbres ont poussé dessus. Un nid, dans ce qui doit être une oreille. Et la colline dit : « …huit cent quatre-vingt mille. »",
  but: "Trouve comment lui parler, sans lui faire perdre le fil.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Elle a le front posé sur la Base, les yeux fermés, de la mousse dans les cils. Là-haut, quelqu'un enregistre une ligne. <em>Toc.</em> Elle sourit. « Elle les sent, dit Marelle. Quand quelqu'un vient se sauver. »",
      demande: "Comment, chez Eloquent, une ligne va-t-elle s'enregistrer ?",
      montre: ["$j = Joueur::find(5);", "$j->humeur = 'contente';", "@"],
      choix: [
        { t: "$porteur->persist($j);", non: "Il n'y a pas de porteur, ici. Chaque ligne a des pattes." },
        { t: "$j->save();", oui: true },
        { t: "$base->save($j);", non: "Personne ne la porte jusqu'au mur. Elle y va." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->string('humeur')->default('sérieuse'); $table->timestamps(); });", "// app/Models/Joueur.php", "protected $guarded = [];", "// console", "DB::table('joueurs')->insert(['id' => 5, 'nom' => 'Patience']);", "@", "echo Joueur::find(5)->humeur;"], sortie: "contente" },
      indices: [
        "Pense à la petite dragonne de craie, le premier jour.",
        "Qui a couru jusqu'au mur ? Elle, ou quelqu'un d'autre ?",
        "C'est l'objet lui-même qui a la méthode."
      ],
      reussite: "Elle y va toute seule. On appelle cela un <em>Active Record</em> : l'objet porte ses données, <em>et</em> sait courir jusqu'à la Base. Patience, elle, ne peut pas. C'est elle qui compte.",
      trouve: "<em>Active Record</em> : l'objet s'enregistre lui-même, avec <code>$j->save()</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Chez ma tante, à Tout-Porté, dit Dame Pouce, les fiches ne savent même pas qu'il y a un mur. Un porteur passe les prendre. » C'est une autre école. On l'appelle <em>Data Mapper</em>.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["class Joueur extends Model { }", "class Fiche { public $nom; }", "", "function qui($x) {", "    return method_exists($x, 'save') ? 'tout seul' : 'porté';", "}", "echo qui(new Joueur) . ', ' . qui(new Fiche);"],
      reponses: ["tout seul, porté"],
      faux: [
        { t: "tout seul, tout seul", non: "Où la <code>Fiche</code> aurait-elle appris <code>save</code> ? Elle n'hérite de rien." },
        { t: "porté, tout seul", non: "À l'envers. C'est <code>extends Model</code> qui donne des pattes." },
        { t: "porté, porté", non: "Et tout ce que <code>Model</code> a appris au <code>Joueur</code> ?" }
      ],
      preuve: { lang: "laravel", dans: ["// console", "@"] },
      indices: [
        "L'un des deux hérite d'une classe qui sait enregistrer.",
        "<code>Fiche</code> est un objet tout simple. Il a un nom, et rien d'autre.",
        "D'abord la réponse du <code>Joueur</code>, une virgule, puis celle de la <code>Fiche</code>."
      ],
      reussite: "Les deux se défendent. L'une est simple, et tient fort à son mur. L'autre est libre, mais veut un porteur. « Et les choses difficiles à dire ? demande Marelle. On y va, ou on envoie quelqu'un ? »",
      trouve: "<em>Data Mapper</em> : l'objet ignore la base, un autre l'y porte. C'est l'école de Hibernate et de Doctrine."
    },
    {
      type: "toucher", code: true,
      recit: "Quelqu'un devra bien lui dire la vérité. « Si on lui parle, elle perd le fil, dit Maître Retenue. Et si elle perd le fil, elle recommence à un. » Trois cent dix-sept ans de plus. Tout le monde se tait.",
      demande: "On peut encore <em>écrire</em> sur sa ligne. À qui demander de la chercher ?",
      montre: ["$elle = @::find(5);", "echo $elle->nom;"],
      choix: [
        { t: "$joueur", non: "Quel joueur ? On n'en tient encore aucun : c'est justement lui qu'on cherche." },
        { t: "Model", non: "<code>Model</code> est le moule de tous les modèles. Il n'a pas de table à lui." },
        { t: "Joueur", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille')->default(1); $table->boolean('compte')->default(false); $table->timestamps(); });", "// app/Models/Joueur.php", "protected $guarded = [];", "// console", "DB::table('joueurs')->insert([['id' => 1, 'nom' => 'Cabriole', 'compte' => 0], ['id' => 2, 'nom' => 'Fanfare', 'compte' => 0], ['id' => 3, 'nom' => 'Osselet', 'compte' => 0], ['id' => 5, 'nom' => 'Patience', 'compte' => 1]]);", "@"], sortie: "Patience" },
      indices: [
        "Un objet sait s'enregistrer. Mais qui sait en <em>trouver</em> un ?",
        "La classe, avec une majuscule, et sans dollar.",
        "La table s'appelle <code>joueurs</code>."
      ],
      reussite: "La classe cherche, l'objet s'enregistre. La ligne 5 descend du mur. Dans ta main, Patience est minuscule, en craie, les yeux fermés. Elle a l'air si sérieuse.",
      trouve: "La classe cherche : <code>Joueur::find(5)</code>. L'objet s'enregistre : <code>$elle->save()</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un seul mot. Pas un mensonge, pas la vérité non plus. Un mot qu'elle sentira, du bout du front, sans ouvrir les yeux. « D'habitude, c'est elle qui dit <em>j'arrive</em>, dit Marelle. Alors, nous… »",
      demande: "Range le joueur 5 dans <code>$elle</code>, mets « On arrive » dans <code>mot</code>, et enregistre.",
      reponses: ["$elle = Joueur::find(5);\n$elle->mot = 'On arrive';\n$elle->save();", "$elle = Joueur::find(5);\n$elle->update(['mot' => 'On arrive']);", "$elle = Joueur::findOrFail(5);\n$elle->mot = 'On arrive';\n$elle->save();"],
      faux: [
        { t: "$elle = Joueur::find(5);\n$elle->mot = 'On arrive';", non: "C'est écrit dans ta main. Elle ne sentira rien tant que ça n'aura pas touché le mur." },
        { t: "$elle = Joueur::find(5);\n$elle->save();", non: "Elle court jusqu'au mur, et n'a rien à dire." },
        { t: "$elle->mot = 'On arrive';\n$elle->save();", non: "<code>$elle</code> ? Il faut d'abord aller la chercher." },
        { t: "$elle = Joueur::find(5);\n$elle->mot = 'On arrive';\nJoueur::save($elle);", non: "C'est l'école du porteur. Ici, <code>$elle</code> y va toute seule." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->string('mot')->default(''); $table->timestamps(); });", "// app/Models/Joueur.php", "protected $guarded = [];", "// console", "DB::table('joueurs')->insert(['id' => 5, 'nom' => 'Patience']);", "@", "echo Joueur::find(5)->mot;"], sortie: "On arrive" },
      indices: [
        "Trois lignes : chercher, changer, enregistrer.",
        "La classe cherche le numéro 5. L'objet reçoit le mot.",
        "<code>$elle = Joueur::…(5);</code>, puis <code>$elle->… = '…';</code>, puis <code>$elle->…();</code>"
      ],
      reussite: "<em>Toc.</em> Au-dessus de vous, un pan de la colline se plisse. C'est le coin de sa bouche. Elle n'a pas sauté un seul nombre. Mais elle le dit un tout petit peu plus haut."
    }
  ],
  fin: "« On ne peut pas lui dire, murmure Dame Pouce. — On ne peut pas la laisser trouver <em>personne</em> », dit Marelle. Silence. Un nombre passe. Puis un autre. « Alors c'est simple, dit la petite. Puisqu'ils ne se sont pas cachés, il faut se cacher. »",
  acquis: "Tu sais ce qu'est un Active Record, et ce qui le distingue d'un Data Mapper.",
  suite: "Tout un village, caché pour de vrai ? Ça ne suffira pas. Patience sait qui elle cherche. Elle a eu le temps d'apprendre leurs noms. Cabriole, Fanfare, Osselet. Il faut retrouver trois dragons partis goûter en 1710. « Ils ont sûrement fini », dit Marelle."
};
