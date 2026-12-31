/* Leçon 1 — « Un dragon au brouillon », épisode 1 : à quoi sert une histoire, et ce que garde une photo du projet.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un dragon au brouillon",
  titre: "Quarante-sept dragons en boule",
  decor: "atelier-1",
  debut: "Au Moulin-à-Mots, on fabrique du papier. Rature écrit des dragons dessus, et ce qu'elle écrit existe. Le malheur, c'est qu'elle n'en finit aucun. Il y en a quarante-sept sur les étagères, roulés en boule, endormis. « Interdit d'éternuer », dit-elle à Tison en guise de bonjour.",
  but: "Aide Rature à s'y retrouver dans ses dragons.",
  etapes: [
    {
      type: "toucher",
      recit: "Elle cherche celui d'hier. Il était presque bien, elle s'en souvient. Elle ouvre le dossier. « Ah », dit-elle.",
      demande: "Lequel est le bon ?",
      montre: ["dragon.txt", "dragon_VRAIMENT_final.txt", "dragon_final.txt", "dragon_final_v2.txt", "dragon_old.txt"],
      choix: [
        { t: "<code>dragon_VRAIMENT_final.txt</code> : c'est écrit dessus", non: "Elle l'a cru aussi. Celui-là a trois têtes et pas de ventre." },
        { t: "Impossible à dire : aucun nom ne raconte ce qui a changé, ni quand, ni pourquoi", oui: true },
        { t: "<code>dragon_final_v2.txt</code> : 2, c'est après 1", non: "Après quoi ? Et avant <code>VRAIMENT_final</code>, ou après ?" }
      ],
      preuve: { lang: "bash", ecran: ["touch dragon.txt dragon_VRAIMENT_final.txt dragon_final.txt dragon_final_v2.txt dragon_old.txt", "ls"] },
      indices: [
        "Que nous apprend un nom de fichier ?",
        "« Final » a été écrit trois fois.",
        "Il manque la date, et surtout la raison."
      ],
      reussite: "Rature s'assoit sur une caisse. « Je fais une copie avant chaque changement. Pour ne rien perdre. » Elle a tout gardé, et ne retrouve rien.",
      trouve: "Des copies du dossier ne disent ni ce qui a changé, ni quand, ni pourquoi."
    },
    {
      type: "ecrire", comme: "mots",
      recit: "Voici deux de ses « finals ». Elle jure qu'il n'y a qu'une seule différence entre les deux. Tison compte les lignes. Il recommence. Il soupire.",
      demande: "Quelle ligne a changé ? Écris-la comme dans le deuxième fichier.",
      montre: ["== dragon_final.txt", "ailes : 1", "griffes : 12", "queue : en pointe", "yeux : ronds", "", "== dragon_final_v2.txt", "ailes : 1", "griffes : 12", "queue : en tire-bouchon", "yeux : ronds"],
      reponses: ["queue : en tire-bouchon"],
      faux: [
        { t: "queue : en pointe", non: "C'est l'ancienne. Donne celle du deuxième fichier." },
        { t: "yeux : ronds", non: "Ronds dans les deux." },
        { t: "ailes : 1", non: "Une seule aile, dans les deux. C'est d'ailleurs un problème." }
      ],
      preuve: { lang: "bash", avant: ["page dragon_final.txt \"ailes : 1\" \"griffes : 12\" \"queue : en pointe\" \"yeux : ronds\"", "page dragon_final_v2.txt \"ailes : 1\" \"griffes : 12\" \"queue : en tire-bouchon\" \"yeux : ronds\""], ecran: ["echo \"== dragon_final.txt\"; cat dragon_final.txt; echo; echo \"== dragon_final_v2.txt\"; cat dragon_final_v2.txt"], dans: ["diff dragon_final.txt dragon_final_v2.txt | grep '^>' | cut -c3-"] },
      indices: [
        "Lis les deux fichiers en parallèle, ligne à ligne.",
        "Le nombre de griffes n'a pas bougé.",
        "C'est derrière qu'il faut regarder."
      ],
      reussite: "Une ligne. Il a fallu lire deux dragons en entier pour la trouver, et ils étaient tout petits. « Il y en a quarante-sept », murmure Rature.",
      trouve: "Comparer deux versions à la main : lent, et l'on se trompe."
    },
    {
      type: "toucher",
      recit: "Il lui faudrait autre chose que des copies. Un carnet, où l'on collerait des photos du projet, l'une après l'autre. Et sous chaque photo, une légende.",
      demande: "Que faut-il garder avec chaque photo ?",
      choix: [
        { t: "Seulement le dernier fichier modifié", non: "Et les autres ? Une photo montre tout le dossier, à cet instant." },
        { t: "L'état de tous les fichiers, la date, l'auteur, et un message", oui: true },
        { t: "Un numéro, et le mot « final »", non: "On a déjà essayé. Quarante-sept fois." }
      ],
      indices: [
        "Reprends tout ce qui manquait aux noms de fichiers.",
        "Quand ? Qui ? Pourquoi ?",
        "Et bien sûr : quoi."
      ],
      reussite: "Quoi, quand, qui, pourquoi. Rature ouvre un tiroir. Il y a là un carnet neuf, qu'elle n'a jamais osé commencer.",
      trouve: "Une photo du projet : tous les fichiers, une date, un auteur, un message."
    },
    {
      type: "ecrire", comme: "mots",
      recit: "Sur la première page, un mode d'emploi. « Ce carnet s'appelle Git. Il garde l'histoire de ton projet, photo après photo. » Ces photos ont un nom à elles. Il faudra le connaître : on ne dira plus que lui.",
      demande: "Comment appelle-t-on une de ces photos, avec Git ?",
      reponses: ["commit", "un commit"],
      faux: [
        { t: "version", non: "On comprend l'idée. Mais Git a son mot à lui, et il est anglais." },
        { t: "sauvegarde", non: "Ça sauvegarde, oui. Le mot est plus court, et anglais." },
        { t: "copie", non: "Surtout pas : les copies, c'est ce qu'on arrête." }
      ],
      indices: [
        "Six lettres.",
        "Il commence comme « commencer », et finit comme « huit ».",
        "<em>Com</em>, puis <em>mit</em>."
      ],
      reussite: "Commit. Rature l'écrit en haut de la page. Et quelque part, dans l'atelier, du papier se met à craquer."
    }
  ],
  fin: "Sur l'étagère du bas, un œil s'ouvre. Un tout petit dragon de papier se déplie : une aile, et le dessin d'une autre. « Je m'appelle Brouillon. Non. Barre ça. Je ne m'appelle pas encore. » Il est d'hier soir. C'est le quarante-huitième.",
  acquis: "Tu sais pourquoi on garde l'histoire d'un projet, et ce que retient un commit.",
  suite: "Rature sort une lettre de sa manche. Papier blanc, écriture parfaite. « Dans dix jours, j'inspecterai votre atelier. Ce qui n'est pas fini ira au feu. Maître Net. » Brouillon regarde son aile dessinée. Rature regarde l'écriture. Elle a l'air de la connaître."
};
