/* Leçon 9 — « On livre demain », épisode 9 : une machine neuve à chaque fois, récupérer le dépôt, le décalage compte, un travail complet.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Une vallée toute neuve",
  decor: "demain-vallee",
  decorFin: "demain-vert",
  avant: "Le 29 février, fait avec des restes, avait deux midis. Rosée a entendu le voisin rentrer à midi, repartir, et revenir. Désormais, une chaîne vérifiera tout.",
  debut: "Mercredi, 1er mars. Les Secondes sont prêtes. À chaque changement, elles emportent demain dans une vallée toute neuve. Pas un arbre, pas un caillou, pas une trace de pas. Elles essaient tout. Et puis on jette la vallée. « Toute une vallée ? » dit M. Hier. Toute une vallée. La marche à suivre tient dans un fichier.",
  but: "Écrire la marche à suivre que la chaîne lira toute seule.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Premier essai. Tison a oublié son sifflet dans la vallée d'hier. « Il y est encore, dit-il. Il n'y a qu'à compter ce qu'il y a dans le dossier. » On relance la même marche à suivre.",
      demande: "Que dit <code>ls | wc -l</code>, la deuxième fois ?",
      montre: ["# .github/workflows/ci.yml", "name: CI", "on: push", "jobs:", "  verifier:", "    runs-on: ubuntu-latest", "    steps:", "      - run: ls | wc -l", "      - run: touch sifflet.txt"],
      reponses: ["0"],
      faux: [
        { t: "1", non: "Le sifflet est resté dans la vallée d'hier. Et la vallée d'hier n'existe plus." },
        { t: "2", non: "Il n'y a rien à compter deux fois. Chaque vallée est la première." }
      ],
      preuve: { lang: "actions", dans: ["@", "# terminal", "git init -q -b main . && git config user.name T && git config user.email t@atelier.example && git add -A && git commit -qm un", "chaine() { [ $# -gt 0 ] || set -- push; act \"$@\" > journal 2>&1 || true; sed -n 's/^\\[[^]]*\\] *| //p' journal; }", "chaine > /dev/null", "chaine"] },
      indices: [
        "Où se passe la deuxième fois ? Au même endroit ?",
        "La machine est neuve. À chaque fois.",
        "Et si elle est neuve, il n'y a rien dedans. Même pas ton travail."
      ],
      reussite: "Zéro. Pas de sifflet. Et, regarde bien : pas de demain, non plus. La vallée est vraiment vide.",
      trouve: "Chaque travail démarre sur une machine neuve. Rien n'y est resté de la veille."
    },
    {
      type: "toucher", code: true,
      recit: "Vraiment vide : c'est un peu gênant. Les Secondes sont arrivées avec leurs loupes, et il n'y avait rien à regarder. <em>verifier.sh : no such file or directory.</em> Quelqu'un devait apporter demain.",
      demande: "Quelle étape vient en premier ?",
      montre: ["# .github/workflows/ci.yml", "name: CI", "on: push", "jobs:", "  verifier:", "    runs-on: ubuntu-latest", "    steps:", "      @", "      - run: sh verifier.sh"],
      choix: [
        { t: "- run: cd demain", non: "On n'entre pas dans un dossier que personne n'a apporté." },
        { t: "- uses: actions/checkout@v4", oui: true },
        { t: "- run: git pull", non: "Tirer quoi ? Il n'y a pas de dépôt, ici. Il n'y a rien." }
      ],
      preuve: { lang: "actions", dans: ["@", "# verifier.sh", "echo \"demain est là\"", "# terminal", "git init -q -b main . && git config user.name T && git config user.email t@atelier.example && git add -A && git commit -qm un", "chaine() { [ $# -gt 0 ] || set -- push; act \"$@\" > journal 2>&1 || true; sed -n 's/^\\[[^]]*\\] *| //p' journal; }", "chaine | grep \"demain est\""], sortie: "demain est là" },
      indices: [
        "Il faut d'abord récupérer le dépôt.",
        "Quelqu'un a déjà écrit ce bloc pour nous : on ne le lance pas, on l'<em>utilise</em>.",
        "<code>uses</code>, et une version épinglée au bout."
      ],
      reussite: "Cette fois, les Secondes ouvrent la marche avec demain sur les épaules. Elles posent, elles déplient, elles se retroussent les manches. Il y a cent vingt manches.",
      trouve: "<code>actions/checkout</code> apporte le dépôt sur la machine. Sans lui, elle est vide."
    },
    {
      type: "toucher", code: true,
      recit: "M. Hier a recopié la marche à suivre, à la plume. Aucune erreur, dit-il. Pas une faute d'orthographe. Mais la chaîne ne part pas, et une Seconde lui montre quelque chose, du bout du doigt.",
      demande: "Touche la ligne qui n'est pas à sa place.",
      montre: ["jobs:", "  verifier:", "    runs-on: ubuntu-latest", "  steps:", "    - uses: actions/checkout@v4", "    - run: sh verifier.sh"],
      choix: [
        { t: "jobs:", non: "Elle est tout au bord : tout le reste lui appartient. C'est sa place." },
        { t: "  verifier:", non: "C'est le nom du travail. Il est bien sous <code>jobs</code>, un peu à droite." },
        { t: "    runs-on: ubuntu-latest", non: "Elle appartient à <code>verifier</code>. Elle est juste en dessous, et à droite." },
        { t: "  steps:", oui: true }
      ],
      preuve: { lang: "yaml", corrige: "    steps:", dans: ["@"], sortie: "{\"jobs\": {\"verifier\": {\"runs-on\": \"ubuntu-latest\", \"steps\": [{\"uses\": \"actions/checkout@v4\"}, {\"run\": \"sh verifier.sh\"}]}}}" },
      indices: [
        "En YAML, ce qui est plus à droite appartient à ce qui est au-dessus.",
        "À qui appartiennent les étapes ?",
        "Là, on dirait un deuxième travail, à côté du premier, et qui s'appellerait bizarrement."
      ],
      reussite: "Deux espaces. « Deux espaces ! répète M. Hier, tout ému. De mon temps, un jour ne tenait pas à deux espaces. »",
      trouve: "En YAML, c'est le décalage qui dit ce qui appartient à quoi. Des espaces, jamais de tabulation."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La plume a bavé partout : il faut tout réécrire. Un seul travail, qui s'appelle <code>verifier</code>. Sa machine : <code>ubuntu-latest</code>. Deux étapes : apporter le dépôt, puis lancer <code>sh verifier.sh</code>.",
      demande: "Écris le travail entier, sous <code>jobs</code>.",
      montre: ["name: CI", "on: push", "jobs:", "  @"],
      reponses: ["verifier:\n  runs-on: ubuntu-latest\n  steps:\n    - uses: actions/checkout@v4\n    - run: sh verifier.sh"],
      faux: [
        { t: "verifier:\n  runs-on: ubuntu-latest\n  steps:\n    - run: sh verifier.sh", non: "La vallée est vide. Qui apporte demain ?" },
        { t: "verifier:\n  steps:\n    - uses: actions/checkout@v4\n    - run: sh verifier.sh", non: "Et sur quelle machine ? Personne ne part, tant qu'on ne sait pas où." },
        { t: "verifier:\n  runs-on: ubuntu-latest\n  steps:\n    - run: actions/checkout@v4\n    - run: sh verifier.sh", non: "Ce n'est pas une commande qu'on lance. C'est un bloc tout prêt, qu'on utilise." }
      ],
      preuve: { lang: "actions", dans: ["# marche.yml", "@", "# verifier.sh", "echo \"demain tient debout\"", "# terminal", "mkdir -p .github/workflows; mv marche.yml .github/workflows/ci.yml", "git init -q -b main . && git config user.name T && git config user.email t@atelier.example && git add -A && git commit -qm un", "chaine() { [ $# -gt 0 ] || set -- push; act \"$@\" > journal 2>&1 || true; sed -n 's/^\\[[^]]*\\] *| //p' journal; }", "chaine | grep \"demain tient\""], sortie: "demain tient debout" },
      indices: [
        "Son nom, sa machine, ses étapes. Chacun un peu plus à droite que le précédent.",
        "<code>runs-on:</code>, puis <code>steps:</code>, au même niveau.",
        "Les étapes commencent par un tiret : <code>uses</code>, puis <code>run</code>."
      ],
      reussite: "On l'enregistre. On le pousse. Et les Secondes partent toutes seules, sans qu'on leur ait rien dit. On entend leurs petits pas s'éloigner. Puis plus rien. On attend."
    }
  ],
  fin: "Une lampe s'allume, au-dessus de la porte. Verte. Personne ne crie, pour une fois. Mme Matin s'assied. Il est dix heures et quart, demain est vérifié, et il n'y a plus rien à faire avant minuit. Personne ne sait très bien quoi faire de ses mains. Tison apprend une chanson à un coq.",
  acquis: "Tu sais écrire un workflow, et pourquoi il repart de zéro à chaque fois.",
  suite: "Dans la boîte, la copie d'hier. Le Relecteur a approuvé. Il a ajouté un mot, à l'encre jaune : « Le 29, à midi, le second, il y avait un chat sur un muret. En plein soleil. Je vous le signale. » « C'est comment, dit Rosée, en plein soleil ? »"
};
