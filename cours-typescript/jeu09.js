/* Leçon 9 — « La Frontière du Vague », épisode 9 : types littéraux, unions discriminées, never.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Passé et pas passé",
  decor: "guichet-theiere",
  avant: "On raconte que le Dernier Pont laisse passer n'importe quoi. Et au registre, un voyageur est noté à la fois « passé » et « pas passé ».",
  debut: "« Impossible », dit Agrafe. C'est pourtant écrit. Le registre a une case pour « passé », une case pour « refusé », et rien n'empêche de cocher les deux. Il faut du thé pour réfléchir à ça. La théière est déjà pleine. Personne ne se souvient de l'avoir remplie.",
  but: "Refais le registre pour qu'une bêtise ne puisse même plus s'y écrire.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Trois états, trois mots, et pas un de plus. Avec un simple <code>string</code>, « pizza » aurait fait un excellent état. Tison recopie, la langue tirée. Sa griffe a ripé.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "type Etat = \"attend\" | \"passe\" | \"refuse\";", non: "La liste des mots permis. Il n'y en a que trois." },
        { t: "let etat: Etat = \"attend\";", non: "Le premier des trois mots." },
        { t: "etat = \"passe\";", non: "Le deuxième. On a le droit d'en changer." },
        { t: "etat = \"refusse\";", oui: true },
        { t: "etat = \"refuse\";", non: "Le troisième, à la lettre près." }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Un type peut n'accepter que quelques valeurs exactes.",
        "Compare chaque mot avec la première ligne.",
        "Compte les « s »."
      ],
      reussite: "Un « s » de trop, et tout s'arrête. « J'adore ça », murmure Agrafe. Tison range sa griffe.",
      trouve: "Une liste de valeurs exactes attrape les fautes de frappe."
    },
    {
      type: "toucher", code: true,
      recit: "Celui qui attend a une durée. Celui qui est passé a une heure. Jamais les deux. Chaque fiche porte un mot qui dit laquelle c'est : il suffit de le lire.",
      demande: "Quelle question ouvre la bonne fiche ?",
      montre: ["type Attend = { etat: \"attend\"; depuis: number };", "type Passe = { etat: \"passe\"; heure: string };", "", "function ligne(v: Attend | Passe): string {", "  if (@) { return \"passé à \" + v.heure; }", "  return \"attend depuis \" + v.depuis + \" h\";", "}", "console.log(ligne({ etat: \"passe\", heure: \"minuit\" }));", "console.log(ligne({ etat: \"attend\", depuis: 3 }));"],
      choix: [
        { t: "v.heure", non: "Tant qu'on ne sait pas laquelle des deux fiches c'est, la case <code>heure</code> n'existe peut-être pas." },
        { t: "v === \"passe\"", non: "Ce n'est pas le voyageur qui vaut « passe », c'est une de ses cases." },
        { t: "v.etat === \"passe\"", oui: true },
        { t: "v.etat", non: "Un état, il y en a toujours un. La question, c'est lequel." }
      ],
      preuve: { lang: "typescript", sortie: "passé à minuit\nattend depuis 3 h" },
      indices: [
        "Les deux fiches ont une case en commun.",
        "Dans cette case, chacune a son mot à elle.",
        "Compare la case <code>etat</code> au mot de ceux qui ont une heure."
      ],
      reussite: "Un mot, et TypeScript sait tout : quelle fiche, quelles cases. Dans la seconde ligne, <code>depuis</code> est certain d'exister.",
      trouve: "Une case commune, avec un mot différent sur chaque fiche."
    },
    {
      type: "toucher", code: true,
      recit: "Agrafe ajoute un troisième état tout en haut, et oublie d'en prévoir l'encre plus bas. Mais elle se connaît. Elle avait posé un piège à oublis : une case où il ne doit jamais rester personne.",
      demande: "Il y a maintenant trois états. Quelle ligne TypeScript refuse-t-il ?",
      choix: [
        { t: "function encre(e: \"attend\" | \"passe\" | \"refuse\"): string {", non: "Le nouvel état est bien déclaré ici." },
        { t: "  if (e === \"attend\") { return \"jaune\"; }", non: "L'attente a son encre." },
        { t: "  if (e === \"passe\") { return \"verte\"; }", non: "Le passage a la sienne." },
        { t: "  const jamais: never = e;", oui: true },
        { t: "  return jamais; }", non: "Cette ligne ne fait que suivre. Le problème est arrivé juste avant." }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Suis l'état « refuse » : dans quel <code>if</code> entre-t-il ?",
        "Dans aucun. Il arrive donc jusqu'en bas.",
        "Une des lignes affirme qu'il ne reste personne."
      ],
      reussite: "« Il reste quelqu'un ! » dit TypeScript en montrant la case vide. Agrafe ajoute l'encre rouge. Sans ce piège, l'oubli serait passé sans bruit.",
      trouve: "<code>never</code> : la case où il ne doit rester personne."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le nouveau registre, maintenant. Celui qui est passé a une heure. Celui qui est refusé a un motif. Si quelqu'un essaie de mélanger, la page doit refuser l'encre.",
      demande: "Écris le type <code>Passage</code> : <code>etat</code> \"passe\" avec une <code>heure</code> (string), ou <code>etat</code> \"refuse\" avec un <code>motif</code> (string).",
      reponses: [
        "type Passage =\n  | { etat: \"passe\"; heure: string }\n  | { etat: \"refuse\"; motif: string };",
        "type Passage =\n  | { etat: \"refuse\"; motif: string }\n  | { etat: \"passe\"; heure: string };"
      ],
      faux: [
        { t: "type Passage = { etat: string; heure?: string; motif?: string };", non: "C'est l'ancien registre : tout est facultatif, donc tout peut se contredire." },
        { t: "type Passage = { etat: \"passe\" | \"refuse\"; heure: string; motif: string };", non: "Une seule fiche : ceux qui passent devraient aussi donner un motif de refus." },
        { t: "type Passage = { etat: string; heure: string } | { etat: string; motif: string };", non: "Si <code>etat</code> accepte n'importe quel texte, il ne distingue plus personne." },
        { t: "type Passage = { etat: \"passe\"; heure: string }, { etat: \"refuse\"; motif: string };", non: "Entre les deux fiches, il faut le signe qui veut dire « ou »." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "passé à minuit\nrefusé : n'a pas de contour", dans: ["@", "const a: Passage = { etat: \"passe\", heure: \"minuit\" };", "const b: Passage = { etat: \"refuse\", motif: \"n'a pas de contour\" };", "const dire = (p: Passage): string => p.etat === \"passe\" ? \"passé à \" + p.heure : \"refusé : \" + p.motif;", "console.log(dire(a));", "console.log(dire(b));", "// @ts-expect-error", "const c: Passage = { etat: \"passe\", motif: \"fantôme\" };", "// @ts-expect-error", "const d: Passage = { etat: \"refuse\" };"] },
      indices: [
        "Deux fiches, chacune entre ses accolades.",
        "Sur chaque fiche : la case commune avec son mot exact, puis sa case à elle.",
        "Entre les deux fiches, une barre verticale."
      ],
      reussite: "Tison essaie de tricher, pour voir. Rien à faire : la bêtise ne s'écrit plus."
    }
  ],
  fin: "Tout le registre entre dans les nouvelles cases. Tout, sauf une ligne. Dix ans d'âge. Pas d'heure, pas de motif. À la place du nom, une tache de thé. Mauve. Vous regardez vos tasses. Vous les reposez, tous en même temps.",
  acquis: "Tu sais écrire un type où les états impossibles ne s'écrivent pas.",
  suite: "Quand Agrafe veut examiner la théière, il n'y a plus de théière. Dehors, une caisse attend au bord du quai. Personne ne l'a vue arriver. Elle porte un coup de tampon que personne, au poste, n'a jamais donné."
};
