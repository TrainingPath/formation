/* Leçon 29 — « Un train peut en cacher un autre », épisode 29 : systemctl status, journalctl -u, restart, enable.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Il attend quelque chose",
  decor: "train-service",
  decorFin: "train-poignee",
  avant: "Le frein est installé, avec le tact qui manquait. Il a ralenti le train, une fois. Puis il s'est éteint.",
  debut: "Vendredi soir. Trois nuits. Aube a dormi par terre, l'oreille sur le plancher. Elle entend le tac-tac, le souffle de Vagabonde, et, entre les deux, un petit bruit d'horloge remontée qui ne part pas. « Il essaie de démarrer, dit-elle. Il n'y arrive pas. »",
  but: "Comprendre pourquoi le frein ne part pas, et le faire partir.",
  monde: { machine: "vagabonde", heure: "2028-06-23 22:15",
    fichiers: { "/etc/frein.conf": { t: ["quai = inconnu", "demande = poignee rouge"], a: "root:root" } },
    services: {
      frein: { dit: "Frein de Vagabonde", rate: true, boot: false, prog: "frein", pid: 3107, depuis: "2028-06-23 03:07", si: "grep -q retrouvailles /etc/frein.conf", echec: ["quai inconnu : je ne sais pas ou m'arreter"], journal: [["2028-06-23 03:06:30", "Starting frein.service - Frein de Vagabonde...", "info", "systemd", 1], ["2028-06-23 03:06:31", "bonjour. je lis /etc/frein.conf", "info"], ["2028-06-23 03:06:32", "je ralentis un peu, pour voir", "info"], ["2028-06-23 03:07:12", "quai inconnu : je ne sais pas ou m'arreter", "err"], ["2028-06-23 03:07:13", "Failed to start frein.service - Frein de Vagabonde.", "err", "systemd", 1]] },
      lampes: { dit: "Lampes du couloir", actif: true, boot: true, prog: "lampes", pid: 812, depuis: "2028-06-12 18:00", journal: [["2028-06-23 21:00:00", "cinq lampes allumees", "info"]] } } },
  etapes: [
    {
      type: "taper",
      recit: "Ce frein n'est pas un ordre qu'on tape : c'est un service. Quelqu'un qui travaille en coulisse, sans rien montrer. Il a un chef d'orchestre, à qui l'on peut demander des nouvelles.",
      demande: "Demande l'<strong>état</strong> du service <strong>frein</strong>.",
      solution: ["systemctl status frein"],
      but: { vu: ["frein.service", "Active: failed"] },
      faux: [
        { t: "ps aux | grep frein", non: "Personne : il ne tourne pas. Mais son chef d'orchestre, lui, sait dans quel état il est." },
        { t: "systemctl is-active frein", non: "« failed ». C'est la réponse courte. On voudrait la longue, avec les dernières lignes." }
      ],
      indices: [
        "Le chef d'orchestre s'appelle systemd. On lui parle avec <code>systemctl</code>.",
        "« État », en anglais, comme en latin.",
        "L'ordre, ce mot, puis le nom du service."
      ],
      reussite: "Une petite croix. « failed ». Il a dit bonjour, il a ralenti un peu, « pour voir », et il a renoncé. « Bonjour », répète Mme Louche. Elle le trouve très bien élevé.",
      trouve: "<code>systemctl status service</code> : actif, arrêté, ou en échec."
    },
    {
      type: "taper",
      recit: "L'état, c'est le résumé. Les raisons sont dans le journal. Il y a le journal des lampes, celui du frein, celui de tout le monde, mélangés. M. Ponce propose de tout lire à voix haute. On lui retire la feuille.",
      demande: "Affiche seulement les <strong>erreurs</strong> du journal de <strong>frein</strong>.",
      solution: ["journalctl -u frein -p err"],
      but: { affiche: "Jun 23 03:07:12 vagabonde frein[3107]: quai inconnu : je ne sais pas ou m'arreter\nJun 23 03:07:13 vagabonde systemd[1]: Failed to start frein.service - Frein de Vagabonde." },
      aussi: [["journalctl -p err -u frein"]],
      faux: [
        { t: "journalctl -u frein", non: "La raison est bien là, au milieu du reste. Une option ne garde que les messages graves." },
        { t: "journalctl", non: "Le journal de tout le monde. Choisis d'abord le service." }
      ],
      indices: [
        "Le journal de systemd a son propre ordre : « journal », puis trois lettres.",
        "Une option choisit le service (« unit »), une autre la gravité (« priority »).",
        "<code>-u</code> et le service, puis <code>-p</code> et le début de « erreur »."
      ],
      reussite: "« Quai inconnu : je ne sais pas où m'arrêter. » Il n'est pas cassé. Il est perdu. Personne ne lui a dit où l'on allait. Solange le comprend très bien.",
      trouve: "<code>journalctl -u service -p err</code> : la cause est là, neuf fois sur dix."
    },
    {
      type: "taper",
      recit: "Dans <code>/etc/frein.conf</code>, deux lignes. <em>quai = inconnu</em>. Et <em>demande = poignée rouge</em>. Tout le monde regarde la poignée. Plus tard. D'abord, le quai. Nous, on connaît son nom.",
      demande: "Dans <strong>/etc/frein.conf</strong>, remplace <strong>inconnu</strong> par <strong>retrouvailles</strong>. Puis <strong>relance</strong> le service.",
      solution: ["sudo sed -i 's/inconnu/retrouvailles/' /etc/frein.conf", "sudo systemctl restart frein"],
      but: { voir: "systemctl is-active frein; cat /etc/frein.conf", donne: "active\nquai = retrouvailles\ndemande = poignee rouge" },
      aussi: [["sudo sed -i 's/inconnu/retrouvailles/' /etc/frein.conf", "sudo systemctl start frein"], ["sudo sed -i.bak 's/inconnu/retrouvailles/g' /etc/frein.conf", "sudo systemctl restart frein"]],
      faux: [
        { t: "sudo systemctl restart frein", non: "Il a relu les mêmes réglages, et il a échoué de la même façon, avec les mêmes mots. Corrige d'abord le fichier." },
        { t: "sed -i 's/inconnu/retrouvailles/' /etc/frein.conf", non: "Les réglages du système sont à root." },
        { t: "sudo sed 's/inconnu/retrouvailles/' /etc/frein.conf", non: "Joli, à l'écran. Mais sans l'option qui écrit, le fichier n'a pas changé." }
      ],
      indices: [
        "Le même geste que pour l'horaire, l'autre jour, dans le couloir. Avec les pouvoirs de root.",
        "Le fichier d'abord : il ne relit ses réglages qu'au démarrage.",
        "Puis le chef d'orchestre, et « redémarrer », en anglais."
      ],
      reussite: "Un déclic. Le bruit d'horloge part, enfin, régulier, léger. Tison l'imite avec la langue. « Il sait où il va, dit Aube. Il fait moins de bruit que nous. »",
      trouve: "On corrige, puis <code>sudo systemctl restart service</code>."
    },
    {
      type: "taper",
      recit: "Et si la machine redémarrait, d'ici lundi ? Un plomb qui saute, une soupe sur le bureau… Mme Louche regarde ailleurs. Au réveil, seul repartirait ce qu'on a <em>prévu</em> de faire repartir.",
      demande: "Fais en sorte que <strong>frein</strong> démarre tout seul à chaque démarrage de la machine.",
      solution: ["sudo systemctl enable frein"],
      but: { voir: "systemctl is-enabled frein; systemctl is-active frein", donne: "enabled\nactive" },
      aussi: [["sudo systemctl enable --now frein"]],
      faux: [
        { t: "sudo systemctl start frein", non: "Il tourne déjà. Ça, c'est pour maintenant. Au prochain démarrage, il serait oublié." },
        { t: "systemctl enable frein", non: "Décider de l'avenir, c'est l'affaire de root." },
        { t: "sudo systemctl disable frein", non: "C'est exactement le contraire : surtout, ne te réveille pas." }
      ],
      indices: [
        "<code>start</code> agit maintenant. Un autre verbe agit sur les prochains démarrages.",
        "« Activer », en anglais.",
        "Les pouvoirs, le chef d'orchestre, ce verbe, et le service."
      ],
      reussite: "Pour aujourd'hui et pour demain. Tu relis le journal, une dernière fois. Une ligne de plus vient de s'écrire. « Prêt. J'attends qu'on demande. » Et tout le monde regarde la poignée rouge."
    }
  ],
  fin: "Elle est là, sous sa vitre, au milieu du couloir. TOUT ABUS SERA PUNI. « Arrêt sur demande, dit M. Composteur. C'était écrit. Il suffisait de demander. » Quarante-sept personnes très polies baissent les yeux. En trente et un ans, aucune n'avait osé.",
  acquis: "S'occuper d'un service : <code>systemctl status</code>, <code>journalctl -u</code>, <code>restart</code>, et <code>enable</code> pour les prochains démarrages.",
  suite: "« Alors on tire, dit Tison. Maintenant ! » Non. Il faut tirer au bon moment, et ça, seul quelqu'un qui est <em>sur le quai</em> peut nous le dire. Un silence. « On pourrait lui écrire », dit Solange. À qui ? « Au chef de gare. »"
};
