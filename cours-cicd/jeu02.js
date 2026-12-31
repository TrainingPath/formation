/* Leçon 2 — « On livre demain », épisode 2 : une branche ne copie rien, pourquoi -d refuse, jeter un brouillon.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Deux lunes, pour voir",
  decor: "demain-lunes",
  decorFin: "demain-carnet",
  avant: "Un atelier, derrière l'horizon, où l'on fabrique demain. Et une commande, pour le mardi 14 mars, avec un seul mot : « Rien. »",
  debut: "Mercredi soir. Rosée a sept ans. Son travail, c'est de poser la rosée, goutte à goutte, avec une pipette. Ce soir, elle a une idée. « Et s'il y avait deux lunes ? » Mlle Virgule, qui redresse les étoiles à la règle, lâche sa règle. « On ne touche pas à demain ! — Pas à demain, dis-tu. À côté. »",
  but: "Essayer n'importe quoi, sans que demain le sache.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Mais il va falloir tout recopier ! gémit M. Hier. La mer, les fourmis, tout ! » Vous ouvrez trois branches, d'un coup. Une pour les lunes, une pour la neige bleue, une que Tison garde pour lui.",
      demande: "Combien de commits y a-t-il de plus ?",
      montre: ["git branch essai/deux-lunes", "git branch essai/neige-bleue", "git branch essai/chut"],
      reponses: ["0"],
      faux: [
        { t: "3", non: "Trois branches, oui. Mais une branche, ce n'est qu'un nom, posé sur un commit qui était déjà là." },
        { t: "1", non: "Rien n'a été enregistré. On a seulement collé des étiquettes." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "jour \"chore: un jour ordinaire\" mer.txt \"salée\"", "jour \"feat: des fourmis\" fourmis.txt \"beaucoup\"", "avant=$(git rev-list --all --count)", "@", "echo $(($(git rev-list --all --count) - avant))"] },
      indices: [
        "Qu'est-ce qu'une branche, exactement ?",
        "Une étiquette. Sur quoi est-elle collée ?",
        "Est-ce qu'on fabrique quelque chose, quand on colle une étiquette ?"
      ],
      reussite: "Cela a pris le temps d'un clignement. Rien n'a été recopié, ni la mer, ni les fourmis. M. Hier vérifie quand même les fourmis.",
      trouve: "Une branche n'est qu'un nom, posé sur un commit. La créer ne copie rien."
    },
    {
      type: "toucher",
      recit: "Rosée a posé sa deuxième lune, et l'a enregistrée. Puis on revient sur <code>main</code>, et Mlle Virgule, qui aime l'ordre, veut tout de suite effacer la branche. Git refuse.",
      demande: "Pourquoi ?",
      montre: ["git switch -c essai/lune-verte", "echo \"une lune verte\" > lune2.txt", "git add . && git commit -m \"feat: une lune verte\"", "git switch main", "", "git branch -d essai/lune-verte"],
      choix: [
        { t: "Parce qu'on n'efface pas une branche depuis une autre", non: "C'est même la seule façon : on ne scie pas la branche sur laquelle on est assis." },
        { t: "Parce qu'il y a là un travail qui n'existe nulle part ailleurs", oui: true },
        { t: "Parce que <code>main</code> a la même lune", non: "Regarde le ciel de <code>main</code> : il n'y en a qu'une, et elle est blanche." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "jour \"chore: un jour ordinaire\" lune.txt \"blanche\"", "{", "@", "} > /dev/null 2>&1 || true", "git branch --format='%(refname:short)' --list 'essai/*'", "git log main..essai/lune-verte --format=%s"], sortie: "essai/lune-verte\nfeat: une lune verte" },
      indices: [
        "Ce petit <em>d</em> est prudent.",
        "Que perdrait-on, si l'étiquette disparaissait ?",
        "Le commit de Rosée est-il arrivé dans <code>main</code> ?"
      ],
      reussite: "« Vous voyez, dit Rosée. Il est gentil, Git. Il a demandé. » Et elle remet une goutte sur une feuille d'essai, qui n'en demandait pas tant.",
      trouve: "<code>-d</code> refuse d'effacer un travail qui n'a pas été fusionné. <code>-D</code>, lui, ne demande rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On a vu les deux lunes. C'est très beau. Mais la mer ne sait plus laquelle suivre : elle monte à gauche et descend à droite. L'essai est raté. Tu es encore dessus, sur <code>essai/deux-lunes</code>.",
      demande: "En deux commandes : reviens sur <code>main</code> ; puis jette cette branche, même si rien n'en a été gardé.",
      reponses: ["git switch main\ngit branch -D essai/deux-lunes", "git checkout main\ngit branch -D essai/deux-lunes", "git switch main\ngit branch -d --force essai/deux-lunes"],
      faux: [
        { t: "git switch main\ngit branch -d essai/deux-lunes", non: "Il refuse encore, par prudence. Il existe une lettre qui répond d'avance." },
        { t: "git branch -D essai/deux-lunes\ngit switch main", non: "On ne scie pas la branche sur laquelle on est assis." },
        { t: "git switch main\ngit merge essai/deux-lunes", non: "Et voilà deux lunes demain, et la mer dans les salons." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "jour \"chore: un jour ordinaire\" lune.txt \"blanche\"", "git switch -q -c essai/deux-lunes; jour \"feat: une deuxième lune\" lune2.txt \"blanche aussi\"", "{", "@", "} > /dev/null 2>&1", "git branch --format='%(refname:short)'", "ls"], sortie: "main\nlune.txt" },
      indices: [
        "D'abord, on descend de la branche.",
        "<code>git branch</code>, une option, et le nom.",
        "La même lettre que tout à l'heure, mais qui ne discute pas."
      ],
      reussite: "Plus de deuxième lune. Demain n'en a jamais rien su. « C'était bien, quand même », dit Rosée. Elle garde la sienne dans sa poche. C'est une bille."
    }
  ],
  fin: "« Pour le 14, dit Mme Matin, faisons pareil. Une branche. Chacun y met ce qu'il veut, et l'on verra. » Le vent, les marées, l'heure du pain, un marché. Tison y met trois coqs. « Et le soleil ? demandes-tu. Qui s'occupe du soleil ? »",
  acquis: "Tu sais travailler à côté de demain, et jeter ce qui n'a pas marché.",
  suite: "Tout le monde te regarde. « Personne, dit Mlle Virgule. Le soleil, on ne le fait pas. — Alors il vient d'où ? — Il vient. » Elle ouvre le registre, celui de tous les jours, depuis le premier. Elle cherche. « Tiens, dit-elle. Il n'a jamais été sur la liste. »"
};
