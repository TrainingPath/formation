/* Leçon 11 — « La Ville qui mue », épisode 11 : la recherche et son -1, le champion, le milieu entier, écrire pos_max.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "Où est sa tête ?",
  decor: "lovee",
  avant: "Un seul carnet pour les secousses du monstre et les bobos de Vipérine. Hallebarde a repris sa lance : elle veut commencer par la tête.",
  debut: "« La tête, c'est là que ça vibre le plus », dit Hallebarde. Ficelle a posé un verre d'eau dans chaque quartier, et mesuré les vagues. Vingt et un nombres, de la porte au Clou. « Dépêchez-vous, supplie Vipérine. Je crois qu'il m'a trouvée. »",
  but: "Trouve dans quel quartier se cache la tête.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "D'abord, vérifier l'outil sur trois verres. Tison en a bu un, par erreur. Il dit que c'était tiède.",
      demande: "Que rendent les deux recherches ?",
      montre: ["def chercher(liste, cible):", "    for i in range(len(liste)):", "        if liste[i] == cible:", "            return i", "    return -1", "", "print(chercher([3, 8, 5], 8))", "print(chercher([3, 8, 5], 4))"],
      reponses: ["1\n-1"],
      faux: [
        { t: "2\n-1", non: "Les cases commencent à 0 : la deuxième porte le numéro 1." },
        { t: "8\n4", non: "La fonction rend un numéro de case, pas la valeur trouvée." },
        { t: "1\n0", non: "0 serait une vraie case. Pour dire « absent », il faut un numéro impossible." },
        { t: "1\n2", non: "Quand la boucle finit sans rien trouver, on arrive à la dernière ligne." }
      ],
      preuve: { lang: "python" },
      indices: [
        "La fonction rend <code>i</code>, un numéro de case.",
        "8 est dans la deuxième case. Quel numéro porte-t-elle ?",
        "4 n'y est pas : la boucle se termine, et la dernière ligne répond."
      ],
      reussite: "L'outil marche. -1 veut dire « pas ici ». C'est ce que tout le monde répond à Hallebarde depuis douze ans, d'ailleurs.",
      trouve: "On rend le numéro de la case, ou -1 si on n'a rien trouvé."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut le quartier où la vague est la plus haute. On garde un champion, et chaque verre essaie de le battre. Une ligne a pris l'eau.",
      demande: "Quelle question poser à chaque verre ?",
      montre: ["pos = 0", "for i in range(1, len(vagues)):", "    if @:", "        pos = i", "print(\"Quartier\", pos)"],
      choix: [
        { t: "vagues[i] > pos", non: "<code>pos</code> est un numéro de quartier. On ne compare pas une vague à un numéro." },
        { t: "vagues[i] > vagues[pos]", oui: true },
        { t: "vagues[i] > vagues[0]", non: "Le premier n'est pas toujours le champion. Il faut battre celui du moment." },
        { t: "i > pos", non: "Tu compares deux numéros. La hauteur des vagues ne compte plus du tout." }
      ],
      preuve: { lang: "python", dans: ["for vagues in [[2, 9, 5, 7], [4, 1, 3, 6]]:", "    @"], sortie: "Quartier 1\nQuartier 3" },
      indices: [
        "On compare deux hauteurs de vagues.",
        "<code>pos</code> retient la case du champion. Comment lire sa hauteur ?",
        "La vague de la case <code>i</code>, contre celle de la case <code>pos</code>."
      ],
      reussite: "La question est bonne : chaque verre défie le champion du moment. Hallebarde approuve. Elle a gagné trois tournois comme ça.",
      trouve: "Le champion se retient par sa case : <code>pos</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Sous la loge, il y a un puits, et ses marches sont rangées par profondeur. Hallebarde veut la marche des 70 pas, sans compter une par une. Commence au milieu.",
      demande: "Écris le calcul du milieu, entre <code>gauche</code> et <code>droite</code>.",
      montre: ["while gauche <= droite:", "    milieu = @", "    if marches[milieu] == 70:", "        print(\"trouvée, case\", milieu)", "        break", "    elif marches[milieu] < 70:", "        gauche = milieu + 1", "    else:", "        droite = milieu - 1"],
      reponses: ["(gauche + droite) // 2"],
      faux: [
        { t: "(gauche + droite) / 2", non: "La vraie division rend un nombre à virgule. Et il n'y a pas de case 3.0." },
        { t: "gauche + droite // 2", non: "La division passe avant l'addition. Il faut des parenthèses." },
        { t: "droite // 2", non: "Et quand la zone se déplace vers la droite ? <code>gauche</code> compte aussi." }
      ],
      preuve: { lang: "python", dans: ["marches = [10, 20, 30, 40, 50, 60, 70]", "gauche = 0", "droite = len(marches) - 1", "@"], sortie: "trouvée, case 6" },
      indices: [
        "Le milieu de deux nombres : leur somme, coupée en deux.",
        "Un numéro de case est toujours un entier.",
        "Des parenthèses autour de la somme, puis la division entière, avec deux barres."
      ],
      reussite: "Trois essais, au lieu de sept. En bas, à la marche des 70 pas, il n'y a pas de monstre. Il y a un mur d'écailles blanches, tiède, qui respire.",
      trouve: "Sous la loge, un mur d'écailles qui respire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Assez tourné autour. Ficelle déplie la liste entière : vingt et un verres, vingt et une vagues. Tout le monde se tait.",
      demande: "Écris <code>pos_max</code> : elle reçoit <code>vagues</code>, et rend le numéro de la case la plus haute.",
      reponses: ["def pos_max(vagues):\n    pos = 0\n    for i in range(1, len(vagues)):\n        if vagues[i] > vagues[pos]:\n            pos = i\n    return pos", "def pos_max(vagues):\n    return vagues.index(max(vagues))"],
      faux: [
        { t: "def pos_max(vagues):\n    return max(vagues)", non: "C'est la hauteur de la vague. Hallebarde veut le quartier où elle se trouve." },
        { t: "def pos_max(vagues):\n    pos = 0\n    for i in range(1, len(vagues)):\n        if vagues[i] > vagues[pos]:\n            pos = i\n        return pos", non: "Le <code>return</code> est dans la boucle : on s'arrête au premier verre. Ramène-le vers la gauche." },
        { t: "def pos_max(vagues):\n    pos = 0\n    for i in range(1, len(vagues)):\n        if vagues[i] > vagues[pos]:\n            pos = i\n    print(pos)", non: "Elle affiche la réponse, mais elle ne la rend pas." }
      ],
      preuve: { lang: "python", dans: ["@", "", "print(\"Essai :\", pos_max([4, 2, 9, 1]))", "ville = [98, 41, 37, 40, 36, 33, 35, 30, 28, 31, 27, 25, 26, 22, 24, 20, 19, 21, 17, 18, 60]", "print(\"Lovée : quartier\", pos_max(ville))"], sortie: "Essai : 2\nLovée : quartier 0" },
      indices: [
        "Reprends les lignes de tout à l'heure, dans une fonction.",
        "<code>pos</code> part de 0, la boucle le corrige, et <code>return</code> attend la fin de la boucle.",
        "Ou bien, plus court : la plus grande valeur, puis son <code>index</code>."
      ],
      reussite: "Quartier 0. Ficelle vérifie. Le bourgmestre vérifie. Le quartier 0, c'est la porte. C'est la loge. C'est ici."
    }
  ],
  fin: "« Il est sous moi », dit Vipérine, d'une toute petite voix. Hallebarde se place devant elle, lance baissée. « Il ne te touchera pas. » Tison regarde la petite tête. Puis le trou, derrière la petite tête. Il ouvre la bouche. Il la referme.",
  acquis: "Tu sais écrire une recherche et un maximum en Python, et calculer un vrai milieu.",
  suite: "« Tu ne dis rien ? » « Rien, dit Tison. Rien du tout. » C'est bien la première fois. Pour protéger Vipérine, il faut une fiche. Son nom, son adresse, sa taille. Surtout sa taille."
};
