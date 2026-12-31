/* Leçon 28 — « Un train peut en cacher un autre », épisode 28 : apt update, show, install, dpkg -L, purge.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Dépend de : patience",
  decor: "train-paquet",
  decorFin: "train-douceur",
  avant: "On s'est arrêtés trois cents mètres trop loin, puis quatre cents mètres trop tôt. Il manque la douceur : le frein, qui n'a jamais été installé.",
  debut: "Jeudi soir. Il reste quatre nuits. « On installe, et voilà ! » dit Tison. Il a déjà mis un petit tablier. La machine répond : <em>impossible de trouver le paquet frein</em>. Son catalogue date de 1997. Pour elle, il n'y a rien de neuf au monde depuis la naissance d'Aube.",
  but: "Installer le frein, pour de bon.",
  monde: { machine: "vagabonde", heure: "2028-06-22 21:30",
    paquets: {
      "arret-brutal": { v: "1.0", dit: "arrete tout, d'un coup", pose: true, fichiers: { "/etc/arret-brutal.conf": "tasses = tant pis", "/usr/bin/arret-brutal": ["#!/bin/bash", "echo \"CRAC.\""] } },
      frein: { v: "3.07", dit: "arrete un train, en douceur", cache: true, depend: ["patience", "tact"], fichiers: { "/etc/frein.conf": ["quai = inconnu", "demande = poignee rouge"], "/usr/bin/frein": ["#!/bin/bash", "echo \"Tout doux.\""] } },
      patience: { v: "31.0", dit: "attend, sans se plaindre", pose: true },
      tact: { v: "2.1", dit: "sait comment dire les choses", cache: true, fichiers: { "/usr/share/tact": "chut" } } } },
  etapes: [
    {
      type: "taper",
      recit: "Un catalogue périmé, cela se rafraîchit. La ligne passe par le quai : à 3 h 07, pendant dix secondes, on capte. Mais il en reste un peu dans les fils. Assez pour une page.",
      demande: "Rafraîchis la <strong>liste</strong> des paquets disponibles.",
      solution: ["sudo apt update"],
      but: { voir: "apt show frein | grep Version", donne: "Version: 3.07" },
      faux: [
        { t: "apt update", non: "Le catalogue est à root. Emprunte ses pouvoirs." },
        { t: "sudo apt upgrade", non: "Celui-là installe les nouvelles versions de ce qu'on a déjà. Il ne regarde pas s'il y a du neuf : il faut d'abord le catalogue." },
        { t: "sudo apt install frein", non: "« Paquet introuvable. » Dans un catalogue de 1997, c'est normal." }
      ],
      indices: [
        "Le gestionnaire de paquets a trois lettres.",
        "« Mettre à jour » le catalogue : « up », et « date ».",
        "Avec les pouvoirs de root, devant."
      ],
      reussite: "La page arrive, ligne à ligne. Trente et un ans de nouveautés. Tison lit par-dessus : « Ils ont inventé un moulin à poivre électrique ! » On lui demande de se concentrer.",
      trouve: "<code>sudo apt update</code> : le catalogue. <code>upgrade</code> : les logiciels."
    },
    {
      type: "taper",
      recit: "Avant d'installer, on se renseigne. M. Composteur l'exige, et pour une fois, tout le monde est de son avis. Qui sait ce que ce frein réclame, pour fonctionner ?",
      demande: "Affiche la <strong>fiche</strong> du paquet <strong>frein</strong>.",
      solution: ["apt show frein"],
      but: { vu: ["Version: 3.07", "Depends: patience, tact"] },
      faux: [
        { t: "apt search frein", non: "Il existe, il est bien là. Mais on voudrait sa fiche, avec ce dont il dépend." },
        { t: "man frein", non: "Le manuel dit comment s'en servir. La fiche du paquet dit ce qu'il réclame pour s'installer." }
      ],
      indices: [
        "Se renseigner ne demande aucun pouvoir.",
        "« Montre-moi », en anglais.",
        "Le gestionnaire, ce mot, et le nom du paquet."
      ],
      reussite: "« Dépend de : patience, tact. » Un silence. Mme Louche regarde Solange, Solange regarde la mariée, la mariée regarde quarante-sept valises. « La patience, dit M. Ponce, je crois que nous l'avons. »",
      trouve: "<code>apt show paquet</code> : sa version, et ce dont il dépend."
    },
    {
      type: "taper",
      recit: "Les dépendances, la machine s'en occupe. C'est tout l'intérêt : elle va chercher ce qui manque, dans le bon ordre, sans rien oublier. Malle voudrait bien que les valises en fassent autant.",
      demande: "Installe <strong>frein</strong>.",
      solution: ["sudo apt install frein"],
      but: { voir: "which frein", donne: "/usr/bin/frein" },
      faux: [
        { t: "apt install frein", non: "Installer, c'est écrire chez root. Il te faut ses pouvoirs." },
        { t: "sudo apt install freins", non: "Un seul. Le paquet s'appelle <code>frein</code>, au singulier." }
      ],
      indices: [
        "Le même gestionnaire, avec le verbe qui convient.",
        "« Installer », en anglais, sans son <code>er</code>.",
        "Les pouvoirs, le gestionnaire, le verbe, le paquet."
      ],
      reussite: "« Nouveaux paquets : frein, tact. » Rien d'autre. Pour la patience, la machine n'a rien eu à faire : elle était déjà installée. Version 31. Quelqu'un rit, dans le couloir. Puis tout le monde.",
      trouve: "<code>sudo apt install</code> installe aussi les dépendances manquantes."
    },
    {
      type: "taper",
      recit: "Il en reste un à enlever. <code>arret-brutal</code>, version 1.0 : c'est lui, le soir du mur. C'est lui, les onze tasses. On n'en veut plus. Ni de ses réglages, au cas où il repousserait.",
      demande: "Désinstalle <strong>arret-brutal</strong>, <strong>avec sa configuration</strong>.",
      solution: ["sudo apt purge arret-brutal"],
      but: { voir: "ls /etc/arret-brutal.conf /usr/bin/arret-brutal 2> /dev/null; echo fini", donne: "fini" },
      faux: [
        { t: "sudo apt remove arret-brutal", non: "Il est parti, mais son fichier de réglages est resté dans <code>/etc</code> : « tasses = tant pis ». Un autre verbe emporte tout. Tu peux le lancer maintenant." },
        { t: "sudo rm /usr/bin/arret-brutal", non: "Tu arraches le programme, et la machine croit toujours l'avoir. Laisse faire celui qui l'a installé. Repars du début." }
      ],
      indices: [
        "Un verbe retire le paquet et garde ses réglages. Un autre ne garde rien.",
        "C'est un mot qu'on emploie aussi pour les radiateurs.",
        "Les pouvoirs, le gestionnaire, « purger » en anglais, et le paquet."
      ],
      reussite: "Plus de « tant pis ». Solange pousse sa tasse au milieu de la table, loin du bord, puis la remet au bord. Elle a confiance. Dehors, l'air est plus tiède. On dirait que quelqu'un ronronne."
    }
  ],
  fin: "3 h 07. On n'a rien tenté, ce soir : on a seulement posé le frein, pour voir. Le quai arrive… et il arrive lentement. On a le temps de lire les visages. Edmond a des cheveux blancs. La mariée pose sa main sur la vitre, et la suit, tout le long du couloir, jusqu'au bout.",
  acquis: "Installer proprement : <code>apt update</code>, <code>apt show</code>, <code>apt install</code>, et <code>apt purge</code> pour ne rien laisser.",
  suite: "Il a freiné, un peu, tout seul. Puis il s'est éteint. Le lendemain, plus rien. « Il n'est pas cassé, dit Aube, l'oreille contre le plancher. Il attend quelque chose. » Quoi ? Il doit bien l'avoir dit à quelqu'un. La machine note tout."
};
