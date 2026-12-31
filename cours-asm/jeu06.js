/* Leçon 6 — « Pendant qu'Enclume tombe », épisode 6 : imul, idiv et rdx, le reste, les décalages.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "Ce qui reste au dernier banc",
  decor: "cabine-16",
  avant: "Enclume tombe, et dans sa tête chaque seconde dure une heure. Elle a senti monter 215 paires de pieds, pour 214 billets vendus. Quelqu'un est de trop.",
  debut: "Sur un coin du meuble, la pilote a gravé une règle : six places par banc, et l'on remplit d'abord les bancs de devant. Qui monte sans billet ne peut pas s'asseoir devant, tout est pris. S'il est quelque part, c'est dans ce qui reste. Et ce qui reste, ça se calcule.",
  but: "Trouve où s'est assis le passager de trop.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "D'abord, les bancs pleins. Il y en a trente-cinq, avant le tout dernier. Illico multiplie d'un seul geste, et range le produit par-dessus.",
      demande: "Que contient <code>rax</code> ?",
      montre: ["mov rax, 35", "mov rbx, 6", "imul rax, rbx"],
      reponses: ["210"],
      faux: [
        { t: "41", non: "C'est l'addition. <code>imul</code> multiplie." },
        { t: "35", non: "Le premier opérande est écrasé, comme avec <code>add</code>." },
        { t: "6", non: "Celui-là est dans <code>rbx</code>, et il n'a pas bougé." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Deux opérandes : le premier reçoit le résultat.",
        "Trente-cinq bancs, six places chacun.",
        "Trente fois six, plus cinq fois six."
      ],
      reussite: "210 personnes sur les bancs de devant. Tison les imagine alignées. Il en a le vertige, et ce n'est pas le moment.",
      trouve: "<code>imul rax, rbx</code> : le produit va dans <code>rax</code>."
    },
    {
      type: "toucher",
      recit: "Maintenant, partager. Dans <code>rdx</code> traîne un vieux 44, oublié là par quelqu'un. Tison ne voit pas le problème : c'est <code>rax</code> qu'on divise.",
      demande: "Que se passe-t-il ?",
      montre: ["mov rdx, 44", "mov rax, 215", "mov rbx, 6", "idiv rbx"],
      choix: [
        { t: "35, et tant pis pour <code>rdx</code>", non: "Illico divise <code>rdx</code> et <code>rax</code> collés bout à bout. Le 44 change tout." },
        { t: "Illico vide <code>rdx</code> de lui-même", non: "Il ne fait que ce qu'on lui dit. Depuis le début." },
        { t: "Tout s'arrête : <code>Floating point exception</code>", oui: true }
      ],
      preuve: { lang: "asm", sortie: "", exception: "Floating point exception" },
      indices: [
        "La division se sert de deux tiroirs à la fois.",
        "<code>rdx</code> est la partie haute du nombre à diviser.",
        "Le résultat serait si grand qu'il ne tiendrait dans aucun tiroir."
      ],
      reussite: "Illico tire de toutes ses forces sur un nombre de vingt et un chiffres, glisse, et le meuble entier se met à trembler. Voilà pourquoi il fallait vider <code>rdx</code>.",
      trouve: "<code>idiv</code> divise <code>rdx:rax</code> : on vide <code>rdx</code> avant."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On relève Illico, on époussette le meuble, et on recommence dans les règles. Deux cent quinze voyageurs, des bancs de six.",
      demande: "Que contient <code>rdx</code>, à la fin ?",
      montre: ["mov rax, 215", "xor rdx, rdx", "mov rbx, 6", "idiv rbx"],
      reponses: ["5"],
      faux: [
        { t: "35", non: "C'est le quotient : il est dans <code>rax</code>." },
        { t: "0", non: "Il était vide avant. <code>idiv</code> vient d'y ranger quelque chose." },
        { t: "35.83", non: "Pas de virgule ici : un quotient entier, et ce qui dépasse à côté." }
      ],
      preuve: { lang: "asm", dans: ["@", "mov rax, rdx"] },
      indices: [
        "La division rend deux nombres, dans deux tiroirs.",
        "<code>rax</code> reçoit le nombre de bancs pleins.",
        "215, moins trente-cinq fois six."
      ],
      reussite: "Cinq personnes sur le dernier banc. « Et combien de billets ? » demande Tison. Pour une fois, c'est la bonne question.",
      trouve: "Après <code>idiv</code> : le quotient dans <code>rax</code>, le reste dans <code>rdx</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Un banc tous les huit pas, trente-cinq bancs avant le dernier. Pour multiplier par huit, Illico a plus rapide : il pousse tous les bits de trois crans.",
      demande: "À combien de pas se trouve le dernier banc ?",
      montre: ["mov rax, 35", "shl rax, 3"],
      reponses: ["280"],
      faux: [
        { t: "105", non: "Trois crans, ce n'est pas fois trois : chaque cran double." },
        { t: "70", non: "C'est après un seul cran. Il en reste deux." },
        { t: "38", non: "Il décale, il n'ajoute pas." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Un cran vers la gauche multiplie par deux.",
        "Trois crans : on double trois fois.",
        "35, puis 70, puis 140, puis…"
      ],
      reussite: "280 pas, le long d'une dragonne qui tombe. « On n'est pas obligés d'y aller », fait remarquer Tison. Vous êtes déjà en train de lacer vos chaussures.",
      trouve: "<code>shl rax, 3</code> : trois crans à gauche, donc fois 8."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier calcul avant de sortir : le même partage, avec les billets cette fois. 214. Et le vieux 44 est revenu traîner dans <code>rdx</code>, allez savoir comment.",
      demande: "Écris les deux lignes qui divisent <code>rax</code> par <code>rbx</code>, sans accident.",
      montre: ["mov rax, 214", "mov rbx, 6", "@"],
      reponses: ["xor rdx, rdx\nidiv rbx", "cqo\nidiv rbx"],
      faux: [
        { t: "idiv rbx", non: "Le 44 est toujours là. Illico recule prudemment d'un patin." },
        { t: "idiv rbx\nxor rdx, rdx", non: "Trop tard : on prépare avant de diviser. Et l'on viderait le reste avec." },
        { t: "xor rdx, rdx\nidiv rax, rbx", non: "<code>idiv</code> ne prend que le diviseur. Le reste, il sait où le trouver." },
        { t: "xor rdx, rdx\nidiv 6", non: "Le diviseur doit être dans un tiroir. Il y est déjà, d'ailleurs." }
      ],
      preuve: { lang: "asm", sortie: "354", dans: ["mov rdx, 44", "@", "imul rax, 10", "add rax, rdx"] },
      indices: [
        "Une ligne pour préparer, une ligne pour diviser.",
        "Un tiroir combiné avec lui-même donne zéro.",
        "La division ne nomme que le diviseur."
      ],
      reussite: "Trente-cinq bancs pleins, et 4 au dernier. Quatre billets, cinq voyageurs. Le passager de trop est là-bas, au bout, contre les bagages."
    }
  ],
  fin: "Vous remontez le dos d'Enclume, entre des statues aux cheveux dressés. Dernier banc. Quatre personnes, cramponnées. À côté d'elles, une place vide. Et derrière, dans les bagages, une petite caisse ouverte, percée de trois trous. Au fond, une feuille de salade. Il est parti.",
  acquis: "Tu sais multiplier, diviser sans accident, et retrouver un reste.",
  suite: "À bord, il n'y a qu'un endroit où se cacher : la tête. Derrière le mur. Il vous faut un piège, et dans un piège, il y a toujours un « si ». Illico n'a pas de « si ». Il ne sait que comparer, puis sauter."
};
