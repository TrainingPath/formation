/* Leçon 9 — « Le Col-qui-Gronde », épisode 9 : écrire une fonction, valeur par défaut, portée, copie et référence.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Plus on tarde",
  decor: "cuisine",
  avant: "Une seule trace, large et tiède, entre la salle et la montagne. Et vingt-trois clients qui donnent tous la même adresse : là-haut.",
  debut: "La montagne gronde si fort que les casseroles se décrochent toutes seules. Vingt-deux bons d'un coup, et vingt-deux fois le même travail à recopier. La dixième soupe est à peine sortie. Une fissure court sur le mur. « Un geste, un nom ! hurle Tison dans le vacarme. Et après, on crie juste le nom ! »",
  but: "Range tes gestes dans des fonctions, et sers assez vite pour que la montagne se taise.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "Premier geste : servir. On reçoit un nom, on fabrique la phrase, on la rend à celui qui a appelé. Trois lignes et une accolade.",
      demande: "Remets la fonction dans l'ordre.",
      morceaux: ["function servir($nom) {", "    $phrase = \"Soupe pour $nom\";", "    return $phrase;", "}"],
      preuve: { lang: "php", sortie: "Soupe pour Cannelle", dans: ["@", "echo servir(\"Cannelle\");"] },
      indices: [
        "On commence par le mot <code>function</code>, le nom, et ce qu'elle reçoit.",
        "On ne peut rendre la phrase qu'après l'avoir fabriquée.",
        "Après <code>return</code>, il ne reste qu'à fermer."
      ],
      reussite: "« Servir, Cannelle ! Servir, Vinaigre ! » Les plats filent sous le rideau comme des lettres à la poste.",
      trouve: "<code>return</code> rend le résultat à celui qui appelle."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Presque tout le monde prend de la soupe. Presque. Le docteur Muscade, ce soir, a osé demander une tarte. Inutile de répéter « soupe » vingt et une fois.",
      demande: "Qu'affiche ce programme ?",
      montre: ["function servir($nom, $plat = \"soupe\") {", "    return \"$nom : $plat. \";", "}", "echo servir(\"Persil\");", "echo servir(\"Muscade\", \"tarte\");"],
      reponses: ["Persil : soupe. Muscade : tarte."],
      faux: [
        { t: "Persil : . Muscade : tarte.", non: "Quand on ne donne pas le plat, la fonction prend celui qui est prévu." },
        { t: "Persil : soupe. Muscade : soupe.", non: "Pour Muscade, on a précisé : ce qu'on donne passe avant ce qui est prévu." },
        { t: "Persil : tarte. Muscade : tarte.", non: "Un appel ne change rien pour les autres." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Regarde le signe égal dans la première ligne.",
        "C'est la valeur utilisée quand personne ne dit rien.",
        "Persil n'a rien dit. Muscade, si."
      ],
      reussite: "Une tarte passe sous le rideau. Silence. Puis un long soupir, si profond que toutes les bougies de la cuisine se couchent.",
      trouve: "<code>$plat = \"soupe\"</code> : une valeur par défaut."
    },
    {
      type: "toucher", code: true,
      recit: "Le prix, maintenant. La fonction doit multiplier par <code>$prix</code>, qui est écrit juste au-dessus. Elle jure qu'elle ne le voit pas. Pourtant, il est énorme.",
      demande: "Par quoi remplacer la première ligne de la fonction, pour qu'elle connaisse le prix ?",
      montre: ["$prix = 2;", "@", "    return $plats * $prix;", "}", "echo total(22, $prix);"],
      choix: [
        { t: "function total($plats) {", non: "Une fonction vit dans sa bulle : elle ne voit pas ce qui est dehors, même juste à côté." },
        { t: "function total($plats, $prix) {", oui: true },
        { t: "function total($plats, prix) {", non: "Il manque un dollar. Un paramètre est une variable comme les autres." },
        { t: "function total(22, 2) {", non: "On ne met pas des valeurs ici, mais les noms des boîtes qui vont les recevoir." }
      ],
      preuve: { lang: "php", sortie: "44" },
      indices: [
        "Regarde l'appel, à la dernière ligne : combien de valeurs donne-t-on ?",
        "Ce que la fonction doit connaître, il faut le lui passer.",
        "Deux paramètres, chacun avec son dollar."
      ],
      reussite: "Quarante-quatre pièces, tièdes. Il reste dix plats à sortir. Au plafond, la fissure a fait des petits.",
      trouve: "Une fonction ne voit que ce qu'on lui donne."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison sale les soupes à sa façon : en courant. Il a écrit deux gestes, avec un tout petit signe de différence. L'un sale vraiment. L'autre sale le vide.",
      demande: "Combien de grains de sel à la fin ?",
      montre: ["function saler($s)      { $s += 5; }", "function salerFort(&$s) { $s += 5; }", "$sel = 1;", "saler($sel);", "salerFort($sel);", "echo $sel;"],
      reponses: ["6"],
      faux: [
        { t: "11", non: "La première fonction reçoit une copie : elle sale sa copie, puis la jette." },
        { t: "1", non: "Le <code>&amp;</code> change tout : la seconde travaille sur l'original." },
        { t: "5", non: "Il y avait déjà un grain dans la soupe." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Cherche la différence entre les deux premières lignes.",
        "Sans signe : une copie. Avec <code>&amp;</code> : la vraie boîte.",
        "Un seul des deux appels change <code>$sel</code>."
      ],
      reussite: "Six grains. « J'ai passé la soirée à saler des copies ? » demande Tison, effondré. Encore trois plats.",
      trouve: "Un argument est copié, sauf avec un <code>&amp;</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Entre deux plats, tu notes ce que dit la cuillère pendue au clou. Une minute de retard : 1 tintement. Deux minutes : 4. Trois minutes : 9. Toujours pareil.",
      demande: "Écris la fonction <code>bruit</code> : elle reçoit <code>$minutes</code>, et rend <code>$minutes</code> multiplié par lui-même.",
      reponses: ["function bruit($minutes) {\n    return $minutes * $minutes;\n}", "function bruit(int $minutes): int {\n    return $minutes * $minutes;\n}", "function bruit($minutes) {\n    return $minutes ** 2;\n}", "function bruit(int $minutes): int {\n    return $minutes ** 2;\n}", "function bruit(int $minutes) {\n    return $minutes * $minutes;\n}", "function bruit($minutes) { return $minutes * $minutes; }", "function bruit($minutes): int {\n    return $minutes * $minutes;\n}"],
      faux: [
        { t: "function bruit($minutes) {\n    echo $minutes * $minutes;\n}", non: "Tu cries le résultat, mais tu ne le rends pas : celui qui appelle n'a rien dans les mains." },
        { t: "function bruit($minutes) {\n    return $minutes * 2;\n}", non: "Trois minutes, neuf tintements. Pas six." },
        { t: "function bruit() {\n    return $minutes * $minutes;\n}", non: "D'où viennent les minutes ? La fonction ne voit que ce qu'on lui donne." },
        { t: "function bruit($minutes) {\n    $minutes * $minutes;\n}", non: "Le calcul est fait, puis oublié. Il manque le mot qui le rend." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "1 minute de retard : 1\n3 minutes de retard : 9\n10 minutes de retard : 100", dans: ["@", "foreach ([1, 3, 10] as $m) echo $m . \" minute\" . ($m > 1 ? \"s\" : \"\") . \" de retard : \" . bruit($m) . \"\\n\";"] },
      indices: [
        "Prends la fonction <code>servir</code> comme modèle.",
        "Un paramètre, un bloc, une seule instruction dedans.",
        "Cette instruction commence par <code>return</code>."
      ],
      reussite: "« Dix minutes de retard : cent, calcule Tison. À cent, le toit s'en va. » Tu pousses le vingt-deuxième plat. La cuillère s'immobilise."
    }
  ],
  fin: "Plus on tarde, plus ça gronde. Ce n'est pas l'heure que la montagne attend : c'est la soupe. Tison te regarde. Tu regardes Aldegonde. Aldegonde regarde la cuillère, longtemps, avec une drôle de tendresse. « Elle a bien tenu », dit-elle.",
  acquis: "Tu sais écrire une fonction, lui donner ce dont elle a besoin, et récupérer ce qu'elle rend.",
  suite: "Tu relis les bons de la soirée, un par un. Vingt-deux clients, vingt-deux écritures. Mais dans le coin de chaque papier, il y a une petite heure. Et tous ces petits chiffres se ressemblent énormément."
};
