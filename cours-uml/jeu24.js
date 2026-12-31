/* Jour 24 — « Il ne manque rien », épisode 24 : les parties d'un tout, délégation et assemblage, un port mal placé, l'intérieur du comptoir.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Trente centimètres",
  decor: "voeux-comptoir",
  decorFin: "voeux-dernier",
  avant: "Il avait mis son papier au comptoir. Pas plus loin. Il reste mille deux cent quatre-vingts tiroirs, et une seule nuit.",
  debut: "Vendredi soir. À vingt heures, les équipes descendent. Toi, tu restes en haut, avec Tison et un tournevis. Le comptoir est en chêne. Il est là depuis toujours, on y pose ses gants et l'on n'y pense plus. On enlève la première vis. Il y a tout un monde, là-dedans.",
  but: "Ouvrir une boîte, et voir de quoi elle est faite.",
  etapes: [
    {
      type: "toucher",
      recit: "Derrière la planche : un entonnoir, un rouleau, et un petit bac où attendent des papiers. « On les ajoute au plan des classes ? » demande Tison. Non. Eux, on ne les voit que si l'on ouvre celui-ci.",
      demande: "Comment appelle-t-on ces morceaux, à l'intérieur du comptoir ?",
      choix: [
        { t: "Des ports", non: "Un port est sur la bordure : c'est par là qu'on entre. Eux sont dedans." },
        { t: "Des paquetages", non: "Un paquetage range des choses qui vont ensemble. Ici, des pièces travaillent ensemble, dans une boîte." },
        { t: "Des parties : <code>bac : Bac</code>", oui: true },
        { t: "Des acteurs", non: "Le rouleau ? Il est modeste, et il est dedans. Un acteur est toujours dehors." }
      ],
      indices: [
        "On les note comme un objet : un nom, deux points, un type.",
        "Ils existent avec le comptoir, et ils s'en vont avec lui.",
        "Le tout, et ses…"
      ],
      reussite: "Des parties. Une composition, vue de l'intérieur. Dans le bac, il y a aussi un bouton, deux miettes et un noyau de cerise. On les note, à tout hasard.",
      trouve: "Structure composite : l'intérieur d'un classifieur, avec ses parties, <code>nom : Type</code>."
    },
    {
      type: "toucher", code: true,
      recit: "En bas, on entend les équipes : « ouvre — lis — replie ». En haut, tu suis le chemin d'un papier avec le doigt. Il entre par la fente, sur la bordure. Et il tombe dans la première pièce.",
      demande: "Quel trait relie la fente à l'intérieur ?",
      montre: ["component \"Comptoir\" as C {", "  portin \"fente\" as P", "  [entonnoir : Entonnoir] as E", "  [bac : Bac] as B", "  E -- B", "  @", "}"],
      choix: [
        { t: "E - B", non: "Deux pièces du dedans, entre elles : un assemblage, et il y est déjà. La fente, elle, ne mène toujours nulle part." },
        { t: "P - E", oui: true },
        { t: "P - B", non: "Droit dans le bac ? Le papier arriverait à plat. Et l'entonnoir se demanderait à quoi il sert." }
      ],
      preuve: { lang: "uml", sortie: "un papier entre par la fente | entonnoir : Entonnoir → bac : Bac", file: [{ dit: "un papier entre par la fente", entre: "fente" }] },
      indices: [
        "Un bout sur la bordure, l'autre dedans.",
        "Le port ne fait rien lui-même : il passe à quelqu'un.",
        "À la première pièce du chemin."
      ],
      reussite: "Délégation : le port reçoit, et il passe le papier à quelqu'un. Assemblage : deux pièces, entre elles. Tison laisse tomber un ticket de bus dans la fente. On l'entend arriver.",
      trouve: "Délégation : d'un port vers une partie. Assemblage : entre deux parties."
    },
    {
      type: "ecrire",
      recit: "« Et si l'on est petit ? » dit Tison. Debout devant le comptoir, le ticket à la main, il ne voit pas la fente. Tu sors un mètre. En bas, une lanterne s'arrête, un petit garçon attend, un tiroir coince.",
      demande: "La fente a trois mesures. À quelle hauteur est-elle, en centimètres ?",
      montre: ["# comptoir, coupe de côté", "# sol au premier rayon :  45", "# rayon au tiroir caisse : 60", "# caisse à la fente :      35"],
      reponses: ["140"],
      faux: [
        { t: "110", non: "C'est la taille de quelqu'un qu'on connaît. Pas celle de la fente. Additionne les trois." },
        { t: "105", non: "Il manque le dernier morceau, de la caisse à la fente." }
      ],
      preuve: { lang: "python", dans: ["import re", "print(sum(map(int, re.findall(r\": +(\\d+)\", \"\"\"", "@", "\"\"\"))))"], sortie: "140" },
      indices: [
        "Trois morceaux, empilés.",
        "Commence par les deux du bas : cent cinq.",
        "Encore trente-cinq."
      ],
      reussite: "Un mètre quarante. Tison regarde le trait que M. Dessous a fait au mur, il y a quinze jours : un mètre dix. « Sur la pointe des pieds ? » Tu essaies avec un balai. Non.",
      trouve: "Un port est un point de passage : encore faut-il pouvoir l'atteindre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il faut le dessiner, pour que tout le monde voie. L'intérieur entier : la fente, l'entonnoir, le rouleau, le bac. Un papier qui entre. Et dehors, au pied du chêne, rien. Le sol.",
      demande: "Écris les trois traits, dans l'ordre du papier : la fente vers l'entonnoir, puis l'entonnoir, le rouleau, le bac.",
      montre: ["component \"Comptoir\" as C {", "  portin \"fente\" as P", "  [entonnoir : Entonnoir] as E", "  [rouleau : Rouleau] as R", "  [bac : Bac] as B", "  @", "}"],
      reponses: ["P - E\nE -- R\nR -- B"],
      faux: [
        { t: "P - E\nP - R\nP - B", non: "Trois chemins depuis la fente ? Le papier devrait se couper en trois. On n'a retrouvé que des papiers entiers." },
        { t: "E -- R\nR -- B", non: "Les pièces se parlent très bien. Mais rien ne vient de la fente : il manque la délégation." },
        { t: "P - B\nB -- R\nR -- E", non: "À l'envers : le papier remonte. On l'a vu une fois, un jour de grand vent." }
      ],
      preuve: { lang: "uml", sortie: "un papier entre par la fente | entonnoir : Entonnoir → rouleau : Rouleau → bac : Bac", file: [{ dit: "un papier entre par la fente", entre: "fente" }] },
      indices: [
        "Une délégation, puis deux assemblages.",
        "Sers-toi des lettres : <code>P</code>, <code>E</code>, <code>R</code>, <code>B</code>.",
        "Chacun touche seulement le suivant."
      ],
      reussite: "Un papier qui entre par la fente va jusqu'au bac. Toujours. Un papier qui n'entre pas… Tison se penche. Entre le chêne et le carrelage, deux doigts d'espace. Dedans, rien. Une bille."
    }
  ],
  fin: "En bas, plus un bruit. Trois heures sept. Le dernier tiroir s'ouvre. On retient son souffle. Le papier se déplie. On attend. Il se replie, dans les mêmes plis, et le tiroir se referme, très doucement. « Il ne manque rien », dit Mlle Pie. Elle pleure.",
  acquis: "Tu sais ouvrir un classifieur : ses parties, ses ports, et ce qui les relie.",
  suite: "Tison est resté devant son mètre. « Il ne s'est pas tassé », dit-il. On se tourne vers lui. « En 1968, il mesurait déjà un mètre dix. Il n'avait pas fini de grandir. » Il rouvre le registre, à la dernière ligne. « <em>Désiré, 7.</em> Ce n'est pas un tiroir. C'est son âge. »"
};
