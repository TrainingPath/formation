/* Leçon 3 — « Un dragon au brouillon », épisode 3 : git add, git commit, et la modification qu'on oublie d'ajouter.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un dragon au brouillon",
  titre: "La queue n'était pas sur la photo",
  decor: "atelier-3",
  avant: "Le carnet de Brouillon est ouvert, et il est vide. Il reste huit jours avant que Maître Net ne vienne brûler tout ce qui n'est pas fini.",
  debut: "Ce que Rature écrit sur la page, Brouillon le devient, tout de suite. Mais le carnet, lui, ne retient que ce qu'on lui montre. D'abord on choisit ce qui doit être sur la photo. Ensuite, on la prend. « Et si on oublie de choisir ? » demande Tison.",
  but: "Donne à Brouillon sa seconde aile, et prends-le en photo.",
  etapes: [
    {
      type: "ordonner",
      recit: "L'aile est écrite d'un trait. Brouillon retient son souffle, ce qui, pour du papier, fait un bruit de tiroir.",
      demande: "Mets les trois gestes dans l'ordre.",
      morceaux: [
        "echo \"ailes : 2\" > dragon.txt",
        "git add dragon.txt",
        "git commit -m \"Ajout de la seconde aile\""
      ],
      preuve: { lang: "bash", sortie: "ailes : 2", dans: ["carnet", "{", "@", "} > /dev/null", "git show HEAD:dragon.txt"] },
      indices: [
        "On ne peut pas choisir un fichier qui n'existe pas.",
        "<code>add</code> choisit ce qui sera sur la photo.",
        "<code>commit</code> la prend."
      ],
      reussite: "Clac. Une image se colle sur la première page : un petit dragon, deux ailes, l'air étonné. Dessous, la légende. Il la relit neuf fois.",
      trouve: "Écrire, <code>git add</code>, <code>git commit</code> : dans cet ordre."
    },
    {
      type: "toucher",
      recit: "Rature est lancée. Elle ajoute les ailes, puis, dans la foulée, une queue. Clac. Elle va se coucher, contente.",
      demande: "Qu'y a-t-il sur la photo ?",
      montre: ["echo \"ailes : 2\" > dragon.txt", "git add dragon.txt", "echo \"queue : 1\" >> dragon.txt", "git commit -m \"Ailes et queue\""],
      choix: [
        { t: "Les ailes et la queue, comme dit la légende", non: "La légende dit ce qu'elle voulait. La photo montre ce qui a été choisi." },
        { t: "La queue seulement", non: "C'est l'inverse : la queue est arrivée trop tard." },
        { t: "Les ailes seulement : la queue a été écrite après <code>git add</code>", oui: true }
      ],
      preuve: { lang: "bash", sortie: "ailes : 2", dans: ["carnet", "{", "@", "} > /dev/null", "git show HEAD:dragon.txt"] },
      indices: [
        "Regarde ce qui a été écrit <em>entre</em> les deux commandes Git.",
        "<code>git add</code> prend le fichier dans l'état où il est à ce moment-là.",
        "Un seul <code>git add</code>, et il est venu avant la queue."
      ],
      reussite: "Le lendemain, elle veut revoir Brouillon tel qu'il est dans le carnet. Il se rassoit et tombe sur le derrière. Plus de queue.",
      trouve: "Un commit ne prend que ce qui a été ajouté : après chaque changement, on refait <code>git add</code>."
    },
    {
      type: "toucher",
      recit: "Elle réécrit la queue. Reste la légende. Tison propose « modif ». C'est court, c'est vrai, et dans six mois cela ne dira rien à personne.",
      demande: "Quelle légende choisir ?",
      choix: [
        { t: "« ça marche enfin »", non: "Qu'est-ce qui marche ? Et qu'est-ce qui ne marchait pas ?" },
        { t: "« Ajout de la queue, oubliée hier »", oui: true },
        { t: "« changements du mardi »", non: "La date est déjà sur la photo. Il manque ce qui a changé." }
      ],
      indices: [
        "On la relira sans se souvenir de rien.",
        "Elle doit dire ce qui a changé.",
        "Une photo, une idée, une phrase."
      ],
      reussite: "« Oubliée hier », relit Brouillon. « Donc on a le droit de l'écrire, quand on s'est trompé ? » Rature ne répond pas tout de suite.",
      trouve: "Un bon message dit ce qui change. Un commit, une idée."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Brouillon a retrouvé sa queue, dans <code>dragon.txt</code>. Il la tient à deux pattes. Cette fois, il veut voir les deux gestes de ses propres yeux.",
      demande: "En deux commandes : choisis <code>dragon.txt</code>, puis prends la photo, avec le message « Retour de la queue ».",
      reponses: [
        "git add dragon.txt\ngit commit -m \"Retour de la queue\"",
        "git add .\ngit commit -m \"Retour de la queue\"",
        "git commit -am \"Retour de la queue\"",
        "git commit -a -m \"Retour de la queue\""
      ],
      faux: [
        { t: "git commit -m \"Retour de la queue\"", non: "Rien n'a été choisi : la photo serait celle d'hier. Git refuse de la prendre." },
        { t: "git add dragon.txt", non: "La pose est bonne. Il ne reste qu'à prendre la photo." },
        { t: "git commit -m \"Retour de la queue\"\ngit add dragon.txt", non: "Tu prends la photo, puis tu choisis ce qu'il fallait y mettre." },
        { t: "git add \"Retour de la queue\"", non: "<code>add</code> attend un fichier. Le message va avec l'autre commande, derrière <code>-m</code>." }
      ],
      preuve: { lang: "bash", sortie: "Retour de la queue\nailes : 2\nqueue : 1", dans: ["carnet", "page dragon.txt \"ailes : 2\"", "photo \"Ajout des ailes\"", "echo \"queue : 1\" >> dragon.txt", "{", "@", "} > /dev/null", "git log -1 --format=%s", "git show HEAD:dragon.txt"] },
      indices: [
        "Un geste pour choisir, un geste pour photographier.",
        "Le premier nomme le fichier.",
        "Le second porte <code>-m</code>, puis le message entre guillemets."
      ],
      reussite: "Clac. Deux ailes, une queue. Brouillon saute du bureau, bat des ailes, et vole. Trois centimètres. Il atterrit sur le nez, ravi."
    }
  ],
  fin: "Le soir, Rature souffle la lampe. Dans le carnet, trois photos se suivent. Brouillon les regarde dans le noir, une par une, longtemps. « Celui-là, chuchote-t-il devant la première, il a l'air d'avoir peur. » Personne ne l'entend. Enfin, c'est ce qu'il croit.",
  acquis: "Tu sais choisir ce qui part dans un commit, et le prendre avec un bon message.",
  suite: "Au matin, quelque chose a changé. Rature en mettrait sa main à couper. La page n'est pas tout à fait comme elle l'a laissée. Elle ne sait pas dire quoi. Le carnet, lui, le sait. Il suffit de le lui demander."
};
