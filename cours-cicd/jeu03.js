/* Leçon 3 — « On livre demain », épisode 3 : lire un conflit, une fusion sans nouveau commit, les marqueurs oubliés, déclarer un conflit résolu.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Soleil ou pluie",
  decor: "demain-dispute",
  decorFin: "demain-barre",
  avant: "La commande du 14 mars ne contient qu'un mot, « Rien ». Alors on la remplit, sur une branche. Et personne, ici, ne s'est jamais occupé du soleil.",
  debut: "Jeudi soir. On ne s'entend plus. Mlle Virgule veut du beau temps le 14, toute la journée : « C'est plus net. » M. Hier veut de la pluie : « C'est plus vrai. » Ils ont travaillé chacun de leur côté, sur la même ligne du même fichier. Ce soir, il faut réunir les deux. Les Secondes se bouchent les oreilles, soixante fois.",
  but: "Réunir deux travaux, et trancher quand ils se contredisent.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "D'abord, un cas facile : le marché de Tison. Pendant qu'il y travaillait, sur sa branche, <code>main</code> n'a pas bougé d'un pouce. Il a fait deux commits. On fusionne.",
      demande: "Combien de commits la fusion crée-t-elle, en plus des siens ?",
      montre: ["git switch main", "git merge feature/marche", "# Fast-forward"],
      reponses: ["0"],
      faux: [
        { t: "1", non: "Ce serait le cas si <code>main</code> avait avancé aussi : il faudrait un nœud, pour attacher les deux histoires. Ici, il n'y en a qu'une." },
        { t: "2", non: "Ces deux-là, Tison les avait déjà faits. On demande ce que la fusion ajoute." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "jour \"chore: le 14 mars\" 14-mars.txt \"rien\"", "git switch -q -c feature/marche; jour \"feat: un marché\" marche.txt \"sur la place\"; jour \"feat: trois coqs au marché\" coqs.txt \"trois\"", "avant=$(git rev-list --all --count)", "{", "@", "} > /dev/null 2>&1", "echo $(($(git rev-list --all --count) - avant))"] },
      indices: [
        "Git a répondu : « avance rapide ».",
        "Il a seulement fait glisser une étiquette.",
        "Est-ce qu'on fabrique quelque chose, en faisant glisser une étiquette ?"
      ],
      reussite: "L'étiquette <code>main</code> a glissé de deux crans, et c'est tout. Tison trouve que c'est bien de la chance de travailler quand personne ne travaille.",
      trouve: "<em>Fast-forward</em> : <code>main</code> n'avait pas bougé, son étiquette glisse. Aucun nouveau commit."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Maintenant, le ciel. Mlle Virgule a déjà tout mis dans <code>main</code>. On y amène la branche de M. Hier. Git s'arrête. Il ne choisit pas. Il montre les deux.",
      demande: "Qu'avait écrit M. Hier ?",
      montre: ["# 14-mars.txt", "<<<<<<< HEAD", "midi : grand beau", "=======", "midi : une petite pluie fine", ">>>>>>> feature/pluie"],
      reponses: ["midi : une petite pluie fine"],
      faux: [
        { t: "midi : grand beau", non: "Ça, c'est <code>HEAD</code> : l'endroit où l'on est. On est sur <code>main</code>, chez Mlle Virgule." },
        { t: "feature/pluie", non: "C'est le nom de sa branche. Ce qu'il a écrit est juste au-dessus." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "jour \"chore: le 14 mars\" 14-mars.txt \"midi : rien\"", "git switch -q -c feature/pluie; jour \"feat: de la pluie\" 14-mars.txt \"midi : une petite pluie fine\"", "git switch -q main; jour \"feat: du beau temps\" 14-mars.txt \"midi : grand beau\"", "git merge feature/pluie > /dev/null 2>&1 || true", "cat > vu <<'FIN'", "@", "FIN", "tail -n +2 vu | cmp - 14-mars.txt && git show feature/pluie:14-mars.txt"] },
      indices: [
        "Deux versions, et une ligne d'égal entre les deux.",
        "En haut, là où l'on est. En bas, ce qu'on amène.",
        "Le nom de sa branche est écrit après les derniers chevrons."
      ],
      reussite: "« Une petite pluie fine, répète M. Hier, l'œil humide. Comme en 1911. » Mlle Virgule essuie le bureau, où il n'y a rien.",
      trouve: "Entre <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> et <code>=======</code>, ta version. En dessous, celle qu'on amène."
    },
    {
      type: "toucher", code: true,
      recit: "Personne n'a tort. Il fera beau à midi, et une petite pluie fine tombera à six heures, pour ceux qui rentrent. Tison a tout recopié au propre. Presque tout.",
      demande: "Touche la ligne qu'il a oublié d'enlever.",
      montre: ["# 14-mars.txt", "matin : un marché", "midi : grand beau", "=======", "six heures : une petite pluie fine", "minuit : on livre"],
      choix: [
        { t: "matin : un marché", non: "C'est le sien. Il y tient beaucoup." },
        { t: "midi : grand beau", non: "Mlle Virgule serait capable de tout recommencer." },
        { t: "=======", oui: true },
        { t: "six heures : une petite pluie fine", non: "C'est la moitié de l'accord, celle-là." },
        { t: "minuit : on livre", non: "Il y a des lignes qu'on n'enlève jamais, dans cette maison." }
      ],
      preuve: { lang: "bash", corrige: "# le même jour, en deux ciels", dans: ["cat > 14-mars.txt <<'FIN'", "@", "FIN", "if grep -q \"^<<<<<<<\\|^=======$\\|^>>>>>>>\" 14-mars.txt; then echo \"il reste un marqueur\"; else echo \"le jour est propre\"; fi"], sortie: "le jour est propre" },
      indices: [
        "Une de ces lignes ne parle pas du temps qu'il fait.",
        "Git l'avait mise là pour séparer deux avis.",
        "Il n'y a plus qu'un avis."
      ],
      reussite: "Un trait de cette longueur, en plein ciel, juste après midi : on aurait eu des questions.",
      trouve: "Un conflit résolu ne garde aucun marqueur : ni chevrons, ni signes égal."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le fichier est propre. Git, lui, attend toujours : pour lui, rien n'est réglé tant qu'on ne le lui a pas dit. La fusion est restée ouverte, comme une porte.",
      demande: "En deux commandes : déclare <code>14-mars.txt</code> résolu ; puis conclus la fusion, avec le message que Git propose.",
      reponses: ["git add 14-mars.txt\ngit commit", "git add 14-mars.txt\ngit commit --no-edit", "git add 14-mars.txt\ngit merge --continue"],
      faux: [
        { t: "git commit", non: "« Il reste des fichiers en désaccord », répond Git. Il ne sait pas que c'est fait." },
        { t: "git merge --abort", non: "Tout redevient comme avant. La dispute aussi." },
        { t: "git add 14-mars.txt\ngit merge feature/pluie", non: "Une fusion est déjà en cours. Il ne faut pas la recommencer : il faut la finir." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "jour \"chore: le 14 mars\" 14-mars.txt \"midi : rien\"", "git switch -q -c feature/pluie; jour \"feat: de la pluie\" 14-mars.txt \"midi : une petite pluie fine\"", "git switch -q main; jour \"feat: du beau temps\" 14-mars.txt \"midi : grand beau\"", "git merge feature/pluie > /dev/null 2>&1 || true", "page 14-mars.txt \"midi : grand beau\" \"six heures : une petite pluie fine\"", "{", "@", "} > /dev/null 2>&1", "echo \"parents : $(git log -1 --format=%p | wc -w)\"", "git status --short", "cat 14-mars.txt"], sortie: "parents : 2\nmidi : grand beau\nsix heures : une petite pluie fine" },
      indices: [
        "Pour dire à Git « celui-là, c'est réglé », on fait comme pour n'importe quel fichier prêt.",
        "<code>git add</code>, puis le nom du fichier.",
        "Et l'on enregistre. Le message est déjà écrit : il n'y a rien à ajouter."
      ],
      reussite: "La porte se ferme. Il y a un commit de plus, avec deux parents. M. Hier et Mlle Virgule se serrent la main, du bout des doigts."
    }
  ],
  fin: "Le 14 mars est plein : un marché, du soleil, de la pluie, trois coqs. Mme Matin le glisse dans la boîte aux lettres du palier. C'est là que le Relecteur prend les copies. Personne ne l'a jamais vu. Il relit tout, depuis toujours, et il répond le lendemain soir.",
  acquis: "Tu sais fusionner, lire un conflit, et le trancher sans rien perdre des deux.",
  suite: "La feuille est revenue. Tout est barré, à l'encre jaune, très proprement, ligne après ligne. Le marché, le soleil, la pluie. Même les coqs. En bas, trois mots : « Non. Rien. Merci. » Le papier est encore tiède. Un des coins est roussi, comme une tartine."
};
