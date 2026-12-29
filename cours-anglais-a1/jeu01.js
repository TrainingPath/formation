/* Jour 1 — « Les Îles de brume », épisode 1 : comprendre un mot épelé, épeler un nom, placer le th, souffler le H.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Îles de brume",
  titre: "La barque qui écoute",
  decor: "mer",
  debut: "Au nord de Valbraise, la mer disparaît dans la brume. De l'autre côté vivent les dragons des îles, et ils ne parlent qu'anglais. Au bout du quai, une barque sans rames ni voile. Heather, moitié capitaine, moitié sorcière, te fait signe. « Elle obéit à la voix, dit-elle. À la lettre près. Un son de travers, et c'est le bain. »",
  but: "Traverse la brume, et réveille le dragon qui garde les îles.",
  etapes: [
    {
      type: "ecrire",
      recit: "La barque dort. À la proue, une bête de bois sculpté monte la garde, les yeux fermés. Pour la réveiller, il faut l'appeler. Heather épelle son nom tout bas : <strong>« si - ei - ti »</strong>.",
      demande: "Écris le mot qu'elle vient d'épeler.",
      reponses: ["cat"],
      faux: [
        { t: "cet", non: "« ei », c'est la lettre A. Le E, lui, se dit « i »." },
        { t: "sat", non: "« si », c'est la lettre C. Le S se dit « ess »." },
        { t: "kat", non: "« si », c'est la lettre C. Le K se dit « kei »." }
      ],
      indices: [
        "Trois sons, trois lettres. Prends-les une par une.",
        "« ei », c'est la toute première lettre de l'alphabet.",
        "Le mot veut dire « chat »."
      ],
      reussite: "Cat ! Le chat de bois ouvre deux yeux verts, s'étire en craquant, et bâille. Sur sa langue, des signes brillent : <strong>« ti - eitch - ei - en - kei »</strong>.",
      trouve: "Sur la langue du chat : « ti - eitch - ei - en - kei »."
    },
    {
      type: "ordonner",
      recit: "Le chat renifle Tison, ton petit dragon, et attend, l'oreille dressée. « Personne ne monte à bord sans dire son nom, explique Heather. Lettre par lettre. »",
      demande: "Épelle <strong>TISON</strong> en anglais : pose les sons dans l'ordre. Attention, il y en a trop.",
      morceaux: ["« ti »", "« aï »", "« ess »", "« ow »", "« en »"],
      intrus: [
        { t: "« i »", non: "« i », c'est le nom de la lettre E. Celui du I s'ouvre davantage." },
        { t: "« em »", non: "« em », c'est la lettre M. Il te faut sa voisine dans l'alphabet." }
      ],
      indices: [
        "Cinq lettres, cinq sons : deux étiquettes sont en trop.",
        "Le piège classique : E se dit « i », et I se dit « aï ».",
        "S se dit « ess », O se dit « ow »."
      ],
      reussite: "« Ti, aï, ess, ow, en. » Le chat s'écarte. Tison gonfle la poitrine : personne n'avait jamais épelé son nom.",
      trouve: "Le chat vous laisse monter à bord, Tison et toi."
    },
    {
      type: "toucher",
      recit: "La barque glisse dans la brume, puis s'arrête net. Elle veut savoir ce que tu as en tête. En anglais, « je pense » s'écrit <strong>I&nbsp;think</strong>.",
      demande: "Comment le prononces-tu ? Touche la bonne façon.",
      choix: [
        { t: "« aï <strong>s</strong>ink », avec un s", non: "« I sink » veut dire « je coule ». La barque obéit aussitôt : tu as de l'eau jusqu'aux chevilles !" },
        { t: "« aï <strong>z</strong>ink », avec un z", non: "La barque penche la tête, sans comprendre. Ni s, ni z : ce son n'existe pas en français." },
        { t: "« aï <strong>th</strong>ink », la langue entre les dents", oui: true }
      ],
      indices: [
        "Le th n'existe pas en français : ta bouche doit faire un geste nouveau.",
        "Ce n'est ni un s, ni un z.",
        "On doit voir le bout de ta langue."
      ],
      reussite: "Le bout de la langue, un souffle, et la barque repart. Une vague te dépose un coquillage dans la main. Il murmure : <strong>« waï - ow - iou »</strong>.",
      trouve: "Dans le coquillage : « waï - ow - iou »."
    },
    {
      type: "toucher",
      recit: "Plus un brin de vent. « Pas besoin de voile, sourit Heather. C'est ton souffle qui nous pousse. Il me faut un mot qui commence par un vrai H. »",
      demande: "Touche le mot dont le H se souffle.",
      choix: [
        { t: "hour", non: "« Hour » (heure) cache un H muet. La barque ne bouge pas d'un pouce." },
        { t: "honest", non: "« Honest » (honnête) a un H muet, comme en français. Pas un souffle." },
        { t: "house", oui: true }
      ],
      indices: [
        "Mets une main devant ta bouche et dis chaque mot à voix haute.",
        "Deux de ces trois mots ont un H muet, comme en français.",
        "Celui qui souffle veut dire « maison »."
      ],
      reussite: "« Hhhouse ! » Une bourrasque se lève, la brume se déchire. Une île. Et sur l'île, deux yeux grands comme des roues de charrette.",
      trouve: "Un dragon garde l'île. Il attend qu'on lui parle."
    },
    {
      type: "ecrire",
      recit: "Le dragon abaisse sa tête immense, plus vieille que la brume. Il attend quelque chose. Quelque chose que personne ne lui a dit depuis cent ans. Tu l'as déjà, en deux morceaux.",
      demande: "Écris en anglais les deux mots que tu as reçus en chemin, dans l'ordre.",
      reponses: ["thank you"],
      faux: [
        { t: "think you", non: "Le premier mot a un « ei » au milieu : c'est la lettre A." },
        { t: "thenk you", non: "« ei », c'est la lettre A. Le E se dit « i »." },
        { t: "you thank", non: "Les deux mots sont justes. Commence par celui du chat." },
        { t: "thank", non: "Il manque le deuxième : écoute encore le coquillage." }
      ],
      indices: [
        "Ton carnet garde deux suites de sons. Une suite, un mot.",
        "La première commence par « ti - eitch » : c'est le fameux th.",
        "« waï » est la lettre Y, « iou » est la lettre U."
      ],
      reussite: "« Thank you. » Le dragon ferme les yeux. Une larme roule sur ses écailles, et la mer devient tiède."
    }
  ],
  fin: "Merci. C'était donc ça, le mot qui lui manquait. Le dragon pose une aile sur l'eau, et l'aile devient un pont, juste à ta taille. Le chat de bois ronronne. Heather n'a jamais rien vu de pareil, et elle en a vu beaucoup.",
  acquis: "Tu sais comprendre un mot épelé, épeler un nom, placer le <strong>th</strong> et souffler le <strong>H</strong>.",
  suite: "Puis le dragon approche une narine grande comme une porte, et te renifle longuement. Il veut savoir qui tu es. Tu ouvres la bouche… et tu te rends compte que tu ne sais pas encore te présenter."
};
