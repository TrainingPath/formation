/* Leçon 1 — « La Dragonne aux vingt et un fils », épisode 1 : std::cout, <<, main, le point-virgule.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Des pierres dans les poches",
  decor: "fils-21",
  debut: "Tiens-Bon : un village accroché au bord d'une falaise. Il y vente si fort qu'on met des pierres dans ses poches pour sortir. Au-dessus des toits plane Organdi, une dragonne de soie grande comme la place, le plus beau cerf-volant du royaume. Vingt et un fils la retiennent. « Vingt et un <em>fils</em> ? dit Tison. C'est une famille nombreuse. »",
  but: "Fais-toi entendre dans le vent.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tison n'a pas de poches. Donc pas de pierres. Donc plus de Tison : il s'élève, très digne, au-dessus de la fontaine. Il faut crier. Ici, on annonce d'abord sa famille, puis on lance les mots.",
      demande: "Qu'écris-tu à la place du trou ?",
      montre: ["@ << \"Attrapez-le !\\n\";"],
      choix: [
        { t: "cout", non: "Quel <code>cout</code> ? Ici, un outil sans son nom de famille, personne ne le connaît." },
        { t: "std::cin", non: "Celui-là écoute. Il faut quelqu'un qui parle." },
        { t: "std::cout", oui: true },
        { t: "std", non: "C'est le nom de la famille. Il manque celui qui va crier." }
      ],
      preuve: { lang: "cpp", sortie: "Attrapez-le !", dans: ["#include <iostream>", "int main() {", "    @", "    return 0;", "}"] },
      indices: [
        "Il faut l'objet qui représente l'écran.",
        "Il porte un nom de famille : <code>std</code>, puis deux fois deux points.",
        "Son prénom finit par <em>out</em> : dehors."
      ],
      reussite: "Une fenêtre s'ouvre, une main attrape Tison par la queue. On lui noue aussitôt une ficelle à la patte. Il n'est pas d'accord.",
      trouve: "Pour afficher : <code>std::cout</code>, et les flèches <code>&lt;&lt;</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La main appartient à Dame Faufile, qui fabrique les cerfs-volants. Elle parle entre ses épingles, par petits morceaux. Le vent les recolle.",
      demande: "Qu'affiche ce programme ?",
      montre: ["std::cout << \"Fils : \" << 21 << \"\\n\";", "std::cout << \"Tiens\" << \"-Bon\" << \"\\n\";"],
      reponses: ["Fils : 21\nTiens-Bon"],
      faux: [
        { t: "Fils : 21 Tiens-Bon", non: "Le <code>\\n</code> au bout de la première ligne fait aller à la ligne." },
        { t: "Fils : 21\nTiens -Bon", non: "Rien n'est ajouté entre deux morceaux : aucune espace." },
        { t: "Fils :\n21\nTiens\n-Bon", non: "On ne va à la ligne qu'aux <code>\\n</code>." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Colle les morceaux dans l'ordre, tels quels.",
        "Seul le <code>\\n</code> fait passer à la ligne.",
        "Deux <code>\\n</code>, donc deux lignes."
      ],
      reussite: "« Vingt et un, confirme-t-elle. Un par famille, ou presque. Elle est à nous tous. » Là-haut, la soie se gonfle. On dirait qu'elle respire.",
      trouve: "Les morceaux s'enchaînent ; <code>\"\\n\"</code> passe à la ligne."
    },
    {
      type: "ordonner", code: true,
      recit: "« Vous cherchez du travail ? J'ai besoin d'une paire de mains qui ne s'envole pas. » Premier essai : remonter un petit cerf-volant tombé en morceaux.",
      demande: "Remets le programme dans l'ordre.",
      montre: ["#include <iostream>", "@"],
      morceaux: ["int main() {", "    std::cout << \"On hisse.\\n\";", "    std::cout << \"On tient.\\n\";", "    return 0;\n}"],
      preuve: { lang: "cpp", sortie: "On hisse.\nOn tient." , affiche: true },
      indices: [
        "Tout commence par la porte d'entrée du programme.",
        "On hisse avant de tenir.",
        "Rendre zéro et fermer, c'est pour la fin."
      ],
      reussite: "Il monte, il claque, il tient. « Vous êtes de la maison », dit Dame Faufile. Tison précise qu'il peut voler tout seul, mais pas aujourd'hui.",
      trouve: "<code>main</code> ouvre, <code>return 0;</code> et l'accolade ferment."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le soir, tout le village se salue de la même façon, d'un toit à l'autre. C'est écrit sur le panneau. C'est aussi un conseil.",
      demande: "Affiche <code>Tiens bon !</code>, puis passe à la ligne.",
      reponses: ["std::cout << \"Tiens bon !\\n\";"],
      faux: [
        { t: "std::cout << \"Tiens bon !\";", non: "Il manque le passage à la ligne : le salut suivant se collerait au tien." },
        { t: "std::cout << Tiens bon !;", non: "Un texte se met entre guillemets. Sinon, le C++ cherche une variable." },
        { t: "std::cout >> \"Tiens bon !\\n\";", non: "Les flèches sont à l'envers : les mots te reviennent dans la figure." },
        { t: "cout << \"Tiens bon !\\n\";", non: "Il manque le nom de famille." },
        { t: "std::cout << \"Tiens bon !\\n\"", non: "Et le point-virgule ? Même en plein vent." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "Tiens bon !\n.", dans: ["#include <iostream>", "int main() {", "    @", "    std::cout << \".\";", "    return 0;", "}"] },
      indices: [
        "L'objet qui affiche, les flèches, le texte.",
        "Le texte entre guillemets, avec le signe qui passe à la ligne.",
        "Et un point-virgule pour finir."
      ],
      reussite: "« Tiens bon ! » répond un toit. « Tiens bon ! » répond un autre. Le salut fait le tour de la falaise, et te revient."
    }
  ],
  fin: "La nuit, il y a eu un petit bruit. <em>Snip.</em> Presque rien. Au matin, tout le village est sur la place, le nez en l'air. Personne ne parle. On compte, on recompte, à voix basse. Vingt.",
  acquis: "Tu sais écrire un programme C++, et le faire parler.",
  suite: "Le fil est tranché net, au ciseau. « Si on les coupe tous, dit quelqu'un, elle est perdue. » Le maire, Monsieur Delest, traverse la foule. Il avance lentement : à chaque pas, ses poches font un bruit de carrière. « Au travail, dit-il à Dame Faufile. Je veux du fil solide. »"
};
