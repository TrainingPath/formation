/* Jour 9 — « Il ne manque rien », épisode 9 : les deux bouts d'une association, la navigabilité, l'association réflexive, la classe-association.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Un trou dans le bruit",
  decor: "voeux-echo",
  decorFin: "voeux-montres",
  avant: "Un vœu ne se défait que si celui qui l'a écrit le relit à voix haute. Et chaque nuit, quelqu'un relit tous les vœux de la banque.",
  debut: "Jeudi. M. Dessous a écouté toute la nuit. Une chauve-souris voit avec les oreilles : elle crie, et le bruit lui revient. « Il est revenu de partout, dit-il. Sauf d'un endroit, devant les tiroirs. Un trou dans le bruit. Un mètre dix de haut. » Blindé note : « Suspect : un trou. »",
  but: "Relier les classes, et ne pas se tromper de bout.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "On dessine ce qu'on sait. Penchés sur la feuille : Blindé, la directrice, un petit garçon, Mlle Pie. Un tiroir garde un vœu, ou rien. Et un vœu est dans un tiroir, toujours. « Toujours », dit Mlle Pie, qui les a comptés.",
      demande: "Quel trait dit cela ?",
      montre: ["class Tiroir", "class Voeu", "@"],
      choix: [
        { t: "Tiroir \"0..1\" -- \"1\" Voeu", non: "À l'envers : le tiroir vide serait interdit, et un vœu pourrait traîner dehors. « Dehors ! » répète Mlle Pie, horrifiée." },
        { t: "Tiroir \"1\" -- \"0..1\" Voeu", oui: true },
        { t: "Tiroir \"1\" -- \"0..*\" Voeu", non: "Plusieurs dans le même tiroir ? Ils se mélangent. On a eu un chien qui volait et une grand-mère qui aboyait." }
      ],
      preuve: { lang: "uml", file: [
        { dit: "le tiroir 7 reçoit un vœu", relie: ["Tiroir 7", "Voeu a"] },
        { dit: "le tiroir 7 en reçoit un second", relie: ["Tiroir 7", "Voeu b"], non: true },
        { dit: "le tiroir 8 reste vide", sans: ["Tiroir 8", "Voeu"] },
        { dit: "un vœu qui n'est dans aucun tiroir", sans: ["Voeu c", "Tiroir"], non: true }
      ] },
      indices: [
        "Pose le doigt sur un nombre : il compte la classe qu'il touche.",
        "Combien de vœux pour un tiroir ? C'est ce nombre-là qui va contre <code>Voeu</code>.",
        "Zéro ou un vœu par tiroir, et exactement un tiroir par vœu."
      ],
      reussite: "« Un vœu sans tiroir, dit Mlle Pie, cela n'existe pas. » Le plan est d'accord. Tout le monde est d'accord. On passe à la suite.",
      trouve: "Le nombre compte la classe qu'il touche, pour un seul objet de celle d'en face."
    },
    {
      type: "toucher", code: true,
      recit: "« Et depuis un client, on retrouve son vœu ? » demande Tison. « Surtout pas, dit la directrice. C'est le règlement. Le vœu sait qui l'a écrit. Le client, lui, n'a plus aucun moyen de savoir où il est. »",
      demande: "Dessine ce sens unique.",
      montre: ["class Client", "class Voeu", "@"],
      choix: [
        { t: "Client -- Voeu", non: "Un trait nu se parcourt dans les deux sens. Ils viendraient tous vérifier, le dimanche." },
        { t: "Client --> Voeu", non: "Cette flèche-là mène droit au vœu. C'est ce que le règlement interdit." },
        { t: "Voeu --> Client", oui: true }
      ],
      preuve: { lang: "uml", file: [
        { dit: "on a un vœu, on cherche son client", va: ["Voeu", "Client"] },
        { dit: "on a un client, on cherche son vœu", va: ["Client", "Voeu"], non: true }
      ] },
      indices: [
        "La flèche montre où l'on peut aller.",
        "On part de celui qui sait.",
        "Du vœu, on arrive au client. Pas l'inverse."
      ],
      reussite: "« Donc, dit Tison lentement, si je cherchais mon vœu à moi, il faudrait que j'ouvre… » Il regarde les murs. Quatorze millions de petites poignées. « … tout. »",
      trouve: "<code>A --> B</code> : de A, on va à B, et pas l'inverse. Un trait nu : dans les deux sens."
    },
    {
      type: "toucher", code: true,
      recit: "On se tait un moment. Puis Blindé tousse. « Il prend toujours le suivant », dit-il. Un tiroir en a un avant lui, et un après. Sauf le tout premier. Et sauf le dernier.",
      demande: "Comment relier un tiroir… à un tiroir ?",
      montre: ["class Tiroir", "@"],
      choix: [
        { t: "Tiroir \"0..1 precedent\" -- \"0..1 suivant\" Tiroir", oui: true },
        { t: "Tiroir \"1 precedent\" -- \"1 suivant\" Tiroir", non: "Le dernier n'a pas de suivant. C'est bien ce qui inquiète : il y en aura un dernier." },
        { t: "Tiroir \"0..1\" -- \"0..1\" Tiroir", non: "Sans les rôles, on ne sait plus lequel des deux est devant. Il irait à reculons." }
      ],
      preuve: { lang: "uml", file: [
        { dit: "le tiroir 2 suit le tiroir 1", relie: ["Tiroir 1", "Tiroir 2"], par: "suivant" },
        { dit: "le tiroir 3 suit le tiroir 2", relie: ["Tiroir 2", "Tiroir 3"], par: "suivant" },
        { dit: "le tiroir 3 suit aussi le tiroir 1", relie: ["Tiroir 1", "Tiroir 3"], par: "suivant", non: true },
        { dit: "rien ne suit le tiroir 3", sans: ["Tiroir 3", "Tiroir"], par: "suivant" }
      ] },
      indices: [
        "Le trait part d'une classe, et il y revient.",
        "Aux deux bouts, c'est le même mot. Il faut donc dire qui est qui.",
        "Celui du bout n'a pas de voisin d'un côté : zéro doit être permis."
      ],
      reussite: "Un premier, un dernier, et une file entre les deux. « Alors on sait où il sera ce soir », dit Blindé. Tout le monde se tourne vers lui. Il a l'air aussi surpris que nous.",
      trouve: "Association réflexive : une classe reliée à elle-même. Les rôles disent qui est qui."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Ce soir, douze gardiens se relaieront, de porte en porte. On notera l'heure de chaque passage. Chez le gardien ? Il en fait plusieurs. Chez la porte ? Elle en voit plusieurs. L'heure n'est à aucun des deux.",
      demande: "Relie <code>Gardien</code> et <code>Porte</code> : plusieurs de chaque côté, peut-être aucun. Puis accroche <code>Ronde</code> à leur couple.",
      montre: ["class Gardien", "class Porte", "class Ronde {", "  - heure : Integer", "}", "@"],
      reponses: ["Gardien \"0..*\" -- \"0..*\" Porte\n(Gardien, Porte) .. Ronde"],
      faux: [
        { t: "Gardien \"0..*\" -- \"0..*\" Porte\nGardien -- Ronde", non: "L'heure serait au gardien, sans qu'on sache devant quelle porte. « J'étais quelque part », dirait-il." },
        { t: "Gardien \"1\" -- \"0..*\" Porte\n(Gardien, Porte) .. Ronde", non: "Une porte n'aurait qu'un seul gardien : pas de relève. Il est solide, mais quand même." },
        { t: "(Gardien, Porte) .. Ronde", non: "Accrochée à quoi ? Il faut d'abord un trait entre les deux, avec ses nombres." }
      ],
      preuve: { lang: "uml", sortie: "Blindé passe devant la porte 1 | ✓\nBlindé passe devant la porte 2 | ✓\nNorbert passe devant la porte 1 | ✓\nOctave est en congé | ✓\npersonne ne passe devant la porte 9 | ✓\noù écrit-on l'heure d'un passage ? | ✓ dans Ronde", file: [
        { dit: "Blindé passe devant la porte 1", relie: ["Gardien Blindé", "Porte 1"] },
        { dit: "Blindé passe devant la porte 2", relie: ["Gardien Blindé", "Porte 2"] },
        { dit: "Norbert passe devant la porte 1", relie: ["Gardien Norbert", "Porte 1"] },
        { dit: "Octave est en congé", sans: ["Gardien Octave", "Porte"] },
        { dit: "personne ne passe devant la porte 9", sans: ["Porte 9", "Gardien"] },
        { dit: "où écrit-on l'heure d'un passage ?", couple: ["Gardien", "Porte"], garde: "heure" }
      ] },
      indices: [
        "Deux lignes. La première est un trait plein, avec une étoile à chaque bout.",
        "Un couple s'écrit entre parenthèses, avec une virgule : <code>(A, B)</code>.",
        "Du couple à sa classe, le trait est pointillé : <code>..</code>"
      ],
      reussite: "Chaque passage a son heure, rien qu'à lui. Blindé relit la classe <code>Ronde</code> trois fois, puis il va la montrer aux onze autres. Personne n'avait jamais fait un rectangle pour eux."
    }
  ],
  fin: "Vendredi matin. Les six cent quarante tiroirs ont été ouverts, un par minute, sous les yeux de douze gardiens. « Ils se sont ouverts tout seuls », dit Norbert. Il réfléchit. « On était un peu serrés. À un moment, on s'est poussés pour faire de la place. — À qui ? » Il ne sait plus.",
  acquis: "Tu sais relier des classes : combien, dans quel sens, avec quels rôles.",
  suite: "Maître Toujours repasse, avec un catalogue de broyeurs. « Je ne scelle que le 26, soit. Mais on peut détruire tout de suite. C'est encore plus propre. » Au sous-sol, Épargne relève la tête. « Détruire un vœu, dit-elle. Demandez-moi donc ce qui part avec. »"
};
