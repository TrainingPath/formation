/* Leçon 7 — « On livre demain », épisode 7 : amend remplace, rebase rejoue par-dessus, quelle branche on peut réécrire, le tiroir.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Vingt-trois heures",
  decor: "demain-jonquilles",
  decorFin: "demain-horloge",
  avant: "Le Relecteur a encore refusé le 14 mars. Et il a posé une question : « Vous êtes combien ? » Vous avez répondu : « Soixante-six. »",
  debut: "Lundi soir. Demain est prêt depuis hier : un 1er mars superbe, avec les premières jonquilles. Il ne reste qu'à ranger. « Une histoire, dit Mme Matin, quelqu'un la relira. Autant qu'elle soit propre. » Pour une fois, on a le temps. On fait du thé. Rosée compte sur ses doigts, et recommence.",
  but: "Ranger son histoire avant de la montrer, et mettre un travail de côté.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Il y a trois commits sur ta branche. Tu viens de faire le dernier, et tu vois une jonquille, oubliée par terre. Tu la ramasses, et tu corriges le commit que tu viens de faire.",
      demande: "Combien de commits y a-t-il, maintenant ?",
      montre: ["git log --oneline | wc -l", "# 3", "", "git add jonquille.txt", "git commit --amend --no-edit"],
      reponses: ["3"],
      faux: [
        { t: "4", non: "Il n'en ajoute pas un : il refait le dernier, avec la jonquille dedans." },
        { t: "2", non: "Le dernier a disparu, oui. Mais un autre a pris sa place aussitôt." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "jour \"chore: mars\" mars.txt \"le 1er\"; jour \"feat: un peu de vent\" vent.txt \"doux\"; jour \"feat: des jonquilles\" jonquilles.txt \"cent\"; page jonquille.txt \"la dernière\"", "{", "@", "} > /dev/null", "git log --oneline | wc -l"] },
      indices: [
        "« Amender », c'est corriger. Pas ajouter.",
        "Le dernier commit est remplacé par un autre.",
        "Un de moins, un de plus."
      ],
      reussite: "Personne ne saura qu'il en manquait une. Sauf la jonquille.",
      trouve: "<code>--amend</code> remplace le dernier commit par un nouveau, complété."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Pendant que tu travaillais, <code>main</code> a avancé : Rosée y a mis une abeille, une seule. Tu voudrais que ta branche parte de là, comme si tu avais commencé ce soir.",
      demande: "Range les trois messages, du plus récent au plus ancien, un par ligne.",
      montre: ["# main       : « mars », puis « une abeille »", "# ta branche : « mars », puis « des jonquilles »", "", "git rebase main", "git log --format=%s"],
      reponses: ["des jonquilles\nune abeille\nmars"],
      faux: [
        { t: "une abeille\ndes jonquilles\nmars", non: "Ce sont tes commits qu'on rejoue, un par un. Et on les rejoue par-dessus les siens." },
        { t: "des jonquilles\nmars", non: "Il manque quelqu'un. Elle bourdonne." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "jour \"mars\" mars.txt \"le 1er\"", "git switch -q -c feature/jonquilles; jour \"des jonquilles\" jonquilles.txt \"cent\"", "git switch -q main; jour \"une abeille\" abeille.txt \"une\"; git switch -q feature/jonquilles", "{", "@", "} 2> /dev/null | grep -v \"^Rebasing\\|^Successfully\""] },
      indices: [
        "<em>Rebaser</em>, c'est changer de point de départ.",
        "Le nouveau point de départ, c'est le bout de <code>main</code>.",
        "Tes jonquilles sont reposées tout en haut."
      ],
      reussite: "Une ligne bien droite. Une abeille, et puis des jonquilles : elle avait bien fait d'arriver la première.",
      trouve: "<code>git rebase main</code> rejoue mes commits sur la pointe de <code>main</code>. L'histoire devient une ligne."
    },
    {
      type: "toucher",
      recit: "Mais ces commits rejoués sont de nouveaux commits. Si quelqu'un d'autre avait les anciens, son histoire et la tienne ne se ressemblent plus. Mme Matin a une règle là-dessus. Une règle d'or, dit-elle.",
      demande: "Laquelle de ces branches a-t-on le droit de réécrire ?",
      choix: [
        { t: "<code>main</code>, un soir où personne ne regarde", non: "Tout le monde a une copie de <code>main</code>. Tout le monde." },
        { t: "<code>feature/jonquilles</code>, où l'on est seul à travailler", oui: true },
        { t: "<code>feature/mer</code>, que trois personnes ont chez elles", non: "Trois personnes, trois anciennes mers. Demain matin, aucune marée ne tombera juste." }
      ],
      indices: [
        "Qui possède les anciens commits ?",
        "Si c'est toi, et toi seulement, cela ne gêne personne.",
        "Ta branche, avant qu'on la partage."
      ],
      reussite: "« On ne change pas le passé des autres », dit Mme Matin. M. Hier applaudit, tout seul, assez longtemps.",
      trouve: "La règle d'or : on ne réécrit jamais des commits que d'autres ont déjà."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Au fait, dit Rosée, demain, c'est quoi ? — Le 1er mars. — Non. J'ai compté. Demain, c'est le 29 février. » Une tasse tombe. Tu as des jonquilles plein les bras, à moitié plantées, sur <code>feature/jonquilles</code>. Rien n'est enregistré.",
      demande: "En deux commandes : range tout dans le tiroir ; puis passe sur <code>main</code>.",
      reponses: ["git stash\ngit switch main", "git stash push\ngit switch main", "git stash\ngit checkout main"],
      faux: [
        { t: "git switch main", non: "Git refuse : ce serait marcher sur les jonquilles." },
        { t: "git restore .\ngit switch main", non: "On passe, oui. Et les jonquilles sont perdues." },
        { t: "git stash\ngit stash pop\ngit switch main", non: "Tu as ouvert le tiroir, puis tu l'as vidé. Te voilà encore les bras pleins." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "jour \"chore: mars\" mars.txt \"le 1er\" \"rien\"", "git switch -q -c feature/jonquilles; jour \"feat: des jonquilles\" mars.txt \"le 1er\" \"des jonquilles\"; page mars.txt \"le 1er\" \"des jonquilles, à moitié\"", "{", "@", "} > /dev/null 2>&1", "git branch --show-current", "git status --short", "echo \"tiroirs : $(git stash list | wc -l)\""], sortie: "main\ntiroirs : 1" },
      indices: [
        "Le tiroir, en anglais : <em>stash</em>.",
        "Tout ce qui n'est pas enregistré y va, d'un seul geste.",
        "Et puis on change de branche, les mains libres."
      ],
      reussite: "Les jonquilles sont dans le tiroir. Tes mains sont vides. Tu es sur <code>main</code>. Et demain n'existe pas."
    }
  ],
  fin: "Mme Matin lève les yeux vers l'horloge. Vingt-trois heures. « Il y avait bien une commande, dit M. Hier, tout petit. Elle est arrivée il y a trois semaines. Un 29 février. J'ai cru que c'était une farce. Je l'ai rangée avec les jours usés. »",
  acquis: "Tu sais ranger ton histoire, sans toucher à celle des autres, et mettre un travail à l'abri.",
  suite: "Une heure, pour un jour entier. Personne ne bouge. Et puis, lentement, tout le monde se tourne vers les étagères de M. Hier. Des milliers de jours usés, roulés, étiquetés. « Non, dit M. Hier. — Si, dit Mme Matin. — Pas mon mois de juillet ! » dit M. Hier."
};
