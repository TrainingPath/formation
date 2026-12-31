/* Leçon 8 — « Un dragon au brouillon », épisode 8 : les tags, les numéros de version, et l'étiquette qui ne bouge pas.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un dragon au brouillon",
  titre: "Une étiquette, ça ne bouge plus",
  decor: "moulin-vol",
  avant: "Brouillon avait percé le toit du moulin. Une photo de plus dans le carnet a défait la bêtise, sans rien effacer. Il a retrouvé sa taille : trois pommes. Il reste trois jours.",
  debut: "Ce matin, il a volé. Pour de bon : de la charpente au saule, et du saule à la charpente, en ne perdant que deux virgules. Rature a pleuré un peu, ce qui fait des taches. « Cette photo-là, il lui faut un nom. Un vrai. Pas sept signes au hasard. »",
  but: "Donne un nom au jour où Brouillon a volé.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "On peut coller un simple bout de papier. Mais pour un premier vol, Rature veut une belle étiquette : avec la date, sa signature, et une phrase.",
      demande: "Quelle commande colle cette étiquette sur la dernière photo ?",
      montre: ["@"],
      choix: [
        { t: "git commit -a v1.0 -m \"Premier vol\"", non: "C'est encore une photo. Celle qu'on veut nommer est déjà prise." },
        { t: "git tag -a v1.0 -m \"Premier vol\"", oui: true },
        { t: "git tag -m v1.0 \"Premier vol\"", non: "Le nom et le message ont échangé leurs places." },
        { t: "git branch v1.0", non: "Une branche bouge avec les photos suivantes. On veut quelque chose de fixe." }
      ],
      preuve: { lang: "bash", sortie: "v1.0 Premier vol", dans: ["carnet", "page dragon.txt \"vol : oui\"", "photo \"Il a vole\"", "{", "@", "} > /dev/null", "git tag -n1 | tr -s ' '"] },
      indices: [
        "Étiquette, en anglais.",
        "<code>-a</code> pour une étiquette complète, puis son nom.",
        "<code>-m</code>, puis la phrase entre guillemets."
      ],
      reussite: "Une étiquette dorée. v1.0. Brouillon la relit de très près. « C'est moi, ça ? » C'est la première fois qu'on l'appelle autrement.",
      trouve: "<code>git tag -a</code>, un nom, <code>-m</code>, un message : l'étiquette d'une version."
    },
    {
      type: "toucher",
      recit: "Trois nombres : le grand changement, la nouveauté, la réparation. Rature vient de redresser une griffe dessinée à l'envers. Rien de neuf, rien de cassé.",
      demande: "Il était en <code>v1.0.0</code>. Il devient ?",
      choix: [
        { t: "<code>v2.0.0</code>", non: "Le premier nombre monte quand on casse quelque chose. Là, on a réparé." },
        { t: "<code>v1.1.0</code>", non: "Celui du milieu, c'est pour une nouveauté. Une griffe à l'endroit n'en est pas une." },
        { t: "<code>v1.0.1</code>", oui: true }
      ],
      indices: [
        "Majeur, mineur, correctif : dans cet ordre.",
        "Une réparation, c'est un correctif.",
        "C'est le dernier nombre qui bouge."
      ],
      reussite: "« Et si j'apprends le violon ? » demande Brouillon. Ce serait <code>v1.1.0</code>. « Et si je deviens un crocodile ? » On ne répond pas.",
      trouve: "Majeur : on casse. Mineur : on ajoute. Correctif : on répare."
    },
    {
      type: "toucher",
      recit: "Il a eu envie de moustaches neuves. Rature les écrit, prend la photo. Brouillon cherche aussitôt son étiquette dorée, pour voir si elle l'a suivi.",
      demande: "Quelle photo <code>v1.0</code> désigne-t-elle, maintenant ?",
      montre: ["git tag v1.0", "echo \"moustaches : 8\" >> dragon.txt", "git commit -am \"Moustaches neuves\""],
      choix: [
        { t: "Moustaches neuves", non: "C'est la dernière photo. Mais l'étiquette a été collée avant." },
        { t: "Premier vol", oui: true },
        { t: "Les deux", non: "Une étiquette, une photo." }
      ],
      preuve: { lang: "bash", dans: ["carnet", "page dragon.txt \"vol : oui\"", "photo \"Premier vol\"", "{", "@", "} > /dev/null", "git log -1 --format=%s v1.0"] },
      indices: [
        "Quelle était la dernière photo, au moment de coller ?",
        "Une étiquette ne suit pas.",
        "Elle dit : « ce jour-là », pour toujours."
      ],
      reussite: "« Elle ne bouge plus ? — Plus jamais. C'est fait pour. » Il regarde l'étiquette, puis ses nouvelles moustaches. Il a l'air de calculer quelque chose.",
      trouve: "Un tag est figé : il désigne la même photo pour toujours."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tant qu'on y est, Rature veut marquer aussi le jour où il a eu deux ailes. Un simple bout de papier suffira. La photo est ancienne, mais elle a un numéro.",
      demande: "Colle <code>v0.9</code> sur « Ajout de la seconde aile », sans message.",
      montre: ["35298e0 Premier vol", "7a16e81 Retour de la queue", "ad348e6 Ajout de la seconde aile", "8de50ab Création de Brouillon"],
      reponses: ["git tag v0.9 ad348e6", "git tag v0.9 HEAD~2"],
      faux: [
        { t: "git tag v0.9", non: "Sans rien préciser, tu l'as collée sur la dernière photo." },
        { t: "git tag ad348e6 v0.9", non: "D'abord le nom de l'étiquette, ensuite la photo." },
        { t: "git tag v0.9 7a16e81", non: "Une ligne trop haut : celle-là, c'est la queue." },
        { t: "git commit v0.9 ad348e6", non: "On ne prend pas de photo : on en nomme une." }
      ],
      preuve: { lang: "bash", avant: ["carnet", "page dragon.txt \"ailes : 1\"", "photo \"Création de Brouillon\"", "page dragon.txt \"ailes : 2\"", "photo \"Ajout de la seconde aile\"", "echo \"queue : 1\" >> dragon.txt", "photo \"Retour de la queue\"", "echo \"vol : oui\" >> dragon.txt", "photo \"Premier vol\""], ecran: ["git log --oneline"], dans: ["{", "@", "} > /dev/null", "git log -1 --format=%s v0.9"], sortie: "Ajout de la seconde aile" },
      indices: [
        "Pas d'option : un bout de papier tout simple.",
        "Le nom de l'étiquette, puis le numéro de la photo.",
        "Le numéro est au début de la bonne ligne."
      ],
      reussite: "Deux étiquettes dans le carnet. On peut passer de l'une à l'autre et voir tout ce qui a poussé entre les deux. Brouillon trouve qu'il a beaucoup changé. En bien."
    }
  ],
  fin: "« Désormais, annonce-t-il, appelez-moi v1.0. » Un silence. « Ça ne bougera plus jamais ? — Plus jamais, dit Rature. — Même si j'apprends le violon ? — Même. » Il réfléchit. Il a encore des tas de choses à corriger. « Alors non. Brouillon, c'est très bien. »",
  acquis: "Tu sais nommer une version, choisir son numéro, et étiqueter une vieille photo.",
  suite: "Une seconde lettre est arrivée. « J'avance ma visite. N. » L'écriture est toujours aussi parfaite. Brouillon renifle le papier, longuement. « C'est drôle, dit-il. Il sent comme moi. » Rature lui reprend la lettre des pattes. Un peu trop vite."
};
