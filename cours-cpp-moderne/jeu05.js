/* Leçon 5 — « La Dragonne aux vingt et un fils », épisode 5 : for-range, copie ou référence, break et continue, i++ et ++i.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Le premier tour de garde",
  decor: "fils-17-nuit",
  avant: "Le Coupe-fil est seul, très léger, et ne tombe pas. Cette nuit, on l'attend.",
  debut: "Minuit. Dix-sept fils vibrent dans le noir, chacun sur sa note. On passe de l'un à l'autre sans jamais les compter : « Pour <em>chaque</em> fil, <em>dans</em> la liste. » Le C++ a une boucle exprès pour ça. Tison a un oreiller exprès pour ça.",
  but: "Vérifie tous les fils avant l'aube.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "La consigne de Dame Faufile : les fils trop tendus, on passe au suivant, sans toucher. Un fil mou, on arrête tout et on court.",
      demande: "Qu'affiche ce programme ?",
      montre: ["std::vector<int> tensions = {40, 72, 35, 6, 50};", "for (int t : tensions) {", "    if (t > 60) continue;", "    if (t < 10) break;", "    std::cout << t << \"\\n\";", "}"],
      reponses: ["40\n35"],
      faux: [
        { t: "40\n35\n50", non: "Au fil mou, <code>break</code> quitte la boucle : on n'arrive jamais au dernier." },
        { t: "40\n35\n6", non: "Il est sorti <em>avant</em> d'afficher le fil mou." },
        { t: "40", non: "<code>continue</code> ne saute qu'un fil. On passe au suivant." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Prends les valeurs une à une, dans l'ordre.",
        "Plus de soixante : on saute. Moins de dix : on s'en va.",
        "Que reste-t-il avant le 6 ?"
      ],
      reussite: "Un fil mou ? Vous courez. C'était la corde à linge de la boulangère. Elle aussi, vous la vérifierez, maintenant.",
      trouve: "<code>for (int t : liste)</code> : pour chaque <code>t</code> dans la liste."
    },
    {
      type: "toucher", code: true,
      recit: "Tison jure qu'il a resserré tous les nœuds. Pourtant, rien n'a bougé. On découvre qu'il a resserré, un par un, avec beaucoup de soin, leurs <em>reflets</em> dans la fontaine.",
      demande: "Comment travailler sur les vrais fils, et non sur des copies ?",
      montre: ["std::vector<int> tensions = {40, 35};", "for (@ t : tensions) t += 5;", "std::cout << tensions[0] << \" \" << tensions[1] << \"\\n\";"],
      choix: [
        { t: "auto", non: "Une copie de chaque fil. C'est la méthode de la fontaine." },
        { t: "int", non: "Encore une copie : le vrai fil n'a rien senti." },
        { t: "auto&", oui: true },
        { t: "const auto&", non: "Le vrai fil, oui, mais tu as promis de ne pas y toucher." }
      ],
      preuve: { lang: "cpp", sortie: "45 40" },
      indices: [
        "Il faut que <code>t</code> soit un second nom pour l'élément.",
        "Tu connais le signe : on l'a vu sur le tableau de l'atelier.",
        "Et sans promesse, puisqu'on va le changer."
      ],
      reussite: "Cette fois, les vrais fils se tendent, et la note monte d'un demi-ton. Tison salue son reflet.",
      trouve: "<code>auto&</code> pour changer chaque élément, <code>const auto&</code> pour le lire."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Deux façons de compter les pas dans le noir. Regarder son compteur, puis avancer. Ou avancer, puis regarder. Quand on marche au bord d'une falaise, la différence est d'un pas.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int pas = 5;", "int a = pas++;", "int b = ++pas;", "std::cout << a << \" \" << b << \" \" << pas << \"\\n\";"],
      reponses: ["5 7 7"],
      faux: [
        { t: "6 7 7", non: "<code>pas++</code> donne d'abord l'ancienne valeur, et avance ensuite." },
        { t: "5 6 7", non: "<code>++pas</code> avance d'abord. Et il est déjà à 6 quand il part." },
        { t: "5 6 6", non: "Le compteur a avancé deux fois." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Suis <code>pas</code> : il augmente deux fois.",
        "Les deux plus <em>après</em> le nom : on lit, puis on avance.",
        "Les deux plus <em>avant</em> le nom : on avance, puis on lit."
      ],
      reussite: "Un pas de plus, et c'était la mer. « J'allais m'arrêter », dit Tison, les deux pattes dans le vide.",
      trouve: "<code>i++</code> donne l'ancienne valeur, <code>++i</code> la nouvelle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Trois heures. C'est l'heure. On fait l'appel des gardiens, à voix basse, chacun par son nom, sans recopier la liste.",
      demande: "Écris la boucle qui affiche chaque élément de <code>gardiens</code>, un par ligne. Appelle-le <code>nom</code>, et ne le copie pas.",
      montre: ["std::vector<std::string> gardiens = {\"Faufile\", \"Tison\", \"toi\"};", "@"],
      reponses: [
        "for (const auto& nom : gardiens) {\n    std::cout << nom << \"\\n\";\n}",
        "for (const auto& nom : gardiens) std::cout << nom << \"\\n\";",
        "for (const std::string& nom : gardiens) {\n    std::cout << nom << \"\\n\";\n}",
        "for (const std::string& nom : gardiens) std::cout << nom << \"\\n\";",
        "for (auto& nom : gardiens) {\n    std::cout << nom << \"\\n\";\n}",
        "for (auto& nom : gardiens) std::cout << nom << \"\\n\";",
        "for (std::string& nom : gardiens) {\n    std::cout << nom << \"\\n\";\n}"
      ],
      faux: [
        { t: "for (auto nom : gardiens) {\n    std::cout << nom << \"\\n\";\n}", marche: true, non: "Cela marche, mais tu recopies chaque nom. Il manque un petit signe." },
        { t: "for (const auto& nom in gardiens) {\n    std::cout << nom << \"\\n\";\n}", non: "Pas de <code>in</code> en C++ : on met deux points." },
        { t: "for (const auto& nom : gardiens) {\n    std::cout << gardiens << \"\\n\";\n}", non: "Tu cries la liste entière, d'un bloc. Un seul nom par tour." },
        { t: "for (const auto& nom : gardiens) {\n    std::cout << nom;\n}", non: "Les noms se collent. Il manque le passage à la ligne." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "Faufile\nTison\ntoi" },
      indices: [
        "Pour chaque <code>nom</code>, deux points, la liste.",
        "Devant <code>nom</code> : on laisse deviner le genre, on ne copie pas, on promet de ne rien changer.",
        "Dans le corps : le nom, puis un passage à la ligne."
      ],
      reussite: "« Faufile. » « Ici. » « Tison. » Un ronflement. « Toi. » Et une quatrième voix, au-dessus de vos têtes : « Bonsoir. »"
    }
  ],
  fin: "Il est là, debout sur un fil, les bras écartés. Un manteau clair, un chapeau, une paire de ciseaux d'argent. Le vent le balance, et il se laisse balancer. Il soulève son chapeau, très poliment. <em>Snip.</em> Et il s'en va, à petits pas, vers la nuit. Seize.",
  acquis: "Tu sais parcourir une liste, et toucher aux vrais éléments quand il le faut.",
  suite: "Tison s'est réveillé d'un coup : « Je l'ai vu en premier ! » Au bout du fil coupé, il y a quelque chose. Un billet, plié en quatre, noué d'un ruban. Dame Faufile l'attrape avant tout le monde."
};
