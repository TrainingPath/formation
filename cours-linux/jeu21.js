/* Leçon 21 — « Un train peut en cacher un autre », épisode 21 : le bilan, un dossier d'équipe, une tâche de fond, nohup.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Vingt-trois heures quarante",
  decor: "train-depart",
  decorFin: "train-cestnous",
  avant: "Il y a trente et un ans, le train s'est arrêté une minute à Retrouvailles, et personne n'est descendu. Depuis trois jours, il ne roule plus.",
  debut: "Jeudi soir. Aube a déplié le plan de la ligne. C'est une boucle : vingt-quatre heures pour en faire le tour. « Vous l'avez arrêtée à 23 h 40, dit-elle. Le quai est à 3 h 07. Si l'on repart à 23 h 40, on y sera. » Pas avant. Pas après.",
  but: "Remettre Vagabonde en route, à la minute près.",
  monde: { machine: "vagabonde", heure: "2028-06-15 22:50", comptes: { aube: 1001, malle: 1002 }, groupes: { veilleurs: [1100, "chef,aube,malle"] },
    fichiers: { "~/roule.sh": { t: ["#!/bin/bash", "# Vagabonde, c'est pour toi. En avant, tout doux.", "sleep 100000"], mode: "644" }, "/gare/couloir/": {} } },
  etapes: [
    {
      type: "taper",
      recit: "Devant la cabine de tête, dans le noir, une grande chose respire. Aube a posé sa lampe à côté. Des écailles. Une paupière. Elle dort. Il faut un vrai poste de conduite, pour l'équipe, et rien que pour elle.",
      demande: "Crée <strong>/srv/conduite</strong>, à <strong>chef</strong> et au groupe <strong>veilleurs</strong>, avec les droits <strong>rwxrwx---</strong>.",
      solution: ["sudo mkdir /srv/conduite", "sudo chown chef:veilleurs /srv/conduite", "sudo chmod 770 /srv/conduite"],
      but: { voir: "ls -ld /srv/conduite | cut -d' ' -f1,3,4", donne: "drwxrwx--- chef veilleurs" },
      aussi: [["sudo mkdir /srv/conduite", "sudo chmod 770 /srv/conduite", "sudo chown chef:veilleurs /srv/conduite"]],
      faux: [
        { t: "mkdir /srv/conduite", non: "<code>/srv</code> est à root. Emprunte ses pouvoirs, juste pour créer le dossier." },
        { t: ["sudo mkdir /srv/conduite", "chmod 770 /srv/conduite"], non: "Le dossier est encore à root : ce n'est pas à toi d'en changer les droits. Donne-le d'abord à l'équipe." }
      ],
      indices: [
        "Trois gestes : créer, donner, régler les droits. Chaque fois avec <code>sudo</code>.",
        "Le propriétaire et le groupe se donnent ensemble, séparés par deux points.",
        "Tout pour le propriétaire, tout pour le groupe, rien pour les autres : 7, 7, 0."
      ],
      reussite: "Malle y installe une chaise, Aube, deux lampes. Tison veut un écriteau « CAPITAINE ». Dehors, la respiration change un peu, comme quand on parle à côté de quelqu'un qui rêve.",
      trouve: "Un dossier d'équipe : <code>mkdir</code>, <code>chown qui:groupe</code>, <code>chmod 770</code>."
    },
    {
      type: "taper",
      recit: "Le script de Lucien, <code>roule.sh</code>, est dans ton dossier. Il fait trois lignes. La deuxième commence par un dièse : la machine ne la lit pas. « Vagabonde, c'est pour toi. En avant, tout doux. »",
      demande: "Déplace <strong>roule.sh</strong> dans <strong>/srv/conduite</strong>, avec les droits <strong>rwxr-x---</strong>.",
      solution: ["mv roule.sh /srv/conduite", "chmod 750 /srv/conduite/roule.sh"],
      but: { voir: "ls ~; ls -l /srv/conduite/roule.sh | cut -c1-10", donne: "-rwxr-x---" },
      aussi: [["chmod 750 roule.sh", "mv roule.sh /srv/conduite"], ["mv roule.sh /srv/conduite", "cd /srv/conduite", "chmod u+x,g+x,o-r roule.sh"]],
      faux: [
        { t: ["mv roule.sh /srv/conduite", "chmod 640 /srv/conduite/roule.sh"], non: "On peut le lire, on ne peut pas le lancer. Et il va falloir le lancer. Ajoute un, deux fois." },
        { t: "cp roule.sh /srv/conduite", non: "Il en reste un ici. Deux scripts pour une seule dragonne, c'est une dragonne qui tire dans deux sens. Repars du début, et déplace-le." }
      ],
      indices: [
        "Un déplacement, puis des droits.",
        "Propriétaire : tout. Groupe : lire et lancer. Autres : rien.",
        "7, puis 4 + 1, puis 0."
      ],
      reussite: "Prêt. Il est 23 h 10. Dans le couloir, chacun reprend sa place, exactement la même qu'avant. Mais plus personne n'attend de la même façon. On regarde les vitres, maintenant, comme on regarde une montre.",
      trouve: "<code>750</code> : à moi tout, à l'équipe de lire et lancer."
    },
    {
      type: "taper",
      place: ["cd /srv/conduite"],
      recit: "Un essai, d'abord, à vide, pour ne pas la réveiller en sursaut. Lancé normalement, le script garderait ton terminal pendant vingt-quatre heures. Il faut le lancer à côté, et vérifier qu'il tourne.",
      demande: "Lance <strong>./roule.sh</strong> en arrière-plan, puis affiche la liste de tes tâches.",
      solution: ["./roule.sh &", "jobs"],
      but: { vu: ["Running", "./roule.sh"] },
      faux: [
        { t: "./roule.sh\n^C", non: "Il a pris toute la place : plus moyen de taper autre chose. Tu l'as interrompu, c'est bien. Pour le lancer à côté, il manque un signe, tout au bout." },
        { t: "jobs", non: "Aucune tâche. Il faut d'abord en lancer une." }
      ],
      indices: [
        "Un signe, à la fin de la ligne, envoie la tâche derrière.",
        "C'est l'esperluette, le « et » des commerçants.",
        "La seconde ligne n'a qu'un mot, qui veut dire « travaux »."
      ],
      reussite: "« Running. » Une paupière se soulève, grande comme une porte. Un œil doré vous regarde, l'un après l'autre. Tison fait un tout petit signe de la main. L'œil se plisse. On dirait qu'elle sourit.",
      trouve: "<code>ordre &amp;</code> : en arrière-plan. <code>jobs</code> : la liste."
    },
    {
      type: "taper",
      monde: { heure: "2028-06-15 23:39" },
      place: ["kill %1", "jobs"],
      recit: "23 h 39. L'essai est fini. Cette fois, c'est pour de bon, et pour vingt-quatre heures : elle doit continuer même si ton terminal se ferme. Aube tient la montre. Elle lève la main. Tout le monde retient sa tasse.",
      demande: "Lance <strong>./roule.sh</strong> en arrière-plan, pour qu'il <strong>survive</strong> à la fermeture du terminal.",
      solution: ["nohup ./roule.sh &"],
      but: { voir: "pgrep roule.sh > /dev/null && echo elle roule", donne: "elle roule" },
      exige: { motif: "nohup", non: "Elle roule ! Mais si ton terminal se ferme, elle s'arrêtera avec lui, quelque part dans le noir. Repars du début, et protège-la d'un mot, devant." },
      faux: [
        { t: "./roule.sh &", non: "Elle roule ! Mais si ton terminal se ferme, elle s'arrêtera avec lui, quelque part dans le noir. Repars du début, et protège-la d'un mot, devant." },
        { t: "nohup ./roule.sh\n^C", non: "Protégée, oui. Mais au premier plan : ton terminal est resté coincé, et tu as dû l'interrompre. Ajoute le signe qui l'envoie derrière." }
      ],
      indices: [
        "Un mot devant, un signe derrière.",
        "« Ne raccroche pas », en anglais, raccourci : « no hang up ».",
        "<code>nohup</code>, le script, puis l'esperluette."
      ],
      reussite: "Aube baisse la main. Dehors, un souffle énorme, qui sent la braise. Tac. Tac… tac. Tac-tac, tac-tac. Les lampes se remettent à pencher. Et cette fois, tout le monde sait pourquoi."
    }
  ],
  fin: "3 h 07. Personne n'a dormi. La pierre s'efface, la lumière éclate. Un quai ! Un vrai quai, avec des gens qui pleurent, qui sautent, qui s'embrassent. Notre drap dit : LE TRAIN, C'EST NOUS ! Et le leur, peint à la hâte, tout de travers : ON A EU PEUR.",
  acquis: "Combiner les droits, l'équipe et les processus : <code>chown</code>, <code>chmod</code>, <code>&amp;</code>, <code>jobs</code>, <code>nohup</code>.",
  suite: "L'homme au thermos courait, à côté de nous, exactement dans le bon sens. Solange a posé sa main sur la vitre. Il a posé la sienne. Cela a duré un quart de seconde. « Il a vieilli, dit-elle. Moi aussi. » Puis : « Maintenant, il faut apprendre à s'arrêter. »"
};
