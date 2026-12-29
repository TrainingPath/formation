/* Jour 8 — « Le Vol des étoiles », épisode 8 : ET, OU, NON, encadrer une valeur, les lois de Morgan, les priorités.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Toutes les lumières",
  decor: "observatoire20",
  avant: "Les étoiles disparaissent des plus brillantes aux plus faibles. Le capitaine Verrou fait éteindre toutes les lampes. Une lueur est montée du vieux puits.",
  debut: "Huitième nuit. Au fond du vieux puits, quelque chose a brillé, une seconde à peine. « Personne n'y descend, dit Zénith, trop vite. Il n'y a rien, là-dedans. » Le capitaine Verrou, lui, écrit déjà une loi. Il s'applique. Il tire la langue.",
  but: "Aide les lucioles à appliquer la loi, sans souffler n'importe quoi.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Il fait nuit ET la lampe est allumée : on souffle. » Il fait nuit, oui, mais cette lampe-là est déjà éteinte. Le garde souffle quand même, dans le doute.",
      demande: "Écris les trois réponses des lucioles, une par ligne.",
      montre: ["nuit ← VRAI", "lampe ← FAUX", "Écrire(nuit ET lampe)", "Écrire(nuit OU lampe)", "Écrire(NON lampe)"],
      reponses: ["FAUX\nVRAI\nVRAI"],
      faux: [
        { t: "VRAI\nVRAI\nVRAI", non: "Pour <code>ET</code>, il faut les deux. Ici, la lampe est éteinte." },
        { t: "FAUX\nFAUX\nVRAI", non: "Pour <code>OU</code>, un seul suffit. Et il fait bien nuit." },
        { t: "FAUX\nVRAI\nFAUX", non: "<code>NON</code> renverse : la lampe vaut <code>FAUX</code>." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "<code>ET</code> : il faut que les deux soient vrais.",
        "<code>OU</code> : il suffit d'un seul.",
        "<code>NON</code> dit le contraire de ce qu'il y a dans le bocal."
      ],
      reussite: "FAUX, VRAI, VRAI. Le garde a donc soufflé pour rien. Il s'en remet doucement, assis dans un coin.",
      trouve: "<code>ET</code> veut les deux. <code>OU</code> se contente d'un seul. <code>NON</code> renverse."
    },
    {
      type: "toucher", code: true,
      recit: "« Et si le voleur remontait par le puits ? » Le capitaine veut un garde sur chaque marche, de la 100 à la 200. « Et pas une de plus. L'escalier est glissant. »",
      demande: "Choisis la condition qui garde ces marches-là, 100 et 200 comprises.",
      montre: ["SI @ ALORS", "    Écrire(\"Marche \", marche, \" : gardée\")", "SINON", "    Écrire(\"Marche \", marche, \" : libre\")", "FINSI"],
      choix: [
        { t: "100 <= marche <= 200", non: "Deux comparaisons d'un seul coup : les lucioles ne savent pas lire ça." },
        { t: "marche >= 100 OU marche <= 200", non: "Toutes les marches font au moins l'un des deux. Il faudrait un garde partout." },
        { t: "marche >= 100 ET marche <= 200", oui: true },
        { t: "marche <= 100 ET marche >= 200", non: "Aucune marche n'est à la fois avant la 100 et après la 200." }
      ],
      preuve: { lang: "pseudo", dans: ["POUR marche DE 50 A 250 PAS 50 FAIRE", "@", "FINPOUR"], sortie: "Marche 50 : libre\nMarche 100 : gardée\nMarche 150 : gardée\nMarche 200 : gardée\nMarche 250 : libre" },
      indices: [
        "Il faut deux comparaisons, une par borne.",
        "La marche doit respecter les deux bornes à la fois.",
        "Au moins 100, et au plus 200."
      ],
      reussite: "Cent un gardes descendent prendre leur poste. On entend le centième glisser. Puis le quatre-vingt-dix-neuvième.",
      trouve: "Pour encadrer une valeur : deux comparaisons, reliées par <code>ET</code>."
    },
    {
      type: "toucher", code: true,
      recit: "« Et les autres, laissez-les tranquilles ! » exige Zénith. Tous ceux pour qui ce n'est pas : nuit ET lampe allumée. Les lucioles n'aiment pas ce grand <code>NON</code> devant.",
      demande: "Choisis ce qui veut dire exactement <code>NON (nuit ET lampe)</code>.",
      montre: ["tranquille ← @"],
      choix: [
        { t: "(NON nuit) ET (NON lampe)", non: "Trop sévère : il faudrait qu'il fasse jour, et que la lampe soit éteinte." },
        { t: "nuit OU lampe", non: "Le <code>ET</code> a bien changé, mais les deux <code>NON</code> ont disparu." },
        { t: "NON nuit ET lampe", non: "Sans parenthèses, le <code>NON</code> ne touche que la nuit." },
        { t: "(NON nuit) OU (NON lampe)", oui: true }
      ],
      preuve: { lang: "pseudo", dans: ["POUR essai DE 1 A 4 FAIRE", "    nuit ← (essai <= 2)", "    lampe ← (essai MOD 2 = 1)", "@", "    Écrire(\"nuit \", nuit, \", lampe \", lampe, \" : tranquille ? \", tranquille)", "FINPOUR"], sortie: "nuit VRAI, lampe VRAI : tranquille ? FAUX\nnuit VRAI, lampe FAUX : tranquille ? VRAI\nnuit FAUX, lampe VRAI : tranquille ? VRAI\nnuit FAUX, lampe FAUX : tranquille ? VRAI" },
      indices: [
        "« Pas les deux », c'est « au moins un des deux manque ».",
        "Quand le <code>NON</code> entre dans la parenthèse, <code>ET</code> devient <code>OU</code>.",
        "Chacun des deux reçoit son <code>NON</code>, et le signe du milieu change."
      ],
      reussite: "Un seul cas sur quatre est ennuyé. Les autres rentrent chez eux. C'est la première fois qu'une loi du capitaine laisse des gens tranquilles.",
      trouve: "<code>NON (A ET B)</code>, c'est <code>(NON A) OU (NON B)</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière version, la bonne. « Il fait nuit, et il y a une lampe ou une bougie qui brûle. » Attention : le jour, personne ne souffle les bougies de personne.",
      demande: "Range dans <code>souffler</code> : il fait <code>nuit</code>, et <code>lampe</code> ou <code>bougie</code>.",
      reponses: ["souffler ← nuit ET (lampe OU bougie)", "souffler ← (lampe OU bougie) ET nuit"],
      faux: [
        { t: "souffler ← nuit ET lampe OU bougie", non: "Sans parenthèses, <code>ET</code> passe d'abord : une bougie serait soufflée même en plein jour." },
        { t: "souffler ← nuit ET lampe ET bougie", non: "Là, il faudrait que les deux brûlent en même temps." },
        { t: "souffler ← nuit OU (lampe OU bougie)", non: "Il suffirait qu'il fasse nuit pour souffler, même sans lumière." }
      ],
      preuve: { lang: "pseudo", dans: ["POUR essai DE 1 A 4 FAIRE", "    nuit ← (essai <= 3)", "    lampe ← (essai = 1)", "    bougie ← (essai = 2 OU essai = 4)", "@", "    Écrire(\"nuit \", nuit, \", lampe \", lampe, \", bougie \", bougie, \" : \", souffler)", "FINPOUR"], sortie: "nuit VRAI, lampe VRAI, bougie FAUX : VRAI\nnuit VRAI, lampe FAUX, bougie VRAI : VRAI\nnuit VRAI, lampe FAUX, bougie FAUX : FAUX\nnuit FAUX, lampe FAUX, bougie VRAI : FAUX" },
      indices: [
        "La lampe et la bougie forment un petit groupe : l'une ou l'autre.",
        "Pour que ce groupe reste ensemble, il lui faut des parenthèses.",
        "<code>nuit ET</code>, puis le groupe entre parenthèses."
      ],
      reussite: "La loi est votée, affichée, appliquée. Dans la vallée, une par une, les fenêtres s'éteignent. Jusqu'à la dernière."
    }
  ],
  fin: "Il n'y a plus une lueur, ni en haut, ni en bas. « Vous êtes toujours là ? » demande le capitaine Verrou, d'une toute petite voix. « Moi oui, dit Dernière. On ne m'a pas soufflée. Je suis trop petite. » Alors, au fond du puits, la lueur revient. Pas une. Des dizaines.",
  acquis: "Tu sais combiner des conditions avec ET, OU et NON, encadrer une valeur, et retourner un NON proprement.",
  suite: "Un escalier s'enfonce en colimaçon le long du puits. Combien de marches en tout ? Personne n'est jamais allé jusqu'en bas. Il faudra descendre tant qu'il en reste. Et surtout, ne pas s'arrêter de compter."
};
