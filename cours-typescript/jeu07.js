/* Leçon 7 — « La Frontière du Vague », épisode 7 : le catalogue typé, et une recherche qui peut ne rien trouver.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "L'inventaire du poste",
  decor: "guichet-chaise",
  avant: "Le caillou était un œuf : Point-Virgule, petit dragon des glaces, dort dans ta manche. Et au poste, tout ce qui manque arrive dès qu'on se retourne.",
  debut: "« Le Conseil veut un inventaire, dit Agrafe. S'il y a une fuite, on verra bien ce qui manque. » Tison ricane : au Dernier Pont, il ne manque jamais rien. Tu approches la chaise, tu trempes la plume, et vous commencez par le tampon.",
  but: "Fais la liste de tout ce qu'il y a au poste. Puis cherche ce qui n'y est pas.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une liste vide, pour commencer. Vide, donc rien à deviner : sans papier, on pourrait y ranger n'importe quoi. Une mouche vient d'ailleurs de s'y poser.",
      demande: "Quelle déclaration n'acceptera que des objets de l'inventaire ?",
      montre: ["type Objet = { readonly numero: number; nom: string; prix: number };", "@", "inventaire.push({ numero: 1, nom: \"tampon\", prix: 3 });", "console.log(inventaire.length);"],
      choix: [
        { t: "const inventaire = [];", non: "Elle accepterait aussi la mouche." },
        { t: "const inventaire: Objet = [];", non: "Un seul objet, au singulier. On veut une liste." },
        { t: "const inventaire: Objet[];", non: "Le papier est bon, mais une <code>const</code> reçoit sa valeur tout de suite." },
        { t: "const inventaire: Objet[] = [];", oui: true }
      ],
      preuve: { lang: "typescript", sortie: "1", dans: ["@", "// @ts-expect-error", "const mouche = () => inventaire.push(\"une mouche\");"] },
      indices: [
        "Le type d'une liste, c'est le type d'un élément, suivi de crochets.",
        "Et la liste elle-même est vide, mais elle existe.",
        "Un type à crochets, un signe égal, des crochets vides."
      ],
      reussite: "La mouche s'en va. Le tampon entre, puis l'agrafeuse, l'encrier, la barrière. Quarante lignes. Agrafe jubile.",
      trouve: "Une liste vide s'annote toujours."
    },
    {
      type: "ordonner", code: true,
      recit: "Il faut pouvoir retrouver un objet par son nom. Et prévoir qu'on ne le trouve pas : TypeScript n'ouvrira pas la bouche tant que ce n'est pas réglé.",
      demande: "Remets la recherche dans l'ordre.",
      montre: ["function decrire(nom: string): string {", "@", "}"],
      morceaux: ["  const objet = inventaire.find(o => o.nom === nom);", "  if (objet === undefined) { return nom + \" : introuvable\"; }", "  return objet.nom + \" : numéro \" + objet.numero;"],
      preuve: { lang: "typescript", affiche: true, sortie: "encrier : numéro 3\nparapluie : introuvable", dans: ["type Objet = { readonly numero: number; nom: string; prix: number };", "const inventaire: Objet[] = [{ numero: 1, nom: \"tampon\", prix: 3 }, { numero: 2, nom: \"agrafeuse\", prix: 9 }, { numero: 3, nom: \"encrier\", prix: 2 }];", "@", "console.log(decrire(\"encrier\"));", "console.log(decrire(\"parapluie\"));"] },
      indices: [
        "On cherche d'abord.",
        "<code>find</code> peut revenir les pattes vides : c'est la deuxième chose à régler.",
        "On ne parle de l'objet qu'une fois sûr de l'avoir."
      ],
      reussite: "« Encrier : numéro 3. Parapluie : introuvable. » Normal, dit Agrafe : personne n'a jamais acheté de parapluie.",
      trouve: "Chercher peut échouer : on le règle avant d'utiliser le résultat."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Avant de refermer, tu relis la liste une dernière fois, pour le plaisir. Et une idée bête te traverse. Tu cherches une chose que tu connais bien.",
      demande: "Qu'affiche ce programme ?",
      montre: ["const inventaire = [\"tampon\", \"agrafeuse\", \"encrier\", \"barrière\"];", "const chercher = (nom: string) => inventaire.find(o => o === nom);", "console.log(chercher(\"barrière\"));", "console.log(chercher(\"chaise\"));"],
      reponses: ["barrière\nundefined"],
      faux: [
        { t: "barrière\nchaise", non: "<code>find</code> ne rend que ce qui est dans la liste. Relis-la." },
        { t: "true\nfalse", non: "<code>find</code> rend l'élément lui-même, pas un oui ou un non." },
        { t: "3\n-1", non: "Ça, ce serait la position. <code>find</code> rend l'élément." },
        { t: "barrière\nnull", non: "JavaScript a un autre mot pour une recherche qui n'a rien trouvé." }
      ],
      preuve: { lang: "typescript" },
      indices: [
        "La barrière est dans la liste.",
        "Et l'autre ? Relis les quatre noms.",
        "Quand <code>find</code> ne trouve rien, il rend le mot de la première nuit."
      ],
      reussite: "Pas de chaise à l'inventaire. Pas de lampe de secours non plus. Ni balance, ni nid, ni boîte aux lettres. Personne ne les a jamais achetés.",
      trouve: "Au poste, il y a des choses que personne n'a inscrites."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Cherche encore », souffle Tison. Tu veux une recherche dont on ne puisse pas douter. Une qui dise franchement, dès son type : peut-être que je ne trouverai rien.",
      demande: "Écris <code>chercher</code> : elle reçoit un <code>nom</code> (string) et rend l'<code>Objet</code> de ce nom, ou <code>undefined</code>. Dans <code>find</code>, appelle l'élément <code>o</code>.",
      montre: ["type Objet = { readonly numero: number; nom: string; prix: number };", "const inventaire: Objet[] = [ /* quarante objets */ ];", "@"],
      reponses: [
        "function chercher(nom: string): Objet | undefined {\n  return inventaire.find(o => o.nom === nom);\n}",
        "function chercher(nom: string): undefined | Objet {\n  return inventaire.find(o => o.nom === nom);\n}",
        "const chercher = (nom: string): Objet | undefined => inventaire.find(o => o.nom === nom);"
      ],
      faux: [
        { t: "function chercher(nom: string): Objet {\n  return inventaire.find(o => o.nom === nom);\n}", non: "Et si on ne trouve rien ? Le type de sortie doit l'avouer." },
        { t: "function chercher(nom: string) {\n  return inventaire.find(o => o.nom === nom);\n}", marche: true, non: "Ça cherche ! Mais écris aussi le type de ce qui sort : c'est là que tout se joue." },
        { t: "function chercher(nom: string): Objet | undefined {\n  return inventaire.filter(o => o.nom === nom);\n}", non: "<code>filter</code> rend toute une liste. On cherche un seul objet." },
        { t: "function chercher(nom: string): Objet | undefined {\n  return inventaire.find(o => o === nom);\n}", non: "Tu compares l'objet entier à un texte. C'est son nom qu'il faut regarder." },
        { t: "function chercher(nom: string): Objet | undefined {\n  inventaire.find(o => o.nom === nom);\n}", non: "Il cherche, puis garde la réponse pour lui." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "tampon : trouvé\nchaise : rien", dans: ["@", "inventaire.push({ numero: 1, nom: \"tampon\", prix: 3 });", "for (const nom of [\"tampon\", \"chaise\"]) console.log(nom + \" : \" + (chercher(nom) === undefined ? \"rien\" : \"trouvé\"));", "// @ts-expect-error", "const vite = () => chercher(\"chaise\").nom;"] },
      indices: [
        "Un texte entre. Ce qui sort est « ceci ou cela ».",
        "La barre verticale entre le type de l'objet et l'absence.",
        "À l'intérieur : <code>return</code>, la liste, <code>find</code>, et la comparaison des noms."
      ],
      reussite: "Chaise : rien. Or tu es dessus."
    }
  ],
  fin: "Tu te lèves, très lentement. La chaise est mauve. La lampe de secours aussi était mauve. Et la balance. Et la planche. Vous la fixez tous les trois. Elle ne bouge pas. Elle a simplement l'air de quelqu'un qui retient son souffle.",
  acquis: "Tu sais écrire une recherche qui avoue qu'elle peut échouer.",
  suite: "« Personne ne sort », dit Agrafe. Elle ferme à clé, se retourne : plus de chaise. Rien qu'un courant d'air. Et à la porte, on frappe. Deux coups du côté gauche. Deux coups du côté droit. En même temps."
};
