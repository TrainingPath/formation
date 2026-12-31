/* Leçon 30 — « Un train peut en cacher un autre », épisode 30 : ping, ssh, lire à distance, scp.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Pourquoi ne vous arrêtez-vous jamais ?",
  decor: "train-fil",
  decorFin: "train-lettre",
  avant: "Le frein est prêt. Il attend qu'on demande. Mais il faudrait quelqu'un, sur le quai, pour nous dire quand tirer la poignée.",
  debut: "Samedi soir. « Attendez, dit M. Ponce. Vous voulez dire qu'on pouvait leur <em>écrire</em> ? Depuis le début ? » Tout le monde se tourne vers le placard. Manuel remonte ses lunettes. « Section un. Lettre S. Vous ne m'avez jamais demandé. »",
  but: "Parler à Retrouvailles.",
  monde: { machine: "vagabonde", heure: "2028-06-24 21:20",
    fichiers: { "~/aube.jpg": { t: "Une dame de trente et un ans, une lampe a la main. Au dos : ta fille.", brut: false } },
    hotes: { retrouvailles: { ip: "10.31.0.7", cle: true, temps: 3.07, monde: { machine: "retrouvailles", heure: "2028-06-24 21:20", qui: "lucien", comptes: { lucien: 1000 },
      fichiers: { "~/": { "lettre.txt": ["A la gare qui passe, a 3 h 07.", "Pourquoi ne vous arretez-vous jamais ?", "Je vous crie TERMINUS toutes les nuits.", "L."], "thermos": "eau chaude, changee tous les soirs" } } } } } },
  etapes: [
    {
      type: "taper",
      recit: "D'abord, savoir s'il y a quelqu'un. On envoie de petits « coucou », l'un après l'autre, et l'on écoute s'ils reviennent. Tison propose de crier, en plus, à tout hasard, vers le plafond.",
      demande: "Vérifie que la machine <strong>retrouvailles</strong> répond. Dès que tu le sais, arrête l'ordre.",
      solution: ["ping retrouvailles\n^C"],
      but: { vu: "time=3.07 ms" },
      aussi: [["ping 10.31.0.7\n^C"], ["ping -c 3 retrouvailles"]],
      faux: [
        { t: "ping vagabonde\n^C", non: "Ça, c'est nous. Nous répondons très bien, merci." },
        { t: "hostname -I", non: "C'est notre adresse à nous. C'est la leur qu'on veut essayer." }
      ],
      indices: [
        "Un bruit de balle de ping-pong, en quatre lettres.",
        "Il continue tant qu'on ne l'arrête pas, comme la plume du journal, l'autre nuit.",
        "L'ordre, puis le nom de l'autre machine. Et, pour finir, Ctrl + C."
      ],
      reussite: "Trois partis. Trois revenus. Trois virgule zéro sept millisecondes. « Ils sont <em>là</em> », dit la mariée. Elle a parlé tout bas, comme si le fil allait se casser.",
      trouve: "<code>ping machine</code> : est-ce qu'elle répond ? Ctrl + C pour arrêter."
    },
    {
      type: "taper",
      recit: "Aube s'est assise à côté de toi. Dans un vieux carnet de Lucien, on a trouvé son nom, là-bas : <code>lucien</code>. Tout simplement. Et la machine de Retrouvailles nous a déjà ouvert sa porte. Depuis longtemps, on dirait.",
      demande: "Ouvre un terminal sur <strong>retrouvailles</strong>, en tant que <strong>lucien</strong>.",
      solution: ["ssh lucien@retrouvailles"],
      but: { voir: "hostname", donne: "retrouvailles" },
      faux: [
        { t: "ssh retrouvailles", non: "Sans rien dire, tu te présentes comme « chef ». Là-bas, personne ne connaît de chef. Mets le nom devant, avec une arobase." },
        { t: "ssh lucien retrouvailles", non: "Il cherche une machine nommée « lucien ». Entre la personne et la machine, il faut un signe." },
        { t: "cd retrouvailles", non: "Ce n'est pas un dossier. C'est une autre machine, dans une autre gare. Enfin : dans une gare." }
      ],
      indices: [
        "Trois lettres, comme pour demander le silence, avec un h.",
        "Puis qui, où, et une arobase entre les deux.",
        "La personne, l'arobase, la machine, tout collé."
      ],
      reussite: "L'invite a changé. <code>lucien@retrouvailles:~$</code>. Tu es assis dans un train, et tes mains sont sur son bureau à lui. Aube n'ose pas toucher le clavier. Elle le regarde.",
      trouve: "<code>ssh qui@machine</code>. Et l'invite dit toujours où tu es."
    },
    {
      type: "taper",
      recit: "Il y a deux choses dans son dossier. Un <code>thermos</code>. Et une lettre, <code>lettre.txt</code>, jamais envoyée. Le papier a beau être un fichier, on voit bien qu'il a été relu souvent.",
      demande: "Lis <strong>lettre.txt</strong>.",
      solution: ["cat lettre.txt"],
      but: { vu: "Je vous crie TERMINUS toutes les nuits." },
      aussi: [["cat *"]],
      faux: [
        { t: "ls", non: "Elle est là. Ouvre-la." },
        { t: "cat thermos", non: "« Eau chaude, changée tous les soirs. » Solange a fait un petit bruit. Maintenant, la lettre." }
      ],
      indices: [
        "Tu es chez lui, mais les ordres sont les mêmes que chez toi.",
        "Un petit fichier : l'animal.",
        "L'animal, une espace, et le nom de la lettre."
      ],
      reussite: "TERMINUS. Il criait <em>terminus</em>. Pour qu'on descende. Tison devient tout pâle, puis tout rouge, puis tout petit. « Je lui ai répondu : minus vous-même. Quinze soirs de suite. »",
      trouve: "Il ne criait pas « minus ». Il criait « terminus »."
    },
    {
      type: "taper",
      place: ["exit"],
      recit: "On est revenu chez nous. Que répondre à un homme qui attend depuis trente et un ans ? On a essayé des phrases. Elles étaient toutes trop longues. Alors Aube a apporté une photo. Au dos, elle a écrit deux mots.",
      demande: "Envoie <strong>aube.jpg</strong> dans le dossier personnel de <strong>lucien</strong>, sur <strong>retrouvailles</strong>.",
      solution: ["scp aube.jpg lucien@retrouvailles:/home/lucien/"],
      but: { voir: "ssh lucien@retrouvailles ls", donne: "aube.jpg\nlettre.txt\nthermos" },
      aussi: [["scp aube.jpg lucien@retrouvailles:"], ["scp ~/aube.jpg lucien@retrouvailles:~/"], ["scp aube.jpg lucien@10.31.0.7:/home/lucien"]],
      faux: [
        { t: "scp aube.jpg lucien@retrouvailles", non: "Sans les deux points, c'est une simple copie, ici, dans un fichier qui s'appelle « lucien@retrouvailles ». Il ne l'aura jamais. Les deux points disent : là-bas. Repars du début." },
        { t: "cp aube.jpg lucien@retrouvailles:/home/lucien/", non: "Celui-là ne sort jamais de la maison. Il en existe un autre, avec un s devant, comme « secure »." },
        { t: "scp lucien@retrouvailles:aube.jpg .", non: "À l'envers : tu lui demandes une photo qu'il n'a pas. D'abord ce que tu envoies, ensuite où." }
      ],
      indices: [
        "Comme une copie : la source, puis la destination.",
        "La destination commence par la personne et la machine, puis deux points.",
        "Après les deux points, le chemin là-bas : <code>/home/lucien/</code>."
      ],
      reussite: "Cent pour cent. Partie. Une minute passe. Deux. Personne ne parle. Puis une ligne s'affiche toute seule, au bas de l'écran. « Elle a mes oreilles. » Aube touche ses oreilles."
    }
  ],
  fin: "Alors ça ne s'arrête plus. Il écrit, on écrit. Edmond a gardé le gâteau. La réunion attend M. Ponce, au grand complet. Le chien du notaire a eu des petits, qui ont eu des petits. Et puis, à 2 h 50 : « Demain, c'est la dernière. Je serai au bord. Quand je lève la casquette, tirez. »",
  acquis: "Parler à une autre machine : <code>ping</code>, <code>ssh qui@machine</code>, et <code>scp</code>, avec ses deux points.",
  suite: "3 h 07. Le quai passe, lentement. Il est debout, sur une jambe, la casquette à la main. Il ne crie pas. Il regarde Aube. Elle a accroché ses chaussons à la vitre. Demain, à 3 h 30, il n'y aura plus de pont."
};
