/* Leçon 29 — « La Frontière du Vague », épisode 29 : strict, et les options de tsconfig.json.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "La loi tient en une ligne",
  decor: "guichet-valise",
  avant: "Untel est revenu du fond du Vague, et tout le monde avec lui. Une lettre du Conseil vient d'arriver, avec un cachet rouge.",
  debut: "« À compter de cette nuit, lit Agrafe, une seule ligne : <code>\"strict\": true</code>. Tout ce qui n'a pas de nature déclarée quittera le royaume. » Le pont tiendra. La brume reculera. C'est une bonne loi. Au bout du comptoir, une petite valise mauve vient de se fermer toute seule.",
  but: "Applique la loi, et comprends ce qu'elle change.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Voilà comment on faisait, avant la loi. La balance du royaume acceptait tout ce qu'on posait dessus, sans demander ce que c'était. On ne s'apercevait de rien. Jusqu'au soir où l'on n'a rien posé.",
      demande: "Sans <code>strict</code>, TypeScript n'a rien refusé. À quelle ligne le programme tombe-t-il ?",
      choix: [
        { t: "function peser(chose) { return chose.poids; }", non: "Le paramètre n'a pas de papier. Avant la loi, personne ne s'en offusquait." },
        { t: "console.log(peser({ poids: 3 }));", non: "Une chose avec un poids : tout va bien." },
        { t: "console.log(peser({ taille: 3 }));", non: "Pas de poids : la balance répond <code>undefined</code>. C'est faux, mais ça ne tombe pas." },
        { t: "console.log(peser(null));", oui: true },
        { t: "console.log(\"Pesée finie\");", non: "On n'arrive pas jusque-là." }
      ],
      preuve: { lang: "typescript", options: { strict: false }, sortie: "3\nundefined", exception: "Cannot read properties of null" },
      indices: [
        "Demander une case qui n'existe pas donne <code>undefined</code>, sans bruit.",
        "Mais demander une case à rien du tout ?",
        "Cherche le plateau vide."
      ],
      reussite: "Trois lignes de travers, et une seule qui fait du bruit. « Voilà ce que la loi change, dit Agrafe. Elle fait du bruit avant. »",
      trouve: "Sans la loi, <code>null</code> entre partout, et ça casse plus tard."
    },
    {
      type: "toucher", code: true,
      recit: "Minuit. La loi entre en vigueur. Elle regroupe plusieurs règles ; l'une d'elles remet <code>null</code> à sa place : plus question qu'il se glisse là où on ne l'a pas annoncé.",
      demande: "Avec <code>strict</code>, touche la ligne que TypeScript refuse.",
      choix: [
        { t: "let nom: string = \"Tison\";", non: "Un texte, dans une case à texte." },
        { t: "let surnom: string | null = null;", non: "Ici, le vide est annoncé : c'est permis." },
        { t: "surnom = \"l'Immense\";", non: "La case accepte un texte ou le vide." },
        { t: "nom = null;", oui: true },
        { t: "console.log(nom + \" dit \" + surnom);", non: "Afficher ne coûte rien." }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Quelles cases ont annoncé qu'elles pouvaient être vides ?",
        "Une seule des deux.",
        "Cherche le vide qui entre dans l'autre."
      ],
      reussite: "« Je tiens à mon nom », dit Tison. Depuis l'autre nuit, il le vérifie toutes les heures.",
      trouve: "Avec la loi, le vide s'annonce : <code>string | null</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Agrafe ajoute une règle de sa main, pour elle-même. Celle-là ne fait pas partie du lot : <code>noUncheckedIndexedAccess</code>. « Vous vous souvenez de mon point faible ? » À partir de ce soir, elle comptera les cases.",
      demande: "Avec sa règle, touche la ligne que TypeScript refuse.",
      choix: [
        { t: "const boite: string[] = [\"bleu\", \"roux\"];", non: "Une liste de textes, avec deux textes." },
        { t: "console.log(boite.length);", non: "Compter, c'est justement l'idée." },
        { t: "for (const oeuf of boite) { console.log(oeuf.toUpperCase()); }", non: "On passe sur les cases qui existent, une à une : aucun risque." },
        { t: "console.log(boite[10].toUpperCase());", oui: true },
        { t: "console.log(boite[1]);", non: "Afficher une case peut-être vide, c'est permis. S'en servir, non." }
      ],
      preuve: { lang: "typescript", refuse: true, options: { noUncheckedIndexedAccess: true } },
      indices: [
        "Désormais, une case prise par son numéro est « peut-être vide ».",
        "Afficher un peut-être, ça va. Le mettre en majuscules, non.",
        "Souviens-toi de la case du marchand d'œufs."
      ],
      reussite: "« Peut-être vide ! » dit TypeScript. Agrafe hoche la tête. Le marchand d'œufs, dehors, fait demi-tour.",
      trouve: "Certaines règles utiles ne viennent pas avec <code>strict</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à remettre la balance en règle, celle du début. Elle devra dire ce qu'elle attend. Et dire aussi, franchement, qu'il n'y a parfois rien sur le plateau.",
      demande: "Récris <code>peser</code> en règle : <code>chose</code> est un objet avec un <code>poids</code> (number), ou <code>null</code>. Un plateau vide pèse 0. Elle rend un nombre.",
      reponses: [
        "function peser(chose: { poids: number } | null): number {\n  return chose?.poids ?? 0;\n}",
        "function peser(chose: { poids: number } | null): number {\n  return chose === null ? 0 : chose.poids;\n}",
        "function peser(chose: { poids: number } | null): number {\n  if (chose === null) { return 0; }\n  return chose.poids;\n}",
        "function peser(chose: { poids: number } | null): number {\n  return chose ? chose.poids : 0;\n}",
        "function peser(chose: { poids: number } | null): number {\n  return chose !== null ? chose.poids : 0;\n}",
        "function peser(chose: { poids: number } | null): number {\n  if (chose === null) return 0;\n  return chose.poids;\n}"
      ],
      faux: [
        { t: "function peser(chose: any): number {\n  return chose.poids;\n}", non: "« N'importe quoi », écrit en toutes lettres, passe encore la loi. Il ne passe plus Agrafe." },
        { t: "function peser(chose: { poids: number }): number {\n  return chose.poids;\n}", non: "Et quand il n'y a rien sur le plateau ? La fonction doit l'annoncer." },
        { t: "function peser(chose: { poids: number } | null): number {\n  return chose.poids;\n}", non: "Tu l'as annoncé, mais pas traité. Que rend-elle, quand le plateau est vide ?" },
        { t: "function peser(chose: { poids: number } | null) {\n  return chose?.poids;\n}", non: "Le plateau vide rendrait <code>undefined</code>. On a dit zéro." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "3\n0", dans: ["@", "console.log(peser({ poids: 3 }));", "console.log(peser(null));", "const juste: Egal<ReturnType<typeof peser>, number> = true;"] },
      indices: [
        "Le paramètre est « ceci ou rien » : la forme entre accolades, une barre, le vide.",
        "Dans le corps, il faut répondre aux deux cas.",
        "Le chaînage prudent et la valeur de secours tiennent en une ligne."
      ],
      reussite: "La balance s'équilibre, à zéro, toute seule, avec un petit bruit propre. Il ne reste plus rien à régler. C'est bien le problème."
    }
  ],
  fin: "La brume recule de trente planches. On n'avait jamais vu autant de pont. Sur le comptoir, l'ancien laissez-passer, barré de rouge : <code>any</code>, refusé. « C'est une bonne loi, dit Untel. Je l'aurais votée. » Il prend… il <em>est</em> la valise. Il passe la barrière. Personne ne trouve rien à dire.",
  acquis: "Tu sais ce que <code>strict</code> active, et ce qu'il faut ajouter à la main.",
  suite: "Au matin, il manque une chaise. Et une lampe. Et quelque chose, aussi, qui n'a pas de nom. « On pourrait au moins écrire ce qu'il savait faire », dit Point-Virgule. Tout le monde se retourne. C'est la première fois qu'il parle."
};
