/* Leçon 1 — « On livre demain », épisode 1 : le mot devant le message, un commit fourre-tout, un seul sujet par commit.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Un seul mot",
  decor: "demain-atelier",
  decorFin: "demain-rien",
  debut: "Mardi 22 février, neuf heures du soir. Derrière l'horizon, il y a un immeuble aux volets fermés. Au rez-de-chaussée, une équipe de magiciens fabrique demain. Toutes les nuits, on construit le jour suivant. À minuit, on le déroule sur le monde. « On n'a jamais raté un jour », dit Mme Matin, la directrice. On t'engage ce soir.",
  but: "Tenir une histoire du jour où chaque changement se lit, et s'enlève, tout seul.",
  etapes: [
    {
      type: "toucher",
      recit: "Demain est écrit dans des fichiers, et Git en garde l'histoire. Mme Matin y tient : « Un mot devant, pour dire ce que c'est. Une machine doit pouvoir le lire. » Hier, il pleuvait dans les maisons. C'est réparé.",
      demande: "Quel message écrire ?",
      choix: [
        { t: "<code>feat: il ne pleut plus dans les maisons</code>", non: "<em>Feat</em> annonce une nouveauté. Une maison où il ne pleut pas, on en avait déjà." },
        { t: "<code>fix: il ne pleut plus dans les maisons</code>", oui: true },
        { t: "<code>réparations diverses</code>", non: "Dans six mois, personne ne saura quoi. Et aucune machine ne saura où le ranger." },
        { t: "<code>docs: il ne pleut plus dans les maisons</code>", non: "<em>Docs</em>, c'est pour ce qu'on explique. Là, les gens étaient trempés." }
      ],
      indices: [
        "Une nouveauté, une réparation, une explication : chacune a son mot.",
        "Quelque chose allait mal, et ne va plus mal.",
        "« Réparer », en anglais, en trois lettres."
      ],
      reussite: "Elle hoche la tête. Derrière elle, soixante petits bonnets rouges passent en courant : ce sont les Secondes. Elles portent tout. Elles sont toujours en retard d'une.",
      trouve: "<code>fix:</code> répare, <code>feat:</code> ajoute, <code>docs:</code> explique, <code>chore:</code> entretient."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "M. Hier range les jours usés, roulés sous son bras. Il te montre une vieille erreur. Quelqu'un avait tout mis dans le même commit : la pluie, la lune, le marché. La pluie était mauvaise. On a annulé le commit.",
      demande: "Combien de fichiers ont changé, ce jour-là ?",
      montre: ["git commit -m \"travail de la nuit\"", "#  lune.txt   | 1 +", "#  marche.txt | 1 +", "#  pluie.txt  | 1 +", "", "# la pluie tombe vers le haut !", "git revert --no-edit HEAD"],
      reponses: ["3"],
      faux: [
        { t: "1", non: "Il n'y avait que la pluie à enlever. Mais ils étaient trois dans le même sac." },
        { t: "0", non: "<code>git revert</code> fait exactement l'inverse du commit. De tout le commit." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "jour \"chore: un jour ordinaire\" soleil.txt \"un, à l'est\"", "page lune.txt \"pleine\"; page marche.txt \"sur la place\"; page pluie.txt \"vers le haut\"; git add .", "{", "@", "} > /dev/null", "git show --format= --name-only HEAD | wc -l"] },
      indices: [
        "On n'annule pas un fichier : on annule un commit.",
        "Combien de fichiers y avait-il dedans ?",
        "Compte les lignes, sous le message."
      ],
      reussite: "Pas de pluie, donc. Et pas de lune, et pas de marché. Des gens ont erré toute la matinée avec des paniers vides. « C'était mieux avant », dit M. Hier. Il dit cela de tout.",
      trouve: "Un commit, un seul sujet : on peut alors l'annuler sans rien emporter d'autre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Ton premier changement. Dans <code>ciel.txt</code>, tu as mis un arc-en-ciel, à seize heures. C'est une nouveauté. Et tu as aussi touché à <code>marche.txt</code>, mais ce n'est pas fini : il ne doit pas partir avec.",
      demande: "En deux commandes : choisis le ciel, et lui seul ; puis enregistre-le, avec le bon mot devant « arc-en-ciel à seize heures ».",
      reponses: ["git add ciel.txt\ngit commit -m \"feat: arc-en-ciel à seize heures\""],
      faux: [
        { t: "git add .\ngit commit -m \"feat: arc-en-ciel à seize heures\"", non: "Le point ramasse tout. Le marché est parti avec, à moitié monté." },
        { t: "git commit -am \"feat: arc-en-ciel à seize heures\"", non: "Le petit <em>a</em> prend tout ce qui a bougé. Le marché aussi." },
        { t: "git add ciel.txt\ngit commit -m \"fix: arc-en-ciel à seize heures\"", non: "Rien n'était cassé. Il n'y avait pas d'arc-en-ciel, c'est tout." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "page ciel.txt \"bleu\"; page marche.txt \"sur la place\"; photo \"chore: un jour ordinaire\"", "echo \"seize heures : un arc-en-ciel\" >> ciel.txt; echo \"les tentes\" >> marche.txt", "{", "@", "} > /dev/null", "git log -1 --format=%s", "git show --format= --name-only", "git status --short"], sortie: "feat: arc-en-ciel à seize heures\nciel.txt\n M marche.txt" },
      indices: [
        "Un nom de fichier après <code>git add</code>, pas un point.",
        "Une nouveauté : le mot de quatre lettres.",
        "<code>git commit -m</code>, et le message entre guillemets."
      ],
      reussite: "« Demain, seize heures », dit Mme Matin. Elle boit une gorgée de café, et tu sens que c'est un compliment. À minuit moins le quart, une enveloppe glisse sous la porte de l'atelier."
    }
  ],
  fin: "C'est la commande du mardi 14 mars. Elles arrivent toujours trois semaines avant, une par soir. D'habitude, il y a quarante lignes : le vent, les marées, l'heure du pain. Mme Matin retourne la feuille. Elle la retourne encore. Il y a un seul mot. « Rien. »",
  acquis: "Tu sais donner à chaque commit un seul sujet, et un mot qui dit lequel.",
  suite: "« C'est une erreur », dit M. Hier. Tison, qui s'occupe des coqs, lève la feuille devant la lampe, au cas où. Rien, non plus. Au-dessus de vos têtes, le plafond craque. Il est tiède, comme toutes les nuits. « C'est le voisin », dit Mme Matin."
};
