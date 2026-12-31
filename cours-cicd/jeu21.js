/* Leçon 21 — « On livre demain », épisode 21 : un travail qui attend quelqu'un d'ailleurs, qui fait quoi, le plan de secours, la dernière étiquette.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Et on peut recommencer ?",
  decor: "demain-valise",
  decorFin: "demain-toit",
  avant: "« Qu'est-ce qu'il nous reste à faire, mardi ? — Rien. » Un mot, sur une commande. Et Mme Matin qui rit, qui rit, et qui n'arrive plus à s'arrêter.",
  debut: "Lundi soir. « Un jour de congé », dit Mlle Virgule. Elle le répète, pour voir comment cela se prononce. Personne, ici, n'en a jamais eu. Au fond du carton, il y avait un mot, à l'encre jaune : « Pour mardi matin, sur le toit. La première fois, ça pique un peu. » Il reste un jour à livrer.",
  but: "Livrer un jour où il n'y a rien à faire.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "On relit la marche une dernière fois, soixante-six têtes au-dessus d'une feuille. Les Secondes la connaissent par cœur. Pourtant, il y en a une qui lève le doigt. Un des travaux attend quelqu'un qui ne viendra pas.",
      demande: "Touche la ligne qui empêcherait tout de partir.",
      montre: ["# .github/workflows/release.yml", "on: { push: { tags: [\"v*\"] } }", "jobs:", "  ranger:", "    runs-on: ubuntu-latest", "    steps: [{ run: \"echo rangé\" }]", "  derouler:", "    runs-on: ubuntu-latest", "    needs: repetition", "    steps: [{ run: \"echo déroulé\" }]"],
      choix: [
        { t: "on: { push: { tags: [\"v*\"] } }", non: "Une étiquette, et la marche part. C'est ce qu'on veut." },
        { t: "steps: [{ run: \"echo rangé\" }]", non: "Il range. C'est tout ce qu'on lui demande." },
        { t: "needs: repetition", oui: true },
        { t: "steps: [{ run: \"echo déroulé\" }]", non: "Celle-là, on l'attend depuis trois semaines." }
      ],
      preuve: { lang: "actions", corrige: "needs: ranger", dans: ["@", "# etiquette.json", "{ \"ref\": \"refs/tags/v2.0.0\" }", "# terminal", "git init -q -b main . && git config user.name T && git config user.email t@atelier.example && git add -A && git commit -qm un", "chaine() { [ $# -gt 0 ] || set -- push; act \"$@\" > journal 2>&1 || true; sed -n 's/^\\[[^]]*\\] *| //p' journal; }", "chaine push -e etiquette.json"], sortie: "rangé\ndéroulé" },
      indices: [
        "Un travail ne peut attendre que quelqu'un du même fichier.",
        "Quels travaux y a-t-il, dans celui-ci ?",
        "La répétition habite dans l'autre."
      ],
      reussite: "On ne déroule qu'une fois que c'est rangé. La Seconde qui avait levé le doigt devient toute rouge, du bonnet jusqu'aux pieds.",
      trouve: "<code>needs:</code> attend un travail du même fichier. Ailleurs, il ne connaît personne."
    },
    {
      type: "ecrire",
      recit: "Mme Matin a déplacé une chaise devant le dessin. « Je voudrais être sûre que nous servons encore à quelque chose », dit-elle. On compte. Un humain, une machine. Un geste après l'autre, depuis l'idée jusqu'au monde.",
      demande: "H ou M, pour chacun : écrire ; essayer ; relire ; emballer ; poser l'étiquette ; ranger ; donner l'accord ; dérouler.",
      reponses: ["HMHMHMHM"],
      faux: [
        { t: "HMMMMMMM", non: "Elle ne relit pas, elle ne choisit pas la version, et elle ne dit pas oui. Elle attend qu'on le fasse." },
        { t: "HHHHHHHH", non: "C'était comme cela, avant. Avec deux midis dedans." },
        { t: "MHMHMHMH", non: "Dans l'autre sens, ce serait elle qui aurait les idées. Et nous qui la porterions." }
      ],
      indices: [
        "Ce qui est toujours pareil, c'est la machine. Ce qui se décide, c'est nous.",
        "Qui a l'idée ? Qui l'essaie cent fois sans se lasser ?",
        "Cela fait comme une danse : un pas chacun."
      ],
      reussite: "Un pas chacun, jusqu'au bout. « Nous dansions, dit M. Hier, et personne ne me l'avait dit. » Il a mis une chemise à fleurs. Personne ne savait qu'il avait une chemise à fleurs.",
      trouve: "Écrire, relire, choisir, approuver : nous. Tout ce qu'il y a entre les deux : la chaîne."
    },
    {
      type: "toucher",
      recit: "« Et si le 14 se passe mal ? dit Tison. On ne sera pas là. On sera… en haut. » Il n'ose pas dire « en vacances ». Mais c'est une bonne question. On a appris à se la poser.",
      demande: "Quel est le plan ?",
      choix: [
        { t: "On remet la 1.9.0 : elle est à la Réserve, et personne n'y a touché", oui: true },
        { t: "On répare la 2.0.0 sur place, vite, sans le dire", non: "Une version partie ne se retouche pas. Tout ce que tu sais là-dessus, c'est M. Hier qui l'a payé." },
        { t: "On redescend, et l'on fait tout à la main", non: "Avec les lunettes ? Tison est déjà entré dans le mur." }
      ],
      indices: [
        "Une version rangée ne change jamais. C'est fait pour.",
        "On a répété les retours, dans la vallée, samedi.",
        "Quatre minutes, et le dernier jour connu est de nouveau là."
      ],
      reussite: "On l'a déjà répété. C'est écrit au mur, et cela prend quatre minutes. Alors on enlève nos manteaux, on éteint le poêle. On se regarde. Il ne manque qu'une étiquette.",
      trouve: "Chaque version reste à la Réserve, telle quelle. Revenir en arrière, c'est redonner la précédente."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Elle s'appellera <code>v2.0.0</code>. Une vraie, datée, signée. Et pour le message, on a tous été d'accord tout de suite. Un seul mot, celui de la commande. Avec une majuscule, et sans point.",
      demande: "En deux commandes : pose l'étiquette, avec son message ; puis envoie-la.",
      reponses: ["git tag -a v2.0.0 -m \"Rien\"\ngit push origin v2.0.0"],
      faux: [
        { t: "git tag v2.0.0\ngit push origin v2.0.0", non: "Sans date, sans nom, et sans le mot. Il l'a attendu un million de jours, ce mot." },
        { t: "git tag -a v2.0.0 -m \"Rien\"\ngit push", non: "L'étiquette est restée sur la table. Il faut l'envoyer par son nom." },
        { t: "git tag -a v1.9.1 -m \"Rien\"\ngit push origin v1.9.1", non: "Un tout petit rien ? Non. C'est la première fois que cela arrive. Cela mérite un grand chiffre." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "git config --global pull.rebase false; git config --global push.autoSetupRemote true", "git init -q --bare -b main armoire", "git clone -q armoire atelier 2> /dev/null; cd atelier; git symbolic-ref HEAD refs/heads/main", "rosee() { local m=\"$1\" f=\"$2\"; shift 2; [ -d ../chez-rosee ] || git clone -q ../armoire ../chez-rosee; (cd ../chez-rosee; git config user.name Rosée; git pull -q; page \"$f\" \"$@\"; photo \"$m\"; git push -q) > /dev/null 2>&1; }", "jour \"feat!: le 14 mars\" jour.txt \"Rien\"; git push -q", "{", "@", "} > /dev/null 2>&1", "git -C ../armoire for-each-ref refs/tags --format='%(refname:short) %(objecttype) : %(contents:subject)'"], sortie: "v2.0.0 tag : Rien" },
      indices: [
        "<code>-a</code> pour une étiquette annotée, <code>-m</code> pour son message.",
        "Le message, c'est le mot de la commande, entre guillemets.",
        "Et une étiquette part par son nom : <code>git push origin</code>…"
      ],
      reussite: "La chaîne se réveille. Elle emballe. Elle range. Elle allume sa lampe orange. Mme Matin pose sa tasse, et dit oui. Puis elle prend la petite main de Rosée, et M. Hier prend son bocal."
    }
  ],
  fin: "Minuit. Demain se livre tout seul. Sur le toit, soixante-six paires de lunettes attendent le matin. Le noir devient gris. Le gris devient rose. M. Hier ouvre son bocal : on ne voit pas la différence. Et derrière le bord du monde, quelque chose d'immense, de doré, se déroule. « Ah, dit-il. C'est vous. »",
  acquis: "Tu sais mener une idée jusqu'au monde : l'écrire, la faire vérifier, la livrer, et recommencer.",
  suite: "C'est le voisin du dessus. Un dragon. De loin, il a l'air rond : il dort en boule. « C'est nous qui avons fait ça ? » dit Mme Matin. « Tous les jours », dit-il. En bas, il y a déjà une proposition pour le 15 mars, signée de tout le monde : « feat: pareil. »"
};
