/* Leçon 9 — « Un dragon au brouillon », épisode 9 : créer une branche, y basculer, y travailler à l'abri, la fusionner.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un dragon au brouillon",
  titre: "L'essai du feu",
  decor: "atelier-deux",
  decorFin: "moulin-net",
  avant: "Brouillon a volé, et il a refusé une étiquette qui l'empêcherait de changer. Maître Net a écrit de nouveau : il avance sa visite. Il reste deux jours, peut-être moins.",
  debut: "« Un dragon, déclare Tison, ça crache du feu. » C'est vrai. Brouillon se regarde. Il est en papier. Personne ne dit rien. « On pourrait essayer, dit enfin Rature, sans rien risquer. Sur une autre page. S'il brûle là-bas, ici, il n'aura rien senti. »",
  but: "Donne du feu à un dragon de papier, sans brûler le dragon.",
  etapes: [
    {
      type: "toucher",
      recit: "L'histoire, jusqu'ici, était une seule ligne : <code>master</code>. Rature en fait partir une deuxième, puis demande la liste.",
      demande: "On vient de créer <code>essai-feu</code>. Où se trouve-t-on ?",
      montre: ["  essai-feu", "* master"],
      choix: [
        { t: "Sur <code>essai-feu</code> : on vient de la créer", non: "La créer ne suffit pas. Elle est là, et on n'y est pas." },
        { t: "Toujours sur <code>master</code>", oui: true },
        { t: "Sur les deux à la fois", non: "Une seule étoile, une seule place." }
      ],
      preuve: { lang: "bash", avant: ["carnet", "page dragon.txt \"ailes : 2\"", "photo \"Premier vol\"", "git branch essai-feu"], ecran: ["git branch"], dans: ["git branch --show-current"], sortie: "master" },
      indices: [
        "Un petit signe marque l'endroit où l'on est.",
        "C'est une étoile.",
        "Devant quel nom est-elle ?"
      ],
      reussite: "Heureusement : Tison avait déjà pris son élan. Encore un pas, et l'essai commençait sur le mauvais dragon.",
      trouve: "Créer une branche n'y emmène pas. L'étoile montre où l'on est."
    },
    {
      type: "toucher", code: true,
      recit: "On efface, et on recommence en un seul geste : partir et arriver. Rature veut être <em>sûre</em> d'être sur l'autre page avant que quiconque n'éternue.",
      demande: "Quelle commande crée la branche <em>et</em> y bascule ?",
      montre: ["@"],
      choix: [
        { t: "git switch essai-feu", non: "Basculer, oui, mais elle n'existe pas encore." },
        { t: "git branch essai-feu", non: "Elle la crée, et nous laisse sur place." },
        { t: "git merge essai-feu", non: "Fusionner ? On n'a encore rien essayé." },
        { t: "git switch -c essai-feu", oui: true }
      ],
      preuve: { lang: "bash", sortie: "essai-feu", dans: ["carnet", "page dragon.txt \"ailes : 2\"", "photo \"Premier vol\"", "{", "@", "} > /dev/null 2>&1", "git branch --show-current"] },
      indices: [
        "Basculer, c'est <em>switch</em>.",
        "Il manque une petite option.",
        "<em>c</em>, comme « créer »."
      ],
      reussite: "Il y a maintenant deux Brouillon : un ici, un là-bas. Celui de là-bas déglutit. « Quand vous voulez, dit-il. Non. Barre ça. Attendez un peu. »",
      trouve: "<code>git switch -c</code> et un nom : créer et basculer d'un coup."
    },
    {
      type: "toucher",
      recit: "Du feu orange, comme celui de Tison. Sur l'autre page, on entend « fouf ». Une aile entière part en fumée. Rature prend la photo quand même, pour s'en souvenir. Puis elle revient.",
      demande: "Et ici, sur <code>master</code>, que dit la page ?",
      montre: ["echo \"feu : orange\" >> dragon.txt", "git commit -am \"Feu orange. Ne pas refaire.\"", "git switch master"],
      choix: [
        { t: "Feu orange, comme là-bas", non: "La photo est restée sur l'autre branche. Celle-ci n'a pas bougé." },
        { t: "Deux ailes, pas de feu : rien n'a changé", oui: true },
        { t: "Plus rien : elle a brûlé aussi", non: "C'est justement pour éviter cela qu'on a changé de page." }
      ],
      preuve: { lang: "bash", sortie: "ailes : 2", dans: ["carnet", "page dragon.txt \"ailes : 2\"", "photo \"Premier vol\"", "git switch -qc essai-feu", "{", "@", "} > /dev/null 2>&1", "cat dragon.txt"] },
      indices: [
        "Sur quelle branche la photo a-t-elle été prise ?",
        "<code>master</code> n'a rien reçu.",
        "En basculant, les fichiers changent sous nos yeux."
      ],
      reussite: "Ici, Brouillon finit sa tartine. Il a ses deux ailes. « Alors ? Ça a marché ? » Tison ouvre la bouche. Rature lui marche sur la queue.",
      trouve: "Un commit reste sur sa branche. Les autres n'en savent rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Deuxième essai, là-bas, avec l'encre de l'encrier. Bleu. Froid. Il éclaire, et il ne brûle rien. Rature a pris la photo. On est encore sur <code>essai-feu</code>.",
      demande: "En deux commandes : reviens sur <code>master</code>, et ramènes-y le travail d'<code>essai-feu</code>.",
      reponses: ["git switch master\ngit merge essai-feu", "git checkout master\ngit merge essai-feu"],
      faux: [
        { t: "git merge essai-feu", non: "Tu es déjà sur <code>essai-feu</code> : tu la fusionnes avec elle-même. On se place d'abord sur celle qui reçoit." },
        { t: "git merge master", non: "Dans l'autre sens : tu ramènes <code>master</code> dans l'essai. Et elle n'a rien de neuf." },
        { t: "git switch master", non: "Te voilà du bon côté. Mais le feu est resté là-bas." },
        { t: "git merge essai-feu\ngit switch master", non: "On fusionne là où l'on se trouve. Déplace-toi d'abord." }
      ],
      preuve: { lang: "bash", affiche: true, sortie: "ailes : 2\nfeu : bleu", dans: ["carnet", "page dragon.txt \"ailes : 2\"", "photo \"Premier vol\"", "git switch -qc essai-feu", "echo \"feu : bleu\" >> dragon.txt", "photo \"Feu bleu\"", "{", "@", "} > /dev/null 2>&1", "[ \"$(git branch --show-current)\" = master ]", "cat dragon.txt"] },
      indices: [
        "D'abord, aller sur la branche qui va recevoir.",
        "Ensuite, nommer celle qu'on veut ramener.",
        "Basculer, puis fusionner : <em>switch</em>, <em>merge</em>."
      ],
      reussite: "Une petite flamme bleue se met à danser au bout de son museau. Tout l'atelier devient clair. « Barre rien, chuchote Brouillon. Surtout, barre rien. »"
    }
  ],
  fin: "Personne ne parle. On regarde la flamme. Puis on frappe à la porte, trois coups, exactement espacés. Un homme tout blanc se tient sur le seuil. Des gants. Pas un pli. Deux jours d'avance. « Bonjour, Net », dit Rature. Elle n'a pas dit « Maître ».",
  acquis: "Tu sais essayer une idée sur une branche, et la ramener quand elle est bonne.",
  suite: "« Montrez-moi ce qui est fini », dit-il. Au Moulin-à-Mots, rien n'est fini. Il n'y a que des choses en train de l'être. Il sort de sa poche une allumette, et un petit papier. Sur le papier, un mot. Un mot que quelqu'un avait oublié de changer."
};
