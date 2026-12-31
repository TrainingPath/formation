/* Leçon 1 — « Le Casse à l'envers », épisode 1 : main, printf, \n, le point-virgule, return 0.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "Les mains vides",
  decor: "cave",
  debut: "Minuit, une cave, une lampe. Derrière la table, une vieille dame à fourrure grise, gants noirs, masque naturel. Maraude, la plus grande voleuse du royaume, retirée des affaires depuis trente ans. « Il me faut une équipe, dit-elle. Pour un dernier coup. À l'Enfilade. » Tison renverse sa limonade.",
  but: "Réussis l'audition de Maraude.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "L'Enfilade : un château d'un seul couloir, dix mille portes numérotées, et personne pour prévenir. Au bout, un escalier. En bas, un dragon. On n'y parle qu'une langue, le C. « Montrez-moi ce que vous savez », dit Maraude.",
      demande: "Quelle ligne le compilateur refuse-t-il ?",
      choix: [
        { t: "#include <stdio.h>", non: "Elle réclame les outils d'affichage. C'est une consigne, elle ne prend pas de point-virgule." },
        { t: "int main(void) {", non: "L'entrée de tout programme en C. L'accolade s'ouvre." },
        { t: "    printf(\"Qui va là ?\\n\")", oui: true },
        { t: "    return 0;", non: "Zéro : tout s'est bien passé. Et la ligne est bien finie." },
        { t: "}", non: "Elle referme ce que la deuxième ligne a ouvert." }
      ],
      preuve: { lang: "c", refuse: true },
      indices: [
        "Regarde comment finissent les ordres.",
        "Une instruction, c'est une phrase : elle a besoin de son point.",
        "En C, ce point a une virgule dessous."
      ],
      reussite: "« Un point-virgule oublié, et tout le château se réveille, dit Maraude. Le C ne devine rien. Il fait ce qui est écrit. » Elle a l'air de trouver ça reposant.",
      trouve: "En C, chaque instruction finit par un point-virgule."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Deuxième chose : le silence, et l'endroit où le mettre. » Elle éteint la lampe, et dit trois morceaux de phrase dans le noir. Tison en entend trois. Il y en a deux.",
      demande: "Qu'affiche ce programme ?",
      montre: ["printf(\"On entre \");", "printf(\"les mains vides.\\n\");", "printf(\"On sort pareil.\\n\");"],
      reponses: ["On entre les mains vides.\nOn sort pareil."],
      faux: [
        { t: "On entre\nles mains vides.\nOn sort pareil.", non: "Le premier morceau ne finit pas par <code>\\n</code> : la suite se colle derrière." },
        { t: "On entre les mains vides. On sort pareil.", non: "Le deuxième morceau, lui, finit par <code>\\n</code>." },
        { t: "On entre les mains vides.\\nOn sort pareil.\\n", non: "<code>\\n</code> ne s'affiche pas : il fait passer à la ligne." }
      ],
      preuve: { lang: "c" },
      indices: [
        "Un <code>printf</code> ne passe pas à la ligne de lui-même.",
        "Cherche les <code>\\n</code> : il y en a deux.",
        "Tout ce qui n'a pas de <code>\\n</code> entre deux morceaux reste sur la même ligne."
      ],
      reussite: "« C'est la règle de là-bas. Et c'est écrit partout : <code>int main(void)</code>. <em>Main</em>, puis <em>vide</em>. » Tison regarde ses pattes, impressionné.",
      trouve: "<code>\\n</code> passe à la ligne. Sans lui, on y reste."
    },
    {
      type: "ordonner", code: true,
      recit: "« Un plan, ça ne change jamais : on entre, on fait ce qu'on a à faire, on rend, on ferme. » Celui de Maraude est tombé de la table. Les morceaux se sont mélangés.",
      demande: "Remets le programme dans l'ordre.",
      montre: ["#include <stdio.h>", "@"],
      morceaux: ["int main(void) {", "    printf(\"On entre.\\n\");", "    printf(\"On rend.\\n\");", "    return 0;\n}"],
      preuve: { lang: "c", affiche: true, sortie: "On entre.\nOn rend." },
      indices: [
        "Le programme démarre toujours par <code>main</code>.",
        "Les ordres s'exécutent de haut en bas.",
        "La toute dernière chose : rendre zéro, et fermer l'accolade."
      ],
      reussite: "« <code>return 0</code>. Rendre zéro : tout s'est bien passé. » Maraude s'arrête une seconde. « <em>Rendre</em>. C'est le mot le plus difficile du métier. »",
      trouve: "<code>return 0;</code> : tout s'est bien passé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière épreuve : l'alibi. Si quelqu'un vous attrape, vous dites exactement ceci, sans un mot de plus. Et vous passez à autre chose. À la ligne, donc.",
      demande: "Écris l'instruction qui affiche <code>Rien vu, rien pris.</code> et passe à la ligne.",
      reponses: ["printf(\"Rien vu, rien pris.\\n\");"],
      faux: [
        { t: "printf(\"Rien vu, rien pris.\");", non: "Tu ne passes pas à la ligne : on croira que tu as encore quelque chose à avouer." },
        { t: "print(\"Rien vu, rien pris.\\n\");", non: "En C, la fonction porte un « f » au bout, comme <em>formaté</em>." },
        { t: "printf(Rien vu, rien pris.\\n);", non: "Un texte se met entre guillemets. Sinon, le compilateur prend tes mots pour des ordres." },
        { t: "printf(\"Rien vu, rien pris.\\n\")", non: "La phrase est parfaite. Il lui manque son point à virgule." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "Rien vu, rien pris.\n— Circulez.", dans: ["@", "printf(\"— Circulez.\\n\");"] },
      indices: [
        "La fonction, une parenthèse, le texte entre guillemets.",
        "Le retour à la ligne se met à l'intérieur des guillemets, tout au bout.",
        "Puis on ferme la parenthèse, et on n'oublie pas la leçon de la première épreuve."
      ],
      reussite: "« Rien vu, rien pris », répètes-tu sans ciller. Maraude tend un gant. Tu fais partie de l'équipe."
    }
  ],
  fin: "« C'est quoi, le butin ? demande Tison. Des rubis ? Une couronne ? » Sur la table, il y a une petite boîte bleue, fermée. Maraude ne la touche pas. Elle ne la quitte pas des yeux non plus. « Vous verrez bien », dit-elle.",
  acquis: "Tu sais écrire, terminer et ranger un premier programme en C.",
  suite: "La lampe tremble. Très loin, sous la montagne, quelque chose parle en dormant. C'est lent, c'est grave. On dirait des nombres. « Il compte, dit Maraude. Toutes les nuits. Depuis soixante ans. »"
};
