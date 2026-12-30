/* Leçon 1 — « Dragons à louer », épisode 1 : la définition de « fini », le chemin d'un changement, .gitignore, les noms de branches.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "C'est fait quand ?",
  decor: "relais-colline",
  decorFin: "relais-valise",
  debut: "Jeudi 1er avril. <em>Cherche quelqu'un pour tout refaire. Urgent.</em> « C'est un poisson », dit Tison. Non. En haut de la colline, il y a bien un vieux relais, avec des têtes qui dépassent du toit, et une enseigne : DRAGONS À LOUER. Tison la relit trois fois. « À louer, répète-t-il. <em>Enfin.</em> » Il en a les larmes aux yeux.",
  but: "Décider, avant de commencer, quand une chose est finie.",
  etapes: [
    {
      type: "toucher",
      recit: "Un magicien t'ouvre. Il mesure la porte, la pluie, ton parapluie. « Maître Barème. Ici, on refait tout, en professionnels. » Au mur, un très vieux tableau : C'EST FAIT QUAND… Tison y a déjà ajouté une ligne.",
      demande: "Touche la ligne qui n'a rien à faire là.",
      choix: [
        { t: "… le code est écrit", non: "Si, tout de même. C'est même par là qu'on commence." },
        { t: "… ses tests passent", non: "Celle-là reste. Sans tests, on <em>espère</em>." },
        { t: "… le format est propre", non: "Si. Maître Barème y tient beaucoup. Un peu trop, peut-être." },
        { t: "… l'image se construit", non: "Si : l'emballage aussi doit marcher." },
        { t: "… ça marche chez moi", oui: true },
        { t: "… c'est relu, et la CI est verte", non: "Celle-là garde l'entrée. On ne la touche pas." }
      ],
      indices: [
        "Toutes ces lignes se vérifient. Sauf une.",
        "Une seule oblige à croire quelqu'un sur parole.",
        "« Chez moi » n'est pas une preuve."
      ],
      reussite: "Maître Barème l'efface avec sa manche. Tout en bas, il restait encore une ligne, très ancienne, presque partie : « <em>on le lui a…</em> » Et il accroche le calendrier par-dessus. « Conforme. » C'est son plus beau mot.",
      trouve: "Fait, c'est : écrit, testé, propre, emballé, relu."
    },
    {
      type: "ordonner",
      recit: "La grande cour s'appelle <code>main</code>. Un dragon doit pouvoir y décoller à toute heure. Un marchand de foin y entre quand même, tout droit, avec sa charrette. Grandiose atterrit dessus.",
      demande: "Un changement n'entre jamais tout droit. Range les étapes.",
      morceaux: [
        "Ouvrir une branche, courte",
        "Y enregistrer son travail",
        "La pousser, et demander une relecture",
        "Attendre la CI verte et l'accord d'un collègue",
        "Fusionner dans main"
      ],
      intrus: [
        { t: "Écrire directement dans main", non: "Et Grandiose atterrit dessus. Encore." }
      ],
      indices: [
        "On travaille à côté de la cour, jamais dedans.",
        "On ne peut relire que ce qui a été envoyé.",
        "Fusionner, c'est la toute fin."
      ],
      reussite: "Le foin fait un détour, on le relit, il entre. Grandiose éternue. C'est la vedette de la maison : trente et un mètres, et du foin plein les narines.",
      trouve: "Rien n'entre tout droit dans <code>main</code> : une branche, une relecture, une CI verte."
    },
    {
      type: "toucher", code: true,
      recit: "Le dépôt Git, c'est l'armoire à archives. Elle garde tout. Pour toujours. Tison y range déjà son affiche… et <code>prod.env</code>, le fichier des mots de passe.",
      demande: "Quelle ligne tient les mots de passe dehors, sans bloquer le reste ?",
      montre: ["# .gitignore", "target/", "application-local.yml", "@"],
      choix: [
        { t: "*.yml", non: "Les réglages restent sur le trottoir, et les mots de passe entrent. C'est l'inverse." },
        { t: "*.env", oui: true },
        { t: "*", non: "Plus rien n'entre du tout. Une armoire très sûre, et très vide." }
      ],
      preuve: { lang: "bash", dans: ["carnet; page application.yml \"a: 1\"; page pom.xml \"<project/>\"; page prod.env \"MOT=charbon\"", "cat > .gitignore <<'FIN'", "@", "FIN", "git add -A; git ls-files"], sortie: ".gitignore\napplication.yml\npom.xml" },
      indices: [
        "Regarde comment finit le nom du fichier.",
        "L'étoile veut dire « n'importe quoi ».",
        "« N'importe quoi, puis <code>.env</code>. »"
      ],
      reussite: "Les mots de passe restent dehors. L'affiche de Tison, elle, est entrée. <em>Dragon de luxe. À louer. S'il vous plaît.</em>",
      trouve: "Un secret n'entre jamais dans l'armoire : <code>.gitignore</code> le tient dehors."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Premier chantier : le nouveau comptoir. Le nom d'une branche dit d'abord la <em>sorte</em> de travail. Pour réparer, c'est <code>fix/</code>. Or le comptoir n'est pas cassé : il n'existe pas encore.",
      demande: "Nomme la branche de cette nouveauté : <code>comptoir</code>.",
      montre: ["git switch -c @"],
      reponses: ["feature/comptoir"],
      faux: [
        { t: "comptoir", non: "Dans un mois, on ne saura plus si c'était une nouveauté ou une fuite d'eau. Dis la sorte d'abord." },
        { t: "fix/comptoir", non: "« Fix », c'est réparer. Il n'y a encore rien de cassé." },
        { t: "main/comptoir", non: "Git refuse : <code>main</code> est déjà une branche, pas un tiroir où en ranger d'autres." }
      ],
      preuve: { lang: "bash", dans: ["carnet; page a.txt un; photo un; git branch -M main", "@", "case \"$(git branch --show-current)\" in feature/*) echo \"une nouveauté\";; fix/*) echo \"une réparation\";; *) echo \"on ne sait pas\";; esac"], sortie: "une nouveauté" },
      indices: [
        "Deux morceaux : la sorte de travail, une barre, puis le nom.",
        "« Fonctionnalité », en anglais, commence presque pareil.",
        "<code>fea…/comptoir</code>"
      ],
      reussite: "La branche est ouverte. « Conforme », dit Maître Barème. Venant de lui, c'est presque un baiser."
    }
  ],
  fin: "Le soir, au vieux comptoir, une crapaude referme un gros registre. Eulalie, quarante ans de maison. Elle prend sa lanterne pour le tour des écuries, comme chaque soir. « Inutile, dit Maître Barème. Désormais, la machine s'en charge. — De tout ? — De tout. » Alors Eulalie prend sa valise, et elle s'en va.",
  acquis: "Tu sais dire quand une chose est finie, et par quel chemin elle entre dans <code>main</code>.",
  suite: "Au matin, Grandiose passe sous le mètre de la porte. Trente mètres soixante. « Le mètre a rétréci », décide Maître Barème. Dehors, un chevalier tape du pied : il a loué Grandiose pour un duel, à huit heures. Et Grandiose dort encore."
};
