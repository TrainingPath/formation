/* Leçon 6 — « Ça vient d'en haut », épisode 6 : le type se lit sur les deux maxi, 1:1, 1:N, N:M, et lequel demandera une table.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "Un coup d'œil",
  decor: "cases-cyclope",
  decorFin: "cases-chute",
  avant: "La réunion de l'Hydre est finie. On a crié dans l'escalier, vers le haut, et une petite voix a crié la même chose, tout en bas.",
  debut: "Lundi. Cinquième étage : le Contrôle. Le Cyclope n'a qu'un œil, et il le garde fermé, pour ne pas l'user. Il l'ouvre une seconde. « Un à plusieurs. Suivant ! » Il ne s'est jamais trompé. Mais il ne veut pas dire comment il fait.",
  but: "Reconnaître une association à deux petits signes.",
  etapes: [
    {
      type: "toucher",
      recit: "Tu lui tends dix dessins. Dix coups d'œil. Sur le onzième, tu caches un coin de la feuille avec ton pouce. Il s'énerve : « Le pouce ! Enlevez le pouce ! » Il était posé sur le <code>n</code> d'un <code>0,n</code>.",
      demande: "Que regarde-t-il, et rien d'autre ?",
      choix: [
        { t: "Les deux mini", non: "Le mini dit si c'est obligatoire. Cela ne change pas la famille du lien." },
        { t: "Les deux maxi", oui: true },
        { t: "Le verbe", non: "Il ne le lit même pas. Hier, il a contrôlé un dessin à l'envers." },
        { t: "La tête des deux entités", non: "Il en a une de Gaspard, au mur. Mais c'est par amitié." }
      ],
      indices: [
        "Ton pouce cachait un seul signe, pas la cardinalité entière.",
        "« Un à plusieurs », dit-il. Il ne dit jamais « facultatif ».",
        "Dans <code>0,n</code>, qu'y a-t-il tout à droite ?"
      ],
      reussite: "Démasqué. « Ne le dites pas au sixième », souffle-t-il. Un signe de chaque côté, le second. Tout le reste, il ne l'a jamais lu. Il y a trente ans qu'on l'augmente pour cela.",
      trouve: "Le type se lit sur les deux maxi. On oublie les mini."
    },
    {
      type: "ecrire",
      recit: "Il te cède la chaise. « À vous. Vite. Sans réfléchir. » Il met sa main devant son œil, pour ne pas aider. On voit très bien qu'il triche entre deux doigts.",
      demande: "Pour chaque lien : A s'il est 1:1, B s'il est 1:N, C s'il est N:M.",
      montre: ["# 1", "CREATURE 0,1 --( DORMIR )-- 0,n TENTE", "# 2", "CREATURE 0,n --( AIDER )-- 1,n VILLAGE", "# 3", "CREATURE 1,1 --( TENIR )-- 0,1 BILLET", "# 4", "VILLAGE 0,n --( ENVOYER )-- 1,1 CREATURE"],
      reponses: ["BCAB", "B C A B", "B, C, A, B"],
      faux: [
        { t: "BCBB", non: "Le troisième : 1 d'un côté, 1 de l'autre. Les mini ne comptent pas." },
        { t: "ACAB", non: "Le premier : une créature a au plus une tente, mais une tente a plusieurs dormeurs." }
      ],
      preuve: { lang: "python", dans: ["import re", "liens = re.findall(r\"[01],([1n]) .*? [01],([1n])\", \"\"\"", "@", "\"\"\")", "print(\"\".join(\"ABC\"[l.count(\"n\")] for l in liens))"], sortie: "BCAB" },
      indices: [
        "Deux <code>1</code> : 1:1. Deux <code>n</code> : N:M.",
        "Un de chaque : 1:N, dans un sens ou dans l'autre.",
        "Pour chaque ligne, ne garde que le second signe de chaque cardinalité."
      ],
      reussite: "« Suivant. Suivant. Suivant. » Tu vas presque aussi vite que lui. Il retire sa main, et te regarde. Vous vous regardez, œil dans yeux.",
      trouve: "1 et 1 : 1:1. 1 et n : 1:N. n et n : N:M."
    },
    {
      type: "toucher",
      recit: "Au dos du dernier dessin, une note, de la belle écriture ronde qu'on a vue derrière l'armoire. <em>Attention, plus bas : un seul de ces types demandera une table rien que pour lui.</em> Le Cyclope n'avait rien vu. C'était écrit petit.",
      demande: "Lequel ?",
      choix: [
        { t: "1:1", non: "Une clé étrangère d'un côté, et l'interdiction de la répéter. Il faut d'ailleurs se demander si ce n'est pas une seule entité, coupée en deux." },
        { t: "1:N", non: "Une clé étrangère, du côté « n ». Pas de table en plus." },
        { t: "N:M", oui: true },
        { t: "Aucun, si l'on écrit encore plus petit", non: "Le Cyclope te supplie d'arrêter." }
      ],
      indices: [
        "Lequel ne saurait pas où ranger le numéro de l'autre ?",
        "Avec un « une seule fois » quelque part, une colonne suffit.",
        "Plusieurs d'un côté, plusieurs de l'autre : il faut un endroit entre les deux."
      ],
      reussite: "« Plus bas », dit la note. Pas « plus haut ». C'est signé de la petite flèche, celle de l'ordre n° 1. Tu montres le mot à Tison. « Elle devait être fatiguée », dit-il.",
      trouve: "Au MLD, N:M deviendra une table de plus ; 1:N, une simple clé étrangère."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dehors, des pétitions circulent. On peut n'en signer aucune. On peut les signer toutes : Flamberge les signe toutes. Mais une pétition sans une seule signature, cela s'appelle une feuille.",
      demande: "Écris l'association <code>SIGNER</code>, entre <code>CREATURE</code> et <code>PETITION</code>, avec ses deux cardinalités.",
      reponses: ["CREATURE 0,n --( SIGNER )-- 1,n PETITION", "PETITION 1,n --( SIGNER )-- 0,n CREATURE"],
      faux: [
        { t: "CREATURE 1,n --( SIGNER )-- 1,n PETITION", non: "Onyx n'a jamais rien signé. Elle n'est pas contre. Elle est chouette, c'est tout." },
        { t: "CREATURE 0,n --( SIGNER )-- 0,n PETITION", non: "Une pétition que personne n'a signée ? On vient de dire que c'était une feuille." },
        { t: "CREATURE 0,n --( SIGNER )-- 1,1 PETITION", non: "Une seule signature par pétition. C'est ce qu'on appelle se sentir seul." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "Flamberge signe « Plus de tentes »", dans: "SIGNER", CREATURE: "Flamberge", PETITION: "Plus de tentes" },
        { dit: "Farfouille la signe aussi", dans: "SIGNER", CREATURE: "Farfouille", PETITION: "Plus de tentes" },
        { dit: "Flamberge signe « Moins de pluie »", dans: "SIGNER", CREATURE: "Flamberge", PETITION: "Moins de pluie" },
        { dit: "Onyx ne signe rien", sans: "SIGNER", CREATURE: "Onyx" },
        { dit: "« Plus de rien », zéro signature", sans: "SIGNER", PETITION: "Plus de rien", non: true }
      ] },
      indices: [
        "Pour <em>une</em> créature : combien de pétitions, au moins, au plus ?",
        "Pour <em>une</em> pétition : combien de signatures, au moins ?",
        "Un coup d'œil doit dire N:M."
      ],
      reussite: "« Plusieurs à plusieurs », dit-il sans regarder. Et puis il regarde. Il ouvre son œil tout grand. « C'est bien dessiné », dit-il. Il en a une larme. Une grosse."
    }
  ],
  fin: "On est penché sur la rampe, à souffler un peu. Quelque chose passe entre les étages, de haut en bas, très vite. Avec du rouge dessus. « On aurait dit ma tartine, dit Tison. — Elle est tombée vendredi. — Oui. Mais on aurait dit. »",
  acquis: "Tu sais classer une association d'un coup d'œil : 1:1, 1:N ou N:M.",
  suite: "Le Cyclope a tout vu, c'est son métier. « Confiture de cerises », dit-il, et il referme l'œil. Au sixième, une lampe rouge tourne au plafond. C'est chez la Sirène. On lui lit les modèles à voix haute. Quand une phrase sonne faux, toute la tour l'apprend."
};
