/* Jour 6 — « Il ne manque rien », épisode 6 : bifurcation ou décision, fork, les couloirs, une jonction qui attend tout le monde.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Un jeton de plus",
  decor: "voeux-muguet",
  decorFin: "voeux-barre",
  avant: "Plus personne ne reste coincé devant un tiroir. Blindé a même le droit de bâiller.",
  debut: "Lundi 1er mai, jour férié. La banque est fermée. Restent dedans la directrice, Blindé, Mlle Pie, Tison et toi. Sur le bureau, quelqu'un a posé un brin de muguet. « J'en ai un tous les ans, dit la directrice. Je n'ai jamais su de qui. »",
  but: "Faire plusieurs choses en même temps, et s'attendre.",
  etapes: [
    {
      type: "toucher",
      recit: "Sur le trottoir, devant l'écriteau <em>Fermé</em> : une marchande de fleurs, deux clients qui lisent mal, un petit garçon, un chien. Dedans, chaque matin, on allume les lampes, et l'on couche M. Dessous. Les deux, toujours.",
      demande: "Comment dessine-t-on ces deux chemins ?",
      choix: [
        { t: "Un losange : on choisit l'un des deux", non: "Un matin on aurait la lumière, le lendemain on coucherait M. Dessous, dans le noir. Il ne ferait pas la différence, mais nous, si." },
        { t: "Une barre épaisse : les deux se font", oui: true },
        { t: "Un losange, avec <code>[sinon]</code>", non: "Sinon quoi ? Il n'y a rien à choisir : on fait les deux." },
        { t: "Une barre épaisse, avec une condition sur chaque flèche", non: "Une condition à la sortie d'une barre, c'est une faute : tous les chemins sont suivis." }
      ],
      indices: [
        "À la fin de la matinée, combien de ces deux choses auront été faites ?",
        "« Ou bien », c'est un losange. « Et », c'est autre chose.",
        "On l'appelle aussi une fourche."
      ],
      reussite: "Et… et… : une bifurcation. M. Dessous monte se coucher au lustre, la tête en bas. « Deux choses en même temps, dit-il, c'est une de trop. »",
      trouve: "Combien de chemins seront suivis ? Un seul : décision. Tous : bifurcation."
    },
    {
      type: "toucher", code: true,
      recit: "On l'écrit. La barre s'ouvre, les deux choses avancent chacune de leur côté, et la barre se referme quand elles sont finies toutes les deux.",
      demande: "Quel mot commence le deuxième chemin ?",
      montre: ["start", ":Tourner la clé;", "fork", "  :Allumer les lampes;", "@", "  :Coucher M. Dessous;", "end fork", ":Ouvrir le guichet;", "stop"],
      choix: [
        { t: "else (sinon)", non: "C'est un mot de losange. Ici, on ne choisit pas." },
        { t: "end fork", non: "La barre se refermerait déjà. M. Dessous attendrait son tour, et le second <code>end fork</code> ne fermerait rien." },
        { t: "fork again", oui: true }
      ],
      preuve: { lang: "uml", sortie: "un matin comme les autres | Tourner la clé → [ Allumer les lampes ‖ Coucher M. Dessous ] → Ouvrir le guichet → ■", file: [
        { dit: "un matin comme les autres", joue: [] }
      ] },
      indices: [
        "On refait une branche, à côté de la première.",
        "C'est le mot du début, avec « encore » en anglais.",
        "Le mot qui referme la barre est déjà écrit, plus bas."
      ],
      reussite: "Le guichet n'ouvre que lorsque les deux sont faites. Pas avant. « Cela s'appelle une jonction, dit Mlle Pie. Elle attend tout le monde. C'est la seule, ici, qui attend tout le monde. »",
      trouve: "<code>fork</code>, <code>fork again</code>, <code>end fork</code> : tout avance ensemble, puis on s'attend."
    },
    {
      type: "ecrire",
      recit: "Le soir, chacun son couloir. Et chaque fois qu'on passe d'un couloir à l'autre, quelqu'un donne un papier à quelqu'un d'autre. C'est là qu'on perd les papiers.",
      demande: "Dans cette activité, combien de fois change-t-on de couloir ?",
      montre: ["start", "|Pie|", ":Compter les tiroirs;", "|Blindé|", ":Faire le tour;", ":Vérifier les fenêtres;", "|Pie|", ":Signer le registre;", "|Directrice|", ":Tourner la clé;", "stop"],
      reponses: ["3", "trois"],
      faux: [
        { t: "4", non: "Il y a quatre titres. Mais le premier n'est pas un changement : on y était déjà." },
        { t: "2", non: "Blindé garde la main pendant deux actions, cela ne compte pas. Mais Mlle Pie revient, et puis il y a la directrice." },
        { t: "5", non: "Ce sont les actions. Compte les passages d'une main à l'autre." }
      ],
      preuve: { lang: "python", dans: ["import re", "couloir, qui = None, []", "for ligne in \"\"\"", "@", "\"\"\".splitlines():", "    if ligne.startswith(\"|\"):", "        couloir = ligne.strip(\"|\")", "    elif ligne.startswith(\":\"):", "        qui.append(couloir)", "print(sum(a != b for a, b in zip(qui, qui[1:])))"], sortie: "3" },
      indices: [
        "Écris, pour chaque action, qui la fait.",
        "Pie, Blindé, Blindé, Pie, Directrice.",
        "Compte les endroits où le nom change."
      ],
      reussite: "Trois passages de main en main. Mlle Pie les surveille tous. « On me croit voleuse, parce que je suis une pie. Alors, tous les soirs, je demande qu'on me fouille. »",
      trouve: "Un couloir par responsable. Chaque traversée est un endroit où l'on peut perdre quelque chose."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste la fermeture de ce soir. La directrice sonne la cloche. Alors, en même temps, Blindé fait le tour, et Pie compte. Et quand les deux ont fini, elle ferme la porte.",
      demande: "Écris la barre, ses deux chemins et leurs couloirs. Les actions : <code>Faire le tour</code>, <code>Compter</code>.",
      montre: ["|Directrice|", "start", ":Sonner la cloche;", "@", "|Directrice|", ":Fermer la porte;", "stop"],
      reponses: ["fork\n|Blindé|\n:Faire le tour;\nfork again\n|Pie|\n:Compter;\nend fork", "fork\n|Pie|\n:Compter;\nfork again\n|Blindé|\n:Faire le tour;\nend fork"],
      faux: [
        { t: "|Blindé|\n:Faire le tour;\n|Pie|\n:Compter;", non: "L'un après l'autre. Il est lent, et elle attend, debout, son sac sur les genoux." },
        { t: "fork\n:Faire le tour;\nfork again\n:Compter;\nend fork", non: "Sans couloir, c'est la directrice qui fait tout. Les deux à la fois." },
        { t: "fork\n|Blindé|\n:Faire le tour;\nfork again\n|Pie|\n:Compter;", non: "Il manque la jonction : personne n'attend personne." }
      ],
      preuve: { lang: "uml", sortie: "le soir du 1er mai | Directrice : Sonner la cloche → [ Blindé : Faire le tour ‖ Pie : Compter ] → Directrice : Fermer la porte → ■", file: [
        { dit: "le soir du 1er mai", joue: [] }
      ] },
      indices: [
        "Sept lignes : la barre s'ouvre, une branche, une autre, la barre se referme.",
        "Le nom du couloir s'écrit entre deux barres droites, avant l'action.",
        "La directrice, elle, est déjà placée, avant et après."
      ],
      reussite: "La cloche, le tour, le compte. « Il ne manque rien », dit Mlle Pie, et elle vide ses poches sur le comptoir. Un crayon, un mouchoir, une bille. La bille n'est pas à elle."
    }
  ],
  fin: "La barre de la grande porte est une vraie jonction, en fonte : elle attend un jeton de chacun. Vous êtes cinq. Cinq jetons tombent. Elle ne bouge pas. « Elle est vieille », dit Blindé. On patiente. Et puis, un petit cliquetis, et elle se lève. « Vous voyez. »",
  acquis: "Tu sais faire avancer deux choses ensemble, et les faire s'attendre.",
  suite: "Sur les marches, Maître Toujours attend, avec sa bougie. « Un inconnu lit vos vœux, et vous dessinez. Scellez donc tout, dès demain. Personne n'en souffrira. » La directrice dit : « Avant de fermer, je veux savoir ce que chacun demande. » Chacun ?"
};
