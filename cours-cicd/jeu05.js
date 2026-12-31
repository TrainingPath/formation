/* Leçon 5 — « On livre demain », épisode 5 : le commit entré sans branche, une branche courte, quelle façon de faire quand on livre toutes les nuits, ranger après la fusion.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Demain est toujours prêt",
  decor: "demain-trou",
  decorFin: "demain-regles",
  avant: "Au-dessus de l'Atelier habite un voisin que personne n'a jamais croisé. Et depuis la commande du 14 mars, la boîte aux lettres reste vide.",
  debut: "Samedi, minuit moins cinq. On commence à dérouler demain, et l'on s'arrête net. Au milieu de dimanche, il y a un trou. Un vrai, avec du vent dedans. Quelqu'un a commencé quelque chose, et il est allé dîner. On bouche avec un morceau de jeudi. « Des règles, dit Mme Matin. Au mur. Ce soir. »",
  but: "Écrire les règles qui font que demain est toujours prêt.",
  etapes: [
    {
      type: "toucher",
      recit: "« Qui est entré directement sur <code>main</code> ? » demande Mme Matin. Personne ne lève la main. Mais Git dessine tout : un travail passé par une branche fait un petit détour, et revient par un nœud.",
      demande: "Lequel n'a pas fait le détour ?",
      montre: ["*   Fusion de feature/fleurs", "|\\", "| * feat: un marché aux fleurs", "|/", "* un truc, je reviens", "*   Fusion de fix/brouillard", "|\\", "| * fix: le brouillard du matin", "|/", "* chore: dimanche"],
      choix: [
        { t: "« feat: un marché aux fleurs »", non: "Il est sur la voie d'à côté, et il revient par un nœud. C'est comme cela qu'il faut faire." },
        { t: "« un truc, je reviens »", oui: true },
        { t: "« fix: le brouillard du matin »", non: "Un détour, un nœud : celui-là est passé par une branche." }
      ],
      preuve: { lang: "bash", avant: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "jour \"chore: dimanche\" dimanche.txt \"un dimanche\"", "git switch -q -c fix/brouillard; jour \"fix: le brouillard du matin\" brouillard.txt \"moins\"; git switch -q main; git merge -q --no-ff -m \"Fusion de fix/brouillard\" fix/brouillard", "jour \"un truc, je reviens\" dimanche.txt \"un trou\"", "git switch -q -c feature/fleurs; jour \"feat: un marché aux fleurs\" fleurs.txt \"partout\"; git switch -q main; git merge -q --no-ff -m \"Fusion de feature/fleurs\" feature/fleurs"], ecran: ["git log --graph --format=%s"], dans: ["git log --first-parent --no-merges --format=%s | head -n 1"], sortie: "un truc, je reviens" },
      indices: [
        "La colonne de gauche, c'est <code>main</code>.",
        "Cherche une étoile, dans cette colonne, qui ne soit pas une fusion.",
        "Et lis le message. Il a l'air pressé."
      ],
      reussite: "Tison regarde ses pattes. « J'allais revenir », dit-il. Il restait du fromage.",
      trouve: "On n'enregistre jamais directement sur <code>main</code> : tout passe par une branche."
    },
    {
      type: "toucher",
      recit: "Première règle, au feutre : « Demain est TOUJOURS prêt. » Deuxième règle : « Tout changement part d'une branche courte. » M. Hier en a une, justement, dont il est très fier.",
      demande: "Laquelle de ces branches se fusionnera sans douleur ?",
      choix: [
        { t: "<code>feature/le-printemps-entier</code>, ouverte depuis six semaines", non: "Six semaines pendant lesquelles tout le reste a bougé. Il faudra réunir deux mondes." },
        { t: "<code>fix/trou-du-dimanche</code>, ouverte ce soir", oui: true },
        { t: "<code>travail-de-hier</code>, où il y a un peu de tout", non: "Un peu de tout, donc un peu de disputes avec tout le monde." }
      ],
      indices: [
        "Plus une branche vit longtemps, plus elle s'éloigne.",
        "Un seul sujet, et un nom qui le dit.",
        "Quelques heures. Pas une saison."
      ],
      reussite: "« Et mon printemps ? » dit M. Hier. On le découpe : un bourgeon par branche. Il y en a quatre mille. Il est ravi.",
      trouve: "Branches courtes, un seul sujet, un nom clair. Un grand chantier, cela se découpe."
    },
    {
      type: "toucher",
      recit: "M. Hier a retrouvé un vieux règlement. Il y a une branche <code>develop</code>, des branches <code>release</code>, des <code>hotfix</code>. « C'est du solide, dit-il. On s'en servait pour les siècles. »",
      demande: "Pourquoi ne pas le reprendre ici ?",
      choix: [
        { t: "Parce qu'il est faux", non: "Il est très bien, pour qui livre de temps en temps. Un siècle, par exemple." },
        { t: "Parce qu'ici, on livre toutes les nuits", oui: true },
        { t: "Parce qu'il est trop vieux", non: "Ce n'est pas l'âge qui compte. C'est la fréquence." }
      ],
      indices: [
        "Combien de fois par siècle livre-t-on un siècle ?",
        "Et combien de fois par semaine livre-t-on demain ?",
        "Quand on livre souvent, on veut le chemin le plus court."
      ],
      reussite: "Une seule branche qui dure, <code>main</code>, et des petites qu'on jette. M. Hier roule son règlement, et le range entre 1804 et 1805.",
      trouve: "Livrer souvent : <code>main</code>, et des branches courtes. Livrer rarement : Git Flow."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le trou est réparé : ta branche <code>fix/trou-du-dimanche</code> a été relue, et fusionnée dans l'armoire. Chez toi, <code>main</code> n'en sait rien encore. Et ta branche ne sert plus à rien.",
      demande: "En trois commandes : reviens sur <code>main</code> ; rapporte la fusion ; efface la branche, poliment.",
      reponses: ["git switch main\ngit pull\ngit branch -d fix/trou-du-dimanche"],
      faux: [
        { t: "git switch main\ngit branch -d fix/trou-du-dimanche\ngit pull", non: "Il refuse, et il a raison : ton <code>main</code> à toi n'a pas encore reçu la fusion." },
        { t: "git pull\ngit branch -d fix/trou-du-dimanche", non: "On ne scie pas la branche sur laquelle on est assis." },
        { t: "git switch main\ngit pull", non: "Dimanche est réparé. Mais la branche traîne encore, et dans un mois, il y en aura cent." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "git config --global pull.rebase false; git config --global push.autoSetupRemote true", "git init -q --bare -b main armoire", "git clone -q armoire atelier 2> /dev/null; cd atelier; git symbolic-ref HEAD refs/heads/main", "rosee() { local m=\"$1\" f=\"$2\"; shift 2; [ -d ../chez-rosee ] || git clone -q ../armoire ../chez-rosee; (cd ../chez-rosee; git config user.name Rosée; git pull -q; page \"$f\" \"$@\"; photo \"$m\"; git push -q) > /dev/null 2>&1; }", "jour \"chore: dimanche\" dimanche.txt \"un trou\"; git push -q", "git switch -q -c fix/trou-du-dimanche; jour \"fix: le trou du dimanche\" dimanche.txt \"un dimanche entier\"; git push -q -u origin fix/trou-du-dimanche", "(git clone -q ../armoire ../relecture; cd ../relecture; git merge -q --no-ff -m \"Fusion\" origin/fix/trou-du-dimanche; git push -q; git push -q origin --delete fix/trou-du-dimanche) > /dev/null 2>&1", "git fetch -q --prune", "{", "@", "} > /dev/null 2>&1", "cat dimanche.txt", "git branch --format='%(refname:short)'"], sortie: "un dimanche entier\nmain" },
      indices: [
        "D'abord, descendre de la branche. Où va-t-on ?",
        "<code>git pull</code> rapporte ce qui a été fusionné là-bas.",
        "Le petit <em>d</em>, celui qui vérifie avant."
      ],
      reussite: "Un dimanche entier, sans un courant d'air. Il est minuit et quatre minutes. On déroule. De l'autre côté du monde, quelqu'un se retourne dans son lit."
    }
  ],
  fin: "Les règles sont au mur. « Demain est toujours prêt. » « Tout passe par une branche. » « On relit à deux. » « On jette la branche après. » Mme Matin recule, la tasse à la main. Il y a de la place pour une cinquième. Elle hésite, et elle repose le feutre.",
  acquis: "Tu sais tenir une branche courte, la faire entrer dans les règles, et ranger derrière toi.",
  suite: "Il est tard. On ferme les volets à fond, et l'on va dormir. Au-dessus, un réveil sonne. Des pas, très lourds. Quelqu'un descend l'escalier en sifflant. La lumière passe sous la porte de l'atelier, un instant, et s'éloigne. « Encore plus tôt qu'hier », bâille Tison."
};
