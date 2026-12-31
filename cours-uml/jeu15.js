/* Jour 15 — « Il ne manque rien », épisode 15 : synchrone ou asynchrone, le retour, l'auto-message, un objet qui naît en cours de route.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Que cherchez-vous ?",
  decor: "voeux-cercle",
  decorFin: "voeux-ficelle",
  avant: "Une ligne du registre ne rentrait pas dans la base. On l'a corrigée. Et Tison a eu une idée : poser la question.",
  debut: "Mercredi. « À voix haute, donc », dit la directrice. On ferme les volets, on éteint, on se met en rond au milieu du hall. C'est un peu ridicule. « Qui parle ? » demande Blindé. « Celui qui a eu l'idée », dit tout le monde. Tison se racle la gorge. Il en sort de la fumée.",
  but: "Envoyer un message, et savoir si l'on attend la réponse.",
  etapes: [
    {
      type: "ecrire",
      recit: "D'abord, on s'entraîne. Il y a les phrases après lesquelles on attend, celles après lesquelles on s'en va, et celles qu'on ne dit qu'à soi-même. M. Dessous s'en dit beaucoup.",
      demande: "S : synchrone, on attend. A : asynchrone. R : une réponse. M : un message à soi-même.",
      montre: ["# 1  « Quelle heure est-il ? »,", "#    et l'on reste là", "# 2  un mot sous une porte,", "#    et l'on va se coucher", "# 3  « Trois heures ! »", "# 4  « Où ai-je mis", "#    mes lunettes ? »"],
      reponses: ["SARM", "S A R M", "S, A, R, M"],
      faux: [
        { t: "AARM", non: "S'il reste là, c'est qu'il attend. Il tient la ligne : synchrone." },
        { t: "SAAM", non: "« Trois heures ! » répond à quelqu'un. C'est le chemin du retour, celui qu'on dessine en pointillé." }
      ],
      preuve: { lang: "python", dans: ["import re", "phrases = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"S\" if \"reste là\" in p else \"A\" if \"coucher\" in p else \"M\" if \"ai-je\" in p else \"R\" for p in phrases))"], sortie: "SARM" },
      indices: [
        "A-t-on besoin de la réponse pour continuer ?",
        "Oui : synchrone. Non : asynchrone.",
        "Pour les lunettes, il ne demande rien à personne. Elles sont sur son nez."
      ],
      reussite: "« Donc, dit Blindé, si j'attends, je suis bloqué. — Tant que la réponse n'est pas là. — Je connais », dit-il, et il jette un œil vers la rangée 40.",
      trouve: "Synchrone : l'émetteur attend. Asynchrone : il continue, tout de suite."
    },
    {
      type: "toucher", code: true,
      recit: "« Que cherchez-vous ? » dit Tison dans le noir. On se tait, et l'on écoute. Un robinet, l'horloge, un petit garçon qui raconte quelque chose, très vite, un volet qui bat. Du visiteur, rien.",
      demande: "On reste là, à attendre sa réponse. Quelle flèche est-ce ?",
      montre: ["participant \"t : Tison\" as T", "participant \": Visiteur\" as V", "@"],
      choix: [
        { t: "T ->> V : demander()", non: "Pointe ouverte : il demanderait, et il irait se coucher. Or tout le monde est encore debout, la bouche ouverte." },
        { t: "T --> V : demander()", non: "Pointillée, c'est une réponse. On ne lui a rien demandé, à Tison." },
        { t: "T -> V : demander()", oui: true }
      ],
      preuve: { lang: "uml", sortie: "1 | t : Tison → : Visiteur | demander() | attend", file: [{ messages: true }] },
      indices: [
        "Un trait plein pour demander, un trait pointillé pour répondre.",
        "Deux pointes, c'est pour ceux qui n'attendent pas.",
        "La plus simple des trois."
      ],
      reussite: "On tient la ligne vingt minutes. C'est long : on ne peut rien faire d'autre. « Il n'a pas répondu », conclut Blindé. On rallume. Tout le monde est un peu déçu.",
      trouve: "<code>-></code> j'attends. <code>->></code> je continue. <code>--></code> je réponds."
    },
    {
      type: "ordonner", code: true,
      recit: "« Peut-être qu'il ne sait pas comment on fait », dit la directrice. On lui montre, sur un plan. Quelqu'un écrit un vœu : il n'existait pas, il existe. On le range. Le tiroir rend un numéro.",
      demande: "Range les messages : le temps descend.",
      montre: ["participant \"c : Client\" as C", "participant \"t : Tiroir\" as T", "@"],
      morceaux: ["create \"v : Voeu\" as V\nC -> V : <<create>>", "C -> T : ranger(v)", "T --> C : numéro 7"],
      intrus: [
        { t: "C ->> T : ranger(v)", non: "S'il n'attend pas, il s'en va sans son numéro. Cela arrive tous les jours." }
      ],
      preuve: { lang: "uml", sortie: "1 | c : Client → v : Voeu | <<create>> | attend\n2 | c : Client → t : Tiroir | ranger(v) | attend\n | t : Tiroir ⇠ c : Client | numéro 7 | réponse", file: [{ messages: true }] },
      indices: [
        "On ne range pas ce qui n'est pas encore né.",
        "Le numéro est une réponse : elle vient après la demande.",
        "Le client tient à son numéro. Il attend."
      ],
      reussite: "La ligne de vie du vœu commence plus bas que les autres : avant, il n'était pas né. « Et quand on le défait ? — Une croix, au bout. » M. Dessous trouve cela très joli, une croix.",
      trouve: "Un objet créé en route commence plus bas. Un objet détruit finit par une croix."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Alors, on écrit. Tison laisse un mot au visiteur, sans attendre. Puis il prévient Blindé de ne pas marcher dessus, et attend qu'il ait dit oui. Puis il se dit qu'il est l'heure de dormir.",
      demande: "Écris les quatre messages : <code>demander()</code>, <code>prevenir()</code>, la réponse <code>oui</code>, puis <code>dormir()</code>.",
      montre: ["participant \"t : Tison\" as T", "participant \"b : Blindé\" as B", "participant \": Visiteur\" as V", "@"],
      reponses: ["T ->> V : demander()\nT -> B : prevenir()\nB --> T : oui\nT -> T : dormir()"],
      faux: [
        { t: "T -> V : demander()\nT -> B : prevenir()\nB --> T : oui\nT -> T : dormir()", non: "Il attendrait la réponse du visiteur avant de bouger. On a déjà essayé. Vingt minutes." },
        { t: "T ->> V : demander()\nT ->> B : prevenir()\nB --> T : oui\nT -> T : dormir()", non: "Il n'attend pas le oui de Blindé. Blindé marche sur le mot. Avec beaucoup de soin, mais il marche dessus." },
        { t: "T ->> V : demander()\nT -> B : prevenir()\nB -> T : oui\nT -> T : dormir()", non: "« Oui » n'est pas une question : c'est un retour, en pointillé." }
      ],
      preuve: { lang: "uml", sortie: "1 | t : Tison → : Visiteur | demander() | n'attend pas\n2 | t : Tison → b : Blindé | prevenir() | attend\n | b : Blindé ⇠ t : Tison | oui | réponse\n3 | t : Tison → t : Tison | dormir() | pour soi", file: [{ messages: true }] },
      indices: [
        "Pour chaque message : qui parle, la flèche, à qui, deux points, le message.",
        "Deux pointes pour le visiteur, une seule pour Blindé, et le oui en pointillé.",
        "Quand on se parle à soi-même, on est aux deux bouts de la flèche."
      ],
      reussite: "On punaise la feuille au-dessus du comptoir, avec un crayon au bout d'une ficelle. « Et s'il ne lit pas l'UML ? demande Blindé. — Personne ne le lit, au début », dit Tison."
    }
  ],
  fin: "Jeudi matin, la feuille est toujours là. Mais il y a une flèche de plus. Au crayon, pointillée, tracée à la règle. Elle part du visiteur, et elle revient vers Tison : un message de retour, impeccable. Et dessus, deux mots : <em>le mien</em>.",
  acquis: "Tu sais dessiner qui parle à qui, dans quel ordre, et qui attend.",
  suite: "« Le sien ! crie Tison. Il cherche le sien ! Un vœu à lui, qu'il veut défaire ! » Tout s'explique. « Alors, qu'il le trouve », dit la directrice. Cette nuit, on ne va pas l'attraper : on va l'accompagner. Et lui poser une autre question, sur la feuille. Une seule à la fois."
};
