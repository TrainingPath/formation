/* Leçon 10 — « Un train peut en cacher un autre », épisode 10 : grep, -i, -r, le point, ^ et $.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Une lettre sur deux",
  decor: "train-courrier",
  decorFin: "train-copier",
  avant: "L'homme qui court crie « MINUS », douze fois sur vingt-deux. Et sur le plan de la ligne, l'eau a mangé le nom de l'arrivée.",
  debut: "Dimanche soir. Manuel a prêté sa liste des gares, et Malle a retrouvé un sac de courrier, sous une valise. Des lettres de la Compagnie. Personne ne les avait ouvertes : elles étaient pour le chef. Maintenant, le chef, c'est toi. Tison sort un coupe-papier. Il se coupe.",
  but: "Retrouver le nom de la gare d'arrivée.",
  monde: { machine: "vagabonde", heure: "2028-06-04 22:00",
    fichiers: {
      "~/courrier.txt": ["1997 La Compagnie vous souhaite bonne route.", "1998 ARRET : tirez la poignee rouge.", "1999 Votre facture de charbon est arrivee.", "2003 Rappel : un arret se demande. Il ne s'attend pas.", "2008 Le chef est prie de repondre a nos lettres.", "2015 Arret : voir 1998. Et 2003.", "2027 Derniere lettre avant la prochaine."],
      "~/gares.txt": ["attends-voir", "bout-du-quai", "les-retrouvailles-du-bas", "petit-adieu", "plein-vent", "retourne-moi", "retrouvailles", "retrouvailles-sur-le-tard", "sept-mouchoirs", "trois-valises", "vieilles-retrouvailles"],
      "/gare/buffet/": { "ardoise": ["ponce : 1 cafe, tous les jours", "lucien : 1 thermos, a rendre", "malle : 2 soupes"], "menu": ["soupe", "soupe du soir", "soupe du lendemain"] }, "/gare/consigne/registre": ["ponce : une valise", "lucien : une valise, sans lui"] } },
  etapes: [
    {
      type: "taper",
      recit: "Trente ans de lettres. Tison en lit une au hasard : il est question de charbon. Il n'y a pas de charbon, ici. Tu n'as pas toute la nuit. Une seule chose t'intéresse.",
      demande: "Affiche les lignes de <strong>courrier.txt</strong> qui parlent d'<strong>arret</strong>, en majuscules ou non.",
      solution: ["grep -i arret courrier.txt"],
      but: { affiche: "1998 ARRET : tirez la poignee rouge.\n2003 Rappel : un arret se demande. Il ne s'attend pas.\n2015 Arret : voir 1998. Et 2003." },
      aussi: [["cat courrier.txt | grep -i arret"], ["grep -i \"arret\" courrier.txt"]],
      faux: [
        { t: "grep arret courrier.txt", non: "Une seule lettre, tout en minuscules. La Compagnie, quand elle s'énerve, écrit en grand." },
        { t: "grep -v arret courrier.txt", non: "Ça, ce sont toutes les lettres qui n'en parlent pas. Il y a le charbon, donc." }
      ],
      indices: [
        "L'ordre qui ne garde que certaines lignes a quatre lettres.",
        "Une option lui fait ignorer les majuscules : la première lettre de « ignore ».",
        "L'ordre, l'option, le mot, puis le fichier."
      ],
      reussite: "« Tirez la poignée rouge. » Quarante-sept têtes se tournent. Elle est là, au milieu du couloir, sous sa vitre. Depuis toujours. Dessous, il est écrit : TOUT ABUS SERA PUNI. Et personne, ici, ne veut abuser.",
      trouve: "<code>grep -i mot fichier</code> : les lignes qui le contiennent, majuscules ou pas."
    },
    {
      type: "taper",
      recit: "Mme Louche fait les comptes. « Il me doit quelque chose, votre Lucien. Je ne sais plus quoi, et je ne sais plus où je l'ai noté. » Toute la gare tient dans un dossier, <code>/gare</code>. Il suffit de fouiller.",
      demande: "Cherche <strong>lucien</strong> dans tous les fichiers de <strong>/gare</strong>.",
      solution: ["grep -r lucien /gare"],
      but: { vu: ["/gare/buffet/ardoise:lucien : 1 thermos, a rendre", "/gare/consigne/registre:lucien"] },
      aussi: [["grep -rn lucien /gare/buffet", "grep -r \"lucien\" /gare"], ["grep -ri lucien /gare"]],
      faux: [
        { t: "grep lucien /gare", non: "C'est un dossier. Il reste sur le seuil, poli. Dis-lui de descendre dans toutes les pièces." },
        { t: "grep lucien gares.txt", non: "Ça, c'est la liste des gares. Il te faut celle-ci, avec tout ce qu'elle contient." }
      ],
      indices: [
        "Il faut descendre dans les sous-dossiers.",
        "C'est la même lettre que pour copier un dossier : récursif.",
        "L'ordre, l'option, le mot, puis le dossier."
      ],
      reussite: "« Un thermos, à rendre. » Mme Louche se tape le front. « L'eau chaude ! Il est parti avec mon thermos ! » Solange hoche la tête. Pour la petite. Il fallait de l'eau chaude pour la petite.",
      trouve: "<code>grep -r</code> fouille tout un dossier. Lucien est parti avec un thermos."
    },
    {
      type: "taper",
      recit: "Et l'arrivée ? Tu recopies ce que l'eau a laissé : un r, un trou, tr, deux trous, un v… Tison essaie « ratatouille ». Il y a un signe qui veut dire « une lettre, n'importe laquelle ». C'est exactement ce que l'eau a fait.",
      demande: "Cherche dans <strong>gares.txt</strong> le motif <strong>r.tr..v..ll.s</strong>.",
      solution: ["grep \"r.tr..v..ll.s\" gares.txt"],
      but: { affiche: "les-retrouvailles-du-bas\nretrouvailles\nretrouvailles-sur-le-tard\nvieilles-retrouvailles" },
      aussi: [["grep r.tr..v..ll.s gares.txt"], ["cat gares.txt | grep r.tr..v..ll.s"]],
      faux: [
        { t: "grep \"r*tr*v*ll*s\" gares.txt", non: "Pour <code>grep</code>, l'étoile répète la lettre d'avant. Pour dire « une lettre quelconque », c'est un autre signe." },
        { t: "grep \"r_tr__v__ll_s\" gares.txt", non: "Il cherche de vrais traits. Le trou s'écrit avec le plus petit signe du clavier." }
      ],
      indices: [
        "Le motif est déjà écrit dans la consigne. Il se met entre guillemets.",
        "Dans un motif, un point remplace une lettre, n'importe laquelle.",
        "L'ordre, le motif entre guillemets, puis la liste des gares."
      ],
      reussite: "Quatre ! Du bas, du tard, des vieilles, et une toute simple. Aube les lit à voix haute, lentement. C'est la première fois qu'elle entend des noms de gares.",
      trouve: "Dans un motif, <code>.</code> vaut une lettre quelconque."
    },
    {
      type: "taper",
      recit: "Une seule est la bonne. Tu relis la plaque : avant le <code>r</code>, il n'y a rien. Après le <code>s</code>, rien non plus. Le nom commence là, et finit là.",
      demande: "Même motif, mais il doit occuper la ligne entière, du début à la fin.",
      solution: ["grep \"^r.tr..v..ll.s$\" gares.txt"],
      but: { affiche: "retrouvailles" },
      aussi: [["grep ^r.tr..v..ll.s$ gares.txt"], ["cat gares.txt | grep \"^r.tr..v..ll.s$\""]],
      exige: { motif: "\\.", non: "C'est le bon nom, mais tu l'as écrit en toutes lettres. Garde le motif tel que l'eau l'a laissé, et accroche-le aux deux bouts." },
      faux: [
        { t: "grep \"^r.tr..v..ll.s\" gares.txt", non: "Le début est accroché. Mais « sur-le-tard » dépasse encore, à droite." },
        { t: "grep \"r.tr..v..ll.s$\" gares.txt", non: "La fin est accrochée. Les « vieilles » dépassent encore, à gauche." }
      ],
      indices: [
        "Un signe accroche le motif au début de la ligne, un autre à la fin.",
        "Le début : un petit toit. La fin : le signe d'une monnaie.",
        "Le toit devant le premier <code>r</code>, le dollar derrière le dernier <code>s</code>."
      ],
      reussite: "Retrouvailles. Le train va à Retrouvailles. Et tout le monde se lève, parce que tout le monde, ici, a un billet pour Retrouvailles. C'est le bon train ! C'est le leur ! Depuis trente et un ans !"
    }
  ],
  fin: "3 h 07. Quand le drap se lève, ce soir, il est en colère : ARRÊTEZ DE NOUS COPIER. En face, au même instant : ARRÊTEZ DE NOUS COPIER. Même les fautes de peinture se ressemblent. M. Ponce regarde sa cravate. Derrière la vitre, quelqu'un regarde la sienne.",
  acquis: "Fouiller un texte ou un dossier : <code>grep</code>, <code>-i</code>, <code>-r</code>, et un motif accroché avec <code>^</code> et <code>$</code>.",
  suite: "« Un miroir, dit Tison. C'est un très grand miroir, avec du bruit. » C'est une idée. Alors demain, on prend des photos. Aube a un vieil appareil, un pied, et une boîte de magnésium. On va les regarder dans les yeux."
};
