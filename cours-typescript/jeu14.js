/* Leçon 14 — « La Frontière du Vague », épisode 14 : les prêts, un type par état, des états impossibles à écrire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Jamais deux à la fois",
  decor: "guichet-mouchoir",
  avant: "Il y a dix ans, Agrafe a laissé entrer Untel avec un papier qui ne contrôle rien. Depuis, dès qu'il manque quelque chose au poste, une chose mauve apparaît.",
  debut: "Vous étalez dix ans de prêts sur le comptoir. Chaque chose mauve a sa ligne : un soir où elle arrive, un soir où elle s'en va. « Combien sont-ils ? » répète Agrafe. Elle a l'air d'avoir peur du nombre. Point-Virgule dort dans l'encrier.",
  but: "Mets les prêts en ordre, et découvre combien ils sont.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Toute ligne a un numéro. Ensuite, de deux choses l'une : ou bien la chose est encore là, ou bien elle est repartie, et on sait quand.",
      demande: "Quel type dit exactement cela ?",
      montre: ["type Suivi = { readonly numero: number };", "type Present = { etat: \"present\"; soir: number };", "type Parti = { etat: \"parti\"; soir: number; depart: number };", "type Pret = @;", "", "const lampe: Pret = { numero: 2, etat: \"parti\", soir: 2, depart: 3 };", "console.log(\"Ligne \" + lampe.numero + \" : \" + lampe.etat);"],
      choix: [
        { t: "Suivi | Present | Parti", non: "Un numéro, ou un état. Il nous faut les deux sur la même ligne." },
        { t: "Suivi & Present & Parti", non: "Présent et parti à la fois : personne n'y arrive." },
        { t: "(Suivi & Present) | Parti", non: "Ceux qui sont partis n'ont plus de numéro ?" },
        { t: "Suivi & (Present | Parti)", oui: true }
      ],
      preuve: { lang: "typescript", sortie: "Ligne 2 : parti" },
      indices: [
        "Le numéro va avec tout le monde : « et ».",
        "Les deux états s'excluent : « ou ».",
        "Les parenthèses entourent ce qui s'exclut."
      ],
      reussite: "Le numéro pour tous, puis l'un ou l'autre. Les colonnes s'alignent toutes seules.",
      trouve: "« Et » pour ce que tout le monde a, « ou » pour les états."
    },
    {
      type: "toucher", code: true,
      recit: "Tison recopie. Les vieux cahiers étaient pleins de lignes impossibles ; celles-là, TypeScript ne les laissera plus entrer. En voilà justement une.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "type Pret = { etat: \"present\"; soir: number } | { etat: \"parti\"; soir: number; depart: number };", non: "Deux fiches, un mot chacune. C'est la règle du jeu." },
        { t: "const lampe: Pret = { etat: \"parti\", soir: 2, depart: 3 };", non: "Partie, avec sa date de départ. Rien à dire." },
        { t: "const mouchoir: Pret = { etat: \"present\", soir: 14 };", non: "Il est là, donc pas de départ. C'est cohérent." },
        { t: "const nid: Pret = { etat: \"present\", soir: 6, depart: 8 };", oui: true },
        { t: "console.log(lampe.soir + mouchoir.soir);", non: "Présent ou parti, on connaît toujours le soir d'arrivée." }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Lis le mot de l'état, puis les cases qui l'accompagnent.",
        "Une case n'existe que sur une des deux fiches.",
        "Peut-on être là, et avoir une date de départ ?"
      ],
      reussite: "Encore là, et déjà parti : ça ne s'écrit plus. Tison corrige. Et s'arrête, la plume en l'air. « Attends voir », dit-il.",
      trouve: "Un état impossible, c'est une ligne qui ne s'écrit pas."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Compte les fois où deux choses mauves ont été là en même temps », demande Agrafe. Tison compare chaque ligne à toutes les autres. C'est là qu'il s'est mis à trembler.",
      demande: "Qu'affiche ce programme ?",
      montre: ["const prets = [", "  { quoi: \"lampe\", soir: 2, depart: 3 },", "  { quoi: \"balance\", soir: 3, depart: 4 },", "  { quoi: \"boîte\", soir: 4, depart: 5 },", "  { quoi: \"nid\", soir: 6, depart: 7 }", "];", "let ensemble = 0;", "for (const a of prets) {", "  for (const b of prets) {", "    if (a.soir > b.soir && a.soir < b.depart) { ensemble++; }", "  }", "}", "console.log(ensemble);"],
      reponses: ["0"],
      faux: [
        { t: "3", non: "Regarde le signe : strictement avant le départ. La balance arrive le soir 3, et la lampe part le soir 3." },
        { t: "4", non: "Une chose n'est pas comptée avec elle-même : son soir n'est pas plus grand que son soir." },
        { t: "6", non: "C'est le nombre de paires. Combien passent les deux conditions ?" },
        { t: "1", non: "Laquelle arrive pendant qu'une autre est encore là ? Vérifie les soirs, un par un." }
      ],
      preuve: { lang: "typescript" },
      indices: [
        "On compte chaque fois qu'une chose arrive pendant qu'une autre est encore là.",
        "Prends la balance, soir 3 : qui est encore là, strictement ?",
        "Fais de même avec les deux dernières. Le compte est vite fait."
      ],
      reussite: "Zéro. Jamais deux en même temps. Quand la balance arrive, la lampe vient de partir. Ils ne sont pas vingt. « Il est <em>un</em> », dit Tison.",
      trouve: "Chaise, lampe, nid, balance : c'est toujours le même."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un seul, depuis dix ans, qui n'est jamais resté plus d'un soir. Il faut écrire la fonction du départ. Agrafe te laisse faire : elle n'y voit plus très clair, ses lunettes sont pleines de buée.",
      demande: "Écris l'objet à rendre : état \"parti\", le même <code>soir</code> que <code>pret</code>, et ce <code>depart</code>.",
      montre: ["type Present = { etat: \"present\"; soir: number };", "type Parti = { etat: \"parti\"; soir: number; depart: number };", "", "function laisserPartir(pret: Present | Parti, depart: number): Parti {", "  if (pret.etat === \"parti\") { throw new Error(\"déjà parti\"); }", "  return @;", "}"],
      reponses: ["{ etat: \"parti\", soir: pret.soir, depart: depart }", "{ etat: \"parti\", soir: pret.soir, depart }", "{ ...pret, etat: \"parti\", depart }", "{ ...pret, etat: \"parti\", depart: depart }"],
      faux: [
        { t: "pret", non: "Il est encore noté présent. C'est justement ce qu'il faut changer." },
        { t: "{ etat: \"parti\", depart }", non: "On a perdu le soir où il est arrivé. On n'oublie pas ces choses-là." },
        { t: "{ etat: \"present\", soir: pret.soir, depart }", non: "Présent, avec une date de départ : l'état impossible de tout à l'heure." },
        { t: "{ ...pret, depart }", non: "Tu as gardé son ancien état : présent. Et il aurait une date de départ." },
        { t: "{ etat: \"parti\", soir: depart, depart }", non: "Il serait reparti le soir même de son arrivée. Regarde dans <code>pret</code>." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "Arrivé le soir 13, parti le soir 14", dans: ["@", "const cle = laisserPartir({ etat: \"present\", soir: 13 }, 14);", "console.log(\"Arrivé le soir \" + cle.soir + \", parti le soir \" + cle.depart);"] },
      indices: [
        "Trois cases, entre accolades.",
        "Le soir vient du prêt, le départ vient du paramètre.",
        "L'état est un mot exact, entre guillemets."
      ],
      reussite: "Tu relis la ligne. « Laisser partir. » Personne n'aime beaucoup le nom de cette fonction."
    }
  ],
  fin: "Dix ans, seul, à être ce qui manquait aux autres. Agrafe cherche quelque chose dans sa poche, ne le trouve pas, renifle. On lui tend un mouchoir. Elle se mouche très fort. Puis elle regarde le mouchoir. Il est mauve. Et il rougit.",
  acquis: "Tu sais modéliser des états, et passer de l'un à l'autre sans mentir.",
  suite: "« Untel ? » demande Agrafe au mouchoir. Un coin se soulève, tout doucement. « Pardon pour le dérangement », dit une petite voix de tissu. « Qu'est-ce que vous voudriez que je sois ? »"
};
