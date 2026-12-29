/* Leçon 3 — « La Ville qui mue », épisode 3 : / et //, le reste, le contraire d'une condition, arrondir, la puissance.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "Un pas de plus",
  decor: "lovee",
  avant: "Lovée perd sa peau. Au dos des lambeaux, quelqu'un a écrit, de l'intérieur : « J'ai grandi ».",
  debut: "« Ficelle, neuf ans, cartographe », dit la petite fille. Elle mesure tout avec sa corde, un nœud tous les dix pas. Hier, la grand-rue faisait 2100 pas. Ce matin, 2121. « Les rues ne poussent pas », dit le bourgmestre Pelure. Ficelle hausse les épaules. « Celle-là, si. »",
  but: "Refais les calculs de Ficelle, et découvre jusqu'où ça ira.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Vingt et un quartiers, tous de la même taille. Ficelle compte ses nœuds, les pas qui dépassent, puis la longueur d'un quartier.",
      demande: "Qu'affichent ces trois lignes ?",
      montre: ["print(2121 // 10)", "print(2121 % 10)", "print(2121 / 21)"],
      reponses: ["212\n1\n101.0"],
      faux: [
        { t: "212\n1\n101", non: "La division tombe juste, mais « / » rend toujours un nombre à virgule, même là." },
        { t: "212.1\n1\n101.0", non: "« // » ne garde que les paquets entiers. Ce qui dépasse, c'est l'affaire de la ligne suivante." },
        { t: "212\n0.1\n101.0", non: "« % » donne ce qui reste, en pas entiers : 2121, moins 212 paquets de dix." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Trois signes différents : le quotient entier, le reste, et la vraie division.",
        "2121 pas, par paquets de dix : combien de paquets, et combien de pas en trop ?",
        "La vraie division écrit toujours une virgule. En Python, c'est un point."
      ],
      reussite: "101 pas par quartier. Hier, c'était cent, partout. Chaque quartier a pris un pas, exactement un, tous la même nuit.",
      trouve: "Toute la ville grandit à la fois, et partout pareil."
    },
    {
      type: "toucher", code: true,
      recit: "Le bourgmestre a une pancarte pour les beaux jours : pas de fissure <strong>et</strong> pas de secousse. Il lui en faut une autre, qui dise exactement le contraire.",
      demande: "Laquelle est vraie chaque fois que la première est fausse ?",
      montre: ["calme = fissures == 0 and secousses == 0", "danger = @"],
      choix: [
        { t: "fissures != 0 and secousses != 0", non: "Une fissure, aucune secousse : cette pancarte dirait que tout va bien." },
        { t: "not fissures == 0 and secousses == 0", non: "Le <code>not</code> ne s'occupe que du premier morceau. Le second est resté tel quel." },
        { t: "fissures != 0 or secousses != 0", oui: true },
        { t: "fissures == 0 or secousses == 0", non: "Celle-là se réjouit dès que l'un des deux est à zéro. C'est tout sauf une alerte." }
      ],
      preuve: { lang: "python", dans: ["for fissures, secousses in [(0, 0), (2, 0), (0, 5), (1, 3)]:", "    @", "    print(f\"{fissures} fissure(s), {secousses} secousse(s) : {'DANGER' if danger else 'calme'}\")"], sortie: "0 fissure(s), 0 secousse(s) : calme\n2 fissure(s), 0 secousse(s) : DANGER\n0 fissure(s), 5 secousse(s) : DANGER\n1 fissure(s), 3 secousse(s) : DANGER" },
      indices: [
        "Pour que ça aille mal, il suffit d'une seule des deux choses.",
        "Le contraire retourne chaque morceau, et change aussi le mot du milieu.",
        "<code>==</code> devient <code>!=</code>, et <code>and</code> devient…"
      ],
      reussite: "Il plante la pancarte DANGER, recule pour l'admirer, et tombe dans une fissure. Une petite. Elle n'était pas là tout à l'heure.",
      trouve: "Le contraire d'un ET, c'est un OU de contraires."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il fait nuit tôt, en mars. Un quartier fait 101 pas, et une lampe éclaire 8 pas. Ficelle ne veut pas d'un seul coin noir.",
      demande: "Écris le calcul qui donne assez de lampes, arrondi vers le haut.",
      montre: ["import math", "lampes = @", "print(lampes)"],
      reponses: ["math.ceil(101 / 8)"],
      faux: [
        { t: "101 / 8", non: "12.625 lampes ? Il va falloir arrondir." },
        { t: "101 // 8", non: "Douze lampes : les cinq derniers pas restent dans le noir." },
        { t: "round(101 / 8 - 0.5)", non: "Ça arrondit vers le bas : il fera noir au bout." },
        { t: "ceil(101 / 8)", non: "<code>ceil</code> est rangé dans la boîte à outils <code>math</code>. Il faut dire laquelle, avec un point." }
      ],
      preuve: { lang: "python", sortie: "13" },
      indices: [
        "D'abord la vraie division. Ensuite, on arrondit.",
        "L'outil qui arrondit vers le haut porte le nom du plafond, en anglais.",
        "La boîte à outils, un point, <code>ceil</code>, et la division entre parenthèses."
      ],
      reussite: "Treize lampes, et plus un coin sombre. Tison propose d'en être une. On lui explique qu'il faut rester en place.",
      trouve: "<code>math.ceil</code> arrondit vers le haut, vers le plafond."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Chaque nuit, la rue s'allonge un peu : elle est multipliée par 1.01. Dans dix-huit nuits, Lovée fêtera ses cent ans. Ficelle suce son crayon.",
      demande: "Affiche la longueur, arrondie : 2121, multiplié par 1.01 puissance 18.",
      reponses: ["print(round(2121 * 1.01 ** 18))"],
      faux: [
        { t: "print(2121 * 1.01 ** 18)", non: "C'est le bon calcul. Il ne reste qu'à l'arrondir." },
        { t: "print(round(2121 * 1.01 * 18))", non: "Une seule étoile, c'est une simple multiplication. La puissance en a deux." },
        { t: "print(round((2121 * 1.01) ** 18))", non: "Les parenthèses de trop élèvent aussi 2121 à la puissance 18. Même le ciel serait trop petit." },
        { t: "print(round(2121 + 1.01 ** 18))", non: "La rue ne gagne pas un pas : elle est multipliée." }
      ],
      preuve: { lang: "python", sortie: "2537" },
      indices: [
        "La puissance s'écrit avec deux étoiles collées.",
        "Elle passe avant la multiplication : pas besoin de parenthèses entre les deux.",
        "<code>print</code>, puis <code>round</code>, puis tout le calcul."
      ],
      reussite: "2537 pas. « Le mur d'enceinte n'en fait que 2400 », dit Ficelle. Elle enroule sa corde autour de son doigt, très serré, jusqu'à ce que ça fasse mal."
    }
  ],
  fin: "« La fête du Clou est dans dix-huit jours », dit le bourgmestre d'une voix blanche. Ficelle regarde la colline. « Ma robe de l'an dernier a craqué comme ça, dit-elle. D'abord dans le dos. » Personne ne répond. Vipérine a le hoquet. Trois rues plus haut, une cheminée tombe.",
  acquis: "Tu sais calculer, arrondir, et retourner une condition.",
  suite: "Pour savoir ce qui pousse là-dessous, il faudrait lui poser la question. « Posez, posez, dit Vipérine, le nez dans un tuyau. J'entends tout, par là. Ne me demandez pas comment. »"
};
