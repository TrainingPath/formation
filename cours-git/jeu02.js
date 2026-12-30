/* Leçon 2 — « Un dragon au brouillon », épisode 2 : se présenter, créer le dépôt, et ce que git init ne fait pas.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un dragon au brouillon",
  titre: "Sous la deuxième couverture",
  decor: "atelier-2",
  avant: "Au Moulin-à-Mots, Rature écrit des dragons de papier, et n'en finit aucun. Dans dix jours, Maître Net viendra brûler tout ce qui n'est pas fini. À commencer par Brouillon, une aile et le dessin d'une autre.",
  debut: "Le carnet est neuf, et il est prudent. Il ne retiendra rien tant qu'on ne le lui aura pas demandé. Il veut d'abord savoir qui signe. Ensuite, où commence le dossier. Rature a déjà de l'encre sur le nez. « Et moi, dit Brouillon, je signe où ? Non. Barre ça. »",
  but: "Ouvre le carnet de Brouillon.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Chaque photo portera un nom : celui de la personne qui l'a prise. On se présente une seule fois, pour tous ses projets.",
      demande: "Comment Rature donne-t-elle son nom à Git ?",
      montre: ["@"],
      choix: [
        { t: "git config --global user.name \"Rature\"", oui: true },
        { t: "git config --global name \"Rature\"", non: "Le nom de quoi ? Il manque à qui il appartient : <code>user</code>." },
        { t: "git user \"Rature\"", non: "Git ne connaît pas cette commande. Les réglages passent par <code>config</code>." },
        { t: "git init \"Rature\"", non: "Là, tu viens de créer un dossier qui s'appelle Rature." }
      ],
      preuve: { lang: "bash", sortie: "Rature", dans: ["{", "@", "} > /dev/null 2>&1", "git config user.name"] },
      indices: [
        "C'est un réglage : <code>config</code>.",
        "Pour tous les projets de la machine : <code>--global</code>.",
        "Le nom <em>de l'utilisateur</em>."
      ],
      reussite: "Le carnet fait un petit bruit de colle qui sèche. Il sait qui elle est. Il lui demande aussi son adresse, par politesse.",
      trouve: "<code>git config --global</code> : on se présente une fois pour toutes."
    },
    {
      type: "ordonner",
      recit: "Un projet, un dossier. Rature veut commencer sur le tas de feuilles qui traîne là. « Non, dit Brouillon. Chez moi. » C'est la première chose qu'il dit sans la barrer.",
      demande: "Mets les commandes dans l'ordre, pour que le dépôt naisse <em>dans</em> le dossier du dragon.",
      morceaux: [
        "mkdir brouillon",
        "cd brouillon",
        "git init"
      ],
      preuve: { lang: "bash", sortie: "brouillon", dans: ["{", "@", "} > /dev/null", "basename \"$(git rev-parse --show-toplevel)\""] },
      indices: [
        "On n'entre pas dans un dossier qui n'existe pas.",
        "<code>cd</code> : on y entre.",
        "Le dépôt se crée là où l'on se trouve."
      ],
      reussite: "Un dossier rien qu'à lui. Brouillon en fait le tour, deux fois, et s'assoit au milieu.",
      trouve: "On entre dans le dossier du projet <em>avant</em> d'y créer le dépôt."
    },
    {
      type: "toucher",
      recit: "Le dépôt existe. Tison est persuadé que tout est en sécurité, maintenant. Il s'est déjà recouché.",
      demande: "Que raconte l'histoire, à cet instant ?",
      montre: ["mkdir brouillon", "cd brouillon", "git init"],
      choix: [
        { t: "Une première photo de tout ce que contient le dossier", non: "Le carnet est ouvert, mais personne n'a encore rien photographié." },
        { t: "La liste des fichiers à surveiller", non: "Il ne surveille rien tant qu'on ne le lui demande pas." },
        { t: "Rien du tout : le dépôt est prêt, l'histoire est vide", oui: true }
      ],
      preuve: { lang: "bash", sortie: "", exception: "does not have any commits yet", dans: ["{", "@", "} > /dev/null", "git log"] },
      indices: [
        "Combien de photos a-t-on prises ?",
        "Git n'observe rien de lui-même.",
        "Il a seulement créé un dossier caché."
      ],
      reussite: "Une page blanche. Brouillon touche le papier du bout de la patte. « Je n'ai rien fait. Non. Barre ça. Je n'ai <em>encore</em> rien fait. »",
      trouve: "Un dépôt neuf est vide : aucun commit, aucun fichier suivi."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Rature a renversé son encrier sur la page de garde. On recommence, au propre. « Non, dit-elle en riant. Au brouillon. » On est déjà dans le bon dossier.",
      demande: "Écris la commande qui fait naître un dépôt ici.",
      reponses: ["git init", "git init ."],
      faux: [
        { t: "git start", non: "Git ne connaît pas ce mot-là. C'est le début du mot « initialiser »." },
        { t: "init git", non: "On appelle d'abord Git, puis on lui dit quoi faire." },
        { t: "git commit", non: "Prendre une photo ? Il n'y a pas encore de carnet." },
        { t: "git init ~", non: "Toute la maison ! Git se mettrait à surveiller jusqu'aux chaussettes. Un dépôt, un projet." }
      ],
      preuve: { lang: "bash", sortie: "ici", dans: ["{", "@", "} > /dev/null", "basename \"$(git rev-parse --show-toplevel)\""] },
      indices: [
        "Le nom du carnet, puis un mot de quatre lettres.",
        "Ce mot est le début d'« initialiser ».",
        "Tu l'as rangée en dernier, tout à l'heure."
      ],
      reussite: "Sous la couverture du carnet, il y en a une seconde, toute mince, qu'on ne voit pas si l'on ne sait pas : <code>.git</code>. C'est là que l'histoire vivra."
    }
  ],
  fin: "Rature passe le doigt sur la couverture cachée. « On peut donc garder les ratures, dit-elle doucement. Si j'avais su. » Elle ne dit pas si elle avait su quoi. Brouillon, lui, regarde la plume. Il la regarde depuis un bon moment.",
  acquis: "Tu sais te présenter à Git et créer un dépôt au bon endroit.",
  suite: "Un carnet, un dragon, neuf jours. Il lui faut une seconde aile, et vite. Rature trempe sa plume. Mais écrire ne suffit pas : ce qui n'est pas sur la photo n'est pas dans l'histoire. Et la photo, il y a deux gestes pour la prendre. Deux, pas un."
};
