/* Leçon 14 — « On livre demain », épisode 14 : vertes séparément et rouges ensemble, un contrôle rebaptisé, pas de passe-droit, remettre sa branche à jour.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Juste cette fois",
  decor: "demain-verrou",
  decorFin: "demain-lampions",
  avant: "La clé de l'aube est au coffre. Et M. Hier garde dans un bocal une minute du mois d'août, qu'il n'a jamais osé ouvrir.",
  debut: "Lundi. Il reste huit jours. Mme Matin n'a pas touché à son café. C'est elle, la directrice. Elle a écrit une fête, toute petite, avec des lampions, et elle veut la glisser elle-même dans le 14 mars. Directement. « Juste cette fois », dit-elle. Elle appuie. Le verrou dit non.",
  but: "Fermer <code>main</code> à clé, pour tout le monde, et comprendre pourquoi.",
  etapes: [
    {
      type: "ecrire",
      recit: "Pour les lampions, une seule règle : la corde en porte trois, pas un de plus. Il y en a déjà deux dans <code>main</code>. Tison et Rosée ont chacun leur branche, et chacun la sienne.",
      demande: "V ou R, dans l'ordre : Tison tout seul ; Rosée toute seule ; <code>main</code>, une fois les deux fusionnés.",
      montre: ["# main : lampion-1, lampion-2", "# la branche de Tison : un de plus", "# la branche de Rosée : un de plus", "", "# l'essai : trois lampions au plus", "test $(ls lampion-* | wc -l) -le 3"],
      reponses: ["VVR"],
      faux: [
        { t: "VVV", non: "Chacun a raison, tout seul. Compte ce qui pend, une fois qu'ils sont là tous les deux." },
        { t: "RRR", non: "Deux lampions, et un de plus : la corde tient. Chacun est vert de son côté." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "page lampion-1 rouge; page lampion-2 vert; photo \"feat: deux lampions\"", "git switch -q -c feature/tison; jour \"feat: le mien\" lampion-tison orange", "git switch -q main; git switch -q -c feature/rosee; jour \"feat: et le mien\" lampion-rosee bleu", "essai() {", "@", "}", "for b in feature/tison feature/rosee; do git switch -q $b; essai && printf V || printf R; done", "git switch -q main; git merge -q feature/tison; git merge -q -m \"les deux\" feature/rosee", "essai && echo V || echo R"], sortie: "VVR" },
      indices: [
        "Combien de lampions, sur la branche de Tison ? Et sur celle de Rosée ?",
        "Aucune des deux ne sait ce que fait l'autre.",
        "Deux, plus un, plus un."
      ],
      reussite: "Deux verts, qui font un rouge. La corde casse, et Tison est dessous. Il fallait essayer Rosée <em>avec</em> Tison, avant de la laisser entrer.",
      trouve: "Avant d'entrer, une branche doit être à jour avec <code>main</code>, puis essayée encore."
    },
    {
      type: "toucher",
      recit: "Le verrou demande trois feux verts : <code>essais</code>, <code>qualite</code>, <code>image</code>. Mlle Virgule trouve « qualité » prétentieux. Elle rebaptise son travail <code>menage</code>. Le lendemain, tout est vert, et plus rien n'entre.",
      demande: "Que s'est-il passé ?",
      choix: [
        { t: "Le ménage a pris plus de temps que la qualité", non: "Quatre secondes, comme avant. Et il est vert." },
        { t: "Le verrou attend toujours un feu qui s'appelle <code>qualite</code>", oui: true },
        { t: "Il faut une deuxième relecture, quand on change un nom", non: "Personne n'a demandé cela. Le verrou compte les feux, et il en manque un." }
      ],
      indices: [
        "Le verrou ne comprend pas ce que font les travaux. Il connaît leurs noms.",
        "Lequel de ces noms n'existe plus ?",
        "Il attendra longtemps."
      ],
      reussite: "Il l'attend comme on attend quelqu'un à la gare, avec un petit panneau. On change le nom sur le panneau. Tout le monde entre.",
      trouve: "Les contrôles exigés portent le nom des travaux. On change les deux ensemble, ou aucun."
    },
    {
      type: "toucher",
      recit: "« Mais je suis la directrice, dit Mme Matin. Et c'est urgent. » Il y a une case, tout en bas des réglages : « Les administrateurs aussi. » Elle est cochée. C'est elle qui l'avait cochée. Elle a la main dessus.",
      demande: "Que lui dire ?",
      choix: [
        { t: "« Décochez-la. On la recochera demain. »", non: "Demain, il y aura une autre urgence. C'est toujours ce soir-là qu'on livre deux midis." },
        { t: "« Faites une proposition. Je la relis tout de suite. Dix minutes. »", oui: true },
        { t: "« Vous n'avez pas le droit. »", non: "Elle le sait. C'est elle qui l'a écrit. Ce qu'il lui faut, c'est un chemin." }
      ],
      indices: [
        "Une règle qu'on peut contourner n'est pas une règle.",
        "Mais une vraie urgence a droit à un chemin rapide.",
        "Le même chemin que les autres. En plus vite."
      ],
      reussite: "Elle retire sa main. « Dix minutes, dit-elle. Bon. » Tu relis les lampions. Il y a une faute à « guirlande ». Elle sourit pour la première fois depuis mardi.",
      trouve: "Le verrou vaut pour tout le monde, les chefs aussi. L'urgence passe par le même chemin, en plus vite."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière chose : pendant ces dix minutes, <code>main</code> a avancé. Ta branche <code>feature/fete</code>, déjà poussée, est en retard. Il faut la reposer sur la pointe de <code>origin/main</code>, puis la renvoyer. En force, donc, mais une force qui regarde avant.",
      demande: "En trois commandes : va chercher les nouvelles ; rejoue ta branche ; renvoie-la, prudemment.",
      reponses: ["git fetch\ngit rebase origin/main\ngit push --force-with-lease", "git fetch origin\ngit rebase origin/main\ngit push --force-with-lease"],
      faux: [
        { t: "git fetch\ngit rebase origin/main\ngit push", non: "L'armoire claque : ce ne sont plus les mêmes commits. Il faut insister, mais poliment." },
        { t: "git rebase main\ngit push --force-with-lease", non: "Ton <code>main</code> à toi date de ce matin. Celui qui a avancé est dans l'armoire." },
        { t: "git fetch\ngit push --force-with-lease", non: "Tu as les nouvelles. Ta branche, elle, part toujours du même vieux point." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "git config --global pull.rebase false; git config --global push.autoSetupRemote true", "git init -q --bare -b main armoire", "git clone -q armoire atelier 2> /dev/null; cd atelier; git symbolic-ref HEAD refs/heads/main", "rosee() { local m=\"$1\" f=\"$2\"; shift 2; [ -d ../chez-rosee ] || git clone -q ../armoire ../chez-rosee; (cd ../chez-rosee; git config user.name Rosée; git pull -q; page \"$f\" \"$@\"; photo \"$m\"; git push -q) > /dev/null 2>&1; }", "jour \"chore: mars\" mars.txt \"le 14\"; git push -q", "git switch -q -c feature/fete; jour \"feat: une petite fête\" fete.txt \"des lampions\"; git push -q -u origin feature/fete", "rosee \"feat: du vent\" vent.txt \"un peu\"", "{", "@", "} > /dev/null 2>&1", "git log origin/feature/fete --format=%s"], sortie: "feat: une petite fête\nfeat: du vent\nchore: mars" },
      indices: [
        "Trois verbes : <code>fetch</code>, <code>rebase</code>, <code>push</code>.",
        "On rejoue sur ce qui est dans l'armoire : <code>origin/main</code>.",
        "La force prudente : <code>--force-with-lease</code>."
      ],
      reussite: "À jour, relue, et trois feux verts. La porte s'ouvre toute seule. Cela a pris onze minutes. Mme Matin plie la feuille en deux, et va la mettre elle-même dans la boîte."
    }
  ],
  fin: "« Cette fois, dit-elle, il ne pourra pas refuser. Tout est vert. » Elle attend sur le palier, assise dans l'escalier, avec sa tasse. Elle s'endort contre le mur. Il est tiède. Au matin, quelqu'un lui a mis un manteau sur les épaules. Il est jaune, et beaucoup trop grand.",
  acquis: "Tu sais verrouiller <code>main</code>, et entrer quand même, par la bonne porte.",
  suite: "Sur la feuille, à l'encre jaune : « C'est très joli. Vraiment. Mais non. Gardez vos lampions pour le soir. Le matin, vous n'en aurez plus besoin. » M. Hier s'assied. « Plus besoin », répète-t-il, d'une voix blanche. Personne n'ose regarder personne."
};
