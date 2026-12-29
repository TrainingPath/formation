/* Leçon 9 — « La Ville qui mue », épisode 9 : la chaîne à l'envers, la chaîne qui ne change pas, split, strip et upper.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "Écrit de l'intérieur",
  decor: "loge",
  avant: "Chaque nuit, les murs de Lovée perdent leur peau. Au dos des lambeaux, il y a des lettres. Et Vipérine parle en dormant, d'une voix immense.",
  debut: "Ficelle a étalé tous les lambeaux par terre, des petits, des grands, des tout frisés. « C'est écrit de l'intérieur, dit-elle. Donc nous, on le lit à l'envers. » Hallebarde aiguise Pardon, lentement, sans quitter les lettres des yeux.",
  but: "Recolle les lambeaux, et lis ce que dit le monstre.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Les deux premiers lambeaux. Tison penche la tête, à gauche, à droite, puis se met carrément sur le dos. Vipérine propose une autre méthode.",
      demande: "Que lit-elle ?",
      montre: ["a = \"PORT\"", "b = \"ERRES\"", "print(a[::-1])", "print(b[::-1])", "print(len(a))"],
      reponses: ["TROP\nSERRE\n4"],
      faux: [
        { t: "PORT\nERRES\n4", non: "Le pas de -1 fait lire en partant de la fin." },
        { t: "TROP\nSERRE\n3", non: "<code>len</code> compte les lettres, la première comprise." },
        { t: "T\nS\n4", non: "Ce serait <code>[-1]</code>, une seule lettre. Ici, on prend tout, à rebours." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Un texte se découpe comme une liste.",
        "<code>[::-1]</code> prend toutes les lettres, en reculant.",
        "Écris chaque mot en commençant par sa dernière lettre."
      ],
      reussite: "« Trop serré. » Ficelle regarde son doigt, où la corde a laissé une marque. Ça fait trois fois que ce mot revient. Le monstre ne menace pas : il se plaint.",
      trouve: "<code>[::-1]</code> lit un texte à l'envers. Les lambeaux disent : trop serré."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Un lambeau a un défaut. On demande à Vipérine de l'écrire plus gros, puis de changer une lettre. Elle lit, elle calcule… et la première fois, il ne se passe rien.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["mot = \"cour\"", "mot.upper()", "print(mot)", "mot = mot.replace(\"r\", \"p\")", "print(mot)"],
      reponses: ["cour\ncoup"],
      faux: [
        { t: "COUR\nCOUP", non: "<code>upper</code> a bien fabriqué un mot en majuscules. Mais personne ne l'a gardé." },
        { t: "COUR\ncoup", non: "La deuxième ligne calcule, et jette le résultat. <code>mot</code> n'a pas bougé." },
        { t: "cour\ncour", non: "La seconde fois, le résultat est rangé dans <code>mot</code>." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Un texte ne se modifie jamais. On en fabrique un autre.",
        "Si on ne range pas le nouveau, il est perdu.",
        "Une seule des deux fois, il y a un <code>=</code> devant."
      ],
      reussite: "Un coup. Un seul, il y a cent ans, tout en haut. Ficelle le note. Hallebarde a arrêté d'aiguiser sa lance.",
      trouve: "Un texte ne change pas : il faut ranger le nouveau."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le plus grand lambeau, maintenant. Trois mots dessus, dans le désordre, attachés par des tirets. Le papier est tiède.",
      demande: "Découpe-le aux tirets, pour obtenir une liste de trois mots.",
      montre: ["lambeau = \"MOI-LAISSE-SORTIR\"", "mots = @", "print(mots[1], mots[0], mots[2])"],
      reponses: ["lambeau.split(\"-\")"],
      faux: [
        { t: "lambeau.split()", non: "Sans rien entre les parenthèses, on découpe aux espaces. Il n'y en a pas." },
        { t: "split(lambeau, \"-\")", non: "L'outil s'accroche au texte, avec un point." },
        { t: "lambeau", non: "Tu prends des lettres, pas des mots. Il faut d'abord découper." },
        { t: "lambeau.replace(\"-\", \" \")", non: "C'est plus joli à lire, mais c'est encore un seul texte. Il faut une liste." }
      ],
      preuve: { lang: "python", sortie: "LAISSE MOI SORTIR" },
      indices: [
        "Il existe un outil qui coupe un texte, et rend une liste.",
        "En anglais, « couper » se dit <code>split</code>.",
        "Entre les parenthèses, l'endroit où couper : un tiret, entre guillemets."
      ],
      reussite: "« LAISSE MOI SORTIR. » Personne ne respire. Vipérine a remonté son lorgnon. Elle relit tout bas, encore une fois.",
      trouve: "Le message : laisse-moi sortir."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Deux derniers bouts, froissés, perdus dans les blancs. On les voit à peine. Il faut les nettoyer, puis les écrire en grand.",
      demande: "Enlève les espaces autour de <code>mot</code>, mets-le en majuscules, garde le résultat dans <code>mot</code>, puis affiche-le.",
      reponses: ["mot = mot.strip().upper()\nprint(mot)", "mot = mot.strip()\nmot = mot.upper()\nprint(mot)"],
      faux: [
        { t: "mot.strip().upper()\nprint(mot)", non: "Beau travail, aussitôt perdu : tu n'as pas rangé le résultat." },
        { t: "mot = mot.upper()\nprint(mot)", non: "C'est grand, mais les espaces sont toujours autour." },
        { t: "mot = mot.strip()\nprint(mot)", non: "C'est propre. Il reste à l'écrire en majuscules." }
      ],
      preuve: { lang: "python", dans: ["for mot in [\"   j'étouffe  \", \"  pardon \"]:", "    @", "    print(\"(\" + mot + \")\")"], sortie: "J'ÉTOUFFE\n(J'ÉTOUFFE)\nPARDON\n(PARDON)" },
      indices: [
        "Deux outils du texte, l'un pour les bords, l'autre pour les majuscules.",
        "Ils peuvent s'enchaîner, avec un point entre les deux.",
        "N'oublie pas de ranger le résultat dans <code>mot</code>, sinon il s'envole."
      ],
      reussite: "« J'étouffe. » « Pardon. » Hallebarde pose la main sur sa lance, qui porte ce nom-là. « Il s'excuse encore », dit-elle. Et elle range la pierre à aiguiser."
    }
  ],
  fin: "« S'il sort, la ville tombe, dit le bourgmestre. C'est une menace. » « C'est une prière », dit Ficelle. Vipérine caresse le plus petit des lambeaux du bout du nez. « Je connais cette écriture », murmure-t-elle. À qui est-elle ? « Je ne sais plus. »",
  acquis: "Tu sais retourner, découper et nettoyer un texte, et garder le résultat.",
  suite: "Hallebarde note chaque secousse du monstre dans un registre. Vipérine note ses petits bobos dans un carnet. Ce matin, quelqu'un a posé les deux côte à côte."
};
