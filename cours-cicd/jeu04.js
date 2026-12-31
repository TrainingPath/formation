/* Leçon 4 — « On livre demain », épisode 4 : fetch ne touche à rien, main..origin/main, un push refusé, pull puis push.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Le voisin du dessus",
  decor: "demain-escalier",
  decorFin: "demain-porte",
  avant: "Vous aviez rempli le 14 mars. Le Relecteur, que personne n'a jamais vu, a tout barré à l'encre jaune : « Non. Rien. Merci. » La feuille était tiède.",
  debut: "Vendredi soir. Chacun travaille à sa table, dans son coin de demain. La copie de tout le monde est dans l'armoire de l'escalier. Elle s'appelle <code>origin</code>. On y porte ses commits, on y prend ceux des autres. Tison n'aime pas y aller seul. « Il y a quelqu'un, là-haut, dit-il. Ça ronfle. »",
  but: "Travailler à plusieurs sur le même demain, sans effacer personne.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Rosée a corrigé l'heure de la marée, et porté son travail à l'armoire. De ta table, tu fais <code>git fetch</code>. Tison revient de l'escalier, hors d'haleine : « C'est fait ! »",
      demande: "Que dit ton fichier, maintenant ?",
      montre: ["cat maree.txt", "# six heures", "", "# pendant ce temps, Rosée pousse : « neuf heures »", "git fetch", "", "cat maree.txt"],
      reponses: ["six heures"],
      faux: [
        { t: "neuf heures", non: "C'est ce qu'il y a dans l'armoire. Tison y est allé voir. Il n'a encore rien posé sur ta table." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "git config --global pull.rebase false; git config --global push.autoSetupRemote true", "git init -q --bare -b main armoire", "git clone -q armoire atelier 2> /dev/null; cd atelier; git symbolic-ref HEAD refs/heads/main", "rosee() { local m=\"$1\" f=\"$2\"; shift 2; [ -d ../chez-rosee ] || git clone -q ../armoire ../chez-rosee; (cd ../chez-rosee; git config user.name Rosée; git pull -q; page \"$f\" \"$@\"; photo \"$m\"; git push -q) > /dev/null 2>&1; }", "jour \"chore: samedi\" maree.txt \"six heures\"; git push -q", "rosee \"fix: l'heure de la marée\" maree.txt \"neuf heures\"", "{", "@", "} > lu 2> /dev/null", "tail -n 1 lu"] },
      indices: [
        "<em>Fetch</em> va chercher des nouvelles. Que fait-il de ton travail ?",
        "Il les range dans <code>origin/main</code>, à côté.",
        "Ton fichier est exactement comme tu l'avais laissé."
      ],
      reussite: "Rien n'a bougé chez toi. « J'ai couru pour ça ? » dit Tison. Oui : maintenant, on peut regarder, avant de décider.",
      trouve: "<code>git fetch</code> rapporte les nouvelles, sans toucher à tes fichiers. <code>git pull</code>, lui, les intègre."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Avant d'intégrer, tu veux savoir ce que les autres ont fait. De ton côté, tu as un commit que personne n'a encore vu : un cerf-volant. Rosée, elle, en a poussé deux de plus.",
      demande: "Combien de lignes affiche cette commande ?",
      montre: ["git fetch", "git log --oneline main..origin/main"],
      reponses: ["2"],
      faux: [
        { t: "3", non: "Le cerf-volant est à toi. On demande ce que l'armoire a, et que tu n'as pas." },
        { t: "1", non: "Ça, ce serait l'inverse : <code>origin/main..main</code>, ce que tu as, et pas elle." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "git config --global pull.rebase false; git config --global push.autoSetupRemote true", "git init -q --bare -b main armoire", "git clone -q armoire atelier 2> /dev/null; cd atelier; git symbolic-ref HEAD refs/heads/main", "rosee() { local m=\"$1\" f=\"$2\"; shift 2; [ -d ../chez-rosee ] || git clone -q ../armoire ../chez-rosee; (cd ../chez-rosee; git config user.name Rosée; git pull -q; page \"$f\" \"$@\"; photo \"$m\"; git push -q) > /dev/null 2>&1; }", "jour \"chore: samedi\" maree.txt \"neuf heures\"; git push -q", "rosee \"feat: du givre sur les vitres\" givre.txt \"un peu\"; rosee \"fix: moins de givre\" givre.txt \"très peu\"", "jour \"feat: un cerf-volant\" cerf-volant.txt \"rouge\"", "{", "@", "} 2> /dev/null | wc -l"] },
      indices: [
        "Les deux points veulent dire : « ce que le second a, et pas le premier ».",
        "Le premier, c'est ta branche. Le second, l'armoire.",
        "Qui a fait ces commits-là ?"
      ],
      reussite: "Du givre, et un peu moins de givre. Elle a l'œil. Tu lis tout avant d'y toucher, et rien ne te surprend.",
      trouve: "<code>git log main..origin/main</code> : ce que les autres ont fait, et que je n'ai pas encore."
    },
    {
      type: "ordonner",
      recit: "Tu portes ton cerf-volant à l'armoire. Elle claque : <em>rejected</em>. Quelqu'un est passé avant toi, et il y a là-dedans des commits que tu n'as pas.",
      demande: "Range les gestes, du plus prudent au dernier.",
      morceaux: ["git fetch", "git log --oneline main..origin/main", "git pull", "git push"],
      intrus: [
        { t: "git push --force", non: "L'armoire s'ouvrirait, oui. Et le givre de Rosée tomberait derrière, avec tout ce que les autres y ont mis." }
      ],
      indices: [
        "D'abord, aller voir. Ensuite, lire.",
        "On n'envoie qu'une fois qu'on a tout.",
        "Une de ces commandes passe en force. Elle reste dehors."
      ],
      reussite: "Aller voir, lire, réunir, porter. « Et si on tirait très fort ? » demande Tison. On ne tire pas très fort sur une armoire où tout le monde range demain.",
      trouve: "Push refusé : on intègre d'abord. Jamais <code>--force</code> sur une branche partagée."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu as tout lu, et rien ne te gêne. Il reste à réunir les deux histoires, puis à porter le tout là-bas. À l'Atelier, <code>git pull</code> est réglé une fois pour toutes : il fusionne.",
      demande: "Écris les deux commandes.",
      reponses: ["git pull\ngit push", "git pull origin main\ngit push", "git pull origin main\ngit push origin main", "git pull\ngit push origin main"],
      faux: [
        { t: "git push", non: "Toujours <em>rejected</em>. Il te manque les siens." },
        { t: "git fetch\ngit push", non: "Tu as regardé. Tu n'as rien réuni. L'armoire claque encore." },
        { t: "git push --force", non: "Plus de givre. Rosée regarde les vitres, puis elle te regarde." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "git config --global pull.rebase false; git config --global push.autoSetupRemote true", "git init -q --bare -b main armoire", "git clone -q armoire atelier 2> /dev/null; cd atelier; git symbolic-ref HEAD refs/heads/main", "rosee() { local m=\"$1\" f=\"$2\"; shift 2; [ -d ../chez-rosee ] || git clone -q ../armoire ../chez-rosee; (cd ../chez-rosee; git config user.name Rosée; git pull -q; page \"$f\" \"$@\"; photo \"$m\"; git push -q) > /dev/null 2>&1; }", "jour \"chore: samedi\" maree.txt \"neuf heures\"; git push -q", "rosee \"feat: du givre sur les vitres\" givre.txt \"un peu\"", "jour \"feat: un cerf-volant\" cerf-volant.txt \"rouge\"", "{", "@", "} > /dev/null 2>&1", "git ls-tree --name-only origin/main", "git log origin/main --format=%s | grep -c \"givre\\|cerf-volant\""], sortie: "cerf-volant.txt\ngivre.txt\nmaree.txt\n2" },
      indices: [
        "Tirer, puis pousser.",
        "Le premier rapporte et réunit. Le second envoie.",
        "Deux petits mots, un par ligne, après <code>git</code>."
      ],
      reussite: "Il y a du givre, et un cerf-volant. Samedi sera bien. Tu refermes l'armoire. Et c'est en te retournant que tu vois la lumière."
    }
  ],
  fin: "Sous la porte du dessus, il y a un trait, très jaune. « Il dort en laissant allumé », chuchote Tison. Sur la sonnette, une seule lettre, presque effacée : « S. » Personne ne l'a jamais croisé. Il part quand vous allez vous coucher. Il rentre avant que vous ne vous leviez.",
  acquis: "Tu sais regarder ce que les autres ont fait, le réunir au tien, et le partager sans écraser personne.",
  suite: "« Il part un peu plus tôt tous les matins, dit Mme Matin. Et il rentre un peu plus tard. En décembre, il traînait au lit. » Elle ouvre la boîte aux lettres. Vide. Depuis mardi, aucune commande n'est arrivée. Après le 14, il n'y a rien. Même pas « Rien »."
};
