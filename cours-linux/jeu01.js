/* Leçon 1 — « Un train peut en cacher un autre », épisode 1 : l'invite, un ordre et ses arguments, whoami, hostname, date, echo.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Se présenter de nuit",
  decor: "train-toit",
  decorFin: "train-passage",
  debut: "Samedi, deux heures et demie du matin. « Gare de Vagabonde cherche chef de poste. Se présenter de nuit. » Vous êtes entrés par le toit. Tison jure qu'il bougeait. En bas, un long couloir, des fenêtres noires, et quarante-sept personnes assises sur leurs valises. « C'est le train ? » Non. C'est toi.",
  but: "Prendre ton poste, et dire bonsoir.",
  monde: { machine: "vagabonde", heure: "2028-05-27 02:52" },
  etapes: [
    {
      type: "taper",
      recit: "Une cabine vitrée. Une chaise. Une casquette, à son clou. Sur le bureau, un écran noir affiche une petite ligne, et il attend. Tison lui a déjà dit bonjour deux fois.",
      demande: "Demande au terminal qui tu es, ici.",
      solution: ["whoami"],
      but: { affiche: "chef" },
      faux: [
        { t: "Whoami", non: "Presque ! Linux fait la différence entre une majuscule et une minuscule. Tout en petit." },
        { t: "qui suis-je", non: "Il ne parle pas français. Ses ordres sont en anglais, et celui-ci s'écrit d'un seul trait." }
      ],
      indices: [
        "C'est une question, en anglais, écrite sans une seule espace.",
        "Trois petits mots collés : « qui », « suis », « je ».",
        "<code>who</code>, puis <code>am</code>, puis <code>i</code>."
      ],
      reussite: "« chef », répond l'écran. Tu essaies la casquette. Elle est un peu grande. Derrière la vitre, une vieille dame hoche la tête, comme si c'était réglé.",
      trouve: "<code>whoami</code> : qui je suis, sur cette machine."
    },
    {
      type: "taper",
      recit: "« Et on est où, exactement ? » demande Tison. Au mur, la plaque du nom est tombée. Il reste quatre clous. La jeune femme qui s'occupe des lampes hausse les épaules. Pour elle, c'est « ici ».",
      demande: "Demande à la machine comment elle s'appelle.",
      solution: ["hostname"],
      but: { affiche: "vagabonde" },
      faux: [
        { t: "pwd", non: "Ça, c'est le dossier où tu te trouves. Il te faut le nom de la machine." },
        { t: "whoami", non: "Toi, c'est réglé : tu as la casquette. C'est elle, maintenant." }
      ],
      indices: [
        "Ce nom-là est déjà sous tes yeux, après le @. Mais demande-le-lui : c'est plus poli.",
        "En anglais, une machine qui reçoit du monde est un « hôte ».",
        "« Hôte », puis « nom » : <code>host</code>, et <code>name</code>, collés."
      ],
      reussite: "« vagabonde ». Drôle de nom, pour une gare. La jeune femme aux lampes s'appelle Aube. Elle a trente et un ans, une burette d'huile, et elle est née ici.",
      trouve: "<code>hostname</code> : le nom de la machine."
    },
    {
      type: "taper",
      monde: { heure: "2028-05-27 03:04" },
      recit: "La grande horloge du couloir est arrêtée. On entend pourtant tac-tac, tac-tac, quelque part sous le plancher. Un monsieur très bien mis toussote. « Pardon. J'ai une réunion à neuf heures. Vous auriez l'heure ? »",
      demande: "Donne-lui l'heure qu'il est.",
      solution: ["date"],
      but: { vu: "03:04" },
      faux: [
        { t: "heure", non: "En anglais, et il ne dit jamais l'heure seule : elle arrive avec le jour." },
        { t: "hour", non: "Bien essayé. L'heure arrive avec le jour, le mois et l'année : c'est ce mot-là qu'il attend." }
      ],
      indices: [
        "Un seul ordre donne le jour, le mois, l'année, et l'heure au milieu.",
        "Il porte le même nom en français et en anglais.",
        "Ce qu'on écrit en haut d'une lettre."
      ],
      reussite: "3 h 04. M. Ponce remercie, note, et compte sur ses doigts : il a encore le temps. Derrière lui, sans un mot, tout le couloir s'est levé.",
      trouve: "<code>date</code> : le jour, et l'heure."
    },
    {
      type: "taper",
      monde: { heure: "2028-05-27 03:04" },
      recit: "Un gros micro est branché sur le terminal : ce qui s'affiche, le haut-parleur le dit. Quarante-sept visages se tournent vers toi. Personne ne leur a parlé depuis l'ancien chef.",
      demande: "Fais dire au haut-parleur : <strong>Bonsoir tout le monde</strong>",
      solution: ["echo Bonsoir tout le monde"],
      but: { affiche: "Bonsoir tout le monde", dicte: true },
      faux: [
        { t: "Bonsoir tout le monde", non: "Tu lui as donné un ordre, et il n'en connaît aucun qui s'appelle « Bonsoir ». Dis-lui d'abord de répéter." },
        { t: "echo", non: "Il a répété ce que tu lui as donné : rien. Dans le couloir, on entend très bien le silence. Il lui faut le texte, derrière." },
        { t: "echobonsoir tout le monde", non: "Sans espace, c'est le nom d'un ordre qui n'existe pas. L'ordre, une espace, puis ce qu'il doit dire." }
      ],
      indices: [
        "Un ordre répète tout ce qu'on lui donne, comme une montagne.",
        "Il porte le nom de ce que la montagne te renvoie.",
        "D'abord cet ordre, puis une espace, puis le texte, sans rien d'autre."
      ],
      reussite: "« Bonsoir », répondent quarante-sept voix, très polies. Puis, toutes ensemble : « Et le train ? »"
    }
  ],
  fin: "« Attention. Le train va entrer en gare. » Tu n'as rien tapé. Tout le monde colle son nez aux vitres. Un grondement. Des lumières, des visages, des mains qui s'agitent. Un homme court à côté, en criant. Puis le noir. « Pas cette nuit », dit Aube. Et elle rallume une lampe.",
  acquis: "Lire l'invite du terminal, et lui donner tes premiers ordres : <code>whoami</code>, <code>hostname</code>, <code>date</code>, <code>echo</code>.",
  suite: "3 h 07, et il ne s'est pas arrêté. Comme hier. Comme toutes les nuits, depuis trente et un ans. Et l'ancien chef ? « Il est sorti une minute », dit la vieille dame. C'était quand ? Elle regarde sa tasse. « Justement. Il en met, du temps. »"
};
