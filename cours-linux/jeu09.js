/* Leçon 9 — « Un train peut en cacher un autre », épisode 9 : le tube, sort, uniq -c, sort -nr, head, tee.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Le mot le plus crié",
  decor: "train-urne",
  decorFin: "train-attend",
  avant: "On a écrit : ON MONTE ICI. Ils ont répondu : ON DESCEND ICI. Et un contrôleur te conseille de ne pas chercher.",
  debut: "Samedi soir. Cette fois, on vote. Chacun a glissé un bulletin dans une soupière, et la machine en a fait un fichier, <code>urne</code>. Mme Louche surveille la soupière. Tison surveille Mme Louche. À côté, il y a le carnet d'Aube : <code>cris</code>, un cri par ligne.",
  but: "Choisir la phrase de cette nuit, et trouver ce que crie l'homme.",
  monde: { machine: "vagabonde", heure: "2028-06-03 21:15",
    fichiers: { "~/": {
      "urne": ["EDMOND", "ON VOUS ATTEND", "NEUF HEURES", "ON VOUS ATTEND", "LA SOUPE EST PRETE", "ON VOUS ATTEND", "ON VOUS ATTEND", "VIVE TISON", "ON VOUS ATTEND", "LA SOUPE EST PRETE", "ON VOUS ATTEND", "NEUF HEURES", "ON VOUS ATTEND", "VIVE TISON", "ON VOUS ATTEND", "EDMOND"],
      "cris": ["MINUS", "SINUS", "MINUS", "NUS", "MINUS", "MINUS", "SINUS", "BIENVENUS", "MINUS", "MINUS", "SINUS", "NUS", "MINUS", "MINUS", "SINUS", "MINUS", "BIENVENUS", "MINUS", "NUS", "MINUS", "SINUS", "MINUS"] } } },
  etapes: [
    {
      type: "taper",
      recit: "M. Ponce préside. « Les voyageurs de la première banquette ont voté : ils sont quinze. Il doit donc y avoir quinze bulletins. » Il est très content de sa phrase.",
      demande: "Verse <strong>urne</strong> dans un compteur de lignes, avec un tube.",
      solution: ["cat urne | wc -l"],
      but: { affiche: "16" },
      exige: { motif: "\\|", non: "Seize, c'est juste. Mais sans tube. Branche l'ordre qui affiche sur celui qui compte." },
      faux: [
        { t: "cat urne > wc -l", non: "Le chevron parle à un fichier. Il vient d'en créer un qui s'appelle « wc ». Pour parler à un autre ordre, il faut le tube." },
        { t: "wc -l urne", non: "Le compte y est. Mais ce soir, on apprend à brancher : l'un affiche, l'autre compte." }
      ],
      indices: [
        "Deux ordres que tu connais, et un trait vertical entre eux.",
        "Le premier déverse le fichier. Le second compte les lignes.",
        "<code>cat</code>, le fichier, le tube, puis <code>wc</code> et son option."
      ],
      reussite: "Seize. On recompte la banquette : quinze. Tison regarde ailleurs, très loin, vers un tuyau. On décide de ne pas faire d'histoires.",
      trouve: "<code>|</code> : ce que dit le premier, le second le reçoit."
    },
    {
      type: "taper",
      recit: "« Lisons d'abord les idées, dit M. Ponce. Chacune une seule fois, sinon nous y serons encore demain. » Personne ne relève.",
      demande: "Affiche chaque idée une seule fois.",
      solution: ["sort urne | uniq"],
      but: { affiche: "EDMOND\nLA SOUPE EST PRETE\nNEUF HEURES\nON VOUS ATTEND\nVIVE TISON" },
      aussi: [["cat urne | sort | uniq"], ["sort -u urne"]],
      faux: [
        { t: "uniq urne", non: "Il ne retire que les doublons qui se suivent. Et dans la soupière, on a bien mélangé. Range-les d'abord." },
        { t: "sort urne", non: "Bien rangés. Il reste à enlever les répétitions, avec un ordre de plus derrière." }
      ],
      indices: [
        "Un ordre retire les lignes répétées, mais seulement si elles se touchent.",
        "Donc, avant lui, il faut trier.",
        "<code>sort</code> et son fichier, un tube, puis <code>uniq</code>."
      ],
      reussite: "Cinq idées. « Edmond » n'est pas une idée, dit M. Ponce. La mariée le regarde. « Edmond » est une idée.",
      trouve: "<code>uniq</code> ne voit que les voisins : on trie d'abord."
    },
    {
      type: "taper",
      recit: "Clic. M. Composteur s'est assis au dernier rang. « Je suppose que ce scrutin sera conservé. » Il faut donc le montrer à tout le monde, et en garder une copie. Le tout d'une seule main, l'autre tient la soupière.",
      demande: "Compte les voix de chaque idée : affiche le résultat <em>et</em> écris-le dans <strong>resultat</strong>.",
      solution: ["sort urne | uniq -c | tee resultat"],
      but: { affiche: "      2 EDMOND\n      2 LA SOUPE EST PRETE\n      2 NEUF HEURES\n      8 ON VOUS ATTEND\n      2 VIVE TISON", voir: "cat ~/resultat", donne: "      2 EDMOND\n      2 LA SOUPE EST PRETE\n      2 NEUF HEURES\n      8 ON VOUS ATTEND\n      2 VIVE TISON" },
      faux: [
        { t: "sort urne | uniq -c > resultat", non: "C'est écrit. Mais à l'écran, rien, et la salle attend. Il existe un raccord en forme de T : une copie pour les yeux, une pour le fichier." },
        { t: "sort urne | uniq -c", non: "Huit voix ! Tout le monde applaudit. M. Composteur, lui, tend la main : il n'a pas sa copie." }
      ],
      indices: [
        "Pour compter, <code>uniq</code> a une option : la première lettre de « count ».",
        "Le dernier raccord a trois lettres, et la forme d'un T.",
        "Trier, compter, puis <code>tee</code> et le nom du fichier."
      ],
      reussite: "ON VOUS ATTEND, huit voix. M. Composteur prend sa copie, la poinçonne, et regarde le mot « attend » un peu trop longtemps.",
      trouve: "<code>tee fichier</code> montre et garde en même temps."
    },
    {
      type: "taper",
      recit: "Reste l'homme qui court. Vingt-deux nuits, vingt-deux cris. Aube tourne les pages de son carnet. « Certains soirs, j'entends très bien. D'autres, il y a trop de vent. » Du vent, dans un couloir.",
      demande: "Dans <strong>cris</strong>, trouve les trois mots les plus fréquents, avec leur nombre, le premier en tête.",
      solution: ["sort cris | uniq -c | sort -nr | head -n 3"],
      but: { affiche: "     12 MINUS\n      5 SINUS\n      3 NUS" },
      aussi: [["cat cris | sort | uniq -c | sort -nr | head -n 3"], ["sort cris | uniq -c | sort -nr | head -3"]],
      faux: [
        { t: "sort cris | uniq -c | head -n 3", non: "Les trois premiers par ordre alphabétique. Tu voulais les trois plus grands : il manque un tri, sur les nombres, à l'envers." },
        { t: "uniq -c cris | sort -nr | head -n 3", non: "Sans tri au début, il recompte le même mot à chaque fois qu'il revient." },
        { t: "sort cris | uniq -c | sort -nr", non: "Ils y sont tous, dans le bon ordre. Garde seulement la tête." }
      ],
      indices: [
        "Quatre maillons. Ajoute-les un par un, et regarde à chaque fois.",
        "Trier, compter, trier par nombre à l'envers, garder la tête.",
        "Le second tri a deux options collées : nombre, et renversé."
      ],
      reussite: "Douze fois sur vingt-deux. Plus de doute : depuis trente et un ans, un monsieur en casquette court pour nous traiter de minus. Tison est rouge. Pour un dragon turquoise, c'est spectaculaire."
    }
  ],
  fin: "3 h 07. ON VOUS ATTEND, dit notre drap, avec un petit cœur dessiné par la mariée. ON VOUS ATTEND, dit le leur. Il y a un petit cœur aussi. Tison, debout sur la valise de Lucien, crie de toutes ses forces : « MINUS VOUS-MÊME ! » L'homme trébuche, repart, et fait de grands gestes.",
  acquis: "Brancher des ordres simples l'un derrière l'autre : <code>|</code>, <code>sort</code>, <code>uniq -c</code>, <code>sort -nr</code>, <code>head</code>, <code>tee</code>.",
  suite: "« Il avait l'air content que tu lui répondes », dit Aube à Tison. Tison ne veut plus en parler. Avant d'arrêter un train, on pourrait au moins savoir où il va. Le nom est là, sous la tache d'eau : <code>r.tr..v..ll.s</code>. Il en reste la moitié."
};
