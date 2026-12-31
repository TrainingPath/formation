/* Leçon 27 — « Un train peut en cacher un autre », épisode 27 : crontab -l, les cinq champs, un chemin absolu et un journal.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Toujours à l'heure",
  decor: "train-cron",
  decorFin: "train-trop-tot",
  avant: "Vagabonde a voulu s'arrêter, mais trop tôt. Il faudrait quelqu'un de toujours exact. Comme la voix, chaque nuit, à 3 h 05.",
  debut: "Mercredi soir. Qui lance la voix ? Trente et un ans, 3 h 05, jamais une minute d'écart. On a cherché un monsieur avec un micro. On a cherché sous le micro. Manuel a toussé. « Il existe une table, dit-il. Les ordres du futur. Chacun a la sienne. Vous aussi, chef. »",
  but: "Confier l'arrêt à quelqu'un de ponctuel.",
  monde: { machine: "vagabonde", heure: "2028-06-21 22:00", crontab: { chef: ["# L., mai 1997", "5 3 * * * /usr/local/bin/parle /var/log/voix.mp3"] },
    fichiers: { "~/arret.sh": ["#!/bin/bash", "echo \"On freine.\""] } },
  etapes: [
    {
      type: "taper",
      recit: "Tu as sa casquette, son bureau, et son compte. Tu as donc aussi sa table. Personne n'a jamais regardé dedans, puisque personne ne savait qu'il y en avait une.",
      demande: "Affiche les tâches planifiées de ton compte.",
      solution: ["crontab -l"],
      but: { vu: "5 3 * * * /usr/local/bin/parle" },
      faux: [
        { t: "crontab -r", non: "Tu viens de tout effacer, sans qu'on te demande rien. Il n'y aura plus de voix, demain, à 3 h 05. Repars du début, vite. Il fallait la lettre de « lister »." },
        { t: "crontab chef", non: "Il cherche un fichier nommé « chef », pour en faire ta nouvelle table. On voulait seulement lire celle qui existe." }
      ],
      indices: [
        "La table des tâches de cron a un nom : « cron » et « table », raccourcis, collés.",
        "Une option l'affiche : la première lettre de « liste ».",
        "Surtout pas la lettre de « remove »."
      ],
      reussite: "Une seule ligne. « L., mai 1997 ». Cinq, puis trois, puis des étoiles. 3 h 05, tous les jours. Il avait programmé l'annonce, au cas où il serait en retard. D'une minute, peut-être.",
      trouve: "<code>crontab -l</code> : les tâches prévues. D'abord la minute, puis l'heure."
    },
    {
      type: "toucher", code: true,
      recit: "On va ajouter une ligne sous la sienne. Une minute avant le quai, <code>arret.sh</code>. Toutes les nuits, jusqu'à ce que ça marche. M. Ponce propose de voter l'heure. Non.",
      demande: "Quel début lance le script chaque nuit à <strong>3 h 06</strong> ?",
      montre: ["@ /home/chef/arret.sh"],
      choix: [
        { t: "3 6 * * *", non: "Trois, puis six : 6 h 03 du matin. Le quai est passé depuis trois heures, et les pigeons déjeunent." },
        { t: "* 3 * * *", non: "Une étoile à la place des minutes : à chaque minute, de 3 h 00 à 3 h 59. Soixante coups de frein. Adieu, la tasse." },
        { t: "6 3 * * *", oui: true },
        { t: "6 3 * * 1", non: "Le dernier champ, c'est le jour de la semaine. Seulement les lundis." }
      ],
      preuve: { lang: "terminal", cron: { de: "2028-06-21 22:00", n: 3 }, sortie: "Thu 22 Jun, 03:06  /home/chef/arret.sh\nFri 23 Jun, 03:06  /home/chef/arret.sh\nSat 24 Jun, 03:06  /home/chef/arret.sh" },
      indices: [
        "Cinq champs : minute, heure, jour du mois, mois, jour de la semaine.",
        "La minute vient en premier.",
        "Une étoile veut dire : n'importe lequel."
      ],
      reussite: "Jeudi, vendredi, samedi : 03:06. La machine montre ses prochains rendez-vous, bien alignés. Tison est jaloux. Il n'a jamais eu de rendez-vous.",
      trouve: "Minute, heure, jour, mois, jour de la semaine. <code>6 3 * * *</code> : à 3 h 06, tous les jours."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Attention, dit Manuel. Celui qui lance ces tâches est très ponctuel, et très peu curieux. Il ne cherche presque nulle part. Et quand il échoue, il ne le dit à personne. » Il y a de la fierté dans sa voix.",
      demande: "Écris l'ordre : <strong>/home/chef/arret.sh</strong>, avec sa réponse <strong>ajoutée</strong> à <strong>/home/chef/arret.log</strong>, erreurs comprises.",
      montre: ["6 3 * * * @"],
      reponses: ["/home/chef/arret.sh >> /home/chef/arret.log 2>&1", "bash /home/chef/arret.sh >> /home/chef/arret.log 2>&1"],
      exige: { motif: "^(bash )?/home/chef/arret\\.sh >> ?/home/chef/arret\\.log 2>&1$", non: "Ça marche. Mais relis les trois demandes : le script par son chemin entier, sa réponse ajoutée au journal, et les erreurs avec elle." },
      faux: [
        { t: "arret.sh >> /home/chef/arret.log 2>&1", non: "« arret.sh : introuvable. » Au moins, c'est écrit dans le journal. Il ne sait pas où tu habites : donne-lui le chemin entier." },
        { t: "./arret.sh >> /home/chef/arret.log 2>&1", non: "« Ici » ? Aujourd'hui, ça tombe bien. Le jour où quelqu'un rangera le script ailleurs, plus rien. Un chemin qui part de la racine.", marche: true },
        { t: "/home/chef/arret.sh >> /home/chef/arret.log", non: "La réponse est au journal. Mais si quelque chose rate, les plaintes n'iront nulle part, et tu ne sauras jamais pourquoi.", marche: true }
      ],
      preuve: { lang: "terminal", cron: { de: "2028-06-21 22:00", n: 1, voir: "cat arret.log" }, sortie: "Thu 22 Jun, 03:06\ncat arret.log :\nOn freine." },
      indices: [
        "Le script par son chemin entier, puis le journal par le sien.",
        "Deux chevrons, pour ajouter sans effacer les nuits d'avant.",
        "Et tout au bout, comme dans le rapport de M. Composteur : le canal 2 va là où va le 1."
      ],
      reussite: "Un chemin complet, un journal, même pour les plaintes. « Enfin quelqu'un qui lit les notes de bas de page », dit Manuel. Il a failli sourire. On l'a vu.",
      trouve: "Pour cron : des chemins depuis la racine, et <code>&gt;&gt; journal 2&gt;&amp;1</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et si l'on ratait encore ? Il y a une dernière chance, et tout le monde connaît la date. Celle-là aura sa ligne à elle, une seule, pour une seule nuit. Aube la dicte. Sa voix ne tremble pas.",
      demande: "Écris les cinq champs : le <strong>26 juin</strong>, à <strong>3 h 06</strong>, quel que soit le jour de la semaine.",
      montre: ["@ /home/chef/arret.sh"],
      reponses: ["6 3 26 6 *", "06 03 26 06 *", "6 3 26 jun *"],
      faux: [
        { t: "6 3 6 26 *", non: "Le mois numéro vingt-six n'existe pas. D'abord le jour, ensuite le mois." },
        { t: "3 6 26 6 *", non: "Le bon jour, à 6 h 03. Le pont sera démonté depuis deux heures et demie. La minute, puis l'heure." },
        { t: "6 3 26 * *", non: "Le 26 de tous les mois. Il n'y aura pas de 26 juillet." },
        { t: "6 3 26 6", non: "Il manque un champ. Il en faut cinq, même quand le dernier est indifférent." }
      ],
      preuve: { lang: "terminal", cron: { de: "2028-06-21 22:00", n: 2 }, sortie: "Mon 26 Jun, 03:06  /home/chef/arret.sh\nTue 26 Jun, 03:06  /home/chef/arret.sh" },
      indices: [
        "Minute, heure, jour du mois, mois, jour de la semaine.",
        "Quatre nombres, et une étoile.",
        "Six, trois, vingt-six, six."
      ],
      reussite: "Lundi 26 juin, 03:06. Le suivant : mardi 26 juin, dans un an. « Il ne servira pas », dit Aube. Personne n'ose demander dans quel sens."
    }
  ],
  fin: "3 h 06, au dixième de seconde. Le script part tout seul. Les freins hurlent. Tout s'arrête. Et devant, au bout du tunnel, il y a un point de lumière : le quai. Quatre cents mètres. Trop tôt, cette fois. Aube balance sa lampe, trois fois. Là-bas, quelqu'un en balance une autre. Trois fois.",
  acquis: "Planifier : <code>crontab -l</code>, les cinq champs, un chemin absolu, et un journal pour ne rien rater.",
  suite: "Trop tard, puis trop tôt. On a effacé les deux lignes. Le problème, ce n'est plus l'heure, c'est la façon : une dragonne arrêtée d'un coup, on ne sait jamais où elle finit. Il faudrait la douceur. « Section huit », dit Manuel. Le frein. Celui qui n'a jamais été installé."
};
