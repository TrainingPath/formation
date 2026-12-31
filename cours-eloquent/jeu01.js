/* Leçon 1 — « Compte jusqu'à un milliard », épisode 1 : une ligne devient un objet, find, les propriétés, save.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "Compte-là-Dessus",
  decor: "compte-mur",
  decorFin: "compte-craie",
  debut: "Un village, au pied d'une muraille d'ardoise. Et derrière la muraille, une voix. Énorme. « Neuf cent quatre-vingt-dix-neuf millions huit cent vingt-sept mille deux cents. » Dix secondes. « …deux cent un. » À l'entrée, un panneau : <em>COMPTE-LÀ-DESSUS, et ne le dérangez pas.</em> « On pourrait se sauver ? » propose Tison.",
  but: "Apprends à parler au mur, et demande-lui qui compte.",
  etapes: [
    {
      type: "toucher",
      recit: "« Il compte depuis trois cent dix-sept ans, dit Dame Pouce, mairesse et magicienne. À un milliard, il arrive. Dans vingt jours. » Tout est écrit sur le mur, à la craie, en lignes et en colonnes. Toi, tu dis :",
      demande: "Quelle phrase le mur reçoit-il ?",
      montre: ["$j = Joueur::find(1);"],
      choix: [
        { t: "SELECT * FROM joueurs WHERE id = 1", oui: true },
        { t: "SELECT * FROM joueurs", non: "Toute la page descendrait du mur. Tu n'en as demandé qu'un." },
        { t: "SELECT * FROM joueurs WHERE nom = 1", non: "Le 1 est son numéro, pas son nom." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille')->default(1); $table->boolean('compte')->default(false); $table->timestamps(); });", "// app/Models/Joueur.php", "protected $guarded = [];", "// console", "DB::table('joueurs')->insert([['nom' => 'Cabriole', 'taille' => 12], ['nom' => 'Fanfare', 'taille' => 20]]);", "$o = ordres(function () {", "@", "});", "echo str_replace(['select', 'from', 'where', 'joueurs.', ' limit 1'], ['SELECT', 'FROM', 'WHERE', '', ''], $o[0]);"], sortie: "SELECT * FROM joueurs WHERE id = 1" },
      indices: [
        "<code>find</code>, en anglais : « trouve ».",
        "Entre les parenthèses, il y a la clé primaire de la ligne.",
        "Une seule ligne, et c'est la colonne <code>id</code> qu'on regarde."
      ],
      reussite: "« Et elle ne s'est jamais trompée ? » demande Tison. Dame Pouce se retourne. « Qui ça, <em>elle</em> ? — La voix, dit-il très vite. <em>La</em> voix. » Sur le mur, la ligne 1 se met à trembler.",
      trouve: "<code>Joueur::find(1)</code> : Eloquent écrit le SQL à ta place, et rapporte la ligne dont l'<code>id</code> vaut 1."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La craie se décolle. Une patte, une queue, deux ailes. Dans ta paume, il y a maintenant un dragon blanc, gros comme une noix, qui cligne des yeux. C'était une ligne. C'est devenu quelqu'un.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// joueurs", "//  id  nom       taille", "//  1   Cabriole  12", "//  2   Fanfare   20", "$j = Joueur::find(1);", "echo $j->nom . ', ' . $j->taille . ' pas';"],
      reponses: ["Cabriole, 12 pas"],
      faux: [
        { t: "Fanfare, 20 pas", non: "C'est la ligne 2. Tu as appelé la 1." },
        { t: "nom, taille pas", non: "Ce sont les noms des colonnes. L'objet répond avec ce qu'il y a <em>dedans</em>." },
        { t: "1, Cabriole, 12 pas", non: "Son numéro, personne ne le lui a demandé." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille')->default(1); $table->boolean('compte')->default(false); $table->timestamps(); });", "// app/Models/Joueur.php", "protected $guarded = [];", "// console", "DB::table('joueurs')->insert([['nom' => 'Cabriole', 'taille' => 12], ['nom' => 'Fanfare', 'taille' => 20]]);", "@"] },
      indices: [
        "Chaque colonne de la table est devenue une propriété de l'objet.",
        "<code>$j->nom</code> lit la case <code>nom</code> de la ligne 1.",
        "Son nom, une virgule, une espace, sa taille, et le mot « pas »."
      ],
      reussite: "« Oh, dit la petite dragonne de craie. Tu m'as trouvée. » Elle a l'air déçue. Elle regarde autour d'elle, comme quelqu'un qui cherche où se mettre. « Moins fort ! souffle-t-elle. On va nous entendre. »",
      trouve: "Une ligne devient un objet, et chaque colonne, une propriété : <code>$j->nom</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Fais-moi plus petite, s'il te plaît. Je dépasse de partout. » Tu changes sa taille. Elle rétrécit d'un coup, ravie : elle tiendrait dans un dé à coudre. Et là-haut, sur le mur ?",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["$j = Joueur::find(1);    // sa taille : 12", "$j->taille = 3;", "", "echo Joueur::find(1)->taille;"],
      reponses: ["12"],
      faux: [
        { t: "3", non: "Dans ta main, oui. Mais la dernière ligne retourne lire le mur." },
        { t: "15", non: "Tu n'as rien additionné. Tu as remplacé, et seulement dans ta main." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille')->default(1); $table->boolean('compte')->default(false); $table->timestamps(); });", "// app/Models/Joueur.php", "protected $guarded = [];", "// console", "DB::table('joueurs')->insert([['nom' => 'Cabriole', 'taille' => 12], ['nom' => 'Fanfare', 'taille' => 20]]);", "@"] },
      indices: [
        "Qui a changé : l'objet, ou la base ?",
        "La dernière ligne va relire la base.",
        "Et au mur, personne n'a encore rien envoyé."
      ],
      reussite: "Douze, toujours. « Forcément ! dit-elle. Je n'ai pas touché la Base. » La Base, c'est le mur. Tant qu'on ne l'a pas touché, rien ne compte. Elle tend déjà les pattes. Elle trépigne.",
      trouve: "Changer une propriété ne change que l'objet. La base, elle, n'en sait rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Elle regarde à gauche. Elle regarde à droite. Tison retient son souffle, lui aussi, on ne sait pas pourquoi. « Vas-y, chuchote la petite dragonne. Dis-le. Dis-moi d'y aller. »",
      demande: "Quelle ligne manque, pour que sa nouvelle taille soit écrite dans la base ?",
      montre: ["$j = Joueur::find(1);", "$j->taille = 3;", "@"],
      reponses: ["$j->save();", "$j->update();"],
      faux: [
        { t: "Joueur::save();", non: "Qui doit y aller ? Pas toute la classe : <em>elle</em>, celle que tu tiens dans la main." },
        { t: "$j->taille->save();", non: "C'est l'objet entier qui s'enregistre, pas un seul de ses nombres." },
        { t: "save($j);", non: "Personne ne la porte. C'est l'objet qui sait faire : <code>$j->…</code>" }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille')->default(1); $table->boolean('compte')->default(false); $table->timestamps(); });", "// app/Models/Joueur.php", "protected $guarded = [];", "// console", "DB::table('joueurs')->insert([['nom' => 'Cabriole', 'taille' => 12], ['nom' => 'Fanfare', 'taille' => 20]]);", "@", "echo Joueur::find(1)->taille;"], sortie: "3" },
      indices: [
        "« Enregistrer », en anglais. Cela veut dire aussi « sauver ».",
        "C'est une méthode de l'objet : <code>$j->…</code>",
        "Quatre lettres, des parenthèses vides, un point-virgule."
      ],
      reussite: "Elle saute de ta main, file sur l'ardoise, et touche le mur des deux pattes. <em>Toc.</em> « SAUVÉE ! » hurle-t-elle. Puis elle plaque ses pattes sur sa bouche."
    }
  ],
  fin: "Le village entier s'est figé. De l'autre côté, la voix continue, sans avoir perdu un seul nombre. « Sauvée… de quoi ? » demandes-tu. La petite dragonne de craie te regarde comme si tu arrivais de très loin. « Chut ! dit-elle. On <em>joue</em>. » Et elle redevient une ligne.",
  acquis: "Tu sais lire une ligne comme un objet, la changer, et l'enregistrer dans la base.",
  suite: "On joue ? Un village tremble devant cette voix depuis trois cent dix-sept ans. Dans vingt jours, elle dira « un milliard ». Et tout le monde, ici, sait ce qu'elle dira juste après. C'est écrit sur toutes les portes, à la craie rouge : <strong>J'ARRIVE.</strong>"
};
