var JEU = {
  livre: "La Fenêtre de fil",
  titre: "Compte les trous",
  decor: "teinture",
  avant: "Filigrane écrit, en tout petit : « Lui, il ne me voit plus. » Tison prétend le voir, comme je vous vois. Mais Tison a aussi vu une baleine dans son bain.",
  debut: "Il croise les bras. « Vous ne me croyez pas ? Alors comptez. » Il tend un fil d'un bord à l'autre de la fenêtre. Dessus, il veut accrocher la lampe, la théière, lui-même, et quelqu'un dont il ne dit pas le nom. La Fileuse s'installe pour regarder. Enfin, pour écouter.",
  but: "Aide Tison à prouver qu'il y a quelqu'un au bout du fil.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Tous en ligne ! » ordonne-t-il. Rien à faire : la lampe est sur Tison, la théière sur la lampe. Une pile d'assiettes, avec une couronne tout en dessous.",
      demande: "Quelle règle les met côte à côte ?",
      montre: ["<style>", "  @", "</style>", "<div class=\"fil\">", "  <p class=\"chose\">la théière</p>", "  <p class=\"chose\">la lampe</p>", "  <p class=\"chose\">Tison</p>", "</div>"],
      choix: [
        { t: ".chose { display: flex; }", non: "Chacun range ses propres affaires. Entre eux, ils restent empilés." },
        { t: ".fil { flex: 1; }", non: "Ça, c'est pour un enfant qui veut grandir. Le fil, lui, n'est toujours pas un fil." },
        { t: ".fil { display: flex; }", oui: true },
        { t: ".fil { flex-direction: row; }", non: "Une direction, et personne pour la suivre : il faut d'abord tendre le fil." }
      ],
      preuve: { lang: "web", essai: ["const r = $$(\".chose\").map(x => x.getBoundingClientRect()); console.log(r.every(x => x.top === r[0].top) && r[1].left > r[0].left ? \"côte à côte\" : \"empilés\")"], sortie: "côte à côte" },
      indices: ["Faut-il parler aux choses, ou au fil qui les porte ?", "C'est toujours le parent qui aligne ses enfants.", "Le parent, c'est <code>.fil</code>. Il faut changer sa façon de s'afficher."],
      reussite: "Zip. Ils glissent tous les trois sur le fil. « Je suis au bout, dit Tison. Comme d'habitude. »",
      trouve: "<code>display: flex</code> se met sur le parent, pas sur les enfants."
    },
    {
      type: "ecrire",
      recit: "« Maintenant, chacun le plus loin possible. » Tison va tout à gauche. La lampe pend au beau milieu. La théière est repartie faire du thé. Et le bout du fil, à droite ? Rien. Du blanc.",
      demande: "Combien d'enfants y a-t-il sur ce fil ?",
      montre: [".fil {", "  display: flex;", "  justify-content: space-between;", "}"],
      reponses: ["3", "trois"],
      faux: [
        { t: "2", non: "Avec deux enfants, la lampe serait collée au bord droit. Or elle pend au milieu." },
        { t: "deux", non: "Avec deux enfants, la lampe serait collée au bord droit. Or elle pend au milieu." },
        { t: "4", non: "La théière est partie : elle ne compte plus." }
      ],
      preuve: { lang: "web", dans: ["<style>", "* { margin: 0; }", ".fil p { width: 100px; }", "@", "</style>", "<div class=\"fil\"><p>Tison</p><p id=\"lampe\">la lampe</p><p>Filigrane</p></div>"], essai: ["const f = $(\".fil\").getBoundingClientRect(), l = $(\"#lampe\").getBoundingClientRect(); console.log($(\".fil\").children.length + \" enfants, la lampe est \" + (l.left - f.left === f.right - l.right ? \"au milieu\" : \"ailleurs\"))"], sortie: "3 enfants, la lampe est au milieu" },
      indices: ["<code>space-between</code> colle le premier à gauche, et le dernier à droite.", "Si la lampe était la dernière, où pendrait-elle ?", "Elle est au milieu : il y a donc quelqu'un de l'autre côté."],
      reussite: "Trois. À droite, le fil plie, comme si quelque chose de lourd s'y tenait très sage. « HA ! » dit Tison.",
      trouve: "Au bout du fil, il y a quelqu'un. C'est mathématique."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Au centre exact de la fenêtre, il y a une petite poignée rouillée. Si elle doit s'ouvrir un jour, c'est par là. « Pose-moi dessus ! dit Tison. Au milieu. Dans les deux sens ! »",
      demande: "Place l'enfant de <code>.fenetre</code> au centre, en largeur et en hauteur.",
      montre: ["<div class=\"fenetre\">", "  <div class=\"tison\">Tison</div>", "</div>"],
      reponses: [".fenetre {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}"],
      faux: [
        { t: ".fenetre {\n  justify-content: center;\n  align-items: center;\n}", non: "Il manque la ligne qui tend le fil. Sans elle, les deux autres parlent dans le vide." },
        { t: ".fenetre {\n  display: flex;\n  justify-content: center;\n}", non: "Au milieu dans un sens, et la tête au plafond dans l'autre." },
        { t: ".fenetre {\n  display: flex;\n  align-items: center;\n}", non: "À mi-hauteur, oui, mais le nez contre le bord gauche." },
        { t: ".tison {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}", non: "Tu parles à Tison, qui n'a pas d'enfant. C'est la fenêtre qui le place." }
      ],
      preuve: { lang: "web", dans: ["<style>", "* { margin: 0; }", ".fenetre { width: 400px; height: 300px; }", ".tison { width: 100px; height: 60px; background-color: turquoise; }", ".fenetre { background-color: navy; }", "@", "</style>", "<div class=\"fenetre\"><div class=\"tison\">Tison</div></div>"], essai: ["const f = $(\".fenetre\").getBoundingClientRect(), t = $(\".tison\").getBoundingClientRect(); console.log(\"À gauche : \" + (t.left - f.left) + \", à droite : \" + (f.right - t.right))", "console.log(\"Au-dessus : \" + (t.top - f.top) + \", au-dessous : \" + (f.bottom - t.bottom))"], sortie: "À gauche : 150, à droite : 150\nAu-dessus : 120, au-dessous : 120" },
      indices: ["Trois lignes : tendre le fil, centrer dans un sens, centrer dans l'autre.", "Le long du fil, c'est <code>justify-content</code>.", "En travers du fil, c'est <code>align-items</code>. Même valeur pour les deux."],
      reussite: "Pile dessus. Tison tourne la poignée. Elle résiste. Puis, de l'autre côté, on dirait que quelqu'un pousse avec lui. Trop rouillée.",
      trouve: "<code>justify-content</code> le long du fil, <code>align-items</code> en travers."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le soir, ils sont quatre à vouloir le fil, et il craque. « De l'air entre vous, dit la Fileuse. Et ceux qui ne tiennent pas passent à la ligne d'en dessous. »",
      demande: "Range <code>.fil</code> en ligne : 16 pixels entre les enfants, et retour à la ligne si la place manque.",
      reponses: [".fil {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n}"],
      faux: [
        { t: ".fil {\n  display: flex;\n  gap: 16px;\n}", non: "Tous sur la même ligne, serrés comme des sardines. Quelqu'un a dû rentrer le ventre." },
        { t: ".fil {\n  display: flex;\n  flex-wrap: wrap;\n}", non: "Le retour à la ligne y est. Mais ils se touchent : personne n'a d'air." },
        { t: ".fil {\n  display: flex;\n  flex-wrap: wrap;\n  margin: 16px;\n}", non: "L'air est autour du fil. Entre eux, il n'y en a toujours pas." }
      ],
      preuve: { lang: "web", dans: ["<style>", "* { margin: 0; }", ".fil { width: 340px; }", ".fil p { width: 150px; background-color: turquoise; }", "@", "</style>", "<div class=\"fil\"><p>la théière</p><p>la lampe</p><p>Tison</p><p>Filigrane</p></div>"], essai: ["const r = $$(\".fil p\").map(x => x.getBoundingClientRect()); console.log(\"Rangées : \" + new Set(r.map(x => x.top)).size + \", écart : \" + Math.round(r[1].left - r[0].right))"], sortie: "Rangées : 2, écart : 16" },
      indices: ["D'abord la ligne qui tend le fil.", "Passer à la ligne, c'est <code>flex-wrap</code>.", "L'espace entre les enfants, et seulement entre eux, c'est <code>gap</code>."],
      reussite: "Deux rangées, bien aérées. Celle du bas penche nettement d'un côté."
    }
  ],
  fin: "Cette nuit-là, la Fileuse pose trois bols au bord de la toile : un petit, un moyen, et enfin un seau. Au matin, le petit est renversé, le moyen est froid. Le seau est vide. « Grand, dit-elle. Blanc. Des coutures. Et moi qui ne t'ai pas cru. » « Personne ne me croit », dit Tison, ravi.",
  acquis: "Tu sais aligner, centrer et espacer une rangée de boîtes.",
  suite: "« Deux cent vingt ! C'est noté ! » Loquet passe en courant. Loquet perd tout, sauf ses clés. Cette fois, il laisse tomber un vieux plan du palais, dessiné à la craie. Quelqu'un y a mis une croix. « Regarde l'écriture », dit Tison. Elle est toute ronde."
};
