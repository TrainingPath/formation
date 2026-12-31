/* Leçon 5 — « Un train peut en cacher un autre », épisode 5 : wc -l, head, file, tail -f et Ctrl + C.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Onze mille nuits",
  decor: "train-journal",
  decorFin: "train-plume",
  avant: "Les valises sont prêtes. La mariée a cru voir Edmond dans le train. Edmond, qui l'attend à l'arrivée.",
  debut: "Mardi, très tard. Tu as fait rouler la machine jusqu'à la pièce aux journaux. Il y fait doux. Une plume est posée sur un gros cahier, toute seule. Elle est encore humide. Aube reste sur le seuil. Elle préfère les lampes : « Les lampes, au moins, on sait pourquoi. »",
  but: "Compter les nuits, et voir qui les écrit.",
  monde: { machine: "vagabonde", heure: "2028-05-31 02:40", ici: "/var/log",
    fichiers: {
      "/var/log/passages.log": { nuits: ["1997-05-27", "2028-05-30", "%F 03:07 passage, sans arret", "%F 03:07 arret d'une minute. Personne ne descend."], a: "root:root", le: "2028-05-30 03:07" },
      "/var/log/voix.mp3": { t: ["Attention. Le train va entrer en gare.", "Ouverture des portes a l'arrivee.", "Gardez vos billets jusqu'a la sortie."], a: "root:root", le: "1997-05-26 20:00" } },
    vivant: { "/var/log/passages.log": "2028-05-31 03:07 passage, sans arret" } },
  etapes: [
    {
      type: "taper",
      recit: "Une ligne par nuit. Tison a commencé à compter à voix haute. Il en était à cent douze quand il a éternué, et tout est à refaire.",
      demande: "Combien de lignes dans <strong>passages.log</strong> ?",
      solution: ["wc -l passages.log"],
      but: { vu: "11327" },
      aussi: [["wc passages.log"], ["wc -l /var/log/passages.log"]],
      faux: [
        { t: "ls -l passages.log", non: "Ça, c'est son poids, en octets. Il te faut des lignes." },
        { t: "wc -w passages.log", non: "Lui, il a compté les mots. Change la lettre : il faut les lignes." }
      ],
      indices: [
        "Le fichier est bien trop long pour l'afficher. Un ordre sait compter pour toi.",
        "Deux lettres, comme « word count ».",
        "Avec l'option des lignes : la première lettre du mot."
      ],
      reussite: "Onze mille trois cent vingt-sept nuits. Dans le couloir, le chiffre passe de bouche en bouche. Tison hoche la tête. « C'est ce que j'allais dire. »",
      trouve: "<code>wc -l</code> compte les lignes : 11 327 nuits."
    },
    {
      type: "taper",
      recit: "Onze mille fois la même phrase : « passage, sans arrêt ». « Sauf la première, peut-être, dit Tison. Il y a toujours une première fois. »",
      demande: "Affiche la première ligne du journal, et elle seule.",
      solution: ["head -n 1 passages.log"],
      but: { affiche: "1997-05-27 03:07 arret d'une minute. Personne ne descend." },
      aussi: [["head -1 passages.log"]],
      faux: [
        { t: "head passages.log", non: "Sans rien lui préciser, il en montre dix. Une seule suffira." },
        { t: "tail -n 1 passages.log", non: "Ça, c'est la dernière : hier. Tu regardes par le mauvais bout." },
        { t: "head 1 passages.log", non: "Tout seul, « 1 » passe pour un nom de fichier. Il lui faut l'option du nombre, juste avant." }
      ],
      indices: [
        "Le début d'un fichier, c'est sa tête. En anglais.",
        "Il montre dix lignes si on ne lui dit rien. Une option choisit le nombre.",
        "L'ordre, puis <code>-n</code>, puis le nombre, puis le fichier."
      ],
      reussite: "Il s'est arrêté. Une fois. Une minute, la nuit où l'ancien chef est sorti. « Il est monté dedans ! » crie Tison. Aube fait tourner sa burette. « C'est aussi la nuit où je suis née », dit-elle.",
      trouve: "<code>head -n 1</code> : la première ligne. Le 27 mai 1997, il s'est arrêté une minute."
    },
    {
      type: "taper",
      recit: "À côté du cahier, un fichier s'appelle <code>voix.mp3</code>. C'est elle, la voix du haut-parleur ! Mme Louche en est un peu amoureuse. Tison colle son oreille à l'écran. Rien.",
      demande: "Demande ce qu'est vraiment <strong>voix.mp3</strong>, sans te fier à son nom.",
      solution: ["file voix.mp3"],
      but: { vu: "ASCII text" },
      faux: [
        { t: "ls -l voix.mp3", non: "Son poids, sa date, son propriétaire. Mais pas ce qu'il a dans le ventre." },
        { t: "cat voix.mp3", non: "Tiens, on peut le lire ? Alors ce n'est sans doute pas du son. Un ordre sait le dire, pour n'importe quel fichier." }
      ],
      indices: [
        "Sous Linux, un nom qui finit par .mp3 ne prouve rien.",
        "Un ordre examine le contenu, et dit le vrai type.",
        "Il s'appelle « fichier », en anglais."
      ],
      reussite: "Du texte. Trois lignes, que la machine lit tout haut : « Attention. Le train va entrer en gare. Ouverture des portes à l'arrivée. Gardez vos billets jusqu'à la sortie. » Mme Louche a besoin d'être seule.",
      trouve: "<code>file</code> regarde le contenu, pas le nom."
    },
    {
      type: "taper",
      monde: { heure: "2028-05-31 03:06" },
      recit: "3 h 06. Dans une minute, une ligne va s'écrire. Cette fois, tu ne regarderas pas le train : tu regarderas la plume. Personne ne respire. Surtout pas Tison, à cause de ce qui est arrivé tout à l'heure.",
      demande: "Suis <strong>passages.log</strong> en direct, jusqu'à la nouvelle ligne. Puis reprends la main.",
      solution: ["tail -f passages.log\n^C"],
      but: { vu: "2028-05-31 03:07 passage, sans arret" },
      faux: [
        { t: "tail passages.log", non: "La fin du cahier, telle qu'elle était quand tu l'as ouvert. Il faut rester, et suivre." },
        { t: "cat passages.log", non: "Onze mille lignes d'un coup. Tison a le vertige. Et la plume, pendant ce temps, on ne la voit pas." }
      ],
      indices: [
        "C'est la fin du fichier qui bouge. La fin, en anglais, c'est aussi la queue.",
        "Une option « suit » le fichier : la première lettre de « follow ».",
        "Il ne s'arrêtera pas tout seul : Ctrl + C, ou <code>^C</code>."
      ],
      reussite: "3 h 07. La plume se lève. Elle écrit une ligne, toute droite, sans une rature. Puis elle se recouche. Il n'y a personne au bout."
    }
  ],
  fin: "Et le train ? Tu l'as entendu, juste derrière le mur, à la seconde où la plume écrivait. Le vacarme, les lumières sous la porte, le « …MINUS ! ». Quand tu reviens dans le couloir, tout est retombé. Solange tend la main pour redresser sa tasse. La tasse penche.",
  acquis: "Lire un fichier sans s'y noyer : <code>wc -l</code>, <code>head</code>, <code>tail -f</code>, <code>file</code>. Et reprendre la main : Ctrl + C.",
  suite: "Compter, c'est bien. L'arrêter, ce serait mieux. Il existe peut-être un ordre pour cela. Mais comment chercher un ordre dont on ne connaît pas le nom ? « Il faut demander à Manuel », dit Aube. Elle ajoute : « Bon courage. »"
};
