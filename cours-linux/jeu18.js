/* Leçon 18 — « Un train peut en cacher un autre », épisode 18 : ps aux, pgrep, killall, kill, kill -9.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Termine-toi",
  decor: "train-bouilloire",
  decorFin: "train-mur",
  avant: "Dans la cabine de tête, il n'y a personne. Seulement un levier poussé en avant, et un mot : « Vagabonde, roule jusqu'à nouvel ordre. L. »",
  debut: "Lundi soir. « Tout ce qui tourne a un numéro, dit Manuel. Et tout ce qui a un numéro peut recevoir un signal. » Il énumère. Il y en a plusieurs. Le plus poli s'appelle TERM. En français : « termine-toi, s'il te plaît ». Personne ne l'a jamais envoyé, ici.",
  but: "Trouver ce qui fait rouler, et lui donner un nouvel ordre.",
  monde: { machine: "vagabonde", heure: "2028-06-12 23:20", comptes: { ponce: 1001, vagabonde: 307 }, noms: { chef: "chef de train", vagabonde: "traction" },
    processus: [{ pid: 212, qui: "root", cmd: "haut-parleur", le: "1997-05-27 03:05" }, { pid: 307, qui: "vagabonde", cmd: "roule.sh", le: "1997-05-27 03:07", cpu: 97.4, mem: 12.0 }, { pid: 512, qui: "chef", cmd: "reunion", sourd: true, le: "2028-06-12 09:00", cpu: 0.1 }, { pid: 730, qui: "chef", cmd: "bouilloire", le: "2028-06-12 18:02", cpu: 1.2 }] },
  etapes: [
    {
      type: "taper",
      recit: "On s'entraîne sur du petit. La bouilloire du buffet siffle depuis six heures. Mme Louche a retiré le feu, l'eau, puis la bouilloire. Elle siffle encore. C'est un programme : <code>bouilloire</code>.",
      demande: "Arrête <strong>bouilloire</strong>, poliment.",
      solution: ["killall bouilloire"],
      but: { voir: "pgrep bouilloire || echo partie", donne: "partie" },
      aussi: [["pkill bouilloire"], ["pgrep bouilloire", "kill 730"]],
      faux: [
        { t: "kill bouilloire", non: "Celui-là ne connaît que les numéros. Demande d'abord le sien, ou prends l'ordre qui accepte les noms." },
        { t: "pgrep bouilloire", non: "730. Tu as son numéro. Maintenant, envoie-lui le signal." }
      ],
      indices: [
        "Soit tu cherches son numéro, et tu l'arrêtes. Soit tu l'arrêtes par son nom.",
        "« Tuer tous ceux qui s'appellent… », en anglais, collé.",
        "<code>kill</code>, puis <code>all</code>, puis son nom."
      ],
      reussite: "Le sifflement descend, descend, et fait un petit « pop ». Mme Louche verse. « Elle est froide », annonce-t-elle. Solange a quand même tendu sa tasse.",
      trouve: "<code>pgrep nom</code> donne le numéro. <code>killall nom</code> demande l'arrêt."
    },
    {
      type: "taper",
      recit: "Il y a aussi la réunion de M. Ponce : <code>reunion</code>, numéro 512. Elle a commencé ce matin. On lui a demandé de se terminer. Elle a répondu qu'elle mettait la demande à l'ordre du jour.",
      demande: "Le numéro <strong>512</strong> ignore les demandes polies. Force-le à s'arrêter.",
      solution: ["kill -9 512"],
      but: { voir: "pgrep reunion || echo levee", donne: "levee" },
      aussi: [["kill -KILL 512"], ["kill 512", "kill -9 512"], ["pkill -9 reunion"], ["killall -9 reunion"]],
      faux: [
        { t: "kill 512", non: "TERM est bien arrivé. Il l'a lu, il l'a rangé, et il continue. Il existe un signal qu'on ne peut pas ignorer." },
        { t: "killall reunion", non: "Par son nom ou par son numéro, c'est toujours une demande polie. Et il est sourd." }
      ],
      indices: [
        "Le même ordre, avec le numéro d'un signal beaucoup moins poli.",
        "C'est le dernier recours : rien n'est sauvegardé, rien n'est rangé.",
        "Un tiret, un neuf, puis le numéro du processus."
      ],
      reussite: "Plus rien. Dans la salle, douze personnes se regardent, un stylo en l'air. « Avions-nous fini ? » demande quelqu'un. M. Ponce ne sait plus. Il a l'air reposé.",
      trouve: "<code>kill</code> demande (TERM). <code>kill -9</code> force (KILL), en dernier recours."
    },
    {
      type: "taper",
      recit: "Au tour de Vagabonde. Elle obéit à « roule jusqu'à nouvel ordre ». Il y a donc, quelque part dans la machine, quelque chose qui roule. Depuis longtemps. Tison te tient la manche.",
      demande: "Dans la liste de <strong>tous</strong> les processus, ne garde que ceux qui contiennent <strong>roule</strong>.",
      solution: ["ps aux | grep roule"],
      but: { vu: ["307", "1997", "roule.sh"] },
      exige: { motif: "\\|", non: "Elle y est, au milieu des autres. Filtre la liste avec un tube." },
      faux: [
        { t: "ps | grep roule", non: "Ça, ce ne sont que les processus de ton terminal. Il te faut ceux de tout le monde." },
        { t: "ps aux", non: "Elle y est, au milieu des autres. Filtre la liste avec un tube." },
        { t: "pgrep roule", non: "307 : son numéro. Mais on voudrait la ligne entière. On voudrait savoir depuis quand." }
      ],
      indices: [
        "Trois lettres derrière <code>ps</code> : tout le monde, en détail, même sans terminal.",
        "Puis un tube, et l'ordre qui ne garde que certaines lignes.",
        "<code>ps aux</code>, le tube, <code>grep</code>, et le mot."
      ],
      reussite: "Numéro 307. Quatre-vingt-dix-sept pour cent de l'effort de la machine. Et depuis : 1997. Quelqu'un tire, sans dormir, depuis la nuit où Aube est née. « La pauvre », dit Aube.",
      trouve: "<code>ps aux | grep nom</code>. Vagabonde : le numéro 307, qui roule depuis 1997."
    },
    {
      type: "taper",
      recit: "23 h 40. Tout le monde est levé. On a posé les tasses par terre. M. Composteur ne dit pas non. Il s'accroche seulement à la rampe, des deux mains. Tison demande pourquoi. « Tenez-vous », dit-il.",
      demande: "Demande au numéro <strong>307</strong> de se terminer. Poliment. Elle n'est pas à toi : il te faut les pouvoirs de root.",
      solution: ["sudo kill 307"],
      but: { voir: "pgrep roule || echo repos", donne: "repos" },
      aussi: [["sudo kill -15 307"], ["sudo kill -TERM 307"], ["sudo pkill roule.sh"], ["sudo killall roule.sh"]],
      exige: { motif: "^(?!.*-(9|KILL))", non: "Non. Pas comme ça. Trente et un ans qu'elle travaille, et tu l'assommes ? Aube t'a retiré la main du clavier. Repars du début, et demande-lui." },
      faux: [
        { t: "kill 307", non: "« Opération non permise. » Elle travaille pour quelqu'un d'autre que toi. Emprunte les pouvoirs qu'il faut." },
        { t: "sudo kill -9 307", non: "Non. Pas comme ça. Trente et un ans qu'elle travaille, et tu l'assommes ? Aube t'a retiré la main du clavier. Repars du début, et demande-lui." }
      ],
      indices: [
        "Le signal poli est celui qui part quand on ne précise rien.",
        "Le mot qui emprunte les pouvoirs, puis l'ordre, puis son numéro.",
        "Trois mots, dont un nombre. Pas d'option."
      ],
      reussite: "TERM. L'ordre part. Une seconde. Deux. Puis tout le monde glisse vers l'avant : les tasses, les valises, la mariée, Malle, et Tison, qui traverse le couloir sur le ventre. Tac. Tac… Tac."
    }
  ],
  fin: "Et plus rien. Les lampes se redressent. Un silence énorme, que personne n'avait jamais entendu. Dehors, quelque chose de très grand se couche, en soupirant. Alors, toutes ensemble, les portes s'ouvrent. Sur un mur. De la pierre, à deux doigts du nez. « On nous a volé le quai ! » crie M. Ponce.",
  acquis: "Trouver un processus et lui parler : <code>ps aux</code>, <code>pgrep</code>, <code>killall</code>, <code>kill</code>, et <code>kill -9</code> en dernier recours.",
  suite: "On attend, debout, sans parler, devant des vitres pleines de pierre. 3 h 07. 3 h 08. Pour la première fois en onze mille nuits, le train n'est pas passé. Il n'y a pas eu de pain. Et l'aiguille du cadran, à la cave, est sur zéro."
};
