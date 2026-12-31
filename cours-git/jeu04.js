/* Leçon 4 — « Un dragon au brouillon », épisode 4 : git status, git diff, et ce qui est déjà choisi.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un dragon au brouillon",
  titre: "Ce que la nuit a corrigé",
  decor: "moulin-matin",
  avant: "Brouillon a ses deux ailes et sa queue, photographiées dans le carnet. Mais ce matin, sa page n'est pas tout à fait comme Rature l'avait laissée. Il reste sept jours.",
  debut: "Rature accuse d'abord le vent. Puis Tison. Puis le vent encore. « J'ai peut-être rêvé », dit-elle. Le carnet, lui, ne rêve pas. Il compare. On peut lui demander à tout moment où l'on en est, et il ne se fâche jamais, même la dixième fois.",
  but: "Découvre ce qui a changé pendant la nuit.",
  etapes: [
    {
      type: "toucher",
      recit: "Le carnet a trois tiroirs : ce qui est prêt pour la prochaine photo, ce qui a changé sans avoir été choisi, et ce qu'il n'a jamais vu. Rature tape <code>git status</code>.",
      demande: "Si l'on prend la photo maintenant, qu'y aura-t-il de nouveau dessus ?",
      montre: ["On branch master", "Changes to be committed:", "        modified:   conseils.txt", "", "Changes not staged for commit:", "        modified:   dragon.txt", "", "Untracked files:", "        plume.txt"],
      choix: [
        { t: "Les trois fichiers", non: "Trois tiroirs, trois réponses différentes. Un seul est prêt." },
        { t: "<code>conseils.txt</code>, et rien d'autre", oui: true },
        { t: "<code>dragon.txt</code> : c'est lui qui a changé", non: "Il a changé, oui. Mais personne ne l'a choisi." }
      ],
      preuve: { lang: "bash", avant: ["carnet", "page dragon.txt \"ailes : 2\" \"courage : un peu\"", "page conseils.txt \"ne pas plier\"", "photo \"Le dragon et les conseils\"", "page conseils.txt \"ne pas plier\" \"ne pas mouiller\"", "git add conseils.txt", "page dragon.txt \"ailes : 2\" \"courage : beaucoup\"", "page plume.txt \"encre : bleue\""], ecran: ["git status"], dans: ["git diff --staged --name-only"], sortie: "conseils.txt" },
      indices: [
        "<em>To be committed</em> : ce qui partira.",
        "<em>Not staged</em> : changé, mais pas choisi.",
        "<em>Untracked</em> : jamais ajouté."
      ],
      reussite: "« Mais… je n'ai pas touché à <code>dragon.txt</code>, hier soir », dit Rature. Tison lève aussitôt les deux pattes. Elles sont propres.",
      trouve: "Trois états : choisi, modifié mais pas choisi, jamais suivi."
    },
    {
      type: "toucher",
      recit: "Quelqu'un a donc écrit sur la page de Brouillon. <code>git diff</code> montre ce qui a bougé, ligne par ligne.",
      demande: "Qu'a-t-on corrigé, cette nuit ?",
      montre: ["@@ -1,4 +1,4 @@", " ailes : 2", " queue : 1", "-courage : un peu", "-peur : du vide", "+courage : beaucoup", "+peur : de rien"],
      choix: [
        { t: "On a ajouté deux ailes et une queue", non: "Ces lignes n'ont aucun signe devant : elles n'ont pas bougé." },
        { t: "On a retiré à Brouillon tout son courage", non: "Le <code>-</code> montre l'ancienne ligne. Cherche le <code>+</code> qui la remplace." },
        { t: "Beaucoup de courage, et plus peur de rien", oui: true }
      ],
      preuve: { lang: "bash", avant: ["carnet", "page dragon.txt \"ailes : 2\" \"queue : 1\" \"courage : un peu\" \"peur : du vide\"", "photo \"Le dragon\"", "page dragon.txt \"ailes : 2\" \"queue : 1\" \"courage : beaucoup\" \"peur : de rien\""], ecran: ["git diff | tail -n +5"] },
      indices: [
        "Un <code>-</code> : la ligne d'avant.",
        "Un <code>+</code> : celle d'après.",
        "Rien devant : la ligne n'a pas changé."
      ],
      reussite: "Vous vous tournez vers Brouillon. Il est debout sur l'encrier, les pattes sur les hanches. « Quoi ? » dit-il d'une voix grave. Et il tombe dans l'encrier.",
      trouve: "<code>-</code> : l'ancienne ligne. <code>+</code> : la nouvelle."
    },
    {
      type: "toucher", code: true,
      recit: "Rature choisit la page, puis redemande les différences. Rien ne s'affiche. « Ça a disparu ! » Non : c'est déjà choisi, et c'est ailleurs qu'il faut regarder.",
      demande: "Comment relire ce qui partira vraiment ?",
      montre: ["git add dragon.txt", "@"],
      choix: [
        { t: "git diff", non: "Tout seul, il ne montre que ce qui n'est <em>pas</em> encore choisi." },
        { t: "git diff --staged", oui: true },
        { t: "git status", non: "Il dit quels fichiers, pas quelles lignes." },
        { t: "git add --staged", non: "On ne veut plus rien ajouter. On veut relire." }
      ],
      preuve: { lang: "bash", sortie: "+courage : beaucoup", dans: ["carnet", "page dragon.txt \"courage : un peu\"", "photo \"Le dragon\"", "page dragon.txt \"courage : beaucoup\"", "{", "@", "} | grep '^+[^+]'"] },
      indices: [
        "C'est la même commande, avec un mot de plus.",
        "Ce mot veut dire « en scène ».",
        "Il se met derrière deux tirets."
      ],
      reussite: "Les lignes réapparaissent. Relire avant de photographier : dix secondes, et une bêtise de moins dans l'histoire.",
      trouve: "L'option <code>--staged</code> montre ce qui est déjà choisi."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Rature referme tout, et ne dit rien à personne. Le lendemain, elle se lève avant le jour. La page est encore tiède. On y a remis la plume. Rien n'est choisi.",
      demande: "Demande au carnet, ligne par ligne, ce qui a changé et n'a pas été choisi.",
      reponses: ["git diff", "git diff dragon.txt"],
      faux: [
        { t: "git status", non: "Il te dira que la page a changé. Tu veux savoir <em>quelles lignes</em>." },
        { t: "git diff --staged", non: "Rien n'est choisi : il n'aurait rien à te montrer." },
        { t: "git add dragon.txt", non: "Doucement. On regarde d'abord, on choisit ensuite." }
      ],
      preuve: { lang: "bash", affiche: true, sortie: "-vrai : pas encore\n+vrai : oui", dans: ["carnet", "page dragon.txt \"ailes : 2\" \"vrai : pas encore\"", "photo \"Le dragon\"", "page dragon.txt \"ailes : 2\" \"vrai : oui\"", "{", "@", "} | grep '^[-+][^-+]'"] },
      indices: [
        "Le mot anglais pour « différence », en court.",
        "Sans aucune option.",
        "Quatre lettres, après <code>git</code>."
      ],
      reussite: "Rature repose sa plume. Quelqu'un vient la nuit. Et cette personne ne vole rien, n'abîme rien. Elle corrige."
    }
  ],
  fin: "Sur le bureau, entre deux taches, une trace de patte. Toute petite, trois doigts, bien nette. Rature la montre à Tison. Il y pose la sienne, avec espoir : il aimerait beaucoup que ce soit lui. Elle est trois fois trop grande.",
  acquis: "Tu sais où en est ton projet, et ce qui a changé, ligne par ligne.",
  suite: "Le carnet ne dit pas seulement ce qui change. Il dit aussi qui, et quand. Toutes les photos y sont, de la dernière à la première. Et l'on peut faire mieux que les regarder. On peut y aller."
};
