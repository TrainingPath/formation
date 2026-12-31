/* Leçon 16 — « Un train peut en cacher un autre », épisode 16 : rwx, chmod en chiffres et en lettres, x sur un dossier.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Des confettis devant les portes",
  decor: "train-portes",
  decorFin: "train-confettis",
  avant: "Aube est enfin inscrite. Il y a une équipe de veilleurs, et une certaine Vagabonde, numéro 307. À l'aube, toutes les portes ont claqué.",
  debut: "Samedi. Mme Louche ne peut plus entrer dans son buffet. La mariée ne peut plus sortir de la salle d'eau. Tison s'est coincé dans une porte, au milieu, « pour bien montrer le problème ». Sur le sol, devant chaque serrure, il y a de petits ronds de papier.",
  but: "Rendre à chaque porte ses bons droits, et pas un de plus.",
  monde: { machine: "vagabonde", heure: "2028-06-10 07:15",
    fichiers: { "/gare/": { ".": { a: "chef:chef" }, "buffet/": { ".": { mode: "000" }, "soupe": "tiede" }, "quai/": { ".": { mode: "644" }, "pancarte": "POURQUOI NE VOUS ARRETEZ-VOUS PAS ?" } },
      "~/": { "journal": { t: ["27 mai : il me faut de l'eau chaude. Vite."], mode: "644" }, "lampes.sh": { t: ["#!/bin/bash", "echo \"Cinq lampes allumees.\""], mode: "644" } } } },
  etapes: [
    {
      type: "taper",
      recit: "Le buffet d'abord : sans café, M. Ponce n'arrive plus à finir ses phrases. Sur la porte, dix petits signes : <code>d---------</code>. Plus aucun droit. Pour personne.",
      demande: "Donne à <strong>/gare/buffet</strong> les droits <strong>rwxr-xr-x</strong>, avec des chiffres.",
      solution: ["chmod 755 /gare/buffet"],
      but: { voir: "ls -ld /gare/buffet | cut -c1-10", donne: "drwxr-xr-x" },
      aussi: [["chmod u=rwx,go=rx /gare/buffet"]],
      faux: [
        { t: "chmod 777 /gare/buffet", non: "Maintenant, n'importe qui peut entrer, et refaire la soupe. Mme Louche s'est mise devant, une louche dans chaque main. Repars du début : les autres n'ont pas besoin d'écrire." },
        { t: "chmod 644 /gare/buffet", non: "C'est parfait pour un fichier. Mais une porte doit se traverser, et il manque les x." },
        { t: "chmod 557 /gare/buffet", non: "Dans l'autre sens : le premier chiffre est pour le propriétaire." }
      ],
      indices: [
        "Trois chiffres : le propriétaire, le groupe, les autres.",
        "Lire vaut 4, écrire vaut 2, traverser vaut 1. On additionne.",
        "Le premier a tout : 4 + 2 + 1. Les deux suivants : 4 + 1."
      ],
      reussite: "La porte s'ouvre. Le café sort, tout seul ou presque. M. Ponce termine une phrase commencée la veille. Ce n'était pas la peine.",
      trouve: "r = 4, w = 2, x = 1. <code>755</code> : moi tout, les autres lisent et traversent."
    },
    {
      type: "taper",
      recit: "Il fait noir au fond du couloir. Aube a un petit programme qui allume les lampes d'un coup : <code>./lampes.sh</code>. Ce matin, il refuse. On peut le lire, on peut l'écrire. On ne peut plus le lancer.",
      demande: "Rends <strong>lampes.sh</strong> exécutable pour toi, sans toucher au reste.",
      solution: ["chmod u+x lampes.sh"],
      but: { voir: "ls -l ~/lampes.sh | cut -c1-10", donne: "-rwxr--r--" },
      aussi: [["chmod 744 lampes.sh"]],
      faux: [
        { t: "chmod +x lampes.sh", non: "Il se lance. Mais pour tout le monde, y compris M. Composteur. On te demandait : pour toi. Repars du début, et dis à qui.", },
        { t: "chmod u-x lampes.sh", non: "Le moins retire. Il était déjà retiré : c'est justement le problème." },
        { t: "chmod x lampes.sh", non: "Le droit, oui. Mais à qui, et en plus ou en moins ?" }
      ],
      indices: [
        "En lettres : à qui, plus ou moins, quel droit.",
        "Le propriétaire est « user » : <code>u</code>. Lancer, c'est <code>x</code>.",
        "Les trois signes sont collés : la lettre du propriétaire, un plus, et le droit."
      ],
      reussite: "Cinq lampes, d'un coup. Les petits ronds de papier brillent par terre comme de la neige. Il y en a une traînée, tout droit, vers le bureau du contrôleur.",
      trouve: "<code>chmod u+x</code> : ajouter au propriétaire le droit de lancer."
    },
    {
      type: "taper",
      recit: "Sur ton bureau, le journal de Lucien est ouvert. Il était fermé. Entre deux pages, un petit rond de papier. Quelqu'un lit par-dessus les épaules, quand il n'y a pas d'épaules.",
      demande: "Que <strong>toi seul</strong> puisses lire et écrire <strong>journal</strong>. Les autres, rien du tout.",
      solution: ["chmod 600 journal"],
      but: { voir: "ls -l ~/journal | cut -c1-10", donne: "-rw-------" },
      aussi: [["chmod go= journal"], ["chmod g-r,o-r journal"], ["chmod go-r journal"]],
      faux: [
        { t: "chmod 700 journal", non: "Tu peux aussi le lancer comme un programme. Il essaierait d'exécuter la soupe trop salée. Lire et écrire, cela suffit. Repars du début." },
        { t: "chmod 660 journal", non: "Le groupe peut encore lire. « Toi seul », cela fait deux zéros." },
        { t: "chmod 000 journal", non: "Plus personne. Pas même toi. C'est la méthode de quelqu'un d'autre. Repars du début." }
      ],
      indices: [
        "Lire et écrire : 4 et 2.",
        "Le groupe : zéro. Les autres : zéro.",
        "Un seul chiffre qui compte, et deux ronds derrière."
      ],
      reussite: "Fermé. Tison ajoute une petite étiquette : « PRIVÉ », et il s'assoit dessus. C'est moins efficace, mais il y tient.",
      trouve: "<code>600</code> : privé. <code>644</code> : à lire par tous."
    },
    {
      type: "taper",
      recit: "Reste le quai. La porte montre <code>drw-r--r--</code>. On voit les noms, de loin, mais impossible d'entrer. C'est la seule porte qui donne sur les vitres. Et la seule où il s'est appliqué.",
      demande: "Laisse <strong>entrer</strong> dans <strong>/gare/quai</strong> le propriétaire et le groupe. Pas les autres.",
      solution: ["chmod ug+x /gare/quai"],
      but: { voir: "ls -ld /gare/quai | cut -c1-10", donne: "drwxr-xr--" },
      aussi: [["chmod u+x,g+x /gare/quai"], ["chmod 754 /gare/quai"]],
      faux: [
        { t: "chmod +x /gare/quai", non: "Tout le monde entre. Y compris celui qui l'a fermée. Repars du début, et choisis à qui." },
        { t: "chmod u+x /gare/quai", non: "Toi, oui. Mais Aube et Malle restent dehors, avec leur sifflet. Il manque le groupe." },
        { t: "chmod ug+r /gare/quai", non: "Lire, sur un dossier, c'est voir les noms. Ils l'avaient déjà. Pour entrer, c'est un autre droit." }
      ],
      indices: [
        "Sur un dossier, le droit de traverser a la même lettre que celui de lancer.",
        "Propriétaire et groupe : deux lettres, qui peuvent se suivre.",
        "En chiffres, ce serait 7, 5, et 4."
      ],
      reussite: "Clac, dans l'autre sens. Le quai est ouvert. Et derrière, assis par terre, sa poinçonneuse sur les genoux, M. Composteur. Il n'a pas dormi de la nuit. Peut-être de beaucoup de nuits."
    }
  ],
  fin: "« Je voulais vous rendre service, dit-il. Il y a des portes, quand on les ouvre, on ne sait plus où l'on est. » Il se lève. Il époussette les confettis. Et il regarde, tout au bout du couloir, une porte que tu n'avais jamais vue. « Pas celle-là. S'il vous plaît. »",
  acquis: "Lire et poser des droits : <code>rwx</code>, <code>755</code>, <code>600</code>, <code>u+x</code>, et le <code>x</code> d'un dossier, qui laisse entrer.",
  suite: "Il n'aurait pas dû dire « pas celle-là ». Tison est déjà devant. Une petite porte grise, sans lampe. Le tac-tac y est plus fort, et il y a du vent sous le battant. Tu tournes la poignée. Fermée. Elle n'est pas à toi. Elle est à root."
};
