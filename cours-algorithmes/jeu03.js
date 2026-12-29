/* Jour 3 — « Le Vol des étoiles », épisode 3 : les types, "42" et 42, DIV et MOD, la concaténation, les booléens.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Le rouleau brûlé",
  decor: "observatoire",
  avant: "Une étoile a disparu, puis deux. Zénith range leur nombre dans des bocaux, et vient de sortir un très vieux rouleau.",
  debut: "Troisième nuit, trois étoiles de moins. Tison ne dit rien, très fort : il l'avait bien dit. Sur la table, Zénith déroule un parchemin noirci, vieux de mille ans. Une brûlure a coupé son titre en deux. « C'est la preuve, dit-elle. Quelqu'un avait tout prévu. »",
  but: "Fais lire le titre du rouleau aux lucioles.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "D'abord, les comptes de la nuit. Mais les lucioles s'arrêtent net, et se mettent à tourner en rond. Dans ces quatre lignes, quelque chose ne se calcule pas.",
      demande: "À quelle ligne les lucioles s'arrêtent-elles ?",
      choix: [
        { t: "nuit ← 3", non: "Un nombre dans un bocal : rien de plus simple." },
        { t: "ciel ← \"461\"", non: "Ce texte entre sans problème dans son bocal. C'est plus loin que ça coince." },
        { t: "voleur ← \"inconnu\"", non: "Un texte entre guillemets, rangé dans un bocal : parfait." },
        { t: "ciel ← ciel - nuit", oui: true }
      ],
      preuve: { lang: "pseudo", refuse: true },
      indices: [
        "Une seule ligne demande un calcul. Regarde avec quoi.",
        "Avec des guillemets, 461 est-il encore un nombre ?",
        "Personne ne sait retirer 3 à un texte."
      ],
      reussite: "Entre guillemets, ce sont trois signes côte à côte, pas un nombre. Zénith les efface du bout du doigt. Quatre cent cinquante-huit.",
      trouve: "Entre guillemets, <code>\"461\"</code> est un texte : il ne se calcule pas."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le rouleau parle de trente et une nuits. « Combien de semaines ? » demande Zénith. Les lucioles ne connaissent pas les virgules. Elles connaissent les restes.",
      demande: "Écris ce que contient <code>semaines</code>, puis <code>reste</code>. Une valeur par ligne.",
      montre: ["nuits ← 31", "semaines ← nuits DIV 7", "reste ← nuits MOD 7"],
      reponses: ["4\n3"],
      faux: [
        { t: "3\n4", non: "C'est l'inverse : <code>DIV</code> compte les semaines entières, <code>MOD</code> ce qui dépasse." },
        { t: "4\n0", non: "Quatre semaines, ça ne fait que 28 nuits." },
        { t: "4.4\n3", non: "<code>DIV</code> ne garde pas la virgule : seulement les semaines entières." }
      ],
      preuve: { lang: "pseudo", dans: ["@", "Écrire(semaines)", "Écrire(reste)"] },
      indices: [
        "Combien de fois 7 rentre-t-il entièrement dans 31 ?",
        "<code>DIV</code> donne ce nombre de fois. <code>MOD</code> donne ce qui n'est pas rentré.",
        "7, 14, 21, 28… et de 28 à 31 ?"
      ],
      reussite: "Quatre semaines, et trois nuits. « Il lui faut donc un mois entier, murmure Zénith. Mais pour faire quoi ? »",
      trouve: "Le rouleau dure trente et une nuits. <code>DIV</code> compte, <code>MOD</code> garde le reste."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut une sentinelle : une luciole allumée pour VRAI, éteinte pour FAUX. Le ciel est-il complet ? « Je peux le faire », dit Dernière. « Pas toi », répond Zénith, sans la regarder.",
      demande: "Choisis ce qui range la réponse dans <code>complet</code>.",
      montre: ["ciel ← 458", "@"],
      choix: [
        { t: "complet ← VRAI", non: "Tu réponds à l'avance. Personne n'a regardé le ciel." },
        { t: "complet ← \"ciel >= 464\"", non: "Entre guillemets, ce n'est plus une question : c'est un texte." },
        { t: "complet ← (ciel >= 464)", oui: true },
        { t: "complet ← ciel", non: "Ça donne un nombre. On veut un oui ou un non." }
      ],
      preuve: { lang: "pseudo", dans: ["@", "Écrire(\"Ciel complet ? \", complet)"], sortie: "Ciel complet ? FAUX" },
      indices: [
        "La sentinelle doit poser une question au bocal <code>ciel</code>.",
        "Une comparaison donne toujours <code>VRAI</code> ou <code>FAUX</code>.",
        "Pas de guillemets : ils transformeraient la question en texte."
      ],
      reussite: "La sentinelle s'éteint. FAUX. Zénith ne la quitte plus des yeux, comme si elle pouvait se rallumer à force d'être regardée.",
      trouve: "Un booléen garde la réponse à une question : <code>VRAI</code> ou <code>FAUX</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le titre du rouleau, enfin. Une moitié est dans le bocal <code>gauche</code>, l'autre dans <code>droite</code>. Du texte, des deux côtés de la brûlure. Tison retient sa respiration.",
      demande: "Range dans <code>titre</code> les deux moitiés collées bout à bout, celle de gauche en premier.",
      reponses: ["titre ← gauche & droite"],
      faux: [
        { t: "titre ← gauche + droite", non: "<code>+</code> additionne des nombres. Pour coller deux textes, c'est un autre signe." },
        { t: "titre ← droite & gauche", non: "C'est bien collé, mais à l'envers." },
        { t: "titre ← \"gauche & droite\"", non: "Entre guillemets, les lucioles recopient les mots. Elles n'ouvrent pas les bocaux." },
        { t: "titre ← gauche droite", non: "Il manque le signe qui colle, entre les deux." }
      ],
      preuve: { lang: "pseudo", dans: ["gauche ← \"LE VOL \"", "droite ← \"DES ÉTOILES\"", "@", "Écrire(titre)"], sortie: "LE VOL DES ÉTOILES" },
      indices: [
        "Un seul signe sert à coller des textes.",
        "Ce signe est <code>&amp;</code>. Il se met entre les deux noms.",
        "<code>titre ←</code>, un bocal, le signe, l'autre bocal. Sans guillemets."
      ],
      reussite: "Les lucioles s'alignent dans le noir, lettre après lettre : LE VOL DES ÉTOILES. Zénith devient très pâle. « Vous voyez, dit-elle. C'est un plan. »"
    }
  ],
  fin: "Sous le titre, il y a un algorithme. Presque tout a brûlé. Un mot par-ci, un mot par-là : « trier », « descendre », « trente ». Zénith referme le rouleau d'un coup sec. « Mon frère trouvait que c'était un beau texte », dit-elle. Un frère ? Elle a déjà changé de sujet.",
  acquis: "Tu sais distinguer nombre, texte et booléen, te servir de DIV et de MOD, et coller deux textes.",
  suite: "On frappe au portail, très fort. Un homme immense, un trousseau de mille clés à la ceinture. « Capitaine Verrou, dit-il. C'est moi qui mène l'enquête, maintenant. Montrez-moi vos calculs. »"
};
