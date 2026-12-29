/* Leçon 8 — « La Dragonne aux vingt et un fils », épisode 8 : surcharge, ambiguïté, valeurs par défaut.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Nouer, mais nouer quoi ?",
  decor: "fils-14-nuit",
  avant: "Dans un panier à linge, à trente mètres du sol, l'équipe est arrivée sous le ventre d'Organdi. Il est tiède.",
  debut: "Trente mètres de vide, un panier, la nuit. Il faut s'amarrer au grand nœud rouge, et vite. « Nouez ! » crie Dame Faufile. « Nouer <em>quoi</em> ? » crie Tison. Bonne question. En C++, le même mot peut faire deux choses différentes. Tout dépend de ce qu'on lui met dans la main.",
  but: "Amarre le panier avant que le vent tourne.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Donne un nombre à <code>nouer</code>, elle fait des tours. Donne-lui un texte, elle prend un ruban. Le compilateur regarde ce que tu tends, et choisit.",
      demande: "Qu'affiche ce programme ?",
      montre: ["void nouer(int tours) {", "    std::cout << tours << \" tours\\n\";", "}", "void nouer(const std::string& ruban) {", "    std::cout << \"ruban \" << ruban << \"\\n\";", "}", "", "int main() {", "    nouer(\"bleu\");", "    nouer(3);", "    return 0;", "}"],
      reponses: ["ruban bleu\n3 tours"],
      faux: [
        { t: "3 tours\nruban bleu", non: "Ce sont les appels, dans <code>main</code>, qui donnent l'ordre." },
        { t: "bleu tours\n3 tours", non: "Un texte ne va pas à la version qui attend un nombre." },
        { t: "ruban bleu\nruban 3", non: "Trois est un entier : c'est l'autre version qui le prend." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Commence par <code>main</code>, et suis les appels dans l'ordre.",
        "Pour chacun : est-ce un texte, ou un nombre ?",
        "Le texte prend la seconde version, le nombre la première."
      ],
      reussite: "Un ruban bleu, trois tours. Le panier cesse de tourner. L'estomac de Tison continue un peu.",
      trouve: "Même nom, paramètres différents : le compilateur choisit."
    },
    {
      type: "toucher", code: true,
      recit: "Quelle corde est la plus forte ? Tison a écrit deux versions de la question, l'une pour les entiers, l'autre pour les nombres à virgule. Puis il tend une corde dans chaque patte. Pas du même genre.",
      demande: "À quelle ligne le compilateur ne sait-il plus choisir ?",
      choix: [
        { t: "int forte(int a, int b) { return a > b ? a : b; }", non: "La version pour deux entiers." },
        { t: "double forte(double a, double b) { return a > b ? a : b; }", non: "La version pour deux nombres à virgule. Même nom, et c'est permis." },
        { t: "int x = forte(3, 5);", non: "Deux entiers : aucun doute." },
        { t: "double y = forte(2.5, 1.0);", non: "Deux nombres à virgule : aucun doute non plus." },
        { t: "double z = forte(3, 2.5);", oui: true }
      ],
      preuve: { lang: "cpp", refuse: true, dans: ["@", "int main() { return 0; }"] },
      indices: [
        "Pour chaque appel, regarde le genre des deux valeurs.",
        "Il y en a un où les deux ne sont pas d'accord.",
        "Un entier et une virgule : quelle version prendre ?"
      ],
      reussite: "« Ambigu », dit le compilateur, et il croise les bras. Entre deux cordes, il refuse de tirer au sort. C'est plutôt rassurant.",
      trouve: "Si deux versions conviennent autant, le compilateur refuse."
    },
    {
      type: "toucher", code: true,
      recit: "« Serrez, quatre tours ! — Avec quelle force ? — La <em>normale</em> ! » Quand on ne précise pas, il faut une valeur toute prête. Et elle se range toujours à la fin.",
      demande: "Que mets-tu entre les parenthèses ?",
      montre: ["void serrer(@) {", "    std::cout << tours << \" tours, force \" << force << \"\\n\";", "}", "", "int main() {", "    serrer(4);", "    serrer(4, 9);", "    return 0;", "}"],
      choix: [
        { t: "int tours, int force", non: "Et si l'on ne donne qu'un seul nombre ? Rien n'est prévu." },
        { t: "int tours = 1, int force", non: "La valeur toute prête est au mauvais bout : on ne pourrait pas sauter la première." },
        { t: "int tours, int force = 5", oui: true },
        { t: "int tours, force = 5", non: "Chaque paramètre a besoin de son genre." }
      ],
      preuve: { lang: "cpp", sortie: "4 tours, force 5\n4 tours, force 9" },
      indices: [
        "Le premier appel ne donne que les tours.",
        "C'est donc la force qui doit avoir une valeur toute prête.",
        "Un genre, un nom, un signe égal, une valeur, en dernier."
      ],
      reussite: "Quatre tours, force normale. Puis quatre tours, force neuf, parce que Tison ne trouve pas la normale suffisante.",
      trouve: "Une valeur par défaut se met en dernier : <code>int force = 5</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le vent tourne. Il ne reste qu'un geste, le plus simple : amarrer. Deux tours si personne ne dit rien. Davantage si quelqu'un crie.",
      demande: "Écris la fonction <code>amarrer</code> : elle reçoit un entier <code>tours</code>, qui vaut 2 par défaut, et affiche <code>tours : </code> suivi du nombre, puis passe à la ligne.",
      reponses: ["void amarrer(int tours = 2) {\n    std::cout << \"tours : \" << tours << \"\\n\";\n}"],
      faux: [
        { t: "void amarrer(int tours) {\n    std::cout << \"tours : \" << tours << \"\\n\";\n}", non: "Et si personne ne dit rien ? Il manque la valeur toute prête." },
        { t: "void amarrer(int tours == 2) {\n    std::cout << \"tours : \" << tours << \"\\n\";\n}", non: "Un seul signe égal : on donne une valeur, on ne compare pas." },
        { t: "void amarrer(tours = 2) {\n    std::cout << \"tours : \" << tours << \"\\n\";\n}", non: "Quel genre de tours ? Il manque un mot." },
        { t: "void amarrer(int tours = 2) {\n    std::cout << \"tours : tours\\n\";\n}", non: "Entre guillemets, tu écris le mot, pas sa valeur." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "tours : 2\ntours : 7", dans: ["@", "int main() {", "    amarrer();", "    amarrer(7);", "    return 0;", "}"] },
      indices: [
        "Elle ne rend rien : comment l'annonce-t-on ?",
        "Dans les parenthèses : le genre, le nom, un signe égal, 2.",
        "Dans le corps, un seul affichage : le texte, puis la variable, puis le passage à la ligne."
      ],
      reussite: "Deux tours, puis sept. Le panier est collé au grand nœud rouge. Il bat doucement, lui aussi. Poum. Et puis, poum."
    }
  ],
  fin: "Tu approches la lampe. Sous les fils, il y a un anneau de cuir, minuscule. Il a été élargi, recousu, élargi encore, des dizaines de fois. « On dirait le collier d'un tout petit animal, dit Tison. Quelqu'un l'a fait <em>grandir</em>. » Un cerf-volant, ça ne grandit pas.",
  acquis: "Tu sais donner plusieurs sens à un même nom, et prévoir une valeur quand on n'en donne pas.",
  suite: "À l'atelier, Dame Faufile a changé de couleur. « Le Nœud a un plan, dit-elle enfin. Je peux vous le montrer. Mais une partie est <em>privée</em>. » Et elle range la clé du tiroir dans son chignon."
};
