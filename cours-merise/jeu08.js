/* Leçon 8 — « Ça vient d'en haut », épisode 8 : l'association porteuse, le couple qui se répète, le lien devenu entité.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "Vous êtes déjà passés",
  decor: "cases-minotaure",
  decorFin: "cases-plan",
  avant: "Les modèles sonnent juste. La Sirène envoie les faux vers le haut, et, chaque année, ils lui reviennent d'en bas.",
  debut: "Mercredi. Septième étage : des couloirs. Le Minotaure y range les rendez-vous. « Celui de Flamberge, c'était quand ? » Il ouvre la fiche de Flamberge : trois dates, raturées. Il ouvre la fiche du bureau : trois cents dates, raturées. « L'une d'elles », dit-il.",
  but: "Ranger ce qui n'existe qu'à deux.",
  etapes: [
    {
      type: "ecrire",
      recit: "On étale tout par terre. Il y a ce qui est à la créature. Il y a ce qui est au bureau. Et il y a ce qui n'est ni à l'une, ni à l'autre, et qui traîne partout.",
      demande: "Où va chaque information ? C dans <code>CREATURE</code>, B dans <code>BUREAU</code>, L sur le lien <code>RECEVOIR</code>.",
      montre: ["# 1  l'étage du bureau", "# 2  le jour où l'on est reçu", "# 3  la date de naissance", "# 4  combien de minutes", "#    l'entretien a duré"],
      reponses: ["BLCL", "B L C L", "B, L, C, L"],
      faux: [
        { t: "BCCL", non: "Le jour où l'on est reçu : par qui ? Sans le bureau, cela ne veut rien dire." },
        { t: "BLCB", non: "Le bureau a-t-il une durée ? Il en a trois cents. Une par visite." }
      ],
      preuve: { lang: "python", dans: ["import re", "seules = {\"étage\": \"B\", \"naissance\": \"C\"}", "infos = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(next((l for mot, l in seules.items() if mot in i), \"L\") for i in infos))"], sortie: "BLCL" },
      indices: [
        "Pour chacune : est-ce que cela dépend d'une seule des deux entités, ou des deux ?",
        "L'étage ne change pas selon qui vient.",
        "Le jour, la durée : il faut savoir qui, <em>et</em> où."
      ],
      reussite: "Deux petits tas, et un troisième au milieu, le plus vivant des trois. Le Minotaure le regarde longtemps. « C'est donc là qu'ils étaient », dit-il. Les rendez-vous.",
      trouve: "Le test : cela dépend-il des deux entités à la fois ? Alors, c'est sur l'association."
    },
    {
      type: "toucher",
      recit: "Flamberge a été reçu trois fois par le bureau 12 : en 2003, en 2011, et mardi. Trois fois le même couple. Le modèle en note un, et refuse les deux autres. « Il ment », dit le Minotaure. Il ne ment pas.",
      demande: "Plus tard, au MLD, de quoi sera faite la clé ?",
      choix: [
        { t: "Du billet et du bureau, tout simplement", non: "C'est ce qui refuse 2011. Et mardi." },
        { t: "Du billet, du bureau et du jour", oui: true },
        { t: "Du jour, et de rien d'autre", non: "Une seule visite par jour, dans toute la tour. On a essayé. C'est même ce qui a fait la file." },
        { t: "De la durée de l'entretien", non: "Tous durent quatre minutes. C'est le règlement." }
      ],
      indices: [
        "Le même couple revient. Qu'est-ce qui, lui, ne revient pas ?",
        "Il faut garder les deux entités : c'est leur lien.",
        "2003, 2011, mardi."
      ],
      reussite: "À trois, ils désignent une visite, et une seule. « On y pensera plus bas », dis-tu. Tison te regarde drôlement. « Tu parles comme les petites notes », dit-il.",
      trouve: "Si un même couple peut se répéter, la date entrera dans la clé, au MLD."
    },
    {
      type: "toucher",
      recit: "Il y a aussi les réclamations : un numéro, une date, un montant, un motif, trois annexes, et un avocat. L'avocat est un hérisson. Le Minotaure a tout écrit dans la bulle. La bulle fait le tour de la pièce.",
      demande: "Que fait-on d'un lien devenu si gros ?",
      choix: [
        { t: "Une bulle plus grande", non: "Il faudrait abattre un mur. Le Minotaure est contre : c'est lui qui les compte." },
        { t: "Une entité, avec son propre identifiant", oui: true },
        { t: "On en garde la moitié gauche", non: "L'avocat est dans la moitié droite. Il se hérisse." },
        { t: "Deux bulles, avec la même chose dedans", non: "Une donnée, un seul endroit. Même pour les hérissons." }
      ],
      indices: [
        "Elle a un numéro bien à elle.",
        "Elle est reliée à d'autres : une créature, un bureau, un avocat.",
        "Quand un lien a sa propre vie, ce n'est plus seulement un lien."
      ],
      reussite: "<code>RECLAMATION</code>, un rectangle à elle, et trois traits qui en partent. Elle prend toute la largeur du couloir. On dirait qu'elle respire mieux. L'avocat aussi.",
      trouve: "Peu de propriétés : association porteuse. Un numéro et des liens à soi : entité."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Restent les vrais petits rendez-vous. Une créature peut être reçue par plusieurs bureaux, ou par aucun. Un bureau reçoit plusieurs créatures, ou personne. Et à chaque fois, on garde le jour, et la durée.",
      demande: "Écris l'association <code>RECEVOIR</code>, entre <code>BUREAU</code> et <code>CREATURE</code>. Dans la bulle, après deux points, elle porte <code>jour</code> et <code>duree</code>.",
      reponses: ["BUREAU 0,n --( RECEVOIR: jour, duree )-- 0,n CREATURE", "CREATURE 0,n --( RECEVOIR: jour, duree )-- 0,n BUREAU"],
      faux: [
        { t: "BUREAU 0,n --( RECEVOIR )-- 0,n CREATURE", non: "Le lien y est, les mains vides. Où sont le jour et la durée ?" },
        { t: "BUREAU 0,n --( RECEVOIR: jour, duree )-- 1,1 CREATURE", non: "Exactement un rendez-vous par créature. Il y en a qui n'en ont jamais eu. Regarde par la fenêtre." },
        { t: "BUREAU 0,1 --( RECEVOIR: jour, duree )-- 0,n CREATURE", non: "Le bureau reçoit quelqu'un, une fois, et ferme pour toujours." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "le bureau 12 reçoit Flamberge, mardi, 4 minutes", dans: "RECEVOIR", BUREAU: 12, CREATURE: "Flamberge", jour: "mardi", duree: 4 },
        { dit: "le bureau 12 reçoit Farfouille, mercredi, 4 minutes", dans: "RECEVOIR", BUREAU: 12, CREATURE: "Farfouille", jour: "mercredi", duree: 4 },
        { dit: "le bureau 3 reçoit aussi Flamberge", dans: "RECEVOIR", BUREAU: 3, CREATURE: "Flamberge", jour: "jeudi", duree: 4 },
        { dit: "Onyx n'a jamais été reçue", sans: "RECEVOIR", CREATURE: "Onyx" },
        { dit: "le bureau 9 n'a jamais reçu personne", sans: "RECEVOIR", BUREAU: 9 }
      ] },
      indices: [
        "Deux fois « plusieurs, ou aucun ».",
        "Entre les parenthèses : le verbe, deux points, puis ce qu'il porte, avec des virgules.",
        "Comme samedi avec le troll et son pont, plus deux cardinalités, plus deux propriétés."
      ],
      reussite: "Trois mille rendez-vous reprennent leur place. « Et celui de Flamberge, le premier ? — Le 13 mars 2003. Quatre minutes. » On lui a demandé son nom. Et le nom de son chef."
    }
  ],
  fin: "« On tourne en rond », dit Tison. Le Minotaure rougit de plaisir. « Merci. C'est mon métier. » Puis il baisse la voix : « Mais ici, c'est curieux. J'ai beau <em>monter</em>, je reconnais les taches sur les murs. » Il replie son plan. Il n'en dira pas plus.",
  acquis: "Tu sais ranger sur le lien ce qui dépend du lien.",
  suite: "Au-dessus, quelqu'un marche. Toujours. Quand on s'arrête, plus rien. « C'est votre chef ? » Le Minotaure secoue les cornes. Son chef ne marche pas : il brûle. Une fois par an, le jour où l'on renouvelle son contrat. C'est demain."
};
